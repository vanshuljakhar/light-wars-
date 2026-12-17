"""Generate the original Ion Storm stereo sample bank. Requires NumPy and SciPy."""
from pathlib import Path
import json
import numpy as np
from scipy import signal
from scipy.io import wavfile

APP = Path(__file__).resolve().parents[1] / 'app'
SR = 32000
rng = np.random.default_rng(314159)
bank, cues = [], {}
t = np.arange(2*SR)/SR

def noise(lo,hi):
    x=signal.sosfilt(signal.butter(2,[lo,hi],fs=SR,btype='bandpass',output='sos'),rng.normal(size=len(t)))
    return x/np.std(x)

def env(start, decay, attack=.0005):
    u=np.maximum(t-start,0)
    return -np.expm1(-u/attack)*np.exp(-u/decay)

def hiss(lo,hi,decay,delay=0,attack=.0004):
    return noise(lo,hi)*env(delay,decay,attack)

def tone(f,g,d,delay=0,attack=.0005,rate=.018):
    u=np.maximum(t-delay,0)
    phase=g*u+(f-g)*rate*(-np.expm1(-u/rate))
    return np.sin(2*np.pi*phase)*env(delay,d,attack)

def tick(k=1,a=0):
    return (.32*hiss(k*1200,k*5800,.009,a)+.55*tone(840*k,691*k,.014,a)+
            .27*tone(2870*k,2750*k,.012,a)+.17*hiss(380,710,.025,a))

def save(key,mix,dur,room=.14,drive=1.22):
    # Saturate individual attacks, then add stereo early reflections and a diffuse tail.
    n=round(dur*SR)
    dry=np.tanh(mix[:n]*drive)
    stereo=[]
    for side in (0,1):
        ir=(hiss(280,4250,.069,.026+side*.003,.019)+.52*hiss(100,830,.11,.051,.015))[:n]
        ir=ir/max(.001,np.linalg.norm(ir))
        for j,delay in enumerate([.013,.027,.046,.073]):
            d=int(SR*(delay+rng.uniform(-.004,.004)))
            if d<n:ir[d]+=[1,-.76,.6,.5][j]
        stereo.append(dry+room*signal.fftconvolve(dry,ir)[:n])
    y=np.array(stereo).T
    y=signal.sosfilt(signal.butter(2,43,fs=SR,btype='highpass',output='sos'),y,axis=0)
    y[-320:]*=np.linspace(1,0,320)[:,None]
    y*=.89/max(abs(y).max(),.001)
    cues[key]=[sum(len(x) for x in bank)/SR,n/SR]
    bank.extend([y,np.zeros((1024,2))])

# Pitch envelopes give each tagger an identifiable chord. Three variations break up bursts.
for key,pitch,bass,decay,air,shine in [
    ('flux',1020,119,.042,3800,.68),('smg',725,154,.032,6100,.16),
    ('arx',470,90,.063,5100,.2),('onyx',360,82,.085,6800,.24),
    ('prism',1570,134,.091,5400,.77),('shotgun',285,77,.115,4300,.14),
    ('rpg90',226,65,.155,1900,.22)]:
    for j in range(3):
        k=rng.uniform(.95,1.06)
        body=tone(335,bass*k,decay,.001,.0007,.009)+.51*tone(670,2.01*bass*k,decay*.82,.002,.001,.008)
        airburst=.41*hiss(610,air,.013)+.42*hiss(135,620,decay*.83,.002)+.22*hiss(990,3200,decay*.44,.009)
        ion=tone(pitch*k,220,decay*.54,rate=.022)+.33*tone(1.51*pitch*k,330,decay*.67,.006)
        mech=.45*tick(1.19)+.25*tick(.68,decay*.68)+.18*tick(1.36,decay+.012)
        if key=='rpg90':airburst+=.51*hiss(120,1200,.11,.046,.046)+.23*hiss(1200,5300,.1,.08,.09)
        if key=='shotgun':mech+=.51*tick(.59,.21)+.5*tick(.93,.294)
        if key=='prism':ion+=.52*tone(2348,523,.101,.042,.012,.074)
        save(key+str(j),body+airburst+shine*ion+mech,min(.96,.18+decay*5),.116,1.52)

save('open',tick(.72)+tick(1.26,.046)+.37*hiss(310,2010,.07,.012,.024),.31)
save('slide',.37*hiss(790,5160,.071,0,.036)+.39*tone(244,102,.069,0,.02,.068)+.54*tick(.85,.102),.32)
save('seat',tick(.68)+.55*tick(1.55,.033)+tone(360,109,.043)+.24*hiss(130,510,.044),.29)
save('charge',.45*tone(298,1108,.061,.01,.051,.074)+.52*tick(1.28,.03)+.38*tick(.76),.34)
save('click',tick(1.45)+.22*tone(780,412,.021),.14,.035)
save('hit',tick(1.58)+.55*tone(1360,1300,.04)+.37*tone(1780,1756,.05,.011),.27)
save('critical',tick(1.2)+.6*tone(1790,1760,.049)+.44*tone(2300,2217,.07,.033),.38)
save('distant',.42*hiss(200,1370,.043)+tone(543,142,.042)+.4*tone(790,360,.033,.023),.39,.32)
save('impact',.61*hiss(140,1150,.048)+tone(242,74,.087)+.56*tone(480,139,.068)+.21*hiss(1600,6200,.035),.45,.12)
save('out',tone(318,61,.236,rate=.15)+.42*tone(475,89,.18,rate=.18)+.45*hiss(85,516,.22,.02,.06),1.1,.21)
save('blast',.62*hiss(95,590,.214)+.55*hiss(550,4500,.071)+tone(254,55,.241,rate=.03)+.8*tone(174,102,.16,.053)+.36*hiss(1000,7800,.14,.073,.11),1.51,.27)
save('flash',.52*hiss(440,6600,.057)+tone(310,105,.058)+.1*tone(1450,1140,.205,.045,.031,.2),.96,.23)
for key,notes in [('confirm',[659,988,1318]),('tag',[554,831,1109,1661]),('drop',[440,659,880,1109,1318,1760]),('revive',[330,440,659,880])]:
    step=.102 if key=='drop' else .056
    chord=sum((tone(f*1.012,f,.13,j*step,.008)+.18*tone(2.01*f,2*f,.058,j*step,.003))*.42 for j,f in enumerate(notes))
    save(key,chord+.38*tick(.97)+.1*hiss(1150,5350,.12,0,.089),.58+len(notes)*step,.17)
pcm=np.concatenate(bank)
assert np.isfinite(pcm).all() and np.max(abs(pcm))<1
wavfile.write(APP/'public'/'ion.wav',SR,(pcm*32767).astype('<i2'))
(APP/'src'/'engine'/'cues.json').write_text(json.dumps(cues,indent=2)+'\n')
print(len(cues),'cues,',len(pcm)/SR,'seconds')
