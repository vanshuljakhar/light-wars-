# LW Pulse 3.5.0

See [PULSE.md](PULSE.md) for the multiplayer changes and test results in this build.
## Play on Wi-Fi

1. Install the signed LW Pulse preview on each Android phone. Allow camera access when entering a match or choosing Shirt Color. This preview is a separate package with a fresh profile.
2. Connect everyone to one Wi-Fi network or hotspot. Keep the host phone active throughout the match.
3. One player chooses Free for All or Teams and taps Create Room. Share the four-character code at the top right.
4. The others tap Join With Code, enter the code and tap Join Room. The host taps Start Match. Free for All supports 2–10 players including the host. Teams supports 2–10 with players on both sides. Tap the team label on your card to switch.
5. Shirt calibration in the lobby is optional. It helps distinguish players when multiple phones face similar directions.

No separate server process is needed for Android LAN play. The code identifies a nearby room and is advertised on the local network. Use a trusted network. This is a private-play game, without account authentication or encrypted LAN transport. Networks with client isolation or blocked broadcasts may prevent discovery. If joining fails, check that both phones use this version, clear any remote override in Settings and try a shared hotspot. Leaving the host ends a phone-hosted room.

## Install over the original Android package

Extract the ZIP in a separate folder on the phone. Keep the original project, including its key, in place. Run bash sign-update.sh inside the extracted directory to sign the bundled aligned release APK. The script prompts for the original password on the phone. If the keystore moved, set LW_KEYSTORE to its path. Open Download/LightWarsAR-3.5.0.apk after verification. The product package is com.lasertag.lightwars and the preview is com.lasertag.lightwars.pulse. Keep all signing material private.

## Optional web or remote play

Use Node 22.13+ or 26. Keep the complete folder structure. The server imports the same room engine as Android from app/src/engine/RoomServer.mjs.

    (cd server && npm ci --ignore-scripts)
    PORT=8080 node server/server.js

Browser players open the same hosted web address and join by code. Use HTTPS for browser camera access. For Android phones across different networks, configure the same reachable server in Settings on every device. Clear and save the override to return to phone hosting. No public service is deployed by this archive.

## Horizon in 3.3.0

- Tap the scene control on Home to switch backdrops. Settings → Display offers the same selection and independent motion, flash and battery options.
- The host can tap the minutes on the lobby footer to cycle through 1, 3, 5 and 10 minutes. The default is 3 minutes. Send the room code from the header. Guests can paste the whole invitation.
- During a game, tap Pause or press Android Back to see the live standings. Everyone keeps playing while the menu is open.
- Edit your name in Locker. Inspect a locked card, tracer or finish without changing the item you have equipped. Find up to 20 recent results in Leaderboard → History.
- See HORIZON.md for the review and the limits of testing.

## Graphics and sound carried over from 3.2.0

- New hangar, animated weather, Ion Storm finish, woven sleeves, an illuminated Flux 9 ammo counter and a shared particle system. The game still uses the phone camera in matches. Battery Saver reduces effects and skips menu rain.
- All profiles get the Ion Storm finish in Gunsmith. Fresh profiles use it on Flux 9.
- The bundled stereo sound bank contains 37 original cues. The game rotates firing variations, plays quieter opponent warnings and distinct impact sounds, and times reload cues to the animation. A compressor and limiter help control peaks in busy rooms.
- Use Settings to test the sound of the equipped model and set the effects volume. Muting stops queued sounds. The test suite checks stereo decoding, cancellation and peak levels. Speaker quality, camera performance and frame rate still need real hardware testing.
- The signed preview runs alongside Relay, Horizon, Ion Storm and Breakwater with a new profile. The original-package build requires your existing signing key.

## Multiplayer and verification

- Both game modes allow 2 to 10 players. The host counts as a player. New team members join the smaller side by default. A full room shows two rows of five cards. Duplicate names receive numbers during the match. The recap lists everyone.
- New app icon, Barlow type, responsive loadout and room screens, segmented health and ammo displays, reload progress, firing warnings and damage feedback.
- Seven revised fictional game models with beveled surfaces, worn finishes, decals and new cloth sleeves. New profiles start with Flux 9 equipped and Onyx-7 available. Existing saves keep the equipped model and gain access to Flux 9.
- Socket tests on a development machine covered 10-player starts, the 11th player rejection, vacated slots, team balancing, repeated names and a TCP transport check with nine guests plus one pending connection.

- Original articulated gloved arms, animated recoil, two-handed stances, aiming, a timed energy-cell reload and synchronized sound cues.
- Real players only. Removed solo selection, computer opponents, simulated rankings and the offline bot fallback. The host cannot start alone.
- Android LAN discovery uses UDP broadcast on 45991. The host advertises its game socket only in the lobby. Match events travel over bounded TCP connections. Both phone and web hosts share the room and scoring logic.
- Tests covered Java TCP loopback, simulated Android discovery and room messaging, code join in two headless Chromium clients with simulated sensors, team scoring, damage, elimination and respawn. Actual Android Wi-Fi, camera, sensors, haptics and frame rates have not been tested on physical devices.

## Development

    (cd app && npm ci && node ./node_modules/vite/bin/vite.js build)
    node tests/combat.mjs
    node tests/lan.mjs
    node tests/capacity.cjs
    node tests/teams.cjs
    node tests/network.mjs
    node tests/lan-recovery.mjs
    node tests/rules.mjs
    node tests/pulse.mjs
    node tests/pulse-ui.cjs
    node tests/updates.cjs
    node tests/traffic.mjs
    node tests/horizon.mjs
    node tests/horizon-ui.cjs
    node tests/collection.cjs
    node tests/browser.cjs
    node tests/sound.cjs
    javac -d /tmp/lw-test android/src/com/lasertag/lightwars/LanSession.java tests/LanSmoke.java tests/LanCapacity.java tests/LanBatch.java
    java -cp /tmp/lw-test LanSmoke
    java -cp /tmp/lw-test LanCapacity
    java -cp /tmp/lw-test LanBatch

The audio files are prebuilt. To regenerate them, run python3 tools/render_audio.py with NumPy and SciPy installed before rebuilding the web app. This writes app/public/ion.wav and app/src/engine/cues.json. Ship both together.

Install the server dependencies with (cd server && npm ci --ignore-scripts) before running the network tests. Browser tests need Playwright and Chromium. The phone build script requires the original Android 34 android.jar under android/, development tools and original keystore. Use bash build-apk.sh to rebuild after edits. The supplied 3.5.0 release APK was already compiled with Java 11 bytecode, Android SDK 34 and D8 8.7.18.

Player card images are prebuilt. After changing model artwork, run node tools/render-thumbnails.cjs from the project root before rebuilding the web app. The renderer requires Node 22.13+, Playwright, Chromium and the installed app development dependencies. Set CHROME to the path to Chromium when needed.
