(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Ox(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var fg={exports:{}},Fc={},hg={exports:{}},et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vo=Symbol.for("react.element"),zx=Symbol.for("react.portal"),Bx=Symbol.for("react.fragment"),Hx=Symbol.for("react.strict_mode"),Vx=Symbol.for("react.profiler"),Gx=Symbol.for("react.provider"),Wx=Symbol.for("react.context"),jx=Symbol.for("react.forward_ref"),Xx=Symbol.for("react.suspense"),qx=Symbol.for("react.memo"),Yx=Symbol.for("react.lazy"),Op=Symbol.iterator;function $x(t){return t===null||typeof t!="object"?null:(t=Op&&t[Op]||t["@@iterator"],typeof t=="function"?t:null)}var pg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},mg=Object.assign,gg={};function va(t,e,n){this.props=t,this.context=e,this.refs=gg,this.updater=n||pg}va.prototype.isReactComponent={};va.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};va.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function vg(){}vg.prototype=va.prototype;function hh(t,e,n){this.props=t,this.context=e,this.refs=gg,this.updater=n||pg}var ph=hh.prototype=new vg;ph.constructor=hh;mg(ph,va.prototype);ph.isPureReactComponent=!0;var zp=Array.isArray,yg=Object.prototype.hasOwnProperty,mh={current:null},xg={key:!0,ref:!0,__self:!0,__source:!0};function _g(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)yg.call(e,i)&&!xg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Vo,type:t,key:s,ref:a,props:r,_owner:mh.current}}function Zx(t,e){return{$$typeof:Vo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function gh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Vo}function Kx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Bp=/\/+/g;function hu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Kx(""+t.key):e.toString(36)}function Bl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Vo:case zx:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+hu(a,0):i,zp(r)?(n="",t!=null&&(n=t.replace(Bp,"$&/")+"/"),Bl(r,e,n,"",function(c){return c})):r!=null&&(gh(r)&&(r=Zx(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Bp,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",zp(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+hu(s,o);a+=Bl(s,e,n,l,r)}else if(l=$x(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+hu(s,o++),a+=Bl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Qo(t,e,n){if(t==null)return t;var i=[],r=0;return Bl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Jx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var fn={current:null},Hl={transition:null},Qx={ReactCurrentDispatcher:fn,ReactCurrentBatchConfig:Hl,ReactCurrentOwner:mh};function Sg(){throw Error("act(...) is not supported in production builds of React.")}et.Children={map:Qo,forEach:function(t,e,n){Qo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Qo(t,function(){e++}),e},toArray:function(t){return Qo(t,function(e){return e})||[]},only:function(t){if(!gh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};et.Component=va;et.Fragment=Bx;et.Profiler=Vx;et.PureComponent=hh;et.StrictMode=Hx;et.Suspense=Xx;et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Qx;et.act=Sg;et.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=mg({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=mh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)yg.call(e,l)&&!xg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Vo,type:t.type,key:r,ref:s,props:i,_owner:a}};et.createContext=function(t){return t={$$typeof:Wx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Gx,_context:t},t.Consumer=t};et.createElement=_g;et.createFactory=function(t){var e=_g.bind(null,t);return e.type=t,e};et.createRef=function(){return{current:null}};et.forwardRef=function(t){return{$$typeof:jx,render:t}};et.isValidElement=gh;et.lazy=function(t){return{$$typeof:Yx,_payload:{_status:-1,_result:t},_init:Jx}};et.memo=function(t,e){return{$$typeof:qx,type:t,compare:e===void 0?null:e}};et.startTransition=function(t){var e=Hl.transition;Hl.transition={};try{t()}finally{Hl.transition=e}};et.unstable_act=Sg;et.useCallback=function(t,e){return fn.current.useCallback(t,e)};et.useContext=function(t){return fn.current.useContext(t)};et.useDebugValue=function(){};et.useDeferredValue=function(t){return fn.current.useDeferredValue(t)};et.useEffect=function(t,e){return fn.current.useEffect(t,e)};et.useId=function(){return fn.current.useId()};et.useImperativeHandle=function(t,e,n){return fn.current.useImperativeHandle(t,e,n)};et.useInsertionEffect=function(t,e){return fn.current.useInsertionEffect(t,e)};et.useLayoutEffect=function(t,e){return fn.current.useLayoutEffect(t,e)};et.useMemo=function(t,e){return fn.current.useMemo(t,e)};et.useReducer=function(t,e,n){return fn.current.useReducer(t,e,n)};et.useRef=function(t){return fn.current.useRef(t)};et.useState=function(t){return fn.current.useState(t)};et.useSyncExternalStore=function(t,e,n){return fn.current.useSyncExternalStore(t,e,n)};et.useTransition=function(){return fn.current.useTransition()};et.version="18.3.1";hg.exports=et;var pe=hg.exports;const e_=Ox(pe);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t_=pe,n_=Symbol.for("react.element"),i_=Symbol.for("react.fragment"),r_=Object.prototype.hasOwnProperty,s_=t_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a_={key:!0,ref:!0,__self:!0,__source:!0};function Mg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)r_.call(e,i)&&!a_.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:n_,type:t,key:s,ref:a,props:r,_owner:s_.current}}Fc.Fragment=i_;Fc.jsx=Mg;Fc.jsxs=Mg;fg.exports=Fc;var _=fg.exports,Md={},Eg={exports:{}},Un={},wg={exports:{}},Tg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(N,G){var Z=N.length;N.push(G);e:for(;0<Z;){var fe=Z-1>>>1,j=N[fe];if(0<r(j,G))N[fe]=G,N[Z]=j,Z=fe;else break e}}function n(N){return N.length===0?null:N[0]}function i(N){if(N.length===0)return null;var G=N[0],Z=N.pop();if(Z!==G){N[0]=Z;e:for(var fe=0,j=N.length,C=j>>>1;fe<C;){var I=2*(fe+1)-1,B=N[I],K=I+1,J=N[K];if(0>r(B,Z))K<j&&0>r(J,B)?(N[fe]=J,N[K]=Z,fe=K):(N[fe]=B,N[I]=Z,fe=I);else if(K<j&&0>r(J,Z))N[fe]=J,N[K]=Z,fe=K;else break e}}return G}function r(N,G){var Z=N.sortIndex-G.sortIndex;return Z!==0?Z:N.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],d=1,h=null,f=3,m=!1,y=!1,M=!1,p=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(N){for(var G=n(c);G!==null;){if(G.callback===null)i(c);else if(G.startTime<=N)i(c),G.sortIndex=G.expirationTime,e(l,G);else break;G=n(c)}}function x(N){if(M=!1,v(N),!y)if(n(l)!==null)y=!0,Q(R);else{var G=n(c);G!==null&&F(x,G.startTime-N)}}function R(N,G){y=!1,M&&(M=!1,u(L),L=-1),m=!0;var Z=f;try{for(v(G),h=n(l);h!==null&&(!(h.expirationTime>G)||N&&!A());){var fe=h.callback;if(typeof fe=="function"){h.callback=null,f=h.priorityLevel;var j=fe(h.expirationTime<=G);G=t.unstable_now(),typeof j=="function"?h.callback=j:h===n(l)&&i(l),v(G)}else i(l);h=n(l)}if(h!==null)var C=!0;else{var I=n(c);I!==null&&F(x,I.startTime-G),C=!1}return C}finally{h=null,f=Z,m=!1}}var w=!1,T=null,L=-1,E=5,S=-1;function A(){return!(t.unstable_now()-S<E)}function H(){if(T!==null){var N=t.unstable_now();S=N;var G=!0;try{G=T(!0,N)}finally{G?z():(w=!1,T=null)}}else w=!1}var z;if(typeof g=="function")z=function(){g(H)};else if(typeof MessageChannel<"u"){var Y=new MessageChannel,te=Y.port2;Y.port1.onmessage=H,z=function(){te.postMessage(null)}}else z=function(){p(H,0)};function Q(N){T=N,w||(w=!0,z())}function F(N,G){L=p(function(){N(t.unstable_now())},G)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(N){N.callback=null},t.unstable_continueExecution=function(){y||m||(y=!0,Q(R))},t.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<N?Math.floor(1e3/N):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(N){switch(f){case 1:case 2:case 3:var G=3;break;default:G=f}var Z=f;f=G;try{return N()}finally{f=Z}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(N,G){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var Z=f;f=N;try{return G()}finally{f=Z}},t.unstable_scheduleCallback=function(N,G,Z){var fe=t.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?fe+Z:fe):Z=fe,N){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=Z+j,N={id:d++,callback:G,priorityLevel:N,startTime:Z,expirationTime:j,sortIndex:-1},Z>fe?(N.sortIndex=Z,e(c,N),n(l)===null&&N===n(c)&&(M?(u(L),L=-1):M=!0,F(x,Z-fe))):(N.sortIndex=j,e(l,N),y||m||(y=!0,Q(R))),N},t.unstable_shouldYield=A,t.unstable_wrapCallback=function(N){var G=f;return function(){var Z=f;f=G;try{return N.apply(this,arguments)}finally{f=Z}}}})(Tg);wg.exports=Tg;var o_=wg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l_=pe,Dn=o_;function _e(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ag=new Set,vo={};function ms(t,e){ra(t,e),ra(t+"Capture",e)}function ra(t,e){for(vo[t]=e,t=0;t<e.length;t++)Ag.add(e[t])}var Xi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ed=Object.prototype.hasOwnProperty,c_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Hp={},Vp={};function u_(t){return Ed.call(Vp,t)?!0:Ed.call(Hp,t)?!1:c_.test(t)?Vp[t]=!0:(Hp[t]=!0,!1)}function d_(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function f_(t,e,n,i){if(e===null||typeof e>"u"||d_(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function hn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Zt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Zt[t]=new hn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Zt[e]=new hn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Zt[t]=new hn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Zt[t]=new hn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Zt[t]=new hn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Zt[t]=new hn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Zt[t]=new hn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Zt[t]=new hn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Zt[t]=new hn(t,5,!1,t.toLowerCase(),null,!1,!1)});var vh=/[\-:]([a-z])/g;function yh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(vh,yh);Zt[e]=new hn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(vh,yh);Zt[e]=new hn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(vh,yh);Zt[e]=new hn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Zt[t]=new hn(t,1,!1,t.toLowerCase(),null,!1,!1)});Zt.xlinkHref=new hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Zt[t]=new hn(t,1,!1,t.toLowerCase(),null,!0,!0)});function xh(t,e,n,i){var r=Zt.hasOwnProperty(e)?Zt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(f_(e,n,r,i)&&(n=null),i||r===null?u_(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ji=l_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,el=Symbol.for("react.element"),Ds=Symbol.for("react.portal"),Us=Symbol.for("react.fragment"),_h=Symbol.for("react.strict_mode"),wd=Symbol.for("react.profiler"),Cg=Symbol.for("react.provider"),bg=Symbol.for("react.context"),Sh=Symbol.for("react.forward_ref"),Td=Symbol.for("react.suspense"),Ad=Symbol.for("react.suspense_list"),Mh=Symbol.for("react.memo"),cr=Symbol.for("react.lazy"),Rg=Symbol.for("react.offscreen"),Gp=Symbol.iterator;function Ra(t){return t===null||typeof t!="object"?null:(t=Gp&&t[Gp]||t["@@iterator"],typeof t=="function"?t:null)}var Lt=Object.assign,pu;function Wa(t){if(pu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);pu=e&&e[1]||""}return`
`+pu+t}var mu=!1;function gu(t,e){if(!t||mu)return"";mu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{mu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Wa(t):""}function h_(t){switch(t.tag){case 5:return Wa(t.type);case 16:return Wa("Lazy");case 13:return Wa("Suspense");case 19:return Wa("SuspenseList");case 0:case 2:case 15:return t=gu(t.type,!1),t;case 11:return t=gu(t.type.render,!1),t;case 1:return t=gu(t.type,!0),t;default:return""}}function Cd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Us:return"Fragment";case Ds:return"Portal";case wd:return"Profiler";case _h:return"StrictMode";case Td:return"Suspense";case Ad:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case bg:return(t.displayName||"Context")+".Consumer";case Cg:return(t._context.displayName||"Context")+".Provider";case Sh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mh:return e=t.displayName||null,e!==null?e:Cd(t.type)||"Memo";case cr:e=t._payload,t=t._init;try{return Cd(t(e))}catch{}}return null}function p_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Cd(e);case 8:return e===_h?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Rr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function m_(t){var e=Pg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function tl(t){t._valueTracker||(t._valueTracker=m_(t))}function Lg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Pg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ac(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function bd(t,e){var n=e.checked;return Lt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Wp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Rr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Ng(t,e){e=e.checked,e!=null&&xh(t,"checked",e,!1)}function Rd(t,e){Ng(t,e);var n=Rr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Pd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Pd(t,e.type,Rr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function jp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Pd(t,e,n){(e!=="number"||ac(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ja=Array.isArray;function Ys(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Rr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ld(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return Lt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Xp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(_e(92));if(ja(n)){if(1<n.length)throw Error(_e(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Rr(n)}}function Ig(t,e){var n=Rr(e.value),i=Rr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function qp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Dg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Dg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var nl,Ug=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(nl=nl||document.createElement("div"),nl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=nl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function yo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ja={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},g_=["Webkit","ms","Moz","O"];Object.keys(Ja).forEach(function(t){g_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ja[e]=Ja[t]})});function kg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ja.hasOwnProperty(t)&&Ja[t]?(""+e).trim():e+"px"}function Fg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=kg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var v_=Lt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Id(t,e){if(e){if(v_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function Dd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ud=null;function Eh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var kd=null,$s=null,Zs=null;function Yp(t){if(t=jo(t)){if(typeof kd!="function")throw Error(_e(280));var e=t.stateNode;e&&(e=Vc(e),kd(t.stateNode,t.type,e))}}function Og(t){$s?Zs?Zs.push(t):Zs=[t]:$s=t}function zg(){if($s){var t=$s,e=Zs;if(Zs=$s=null,Yp(t),e)for(t=0;t<e.length;t++)Yp(e[t])}}function Bg(t,e){return t(e)}function Hg(){}var vu=!1;function Vg(t,e,n){if(vu)return t(e,n);vu=!0;try{return Bg(t,e,n)}finally{vu=!1,($s!==null||Zs!==null)&&(Hg(),zg())}}function xo(t,e){var n=t.stateNode;if(n===null)return null;var i=Vc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(_e(231,e,typeof n));return n}var Fd=!1;if(Xi)try{var Pa={};Object.defineProperty(Pa,"passive",{get:function(){Fd=!0}}),window.addEventListener("test",Pa,Pa),window.removeEventListener("test",Pa,Pa)}catch{Fd=!1}function y_(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var Qa=!1,oc=null,lc=!1,Od=null,x_={onError:function(t){Qa=!0,oc=t}};function __(t,e,n,i,r,s,a,o,l){Qa=!1,oc=null,y_.apply(x_,arguments)}function S_(t,e,n,i,r,s,a,o,l){if(__.apply(this,arguments),Qa){if(Qa){var c=oc;Qa=!1,oc=null}else throw Error(_e(198));lc||(lc=!0,Od=c)}}function gs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Gg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function $p(t){if(gs(t)!==t)throw Error(_e(188))}function M_(t){var e=t.alternate;if(!e){if(e=gs(t),e===null)throw Error(_e(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return $p(r),t;if(s===i)return $p(r),e;s=s.sibling}throw Error(_e(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(_e(189))}}if(n.alternate!==i)throw Error(_e(190))}if(n.tag!==3)throw Error(_e(188));return n.stateNode.current===n?t:e}function Wg(t){return t=M_(t),t!==null?jg(t):null}function jg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=jg(t);if(e!==null)return e;t=t.sibling}return null}var Xg=Dn.unstable_scheduleCallback,Zp=Dn.unstable_cancelCallback,E_=Dn.unstable_shouldYield,w_=Dn.unstable_requestPaint,Dt=Dn.unstable_now,T_=Dn.unstable_getCurrentPriorityLevel,wh=Dn.unstable_ImmediatePriority,qg=Dn.unstable_UserBlockingPriority,cc=Dn.unstable_NormalPriority,A_=Dn.unstable_LowPriority,Yg=Dn.unstable_IdlePriority,Oc=null,Ei=null;function C_(t){if(Ei&&typeof Ei.onCommitFiberRoot=="function")try{Ei.onCommitFiberRoot(Oc,t,void 0,(t.current.flags&128)===128)}catch{}}var li=Math.clz32?Math.clz32:P_,b_=Math.log,R_=Math.LN2;function P_(t){return t>>>=0,t===0?32:31-(b_(t)/R_|0)|0}var il=64,rl=4194304;function Xa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function uc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Xa(o):(s&=a,s!==0&&(i=Xa(s)))}else a=n&~r,a!==0?i=Xa(a):s!==0&&(i=Xa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-li(e),r=1<<n,i|=t[n],e&=~r;return i}function L_(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function N_(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-li(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=L_(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function zd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function $g(){var t=il;return il<<=1,!(il&4194240)&&(il=64),t}function yu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Go(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-li(e),t[e]=n}function I_(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-li(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Th(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-li(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ht=0;function Zg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Kg,Ah,Jg,Qg,ev,Bd=!1,sl=[],yr=null,xr=null,_r=null,_o=new Map,So=new Map,fr=[],D_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kp(t,e){switch(t){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":_r=null;break;case"pointerover":case"pointerout":_o.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(e.pointerId)}}function La(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=jo(e),e!==null&&Ah(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function U_(t,e,n,i,r){switch(e){case"focusin":return yr=La(yr,t,e,n,i,r),!0;case"dragenter":return xr=La(xr,t,e,n,i,r),!0;case"mouseover":return _r=La(_r,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return _o.set(s,La(_o.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,So.set(s,La(So.get(s)||null,t,e,n,i,r)),!0}return!1}function tv(t){var e=Qr(t.target);if(e!==null){var n=gs(e);if(n!==null){if(e=n.tag,e===13){if(e=Gg(n),e!==null){t.blockedOn=e,ev(t.priority,function(){Jg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Vl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Hd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ud=i,n.target.dispatchEvent(i),Ud=null}else return e=jo(n),e!==null&&Ah(e),t.blockedOn=n,!1;e.shift()}return!0}function Jp(t,e,n){Vl(t)&&n.delete(e)}function k_(){Bd=!1,yr!==null&&Vl(yr)&&(yr=null),xr!==null&&Vl(xr)&&(xr=null),_r!==null&&Vl(_r)&&(_r=null),_o.forEach(Jp),So.forEach(Jp)}function Na(t,e){t.blockedOn===e&&(t.blockedOn=null,Bd||(Bd=!0,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,k_)))}function Mo(t){function e(r){return Na(r,t)}if(0<sl.length){Na(sl[0],t);for(var n=1;n<sl.length;n++){var i=sl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(yr!==null&&Na(yr,t),xr!==null&&Na(xr,t),_r!==null&&Na(_r,t),_o.forEach(e),So.forEach(e),n=0;n<fr.length;n++)i=fr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<fr.length&&(n=fr[0],n.blockedOn===null);)tv(n),n.blockedOn===null&&fr.shift()}var Ks=Ji.ReactCurrentBatchConfig,dc=!0;function F_(t,e,n,i){var r=ht,s=Ks.transition;Ks.transition=null;try{ht=1,Ch(t,e,n,i)}finally{ht=r,Ks.transition=s}}function O_(t,e,n,i){var r=ht,s=Ks.transition;Ks.transition=null;try{ht=4,Ch(t,e,n,i)}finally{ht=r,Ks.transition=s}}function Ch(t,e,n,i){if(dc){var r=Hd(t,e,n,i);if(r===null)bu(t,e,i,fc,n),Kp(t,i);else if(U_(r,t,e,n,i))i.stopPropagation();else if(Kp(t,i),e&4&&-1<D_.indexOf(t)){for(;r!==null;){var s=jo(r);if(s!==null&&Kg(s),s=Hd(t,e,n,i),s===null&&bu(t,e,i,fc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else bu(t,e,i,null,n)}}var fc=null;function Hd(t,e,n,i){if(fc=null,t=Eh(i),t=Qr(t),t!==null)if(e=gs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Gg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return fc=t,null}function nv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(T_()){case wh:return 1;case qg:return 4;case cc:case A_:return 16;case Yg:return 536870912;default:return 16}default:return 16}}var mr=null,bh=null,Gl=null;function iv(){if(Gl)return Gl;var t,e=bh,n=e.length,i,r="value"in mr?mr.value:mr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Gl=r.slice(t,1<i?1-i:void 0)}function Wl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function al(){return!0}function Qp(){return!1}function kn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?al:Qp,this.isPropagationStopped=Qp,this}return Lt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=al)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=al)},persist:function(){},isPersistent:al}),e}var ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rh=kn(ya),Wo=Lt({},ya,{view:0,detail:0}),z_=kn(Wo),xu,_u,Ia,zc=Lt({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ph,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ia&&(Ia&&t.type==="mousemove"?(xu=t.screenX-Ia.screenX,_u=t.screenY-Ia.screenY):_u=xu=0,Ia=t),xu)},movementY:function(t){return"movementY"in t?t.movementY:_u}}),em=kn(zc),B_=Lt({},zc,{dataTransfer:0}),H_=kn(B_),V_=Lt({},Wo,{relatedTarget:0}),Su=kn(V_),G_=Lt({},ya,{animationName:0,elapsedTime:0,pseudoElement:0}),W_=kn(G_),j_=Lt({},ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),X_=kn(j_),q_=Lt({},ya,{data:0}),tm=kn(q_),Y_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Z_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function K_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Z_[t])?!!e[t]:!1}function Ph(){return K_}var J_=Lt({},Wo,{key:function(t){if(t.key){var e=Y_[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Wl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ph,charCode:function(t){return t.type==="keypress"?Wl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Wl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Q_=kn(J_),e1=Lt({},zc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nm=kn(e1),t1=Lt({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ph}),n1=kn(t1),i1=Lt({},ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),r1=kn(i1),s1=Lt({},zc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),a1=kn(s1),o1=[9,13,27,32],Lh=Xi&&"CompositionEvent"in window,eo=null;Xi&&"documentMode"in document&&(eo=document.documentMode);var l1=Xi&&"TextEvent"in window&&!eo,rv=Xi&&(!Lh||eo&&8<eo&&11>=eo),im=" ",rm=!1;function sv(t,e){switch(t){case"keyup":return o1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function av(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ks=!1;function c1(t,e){switch(t){case"compositionend":return av(e);case"keypress":return e.which!==32?null:(rm=!0,im);case"textInput":return t=e.data,t===im&&rm?null:t;default:return null}}function u1(t,e){if(ks)return t==="compositionend"||!Lh&&sv(t,e)?(t=iv(),Gl=bh=mr=null,ks=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return rv&&e.locale!=="ko"?null:e.data;default:return null}}var d1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!d1[t.type]:e==="textarea"}function ov(t,e,n,i){Og(i),e=hc(e,"onChange"),0<e.length&&(n=new Rh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var to=null,Eo=null;function f1(t){yv(t,0)}function Bc(t){var e=zs(t);if(Lg(e))return t}function h1(t,e){if(t==="change")return e}var lv=!1;if(Xi){var Mu;if(Xi){var Eu="oninput"in document;if(!Eu){var am=document.createElement("div");am.setAttribute("oninput","return;"),Eu=typeof am.oninput=="function"}Mu=Eu}else Mu=!1;lv=Mu&&(!document.documentMode||9<document.documentMode)}function om(){to&&(to.detachEvent("onpropertychange",cv),Eo=to=null)}function cv(t){if(t.propertyName==="value"&&Bc(Eo)){var e=[];ov(e,Eo,t,Eh(t)),Vg(f1,e)}}function p1(t,e,n){t==="focusin"?(om(),to=e,Eo=n,to.attachEvent("onpropertychange",cv)):t==="focusout"&&om()}function m1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Bc(Eo)}function g1(t,e){if(t==="click")return Bc(e)}function v1(t,e){if(t==="input"||t==="change")return Bc(e)}function y1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ui=typeof Object.is=="function"?Object.is:y1;function wo(t,e){if(ui(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Ed.call(e,r)||!ui(t[r],e[r]))return!1}return!0}function lm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cm(t,e){var n=lm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=lm(n)}}function uv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?uv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function dv(){for(var t=window,e=ac();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ac(t.document)}return e}function Nh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function x1(t){var e=dv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&uv(n.ownerDocument.documentElement,n)){if(i!==null&&Nh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=cm(n,s);var a=cm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var _1=Xi&&"documentMode"in document&&11>=document.documentMode,Fs=null,Vd=null,no=null,Gd=!1;function um(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gd||Fs==null||Fs!==ac(i)||(i=Fs,"selectionStart"in i&&Nh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),no&&wo(no,i)||(no=i,i=hc(Vd,"onSelect"),0<i.length&&(e=new Rh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Fs)))}function ol(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Os={animationend:ol("Animation","AnimationEnd"),animationiteration:ol("Animation","AnimationIteration"),animationstart:ol("Animation","AnimationStart"),transitionend:ol("Transition","TransitionEnd")},wu={},fv={};Xi&&(fv=document.createElement("div").style,"AnimationEvent"in window||(delete Os.animationend.animation,delete Os.animationiteration.animation,delete Os.animationstart.animation),"TransitionEvent"in window||delete Os.transitionend.transition);function Hc(t){if(wu[t])return wu[t];if(!Os[t])return t;var e=Os[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in fv)return wu[t]=e[n];return t}var hv=Hc("animationend"),pv=Hc("animationiteration"),mv=Hc("animationstart"),gv=Hc("transitionend"),vv=new Map,dm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Dr(t,e){vv.set(t,e),ms(e,[t])}for(var Tu=0;Tu<dm.length;Tu++){var Au=dm[Tu],S1=Au.toLowerCase(),M1=Au[0].toUpperCase()+Au.slice(1);Dr(S1,"on"+M1)}Dr(hv,"onAnimationEnd");Dr(pv,"onAnimationIteration");Dr(mv,"onAnimationStart");Dr("dblclick","onDoubleClick");Dr("focusin","onFocus");Dr("focusout","onBlur");Dr(gv,"onTransitionEnd");ra("onMouseEnter",["mouseout","mouseover"]);ra("onMouseLeave",["mouseout","mouseover"]);ra("onPointerEnter",["pointerout","pointerover"]);ra("onPointerLeave",["pointerout","pointerover"]);ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),E1=new Set("cancel close invalid load scroll toggle".split(" ").concat(qa));function fm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,S_(i,e,void 0,t),t.currentTarget=null}function yv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;fm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;fm(r,o,c),s=l}}}if(lc)throw t=Od,lc=!1,Od=null,t}function St(t,e){var n=e[Yd];n===void 0&&(n=e[Yd]=new Set);var i=t+"__bubble";n.has(i)||(xv(e,t,2,!1),n.add(i))}function Cu(t,e,n){var i=0;e&&(i|=4),xv(n,t,i,e)}var ll="_reactListening"+Math.random().toString(36).slice(2);function To(t){if(!t[ll]){t[ll]=!0,Ag.forEach(function(n){n!=="selectionchange"&&(E1.has(n)||Cu(n,!1,t),Cu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ll]||(e[ll]=!0,Cu("selectionchange",!1,e))}}function xv(t,e,n,i){switch(nv(e)){case 1:var r=F_;break;case 4:r=O_;break;default:r=Ch}n=r.bind(null,e,n,t),r=void 0,!Fd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function bu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Qr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Vg(function(){var c=s,d=Eh(n),h=[];e:{var f=vv.get(t);if(f!==void 0){var m=Rh,y=t;switch(t){case"keypress":if(Wl(n)===0)break e;case"keydown":case"keyup":m=Q_;break;case"focusin":y="focus",m=Su;break;case"focusout":y="blur",m=Su;break;case"beforeblur":case"afterblur":m=Su;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=H_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=n1;break;case hv:case pv:case mv:m=W_;break;case gv:m=r1;break;case"scroll":m=z_;break;case"wheel":m=a1;break;case"copy":case"cut":case"paste":m=X_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=nm}var M=(e&4)!==0,p=!M&&t==="scroll",u=M?f!==null?f+"Capture":null:f;M=[];for(var g=c,v;g!==null;){v=g;var x=v.stateNode;if(v.tag===5&&x!==null&&(v=x,u!==null&&(x=xo(g,u),x!=null&&M.push(Ao(g,x,v)))),p)break;g=g.return}0<M.length&&(f=new m(f,y,null,n,d),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",f&&n!==Ud&&(y=n.relatedTarget||n.fromElement)&&(Qr(y)||y[qi]))break e;if((m||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,m?(y=n.relatedTarget||n.toElement,m=c,y=y?Qr(y):null,y!==null&&(p=gs(y),y!==p||y.tag!==5&&y.tag!==6)&&(y=null)):(m=null,y=c),m!==y)){if(M=em,x="onMouseLeave",u="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(M=nm,x="onPointerLeave",u="onPointerEnter",g="pointer"),p=m==null?f:zs(m),v=y==null?f:zs(y),f=new M(x,g+"leave",m,n,d),f.target=p,f.relatedTarget=v,x=null,Qr(d)===c&&(M=new M(u,g+"enter",y,n,d),M.target=v,M.relatedTarget=p,x=M),p=x,m&&y)t:{for(M=m,u=y,g=0,v=M;v;v=ys(v))g++;for(v=0,x=u;x;x=ys(x))v++;for(;0<g-v;)M=ys(M),g--;for(;0<v-g;)u=ys(u),v--;for(;g--;){if(M===u||u!==null&&M===u.alternate)break t;M=ys(M),u=ys(u)}M=null}else M=null;m!==null&&hm(h,f,m,M,!1),y!==null&&p!==null&&hm(h,p,y,M,!0)}}e:{if(f=c?zs(c):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var R=h1;else if(sm(f))if(lv)R=v1;else{R=m1;var w=p1}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(R=g1);if(R&&(R=R(t,c))){ov(h,R,n,d);break e}w&&w(t,f,c),t==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&Pd(f,"number",f.value)}switch(w=c?zs(c):window,t){case"focusin":(sm(w)||w.contentEditable==="true")&&(Fs=w,Vd=c,no=null);break;case"focusout":no=Vd=Fs=null;break;case"mousedown":Gd=!0;break;case"contextmenu":case"mouseup":case"dragend":Gd=!1,um(h,n,d);break;case"selectionchange":if(_1)break;case"keydown":case"keyup":um(h,n,d)}var T;if(Lh)e:{switch(t){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else ks?sv(t,n)&&(L="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(rv&&n.locale!=="ko"&&(ks||L!=="onCompositionStart"?L==="onCompositionEnd"&&ks&&(T=iv()):(mr=d,bh="value"in mr?mr.value:mr.textContent,ks=!0)),w=hc(c,L),0<w.length&&(L=new tm(L,t,null,n,d),h.push({event:L,listeners:w}),T?L.data=T:(T=av(n),T!==null&&(L.data=T)))),(T=l1?c1(t,n):u1(t,n))&&(c=hc(c,"onBeforeInput"),0<c.length&&(d=new tm("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:c}),d.data=T))}yv(h,e)})}function Ao(t,e,n){return{instance:t,listener:e,currentTarget:n}}function hc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=xo(t,n),s!=null&&i.unshift(Ao(t,s,r)),s=xo(t,e),s!=null&&i.push(Ao(t,s,r))),t=t.return}return i}function ys(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function hm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=xo(n,s),l!=null&&a.unshift(Ao(n,l,o))):r||(l=xo(n,s),l!=null&&a.push(Ao(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var w1=/\r\n?/g,T1=/\u0000|\uFFFD/g;function pm(t){return(typeof t=="string"?t:""+t).replace(w1,`
`).replace(T1,"")}function cl(t,e,n){if(e=pm(e),pm(t)!==e&&n)throw Error(_e(425))}function pc(){}var Wd=null,jd=null;function Xd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var qd=typeof setTimeout=="function"?setTimeout:void 0,A1=typeof clearTimeout=="function"?clearTimeout:void 0,mm=typeof Promise=="function"?Promise:void 0,C1=typeof queueMicrotask=="function"?queueMicrotask:typeof mm<"u"?function(t){return mm.resolve(null).then(t).catch(b1)}:qd;function b1(t){setTimeout(function(){throw t})}function Ru(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Mo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Mo(e)}function Sr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function gm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var xa=Math.random().toString(36).slice(2),Mi="__reactFiber$"+xa,Co="__reactProps$"+xa,qi="__reactContainer$"+xa,Yd="__reactEvents$"+xa,R1="__reactListeners$"+xa,P1="__reactHandles$"+xa;function Qr(t){var e=t[Mi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[qi]||n[Mi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=gm(t);t!==null;){if(n=t[Mi])return n;t=gm(t)}return e}t=n,n=t.parentNode}return null}function jo(t){return t=t[Mi]||t[qi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function zs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(_e(33))}function Vc(t){return t[Co]||null}var $d=[],Bs=-1;function Ur(t){return{current:t}}function Mt(t){0>Bs||(t.current=$d[Bs],$d[Bs]=null,Bs--)}function yt(t,e){Bs++,$d[Bs]=t.current,t.current=e}var Pr={},sn=Ur(Pr),_n=Ur(!1),os=Pr;function sa(t,e){var n=t.type.contextTypes;if(!n)return Pr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Sn(t){return t=t.childContextTypes,t!=null}function mc(){Mt(_n),Mt(sn)}function vm(t,e,n){if(sn.current!==Pr)throw Error(_e(168));yt(sn,e),yt(_n,n)}function _v(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,p_(t)||"Unknown",r));return Lt({},n,i)}function gc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Pr,os=sn.current,yt(sn,t),yt(_n,_n.current),!0}function ym(t,e,n){var i=t.stateNode;if(!i)throw Error(_e(169));n?(t=_v(t,e,os),i.__reactInternalMemoizedMergedChildContext=t,Mt(_n),Mt(sn),yt(sn,t)):Mt(_n),yt(_n,n)}var Oi=null,Gc=!1,Pu=!1;function Sv(t){Oi===null?Oi=[t]:Oi.push(t)}function L1(t){Gc=!0,Sv(t)}function kr(){if(!Pu&&Oi!==null){Pu=!0;var t=0,e=ht;try{var n=Oi;for(ht=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Oi=null,Gc=!1}catch(r){throw Oi!==null&&(Oi=Oi.slice(t+1)),Xg(wh,kr),r}finally{ht=e,Pu=!1}}return null}var Hs=[],Vs=0,vc=null,yc=0,Hn=[],Vn=0,ls=null,zi=1,Bi="";function Xr(t,e){Hs[Vs++]=yc,Hs[Vs++]=vc,vc=t,yc=e}function Mv(t,e,n){Hn[Vn++]=zi,Hn[Vn++]=Bi,Hn[Vn++]=ls,ls=t;var i=zi;t=Bi;var r=32-li(i)-1;i&=~(1<<r),n+=1;var s=32-li(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,zi=1<<32-li(e)+r|n<<r|i,Bi=s+t}else zi=1<<s|n<<r|i,Bi=t}function Ih(t){t.return!==null&&(Xr(t,1),Mv(t,1,0))}function Dh(t){for(;t===vc;)vc=Hs[--Vs],Hs[Vs]=null,yc=Hs[--Vs],Hs[Vs]=null;for(;t===ls;)ls=Hn[--Vn],Hn[Vn]=null,Bi=Hn[--Vn],Hn[Vn]=null,zi=Hn[--Vn],Hn[Vn]=null}var Nn=null,Pn=null,wt=!1,ii=null;function Ev(t,e){var n=Wn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function xm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Nn=t,Pn=Sr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Nn=t,Pn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ls!==null?{id:zi,overflow:Bi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Wn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Nn=t,Pn=null,!0):!1;default:return!1}}function Zd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Kd(t){if(wt){var e=Pn;if(e){var n=e;if(!xm(t,e)){if(Zd(t))throw Error(_e(418));e=Sr(n.nextSibling);var i=Nn;e&&xm(t,e)?Ev(i,n):(t.flags=t.flags&-4097|2,wt=!1,Nn=t)}}else{if(Zd(t))throw Error(_e(418));t.flags=t.flags&-4097|2,wt=!1,Nn=t}}}function _m(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Nn=t}function ul(t){if(t!==Nn)return!1;if(!wt)return _m(t),wt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Xd(t.type,t.memoizedProps)),e&&(e=Pn)){if(Zd(t))throw wv(),Error(_e(418));for(;e;)Ev(t,e),e=Sr(e.nextSibling)}if(_m(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(_e(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Pn=Sr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Pn=null}}else Pn=Nn?Sr(t.stateNode.nextSibling):null;return!0}function wv(){for(var t=Pn;t;)t=Sr(t.nextSibling)}function aa(){Pn=Nn=null,wt=!1}function Uh(t){ii===null?ii=[t]:ii.push(t)}var N1=Ji.ReactCurrentBatchConfig;function Da(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_e(309));var i=n.stateNode}if(!i)throw Error(_e(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(_e(284));if(!n._owner)throw Error(_e(290,t))}return t}function dl(t,e){throw t=Object.prototype.toString.call(e),Error(_e(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Sm(t){var e=t._init;return e(t._payload)}function Tv(t){function e(u,g){if(t){var v=u.deletions;v===null?(u.deletions=[g],u.flags|=16):v.push(g)}}function n(u,g){if(!t)return null;for(;g!==null;)e(u,g),g=g.sibling;return null}function i(u,g){for(u=new Map;g!==null;)g.key!==null?u.set(g.key,g):u.set(g.index,g),g=g.sibling;return u}function r(u,g){return u=Tr(u,g),u.index=0,u.sibling=null,u}function s(u,g,v){return u.index=v,t?(v=u.alternate,v!==null?(v=v.index,v<g?(u.flags|=2,g):v):(u.flags|=2,g)):(u.flags|=1048576,g)}function a(u){return t&&u.alternate===null&&(u.flags|=2),u}function o(u,g,v,x){return g===null||g.tag!==6?(g=Fu(v,u.mode,x),g.return=u,g):(g=r(g,v),g.return=u,g)}function l(u,g,v,x){var R=v.type;return R===Us?d(u,g,v.props.children,x,v.key):g!==null&&(g.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===cr&&Sm(R)===g.type)?(x=r(g,v.props),x.ref=Da(u,g,v),x.return=u,x):(x=Kl(v.type,v.key,v.props,null,u.mode,x),x.ref=Da(u,g,v),x.return=u,x)}function c(u,g,v,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=Ou(v,u.mode,x),g.return=u,g):(g=r(g,v.children||[]),g.return=u,g)}function d(u,g,v,x,R){return g===null||g.tag!==7?(g=rs(v,u.mode,x,R),g.return=u,g):(g=r(g,v),g.return=u,g)}function h(u,g,v){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Fu(""+g,u.mode,v),g.return=u,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case el:return v=Kl(g.type,g.key,g.props,null,u.mode,v),v.ref=Da(u,null,g),v.return=u,v;case Ds:return g=Ou(g,u.mode,v),g.return=u,g;case cr:var x=g._init;return h(u,x(g._payload),v)}if(ja(g)||Ra(g))return g=rs(g,u.mode,v,null),g.return=u,g;dl(u,g)}return null}function f(u,g,v,x){var R=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return R!==null?null:o(u,g,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case el:return v.key===R?l(u,g,v,x):null;case Ds:return v.key===R?c(u,g,v,x):null;case cr:return R=v._init,f(u,g,R(v._payload),x)}if(ja(v)||Ra(v))return R!==null?null:d(u,g,v,x,null);dl(u,v)}return null}function m(u,g,v,x,R){if(typeof x=="string"&&x!==""||typeof x=="number")return u=u.get(v)||null,o(g,u,""+x,R);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case el:return u=u.get(x.key===null?v:x.key)||null,l(g,u,x,R);case Ds:return u=u.get(x.key===null?v:x.key)||null,c(g,u,x,R);case cr:var w=x._init;return m(u,g,v,w(x._payload),R)}if(ja(x)||Ra(x))return u=u.get(v)||null,d(g,u,x,R,null);dl(g,x)}return null}function y(u,g,v,x){for(var R=null,w=null,T=g,L=g=0,E=null;T!==null&&L<v.length;L++){T.index>L?(E=T,T=null):E=T.sibling;var S=f(u,T,v[L],x);if(S===null){T===null&&(T=E);break}t&&T&&S.alternate===null&&e(u,T),g=s(S,g,L),w===null?R=S:w.sibling=S,w=S,T=E}if(L===v.length)return n(u,T),wt&&Xr(u,L),R;if(T===null){for(;L<v.length;L++)T=h(u,v[L],x),T!==null&&(g=s(T,g,L),w===null?R=T:w.sibling=T,w=T);return wt&&Xr(u,L),R}for(T=i(u,T);L<v.length;L++)E=m(T,u,L,v[L],x),E!==null&&(t&&E.alternate!==null&&T.delete(E.key===null?L:E.key),g=s(E,g,L),w===null?R=E:w.sibling=E,w=E);return t&&T.forEach(function(A){return e(u,A)}),wt&&Xr(u,L),R}function M(u,g,v,x){var R=Ra(v);if(typeof R!="function")throw Error(_e(150));if(v=R.call(v),v==null)throw Error(_e(151));for(var w=R=null,T=g,L=g=0,E=null,S=v.next();T!==null&&!S.done;L++,S=v.next()){T.index>L?(E=T,T=null):E=T.sibling;var A=f(u,T,S.value,x);if(A===null){T===null&&(T=E);break}t&&T&&A.alternate===null&&e(u,T),g=s(A,g,L),w===null?R=A:w.sibling=A,w=A,T=E}if(S.done)return n(u,T),wt&&Xr(u,L),R;if(T===null){for(;!S.done;L++,S=v.next())S=h(u,S.value,x),S!==null&&(g=s(S,g,L),w===null?R=S:w.sibling=S,w=S);return wt&&Xr(u,L),R}for(T=i(u,T);!S.done;L++,S=v.next())S=m(T,u,L,S.value,x),S!==null&&(t&&S.alternate!==null&&T.delete(S.key===null?L:S.key),g=s(S,g,L),w===null?R=S:w.sibling=S,w=S);return t&&T.forEach(function(H){return e(u,H)}),wt&&Xr(u,L),R}function p(u,g,v,x){if(typeof v=="object"&&v!==null&&v.type===Us&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case el:e:{for(var R=v.key,w=g;w!==null;){if(w.key===R){if(R=v.type,R===Us){if(w.tag===7){n(u,w.sibling),g=r(w,v.props.children),g.return=u,u=g;break e}}else if(w.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===cr&&Sm(R)===w.type){n(u,w.sibling),g=r(w,v.props),g.ref=Da(u,w,v),g.return=u,u=g;break e}n(u,w);break}else e(u,w);w=w.sibling}v.type===Us?(g=rs(v.props.children,u.mode,x,v.key),g.return=u,u=g):(x=Kl(v.type,v.key,v.props,null,u.mode,x),x.ref=Da(u,g,v),x.return=u,u=x)}return a(u);case Ds:e:{for(w=v.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){n(u,g.sibling),g=r(g,v.children||[]),g.return=u,u=g;break e}else{n(u,g);break}else e(u,g);g=g.sibling}g=Ou(v,u.mode,x),g.return=u,u=g}return a(u);case cr:return w=v._init,p(u,g,w(v._payload),x)}if(ja(v))return y(u,g,v,x);if(Ra(v))return M(u,g,v,x);dl(u,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,g!==null&&g.tag===6?(n(u,g.sibling),g=r(g,v),g.return=u,u=g):(n(u,g),g=Fu(v,u.mode,x),g.return=u,u=g),a(u)):n(u,g)}return p}var oa=Tv(!0),Av=Tv(!1),xc=Ur(null),_c=null,Gs=null,kh=null;function Fh(){kh=Gs=_c=null}function Oh(t){var e=xc.current;Mt(xc),t._currentValue=e}function Jd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Js(t,e){_c=t,kh=Gs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(yn=!0),t.firstContext=null)}function qn(t){var e=t._currentValue;if(kh!==t)if(t={context:t,memoizedValue:e,next:null},Gs===null){if(_c===null)throw Error(_e(308));Gs=t,_c.dependencies={lanes:0,firstContext:t}}else Gs=Gs.next=t;return e}var es=null;function zh(t){es===null?es=[t]:es.push(t)}function Cv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,zh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Yi(t,i)}function Yi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ur=!1;function Bh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function bv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Gi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Mr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,rt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Yi(t,n)}return r=i.interleaved,r===null?(e.next=e,zh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Yi(t,n)}function jl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Th(t,n)}}function Mm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Sc(t,e,n,i){var r=t.updateQueue;ur=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,d=c=l=null,o=s;do{var f=o.lane,m=o.eventTime;if((i&f)===f){d!==null&&(d=d.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var y=t,M=o;switch(f=e,m=n,M.tag){case 1:if(y=M.payload,typeof y=="function"){h=y.call(m,h,f);break e}h=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=M.payload,f=typeof y=="function"?y.call(m,h,f):y,f==null)break e;h=Lt({},h,f);break e;case 2:ur=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else m={eventTime:m,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=m,l=h):d=d.next=m,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);us|=a,t.lanes=a,t.memoizedState=h}}function Em(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var Xo={},wi=Ur(Xo),bo=Ur(Xo),Ro=Ur(Xo);function ts(t){if(t===Xo)throw Error(_e(174));return t}function Hh(t,e){switch(yt(Ro,e),yt(bo,t),yt(wi,Xo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Nd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Nd(e,t)}Mt(wi),yt(wi,e)}function la(){Mt(wi),Mt(bo),Mt(Ro)}function Rv(t){ts(Ro.current);var e=ts(wi.current),n=Nd(e,t.type);e!==n&&(yt(bo,t),yt(wi,n))}function Vh(t){bo.current===t&&(Mt(wi),Mt(bo))}var Ct=Ur(0);function Mc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Lu=[];function Gh(){for(var t=0;t<Lu.length;t++)Lu[t]._workInProgressVersionPrimary=null;Lu.length=0}var Xl=Ji.ReactCurrentDispatcher,Nu=Ji.ReactCurrentBatchConfig,cs=0,Rt=null,Ot=null,Gt=null,Ec=!1,io=!1,Po=0,I1=0;function Jt(){throw Error(_e(321))}function Wh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ui(t[n],e[n]))return!1;return!0}function jh(t,e,n,i,r,s){if(cs=s,Rt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xl.current=t===null||t.memoizedState===null?F1:O1,t=n(i,r),io){s=0;do{if(io=!1,Po=0,25<=s)throw Error(_e(301));s+=1,Gt=Ot=null,e.updateQueue=null,Xl.current=z1,t=n(i,r)}while(io)}if(Xl.current=wc,e=Ot!==null&&Ot.next!==null,cs=0,Gt=Ot=Rt=null,Ec=!1,e)throw Error(_e(300));return t}function Xh(){var t=Po!==0;return Po=0,t}function _i(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Rt.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function Yn(){if(Ot===null){var t=Rt.alternate;t=t!==null?t.memoizedState:null}else t=Ot.next;var e=Gt===null?Rt.memoizedState:Gt.next;if(e!==null)Gt=e,Ot=t;else{if(t===null)throw Error(_e(310));Ot=t,t={memoizedState:Ot.memoizedState,baseState:Ot.baseState,baseQueue:Ot.baseQueue,queue:Ot.queue,next:null},Gt===null?Rt.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function Lo(t,e){return typeof e=="function"?e(t):e}function Iu(t){var e=Yn(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=Ot,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var d=c.lane;if((cs&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Rt.lanes|=d,us|=d}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,ui(i,e.memoizedState)||(yn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Rt.lanes|=s,us|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Du(t){var e=Yn(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);ui(s,e.memoizedState)||(yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Pv(){}function Lv(t,e){var n=Rt,i=Yn(),r=e(),s=!ui(i.memoizedState,r);if(s&&(i.memoizedState=r,yn=!0),i=i.queue,qh(Dv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Gt!==null&&Gt.memoizedState.tag&1){if(n.flags|=2048,No(9,Iv.bind(null,n,i,r,e),void 0,null),Wt===null)throw Error(_e(349));cs&30||Nv(n,e,r)}return r}function Nv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Rt.updateQueue,e===null?(e={lastEffect:null,stores:null},Rt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Iv(t,e,n,i){e.value=n,e.getSnapshot=i,Uv(e)&&kv(t)}function Dv(t,e,n){return n(function(){Uv(e)&&kv(t)})}function Uv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ui(t,n)}catch{return!0}}function kv(t){var e=Yi(t,1);e!==null&&ci(e,t,1,-1)}function wm(t){var e=_i();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:t},e.queue=t,t=t.dispatch=k1.bind(null,Rt,t),[e.memoizedState,t]}function No(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Rt.updateQueue,e===null?(e={lastEffect:null,stores:null},Rt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Fv(){return Yn().memoizedState}function ql(t,e,n,i){var r=_i();Rt.flags|=t,r.memoizedState=No(1|e,n,void 0,i===void 0?null:i)}function Wc(t,e,n,i){var r=Yn();i=i===void 0?null:i;var s=void 0;if(Ot!==null){var a=Ot.memoizedState;if(s=a.destroy,i!==null&&Wh(i,a.deps)){r.memoizedState=No(e,n,s,i);return}}Rt.flags|=t,r.memoizedState=No(1|e,n,s,i)}function Tm(t,e){return ql(8390656,8,t,e)}function qh(t,e){return Wc(2048,8,t,e)}function Ov(t,e){return Wc(4,2,t,e)}function zv(t,e){return Wc(4,4,t,e)}function Bv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Hv(t,e,n){return n=n!=null?n.concat([t]):null,Wc(4,4,Bv.bind(null,e,t),n)}function Yh(){}function Vv(t,e){var n=Yn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Wh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Gv(t,e){var n=Yn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Wh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Wv(t,e,n){return cs&21?(ui(n,e)||(n=$g(),Rt.lanes|=n,us|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,yn=!0),t.memoizedState=n)}function D1(t,e){var n=ht;ht=n!==0&&4>n?n:4,t(!0);var i=Nu.transition;Nu.transition={};try{t(!1),e()}finally{ht=n,Nu.transition=i}}function jv(){return Yn().memoizedState}function U1(t,e,n){var i=wr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Xv(t))qv(e,n);else if(n=Cv(t,e,n,i),n!==null){var r=dn();ci(n,t,i,r),Yv(n,e,i)}}function k1(t,e,n){var i=wr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Xv(t))qv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,ui(o,a)){var l=e.interleaved;l===null?(r.next=r,zh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Cv(t,e,r,i),n!==null&&(r=dn(),ci(n,t,i,r),Yv(n,e,i))}}function Xv(t){var e=t.alternate;return t===Rt||e!==null&&e===Rt}function qv(t,e){io=Ec=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Yv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Th(t,n)}}var wc={readContext:qn,useCallback:Jt,useContext:Jt,useEffect:Jt,useImperativeHandle:Jt,useInsertionEffect:Jt,useLayoutEffect:Jt,useMemo:Jt,useReducer:Jt,useRef:Jt,useState:Jt,useDebugValue:Jt,useDeferredValue:Jt,useTransition:Jt,useMutableSource:Jt,useSyncExternalStore:Jt,useId:Jt,unstable_isNewReconciler:!1},F1={readContext:qn,useCallback:function(t,e){return _i().memoizedState=[t,e===void 0?null:e],t},useContext:qn,useEffect:Tm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ql(4194308,4,Bv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ql(4194308,4,t,e)},useInsertionEffect:function(t,e){return ql(4,2,t,e)},useMemo:function(t,e){var n=_i();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=_i();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=U1.bind(null,Rt,t),[i.memoizedState,t]},useRef:function(t){var e=_i();return t={current:t},e.memoizedState=t},useState:wm,useDebugValue:Yh,useDeferredValue:function(t){return _i().memoizedState=t},useTransition:function(){var t=wm(!1),e=t[0];return t=D1.bind(null,t[1]),_i().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Rt,r=_i();if(wt){if(n===void 0)throw Error(_e(407));n=n()}else{if(n=e(),Wt===null)throw Error(_e(349));cs&30||Nv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Tm(Dv.bind(null,i,s,t),[t]),i.flags|=2048,No(9,Iv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=_i(),e=Wt.identifierPrefix;if(wt){var n=Bi,i=zi;n=(i&~(1<<32-li(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Po++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=I1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},O1={readContext:qn,useCallback:Vv,useContext:qn,useEffect:qh,useImperativeHandle:Hv,useInsertionEffect:Ov,useLayoutEffect:zv,useMemo:Gv,useReducer:Iu,useRef:Fv,useState:function(){return Iu(Lo)},useDebugValue:Yh,useDeferredValue:function(t){var e=Yn();return Wv(e,Ot.memoizedState,t)},useTransition:function(){var t=Iu(Lo)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:Lv,useId:jv,unstable_isNewReconciler:!1},z1={readContext:qn,useCallback:Vv,useContext:qn,useEffect:qh,useImperativeHandle:Hv,useInsertionEffect:Ov,useLayoutEffect:zv,useMemo:Gv,useReducer:Du,useRef:Fv,useState:function(){return Du(Lo)},useDebugValue:Yh,useDeferredValue:function(t){var e=Yn();return Ot===null?e.memoizedState=t:Wv(e,Ot.memoizedState,t)},useTransition:function(){var t=Du(Lo)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:Lv,useId:jv,unstable_isNewReconciler:!1};function ti(t,e){if(t&&t.defaultProps){e=Lt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Qd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Lt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var jc={isMounted:function(t){return(t=t._reactInternals)?gs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=dn(),r=wr(t),s=Gi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Mr(t,s,r),e!==null&&(ci(e,t,r,i),jl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=dn(),r=wr(t),s=Gi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Mr(t,s,r),e!==null&&(ci(e,t,r,i),jl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=dn(),i=wr(t),r=Gi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Mr(t,r,i),e!==null&&(ci(e,t,i,n),jl(e,t,i))}};function Am(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!wo(n,i)||!wo(r,s):!0}function $v(t,e,n){var i=!1,r=Pr,s=e.contextType;return typeof s=="object"&&s!==null?s=qn(s):(r=Sn(e)?os:sn.current,i=e.contextTypes,s=(i=i!=null)?sa(t,r):Pr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=jc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Cm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&jc.enqueueReplaceState(e,e.state,null)}function ef(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Bh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=qn(s):(s=Sn(e)?os:sn.current,r.context=sa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Qd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&jc.enqueueReplaceState(r,r.state,null),Sc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ca(t,e){try{var n="",i=e;do n+=h_(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Uu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function tf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var B1=typeof WeakMap=="function"?WeakMap:Map;function Zv(t,e,n){n=Gi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Ac||(Ac=!0,ff=i),tf(t,e)},n}function Kv(t,e,n){n=Gi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){tf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){tf(t,e),typeof i!="function"&&(Er===null?Er=new Set([this]):Er.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function bm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new B1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=eS.bind(null,t,e,n),e.then(t,t))}function Rm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Pm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Gi(-1,1),e.tag=2,Mr(n,e,1))),n.lanes|=1),t)}var H1=Ji.ReactCurrentOwner,yn=!1;function ln(t,e,n,i){e.child=t===null?Av(e,null,n,i):oa(e,t.child,n,i)}function Lm(t,e,n,i,r){n=n.render;var s=e.ref;return Js(e,r),i=jh(t,e,n,i,s,r),n=Xh(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,$i(t,e,r)):(wt&&n&&Ih(e),e.flags|=1,ln(t,e,i,r),e.child)}function Nm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!np(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Jv(t,e,s,i,r)):(t=Kl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:wo,n(a,i)&&t.ref===e.ref)return $i(t,e,r)}return e.flags|=1,t=Tr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Jv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(wo(s,i)&&t.ref===e.ref)if(yn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(yn=!0);else return e.lanes=t.lanes,$i(t,e,r)}return nf(t,e,n,i,r)}function Qv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(js,bn),bn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,yt(js,bn),bn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,yt(js,bn),bn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,yt(js,bn),bn|=i;return ln(t,e,r,n),e.child}function ey(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function nf(t,e,n,i,r){var s=Sn(n)?os:sn.current;return s=sa(e,s),Js(e,r),n=jh(t,e,n,i,s,r),i=Xh(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,$i(t,e,r)):(wt&&i&&Ih(e),e.flags|=1,ln(t,e,n,r),e.child)}function Im(t,e,n,i,r){if(Sn(n)){var s=!0;gc(e)}else s=!1;if(Js(e,r),e.stateNode===null)Yl(t,e),$v(e,n,i),ef(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=qn(c):(c=Sn(n)?os:sn.current,c=sa(e,c));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Cm(e,a,i,c),ur=!1;var f=e.memoizedState;a.state=f,Sc(e,i,a,r),l=e.memoizedState,o!==i||f!==l||_n.current||ur?(typeof d=="function"&&(Qd(e,n,d,i),l=e.memoizedState),(o=ur||Am(e,n,o,i,f,l,c))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,bv(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:ti(e.type,o),a.props=c,h=e.pendingProps,f=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=qn(l):(l=Sn(n)?os:sn.current,l=sa(e,l));var m=n.getDerivedStateFromProps;(d=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||f!==l)&&Cm(e,a,i,l),ur=!1,f=e.memoizedState,a.state=f,Sc(e,i,a,r);var y=e.memoizedState;o!==h||f!==y||_n.current||ur?(typeof m=="function"&&(Qd(e,n,m,i),y=e.memoizedState),(c=ur||Am(e,n,c,i,f,y,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,y,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,y,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),a.props=i,a.state=y,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return rf(t,e,n,i,s,r)}function rf(t,e,n,i,r,s){ey(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&ym(e,n,!1),$i(t,e,s);i=e.stateNode,H1.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=oa(e,t.child,null,s),e.child=oa(e,null,o,s)):ln(t,e,o,s),e.memoizedState=i.state,r&&ym(e,n,!0),e.child}function ty(t){var e=t.stateNode;e.pendingContext?vm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&vm(t,e.context,!1),Hh(t,e.containerInfo)}function Dm(t,e,n,i,r){return aa(),Uh(r),e.flags|=256,ln(t,e,n,i),e.child}var sf={dehydrated:null,treeContext:null,retryLane:0};function af(t){return{baseLanes:t,cachePool:null,transitions:null}}function ny(t,e,n){var i=e.pendingProps,r=Ct.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),yt(Ct,r&1),t===null)return Kd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Yc(a,i,0,null),t=rs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=af(n),e.memoizedState=sf,t):$h(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return V1(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Tr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Tr(o,s):(s=rs(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?af(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=sf,i}return s=t.child,t=s.sibling,i=Tr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function $h(t,e){return e=Yc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function fl(t,e,n,i){return i!==null&&Uh(i),oa(e,t.child,null,n),t=$h(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function V1(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Uu(Error(_e(422))),fl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Yc({mode:"visible",children:i.children},r,0,null),s=rs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&oa(e,t.child,null,a),e.child.memoizedState=af(a),e.memoizedState=sf,s);if(!(e.mode&1))return fl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(_e(419)),i=Uu(s,i,void 0),fl(t,e,a,i)}if(o=(a&t.childLanes)!==0,yn||o){if(i=Wt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Yi(t,r),ci(i,t,r,-1))}return tp(),i=Uu(Error(_e(421))),fl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=tS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Pn=Sr(r.nextSibling),Nn=e,wt=!0,ii=null,t!==null&&(Hn[Vn++]=zi,Hn[Vn++]=Bi,Hn[Vn++]=ls,zi=t.id,Bi=t.overflow,ls=e),e=$h(e,i.children),e.flags|=4096,e)}function Um(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Jd(t.return,e,n)}function ku(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function iy(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ln(t,e,i.children,n),i=Ct.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Um(t,n,e);else if(t.tag===19)Um(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(yt(Ct,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Mc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ku(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Mc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ku(e,!0,n,null,s);break;case"together":ku(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Yl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function $i(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),us|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(_e(153));if(e.child!==null){for(t=e.child,n=Tr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Tr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function G1(t,e,n){switch(e.tag){case 3:ty(e),aa();break;case 5:Rv(e);break;case 1:Sn(e.type)&&gc(e);break;case 4:Hh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;yt(xc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(yt(Ct,Ct.current&1),e.flags|=128,null):n&e.child.childLanes?ny(t,e,n):(yt(Ct,Ct.current&1),t=$i(t,e,n),t!==null?t.sibling:null);yt(Ct,Ct.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return iy(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),yt(Ct,Ct.current),i)break;return null;case 22:case 23:return e.lanes=0,Qv(t,e,n)}return $i(t,e,n)}var ry,of,sy,ay;ry=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};of=function(){};sy=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ts(wi.current);var s=null;switch(n){case"input":r=bd(t,r),i=bd(t,i),s=[];break;case"select":r=Lt({},r,{value:void 0}),i=Lt({},i,{value:void 0}),s=[];break;case"textarea":r=Ld(t,r),i=Ld(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=pc)}Id(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(vo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r?.[c],i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(vo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&St("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};ay=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ua(t,e){if(!wt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function W1(t,e,n){var i=e.pendingProps;switch(Dh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(e),null;case 1:return Sn(e.type)&&mc(),Qt(e),null;case 3:return i=e.stateNode,la(),Mt(_n),Mt(sn),Gh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ul(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ii!==null&&(mf(ii),ii=null))),of(t,e),Qt(e),null;case 5:Vh(e);var r=ts(Ro.current);if(n=e.type,t!==null&&e.stateNode!=null)sy(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return Qt(e),null}if(t=ts(wi.current),ul(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Mi]=e,i[Co]=s,t=(e.mode&1)!==0,n){case"dialog":St("cancel",i),St("close",i);break;case"iframe":case"object":case"embed":St("load",i);break;case"video":case"audio":for(r=0;r<qa.length;r++)St(qa[r],i);break;case"source":St("error",i);break;case"img":case"image":case"link":St("error",i),St("load",i);break;case"details":St("toggle",i);break;case"input":Wp(i,s),St("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},St("invalid",i);break;case"textarea":Xp(i,s),St("invalid",i)}Id(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&cl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&cl(i.textContent,o,t),r=["children",""+o]):vo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&St("scroll",i)}switch(n){case"input":tl(i),jp(i,s,!0);break;case"textarea":tl(i),qp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=pc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Dg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Mi]=e,t[Co]=i,ry(t,e,!1,!1),e.stateNode=t;e:{switch(a=Dd(n,i),n){case"dialog":St("cancel",t),St("close",t),r=i;break;case"iframe":case"object":case"embed":St("load",t),r=i;break;case"video":case"audio":for(r=0;r<qa.length;r++)St(qa[r],t);r=i;break;case"source":St("error",t),r=i;break;case"img":case"image":case"link":St("error",t),St("load",t),r=i;break;case"details":St("toggle",t),r=i;break;case"input":Wp(t,i),r=bd(t,i),St("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Lt({},i,{value:void 0}),St("invalid",t);break;case"textarea":Xp(t,i),r=Ld(t,i),St("invalid",t);break;default:r=i}Id(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Fg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Ug(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&yo(t,l):typeof l=="number"&&yo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(vo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&St("scroll",t):l!=null&&xh(t,s,l,a))}switch(n){case"input":tl(t),jp(t,i,!1);break;case"textarea":tl(t),qp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Rr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ys(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ys(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=pc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Qt(e),null;case 6:if(t&&e.stateNode!=null)ay(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(n=ts(Ro.current),ts(wi.current),ul(e)){if(i=e.stateNode,n=e.memoizedProps,i[Mi]=e,(s=i.nodeValue!==n)&&(t=Nn,t!==null))switch(t.tag){case 3:cl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&cl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Mi]=e,e.stateNode=i}return Qt(e),null;case 13:if(Mt(Ct),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(wt&&Pn!==null&&e.mode&1&&!(e.flags&128))wv(),aa(),e.flags|=98560,s=!1;else if(s=ul(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[Mi]=e}else aa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Qt(e),s=!1}else ii!==null&&(mf(ii),ii=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ct.current&1?zt===0&&(zt=3):tp())),e.updateQueue!==null&&(e.flags|=4),Qt(e),null);case 4:return la(),of(t,e),t===null&&To(e.stateNode.containerInfo),Qt(e),null;case 10:return Oh(e.type._context),Qt(e),null;case 17:return Sn(e.type)&&mc(),Qt(e),null;case 19:if(Mt(Ct),s=e.memoizedState,s===null)return Qt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ua(s,!1);else{if(zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Mc(t),a!==null){for(e.flags|=128,Ua(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return yt(Ct,Ct.current&1|2),e.child}t=t.sibling}s.tail!==null&&Dt()>ua&&(e.flags|=128,i=!0,Ua(s,!1),e.lanes=4194304)}else{if(!i)if(t=Mc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ua(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!wt)return Qt(e),null}else 2*Dt()-s.renderingStartTime>ua&&n!==1073741824&&(e.flags|=128,i=!0,Ua(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dt(),e.sibling=null,n=Ct.current,yt(Ct,i?n&1|2:n&1),e):(Qt(e),null);case 22:case 23:return ep(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?bn&1073741824&&(Qt(e),e.subtreeFlags&6&&(e.flags|=8192)):Qt(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function j1(t,e){switch(Dh(e),e.tag){case 1:return Sn(e.type)&&mc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return la(),Mt(_n),Mt(sn),Gh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Vh(e),null;case 13:if(Mt(Ct),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));aa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Mt(Ct),null;case 4:return la(),null;case 10:return Oh(e.type._context),null;case 22:case 23:return ep(),null;case 24:return null;default:return null}}var hl=!1,nn=!1,X1=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Ws(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){It(t,e,i)}else n.current=null}function lf(t,e,n){try{n()}catch(i){It(t,e,i)}}var km=!1;function q1(t,e){if(Wd=dc,t=dv(),Nh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,d=0,h=t,f=null;t:for(;;){for(var m;h!==n||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(m=h.firstChild)!==null;)f=h,h=m;for(;;){if(h===t)break t;if(f===n&&++c===r&&(o=a),f===s&&++d===i&&(l=a),(m=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=m}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(jd={focusedElem:t,selectionRange:n},dc=!1,Le=e;Le!==null;)if(e=Le,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Le=t;else for(;Le!==null;){e=Le;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var M=y.memoizedProps,p=y.memoizedState,u=e.stateNode,g=u.getSnapshotBeforeUpdate(e.elementType===e.type?M:ti(e.type,M),p);u.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(x){It(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}return y=km,km=!1,y}function ro(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&lf(e,n,s)}r=r.next}while(r!==i)}}function Xc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function cf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function oy(t){var e=t.alternate;e!==null&&(t.alternate=null,oy(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Mi],delete e[Co],delete e[Yd],delete e[R1],delete e[P1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ly(t){return t.tag===5||t.tag===3||t.tag===4}function Fm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ly(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function uf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=pc));else if(i!==4&&(t=t.child,t!==null))for(uf(t,e,n),t=t.sibling;t!==null;)uf(t,e,n),t=t.sibling}function df(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(df(t,e,n),t=t.sibling;t!==null;)df(t,e,n),t=t.sibling}var Xt=null,ni=!1;function tr(t,e,n){for(n=n.child;n!==null;)cy(t,e,n),n=n.sibling}function cy(t,e,n){if(Ei&&typeof Ei.onCommitFiberUnmount=="function")try{Ei.onCommitFiberUnmount(Oc,n)}catch{}switch(n.tag){case 5:nn||Ws(n,e);case 6:var i=Xt,r=ni;Xt=null,tr(t,e,n),Xt=i,ni=r,Xt!==null&&(ni?(t=Xt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Xt.removeChild(n.stateNode));break;case 18:Xt!==null&&(ni?(t=Xt,n=n.stateNode,t.nodeType===8?Ru(t.parentNode,n):t.nodeType===1&&Ru(t,n),Mo(t)):Ru(Xt,n.stateNode));break;case 4:i=Xt,r=ni,Xt=n.stateNode.containerInfo,ni=!0,tr(t,e,n),Xt=i,ni=r;break;case 0:case 11:case 14:case 15:if(!nn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&lf(n,e,a),r=r.next}while(r!==i)}tr(t,e,n);break;case 1:if(!nn&&(Ws(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){It(n,e,o)}tr(t,e,n);break;case 21:tr(t,e,n);break;case 22:n.mode&1?(nn=(i=nn)||n.memoizedState!==null,tr(t,e,n),nn=i):tr(t,e,n);break;default:tr(t,e,n)}}function Om(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new X1),e.forEach(function(i){var r=nS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Kn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Xt=o.stateNode,ni=!1;break e;case 3:Xt=o.stateNode.containerInfo,ni=!0;break e;case 4:Xt=o.stateNode.containerInfo,ni=!0;break e}o=o.return}if(Xt===null)throw Error(_e(160));cy(s,a,r),Xt=null,ni=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){It(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)uy(e,t),e=e.sibling}function uy(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Kn(e,t),mi(t),i&4){try{ro(3,t,t.return),Xc(3,t)}catch(M){It(t,t.return,M)}try{ro(5,t,t.return)}catch(M){It(t,t.return,M)}}break;case 1:Kn(e,t),mi(t),i&512&&n!==null&&Ws(n,n.return);break;case 5:if(Kn(e,t),mi(t),i&512&&n!==null&&Ws(n,n.return),t.flags&32){var r=t.stateNode;try{yo(r,"")}catch(M){It(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Ng(r,s),Dd(o,a);var c=Dd(o,s);for(a=0;a<l.length;a+=2){var d=l[a],h=l[a+1];d==="style"?Fg(r,h):d==="dangerouslySetInnerHTML"?Ug(r,h):d==="children"?yo(r,h):xh(r,d,h,c)}switch(o){case"input":Rd(r,s);break;case"textarea":Ig(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Ys(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?Ys(r,!!s.multiple,s.defaultValue,!0):Ys(r,!!s.multiple,s.multiple?[]:"",!1))}r[Co]=s}catch(M){It(t,t.return,M)}}break;case 6:if(Kn(e,t),mi(t),i&4){if(t.stateNode===null)throw Error(_e(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){It(t,t.return,M)}}break;case 3:if(Kn(e,t),mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Mo(e.containerInfo)}catch(M){It(t,t.return,M)}break;case 4:Kn(e,t),mi(t);break;case 13:Kn(e,t),mi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Jh=Dt())),i&4&&Om(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(nn=(c=nn)||d,Kn(e,t),nn=c):Kn(e,t),mi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(Le=t,d=t.child;d!==null;){for(h=Le=d;Le!==null;){switch(f=Le,m=f.child,f.tag){case 0:case 11:case 14:case 15:ro(4,f,f.return);break;case 1:Ws(f,f.return);var y=f.stateNode;if(typeof y.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(M){It(i,n,M)}}break;case 5:Ws(f,f.return);break;case 22:if(f.memoizedState!==null){Bm(h);continue}}m!==null?(m.return=f,Le=m):Bm(h)}d=d.sibling}e:for(d=null,h=t;;){if(h.tag===5){if(d===null){d=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=kg("display",a))}catch(M){It(t,t.return,M)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(M){It(t,t.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Kn(e,t),mi(t),i&4&&Om(t);break;case 21:break;default:Kn(e,t),mi(t)}}function mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(ly(n)){var i=n;break e}n=n.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(yo(r,""),i.flags&=-33);var s=Fm(t);df(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Fm(t);uf(t,o,a);break;default:throw Error(_e(161))}}catch(l){It(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Y1(t,e,n){Le=t,dy(t)}function dy(t,e,n){for(var i=(t.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||hl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||nn;o=hl;var c=nn;if(hl=a,(nn=l)&&!c)for(Le=r;Le!==null;)a=Le,l=a.child,a.tag===22&&a.memoizedState!==null?Hm(r):l!==null?(l.return=a,Le=l):Hm(r);for(;s!==null;)Le=s,dy(s),s=s.sibling;Le=r,hl=o,nn=c}zm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):zm(t)}}function zm(t){for(;Le!==null;){var e=Le;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:nn||Xc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!nn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ti(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Em(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Em(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&Mo(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}nn||e.flags&512&&cf(e)}catch(f){It(e,e.return,f)}}if(e===t){Le=null;break}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}}function Bm(t){for(;Le!==null;){var e=Le;if(e===t){Le=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Le=n;break}Le=e.return}}function Hm(t){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Xc(4,e)}catch(l){It(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){It(e,r,l)}}var s=e.return;try{cf(e)}catch(l){It(e,s,l)}break;case 5:var a=e.return;try{cf(e)}catch(l){It(e,a,l)}}}catch(l){It(e,e.return,l)}if(e===t){Le=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Le=o;break}Le=e.return}}var $1=Math.ceil,Tc=Ji.ReactCurrentDispatcher,Zh=Ji.ReactCurrentOwner,Xn=Ji.ReactCurrentBatchConfig,rt=0,Wt=null,kt=null,Yt=0,bn=0,js=Ur(0),zt=0,Io=null,us=0,qc=0,Kh=0,so=null,gn=null,Jh=0,ua=1/0,Fi=null,Ac=!1,ff=null,Er=null,pl=!1,gr=null,Cc=0,ao=0,hf=null,$l=-1,Zl=0;function dn(){return rt&6?Dt():$l!==-1?$l:$l=Dt()}function wr(t){return t.mode&1?rt&2&&Yt!==0?Yt&-Yt:N1.transition!==null?(Zl===0&&(Zl=$g()),Zl):(t=ht,t!==0||(t=window.event,t=t===void 0?16:nv(t.type)),t):1}function ci(t,e,n,i){if(50<ao)throw ao=0,hf=null,Error(_e(185));Go(t,n,i),(!(rt&2)||t!==Wt)&&(t===Wt&&(!(rt&2)&&(qc|=n),zt===4&&hr(t,Yt)),Mn(t,i),n===1&&rt===0&&!(e.mode&1)&&(ua=Dt()+500,Gc&&kr()))}function Mn(t,e){var n=t.callbackNode;N_(t,e);var i=uc(t,t===Wt?Yt:0);if(i===0)n!==null&&Zp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Zp(n),e===1)t.tag===0?L1(Vm.bind(null,t)):Sv(Vm.bind(null,t)),C1(function(){!(rt&6)&&kr()}),n=null;else{switch(Zg(i)){case 1:n=wh;break;case 4:n=qg;break;case 16:n=cc;break;case 536870912:n=Yg;break;default:n=cc}n=xy(n,fy.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function fy(t,e){if($l=-1,Zl=0,rt&6)throw Error(_e(327));var n=t.callbackNode;if(Qs()&&t.callbackNode!==n)return null;var i=uc(t,t===Wt?Yt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=bc(t,i);else{e=i;var r=rt;rt|=2;var s=py();(Wt!==t||Yt!==e)&&(Fi=null,ua=Dt()+500,is(t,e));do try{J1();break}catch(o){hy(t,o)}while(!0);Fh(),Tc.current=s,rt=r,kt!==null?e=0:(Wt=null,Yt=0,e=zt)}if(e!==0){if(e===2&&(r=zd(t),r!==0&&(i=r,e=pf(t,r))),e===1)throw n=Io,is(t,0),hr(t,i),Mn(t,Dt()),n;if(e===6)hr(t,i);else{if(r=t.current.alternate,!(i&30)&&!Z1(r)&&(e=bc(t,i),e===2&&(s=zd(t),s!==0&&(i=s,e=pf(t,s))),e===1))throw n=Io,is(t,0),hr(t,i),Mn(t,Dt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:qr(t,gn,Fi);break;case 3:if(hr(t,i),(i&130023424)===i&&(e=Jh+500-Dt(),10<e)){if(uc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){dn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=qd(qr.bind(null,t,gn,Fi),e);break}qr(t,gn,Fi);break;case 4:if(hr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-li(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Dt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*$1(i/1960))-i,10<i){t.timeoutHandle=qd(qr.bind(null,t,gn,Fi),i);break}qr(t,gn,Fi);break;case 5:qr(t,gn,Fi);break;default:throw Error(_e(329))}}}return Mn(t,Dt()),t.callbackNode===n?fy.bind(null,t):null}function pf(t,e){var n=so;return t.current.memoizedState.isDehydrated&&(is(t,e).flags|=256),t=bc(t,e),t!==2&&(e=gn,gn=n,e!==null&&mf(e)),t}function mf(t){gn===null?gn=t:gn.push.apply(gn,t)}function Z1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ui(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function hr(t,e){for(e&=~Kh,e&=~qc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-li(e),i=1<<n;t[n]=-1,e&=~i}}function Vm(t){if(rt&6)throw Error(_e(327));Qs();var e=uc(t,0);if(!(e&1))return Mn(t,Dt()),null;var n=bc(t,e);if(t.tag!==0&&n===2){var i=zd(t);i!==0&&(e=i,n=pf(t,i))}if(n===1)throw n=Io,is(t,0),hr(t,e),Mn(t,Dt()),n;if(n===6)throw Error(_e(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,qr(t,gn,Fi),Mn(t,Dt()),null}function Qh(t,e){var n=rt;rt|=1;try{return t(e)}finally{rt=n,rt===0&&(ua=Dt()+500,Gc&&kr())}}function ds(t){gr!==null&&gr.tag===0&&!(rt&6)&&Qs();var e=rt;rt|=1;var n=Xn.transition,i=ht;try{if(Xn.transition=null,ht=1,t)return t()}finally{ht=i,Xn.transition=n,rt=e,!(rt&6)&&kr()}}function ep(){bn=js.current,Mt(js)}function is(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,A1(n)),kt!==null)for(n=kt.return;n!==null;){var i=n;switch(Dh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&mc();break;case 3:la(),Mt(_n),Mt(sn),Gh();break;case 5:Vh(i);break;case 4:la();break;case 13:Mt(Ct);break;case 19:Mt(Ct);break;case 10:Oh(i.type._context);break;case 22:case 23:ep()}n=n.return}if(Wt=t,kt=t=Tr(t.current,null),Yt=bn=e,zt=0,Io=null,Kh=qc=us=0,gn=so=null,es!==null){for(e=0;e<es.length;e++)if(n=es[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}es=null}return t}function hy(t,e){do{var n=kt;try{if(Fh(),Xl.current=wc,Ec){for(var i=Rt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ec=!1}if(cs=0,Gt=Ot=Rt=null,io=!1,Po=0,Zh.current=null,n===null||n.return===null){zt=1,Io=e,kt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=Yt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=o,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=Rm(a);if(m!==null){m.flags&=-257,Pm(m,a,o,s,e),m.mode&1&&bm(s,c,e),e=m,l=c;var y=e.updateQueue;if(y===null){var M=new Set;M.add(l),e.updateQueue=M}else y.add(l);break e}else{if(!(e&1)){bm(s,c,e),tp();break e}l=Error(_e(426))}}else if(wt&&o.mode&1){var p=Rm(a);if(p!==null){!(p.flags&65536)&&(p.flags|=256),Pm(p,a,o,s,e),Uh(ca(l,o));break e}}s=l=ca(l,o),zt!==4&&(zt=2),so===null?so=[s]:so.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=Zv(s,l,e);Mm(s,u);break e;case 1:o=l;var g=s.type,v=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Er===null||!Er.has(v)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=Kv(s,o,e);Mm(s,x);break e}}s=s.return}while(s!==null)}gy(n)}catch(R){e=R,kt===n&&n!==null&&(kt=n=n.return);continue}break}while(!0)}function py(){var t=Tc.current;return Tc.current=wc,t===null?wc:t}function tp(){(zt===0||zt===3||zt===2)&&(zt=4),Wt===null||!(us&268435455)&&!(qc&268435455)||hr(Wt,Yt)}function bc(t,e){var n=rt;rt|=2;var i=py();(Wt!==t||Yt!==e)&&(Fi=null,is(t,e));do try{K1();break}catch(r){hy(t,r)}while(!0);if(Fh(),rt=n,Tc.current=i,kt!==null)throw Error(_e(261));return Wt=null,Yt=0,zt}function K1(){for(;kt!==null;)my(kt)}function J1(){for(;kt!==null&&!E_();)my(kt)}function my(t){var e=yy(t.alternate,t,bn);t.memoizedProps=t.pendingProps,e===null?gy(t):kt=e,Zh.current=null}function gy(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=j1(n,e),n!==null){n.flags&=32767,kt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{zt=6,kt=null;return}}else if(n=W1(n,e,bn),n!==null){kt=n;return}if(e=e.sibling,e!==null){kt=e;return}kt=e=t}while(e!==null);zt===0&&(zt=5)}function qr(t,e,n){var i=ht,r=Xn.transition;try{Xn.transition=null,ht=1,Q1(t,e,n,i)}finally{Xn.transition=r,ht=i}return null}function Q1(t,e,n,i){do Qs();while(gr!==null);if(rt&6)throw Error(_e(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(_e(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(I_(t,s),t===Wt&&(kt=Wt=null,Yt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||pl||(pl=!0,xy(cc,function(){return Qs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Xn.transition,Xn.transition=null;var a=ht;ht=1;var o=rt;rt|=4,Zh.current=null,q1(t,n),uy(n,t),x1(jd),dc=!!Wd,jd=Wd=null,t.current=n,Y1(n),w_(),rt=o,ht=a,Xn.transition=s}else t.current=n;if(pl&&(pl=!1,gr=t,Cc=r),s=t.pendingLanes,s===0&&(Er=null),C_(n.stateNode),Mn(t,Dt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ac)throw Ac=!1,t=ff,ff=null,t;return Cc&1&&t.tag!==0&&Qs(),s=t.pendingLanes,s&1?t===hf?ao++:(ao=0,hf=t):ao=0,kr(),null}function Qs(){if(gr!==null){var t=Zg(Cc),e=Xn.transition,n=ht;try{if(Xn.transition=null,ht=16>t?16:t,gr===null)var i=!1;else{if(t=gr,gr=null,Cc=0,rt&6)throw Error(_e(331));var r=rt;for(rt|=4,Le=t.current;Le!==null;){var s=Le,a=s.child;if(Le.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Le=c;Le!==null;){var d=Le;switch(d.tag){case 0:case 11:case 15:ro(8,d,s)}var h=d.child;if(h!==null)h.return=d,Le=h;else for(;Le!==null;){d=Le;var f=d.sibling,m=d.return;if(oy(d),d===c){Le=null;break}if(f!==null){f.return=m,Le=f;break}Le=m}}}var y=s.alternate;if(y!==null){var M=y.child;if(M!==null){y.child=null;do{var p=M.sibling;M.sibling=null,M=p}while(M!==null)}}Le=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Le=a;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ro(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,Le=u;break e}Le=s.return}}var g=t.current;for(Le=g;Le!==null;){a=Le;var v=a.child;if(a.subtreeFlags&2064&&v!==null)v.return=a,Le=v;else e:for(a=g;Le!==null;){if(o=Le,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Xc(9,o)}}catch(R){It(o,o.return,R)}if(o===a){Le=null;break e}var x=o.sibling;if(x!==null){x.return=o.return,Le=x;break e}Le=o.return}}if(rt=r,kr(),Ei&&typeof Ei.onPostCommitFiberRoot=="function")try{Ei.onPostCommitFiberRoot(Oc,t)}catch{}i=!0}return i}finally{ht=n,Xn.transition=e}}return!1}function Gm(t,e,n){e=ca(n,e),e=Zv(t,e,1),t=Mr(t,e,1),e=dn(),t!==null&&(Go(t,1,e),Mn(t,e))}function It(t,e,n){if(t.tag===3)Gm(t,t,n);else for(;e!==null;){if(e.tag===3){Gm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Er===null||!Er.has(i))){t=ca(n,t),t=Kv(e,t,1),e=Mr(e,t,1),t=dn(),e!==null&&(Go(e,1,t),Mn(e,t));break}}e=e.return}}function eS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=dn(),t.pingedLanes|=t.suspendedLanes&n,Wt===t&&(Yt&n)===n&&(zt===4||zt===3&&(Yt&130023424)===Yt&&500>Dt()-Jh?is(t,0):Kh|=n),Mn(t,e)}function vy(t,e){e===0&&(t.mode&1?(e=rl,rl<<=1,!(rl&130023424)&&(rl=4194304)):e=1);var n=dn();t=Yi(t,e),t!==null&&(Go(t,e,n),Mn(t,n))}function tS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),vy(t,n)}function nS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),vy(t,n)}var yy;yy=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||_n.current)yn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return yn=!1,G1(t,e,n);yn=!!(t.flags&131072)}else yn=!1,wt&&e.flags&1048576&&Mv(e,yc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Yl(t,e),t=e.pendingProps;var r=sa(e,sn.current);Js(e,n),r=jh(null,e,i,t,r,n);var s=Xh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Sn(i)?(s=!0,gc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Bh(e),r.updater=jc,e.stateNode=r,r._reactInternals=e,ef(e,i,t,n),e=rf(null,e,i,!0,s,n)):(e.tag=0,wt&&s&&Ih(e),ln(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Yl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=rS(i),t=ti(i,t),r){case 0:e=nf(null,e,i,t,n);break e;case 1:e=Im(null,e,i,t,n);break e;case 11:e=Lm(null,e,i,t,n);break e;case 14:e=Nm(null,e,i,ti(i.type,t),n);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ti(i,r),nf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ti(i,r),Im(t,e,i,r,n);case 3:e:{if(ty(e),t===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,bv(t,e),Sc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ca(Error(_e(423)),e),e=Dm(t,e,i,n,r);break e}else if(i!==r){r=ca(Error(_e(424)),e),e=Dm(t,e,i,n,r);break e}else for(Pn=Sr(e.stateNode.containerInfo.firstChild),Nn=e,wt=!0,ii=null,n=Av(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(aa(),i===r){e=$i(t,e,n);break e}ln(t,e,i,n)}e=e.child}return e;case 5:return Rv(e),t===null&&Kd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Xd(i,r)?a=null:s!==null&&Xd(i,s)&&(e.flags|=32),ey(t,e),ln(t,e,a,n),e.child;case 6:return t===null&&Kd(e),null;case 13:return ny(t,e,n);case 4:return Hh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=oa(e,null,i,n):ln(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ti(i,r),Lm(t,e,i,r,n);case 7:return ln(t,e,e.pendingProps,n),e.child;case 8:return ln(t,e,e.pendingProps.children,n),e.child;case 12:return ln(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,yt(xc,i._currentValue),i._currentValue=a,s!==null)if(ui(s.value,a)){if(s.children===r.children&&!_n.current){e=$i(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Gi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Jd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(_e(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Jd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}ln(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Js(e,n),r=qn(r),i=i(r),e.flags|=1,ln(t,e,i,n),e.child;case 14:return i=e.type,r=ti(i,e.pendingProps),r=ti(i.type,r),Nm(t,e,i,r,n);case 15:return Jv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ti(i,r),Yl(t,e),e.tag=1,Sn(i)?(t=!0,gc(e)):t=!1,Js(e,n),$v(e,i,r),ef(e,i,r,n),rf(null,e,i,!0,t,n);case 19:return iy(t,e,n);case 22:return Qv(t,e,n)}throw Error(_e(156,e.tag))};function xy(t,e){return Xg(t,e)}function iS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,e,n,i){return new iS(t,e,n,i)}function np(t){return t=t.prototype,!(!t||!t.isReactComponent)}function rS(t){if(typeof t=="function")return np(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sh)return 11;if(t===Mh)return 14}return 2}function Tr(t,e){var n=t.alternate;return n===null?(n=Wn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Kl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")np(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Us:return rs(n.children,r,s,e);case _h:a=8,r|=8;break;case wd:return t=Wn(12,n,e,r|2),t.elementType=wd,t.lanes=s,t;case Td:return t=Wn(13,n,e,r),t.elementType=Td,t.lanes=s,t;case Ad:return t=Wn(19,n,e,r),t.elementType=Ad,t.lanes=s,t;case Rg:return Yc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Cg:a=10;break e;case bg:a=9;break e;case Sh:a=11;break e;case Mh:a=14;break e;case cr:a=16,i=null;break e}throw Error(_e(130,t==null?t:typeof t,""))}return e=Wn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function rs(t,e,n,i){return t=Wn(7,t,i,e),t.lanes=n,t}function Yc(t,e,n,i){return t=Wn(22,t,i,e),t.elementType=Rg,t.lanes=n,t.stateNode={isHidden:!1},t}function Fu(t,e,n){return t=Wn(6,t,null,e),t.lanes=n,t}function Ou(t,e,n){return e=Wn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function sS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=yu(0),this.expirationTimes=yu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function ip(t,e,n,i,r,s,a,o,l){return t=new sS(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Wn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bh(s),t}function aS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ds,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function _y(t){if(!t)return Pr;t=t._reactInternals;e:{if(gs(t)!==t||t.tag!==1)throw Error(_e(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Sn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(t.tag===1){var n=t.type;if(Sn(n))return _v(t,n,e)}return e}function Sy(t,e,n,i,r,s,a,o,l){return t=ip(n,i,!0,t,r,s,a,o,l),t.context=_y(null),n=t.current,i=dn(),r=wr(n),s=Gi(i,r),s.callback=e??null,Mr(n,s,r),t.current.lanes=r,Go(t,r,i),Mn(t,i),t}function $c(t,e,n,i){var r=e.current,s=dn(),a=wr(r);return n=_y(n),e.context===null?e.context=n:e.pendingContext=n,e=Gi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Mr(r,e,a),t!==null&&(ci(t,r,a,s),jl(t,r,a)),a}function Rc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Wm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function rp(t,e){Wm(t,e),(t=t.alternate)&&Wm(t,e)}function oS(){return null}var My=typeof reportError=="function"?reportError:function(t){console.error(t)};function sp(t){this._internalRoot=t}Zc.prototype.render=sp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(_e(409));$c(t,e,null,null)};Zc.prototype.unmount=sp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ds(function(){$c(null,t,null,null)}),e[qi]=null}};function Zc(t){this._internalRoot=t}Zc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Qg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<fr.length&&e!==0&&e<fr[n].priority;n++);fr.splice(n,0,t),n===0&&tv(t)}};function ap(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Kc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function jm(){}function lS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Rc(a);s.call(c)}}var a=Sy(e,i,t,0,null,!1,!1,"",jm);return t._reactRootContainer=a,t[qi]=a.current,To(t.nodeType===8?t.parentNode:t),ds(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Rc(l);o.call(c)}}var l=ip(t,0,!1,null,null,!1,!1,"",jm);return t._reactRootContainer=l,t[qi]=l.current,To(t.nodeType===8?t.parentNode:t),ds(function(){$c(e,l,n,i)}),l}function Jc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Rc(a);o.call(l)}}$c(e,a,t,r)}else a=lS(n,e,t,r,i);return Rc(a)}Kg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Xa(e.pendingLanes);n!==0&&(Th(e,n|1),Mn(e,Dt()),!(rt&6)&&(ua=Dt()+500,kr()))}break;case 13:ds(function(){var i=Yi(t,1);if(i!==null){var r=dn();ci(i,t,1,r)}}),rp(t,1)}};Ah=function(t){if(t.tag===13){var e=Yi(t,134217728);if(e!==null){var n=dn();ci(e,t,134217728,n)}rp(t,134217728)}};Jg=function(t){if(t.tag===13){var e=wr(t),n=Yi(t,e);if(n!==null){var i=dn();ci(n,t,e,i)}rp(t,e)}};Qg=function(){return ht};ev=function(t,e){var n=ht;try{return ht=t,e()}finally{ht=n}};kd=function(t,e,n){switch(e){case"input":if(Rd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Vc(i);if(!r)throw Error(_e(90));Lg(i),Rd(i,r)}}}break;case"textarea":Ig(t,n);break;case"select":e=n.value,e!=null&&Ys(t,!!n.multiple,e,!1)}};Bg=Qh;Hg=ds;var cS={usingClientEntryPoint:!1,Events:[jo,zs,Vc,Og,zg,Qh]},ka={findFiberByHostInstance:Qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},uS={bundleType:ka.bundleType,version:ka.version,rendererPackageName:ka.rendererPackageName,rendererConfig:ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ji.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Wg(t),t===null?null:t.stateNode},findFiberByHostInstance:ka.findFiberByHostInstance||oS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{Oc=ml.inject(uS),Ei=ml}catch{}}Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cS;Un.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ap(e))throw Error(_e(200));return aS(t,e,null,n)};Un.createRoot=function(t,e){if(!ap(t))throw Error(_e(299));var n=!1,i="",r=My;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ip(t,1,!1,null,null,n,!1,i,r),t[qi]=e.current,To(t.nodeType===8?t.parentNode:t),new sp(e)};Un.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(_e(188)):(t=Object.keys(t).join(","),Error(_e(268,t)));return t=Wg(e),t=t===null?null:t.stateNode,t};Un.flushSync=function(t){return ds(t)};Un.hydrate=function(t,e,n){if(!Kc(e))throw Error(_e(200));return Jc(null,t,e,!0,n)};Un.hydrateRoot=function(t,e,n){if(!ap(t))throw Error(_e(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=My;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Sy(e,null,t,1,n??null,r,!1,s,a),t[qi]=e.current,To(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Zc(e)};Un.render=function(t,e,n){if(!Kc(e))throw Error(_e(200));return Jc(null,t,e,!1,n)};Un.unmountComponentAtNode=function(t){if(!Kc(t))throw Error(_e(40));return t._reactRootContainer?(ds(function(){Jc(null,null,t,!1,function(){t._reactRootContainer=null,t[qi]=null})}),!0):!1};Un.unstable_batchedUpdates=Qh;Un.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Kc(n))throw Error(_e(200));if(t==null||t._reactInternals===void 0)throw Error(_e(38));return Jc(t,e,n,!1,i)};Un.version="18.3.1-next-f1338f8080-20240426";function Ey(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ey)}catch(t){console.error(t)}}Ey(),Eg.exports=Un;var dS=Eg.exports,Xm=dS;Md.createRoot=Xm.createRoot,Md.hydrateRoot=Xm.hydrateRoot;/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),wy=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=pe.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...o},l)=>pe.createElement("svg",{ref:l,...hS,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:wy("lucide",r),...o},[...a.map(([c,d])=>pe.createElement(c,d)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=(t,e)=>{const n=pe.forwardRef(({className:i,...r},s)=>pe.createElement(pS,{ref:s,iconNode:e,className:wy(`lucide-${fS(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=Ge("ArrowLeftRight",[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=Ge("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=Ge("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qc=Ge("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=Ge("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=Ge("ChevronsUp",[["path",{d:"m17 11-5-5-5 5",key:"e8nh98"}],["path",{d:"m17 18-5-5-5 5",key:"2avn1x"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=Ge("CloudLightning",[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973",key:"1cez44"}],["path",{d:"m13 12-3 5h4l-3 5",key:"1t22er"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=Ge("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=Ge("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=Ge("Earth",[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"1tzkfa"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"14pb5j"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=Ge("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=Ge("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=Ge("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=Ge("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=Ge("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=Ge("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jl=Ge("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=Ge("Orbit",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416",key:"eohfx2"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416",key:"19pvbm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=Ge("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=Ge("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=Ge("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=Ge("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=Ge("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=Ge("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=Ge("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=Ge("Rotate3d",[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",key:"10n0gc"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814",key:"16shm9"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",key:"1lxi77"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=Ge("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=Ge("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=Ge("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=Ge("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ym=Ge("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=Ge("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=Ge("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=Ge("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=Ge("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=Ge("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=Ge("Sunrise",[["path",{d:"M12 2v8",key:"1q4o3n"}],["path",{d:"m4.93 10.93 1.41 1.41",key:"2a7f42"}],["path",{d:"M2 18h2",key:"j10viu"}],["path",{d:"M20 18h2",key:"wocana"}],["path",{d:"m19.07 10.93-1.41 1.41",key:"15zs5n"}],["path",{d:"M22 22H2",key:"19qnx5"}],["path",{d:"m8 6 4-4 4 4",key:"ybng9g"}],["path",{d:"M16 18a4 4 0 0 0-8 0",key:"1lzouq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=Ge("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dp=Ge("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=Ge("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=Ge("Vibrate",[["path",{d:"m2 8 2 2-2 2 2 2-2 2",key:"sv1b1"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2",key:"101i4y"}],["rect",{width:"8",height:"14",x:"8",y:"5",rx:"1",key:"1oyrl4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=Ge("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=Ge("Waves",[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=Ge("Wifi",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=Ge("Wind",[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=Ge("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=Ge("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);function Iy(t){const e=new URL(t.replace(/^ws/i,"http")),n=/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(e.hostname)&&/^[\d.]+$/.test(e.hostname);if(e.username||e.password||e.search||e.hash||e.pathname!=="/"||!(e.protocol==="https:"||e.protocol==="http:"&&n))throw Error("Use HTTPS or a private Wi-Fi IP address.");return e.origin}const nr=()=>window.LightWarsUpdates;function WS(t,e){const[n,i]=pe.useState(null),[r,s]=pe.useState(""),[a,o]=pe.useState(!1),[l,c]=pe.useState("idle"),d=pe.useRef(0),h=pe.useRef(0),f=t.autoUpdate!==!1,m=t.serverUrl==="ws://127.0.0.1:8080"?"":t.serverUrl,y=t.updateServer||m,M=g=>{nr().download(g.base,g.versionCode,g.size,g.sha256),c("downloading"),s("Downloading and verifying…")};pe.useEffect(()=>{if(l!=="downloading")return;const g=setInterval(()=>{const v=nr().state();v!=="downloading"&&(c(v),s(v==="ready"?"Verified · Ready to install":"Could not verify the update. Check the source and signing key."))},600);return()=>clearInterval(g)},[l]);async function p(g=y,v=!1){if(!nr()||l==="downloading")return;const x=++d.current;s("Checking…"),c("checking"),i(null),h.current=Date.now();const R=new AbortController,w=setTimeout(()=>R.abort(),8500);try{if(!g)throw Error("Add an update server first.");const T=Iy(g),L=nr().packageId(),E=await fetch(T+"/api/update/"+L,{signal:R.signal,cache:"no-store"});if(!E.ok)throw Error("No signed release published for this app.");const S=await E.json();if(x!==d.current)return;if(L!==S.packageId||!Number.isSafeInteger(S.versionCode)||!Number.isSafeInteger(S.size)||S.size<=0||S.size>134217728||!/^[a-f0-9]{64}$/.test(S.sha256)||typeof S.version!="string")throw Error("Invalid update details.");if(S.versionCode<=nr().version()){s("You’re up to date."),c("idle");return}const A={...S,base:T};i(A),o(!1),c("available"),s("Update available · "+S.version),!v&&f&&nr().unmetered()&&M(A)}catch(T){x===d.current&&(s(T.message||"Unable to check for updates."),c("idle"))}finally{clearTimeout(w)}}return pe.useEffect(()=>{d.current++,h.current=0,i(null),o(!1),s("")},[y,f]),pe.useEffect(()=>{if(!nr()||e!=="home"||!f||!y)return;const g=()=>{!document.hidden&&Date.now()-h.current>216e5&&p()};g();const v=setInterval(g,36e5);return document.addEventListener("visibilitychange",g),()=>{clearInterval(v),document.removeEventListener("visibilitychange",g)}},[y,f,e]),{release:n,status:r,phase:l,auto:f,url:y,hidden:a,dismiss:o,check:p,act:()=>{l==="ready"?(s("If prompted, allow installs, return and tap Install again."),nr().install(n.sha256)):n&&M(n)},label:l==="ready"?"INSTALL":"DOWNLOAD"}}function jS({updates:t}){return!t.release||t.hidden||t.phase==="downloading"?null:_.jsx("div",{className:"updateShade",children:_.jsxs("section",{className:"glass",children:[_.jsx("span",{className:"micro",children:"LIGHT WARS AR"}),_.jsxs("strong",{className:"pageTitle",children:["UPDATE ",t.release.version]}),_.jsx("p",{children:t.status}),_.jsxs("div",{className:"horizontal",children:[_.jsx("button",{className:"outline",onClick:()=>t.dismiss(!0),children:"LATER"}),_.jsxs("button",{className:"primary",onClick:t.act,children:[_.jsx(yS,{size:16}),t.label]})]})]})})}function XS({updates:t,settings:e,save:n}){const[i,r]=pe.useState(e.updateServer||""),[s,a]=pe.useState("");return _.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"glass",children:[_.jsx("span",{className:"micro",children:"Automatic updates"}),_.jsxs("div",{className:"setting",children:[_.jsxs("span",{children:[_.jsx(Py,{}),"Check on launch"]}),_.jsx("button",{role:"switch","aria-label":"Automatic updates","aria-checked":t.auto,className:"lw-toggle "+(t.auto?"on":""),onClick:()=>n({autoUpdate:!t.auto})})]}),_.jsx("p",{children:"Downloads new versions on unmetered networks. Android asks before installing."}),_.jsx("p",{children:"Use the game server or enter a separate update address for local play."})]}),_.jsxs("div",{className:"glass",children:[_.jsx("span",{className:"micro",children:"Update server"}),_.jsx("input",{disabled:t.phase==="downloading",placeholder:"https://your-server","aria-label":"Update server",value:i,onChange:o=>{r(o.target.value),a("")}}),_.jsxs("div",{className:"horizontal",children:[_.jsx("button",{className:"outline",disabled:["downloading","checking"].includes(t.phase),onClick:()=>{try{const o=i.trim()?Iy(i.trim()):"",l=o||(e.serverUrl==="ws://127.0.0.1:8080"?"":e.serverUrl);n({updateServer:o}),a(""),setTimeout(()=>t.check(l,!0),100)}catch(o){a(o.message)}},children:"SAVE & CHECK"}),t.release&&t.phase!=="downloading"&&_.jsx("button",{className:"primary",onClick:t.act,children:t.label})]}),_.jsx("p",{role:"status",children:s||t.status||"Pulse · 3.5.0"})]})]})}function gf(){const t=globalThis.crypto?.getRandomValues(new Uint8Array(12));return t?Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""):""}const Dy=t=>typeof t=="string"&&/^[a-f0-9]{24}$/.test(t);function qS(t,e,n,i){const r=t.squadMemory||[];if(t.settings?.rememberTeams===!1||e.mode!=="teams"||!n)return r;const s=new Map(r.map(o=>[o.id,o])),a=new Set;for(const o of e.room?.players||[]){if(o.id===n.id||!Dy(o.playId)||o.playId===t.playId||a.has(o.playId))continue;a.add(o.playId);const l=s.get(o.playId),c=n.team===o.team;s.set(o.playId,{id:o.playId,name:o.callsign,ally:c,last:i,together:(l?.together||0)+Number(c),against:(l?.against||0)+ +!c})}return[...s.values()].sort((o,l)=>l.last-o.last).slice(0,60)}function YS(t,e){if(t.mode!=="teams"||e.settings?.rememberTeams===!1)return null;const n=t.players.find(o=>o.id===t.hostId);if(!n)return null;const i=n.team==="blue"?"red":"blue",r=t.players.filter(o=>o!==n).map(o=>{const l=e.squadMemory?.find(c=>c.id===o.playId);return{p:o,known:l,weight:l?(l.ally?1:-1)*(10+Math.min(8,l.ally?l.together:l.against)):0}});if(!r.some(o=>o.known))return null;r.sort((o,l)=>l.weight-o.weight||+(l.p.team===n.team)-+(o.p.team===n.team));const s=t.players.length,a=Math.max(Math.floor(s/2)-1,Math.min(Math.ceil(s/2)-1,r.filter(o=>o.weight>0).length));return r.map(({p:o},l)=>({id:o.id,team:l<a?n.team:i}))}const Pt={onyx:{id:"onyx",name:"ONYX-7",subtitle:"Heavy Revolver",category:"SIDEARM",rarity:"common",unlockCost:0,unlockLevel:1,fireMode:"semi",baseStats:{damage:58,fireRate:220,magSize:6,reserveMags:4,reloadMs:1450,accuracy:86,recoil:.72,blastRadius:0,pellets:1,adsZoom:1.28},ammoVisual:"shells_brass",parts:{muzzle:{label:"MUZZLE",maxTier:3,stat:"accuracy",perTier:4,unit:"ACC",costs:[90,160,260],names:["Ported Brake","Tri-Vented Comp","Onyx Suppressor"]},barrel:{label:"BARREL",maxTier:3,stat:"damage",perTier:6,unit:"DMG",costs:[110,190,300],names:['Rifled 6" Barrel',"Reinforced Rail","Railgun Core"]},scope:{label:"SCOPE",maxTier:3,stat:"adsZoom",perTier:.1,unit:"ZOOM",costs:[80,140,230],names:["Glow Iron Sight","Micro Reflex","Holo Optic"]},trigger:{label:"TRIGGER",maxTier:3,stat:"fireRate",perTier:22,unit:"RPM",costs:[95,165,255],names:["Hair Trigger","Match Sear","Binary Pulse"]},magWell:{label:"MAG WELL",maxTier:3,stat:"magSize",perTier:1,unit:"RDS",costs:[100,180,280],names:["Speedloader","7-Round Drum","8-Round Overcharge"]},grip:{label:"GRIP",maxTier:2,stat:"reloadMs",perTier:-180,unit:"MS",costs:[85,175],names:["Tactical Polymer","Carbon Ergo Grip"]}}},smg:{id:"smg",name:"VIPER SMG",subtitle:"Tactical Folding SMG",category:"SMG",rarity:"rare",unlockCost:450,unlockLevel:2,fireMode:"auto",baseStats:{damage:28,fireRate:810,magSize:24,reserveMags:4,reloadMs:1650,accuracy:74,recoil:.48,blastRadius:0,pellets:1,adsZoom:1.24},ammoVisual:"bullets",parts:{muzzle:{label:"MUZZLE",maxTier:3,stat:"accuracy",perTier:5,unit:"ACC",costs:[100,180,290],names:["Flash Hider","Tactical Brake","Whisper Suppressor"]},barrel:{label:"BARREL",maxTier:3,stat:"damage",perTier:4,unit:"DMG",costs:[120,210,330],names:["Extended Shroud","Plasma Liners","Apex Heavy Barrel"]},scope:{label:"SCOPE",maxTier:3,stat:"adsZoom",perTier:.08,unit:"ZOOM",costs:[90,160,250],names:["CQB Iron Sight","Red Dot Sight","Compact Holo"]},trigger:{label:"TRIGGER",maxTier:3,stat:"fireRate",perTier:55,unit:"RPM",costs:[110,195,310],names:["Lightened Bolt","Rapid Cycling","Overclocked Drive"]},magWell:{label:"MAG WELL",maxTier:3,stat:"magSize",perTier:4,unit:"RDS",costs:[115,200,320],names:["Extended Stick","Dual Clamp Mag","High-Cap Drum"]},grip:{label:"GRIP",maxTier:2,stat:"reloadMs",perTier:-220,unit:"MS",costs:[105,210],names:["Angled Foregrip","Tactical Vertical"]}}},shotgun:{id:"shotgun",name:"STRIKER SG",subtitle:"Tactical Bullpup Shotgun",category:"SHOTGUN",rarity:"epic",unlockCost:700,unlockLevel:3,fireMode:"pump",baseStats:{damage:108,fireRate:105,magSize:6,reserveMags:4,reloadMs:2050,accuracy:68,recoil:1.05,blastRadius:0,pellets:6,adsZoom:1.22},ammoVisual:"shells_red",parts:{muzzle:{label:"MUZZLE",maxTier:3,stat:"accuracy",perTier:6,unit:"ACC",costs:[125,220,340],names:["Duckbill Choke","Tight Bore Choke","Breacher Comp"]},barrel:{label:"BARREL",maxTier:3,stat:"damage",perTier:14,unit:"DMG",costs:[140,250,390],names:["Heavy Bore","Magnum Chamber","Flechette Core"]},scope:{label:"SCOPE",maxTier:3,stat:"adsZoom",perTier:.09,unit:"ZOOM",costs:[110,185,280],names:["Ghost Ring","Wide Reflex","Striker Holo"]},trigger:{label:"TRIGGER",maxTier:3,stat:"fireRate",perTier:12,unit:"RPM",costs:[130,225,350],names:["Slam-Fire Sear","Auto-Assist Pump","Semi-Auto Conversion"]},magWell:{label:"MAG WELL",maxTier:3,stat:"magSize",perTier:1,unit:"RDS",costs:[135,235,360],names:["Extended Tube","Twin-Feed Tube","Rotary Shell Box"]},grip:{label:"GRIP",maxTier:2,stat:"reloadMs",perTier:-260,unit:"MS",costs:[120,240],names:["Ribbed Pump","Quick-Slide Forend"]}}},arx:{id:"arx",name:"ARX MK2",subtitle:"Season Flagship Rifle",category:"ASSAULT RIFLE",rarity:"epic",unlockCost:900,unlockLevel:4,fireMode:"auto",baseStats:{damage:72,fireRate:540,magSize:10,reserveMags:4,reloadMs:1750,accuracy:88,recoil:.56,blastRadius:0,pellets:1,adsZoom:1.42},ammoVisual:"shells_red",parts:{muzzle:{label:"MUZZLE",maxTier:3,stat:"accuracy",perTier:4,unit:"ACC",costs:[130,230,360],names:["Tactical Flash","Triple-Baffle Brake","ARX Silencer"]},barrel:{label:"BARREL",maxTier:3,stat:"damage",perTier:6,unit:"DMG",costs:[140,260,410],names:["Vented Coil Barrel","Mark-2 Rail Barrel","Hyper-Velocity Core"]},scope:{label:"SCOPE",maxTier:3,stat:"adsZoom",perTier:.14,unit:"ZOOM",costs:[125,215,330],names:["ARX Holo Sight","Dual-Zoom Optic","Tactical Thermal Holo"]},trigger:{label:"TRIGGER",maxTier:3,stat:"fireRate",perTier:48,unit:"RPM",costs:[135,240,370],names:["Match Trigger","Pulse-Assisted","Apex Full-Auto"]},magWell:{label:"MAG WELL",maxTier:3,stat:"magSize",perTier:6,unit:"RDS",costs:[145,255,390],names:["16-Rd Tactical","22-Rd Extended","30-Rd High-Cap"]},grip:{label:"GRIP",maxTier:2,stat:"reloadMs",perTier:-240,unit:"MS",costs:[130,250],names:["Skeleton Foregrip","Gyro-Stabilized Grip"]}}},rpg90:{id:"rpg90",name:"RPG90",subtitle:"Blast-Zone Rocket Launcher",category:"HEAVY",rarity:"legendary",unlockCost:1400,unlockLevel:6,fireMode:"rocket",baseStats:{damage:165,fireRate:52,magSize:2,reserveMags:4,reloadMs:2500,accuracy:80,recoil:1.35,blastRadius:3.8,pellets:1,adsZoom:1.35},ammoVisual:"rockets",parts:{muzzle:{label:"MUZZLE",maxTier:3,stat:"blastRadius",perTier:.6,unit:"M",costs:[180,310,480],names:["Wide Exhaust Cone","Thermobaric Nozzle","Nova Blast Ring"]},barrel:{label:"BARREL",maxTier:3,stat:"damage",perTier:24,unit:"DMG",costs:[200,350,540],names:["HE Warhead Tube","Plasma-Tipped Tube","Titan Piercer Tube"]},scope:{label:"SCOPE",maxTier:3,stat:"adsZoom",perTier:.15,unit:"ZOOM",costs:[160,280,420],names:["Rangefinder Iron","Smart Lock Sight","Ballistic Holo"]},trigger:{label:"TRIGGER",maxTier:3,stat:"fireRate",perTier:8,unit:"RPM",costs:[170,290,450],names:["Instant Igniter","Rapid Thruster","Twin-Stage Launch"]},magWell:{label:"MAG WELL",maxTier:3,stat:"magSize",perTier:1,unit:"RDS",costs:[190,340,520],names:["3-Tube Pod","4-Tube Pod","5-Tube Salvo Pod"]},grip:{label:"GRIP",maxTier:2,stat:"reloadMs",perTier:-380,unit:"MS",costs:[175,340],names:["Shoulder Brace","Auto-Loader Harness"]}}}};Pt.flux={...Pt.smg,id:"flux",name:"FLUX 9",subtitle:"Twin Arc",category:"PULSE",unlockCost:350,unlockLevel:1,baseStats:{...Pt.smg.baseStats,damage:21,fireRate:960,magSize:32,reloadMs:1400,recoil:.32,accuracy:79}};Pt.prism={...Pt.onyx,id:"prism",name:"PRISM LX",subtitle:"Resonance Array",category:"BEAM",rarity:"rare",unlockCost:650,unlockLevel:3,baseStats:{...Pt.onyx.baseStats,damage:81,fireRate:270,magSize:8,reloadMs:1880,recoil:.61,accuracy:88,adsZoom:1.55}};const Uy=Object.keys(Pt),eu=["muzzle","barrel","scope","trigger","magWell","grip"];function Pc(t,e={},n=!1){const i=Pt[t]||Pt.onyx,r={...i.baseStats};if(n)return r;for(const s of eu){const a=i.parts[s],o=Math.max(0,Math.min(a.maxTier,Number(e[s]||0)));o>0&&(r[a.stat]=Number((r[a.stat]+a.perTier*o).toFixed(2)))}return r.accuracy=Math.min(100,r.accuracy),r.reloadMs=Math.max(650,r.reloadMs),r}function fp(t={}){let e=0;for(const r of eu)e+=Number(t[r]||0);const n=Math.min(10,1+Math.floor(e*.6)),i=1+Math.floor(e/2);return{gunLevel:n,mk:i,totalTiers:e}}const Wi={ion:{id:"ion",name:"Ion Storm",rarity:"mythic",primary:"#078eac",secondary:"#101923",accent:"#ff8e27",emissive:"#64faff",metalness:.6,roughness:.28},standard:{id:"standard",name:"Tactical Slate",rarity:"common",primary:"#3A4659",secondary:"#1E2736",accent:"#60A5FA",emissive:"#38BDF8",metalness:.62,roughness:.36},desert:{id:"desert",name:"Desert Ops",rarity:"common",primary:"#A88E68",secondary:"#262930",accent:"#E5C697",emissive:"#F59E0B",metalness:.38,roughness:.52},arctic:{id:"arctic",name:"Arctic Onyx",rarity:"rare",primary:"#E2E8F0",secondary:"#334155",accent:"#38BDF8",emissive:"#22D3EE",metalness:.55,roughness:.28},cobalt:{id:"cobalt",name:"Cobalt Strike",rarity:"rare",primary:"#1D4ED8",secondary:"#0F172A",accent:"#60A5FA",emissive:"#3B82F6",metalness:.72,roughness:.25},crimson:{id:"crimson",name:"Crimson Ops",rarity:"epic",primary:"#B91C1C",secondary:"#18181B",accent:"#FCA5A5",emissive:"#EF4444",metalness:.68,roughness:.28},carbon:{id:"carbon",name:"Carbon Stealth",rarity:"epic",primary:"#171A21",secondary:"#090B0F",accent:"#22D3EE",emissive:"#06B6D4",metalness:.82,roughness:.22},cyber_cyan:{id:"cyber_cyan",name:"Cyber Neon",rarity:"mythic",primary:"#0E7490",secondary:"#0F172A",accent:"#67E8F9",emissive:"#22D3EE",metalness:.78,roughness:.18},plasma_violet:{id:"plasma_violet",name:"Plasma Pulse",rarity:"mythic",primary:"#6D28D9",secondary:"#130D26",accent:"#D8B4FE",emissive:"#C084FC",metalness:.8,roughness:.18},gold_arx:{id:"gold_arx",name:"Gold Sovereign",rarity:"legendary",primary:"#D4AF37",secondary:"#1C1917",accent:"#FEF08A",emissive:"#FACC15",metalness:.94,roughness:.16},obsidian_gold:{id:"obsidian_gold",name:"Obsidian Apex",rarity:"legendary",primary:"#111827",secondary:"#090D16",accent:"#FACC15",emissive:"#F59E0B",metalness:.92,roughness:.15}},Lc={cyan:{id:"cyan",name:"Laser Cyan",color:"#38BDF8",rarity:"common"},amber:{id:"amber",name:"Solar Gold",color:"#FACC15",rarity:"rare"},crimson:{id:"crimson",name:"Crimson Beam",color:"#F43F5E",rarity:"epic"},emerald:{id:"emerald",name:"Venom Green",color:"#34D399",rarity:"rare"},violet:{id:"violet",name:"Hyper Violet",color:"#C084FC",rarity:"mythic"},white_hot:{id:"white_hot",name:"Supernova White",color:"#F8FAFC",rarity:"legendary"}},Do={sunset_squadron:{id:"sunset_squadron",name:"Sunset Squadron",rarity:"rare",gradient:"linear-gradient(180deg, #B45309 0%, #D97706 45%, #F59E0B 82%, #1C1917 83%)",accent:"#22D3EE",motif:"jets"},cobalt_grid:{id:"cobalt_grid",name:"Cobalt Vector",rarity:"common",gradient:"linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #2563EB 100%)",accent:"#60A5FA",motif:"grid"},warden_eye:{id:"warden_eye",name:"Warden Protocol",rarity:"epic",gradient:"linear-gradient(135deg, #18181B 0%, #450A0A 55%, #DC2626 100%)",accent:"#F87171",motif:"eye"},neon_pulse:{id:"neon_pulse",name:"Neon Overdrive",rarity:"mythic",gradient:"linear-gradient(135deg, #083344 0%, #0E7490 50%, #7C3AED 100%)",accent:"#22D3EE",motif:"waves"},gold_sovereign:{id:"gold_sovereign",name:"Gold Sovereign",rarity:"legendary",gradient:"linear-gradient(135deg, #1C1917 0%, #854D0E 48%, #EAB308 100%)",accent:"#FEF08A",motif:"sunburst"},apex_storm:{id:"apex_storm",name:"Apex Storm",rarity:"legendary",gradient:"linear-gradient(135deg, #0F172A 0%, #312E81 45%, #06B6D4 100%)",accent:"#FACC15",motif:"lightning"}},Ti={grenade:{id:"grenade",name:"Frag Grenade",short:"GRENADE",count:2,cooldownMs:1800,damage:115,blastRadius:3.6,desc:"Lands after a short delay and tags opponents."},flashbang:{id:"flashbang",name:"Flashbang",short:"FLASH",count:2,cooldownMs:2500,damage:0,blastRadius:4.5,desc:"Whites out one opponent’s screen for 2.4 seconds.",delayMs:950},nova:{id:"nova",name:"Nova Bomb",short:"NOVA",count:1,cooldownMs:3e3,damage:145,delayMs:950,blastRadius:4.4,desc:"Deals 145 damage to one opponent. A shield can block it."},cooldown:{id:"cooldown",name:"Cooldown Device",short:"COOLDOWN",count:2,cooldownMs:4e3,damage:0,blastRadius:0,desc:"Instantly reloads your weapon, boosts fire rate 35% for 5s, and restores +35 HP."}},ri={common:{id:"common",label:"COMMON",color:"#94A3B8",bg:"#475569",rayA:"#64748B",rayB:"#334155",odds:40},rare:{id:"rare",label:"RARE",color:"#3B82F6",bg:"#1D4ED8",rayA:"#2563EB",rayB:"#1E3A8A",odds:30},epic:{id:"epic",label:"EPIC",color:"#A855F7",bg:"#7E22CE",rayA:"#9333EA",rayB:"#4C1D95",odds:17},mythic:{id:"mythic",label:"MYTHIC",color:"#F97316",bg:"#C2410C",rayA:"#EA580C",rayB:"#7C2D12",odds:9},legendary:{id:"legendary",label:"LEGENDARY",color:"#FACC15",bg:"#A16207",rayA:"#D4B44C",rayB:"#8C7A42",odds:4}},Ya=["common","rare","epic","mythic","legendary"];function $m(t=null){const e=t?Ya.indexOf(t):0;let n=Math.random()*100,i="common";for(const s of Ya)if(n-=ri[s].odds,n<=0){i=s;break}const r=Ya.indexOf(i);return Ya[Math.max(e,r)]}function tu(t){return t>=2300?{name:"APEX",color:"#FACC15",nextAt:3e3}:t>=1950?{name:"DIAMOND",color:"#38BDF8",nextAt:2300}:t>=1650?{name:"PLATINUM",color:"#E2E8F0",nextAt:1950}:t>=1350?{name:"GOLD",color:"#F59E0B",nextAt:1650}:t>=1050?{name:"SILVER",color:"#94A3B8",nextAt:1350}:{name:"BRONZE",color:"#D97706",nextAt:1050}}const Ui={id:"player_"+Math.random().toString(36).slice(2,9),callsign:"NOVA",level:1,xp:0,rating:1e3,lbucks:2e3,supplyDrops:["rare","legendary"],equippedWeapon:"flux",equippedGadget:"grenade",equippedTagCard:"sunset_squadron",equippedTracer:"cyan",unlockedWeapons:["onyx","flux"],unlockedFinishes:["standard","desert","ion"],unlockedTagCards:["sunset_squadron","cobalt_grid"],unlockedTracers:["cyan"],weaponFinishes:{flux:"ion",onyx:"standard",smg:"desert",shotgun:"standard",arx:"standard",rpg90:"standard"},weaponUpgrades:{onyx:{muzzle:0,barrel:0,scope:0,trigger:0,magWell:0,grip:0},smg:{muzzle:0,barrel:0,scope:0,trigger:0,magWell:0,grip:0},shotgun:{muzzle:0,barrel:0,scope:0,trigger:0,magWell:0,grip:0},arx:{muzzle:1,barrel:1,scope:1,trigger:1,magWell:1,grip:1},rpg90:{muzzle:0,barrel:0,scope:0,trigger:0,magWell:0,grip:0}},shirtColor:{h:215,s:.65,v:.65,hex:"#3B82F6",calibrated:!1},stats:{kills:0,deaths:0,wins:0,matches:0,bestWave:1,bossesDefeated:0},settings:{scene:"dawn",reducedMotion:!1,reduceFlash:!1,volume:.82,graphics:"high",haptics:!0,sound:!0,sensitivity:1,visionDebug:!1,unlockAll:!1,serverUrl:"ws://127.0.0.1:8080"}};function $S(t,e,n,i=Date.now(),r=Math.random){const s=e.standings.find(v=>v.id===n),a=e.mode==="teams",o=a?!e.winnerTeam:s?.place===1&&e.standings.filter(v=>v.place===1).length>1,l=a?!o&&s?.team===e.winnerTeam:!o&&s?.place===1,c=s?.kills??e.kills??0,d=s?.deaths??e.deaths??0,h=e.supplyDropEarned||(l?$m("rare"):r()<.55?$m():null),f=c*30+(l?160:60),m=(t.xp||0)+f,y=e.earnedLbucks??80,M=l?45+c*6:c*4,p=Math.max(t.level||1,1+Math.floor(m/350)),u={date:i,mode:e.mode,won:l,draw:o,kills:c,deaths:d,place:s?.place,count:e.standings.length,weaponId:t.equippedWeapon,earnedLbucks:y,gainedXp:f,ratingDelta:M,supplyDropEarned:h,levelUp:p>t.level},g=t.stats||{};return{result:{...e,...u},next:{...t,squadMemory:qS(t,e,s,i),level:p,xp:m,rating:(t.rating||1e3)+M,lbucks:(t.lbucks||0)+y,history:[u,...t.history||[]].slice(0,20),supplyDrops:h?[...t.supplyDrops||[],h]:t.supplyDrops,stats:{...g,kills:(g.kills||0)+c,deaths:(g.deaths||0)+d,matches:(g.matches||0)+1,wins:(g.wins||0)+Number(l)}}}}const jt=()=>typeof window<"u"&&window.LightWarsNative?window.LightWarsNative:null;let ky={active:!1,yaw:0,pitch:0,roll:0,compass:0,ax:0,ay:0,az:0},Zm=!1;function ZS(){jt()||Zm||typeof window>"u"||(Zm=!0,window.addEventListener("deviceorientation",t=>{t.alpha!=null&&(ky={active:!0,yaw:t.alpha||0,pitch:(t.beta||0)-90,roll:t.gamma||0,compass:(360-(t.alpha||0))%360,ax:0,ay:0,az:0})}))}const Ve={isNative(){return!!jt()},hasCameraPermission(){const t=jt();return t?.hasCameraPermission?!!t.hasCameraPermission():!0},requestPermissions(){const t=jt();t&&t.requestPermissions()},setCameraActive(t){const e=jt();e&&e.setCameraActive(!!t)},getSensorData(){const t=jt();if(t)try{return JSON.parse(t.getSensorData())}catch{return{active:!1,yaw:0,pitch:0,roll:0,compass:0,ax:0,ay:0,az:0}}return ky},getLatestVision(){const t=jt();if(t)try{return JSON.parse(t.getLatestVision())}catch{return{people:[],centerColor:{h:210,s:.5,v:.5,hex:"#3B82F6"},crosshairTarget:null,luma:128}}return{people:[],centerColor:{h:210,s:.5,v:.5,hex:"#3B82F6"},crosshairTarget:null,luma:128}},sampleShirtColor(){const t=jt();if(t)try{return JSON.parse(t.sampleShirtColor())}catch{}return null},setVisionOpponents(t){const e=jt();if(e)try{e.setVisionOpponents(JSON.stringify(t||[]))}catch{}},vibrate(t){const e=jt();e?e.vibrate(t||"tap"):typeof navigator<"u"&&navigator.vibrate&&navigator.vibrate(t==="incoming"?[28,35,38]:t==="explosion"?[60,30,90]:22)},setHapticsEnabled(t){const e=jt();e&&e.setHapticsEnabled(!!t)},startNearbyBeacon(t){const e=jt();e&&e.startNearbyBeacon(JSON.stringify(t))},stopNearbyBeacon(){const t=jt();t&&t.stopNearbyBeacon()},getNearbySquads(){const t=jt();if(t)try{return JSON.parse(t.getNearbySquads())}catch{}return[]},getLocalIp(){const t=jt();return t?t.getLocalIp():"127.0.0.1"},copyToClipboard(t){const e=jt();e?e.copyToClipboard(t):navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{})},shareSquadCode(t,e){const n=jt();n?n.shareSquadCode(t,e||""):this.copyToClipboard(t)}},KS=[0,.39],JS=[.422,.39],QS=[.844,.39],eM=[1.266,.34],tM=[1.638,.34],nM=[2.01,.34],iM=[2.382,.495],rM=[2.909,.495],sM=[3.436,.495],aM=[3.963,.605],oM=[4.6,.605],lM=[5.237,.605],cM=[5.874,.635],uM=[6.541,.635],dM=[7.208,.635],fM=[7.875,.755],hM=[8.662,.755],pM=[9.449,.755],mM=[10.236,.955],gM=[11.223,.955],vM=[12.21,.955],yM=[13.197,.31],xM=[13.539,.32],_M=[13.891,.29],SM=[14.213,.34],MM=[14.585,.14],EM=[14.757,.27],wM=[15.059,.38],TM=[15.471,.39],AM=[15.893,.45],CM=[16.375,1.1],bM=[17.507,1.51],RM=[19.049,.96],PM=[20.041,.748],LM=[20.821,.804],NM=[21.657,1.192],IM=[22.881,.804],Km={flux0:KS,flux1:JS,flux2:QS,smg0:eM,smg1:tM,smg2:nM,arx0:iM,arx1:rM,arx2:sM,onyx0:aM,onyx1:oM,onyx2:lM,prism0:cM,prism1:uM,prism2:dM,shotgun0:fM,shotgun1:hM,shotgun2:pM,rpg900:mM,rpg901:gM,rpg902:vM,open:yM,slide:xM,seat:_M,charge:SM,click:MM,hit:EM,critical:wM,distant:TM,impact:AM,out:CM,blast:bM,flash:RM,confirm:PM,tag:LM,drop:NM,revive:IM};class DM{constructor(){this.ctx=null,this.voices=new Map,this.enabled=!0,this.volume=.82,this.variant=0,this.lastRemote=this.lastHit=this.lastTag=-1/0,this.generation=0,this.reloadId=0}prepare(){if(!this.enabled||typeof window>"u")return;if(!this.ctx||this.ctx.state==="closed"){const n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{const i=this.ctx=new n({latencyHint:"interactive"});this.mix=i.createDynamicsCompressor(),this.mix.threshold.value=-14,this.mix.knee.value=10,this.mix.ratio.value=6,this.mix.attack.value=.002,this.mix.release.value=.105,this.master=i.createGain(),this.master.gain.value=this.volume;const r=i.createWaveShaper();r.curve=Float32Array.from({length:2049},(s,a)=>{const o=a/1024-1;return Math.abs(o)<.62?o:Math.sign(o)*(.62+.33*Math.tanh((Math.abs(o)-.62)/.33))}),this.mix.connect(r).connect(this.master).connect(i.destination),this.atlas=this.loading=null}catch{this.ctx=null;return}}const e=this.ctx;return this.loading||(this.loading=fetch("/ion.wav").then(n=>{if(!n.ok)throw new Error("Sound bank unavailable");return n.arrayBuffer()}).then(n=>e.decodeAudioData(n)).then(n=>{e===this.ctx&&(this.atlas=n)}).catch(()=>{e===this.ctx&&(this.loading=null)})),this.loading}unlock(){this.prepare();const e=this.ctx;this.enabled&&e&&(e.state==="suspended"||e.state==="interrupted")&&e.resume().catch(()=>{})}bind(){const e=()=>this.unlock(),n=()=>{document.hidden?this.stop():e()},i=["pointerdown","touchend","keydown"];for(const r of i)window.addEventListener(r,e,!0);return document.addEventListener("visibilitychange",n),()=>{for(const r of i)window.removeEventListener(r,e,!0);document.removeEventListener("visibilitychange",n),this.stop()}}setEnabled(e){this.enabled=!!e,e?this.prepare():this.stop(),this.applyVolume()}setVolume(e=.82){this.volume=Number.isFinite(e)?Math.min(1,Math.max(0,e)):.82,this.volume||this.stop(),this.applyVolume()}applyVolume(){this.master&&this.master.gain.setTargetAtTime(this.enabled?this.volume:0,this.ctx.currentTime,.006)}stop(e){e||this.generation++,e==="reload"&&this.reloadId++;for(const[n,i]of this.voices)e&&e!==i||(n.stop(),this.voices.delete(n))}play(e,n=.65,i=0,r=1,s="game"){if(!this.enabled||!this.volume||document.hidden||!Object.prototype.hasOwnProperty.call(Km,e))return;const a=this.prepare(),o=this.ctx;if(!o)return;if(!this.atlas){const f=performance.now(),m=this.generation,y=this.reloadId;a?.then(()=>{s==="reload"&&y!==this.reloadId||this.atlas&&m===this.generation&&performance.now()-f<180&&this.play(e,n,i,r,s)});return}if(o.state==="suspended"||o.state==="interrupted")return;const[l,c]=Km[e],d=o.createBufferSource(),h=o.createGain();if(d.buffer=this.atlas,d.playbackRate.value=r,h.gain.value=n,d.connect(h).connect(this.mix),this.voices.size>=24){const f=this.voices.keys().next().value;f.stop(),this.voices.delete(f)}this.voices.set(d,s),d.onended=()=>{this.voices.delete(d),d.disconnect(),h.disconnect()},d.start(o.currentTime+i,l,c)}fireWeapon(e){this.variant=(this.variant+1)%3,this.play(e+this.variant,.68,0,.98+Math.random()*.04)}remote(){const e=performance.now();e-this.lastRemote<155||(this.lastRemote=e,this.play("distant",.34,0,.92+Math.random()*.14))}reload(e=1.4){this.stop("reload");for(const[n,i,r]of[["open",.035,.55],["slide",.28,.5],["seat",.61,.63],["charge",.82,.46]])this.play(n,r,i*e,1,"reload")}emptyClick(){this.play("click",.36,0,.65)}hit(e){const n=performance.now();n-this.lastHit<38||(this.lastHit=n,this.play(e?"critical":"hit",.5))}kill(){const e=performance.now();e-this.lastTag<130||(this.lastTag=e,this.play("tag",.65))}incoming(){this.play("impact",.84)}tagged(){this.stop("reload"),this.play("out",.8)}explosion(){this.play("blast",.82)}flashbang(){this.play("flash",.62)}cooldownPulse(){this.stop("reload"),this.play("revive",.58)}supplyDropOpen(){this.play("drop",.61)}uiClick(){this.play("click",.24)}upgradeInstall(){this.play("confirm",.47)}}const We=new DM,nu=10,hp=2,lo=2,Jm=1e4,Qm="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",vf=3e3,co=6e3,Nc=2400,UM=new Set(["shield","telemetry","firing","report_hit","tactical_event"]),Yr=(t,e,n,i)=>Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,e0=t=>Math.round(Yr(t,60,600,180)),$a=(t,e)=>typeof e=="string"&&Object.prototype.hasOwnProperty.call(t,e),kM=t=>typeof t=="string"&&/^[A-Za-z0-9_-]{24,64}$/.test(t),Lr=t=>t.ws?.readyState===1;function Fy(t){const e=Array.from(t,({id:n,callsign:i,team:r,weaponId:s,finishId:a,kills:o,deaths:l})=>({id:n,callsign:i,team:r,weaponId:s,finishId:a,kills:o,deaths:l}));return e.sort((n,i)=>i.kills-n.kills||n.deaths-i.deaths),e.forEach((n,i)=>{const r=e[i-1];n.place=r&&r.kills===n.kills&&r.deaths===n.deaths?r.place:i+1}),e}function t0(t){return t.players.size<hp?!1:t.mode!=="teams"?!0:new Set([...t.players.values()].map(e=>e.team)).size===2}function FM(t,e,n){const i=new Set([...t.players.values()].filter(a=>a.id!==n).map(a=>a.callsign)),r=(e.trim()||"NOVA").toUpperCase().slice(0,14);let s=r;for(let a=2;i.has(s);a++){const o=" "+a;s=r.slice(0,14-o.length)+o}return s}function OM(t){if(t.mode!=="teams")return"ffa";let e=0;for(const n of t.players.values())e+=n.team==="blue"?1:-1;return e<=0?"blue":"red"}function n0(t,e,n){if((typeof n.callsign=="string"||!e.callsign)&&(e.callsign=FM(t,typeof n.callsign=="string"?n.callsign:"",e.id)),t.mode==="teams"&&["blue","red"].includes(n.team)&&(e.team=n.team),$a(Pt,n.weaponId)&&(e.weaponId=n.weaponId),$a(Wi,n.finishId)&&(e.finishId=n.finishId),$a(Do,n.tagCardId)&&(e.tagCardId=n.tagCardId),$a(Ti,n.gadgetId)&&(e.gadgetId=n.gadgetId),e.gunLevel=Math.floor(Yr(n.gunLevel,1,10,e.gunLevel)),e.gunMk=Math.floor(Yr(n.gunMk,1,20,e.gunMk)),typeof n.rank=="string"&&(e.rank=n.rank.slice(0,12)),n.upgrades&&typeof n.upgrades=="object")for(const r of eu)e.upgrades[r]=Math.floor(Yr(n.upgrades[r],0,10,0));const i=n.shirtColor;i&&[i.h,i.s,i.v].every(Number.isFinite)&&(e.shirtColor={h:Yr(i.h,0,360,0),s:Yr(i.s,0,1,0),v:Yr(i.v,0,1,0),hex:typeof i.hex=="string"&&/^#[a-f0-9]{6}$/i.test(i.hex)?i.hex:"#3B82F6",calibrated:i.calibrated===!0})}function yf(t){Object.assign(t,{alive:!0,hp:t.maxHp,respawnAt:0,killer:null,compass:null,shieldUntil:0,rechargeUntil:0,flashUntil:0,flashSafeUntil:0,pending:null,blockedAt:-1/0,lastCue:-1/0,lastGadget:-1/0,boostUntil:0,nextTag:0,lastSeq:0,charges:Ti[t.gadgetId].count})}function zu(t){t.timeLeftSec=t.durationSec,t.teamScores={blue:0,red:0},t.changed.clear();for(const e of t.players.values())yf(e),e.kills=e.deaths=0,e.life=1}function Ql(t){return{barrierRules:!0,code:t.code,mode:t.mode,maxPlayers:nu,hostId:t.hostId,armoryRules:t.armoryRules,status:t.status,durationSec:t.durationSec,timeLeftSec:t.timeLeftSec,teamScores:t.teamScores,round:t.round,players:Array.from(t.players.values(),e=>({id:e.id,playId:t.mode==="teams"?e.playId:null,callsign:e.callsign,team:e.team,weaponId:e.weaponId,finishId:e.finishId,gunLevel:e.gunLevel,gunMk:e.gunMk,tagCardId:e.tagCardId,rank:e.rank,shirtColor:e.shirtColor,hp:e.hp,maxHp:e.maxHp,alive:e.alive,respawnMs:e.alive?0:Math.max(0,e.respawnAt-Date.now()),kills:e.kills,deaths:e.deaths,life:e.life,compass:e.compass,ready:e.ready,reconnecting:!!e.offlineUntil}))}}function iu(t,e){if(t?.readyState===1)try{t.send(e)}catch{t.terminate?.()}}function Ar(t,e,n=null){const i=JSON.stringify(e);for(const r of t.players.values())r.id!==n&&iu(r.ws,i)}function gi(t,e="room_update",n=null){Ar(t,{type:e,room:Ql(t)},n)}function un(t,e){iu(t,JSON.stringify(e))}function zr(t,e){un(t,{type:"error",message:e})}function zM(t){if(!t.changed.size)return;const e=[];for(const i of t.changed){const r=t.players.get(i);r?.alive&&Lr(r)&&Number.isFinite(r.compass)&&e.push([i,r.compass])}if(t.changed.clear(),!e.length)return;const n=JSON.stringify({type:"headings",samples:e});for(const i of t.players.values())if(!(!Lr(i)||i.ws.bufferedAmount>32768))if(i.sync&&e.length>1)iu(i.ws,n);else for(const[r,s]of e)r!==i.id&&un(i.ws,{type:"player_telemetry",playerId:r,compass:s})}function Oy(t,e){return{shieldMs:Math.max(0,t.shieldUntil-e),readyMs:Math.max(0,t.rechargeUntil-e)}}function zy(t,e){un(t.ws,{type:"shield_state",...Oy(t,e)})}function By(t,e,n){return e.shieldUntil<=n?!1:(n-e.blockedAt>=260&&(e.blockedAt=n,un(e.ws,{type:"shield_block",defending:!0}),un(t.ws,{type:"shield_block",defending:!1})),!0)}function BM(t,e,n){const i=e.pending;e.pending=null;const r=t.players.get(i.targetId);if(!(!e.alive||!Lr(e)||e.shieldUntil>n||!r?.alive||!Lr(r)||r.life!==i.targetLife||t.mode==="teams"&&r.team===e.team)&&!By(e,r,n))if(i.gadget==="flashbang"){if(r.flashSafeUntil>n){un(e.ws,{type:"cast_result",message:"FLASH RESISTED"});return}r.flashUntil=n+Nc,r.flashSafeUntil=r.flashUntil+1600,un(r.ws,{type:"flashbang_hit",targetId:r.id,fromId:e.id,fromCallsign:e.callsign,fromTeam:e.team,durationMs:Nc}),un(e.ws,{type:"cast_result",message:"FLASH HIT · "+r.callsign})}else un(r.ws,{type:"blast_zone",serverDamage:!0,gadget:"nova",fromId:e.id,fromTeam:e.team}),xf(t,e,r,Ti.nova.damage,"TORSO","nova",n)}function xf(t,e,n,i,r,s,a){if(!e?.alive||!n?.alive||!Lr(n)||e.id===n.id||t.mode==="teams"&&e.team===n.team||e.shieldUntil>a||By(e,n,a)||!Number.isFinite(i)||i<=0)return;const o=Math.min(n.hp,200,Math.max(1,Math.round(i)));if(n.hp-=o,Ar(t,{type:"player_damaged",attackerId:e.id,attackerCallsign:e.callsign,targetId:n.id,targetCallsign:n.callsign,damage:o,zone:r,remainingHp:n.hp,method:s}),n.hp>0)return;n.alive=!1,n.pending=null,n.flashUntil=0,n.deaths++,n.respawnAt=a+4e3,t.changed.delete(n.id),e.kills++,t.mode==="teams"&&t.teamScores[e.team]++;const{id:l,callsign:c,weaponId:d,finishId:h,tagCardId:f,rank:m,team:y}=e;n.killer={id:l,callsign:c,weaponId:d,finishId:h,tagCardId:f,rank:m,team:y,method:s,damage:o},Ar(t,{type:"player_eliminated",killer:n.killer,victim:{id:n.id,callsign:n.callsign,team:n.team},kills:e.kills,deaths:n.deaths,teamScores:t.teamScores,respawnMs:4e3})}function HM(t,e,n,i){if(!e?.alive)return;if(e.sync){if(n.round!==t.round||n.life!==e.life||!Number.isSafeInteger(n.seq)||n.seq<=e.lastSeq)return;e.lastSeq=n.seq}if(n.type==="telemetry"){if(!Number.isFinite(n.compass)||Math.abs(n.compass)>360)return;e.compass=(Math.round(n.compass*10)%3600+3600)%3600/10,t.changed.add(e.id);return}if(n.type==="shield")return e.sync?(n.active===!0&&i>=e.rechargeUntil?(e.shieldUntil=i+vf,e.rechargeUntil=e.shieldUntil+co,e.pending=null):n.active===!1&&e.shieldUntil>i&&(e.shieldUntil=0,e.rechargeUntil=i+co),zy(e,i)):void 0;if(e.shieldUntil>i||e.flashUntil>i)return;if(n.type==="firing"){if(i-e.lastCue<220)return;e.lastCue=i,Ar(t,{type:"player_firing",playerId:e.id,callsign:e.callsign,team:e.team},e.id);return}if(n.type==="report_hit"){const l=t.players.get(n.targetId);if(!l?.alive||l===e||t.mode==="teams"&&l.team===e.team)return;const c=["HEAD","LIMB"].includes(n.zone)?n.zone:"TORSO",d=n.method==="vision_pose_shirt";let h=n.damage;if(e.sync){if(n.targetLife!==l.life||e.weaponId==="rpg90")return;const f=6e4/e.stats.fireRate/(i<e.boostUntil?1.35:1);if(i+Math.min(38,f*.65)<e.nextTag)return;e.nextTag=Math.max(i,e.nextTag)+f;const m=d?{HEAD:1.5,TORSO:1,LIMB:.75}[c]:.85;h=Math.round(e.stats.damage*m)}xf(t,e,l,h,c,d?"vision_pose_shirt":"compass_fallback",i);return}const r=n.gadget;if(r!=="rpg_blast"&&!$a(Ti,r)||n.damage!=null&&!Number.isFinite(n.damage))return;const s=r==="nova"||r==="flashbang";if(s){const l=t.players.get(n.targetId);if(!e.sync||!l?.alive||l.life!==n.targetLife||!Lr(l)||e===l||t.mode==="teams"&&e.team===l.team)return un(e.ws,{type:"cast_result",message:"NO TARGET",charges:e.charges})}let a=n.damage;if(e.sync)if(r==="rpg_blast"){if(e.weaponId!=="rpg90"||i<e.nextTag)return;e.nextTag=i+6e4/e.stats.fireRate*.85,a=e.stats.damage}else{const l=Ti[r];if(r!==e.gadgetId||e.charges===0||i-e.lastGadget<l.cooldownMs-150)return;e.lastGadget=i,e.charges--,a=l.damage}const o={fromId:e.id,fromCallsign:e.callsign,fromTeam:e.team};if(r==="cooldown")e.hp=Math.min(e.maxHp,e.hp+35),e.boostUntil=i+5e3,Ar(t,{type:"cooldown_pulse",playerId:e.id,hp:e.hp});else if(s)e.pending={targetId:n.targetId,targetLife:n.targetLife,gadget:r,due:i+Ti[r].delayMs},un(e.ws,{type:"cast_result",charges:e.charges});else{const l=JSON.stringify({type:"blast_zone",serverDamage:!0,...o,gadget:r,damage:a});for(const d of t.players.values())d!==e&&d.alive&&d.shieldUntil<=i&&(t.mode!=="teams"||d.team!==e.team)&&iu(d.ws,l);const c=Math.round((a??85)*.65);for(const d of t.players.values())xf(t,e,d,c,"TORSO",r,i)}}function VM(t=()=>{},e=null){const n=new Map,i=new Map;let r=0;function s(){for(let p=0;p<100;p++){let u="";for(;u.length<4;)u+=Qm[Math.floor(Math.random()*Qm.length)];if(!n.has(u))return u}}function a(p){p.status="playing",p.round++,p.result=null,zu(p),p.endAt=Date.now()+p.durationSec*1e3;for(const u of p.players.values())u.stats=Pc(u.weaponId,u.upgrades,p.armoryRules==="base");gi(p,"match_started"),clearInterval(p.timer),p.timer=setInterval(()=>l(p,Date.now()),50)}function o(p){if(p.status!=="playing")return;clearInterval(p.timer),p.timer=null,p.status="finished",p.timeLeftSec=0;const u=Fy(p.players.values()),{blue:g,red:v}=p.teamScores,x=p.mode==="teams"&&g!==v?g>v?"blue":"red":null;for(const R of p.players.values())R.ready=!R.sync;p.result={type:"match_ended",round:p.round,standings:u,teamScores:p.teamScores,winnerTeam:x,room:Ql(p)},Ar(p,p.result);for(const R of u){const w=p.players.get(R.id),T=p.mode==="teams"?R.team===x:R.place===1&&u[1]?.place!==1;t({id:w.profileId||R.id,callsign:w.originalName||R.callsign,kills:R.kills,wins:Number(T),rating:1e3+(T?45+R.kills*6:R.kills*4),weaponId:R.weaponId},!0)}}function l(p,u){if(p.status!=="playing")return;if(u>=p.endAt)return o(p);for(const v of p.players.values())v.shieldUntil&&v.shieldUntil<=u&&(v.shieldUntil=0,zy(v,u)),v.pending&&u>=v.pending.due&&BM(p,v,u),!v.alive&&u>=v.respawnAt&&(v.life++,yf(v),Ar(p,{type:"player_respawn",playerId:v.id,hp:v.hp,life:v.life}));const g=Math.ceil((p.endAt-u)/1e3);p.timeLeftSec!==g&&(p.timeLeftSec=g,Ar(p,{type:"match_tick",timeLeftSec:g,teamScores:p.teamScores})),zM(p)}function c(p,u){if(clearTimeout(u.expire),p.players.delete(u.id),p.changed.delete(u.id),!p.players.size){clearInterval(p.timer),n.delete(p.code);return}p.hostId===u.id&&(p.hostId=([...p.players.values()].find(Lr)||p.players.values().next().value).id),p.status==="playing"&&!t0(p)?(clearInterval(p.timer),p.timer=null,p.status="lobby",zu(p),gi(p,"match_cancelled")):gi(p)}function d(p,u=!1){const g=i.get(p),v=n.get(g?.roomCode),x=v?.players.get(g?.clientId);!g||!x||x.ws!==p||(g.roomCode=null,v.status==="playing"&&Date.now()>=v.endAt&&o(v),u&&x.key&&p!==e&&v.status==="playing"?(x.pending=null,x.ws=null,x.offlineUntil=Date.now()+Jm,x.expire=setTimeout(()=>{x.offlineUntil&&c(v,x)},Jm),gi(v)):c(v,x))}function h(p,u,g){const v=n.get(g.code),x=v?.players.get(g.clientId);if(u.roomCode||!x||!x.key||x.key!==g.key||g.round!==v.round||x.offlineUntil&&Date.now()>=x.offlineUntil)return zr(p,"The room is no longer available.");const R=i.get(x.ws);R&&(R.roomCode=null),clearTimeout(x.expire),x.offlineUntil=0,x.ws=p,u.clientId=x.id,u.roomCode=v.code,un(p,{type:"room_resumed",clientId:x.id,room:Ql(v),charges:x.charges,...Oy(x,Date.now()),flashMs:Math.max(0,x.flashUntil-Date.now()),killer:x.killer,respawnMs:Math.max(0,x.respawnAt-Date.now()),boostMs:Math.max(0,x.boostUntil-Date.now()),result:v.result||void 0}),gi(v,"room_update",x.id)}function f(p,u,g){if(u.roomCode)return zr(p,"Leave your current squad first.");const v=g.type==="create_room";if(v&&e&&(p!==e||n.size))return zr(p,"Only the phone host can create a room.");const x=v?s():typeof g.code=="string"?g.code.toUpperCase().trim():"";if(!x||!/^[A-Z0-9]{4}$/.test(x))return zr(p,"Use a four-character room code.");const R=e0(g.durationSec),w=v?{code:x,mode:g.mode==="teams"?"teams":"ffa",hostId:u.clientId,armoryRules:g.armoryRules==="upgraded"?"upgraded":"base",status:"lobby",round:0,durationSec:R,timeLeftSec:R,teamScores:{blue:0,red:0},players:new Map,timer:null,changed:new Set}:n.get(x);if(!w)return zr(p,"Squad "+x+" not found.");if(w.status!=="lobby")return zr(p,"Match in progress. Wait for the lobby.");if(w.players.size>=nu)return zr(p,"Squad "+x+" is full (10/10).");const T=g.player||{},L=g.sync===lo,E={id:u.clientId,ws:p,sync:L,key:L&&kM(g.key)?g.key:null,playId:Dy(T.playId)?T.playId:null,profileId:typeof T.profileId=="string"?T.profileId.slice(0,64):null,weaponId:v?"arx":"onyx",finishId:"standard",gadgetId:"grenade",upgrades:{},gunLevel:1,gunMk:1,tagCardId:"sunset_squadron",rank:"BRONZE",shirtColor:{h:210,s:.6,v:.6,hex:"#3B82F6",calibrated:!1},maxHp:170,kills:0,deaths:0,life:1,ready:!0};n0(w,E,T),E.originalName=typeof T.callsign=="string"?T.callsign.trim().slice(0,14):"",E.team=OM(w),yf(E),u.roomCode=x,w.players.set(E.id,E),v&&n.set(x,w),un(p,{type:"room_joined",clientId:E.id,room:Ql(w),sync:L?lo:0}),v||gi(w,"room_update",E.id)}function m(p,u){let g;const v=i.get(p);if(!v||u.length>16384)return;try{g=JSON.parse(u.toString())}catch{return}if(!g||typeof g.type!="string")return;const x=Date.now();if(g.type==="ping")return un(p,{type:"pong"});if(g.type==="resume_room")return h(p,v,g);if(g.type==="join_room"||g.type==="create_room")return f(p,v,g);if(g.type==="leave_room")return d(p);const R=n.get(v.roomCode),w=R?.players.get(v.clientId);if(!(!w||w.ws!==p)){if(R.status==="playing"&&x>=R.endAt&&o(R),UM.has(g.type)){R.status==="playing"&&HM(R,w,g,x);return}if(g.type==="return_to_lobby"){if(R.status==="playing"||w.sync&&R.round!==g.round)return;if(R.status==="finished")R.status="lobby",zu(R);else if(w.ready)return;return w.ready=!0,gi(R)}if(!(R.status!=="lobby"||!w.ready)){if(g.type==="update_player")return!g.player||typeof g.player!="object"?void 0:(n0(R,w,g.player),typeof g.player.callsign=="string"&&(w.originalName=g.player.callsign.trim().slice(0,14)),gi(R));if(w.id===R.hostId){if(g.type==="restore_sides"&&R.mode==="teams"){const T=g.sides;if(!Array.isArray(T)||T.length!==R.players.size-1||!T.every(E=>E&&R.players.has(E.id)&&E.id!==w.id&&["blue","red"].includes(E.team))||new Set(T.map(E=>E.id)).size!==T.length)return;const L=1+T.filter(E=>E.team===w.team).length;if(Math.abs(R.players.size-2*L)>1)return;for(const E of T)R.players.get(E.id).team=E.team;return gi(R)}if(g.type==="update_room_settings")["base","upgraded"].includes(g.armoryRules)&&(R.armoryRules=g.armoryRules),Number.isFinite(g.durationSec)&&(R.timeLeftSec=R.durationSec=e0(g.durationSec)),gi(R);else if(g.type==="start_match"){if(w.sync&&g.round!==R.round||!t0(R)||[...R.players.values()].some(T=>!T.ready||!Lr(T)))return;a(R)}}}}}function y(p){const u="p_"+(++r).toString(36)+"_"+Math.random().toString(36).slice(2,8);i.set(p,{clientId:u,roomCode:null}),p.on("message",g=>m(p,g)),p.on("close",()=>{d(p,!0),i.delete(p)}),un(p,{type:"welcome",clientId:u,sync:lo})}function M(){for(const p of n.values()){clearInterval(p.timer);for(const u of p.players.values())clearTimeout(u.expire)}n.clear(),i.clear()}return{rooms:n,accept:y,shutdown:M}}function i0(t){const e={};return{readyState:1,send:t,on(n,i){e[n]=i},receive(n){this.readyState===1&&e.message?.(n)},close(){this.readyState=3,e.close?.()}}}function GM(t,e,n,i,r=null){const s=!e,a=new Map;let o,l,c,d,h,f,m=r,y=!1,M=!1,p;const u=(x="Cancelled",R=!1)=>{y||(y=!0,clearInterval(c),clearTimeout(d),o?.shutdown(),R&&!s&&t.leaveLan?t.leaveLan():t.stopLan(),M||p(new Error(x)))},g={get readyState(){return y?3:1},get endpoint(){return m},get port(){return f},close(){u()},leave(){u("Left room",!0)},send(x){y||(s?l.receive(x):t.sendLan(h,x))}};return{ready:new Promise((x,R)=>{p=R;function w(S){y||(u(S),M&&i(S))}function T(S){if(y)return;let A;try{A=JSON.parse(S)}catch{return}!M&&A?.type==="welcome"&&(M=!0,clearTimeout(d),x({socket:g,clientId:A.clientId})),M&&n(A)}function L(S){if(S==="!")return w("Could not connect. Check Wi-Fi and try again.");if(S.startsWith("+")){const A=Number(S.slice(1));if(!s){h=A;return}const H=i0(z=>t.sendLan(A,z));a.set(A,H),o.accept(H)}else if(S.startsWith("-")){if(!s)return w("The host disconnected.");const A=Number(S.slice(1));a.get(A)?.close(),a.delete(A)}else{const A=S.indexOf(":"),H=S.slice(A+1);s?a.get(Number(S.slice(0,A)))?.receive(H):T(H)}}function E(){if(!y)try{if(t.pollLanBatch){const S=t.pollLanBatch();if(S)for(const A of JSON.parse(S)){if(y)break;L(A)}}else for(let S=0;S<64&&!y;S++){const A=t.pollLan();if(!A)break;L(A)}}catch{w("Local connection interrupted.")}}d=setTimeout(()=>w("No room found. Check the code and use the same Wi-Fi or hotspot."),r?3800:7500);try{if(s){if(f=t.hostLan(),!f)return w("Unable to host. Check Wi-Fi and try again.");l=i0(T),o=VM(void 0,l),o.accept(l),c=setInterval(E,16)}else{const S=()=>{if(!y)try{const A=r||JSON.parse(t.getNearbySquads()).find(H=>H.code===e&&H.protocol==="lw303"&&Number.isInteger(H.port)&&H.port>=1024&&H.port<=65535&&H.senderIp);if(!A)return;clearInterval(c),m={senderIp:A.senderIp,port:A.port},t.joinLan(m.senderIp,m.port),c=setInterval(E,16)}catch{w("Wi-Fi discovery unavailable. Try a shared hotspot.")}};c=setInterval(S,180),S()}}catch{w("Unable to start local multiplayer.")}}),close:u}}const Fa="ws://127.0.0.1:8080",WM=new Set(["shield_state","shield_block","cast_result","headings","player_telemetry","match_tick","player_firing","player_damaged","player_eliminated","player_respawn","cooldown_pulse","flashbang_hit","blast_zone","room_resumed"]);function jM(){const t=globalThis.crypto?.getRandomValues(new Uint8Array(16));return t?Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""):""}function XM(t,e,n,i){let r,s,a,o=!1,l=!1;function c(){l||(l=!0,clearTimeout(s),o||a(new Error("Connection cancelled")),r?.close())}return{ready:new Promise((h,f)=>{a=f;function m(y){l||(o||f(new Error(y)),c(),o&&n(y))}r=new WebSocket(t),s=setTimeout(()=>m("Server connection timed out."),i),r.onmessage=y=>{if(l)return;let M;try{M=JSON.parse(y.data)}catch{return}M?.type==="welcome"&&!o&&(clearTimeout(s),o=!0,h({socket:r,clientId:M.clientId})),o&&e(M)},r.onclose=()=>m("Disconnected from server."),r.onerror=()=>m("Could not reach the game server.")}),close:c}}class qM{constructor(){this.listeners=new Set,this.session=null,this.serverUrl=Fa,this.clientId=null,this.connected=!1,this.ws=null,this.queue=[]}normalizeWsUrl(e){const n=String(e||Fa).trim(),r=/^(?:https?|wss?):\/\//i.test(n)?n:(/^(localhost|[a-z0-9.-]+\.local|[0-9.]+|\[::1\])(:|\/|$)/i.test(n)?"ws://":"wss://")+n,s=new URL(r);return s.protocol=["https:","wss:"].includes(s.protocol)?"wss:":"ws:",s.toString().replace(/\/+$/,"")}normalizeHttpUrl(e){return this.normalizeWsUrl(e).replace(/^ws/,"http")}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}subscribeMatch(e){this.matchListener=e;const n=this.queue;this.queue=[];for(const i of n)e(i);return()=>{this.matchListener===e&&(this.matchListener=null)}}emit(e){WM.has(e.type)&&this.session?.playing&&(this.matchListener?this.matchListener(e):this.queue.length<512&&this.queue.push(e));for(const n of this.listeners)n(e)}async enter(e,n){this.disconnect();const i=globalThis.window?.LightWarsNative,r=!!i?.hostLan&&(!n||n===Fa),s={native:r?i:null,host:r&&!e.code,code:e.code,target:this.normalizeWsUrl(n||(r?Fa:globalThis.location?.origin)||Fa),key:jM(),round:0,life:1,seq:0};this.session=s,this.serverUrl=s.target;try{await this.open(s,{...e,sync:lo,key:s.key})}catch(a){throw this.session===s&&this.disconnect(),a}}async open(e,n){const i=n.type==="resume_room",r={};e.attempt=r;const s=()=>this.session===e&&e.attempt===r,a=c=>{if(!(!s()||!c?.type)&&(e.lastSeen=performance.now(),!(c.type==="pong"||c.type==="welcome"))){if(r.settle){if(c.type==="error")return r.settle(new Error(c.message));if(c.type!==(i?"room_resumed":"room_joined"))return;r.settle(),e.code=c.room.code,e.id=this.clientId=c.clientId,e.recovering=!1,i||(e.sync=c.sync===lo),this.connected=!0,this.watch(e,r)}c.type==="match_started"&&(e.playing=!0,e.life=1,e.seq=0,this.queue=[]),c.type==="player_respawn"&&c.playerId===e.id&&(e.life=c.life??e.life+1),c.room&&(e.round=c.room.round??0,c.type==="room_resumed"&&(e.life=c.room.players.find(d=>d.id===e.id)?.life||1,e.playing=c.room.status==="playing")),(c.type==="match_cancelled"||c.type==="match_ended"||c.type==="room_resumed"&&!e.playing)&&(e.playing=!1,this.queue=[],this.matchListener=null),this.emit(c),c.type==="room_resumed"&&c.result&&this.emit(c.result)}},o=c=>{if(s()){if(r.settle)return r.settle(new Error(c));e.recovering||this.lost(e,c)}};r.link=e.native?GM(e.native,e.code,a,o,e.endpoint):XM(e.target,a,o,i?2300:6500);const{socket:l}=await r.link.ready;if(!s())throw new Error("Cancelled");e.endpoint=l.endpoint,this.ws=l,e.lastSeen=performance.now(),await new Promise((c,d)=>{const h=setTimeout(()=>r.settle(new Error("The room did not respond.")),i?1800:4500);r.settle=f=>{clearTimeout(h),r.settle=null,f?d(f):c()};try{if(l.readyState!==1)throw new Error("Disconnected before joining.");l.send(JSON.stringify(n))}catch(f){r.settle?.(f)}})}watch(e,n){clearInterval(e.watch),!(e.host||!e.sync)&&(e.watch=setInterval(()=>{e.attempt!==n||this.session!==e||(performance.now()-e.lastSeen>8e3&&n.probed===e.lastSeen?this.lost(e,"The host stopped responding."):(n.probed=e.lastSeen,this.send({type:"ping"})))},3e3))}stopLink(e){const n=e.attempt;e.attempt=null,clearInterval(e.watch),n?.settle?.(new Error("Cancelled")),n?.link?.close(),this.ws=null,this.connected=!1}async lost(e,n){if(!(this.session!==e||e.recovering)){if(this.stopLink(e),!e.host&&e.sync&&e.key&&e.playing){e.recovering=!0,this.emit({type:"_reconnecting"});const i=performance.now()+9e3,r=setTimeout(()=>{this.session===e&&e.recovering&&this.fail("Could not restore the match. Rejoin from the lobby.")},9e3);try{for(const s of[150,450,1e3,1500,2100]){if(await new Promise(a=>setTimeout(a,s)),this.session!==e)return;if(performance.now()>=i)break;try{await this.open(e,{type:"resume_room",key:e.key,code:e.code,clientId:e.id,round:e.round});return}catch(a){if(this.session!==e)return;this.stopLink(e),n=a.message}}}finally{clearTimeout(r)}}this.session===e&&this.fail(n)}}fail(e){this.disconnect(),this.emit({type:"_disconnected",message:e})}disconnect(){const e=this.session;if(e){if(this.session=null,this.connected)try{this.ws.leave?this.ws.leave():this.ws.readyState===1&&this.ws.send(JSON.stringify({type:"leave_room"}))}catch{}this.stopLink(e),this.queue=[],this.matchListener=null,this.clientId=null}}send(e){const n=this.session;if(!this.connected||this.ws?.readyState!==1||e.type==="telemetry"&&this.ws.bufferedAmount>32768)return!1;const i=n.sync?{...e,round:n.round,life:n.life,seq:++n.seq}:e;try{return this.ws.send(JSON.stringify(i)),!0}catch{return this.lost(n,"Connection interrupted."),!1}}async fetchRooms(e){try{const n=this.normalizeHttpUrl(e||this.serverUrl),i=await fetch(`${n}/api/rooms`,{signal:AbortSignal.timeout(2500)});return i.ok?(await i.json()).rooms||[]:[]}catch{return[]}}async fetchLeaderboard(e){try{const n=this.normalizeHttpUrl(e||this.serverUrl),i=await fetch(`${n}/api/leaderboard`,{signal:AbortSignal.timeout(2500)});return i.ok&&(await i.json()).leaderboard||null}catch{return null}}async submitLeaderboard(e,n){try{const i=this.normalizeHttpUrl(e||this.serverUrl);await fetch(`${i}/api/leaderboard/submit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n),signal:AbortSignal.timeout(3e3)})}catch{}}}const nt=new qM;function YM(){const t=pe.useRef(null);return pe.useEffect(()=>{const n=t.current.getContext("2d"),i=Array.from({length:124},()=>({x:Math.random()*1180,y:Math.random()*381,s:.24+Math.random()*.71}));let r=0,s;function a(o){if(s=requestAnimationFrame(a),o-r<32)return;const l=Math.min(.06,(o-r)*.001);r=o,n.clearRect(0,0,1180,381),n.strokeStyle="#9ce9ff";for(const c of i)c.y+=l*336*c.s,c.x-=l*64*c.s,c.y>381&&(c.x=Math.random()*1250,c.y=-18),n.globalAlpha=.08+.23*c.s,n.beginPath(),n.moveTo(c.x,c.y),n.lineTo(c.x+2*c.s,c.y-c.s*11),n.stroke()}return s=requestAnimationFrame(a),()=>cancelAnimationFrame(s)},[]),_.jsx("div",{"aria-hidden":!0,className:"hangarFX",children:_.jsx("canvas",{ref:t,width:"1180",height:"381"})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pp="170",$M=0,r0=1,ZM=2,Hy=1,KM=2,ki=3,Nr=0,En=1,Gn=2,Cr=0,ea=1,_f=2,s0=3,a0=4,JM=5,Kr=100,QM=101,eE=102,tE=103,nE=104,iE=200,rE=201,sE=202,aE=203,Sf=204,Mf=205,oE=206,lE=207,cE=208,uE=209,dE=210,fE=211,hE=212,pE=213,mE=214,Ef=0,wf=1,Tf=2,da=3,Af=4,Cf=5,bf=6,Rf=7,Vy=0,gE=1,vE=2,br=0,yE=1,xE=2,_E=3,ru=4,SE=5,ME=6,EE=7,Gy=300,fa=301,ha=302,Pf=303,Lf=304,su=306,Uo=1e3,ns=1001,Nf=1002,In=1003,wE=1004,gl=1005,jn=1006,Bu=1007,vr=1008,TE=1008,Zi=1009,Wy=1010,jy=1011,ko=1012,mp=1013,fs=1014,Hi=1015,qo=1016,gp=1017,vp=1018,pa=1020,Xy=35902,qy=1021,Yy=1022,Ln=1023,$y=1024,Zy=1025,ta=1026,ma=1027,Ky=1028,yp=1029,Jy=1030,xp=1031,_p=1033,ec=33776,tc=33777,nc=33778,ic=33779,If=35840,Df=35841,Uf=35842,kf=35843,Ff=36196,Of=37492,zf=37496,Bf=37808,Hf=37809,Vf=37810,Gf=37811,Wf=37812,jf=37813,Xf=37814,qf=37815,Yf=37816,$f=37817,Zf=37818,Kf=37819,Jf=37820,Qf=37821,rc=36492,eh=36494,th=36495,Qy=36283,nh=36284,ih=36285,rh=36286,AE=3200,CE=3201,ex=0,bE=1,pr="",Rn="srgb",_a="srgb-linear",au="linear",pt="srgb",xs=7680,o0=519,RE=512,PE=513,LE=514,tx=515,NE=516,IE=517,DE=518,UE=519,sh=35044,kE=35048,l0="300 es",Vi=2e3,Ic=2001;class Sa{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let c0=1234567;const uo=Math.PI/180,Fo=180/Math.PI;function Ai(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[t&255]+en[t>>8&255]+en[t>>16&255]+en[t>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[n&63|128]+en[n>>8&255]+"-"+en[n>>16&255]+en[n>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function qt(t,e,n){return Math.max(e,Math.min(n,t))}function Sp(t,e){return(t%e+e)%e}function FE(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function OE(t,e,n){return t!==e?(n-t)/(e-t):0}function fo(t,e,n){return(1-n)*t+n*e}function zE(t,e,n,i){return fo(t,e,1-Math.exp(-n*i))}function BE(t,e=1){return e-Math.abs(Sp(t,e*2)-e)}function HE(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function VE(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function GE(t,e){return t+Math.floor(Math.random()*(e-t+1))}function WE(t,e){return t+Math.random()*(e-t)}function jE(t){return t*(.5-Math.random())}function XE(t){t!==void 0&&(c0=t);let e=c0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qE(t){return t*uo}function YE(t){return t*Fo}function $E(t){return(t&t-1)===0&&t!==0}function ZE(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function KE(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function JE(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),d=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),m=s((i-e)/2),y=a((i-e)/2);switch(r){case"XYX":t.set(o*d,l*h,l*f,o*c);break;case"YZY":t.set(l*f,o*d,l*h,o*c);break;case"ZXZ":t.set(l*h,l*f,o*d,o*c);break;case"XZX":t.set(o*d,l*y,l*m,o*c);break;case"YXY":t.set(l*m,o*d,l*y,o*c);break;case"ZYZ":t.set(l*y,l*m,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function si(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function ft(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const nx={DEG2RAD:uo,RAD2DEG:Fo,generateUUID:Ai,clamp:qt,euclideanModulo:Sp,mapLinear:FE,inverseLerp:OE,lerp:fo,damp:zE,pingpong:BE,smoothstep:HE,smootherstep:VE,randInt:GE,randFloat:WE,randFloatSpread:jE,seededRandom:XE,degToRad:qE,radToDeg:YE,isPowerOfTwo:$E,ceilPowerOfTwo:ZE,floorPowerOfTwo:KE,setQuaternionFromProperEuler:JE,normalize:ft,denormalize:si};class Me{constructor(e=0,n=0){Me.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,n,i,r,s,a,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],m=i[5],y=i[8],M=r[0],p=r[3],u=r[6],g=r[1],v=r[4],x=r[7],R=r[2],w=r[5],T=r[8];return s[0]=a*M+o*g+l*R,s[3]=a*p+o*v+l*w,s[6]=a*u+o*x+l*T,s[1]=c*M+d*g+h*R,s[4]=c*p+d*v+h*w,s[7]=c*u+d*x+h*T,s[2]=f*M+m*g+y*R,s[5]=f*p+m*v+y*w,s[8]=f*u+m*x+y*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*a*d-n*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,f=o*l-d*s,m=c*s-a*l,y=n*h+i*f+r*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/y;return e[0]=h*M,e[1]=(r*c-d*i)*M,e[2]=(o*i-r*a)*M,e[3]=f*M,e[4]=(d*n-r*l)*M,e[5]=(r*s-o*n)*M,e[6]=m*M,e[7]=(i*l-c*n)*M,e[8]=(a*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Hu.makeScale(e,n)),this}rotate(e){return this.premultiply(Hu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Hu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hu=new Ye;function ix(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Dc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function QE(){const t=Dc("canvas");return t.style.display="block",t}const u0={};function Za(t){t in u0||(u0[t]=!0,console.warn(t))}function e2(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function t2(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function n2(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const it={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===pt&&(t.r=ji(t.r),t.g=ji(t.g),t.b=ji(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===pt&&(t.r=na(t.r),t.g=na(t.g),t.b=na(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===pr?au:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function na(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const d0=[.64,.33,.3,.6,.15,.06],f0=[.2126,.7152,.0722],h0=[.3127,.329],p0=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[_a]:{primaries:d0,whitePoint:h0,transfer:au,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:f0,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:d0,whitePoint:h0,transfer:pt,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:f0,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}});let _s;class i2{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=Dc("canvas")),_s.width=e.width,_s.height=e.height;const i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_s}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Dc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ji(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let r2=0;class rx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Vu(r[a].image)):s.push(Vu(r[a]))}else s=Vu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Vu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?i2.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let s2=0;class rn extends Sa{constructor(e=rn.DEFAULT_IMAGE,n=rn.DEFAULT_MAPPING,i=ns,r=ns,s=jn,a=vr,o=Ln,l=Zi,c=rn.DEFAULT_ANISOTROPY,d=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=Ai(),this.name="",this.source=new rx(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uo:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Nf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uo:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Nf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Gy;rn.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,n=0,i=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],m=l[5],y=l[9],M=l[2],p=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-M)<.01&&Math.abs(y-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+M)<.1&&Math.abs(y+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(c+1)/2,x=(m+1)/2,R=(u+1)/2,w=(d+f)/4,T=(h+M)/4,L=(y+p)/4;return v>x&&v>R?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=w/i,s=T/i):x>R?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=L/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=T/s,r=L/s),this.set(i,r,s,n),this}let g=Math.sqrt((p-y)*(p-y)+(h-M)*(h-M)+(f-d)*(f-d));return Math.abs(g)<.001&&(g=1),this.x=(p-y)/g,this.y=(h-M)/g,this.z=(f-d)/g,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a2 extends Sa{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new mt(0,0,e,n),this.scissorTest=!1,this.viewport=new mt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new rn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new rx(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends a2{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class sx extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class o2 extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],y=s[a+2],M=s[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=d,e[n+3]=h;return}if(o===1){e[n+0]=f,e[n+1]=m,e[n+2]=y,e[n+3]=M;return}if(h!==M||l!==f||c!==m||d!==y){let p=1-o;const u=l*f+c*m+d*y+h*M,g=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){const R=Math.sqrt(v),w=Math.atan2(R,u*g);p=Math.sin(p*w)/R,o=Math.sin(o*w)/R}const x=o*g;if(l=l*p+f*x,c=c*p+m*x,d=d*p+y*x,h=h*p+M*x,p===1-o){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],h=s[a],f=s[a+1],m=s[a+2],y=s[a+3];return e[n]=o*y+d*h+l*m-c*f,e[n+1]=l*y+d*f+c*h-o*m,e[n+2]=c*y+d*m+o*f-l*h,e[n+3]=d*y-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),h=o(s/2),f=l(i/2),m=l(r/2),y=l(s/2);switch(a){case"XYZ":this._x=f*d*h+c*m*y,this._y=c*m*h-f*d*y,this._z=c*d*y+f*m*h,this._w=c*d*h-f*m*y;break;case"YXZ":this._x=f*d*h+c*m*y,this._y=c*m*h-f*d*y,this._z=c*d*y-f*m*h,this._w=c*d*h+f*m*y;break;case"ZXY":this._x=f*d*h-c*m*y,this._y=c*m*h+f*d*y,this._z=c*d*y+f*m*h,this._w=c*d*h-f*m*y;break;case"ZYX":this._x=f*d*h-c*m*y,this._y=c*m*h+f*d*y,this._z=c*d*y-f*m*h,this._w=c*d*h+f*m*y;break;case"YZX":this._x=f*d*h+c*m*y,this._y=c*m*h+f*d*y,this._z=c*d*y-f*m*h,this._w=c*d*h-f*m*y;break;case"XZY":this._x=f*d*h-c*m*y,this._y=c*m*h-f*d*y,this._z=c*d*y+f*m*h,this._w=c*d*h+f*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],d=n[6],h=n[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(d-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-n;return this._w=m*a+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-n)*d)/c,f=Math.sin(n*d)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,n=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(g0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(g0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*c+a*h-o*d,this.y=i+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gu=new O,g0=new Yo;class Ma{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Jn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Jn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Jn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(s,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vl.copy(i.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),yl.subVectors(this.max,Oa),Ss.subVectors(e.a,Oa),Ms.subVectors(e.b,Oa),Es.subVectors(e.c,Oa),ir.subVectors(Ms,Ss),rr.subVectors(Es,Ms),Br.subVectors(Ss,Es);let n=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Br.z,Br.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Br.z,0,-Br.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Br.y,Br.x,0];return!Wu(n,Ss,Ms,Es,yl)||(n=[1,0,0,0,1,0,0,0,1],!Wu(n,Ss,Ms,Es,yl))?!1:(xl.crossVectors(ir,rr),n=[xl.x,xl.y,xl.z],Wu(n,Ss,Ms,Es,yl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pi=[new O,new O,new O,new O,new O,new O,new O,new O],Jn=new O,vl=new Ma,Ss=new O,Ms=new O,Es=new O,ir=new O,rr=new O,Br=new O,Oa=new O,yl=new O,xl=new O,Hr=new O;function Wu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Hr.fromArray(t,s);const o=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=e.dot(Hr),c=n.dot(Hr),d=i.dot(Hr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const l2=new Ma,za=new O,ju=new O;class Mp{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):l2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);const n=za.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(ju)),this.expandByPoint(za.copy(e.center).sub(ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Li=new O,Xu=new O,_l=new O,sr=new O,qu=new O,Sl=new O,Yu=new O;class c2{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Li.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,n),Li.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Xu.copy(e).add(n).multiplyScalar(.5),_l.copy(n).sub(e).normalize(),sr.copy(this.origin).sub(Xu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(_l),o=sr.dot(this.direction),l=-sr.dot(_l),c=sr.lengthSq(),d=Math.abs(1-a*a);let h,f,m,y;if(d>0)if(h=a*l-o,f=a*o-l,y=s*d,h>=0)if(f>=-y)if(f<=y){const M=1/d;h*=M,f*=M,m=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-y?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+c):f<=y?(h=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Xu).addScaledVector(_l,f),m}intersectSphere(e,n){Li.subVectors(e.center,this.origin);const i=Li.dot(this.direction),r=Li.dot(Li)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,n,i,r,s){qu.subVectors(n,e),Sl.subVectors(i,e),Yu.crossVectors(qu,Sl);let a=this.direction.dot(Yu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;sr.subVectors(this.origin,e);const l=o*this.direction.dot(Sl.crossVectors(sr,Sl));if(l<0)return null;const c=o*this.direction.dot(qu.cross(sr));if(c<0||l+c>a)return null;const d=-o*sr.dot(Yu);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,n,i,r,s,a,o,l,c,d,h,f,m,y,M,p){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,d,h,f,m,y,M,p)}set(e,n,i,r,s,a,o,l,c,d,h,f,m,y,M,p){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=m,u[7]=y,u[11]=M,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*d,m=a*h,y=o*d,M=o*h;n[0]=l*d,n[4]=-l*h,n[8]=c,n[1]=m+y*c,n[5]=f-M*c,n[9]=-o*l,n[2]=M-f*c,n[6]=y+m*c,n[10]=a*l}else if(e.order==="YXZ"){const f=l*d,m=l*h,y=c*d,M=c*h;n[0]=f+M*o,n[4]=y*o-m,n[8]=a*c,n[1]=a*h,n[5]=a*d,n[9]=-o,n[2]=m*o-y,n[6]=M+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*d,m=l*h,y=c*d,M=c*h;n[0]=f-M*o,n[4]=-a*h,n[8]=y+m*o,n[1]=m+y*o,n[5]=a*d,n[9]=M-f*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*d,m=a*h,y=o*d,M=o*h;n[0]=l*d,n[4]=y*c-m,n[8]=f*c+M,n[1]=l*h,n[5]=M*c+f,n[9]=m*c-y,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,y=o*l,M=o*c;n[0]=l*d,n[4]=M-f*h,n[8]=y*h+m,n[1]=h,n[5]=a*d,n[9]=-o*d,n[2]=-c*d,n[6]=m*h+y,n[10]=f-M*h}else if(e.order==="XZY"){const f=a*l,m=a*c,y=o*l,M=o*c;n[0]=l*d,n[4]=-h,n[8]=c*d,n[1]=f*h+M,n[5]=a*d,n[9]=m*h-y,n[2]=y*h-m,n[6]=o*d,n[10]=M*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u2,e,d2)}lookAt(e,n,i){const r=this.elements;return An.subVectors(e,n),An.lengthSq()===0&&(An.z=1),An.normalize(),ar.crossVectors(i,An),ar.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ar.crossVectors(i,An)),ar.normalize(),Ml.crossVectors(An,ar),r[0]=ar.x,r[4]=Ml.x,r[8]=An.x,r[1]=ar.y,r[5]=Ml.y,r[9]=An.y,r[2]=ar.z,r[6]=Ml.z,r[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],m=i[13],y=i[2],M=i[6],p=i[10],u=i[14],g=i[3],v=i[7],x=i[11],R=i[15],w=r[0],T=r[4],L=r[8],E=r[12],S=r[1],A=r[5],H=r[9],z=r[13],Y=r[2],te=r[6],Q=r[10],F=r[14],N=r[3],G=r[7],Z=r[11],fe=r[15];return s[0]=a*w+o*S+l*Y+c*N,s[4]=a*T+o*A+l*te+c*G,s[8]=a*L+o*H+l*Q+c*Z,s[12]=a*E+o*z+l*F+c*fe,s[1]=d*w+h*S+f*Y+m*N,s[5]=d*T+h*A+f*te+m*G,s[9]=d*L+h*H+f*Q+m*Z,s[13]=d*E+h*z+f*F+m*fe,s[2]=y*w+M*S+p*Y+u*N,s[6]=y*T+M*A+p*te+u*G,s[10]=y*L+M*H+p*Q+u*Z,s[14]=y*E+M*z+p*F+u*fe,s[3]=g*w+v*S+x*Y+R*N,s[7]=g*T+v*A+x*te+R*G,s[11]=g*L+v*H+x*Q+R*Z,s[15]=g*E+v*z+x*F+R*fe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],m=e[14],y=e[3],M=e[7],p=e[11],u=e[15];return y*(+s*l*h-r*c*h-s*o*f+i*c*f+r*o*m-i*l*m)+M*(+n*l*m-n*c*f+s*a*f-r*a*m+r*c*d-s*l*d)+p*(+n*c*h-n*o*m-s*a*h+i*a*m+s*o*d-i*c*d)+u*(-r*o*d-n*l*h+n*o*f+r*a*h-i*a*f+i*l*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],m=e[11],y=e[12],M=e[13],p=e[14],u=e[15],g=h*p*c-M*f*c+M*l*m-o*p*m-h*l*u+o*f*u,v=y*f*c-d*p*c-y*l*m+a*p*m+d*l*u-a*f*u,x=d*M*c-y*h*c+y*o*m-a*M*m-d*o*u+a*h*u,R=y*h*l-d*M*l-y*o*f+a*M*f+d*o*p-a*h*p,w=n*g+i*v+r*x+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=g*T,e[1]=(M*f*s-h*p*s-M*r*m+i*p*m+h*r*u-i*f*u)*T,e[2]=(o*p*s-M*l*s+M*r*c-i*p*c-o*r*u+i*l*u)*T,e[3]=(h*l*s-o*f*s-h*r*c+i*f*c+o*r*m-i*l*m)*T,e[4]=v*T,e[5]=(d*p*s-y*f*s+y*r*m-n*p*m-d*r*u+n*f*u)*T,e[6]=(y*l*s-a*p*s-y*r*c+n*p*c+a*r*u-n*l*u)*T,e[7]=(a*f*s-d*l*s+d*r*c-n*f*c-a*r*m+n*l*m)*T,e[8]=x*T,e[9]=(y*h*s-d*M*s-y*i*m+n*M*m+d*i*u-n*h*u)*T,e[10]=(a*M*s-y*o*s+y*i*c-n*M*c-a*i*u+n*o*u)*T,e[11]=(d*o*s-a*h*s-d*i*c+n*h*c+a*i*m-n*o*m)*T,e[12]=R*T,e[13]=(d*M*r-y*h*r+y*i*f-n*M*f-d*i*p+n*h*p)*T,e[14]=(y*o*r-a*M*r-y*i*l+n*M*l+a*i*p-n*o*p)*T,e[15]=(a*h*r-d*o*r+d*i*l-n*h*l-a*i*f+n*o*f)*T,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,d=a+a,h=o+o,f=s*c,m=s*d,y=s*h,M=a*d,p=a*h,u=o*h,g=l*c,v=l*d,x=l*h,R=i.x,w=i.y,T=i.z;return r[0]=(1-(M+u))*R,r[1]=(m+x)*R,r[2]=(y-v)*R,r[3]=0,r[4]=(m-x)*w,r[5]=(1-(f+u))*w,r[6]=(p+g)*w,r[7]=0,r[8]=(y+v)*T,r[9]=(p-g)*T,r[10]=(1-(f+M))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=ws.set(r[0],r[1],r[2]).length();const a=ws.set(r[4],r[5],r[6]).length(),o=ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);const c=1/s,d=1/a,h=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=d,Qn.elements[5]*=d,Qn.elements[6]*=d,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,n.setFromRotationMatrix(Qn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Vi){const l=this.elements,c=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),f=(i+r)/(i-r);let m,y;if(o===Vi)m=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Ic)m=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Vi){const l=this.elements,c=1/(n-e),d=1/(i-r),h=1/(a-s),f=(n+e)*c,m=(i+r)*d;let y,M;if(o===Vi)y=(a+s)*h,M=-2*h;else if(o===Ic)y=s*h,M=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ws=new O,Qn=new Et,u2=new O(0,0,0),d2=new O(1,1,1),ar=new O,Ml=new O,An=new O,v0=new Et,y0=new Yo;class di{constructor(e=0,n=0,i=0,r=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],f=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return v0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(v0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return y0.setFromEuler(this),this.setFromQuaternion(y0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class ax{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let f2=0;const x0=new O,Ts=new Yo,Ni=new Et,El=new O,Ba=new O,h2=new O,p2=new Yo,_0=new O(1,0,0),S0=new O(0,1,0),M0=new O(0,0,1),E0={type:"added"},m2={type:"removed"},As={type:"childadded",child:null},$u={type:"childremoved",child:null};class $t extends Sa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new O,n=new di,i=new Yo,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ye}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ts.setFromAxisAngle(e,n),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,n){return Ts.setFromAxisAngle(e,n),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(_0,e)}rotateY(e){return this.rotateOnAxis(S0,e)}rotateZ(e){return this.rotateOnAxis(M0,e)}translateOnAxis(e,n){return x0.copy(e).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(_0,e)}translateY(e){return this.translateOnAxis(S0,e)}translateZ(e){return this.translateOnAxis(M0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?El.copy(e):El.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Ba,El,this.up):Ni.lookAt(El,Ba,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(E0),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(m2),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(E0),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,h2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,p2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}$t.DEFAULT_UP=new O(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new O,Ii=new O,Zu=new O,Di=new O,Cs=new O,bs=new O,w0=new O,Ku=new O,Ju=new O,Qu=new O,ed=new mt,td=new mt,nd=new mt;class ai{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ei.subVectors(e,n),r.cross(ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ei.subVectors(r,n),Ii.subVectors(i,n),Zu.subVectors(e,n);const a=ei.dot(ei),o=ei.dot(Ii),l=ei.dot(Zu),c=Ii.dot(Ii),d=Ii.dot(Zu),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(c*l-o*d)*f,y=(a*d-o*l)*f;return s.set(1-m-y,y,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return ed.setScalar(0),td.setScalar(0),nd.setScalar(0),ed.fromBufferAttribute(e,n),td.fromBufferAttribute(e,i),nd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ed,s.x),a.addScaledVector(td,s.y),a.addScaledVector(nd,s.z),a}static isFrontFacing(e,n,i,r){return ei.subVectors(i,n),Ii.subVectors(e,n),ei.cross(Ii).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ai.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return ai.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Cs.subVectors(r,i),bs.subVectors(s,i),Ku.subVectors(e,i);const l=Cs.dot(Ku),c=bs.dot(Ku);if(l<=0&&c<=0)return n.copy(i);Ju.subVectors(e,r);const d=Cs.dot(Ju),h=bs.dot(Ju);if(d>=0&&h<=d)return n.copy(r);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),n.copy(i).addScaledVector(Cs,a);Qu.subVectors(e,s);const m=Cs.dot(Qu),y=bs.dot(Qu);if(y>=0&&m<=y)return n.copy(s);const M=m*c-l*y;if(M<=0&&c>=0&&y<=0)return o=c/(c-y),n.copy(i).addScaledVector(bs,o);const p=d*y-m*h;if(p<=0&&h-d>=0&&m-y>=0)return w0.subVectors(s,r),o=(h-d)/(h-d+(m-y)),n.copy(r).addScaledVector(w0,o);const u=1/(p+M+f);return a=M*u,o=f*u,n.copy(i).addScaledVector(Cs,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},wl={h:0,s:0,l:0};function id(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=Sp(e,1),n=qt(n,0,1),i=qt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=id(a,s,e+1/3),this.g=id(a,s,e),this.b=id(a,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,n=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Rn){const i=ox[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return it.fromWorkingColorSpace(tn.copy(this),e),Math.round(qt(tn.r*255,0,255))*65536+Math.round(qt(tn.g*255,0,255))*256+Math.round(qt(tn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.fromWorkingColorSpace(tn.copy(this),n);const i=tn.r,r=tn.g,s=tn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=it.workingColorSpace){return it.fromWorkingColorSpace(tn.copy(this),n),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Rn){it.fromWorkingColorSpace(tn.copy(this),e);const n=tn.r,i=tn.g,r=tn.b;return e!==Rn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+n,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(or),e.getHSL(wl);const i=fo(or.h,wl.h,n),r=fo(or.s,wl.s,n),s=fo(or.l,wl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Qe;Qe.NAMES=ox;let g2=0;class $o extends Sa{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=Ai(),this.name="",this.blending=ea,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=Mf,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ea&&(i.blending=this.blending),this.side!==Nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sf&&(i.blendSrc=this.blendSrc),this.blendDst!==Mf&&(i.blendDst=this.blendDst),this.blendEquation!==Kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==o0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fi extends $o{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Vy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new O,Tl=new Me;class wn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=sh,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Tl.fromBufferAttribute(this,n),Tl.applyMatrix3(e),this.setXY(n,Tl.x,Tl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix3(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix4(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyNormalMatrix(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.transformDirection(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=si(n,this.array)),n}setX(e,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=si(n,this.array)),n}setY(e,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=si(n,this.array)),n}setZ(e,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=si(n,this.array)),n}setW(e,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}}class lx extends wn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class cx extends wn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Tt extends wn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let v2=0;const On=new Et,rd=new $t,Rs=new O,Cn=new Ma,Ha=new Ma,Vt=new O;class pn extends Sa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ix(e)?cx:lx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,n,i){return On.makeTranslation(e,n,i),this.applyMatrix4(On),this}scale(e,n,i){return On.makeScale(e,n,i),this.applyMatrix4(On),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ma);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mp);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(Cn.min,Ha.min),Cn.expandByPoint(Vt),Vt.addVectors(Cn.max,Ha.max),Cn.expandByPoint(Vt)):(Cn.expandByPoint(Ha.min),Cn.expandByPoint(Ha.max))}Cn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Vt.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),Vt.add(Rs)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new O,l[L]=new O;const c=new O,d=new O,h=new O,f=new Me,m=new Me,y=new Me,M=new O,p=new O;function u(L,E,S){c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),f.fromBufferAttribute(s,L),m.fromBufferAttribute(s,E),y.fromBufferAttribute(s,S),d.sub(c),h.sub(c),m.sub(f),y.sub(f);const A=1/(m.x*y.y-y.x*m.y);isFinite(A)&&(M.copy(d).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(A),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(A),o[L].add(M),o[E].add(M),o[S].add(M),l[L].add(p),l[E].add(p),l[S].add(p))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let L=0,E=g.length;L<E;++L){const S=g[L],A=S.start,H=S.count;for(let z=A,Y=A+H;z<Y;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const v=new O,x=new O,R=new O,w=new O;function T(L){R.fromBufferAttribute(r,L),w.copy(R);const E=o[L];v.copy(E),v.sub(R.multiplyScalar(R.dot(E))).normalize(),x.crossVectors(w,E);const A=x.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,A)}for(let L=0,E=g.length;L<E;++L){const S=g[L],A=S.start,H=S.count;for(let z=A,Y=A+H;z<Y;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,d=new O,h=new O;if(e)for(let f=0,m=e.count;f<m;f+=3){const y=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(n,y),s.fromBufferAttribute(n,M),a.fromBufferAttribute(n,p),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,p),o.add(d),l.add(d),c.add(d),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=n.count;f<m;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Vt.fromBufferAttribute(e,n),Vt.normalize(),e.setXYZ(n,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,f=new c.constructor(l.length*d);let m=0,y=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*d;for(let u=0;u<d;u++)f[y++]=c[m++]}return new wn(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new pn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const f=c[d],m=e(f,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];d.push(m.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let f=0,m=h.length;f<m;f++)d.push(h[f].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const T0=new Et,Vr=new c2,Al=new Mp,A0=new O,Cl=new O,bl=new O,Rl=new O,sd=new O,Pl=new O,C0=new O,Ll=new O;class at extends $t{constructor(e=new pn,n=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Pl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(sd.fromBufferAttribute(h,e),a?Pl.addScaledVector(sd,d):Pl.addScaledVector(sd.sub(n),d))}n.add(Pl)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Vr.copy(e.ray).recast(e.near),!(Al.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Al,A0)===null||Vr.origin.distanceToSquared(A0)>(e.far-e.near)**2))&&(T0.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(T0),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Vr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,M=f.length;y<M;y++){const p=f[y],u=a[p.materialIndex],g=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=g,R=v;x<R;x+=3){const w=o.getX(x),T=o.getX(x+1),L=o.getX(x+2);r=Nl(this,u,e,i,c,d,h,w,T,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const y=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=y,u=M;p<u;p+=3){const g=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);r=Nl(this,a,e,i,c,d,h,g,v,x),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,M=f.length;y<M;y++){const p=f[y],u=a[p.materialIndex],g=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=g,R=v;x<R;x+=3){const w=x,T=x+1,L=x+2;r=Nl(this,u,e,i,c,d,h,w,T,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const y=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=y,u=M;p<u;p+=3){const g=p,v=p+1,x=p+2;r=Nl(this,a,e,i,c,d,h,g,v,x),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}}function y2(t,e,n,i,r,s,a,o){let l;if(e.side===En?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Nr,o),l===null)return null;Ll.copy(o),Ll.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Ll);return c<n.near||c>n.far?null:{distance:c,point:Ll.clone(),object:t}}function Nl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Cl),t.getVertexPosition(l,bl),t.getVertexPosition(c,Rl);const d=y2(t,e,n,i,Cl,bl,Rl,C0);if(d){const h=new O;ai.getBarycoord(C0,Cl,bl,Rl,h),r&&(d.uv=ai.getInterpolatedAttribute(r,o,l,c,h,new Me)),s&&(d.uv1=ai.getInterpolatedAttribute(s,o,l,c,h,new Me)),a&&(d.normal=ai.getInterpolatedAttribute(a,o,l,c,h,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new O,materialIndex:0};ai.getNormal(Cl,bl,Rl,f.normal),d.face=f,d.barycoord=h}return d}class oi extends pn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let f=0,m=0;y("z","y","x",-1,-1,i,n,e,a,s,0),y("z","y","x",1,-1,i,n,-e,a,s,1),y("x","z","y",1,1,e,i,n,r,a,2),y("x","z","y",1,-1,e,i,-n,r,a,3),y("x","y","z",1,-1,e,n,i,r,s,4),y("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(h,2));function y(M,p,u,g,v,x,R,w,T,L,E){const S=x/T,A=R/L,H=x/2,z=R/2,Y=w/2,te=T+1,Q=L+1;let F=0,N=0;const G=new O;for(let Z=0;Z<Q;Z++){const fe=Z*A-z;for(let j=0;j<te;j++){const C=j*S-H;G[M]=C*g,G[p]=fe*v,G[u]=Y,c.push(G.x,G.y,G.z),G[M]=0,G[p]=0,G[u]=w>0?1:-1,d.push(G.x,G.y,G.z),h.push(j/T),h.push(1-Z/L),F+=1}}for(let Z=0;Z<L;Z++)for(let fe=0;fe<T;fe++){const j=f+fe+te*Z,C=f+fe+te*(Z+1),I=f+(fe+1)+te*(Z+1),B=f+(fe+1)+te*Z;l.push(j,C,B),l.push(C,I,B),N+=6}o.addGroup(m,N,E),m+=N,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ga(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function on(t){const e={};for(let n=0;n<t.length;n++){const i=ga(t[n]);for(const r in i)e[r]=i[r]}return e}function x2(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ux(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const _2={clone:ga,merge:on};var S2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends $o{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S2,this.fragmentShader=M2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=x2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class dx extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Vi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new O,b0=new Me,R0=new Me;class cn extends dx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Fo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,n){return this.getViewBounds(e,b0,R0),n.subVectors(R0,b0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ps=-90,Ls=1;class E2 extends $t{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(Ps,Ls,e,n);r.layers=this.layers,this.add(r);const s=new cn(Ps,Ls,e,n);s.layers=this.layers,this.add(s);const a=new cn(Ps,Ls,e,n);a.layers=this.layers,this.add(a);const o=new cn(Ps,Ls,e,n);o.layers=this.layers,this.add(o);const l=new cn(Ps,Ls,e,n);l.layers=this.layers,this.add(l);const c=new cn(Ps,Ls,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ic)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(n,d),e.setRenderTarget(h,f,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class fx extends rn{constructor(e,n,i,r,s,a,o,l,c,d){e=e!==void 0?e:[],n=n!==void 0?n:fa,super(e,n,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class w2 extends hs{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fx(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:jn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new oi(5,5,5),s=new Ki({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Cr});s.uniforms.tEquirect.value=n;const a=new at(r,s),o=n.minFilter;return n.minFilter===vr&&(n.minFilter=jn),new E2(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const ad=new O,T2=new O,A2=new Ye;class $r{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=ad.subVectors(i,n).cross(T2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(ad),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||A2.getNormalMatrix(e),r=this.coplanarPoint(ad).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new Mp,Il=new O;class Ep{constructor(e=new $r,n=new $r,i=new $r,r=new $r,s=new $r,a=new $r){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Vi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],h=r[6],f=r[7],m=r[8],y=r[9],M=r[10],p=r[11],u=r[12],g=r[13],v=r[14],x=r[15];if(i[0].setComponents(l-s,f-c,p-m,x-u).normalize(),i[1].setComponents(l+s,f+c,p+m,x+u).normalize(),i[2].setComponents(l+a,f+d,p+y,x+g).normalize(),i[3].setComponents(l-a,f-d,p-y,x-g).normalize(),i[4].setComponents(l-o,f-h,p-M,x-v).normalize(),n===Vi)i[5].setComponents(l+o,f+h,p+M,x+v).normalize();else if(n===Ic)i[5].setComponents(o,h,M,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Il.x=r.normal.x>0?e.max.x:e.min.x,Il.y=r.normal.y>0?e.max.y:e.min.y,Il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hx(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function C2(t){const e=new WeakMap;function n(o,l){const c=o.array,d=o.usage,h=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const d=l.array,h=l.updateRanges;if(t.bindBuffer(c,o),h.length===0)t.bufferSubData(c,0,d);else{h.sort((m,y)=>m.start-y.start);let f=0;for(let m=1;m<h.length;m++){const y=h[f],M=h[m];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++f,h[f]=M)}h.length=f+1;for(let m=0,y=h.length;m<y;m++){const M=h[m];t.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Ir extends pn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,h=e/o,f=n/l,m=[],y=[],M=[],p=[];for(let u=0;u<d;u++){const g=u*f-a;for(let v=0;v<c;v++){const x=v*h-s;y.push(x,-g,0),M.push(0,0,1),p.push(v/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<o;g++){const v=g+c*u,x=g+c*(u+1),R=g+1+c*(u+1),w=g+1+c*u;m.push(v,x,w),m.push(x,R,w)}this.setIndex(m),this.setAttribute("position",new Tt(y,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.width,e.height,e.widthSegments,e.heightSegments)}}var b2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,P2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,F2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,V2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,K2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,J2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Q2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ew=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rw="gl_FragColor = linearToOutputTexel( gl_FragColor );",sw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ow=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_w=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ew=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ww=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Aw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pw=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lw=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nw=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ow=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ww=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$w=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,uT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_T=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ST=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ET=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,TT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,AT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,DT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,UT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,FT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,BT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,VT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,XT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,YT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$T=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,JT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,aA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:b2,alphahash_pars_fragment:R2,alphamap_fragment:P2,alphamap_pars_fragment:L2,alphatest_fragment:N2,alphatest_pars_fragment:I2,aomap_fragment:D2,aomap_pars_fragment:U2,batching_pars_vertex:k2,batching_vertex:F2,begin_vertex:O2,beginnormal_vertex:z2,bsdfs:B2,iridescence_fragment:H2,bumpmap_pars_fragment:V2,clipping_planes_fragment:G2,clipping_planes_pars_fragment:W2,clipping_planes_pars_vertex:j2,clipping_planes_vertex:X2,color_fragment:q2,color_pars_fragment:Y2,color_pars_vertex:$2,color_vertex:Z2,common:K2,cube_uv_reflection_fragment:J2,defaultnormal_vertex:Q2,displacementmap_pars_vertex:ew,displacementmap_vertex:tw,emissivemap_fragment:nw,emissivemap_pars_fragment:iw,colorspace_fragment:rw,colorspace_pars_fragment:sw,envmap_fragment:aw,envmap_common_pars_fragment:ow,envmap_pars_fragment:lw,envmap_pars_vertex:cw,envmap_physical_pars_fragment:_w,envmap_vertex:uw,fog_vertex:dw,fog_pars_vertex:fw,fog_fragment:hw,fog_pars_fragment:pw,gradientmap_pars_fragment:mw,lightmap_pars_fragment:gw,lights_lambert_fragment:vw,lights_lambert_pars_fragment:yw,lights_pars_begin:xw,lights_toon_fragment:Sw,lights_toon_pars_fragment:Mw,lights_phong_fragment:Ew,lights_phong_pars_fragment:ww,lights_physical_fragment:Tw,lights_physical_pars_fragment:Aw,lights_fragment_begin:Cw,lights_fragment_maps:bw,lights_fragment_end:Rw,logdepthbuf_fragment:Pw,logdepthbuf_pars_fragment:Lw,logdepthbuf_pars_vertex:Nw,logdepthbuf_vertex:Iw,map_fragment:Dw,map_pars_fragment:Uw,map_particle_fragment:kw,map_particle_pars_fragment:Fw,metalnessmap_fragment:Ow,metalnessmap_pars_fragment:zw,morphinstance_vertex:Bw,morphcolor_vertex:Hw,morphnormal_vertex:Vw,morphtarget_pars_vertex:Gw,morphtarget_vertex:Ww,normal_fragment_begin:jw,normal_fragment_maps:Xw,normal_pars_fragment:qw,normal_pars_vertex:Yw,normal_vertex:$w,normalmap_pars_fragment:Zw,clearcoat_normal_fragment_begin:Kw,clearcoat_normal_fragment_maps:Jw,clearcoat_pars_fragment:Qw,iridescence_pars_fragment:eT,opaque_fragment:tT,packing:nT,premultiplied_alpha_fragment:iT,project_vertex:rT,dithering_fragment:sT,dithering_pars_fragment:aT,roughnessmap_fragment:oT,roughnessmap_pars_fragment:lT,shadowmap_pars_fragment:cT,shadowmap_pars_vertex:uT,shadowmap_vertex:dT,shadowmask_pars_fragment:fT,skinbase_vertex:hT,skinning_pars_vertex:pT,skinning_vertex:mT,skinnormal_vertex:gT,specularmap_fragment:vT,specularmap_pars_fragment:yT,tonemapping_fragment:xT,tonemapping_pars_fragment:_T,transmission_fragment:ST,transmission_pars_fragment:MT,uv_pars_fragment:ET,uv_pars_vertex:wT,uv_vertex:TT,worldpos_vertex:AT,background_vert:CT,background_frag:bT,backgroundCube_vert:RT,backgroundCube_frag:PT,cube_vert:LT,cube_frag:NT,depth_vert:IT,depth_frag:DT,distanceRGBA_vert:UT,distanceRGBA_frag:kT,equirect_vert:FT,equirect_frag:OT,linedashed_vert:zT,linedashed_frag:BT,meshbasic_vert:HT,meshbasic_frag:VT,meshlambert_vert:GT,meshlambert_frag:WT,meshmatcap_vert:jT,meshmatcap_frag:XT,meshnormal_vert:qT,meshnormal_frag:YT,meshphong_vert:$T,meshphong_frag:ZT,meshphysical_vert:KT,meshphysical_frag:JT,meshtoon_vert:QT,meshtoon_frag:eA,points_vert:tA,points_frag:nA,shadow_vert:iA,shadow_frag:rA,sprite_vert:sA,sprite_frag:aA},Ce={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Si={basic:{uniforms:on([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:on([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:on([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:on([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:on([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:on([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:on([Ce.points,Ce.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:on([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:on([Ce.common,Ce.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:on([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:on([Ce.sprite,Ce.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:on([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:on([Ce.lights,Ce.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Si.physical={uniforms:on([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Dl={r:0,b:0,g:0},Wr=new di,oA=new Et;function lA(t,e,n,i,r,s,a){const o=new Qe(0);let l=s===!0?0:1,c,d,h=null,f=0,m=null;function y(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?n:e).get(v)),v}function M(g){let v=!1;const x=y(g);x===null?u(o,l):x&&x.isColor&&(u(x,1),v=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function p(g,v){const x=y(v);x&&(x.isCubeTexture||x.mapping===su)?(d===void 0&&(d=new at(new oi(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:ga(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Wr.copy(v.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(oA.makeRotationFromEuler(Wr)),d.material.toneMapped=it.getTransfer(x.colorSpace)!==pt,(h!==x||f!==x.version||m!==t.toneMapping)&&(d.material.needsUpdate=!0,h=x,f=x.version,m=t.toneMapping),d.layers.enableAll(),g.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new at(new Ir(2,2),new Ki({name:"BackgroundMaterial",uniforms:ga(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(x.colorSpace)!==pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||m!==t.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,m=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function u(g,v){g.getRGB(Dl,ux(t)),i.buffers.color.setClear(Dl.r,Dl.g,Dl.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(g,v=1){o.set(g),l=v,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,u(o,l)},render:M,addToRenderList:p}}function cA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(S,A,H,z,Y){let te=!1;const Q=h(z,H,A);s!==Q&&(s=Q,c(s.object)),te=m(S,z,H,Y),te&&y(S,z,H,Y),Y!==null&&e.update(Y,t.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,x(S,A,H,z),Y!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function d(S){return t.deleteVertexArray(S)}function h(S,A,H){const z=H.wireframe===!0;let Y=i[S.id];Y===void 0&&(Y={},i[S.id]=Y);let te=Y[A.id];te===void 0&&(te={},Y[A.id]=te);let Q=te[z];return Q===void 0&&(Q=f(l()),te[z]=Q),Q}function f(S){const A=[],H=[],z=[];for(let Y=0;Y<n;Y++)A[Y]=0,H[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:H,attributeDivisors:z,object:S,attributes:{},index:null}}function m(S,A,H,z){const Y=s.attributes,te=A.attributes;let Q=0;const F=H.getAttributes();for(const N in F)if(F[N].location>=0){const Z=Y[N];let fe=te[N];if(fe===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),Z===void 0||Z.attribute!==fe||fe&&Z.data!==fe.data)return!0;Q++}return s.attributesNum!==Q||s.index!==z}function y(S,A,H,z){const Y={},te=A.attributes;let Q=0;const F=H.getAttributes();for(const N in F)if(F[N].location>=0){let Z=te[N];Z===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));const fe={};fe.attribute=Z,Z&&Z.data&&(fe.data=Z.data),Y[N]=fe,Q++}s.attributes=Y,s.attributesNum=Q,s.index=z}function M(){const S=s.newAttributes;for(let A=0,H=S.length;A<H;A++)S[A]=0}function p(S){u(S,0)}function u(S,A){const H=s.newAttributes,z=s.enabledAttributes,Y=s.attributeDivisors;H[S]=1,z[S]===0&&(t.enableVertexAttribArray(S),z[S]=1),Y[S]!==A&&(t.vertexAttribDivisor(S,A),Y[S]=A)}function g(){const S=s.newAttributes,A=s.enabledAttributes;for(let H=0,z=A.length;H<z;H++)A[H]!==S[H]&&(t.disableVertexAttribArray(H),A[H]=0)}function v(S,A,H,z,Y,te,Q){Q===!0?t.vertexAttribIPointer(S,A,H,Y,te):t.vertexAttribPointer(S,A,H,z,Y,te)}function x(S,A,H,z){M();const Y=z.attributes,te=H.getAttributes(),Q=A.defaultAttributeValues;for(const F in te){const N=te[F];if(N.location>=0){let G=Y[F];if(G===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const Z=G.normalized,fe=G.itemSize,j=e.get(G);if(j===void 0)continue;const C=j.buffer,I=j.type,B=j.bytesPerElement,K=I===t.INT||I===t.UNSIGNED_INT||G.gpuType===mp;if(G.isInterleavedBufferAttribute){const J=G.data,he=J.stride,k=G.offset;if(J.isInstancedInterleavedBuffer){for(let ie=0;ie<N.locationSize;ie++)u(N.location+ie,J.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<N.locationSize;ie++)p(N.location+ie);t.bindBuffer(t.ARRAY_BUFFER,C);for(let ie=0;ie<N.locationSize;ie++)v(N.location+ie,fe/N.locationSize,I,Z,he*B,(k+fe/N.locationSize*ie)*B,K)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)u(N.location+J,G.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<N.locationSize;J++)p(N.location+J);t.bindBuffer(t.ARRAY_BUFFER,C);for(let J=0;J<N.locationSize;J++)v(N.location+J,fe/N.locationSize,I,Z,fe*B,fe/N.locationSize*J*B,K)}}else if(Q!==void 0){const Z=Q[F];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(N.location,Z);break;case 3:t.vertexAttrib3fv(N.location,Z);break;case 4:t.vertexAttrib4fv(N.location,Z);break;default:t.vertexAttrib1fv(N.location,Z)}}}}g()}function R(){L();for(const S in i){const A=i[S];for(const H in A){const z=A[H];for(const Y in z)d(z[Y].object),delete z[Y];delete A[H]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const H in A){const z=A[H];for(const Y in z)d(z[Y].object),delete z[Y];delete A[H]}delete i[S.id]}function T(S){for(const A in i){const H=i[A];if(H[S.id]===void 0)continue;const z=H[S.id];for(const Y in z)d(z[Y].object),delete z[Y];delete H[S.id]}}function L(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:p,disableUnusedAttributes:g}}function uA(t,e,n){let i;function r(c){i=c}function s(c,d){t.drawArrays(i,c,d),n.update(d,i,1)}function a(c,d,h){h!==0&&(t.drawArraysInstanced(i,c,d,h),n.update(d,i,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let m=0;for(let y=0;y<h;y++)m+=d[y];n.update(m,i,1)}function l(c,d,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<c.length;y++)a(c[y],d[y],f[y]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let y=0;for(let M=0;M<h;M++)y+=d[M]*f[M];n.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==Ln&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Zi&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hi&&!L)}function l(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=y>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:w}}function fA(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new $r,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){n=d(h,f,0)},this.setState=function(h,f,m){const y=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,u=t.get(h);if(!r||y===null||y.length===0||s&&!p)s?d(null):c();else{const g=s?0:i,v=g*4;let x=u.clippingState||null;l.value=x,x=d(y,f,v,m);for(let R=0;R!==v;++R)x[R]=n[R];u.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,m,y){const M=h!==null?h.length:0;let p=null;if(M!==0){if(p=l.value,y!==!0||p===null){const u=m+M*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,x=m;v!==M;++v,x+=4)a.copy(h[v]).applyMatrix4(g,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function hA(t){let e=new WeakMap;function n(a,o){return o===Pf?a.mapping=fa:o===Lf&&(a.mapping=ha),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Pf||o===Lf)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new w2(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class px extends dx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Xs=4,P0=[.125,.215,.35,.446,.526,.582],Jr=20,od=new px,L0=new Qe;let ld=null,cd=0,ud=0,dd=!1;const Zr=(1+Math.sqrt(5))/2,Ns=1/Zr,N0=[new O(-Zr,Ns,0),new O(Zr,Ns,0),new O(-Ns,0,Zr),new O(Ns,0,Zr),new O(0,Zr,-Ns),new O(0,Zr,Ns),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class I0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ld,cd,ud),this._renderer.xr.enabled=dd,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===fa||e.mapping===ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:qo,format:Ln,colorSpace:_a,depthBuffer:!1},r=D0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=D0(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pA(s)),this._blurMaterial=mA(s,e,n)}return r}_compileMaterial(e){const n=new at(this._lodPlanes[0],e);this._renderer.compile(n,od)}_sceneToCubeUV(e,n,i,r){const o=new cn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(L0),d.toneMapping=br,d.autoClear=!1;const m=new fi({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),y=new at(new oi,m);let M=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,M=!0):(m.color.copy(L0),M=!0);for(let u=0;u<6;u++){const g=u%3;g===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):g===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const v=this._cubeSize;Ul(r,g*v,u>2?v:0,v,v),d.setRenderTarget(r),M&&d.render(y,o),d.render(e,o)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=p}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===fa||e.mapping===ha;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U0());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ul(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,od)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=N0[(r-s-1)%N0.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new at(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Jr-1),M=s/y,p=isFinite(s)?1+Math.floor(d*M):Jr;p>Jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Jr}`);const u=[];let g=0;for(let T=0;T<Jr;++T){const L=T/M,E=Math.exp(-L*L/2);u.push(E),T===0?g+=E:T<p&&(g+=2*E)}for(let T=0;T<u.length;T++)u[T]=u[T]/g;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=y,f.mipInt.value=v-i;const x=this._sizeLods[r],R=3*x*(r>v-Xs?r-v+Xs:0),w=4*(this._cubeSize-x);Ul(n,R,w,3*x,2*x),l.setRenderTarget(n),l.render(h,od)}}function pA(t){const e=[],n=[],i=[];let r=t;const s=t-Xs+1+P0.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-Xs?l=P0[a-t+Xs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,y=6,M=3,p=2,u=1,g=new Float32Array(M*y*m),v=new Float32Array(p*y*m),x=new Float32Array(u*y*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,L=w>2?0:-1,E=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];g.set(E,M*y*w),v.set(f,p*y*w);const S=[w,w,w,w,w,w];x.set(S,u*y*w)}const R=new pn;R.setAttribute("position",new wn(g,M)),R.setAttribute("uv",new wn(v,p)),R.setAttribute("faceIndex",new wn(x,u)),e.push(R),r>Xs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function D0(t,e,n){const i=new hs(t,e,n);return i.texture.mapping=su,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ul(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function mA(t,e,n){const i=new Float32Array(Jr),r=new O(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function U0(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function k0(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function wp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gA(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Pf||l===Lf,d=l===fa||l===ha;if(c||d){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new I0(t)),h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||d&&m&&r(m)?(n===null&&(n=new I0(t)),h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function vA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Za("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function yA(t,e,n,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const y in f.attributes)e.remove(f.attributes[y]);for(const y in f.morphAttributes){const M=f.morphAttributes[y];for(let p=0,u=M.length;p<u;p++)e.remove(M[p])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,n.memory.geometries++),f}function l(h){const f=h.attributes;for(const y in f)e.update(f[y],t.ARRAY_BUFFER);const m=h.morphAttributes;for(const y in m){const M=m[y];for(let p=0,u=M.length;p<u;p++)e.update(M[p],t.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,y=h.attributes.position;let M=0;if(m!==null){const g=m.array;M=m.version;for(let v=0,x=g.length;v<x;v+=3){const R=g[v+0],w=g[v+1],T=g[v+2];f.push(R,w,w,T,T,R)}}else if(y!==void 0){const g=y.array;M=y.version;for(let v=0,x=g.length/3-1;v<x;v+=3){const R=v+0,w=v+1,T=v+2;f.push(R,w,w,T,T,R)}}else return;const p=new(ix(f)?cx:lx)(f,1);p.version=M;const u=s.get(h);u&&e.remove(u),s.set(h,p)}function d(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function xA(t,e,n){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){t.drawElements(i,m,s,f*a),n.update(m,i,1)}function c(f,m,y){y!==0&&(t.drawElementsInstanced(i,m,s,f*a,y),n.update(m,i,y))}function d(f,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,y);let p=0;for(let u=0;u<y;u++)p+=m[u];n.update(p,i,1)}function h(f,m,y,M){if(y===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)c(f[u]/a,m[u],M[u]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,M,0,y);let u=0;for(let g=0;g<y;g++)u+=m[g]*M[g];n.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function _A(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function SA(t,e,n){const i=new WeakMap,r=new mt;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let S=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const y=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;y===!0&&(x=1),M===!0&&(x=2),p===!0&&(x=3);let R=o.attributes.position.count*x,w=1;R>e.maxTextureSize&&(w=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const T=new Float32Array(R*w*4*h),L=new sx(T,R,w,h);L.type=Hi,L.needsUpdate=!0;const E=x*4;for(let A=0;A<h;A++){const H=u[A],z=g[A],Y=v[A],te=R*w*4*A;for(let Q=0;Q<H.count;Q++){const F=Q*E;y===!0&&(r.fromBufferAttribute(H,Q),T[te+F+0]=r.x,T[te+F+1]=r.y,T[te+F+2]=r.z,T[te+F+3]=0),M===!0&&(r.fromBufferAttribute(z,Q),T[te+F+4]=r.x,T[te+F+5]=r.y,T[te+F+6]=r.z,T[te+F+7]=0),p===!0&&(r.fromBufferAttribute(Y,Q),T[te+F+8]=r.x,T[te+F+9]=r.y,T[te+F+10]=r.z,T[te+F+11]=Y.itemSize===4?r.w:1)}}f={count:h,texture:L,size:new Me(R,w)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let y=0;for(let p=0;p<c.length;p++)y+=c[p];const M=o.morphTargetsRelative?1:1-y;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function MA(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:a}}class mx extends rn{constructor(e,n,i,r,s,a,o,l,c,d=ta){if(d!==ta&&d!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===ta&&(i=fs),i===void 0&&d===ma&&(i=pa),super(null,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const gx=new rn,F0=new mx(1,1),vx=new sx,yx=new o2,xx=new fx,O0=[],z0=[],B0=new Float32Array(16),H0=new Float32Array(9),V0=new Float32Array(4);function Ea(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=O0[r];if(s===void 0&&(s=new Float32Array(r),O0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Bt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ht(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ou(t,e){let n=z0[e];n===void 0&&(n=new Int32Array(e),z0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function EA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function wA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2fv(this.addr,e),Ht(n,e)}}function TA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Bt(n,e))return;t.uniform3fv(this.addr,e),Ht(n,e)}}function AA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4fv(this.addr,e),Ht(n,e)}}function CA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ht(n,e)}else{if(Bt(n,i))return;V0.set(i),t.uniformMatrix2fv(this.addr,!1,V0),Ht(n,i)}}function bA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ht(n,e)}else{if(Bt(n,i))return;H0.set(i),t.uniformMatrix3fv(this.addr,!1,H0),Ht(n,i)}}function RA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ht(n,e)}else{if(Bt(n,i))return;B0.set(i),t.uniformMatrix4fv(this.addr,!1,B0),Ht(n,i)}}function PA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function LA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2iv(this.addr,e),Ht(n,e)}}function NA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3iv(this.addr,e),Ht(n,e)}}function IA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4iv(this.addr,e),Ht(n,e)}}function DA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function UA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2uiv(this.addr,e),Ht(n,e)}}function kA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3uiv(this.addr,e),Ht(n,e)}}function FA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4uiv(this.addr,e),Ht(n,e)}}function OA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(F0.compareFunction=tx,s=F0):s=gx,n.setTexture2D(e||s,r)}function zA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||yx,r)}function BA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||xx,r)}function HA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||vx,r)}function VA(t){switch(t){case 5126:return EA;case 35664:return wA;case 35665:return TA;case 35666:return AA;case 35674:return CA;case 35675:return bA;case 35676:return RA;case 5124:case 35670:return PA;case 35667:case 35671:return LA;case 35668:case 35672:return NA;case 35669:case 35673:return IA;case 5125:return DA;case 36294:return UA;case 36295:return kA;case 36296:return FA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return BA;case 36289:case 36303:case 36311:case 36292:return HA}}function GA(t,e){t.uniform1fv(this.addr,e)}function WA(t,e){const n=Ea(e,this.size,2);t.uniform2fv(this.addr,n)}function jA(t,e){const n=Ea(e,this.size,3);t.uniform3fv(this.addr,n)}function XA(t,e){const n=Ea(e,this.size,4);t.uniform4fv(this.addr,n)}function qA(t,e){const n=Ea(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function YA(t,e){const n=Ea(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function $A(t,e){const n=Ea(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ZA(t,e){t.uniform1iv(this.addr,e)}function KA(t,e){t.uniform2iv(this.addr,e)}function JA(t,e){t.uniform3iv(this.addr,e)}function QA(t,e){t.uniform4iv(this.addr,e)}function eC(t,e){t.uniform1uiv(this.addr,e)}function tC(t,e){t.uniform2uiv(this.addr,e)}function nC(t,e){t.uniform3uiv(this.addr,e)}function iC(t,e){t.uniform4uiv(this.addr,e)}function rC(t,e,n){const i=this.cache,r=e.length,s=ou(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||gx,s[a])}function sC(t,e,n){const i=this.cache,r=e.length,s=ou(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||yx,s[a])}function aC(t,e,n){const i=this.cache,r=e.length,s=ou(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||xx,s[a])}function oC(t,e,n){const i=this.cache,r=e.length,s=ou(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||vx,s[a])}function lC(t){switch(t){case 5126:return GA;case 35664:return WA;case 35665:return jA;case 35666:return XA;case 35674:return qA;case 35675:return YA;case 35676:return $A;case 5124:case 35670:return ZA;case 35667:case 35671:return KA;case 35668:case 35672:return JA;case 35669:case 35673:return QA;case 5125:return eC;case 36294:return tC;case 36295:return nC;case 36296:return iC;case 35678:case 36198:case 36298:case 36306:case 35682:return rC;case 35679:case 36299:case 36307:return sC;case 35680:case 36300:case 36308:case 36293:return aC;case 36289:case 36303:case 36311:case 36292:return oC}}class cC{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=VA(n.type)}}class uC{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=lC(n.type)}}class dC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const fd=/(\w+)(\])?(\[|\.)?/g;function G0(t,e){t.seq.push(e),t.map[e.id]=e}function fC(t,e,n){const i=t.name,r=i.length;for(fd.lastIndex=0;;){const s=fd.exec(i),a=fd.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){G0(n,c===void 0?new cC(o,t,e):new uC(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new dC(o),G0(n,h)),n=h}}}class sc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);fC(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function W0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const hC=37297;let pC=0;function mC(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const j0=new Ye;function gC(t){it._getMatrix(j0,it.workingColorSpace,t);const e=`mat3( ${j0.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case au:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function X0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+mC(t.getShaderSource(e),a)}else return r}function vC(t,e){const n=gC(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function yC(t,e){let n;switch(e){case yE:n="Linear";break;case xE:n="Reinhard";break;case _E:n="Cineon";break;case ru:n="ACESFilmic";break;case ME:n="AgX";break;case EE:n="Neutral";break;case SE:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const kl=new O;function xC(){it.getLuminanceCoefficients(kl);const t=kl.x.toFixed(4),e=kl.y.toFixed(4),n=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _C(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function SC(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function MC(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ka(t){return t!==""}function q0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Y0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const EC=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(t){return t.replace(EC,TC)}const wC=new Map;function TC(t,e){let n=Ze[e];if(n===void 0){const i=wC.get(e);if(i!==void 0)n=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ah(n)}const AC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(t){return t.replace(AC,CC)}function CC(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Z0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bC(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Hy?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===KM?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function RC(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case fa:case ha:e="ENVMAP_TYPE_CUBE";break;case su:e="ENVMAP_TYPE_CUBE_UV";break}return e}function PC(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ha:e="ENVMAP_MODE_REFRACTION";break}return e}function LC(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Vy:e="ENVMAP_BLENDING_MULTIPLY";break;case gE:e="ENVMAP_BLENDING_MIX";break;case vE:e="ENVMAP_BLENDING_ADD";break}return e}function NC(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function IC(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=bC(n),c=RC(n),d=PC(n),h=LC(n),f=NC(n),m=_C(n),y=SC(s),M=r.createProgram();let p,u,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ka).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ka).join(`
`),u.length>0&&(u+=`
`)):(p=[Z0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),u=[Z0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==br?"#define TONE_MAPPING":"",n.toneMapping!==br?Ze.tonemapping_pars_fragment:"",n.toneMapping!==br?yC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,vC("linearToOutputTexel",n.outputColorSpace),xC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ka).join(`
`)),a=ah(a),a=q0(a,n),a=Y0(a,n),o=ah(o),o=q0(o,n),o=Y0(o,n),a=$0(a),o=$0(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",n.glslVersion===l0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===l0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const v=g+p+a,x=g+u+o,R=W0(r,r.VERTEX_SHADER,v),w=W0(r,r.FRAGMENT_SHADER,x);r.attachShader(M,R),r.attachShader(M,w),n.index0AttributeName!==void 0?r.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function T(A){if(t.debug.checkShaderErrors){const H=r.getProgramInfoLog(M).trim(),z=r.getShaderInfoLog(R).trim(),Y=r.getShaderInfoLog(w).trim();let te=!0,Q=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(te=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,M,R,w);else{const F=X0(r,R,"vertex"),N=X0(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+F+`
`+N)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||Y==="")&&(Q=!1);Q&&(A.diagnostics={runnable:te,programLog:H,vertexShader:{log:z,prefix:p},fragmentShader:{log:Y,prefix:u}})}r.deleteShader(R),r.deleteShader(w),L=new sc(r,M),E=MC(r,M)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(M,hC)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pC++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=w,this}let DC=0;class UC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new kC(e),n.set(e,i)),i}}class kC{constructor(e){this.id=DC++,this.code=e,this.usedTimes=0}}function FC(t,e,n,i,r,s,a){const o=new ax,l=new UC,c=new Set,d=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,S,A,H,z){const Y=H.fog,te=z.geometry,Q=E.isMeshStandardMaterial?H.environment:null,F=(E.isMeshStandardMaterial?n:e).get(E.envMap||Q),N=F&&F.mapping===su?F.image.height:null,G=y[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const Z=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,fe=Z!==void 0?Z.length:0;let j=0;te.morphAttributes.position!==void 0&&(j=1),te.morphAttributes.normal!==void 0&&(j=2),te.morphAttributes.color!==void 0&&(j=3);let C,I,B,K;if(G){const tt=Si[G];C=tt.vertexShader,I=tt.fragmentShader}else C=E.vertexShader,I=E.fragmentShader,l.update(E),B=l.getVertexShaderID(E),K=l.getFragmentShaderID(E);const J=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),k=z.isInstancedMesh===!0,ie=z.isBatchedMesh===!0,se=!!E.map,W=!!E.matcap,ee=!!F,U=!!E.aoMap,ye=!!E.lightMap,oe=!!E.bumpMap,Ee=!!E.normalMap,ve=!!E.displacementMap,Oe=!!E.emissiveMap,Te=!!E.metalnessMap,D=!!E.roughnessMap,b=E.anisotropy>0,$=E.clearcoat>0,le=E.dispersion>0,ge=E.iridescence>0,ce=E.sheen>0,Ie=E.transmission>0,we=b&&!!E.anisotropyMap,Re=$&&!!E.clearcoatMap,Ke=$&&!!E.clearcoatNormalMap,xe=$&&!!E.clearcoatRoughnessMap,Pe=ge&&!!E.iridescenceMap,Be=ge&&!!E.iridescenceThicknessMap,He=ce&&!!E.sheenColorMap,Ne=ce&&!!E.sheenRoughnessMap,Je=!!E.specularMap,je=!!E.specularColorMap,ct=!!E.specularIntensityMap,V=Ie&&!!E.transmissionMap,Ae=Ie&&!!E.thicknessMap,ae=!!E.gradientMap,de=!!E.alphaMap,ue=E.alphaTest>0,me=!!E.alphaHash,De=!!E.extensions;let ut=br;E.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ut=t.toneMapping);const dt={shaderID:G,shaderType:E.type,shaderName:E.name,vertexShader:C,fragmentShader:I,defines:E.defines,customVertexShaderID:B,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:ie,batchingColor:ie&&z._colorsTexture!==null,instancing:k,instancingColor:k&&z.instanceColor!==null,instancingMorph:k&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?t.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:_a,alphaToCoverage:!!E.alphaToCoverage,map:se,matcap:W,envMap:ee,envMapMode:ee&&F.mapping,envMapCubeUVHeight:N,aoMap:U,lightMap:ye,bumpMap:oe,normalMap:Ee,displacementMap:f&&ve,emissiveMap:Oe,normalMapObjectSpace:Ee&&E.normalMapType===bE,normalMapTangentSpace:Ee&&E.normalMapType===ex,metalnessMap:Te,roughnessMap:D,anisotropy:b,anisotropyMap:we,clearcoat:$,clearcoatMap:Re,clearcoatNormalMap:Ke,clearcoatRoughnessMap:xe,dispersion:le,iridescence:ge,iridescenceMap:Pe,iridescenceThicknessMap:Be,sheen:ce,sheenColorMap:He,sheenRoughnessMap:Ne,specularMap:Je,specularColorMap:je,specularIntensityMap:ct,transmission:Ie,transmissionMap:V,thicknessMap:Ae,gradientMap:ae,opaque:E.transparent===!1&&E.blending===ea&&E.alphaToCoverage===!1,alphaMap:de,alphaTest:ue,alphaHash:me,combine:E.combine,mapUv:se&&M(E.map.channel),aoMapUv:U&&M(E.aoMap.channel),lightMapUv:ye&&M(E.lightMap.channel),bumpMapUv:oe&&M(E.bumpMap.channel),normalMapUv:Ee&&M(E.normalMap.channel),displacementMapUv:ve&&M(E.displacementMap.channel),emissiveMapUv:Oe&&M(E.emissiveMap.channel),metalnessMapUv:Te&&M(E.metalnessMap.channel),roughnessMapUv:D&&M(E.roughnessMap.channel),anisotropyMapUv:we&&M(E.anisotropyMap.channel),clearcoatMapUv:Re&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:He&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&M(E.sheenRoughnessMap.channel),specularMapUv:Je&&M(E.specularMap.channel),specularColorMapUv:je&&M(E.specularColorMap.channel),specularIntensityMapUv:ct&&M(E.specularIntensityMap.channel),transmissionMapUv:V&&M(E.transmissionMap.channel),thicknessMapUv:Ae&&M(E.thicknessMap.channel),alphaMapUv:de&&M(E.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Ee||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!te.attributes.uv&&(se||de),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:he,skinning:z.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:j,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:ut,decodeVideoTexture:se&&E.map.isVideoTexture===!0&&it.getTransfer(E.map.colorSpace)===pt,decodeVideoTextureEmissive:Oe&&E.emissiveMap.isVideoTexture===!0&&it.getTransfer(E.emissiveMap.colorSpace)===pt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Gn,flipSided:E.side===En,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:De&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&E.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function u(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const A in E.defines)S.push(A),S.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(g(S,E),v(S,E),S.push(t.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function g(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function v(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const S=y[E.type];let A;if(S){const H=Si[S];A=_2.clone(H.uniforms)}else A=E.uniforms;return A}function R(E,S){let A;for(let H=0,z=d.length;H<z;H++){const Y=d[H];if(Y.cacheKey===S){A=Y,++A.usedTimes;break}}return A===void 0&&(A=new IC(t,S,E,s),d.push(A)),A}function w(E){if(--E.usedTimes===0){const S=d.indexOf(E);d[S]=d[d.length-1],d.pop(),E.destroy()}}function T(E){l.remove(E)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:x,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:d,dispose:L}}function OC(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function zC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function K0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function J0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h,f,m,y,M,p){let u=t[e];return u===void 0?(u={id:h.id,object:h,geometry:f,material:m,groupOrder:y,renderOrder:h.renderOrder,z:M,group:p},t[e]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=m,u.groupOrder=y,u.renderOrder=h.renderOrder,u.z=M,u.group=p),e++,u}function o(h,f,m,y,M,p){const u=a(h,f,m,y,M,p);m.transmission>0?i.push(u):m.transparent===!0?r.push(u):n.push(u)}function l(h,f,m,y,M,p){const u=a(h,f,m,y,M,p);m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):n.unshift(u)}function c(h,f){n.length>1&&n.sort(h||zC),i.length>1&&i.sort(f||K0),r.length>1&&r.sort(f||K0)}function d(){for(let h=e,f=t.length;h<f;h++){const m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function BC(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new J0,t.set(i,[a])):r>=s.length?(a=new J0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function HC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new O,color:new Qe};break;case"SpotLight":n={position:new O,direction:new O,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function VC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let GC=0;function WC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function jC(t){const e=new HC,n=VC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const r=new O,s=new Et,a=new Et;function o(c){let d=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,y=0,M=0,p=0,u=0,g=0,v=0,x=0,R=0,w=0,T=0;c.sort(WC);for(let E=0,S=c.length;E<S;E++){const A=c[E],H=A.color,z=A.intensity,Y=A.distance,te=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=H.r*z,h+=H.g*z,f+=H.b*z;else if(A.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(A.sh.coefficients[Q],z);T++}else if(A.isDirectionalLight){const Q=e.get(A);if(Q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const F=A.shadow,N=n.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.directionalShadow[m]=N,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=A.shadow.matrix,g++}i.directional[m]=Q,m++}else if(A.isSpotLight){const Q=e.get(A);Q.position.setFromMatrixPosition(A.matrixWorld),Q.color.copy(H).multiplyScalar(z),Q.distance=Y,Q.coneCos=Math.cos(A.angle),Q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Q.decay=A.decay,i.spot[M]=Q;const F=A.shadow;if(A.map&&(i.spotLightMap[R]=A.map,R++,F.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[M]=F.matrix,A.castShadow){const N=n.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.spotShadow[M]=N,i.spotShadowMap[M]=te,x++}M++}else if(A.isRectAreaLight){const Q=e.get(A);Q.color.copy(H).multiplyScalar(z),Q.halfWidth.set(A.width*.5,0,0),Q.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=Q,p++}else if(A.isPointLight){const Q=e.get(A);if(Q.color.copy(A.color).multiplyScalar(A.intensity),Q.distance=A.distance,Q.decay=A.decay,A.castShadow){const F=A.shadow,N=n.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,i.pointShadow[y]=N,i.pointShadowMap[y]=te,i.pointShadowMatrix[y]=A.shadow.matrix,v++}i.point[y]=Q,y++}else if(A.isHemisphereLight){const Q=e.get(A);Q.skyColor.copy(A.color).multiplyScalar(z),Q.groundColor.copy(A.groundColor).multiplyScalar(z),i.hemi[u]=Q,u++}}p>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==m||L.pointLength!==y||L.spotLength!==M||L.rectAreaLength!==p||L.hemiLength!==u||L.numDirectionalShadows!==g||L.numPointShadows!==v||L.numSpotShadows!==x||L.numSpotMaps!==R||L.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=M,i.rectArea.length=p,i.point.length=y,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,L.directionalLength=m,L.pointLength=y,L.spotLength=M,L.rectAreaLength=p,L.hemiLength=u,L.numDirectionalShadows=g,L.numPointShadows=v,L.numSpotShadows=x,L.numSpotMaps=R,L.numLightProbes=T,i.version=GC++)}function l(c,d){let h=0,f=0,m=0,y=0,M=0;const p=d.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){const v=c[u];if(v.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),h++}else if(v.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const x=i.rectArea[y];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(v.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const x=i.hemi[M];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:i}}function Q0(t){const e=new jC(t),n=[],i=[];function r(d){c.camera=d,n.length=0,i.length=0}function s(d){n.push(d)}function a(d){i.push(d)}function o(){e.setup(n)}function l(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function XC(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Q0(t),e.set(r,[o])):s>=a.length?(o=new Q0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}class qC extends $o{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=AE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class YC extends $o{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $C=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function KC(t,e,n){let i=new Ep;const r=new Me,s=new Me,a=new mt,o=new qC({depthPacking:CE}),l=new YC,c={},d=n.maxTextureSize,h={[Nr]:En,[En]:Nr,[Gn]:Gn},f=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:$C,fragmentShader:ZC}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const y=new pn;y.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new at(y,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hy;let u=this.type;this.render=function(w,T,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const E=t.getRenderTarget(),S=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),H=t.state;H.setBlending(Cr),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=u!==ki&&this.type===ki,Y=u===ki&&this.type!==ki;for(let te=0,Q=w.length;te<Q;te++){const F=w[te],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const G=N.getFrameExtents();if(r.multiply(G),s.copy(N.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/G.x),r.x=s.x*G.x,N.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/G.y),r.y=s.y*G.y,N.mapSize.y=s.y)),N.map===null||z===!0||Y===!0){const fe=this.type!==ki?{minFilter:In,magFilter:In}:{};N.map!==null&&N.map.dispose(),N.map=new hs(r.x,r.y,fe),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}t.setRenderTarget(N.map),t.clear();const Z=N.getViewportCount();for(let fe=0;fe<Z;fe++){const j=N.getViewport(fe);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),H.viewport(a),N.updateMatrices(F,fe),i=N.getFrustum(),x(T,L,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===ki&&g(N,L),N.needsUpdate=!1}u=this.type,p.needsUpdate=!1,t.setRenderTarget(E,S,A)};function g(w,T){const L=e.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hs(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(T,null,L,f,M,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(T,null,L,m,M,null)}function v(w,T,L,E){let S=null;const A=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=L.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=S.uuid,z=T.uuid;let Y=c[H];Y===void 0&&(Y={},c[H]=Y);let te=Y[z];te===void 0&&(te=S.clone(),Y[z]=te,T.addEventListener("dispose",R)),S=te}if(S.visible=T.visible,S.wireframe=T.wireframe,E===ki?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=t.properties.get(S);H.light=L}return S}function x(w,T,L,E,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ki)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const z=e.update(w),Y=w.material;if(Array.isArray(Y)){const te=z.groups;for(let Q=0,F=te.length;Q<F;Q++){const N=te[Q],G=Y[N.materialIndex];if(G&&G.visible){const Z=v(w,G,E,S);w.onBeforeShadow(t,w,T,L,z,Z,N),t.renderBufferDirect(L,null,z,Z,w,N),w.onAfterShadow(t,w,T,L,z,Z,N)}}}else if(Y.visible){const te=v(w,Y,E,S);w.onBeforeShadow(t,w,T,L,z,te,null),t.renderBufferDirect(L,null,z,te,w,null),w.onAfterShadow(t,w,T,L,z,te,null)}}const H=w.children;for(let z=0,Y=H.length;z<Y;z++)x(H[z],T,L,E,S)}function R(w){w.target.removeEventListener("dispose",R);for(const L in c){const E=c[L],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const JC={[Ef]:wf,[Tf]:bf,[Af]:Rf,[da]:Cf,[wf]:Ef,[bf]:Tf,[Rf]:Af,[Cf]:da};function QC(t,e){function n(){let V=!1;const Ae=new mt;let ae=null;const de=new mt(0,0,0,0);return{setMask:function(ue){ae!==ue&&!V&&(t.colorMask(ue,ue,ue,ue),ae=ue)},setLocked:function(ue){V=ue},setClear:function(ue,me,De,ut,dt){dt===!0&&(ue*=ut,me*=ut,De*=ut),Ae.set(ue,me,De,ut),de.equals(Ae)===!1&&(t.clearColor(ue,me,De,ut),de.copy(Ae))},reset:function(){V=!1,ae=null,de.set(-1,0,0,0)}}}function i(){let V=!1,Ae=!1,ae=null,de=null,ue=null;return{setReversed:function(me){if(Ae!==me){const De=e.get("EXT_clip_control");Ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const ut=ue;ue=null,this.setClear(ut)}Ae=me},getReversed:function(){return Ae},setTest:function(me){me?J(t.DEPTH_TEST):he(t.DEPTH_TEST)},setMask:function(me){ae!==me&&!V&&(t.depthMask(me),ae=me)},setFunc:function(me){if(Ae&&(me=JC[me]),de!==me){switch(me){case Ef:t.depthFunc(t.NEVER);break;case wf:t.depthFunc(t.ALWAYS);break;case Tf:t.depthFunc(t.LESS);break;case da:t.depthFunc(t.LEQUAL);break;case Af:t.depthFunc(t.EQUAL);break;case Cf:t.depthFunc(t.GEQUAL);break;case bf:t.depthFunc(t.GREATER);break;case Rf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}de=me}},setLocked:function(me){V=me},setClear:function(me){ue!==me&&(Ae&&(me=1-me),t.clearDepth(me),ue=me)},reset:function(){V=!1,ae=null,de=null,ue=null,Ae=!1}}}function r(){let V=!1,Ae=null,ae=null,de=null,ue=null,me=null,De=null,ut=null,dt=null;return{setTest:function(tt){V||(tt?J(t.STENCIL_TEST):he(t.STENCIL_TEST))},setMask:function(tt){Ae!==tt&&!V&&(t.stencilMask(tt),Ae=tt)},setFunc:function(tt,Kt,At){(ae!==tt||de!==Kt||ue!==At)&&(t.stencilFunc(tt,Kt,At),ae=tt,de=Kt,ue=At)},setOp:function(tt,Kt,At){(me!==tt||De!==Kt||ut!==At)&&(t.stencilOp(tt,Kt,At),me=tt,De=Kt,ut=At)},setLocked:function(tt){V=tt},setClear:function(tt){dt!==tt&&(t.clearStencil(tt),dt=tt)},reset:function(){V=!1,Ae=null,ae=null,de=null,ue=null,me=null,De=null,ut=null,dt=null}}}const s=new n,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,m=[],y=null,M=!1,p=null,u=null,g=null,v=null,x=null,R=null,w=null,T=new Qe(0,0,0),L=0,E=!1,S=null,A=null,H=null,z=null,Y=null;const te=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,F=0;const N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),Q=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),Q=F>=2);let G=null,Z={};const fe=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),C=new mt().fromArray(fe),I=new mt().fromArray(j);function B(V,Ae,ae,de){const ue=new Uint8Array(4),me=t.createTexture();t.bindTexture(V,me),t.texParameteri(V,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(V,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let De=0;De<ae;De++)V===t.TEXTURE_3D||V===t.TEXTURE_2D_ARRAY?t.texImage3D(Ae,0,t.RGBA,1,1,de,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(Ae+De,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return me}const K={};K[t.TEXTURE_2D]=B(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=B(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=B(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=B(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(t.DEPTH_TEST),a.setFunc(da),oe(!1),Ee(r0),J(t.CULL_FACE),U(Cr);function J(V){d[V]!==!0&&(t.enable(V),d[V]=!0)}function he(V){d[V]!==!1&&(t.disable(V),d[V]=!1)}function k(V,Ae){return h[V]!==Ae?(t.bindFramebuffer(V,Ae),h[V]=Ae,V===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=Ae),V===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=Ae),!0):!1}function ie(V,Ae){let ae=m,de=!1;if(V){ae=f.get(Ae),ae===void 0&&(ae=[],f.set(Ae,ae));const ue=V.textures;if(ae.length!==ue.length||ae[0]!==t.COLOR_ATTACHMENT0){for(let me=0,De=ue.length;me<De;me++)ae[me]=t.COLOR_ATTACHMENT0+me;ae.length=ue.length,de=!0}}else ae[0]!==t.BACK&&(ae[0]=t.BACK,de=!0);de&&t.drawBuffers(ae)}function se(V){return y!==V?(t.useProgram(V),y=V,!0):!1}const W={[Kr]:t.FUNC_ADD,[QM]:t.FUNC_SUBTRACT,[eE]:t.FUNC_REVERSE_SUBTRACT};W[tE]=t.MIN,W[nE]=t.MAX;const ee={[iE]:t.ZERO,[rE]:t.ONE,[sE]:t.SRC_COLOR,[Sf]:t.SRC_ALPHA,[dE]:t.SRC_ALPHA_SATURATE,[cE]:t.DST_COLOR,[oE]:t.DST_ALPHA,[aE]:t.ONE_MINUS_SRC_COLOR,[Mf]:t.ONE_MINUS_SRC_ALPHA,[uE]:t.ONE_MINUS_DST_COLOR,[lE]:t.ONE_MINUS_DST_ALPHA,[fE]:t.CONSTANT_COLOR,[hE]:t.ONE_MINUS_CONSTANT_COLOR,[pE]:t.CONSTANT_ALPHA,[mE]:t.ONE_MINUS_CONSTANT_ALPHA};function U(V,Ae,ae,de,ue,me,De,ut,dt,tt){if(V===Cr){M===!0&&(he(t.BLEND),M=!1);return}if(M===!1&&(J(t.BLEND),M=!0),V!==JM){if(V!==p||tt!==E){if((u!==Kr||x!==Kr)&&(t.blendEquation(t.FUNC_ADD),u=Kr,x=Kr),tt)switch(V){case ea:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _f:t.blendFunc(t.ONE,t.ONE);break;case s0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case a0:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ea:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _f:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case s0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case a0:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}g=null,v=null,R=null,w=null,T.set(0,0,0),L=0,p=V,E=tt}return}ue=ue||Ae,me=me||ae,De=De||de,(Ae!==u||ue!==x)&&(t.blendEquationSeparate(W[Ae],W[ue]),u=Ae,x=ue),(ae!==g||de!==v||me!==R||De!==w)&&(t.blendFuncSeparate(ee[ae],ee[de],ee[me],ee[De]),g=ae,v=de,R=me,w=De),(ut.equals(T)===!1||dt!==L)&&(t.blendColor(ut.r,ut.g,ut.b,dt),T.copy(ut),L=dt),p=V,E=!1}function ye(V,Ae){V.side===Gn?he(t.CULL_FACE):J(t.CULL_FACE);let ae=V.side===En;Ae&&(ae=!ae),oe(ae),V.blending===ea&&V.transparent===!1?U(Cr):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);const de=V.stencilWrite;o.setTest(de),de&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Oe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?J(t.SAMPLE_ALPHA_TO_COVERAGE):he(t.SAMPLE_ALPHA_TO_COVERAGE)}function oe(V){S!==V&&(V?t.frontFace(t.CW):t.frontFace(t.CCW),S=V)}function Ee(V){V!==$M?(J(t.CULL_FACE),V!==A&&(V===r0?t.cullFace(t.BACK):V===ZM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):he(t.CULL_FACE),A=V}function ve(V){V!==H&&(Q&&t.lineWidth(V),H=V)}function Oe(V,Ae,ae){V?(J(t.POLYGON_OFFSET_FILL),(z!==Ae||Y!==ae)&&(t.polygonOffset(Ae,ae),z=Ae,Y=ae)):he(t.POLYGON_OFFSET_FILL)}function Te(V){V?J(t.SCISSOR_TEST):he(t.SCISSOR_TEST)}function D(V){V===void 0&&(V=t.TEXTURE0+te-1),G!==V&&(t.activeTexture(V),G=V)}function b(V,Ae,ae){ae===void 0&&(G===null?ae=t.TEXTURE0+te-1:ae=G);let de=Z[ae];de===void 0&&(de={type:void 0,texture:void 0},Z[ae]=de),(de.type!==V||de.texture!==Ae)&&(G!==ae&&(t.activeTexture(ae),G=ae),t.bindTexture(V,Ae||K[V]),de.type=V,de.texture=Ae)}function $(){const V=Z[G];V!==void 0&&V.type!==void 0&&(t.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function le(){try{t.compressedTexImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{t.compressedTexImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{t.texSubImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{t.texSubImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ke(){try{t.texStorage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{t.texStorage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{t.texImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{t.texImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(V){C.equals(V)===!1&&(t.scissor(V.x,V.y,V.z,V.w),C.copy(V))}function Ne(V){I.equals(V)===!1&&(t.viewport(V.x,V.y,V.z,V.w),I.copy(V))}function Je(V,Ae){let ae=c.get(Ae);ae===void 0&&(ae=new WeakMap,c.set(Ae,ae));let de=ae.get(V);de===void 0&&(de=t.getUniformBlockIndex(Ae,V.name),ae.set(V,de))}function je(V,Ae){const de=c.get(Ae).get(V);l.get(Ae)!==de&&(t.uniformBlockBinding(Ae,de,V.__bindingPointIndex),l.set(Ae,de))}function ct(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},G=null,Z={},h={},f=new WeakMap,m=[],y=null,M=!1,p=null,u=null,g=null,v=null,x=null,R=null,w=null,T=new Qe(0,0,0),L=0,E=!1,S=null,A=null,H=null,z=null,Y=null,C.set(0,0,t.canvas.width,t.canvas.height),I.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:he,bindFramebuffer:k,drawBuffers:ie,useProgram:se,setBlending:U,setMaterial:ye,setFlipSided:oe,setCullFace:Ee,setLineWidth:ve,setPolygonOffset:Oe,setScissorTest:Te,activeTexture:D,bindTexture:b,unbindTexture:$,compressedTexImage2D:le,compressedTexImage3D:ge,texImage2D:Pe,texImage3D:Be,updateUBOMapping:Je,uniformBlockBinding:je,texStorage2D:Ke,texStorage3D:xe,texSubImage2D:ce,texSubImage3D:Ie,compressedTexSubImage2D:we,compressedTexSubImage3D:Re,scissor:He,viewport:Ne,reset:ct}}function eg(t,e,n,i){const r=eb(i);switch(n){case qy:return t*e;case $y:return t*e;case Zy:return t*e*2;case Ky:return t*e/r.components*r.byteLength;case yp:return t*e/r.components*r.byteLength;case Jy:return t*e*2/r.components*r.byteLength;case xp:return t*e*2/r.components*r.byteLength;case Yy:return t*e*3/r.components*r.byteLength;case Ln:return t*e*4/r.components*r.byteLength;case _p:return t*e*4/r.components*r.byteLength;case ec:case tc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Df:case kf:return Math.max(t,16)*Math.max(e,8)/4;case If:case Uf:return Math.max(t,8)*Math.max(e,8)/2;case Ff:case Of:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case zf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Vf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Gf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case jf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Xf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case qf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Yf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case $f:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Zf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Kf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Jf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Qf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case rc:case eh:case th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Qy:case nh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ih:case rh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function eb(t){switch(t){case Zi:case Wy:return{byteLength:1,components:1};case ko:case jy:case qo:return{byteLength:2,components:1};case gp:case vp:return{byteLength:2,components:4};case fs:case mp:case Hi:return{byteLength:4,components:1};case Xy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function tb(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,b){return m?new OffscreenCanvas(D,b):Dc("canvas")}function M(D,b,$){let le=1;const ge=Te(D);if((ge.width>$||ge.height>$)&&(le=$/Math.max(ge.width,ge.height)),le<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ce=Math.floor(le*ge.width),Ie=Math.floor(le*ge.height);h===void 0&&(h=y(ce,Ie));const we=b?y(ce,Ie):h;return we.width=ce,we.height=Ie,we.getContext("2d").drawImage(D,0,0,ce,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ce+"x"+Ie+")."),we}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function p(D){return D.generateMipmaps}function u(D){t.generateMipmap(D)}function g(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(D,b,$,le,ge=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ce=b;if(b===t.RED&&($===t.FLOAT&&(ce=t.R32F),$===t.HALF_FLOAT&&(ce=t.R16F),$===t.UNSIGNED_BYTE&&(ce=t.R8)),b===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(ce=t.R8UI),$===t.UNSIGNED_SHORT&&(ce=t.R16UI),$===t.UNSIGNED_INT&&(ce=t.R32UI),$===t.BYTE&&(ce=t.R8I),$===t.SHORT&&(ce=t.R16I),$===t.INT&&(ce=t.R32I)),b===t.RG&&($===t.FLOAT&&(ce=t.RG32F),$===t.HALF_FLOAT&&(ce=t.RG16F),$===t.UNSIGNED_BYTE&&(ce=t.RG8)),b===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(ce=t.RG8UI),$===t.UNSIGNED_SHORT&&(ce=t.RG16UI),$===t.UNSIGNED_INT&&(ce=t.RG32UI),$===t.BYTE&&(ce=t.RG8I),$===t.SHORT&&(ce=t.RG16I),$===t.INT&&(ce=t.RG32I)),b===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(ce=t.RGB8UI),$===t.UNSIGNED_SHORT&&(ce=t.RGB16UI),$===t.UNSIGNED_INT&&(ce=t.RGB32UI),$===t.BYTE&&(ce=t.RGB8I),$===t.SHORT&&(ce=t.RGB16I),$===t.INT&&(ce=t.RGB32I)),b===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(ce=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(ce=t.RGBA16UI),$===t.UNSIGNED_INT&&(ce=t.RGBA32UI),$===t.BYTE&&(ce=t.RGBA8I),$===t.SHORT&&(ce=t.RGBA16I),$===t.INT&&(ce=t.RGBA32I)),b===t.RGB&&$===t.UNSIGNED_INT_5_9_9_9_REV&&(ce=t.RGB9_E5),b===t.RGBA){const Ie=ge?au:it.getTransfer(le);$===t.FLOAT&&(ce=t.RGBA32F),$===t.HALF_FLOAT&&(ce=t.RGBA16F),$===t.UNSIGNED_BYTE&&(ce=Ie===pt?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT_4_4_4_4&&(ce=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(ce=t.RGB5_A1)}return(ce===t.R16F||ce===t.R32F||ce===t.RG16F||ce===t.RG32F||ce===t.RGBA16F||ce===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(D,b){let $;return D?b===null||b===fs||b===pa?$=t.DEPTH24_STENCIL8:b===Hi?$=t.DEPTH32F_STENCIL8:b===ko&&($=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fs||b===pa?$=t.DEPTH_COMPONENT24:b===Hi?$=t.DEPTH_COMPONENT32F:b===ko&&($=t.DEPTH_COMPONENT16),$}function R(D,b){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==In&&D.minFilter!==jn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function w(D){const b=D.target;b.removeEventListener("dispose",w),L(b),b.isVideoTexture&&d.delete(b)}function T(D){const b=D.target;b.removeEventListener("dispose",T),S(b)}function L(D){const b=i.get(D);if(b.__webglInit===void 0)return;const $=D.source,le=f.get($);if(le){const ge=le[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&E(D),Object.keys(le).length===0&&f.delete($)}i.remove(D)}function E(D){const b=i.get(D);t.deleteTexture(b.__webglTexture);const $=D.source,le=f.get($);delete le[b.__cacheKey],a.memory.textures--}function S(D){const b=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let ge=0;ge<b.__webglFramebuffer[le].length;ge++)t.deleteFramebuffer(b.__webglFramebuffer[le][ge]);else t.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)t.deleteFramebuffer(b.__webglFramebuffer[le]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const $=D.textures;for(let le=0,ge=$.length;le<ge;le++){const ce=i.get($[le]);ce.__webglTexture&&(t.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove($[le])}i.remove(D)}let A=0;function H(){A=0}function z(){const D=A;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),A+=1,D}function Y(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function te(D,b){const $=i.get(D);if(D.isVideoTexture&&ve(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){const le=D.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I($,D,b);return}}n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+b)}function Q(D,b){const $=i.get(D);if(D.version>0&&$.__version!==D.version){I($,D,b);return}n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+b)}function F(D,b){const $=i.get(D);if(D.version>0&&$.__version!==D.version){I($,D,b);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+b)}function N(D,b){const $=i.get(D);if(D.version>0&&$.__version!==D.version){B($,D,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+b)}const G={[Uo]:t.REPEAT,[ns]:t.CLAMP_TO_EDGE,[Nf]:t.MIRRORED_REPEAT},Z={[In]:t.NEAREST,[wE]:t.NEAREST_MIPMAP_NEAREST,[gl]:t.NEAREST_MIPMAP_LINEAR,[jn]:t.LINEAR,[Bu]:t.LINEAR_MIPMAP_NEAREST,[vr]:t.LINEAR_MIPMAP_LINEAR},fe={[RE]:t.NEVER,[UE]:t.ALWAYS,[PE]:t.LESS,[tx]:t.LEQUAL,[LE]:t.EQUAL,[DE]:t.GEQUAL,[NE]:t.GREATER,[IE]:t.NOTEQUAL};function j(D,b){if(b.type===Hi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===jn||b.magFilter===Bu||b.magFilter===gl||b.magFilter===vr||b.minFilter===jn||b.minFilter===Bu||b.minFilter===gl||b.minFilter===vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,G[b.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,G[b.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,G[b.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,Z[b.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In||b.minFilter!==gl&&b.minFilter!==vr||b.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function C(D,b){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",w));const le=b.source;let ge=f.get(le);ge===void 0&&(ge={},f.set(le,ge));const ce=Y(b);if(ce!==D.__cacheKey){ge[ce]===void 0&&(ge[ce]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ge[ce].usedTimes++;const Ie=ge[D.__cacheKey];Ie!==void 0&&(ge[D.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(b)),D.__cacheKey=ce,D.__webglTexture=ge[ce].texture}return $}function I(D,b,$){let le=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=t.TEXTURE_3D);const ge=C(D,b),ce=b.source;n.bindTexture(le,D.__webglTexture,t.TEXTURE0+$);const Ie=i.get(ce);if(ce.version!==Ie.__version||ge===!0){n.activeTexture(t.TEXTURE0+$);const we=it.getPrimaries(it.workingColorSpace),Re=b.colorSpace===pr?null:it.getPrimaries(b.colorSpace),Ke=b.colorSpace===pr||we===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let xe=M(b.image,!1,r.maxTextureSize);xe=Oe(b,xe);const Pe=s.convert(b.format,b.colorSpace),Be=s.convert(b.type);let He=v(b.internalFormat,Pe,Be,b.colorSpace,b.isVideoTexture);j(le,b);let Ne;const Je=b.mipmaps,je=b.isVideoTexture!==!0,ct=Ie.__version===void 0||ge===!0,V=ce.dataReady,Ae=R(b,xe);if(b.isDepthTexture)He=x(b.format===ma,b.type),ct&&(je?n.texStorage2D(t.TEXTURE_2D,1,He,xe.width,xe.height):n.texImage2D(t.TEXTURE_2D,0,He,xe.width,xe.height,0,Pe,Be,null));else if(b.isDataTexture)if(Je.length>0){je&&ct&&n.texStorage2D(t.TEXTURE_2D,Ae,He,Je[0].width,Je[0].height);for(let ae=0,de=Je.length;ae<de;ae++)Ne=Je[ae],je?V&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,Ne.width,Ne.height,Pe,Be,Ne.data):n.texImage2D(t.TEXTURE_2D,ae,He,Ne.width,Ne.height,0,Pe,Be,Ne.data);b.generateMipmaps=!1}else je?(ct&&n.texStorage2D(t.TEXTURE_2D,Ae,He,xe.width,xe.height),V&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe.width,xe.height,Pe,Be,xe.data)):n.texImage2D(t.TEXTURE_2D,0,He,xe.width,xe.height,0,Pe,Be,xe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){je&&ct&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ae,He,Je[0].width,Je[0].height,xe.depth);for(let ae=0,de=Je.length;ae<de;ae++)if(Ne=Je[ae],b.format!==Ln)if(Pe!==null)if(je){if(V)if(b.layerUpdates.size>0){const ue=eg(Ne.width,Ne.height,b.format,b.type);for(const me of b.layerUpdates){const De=Ne.data.subarray(me*ue/Ne.data.BYTES_PER_ELEMENT,(me+1)*ue/Ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,me,Ne.width,Ne.height,1,Pe,De)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,Ne.width,Ne.height,xe.depth,Pe,Ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,He,Ne.width,Ne.height,xe.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?V&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,Ne.width,Ne.height,xe.depth,Pe,Be,Ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,He,Ne.width,Ne.height,xe.depth,0,Pe,Be,Ne.data)}else{je&&ct&&n.texStorage2D(t.TEXTURE_2D,Ae,He,Je[0].width,Je[0].height);for(let ae=0,de=Je.length;ae<de;ae++)Ne=Je[ae],b.format!==Ln?Pe!==null?je?V&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,Ne.width,Ne.height,Pe,Ne.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,He,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?V&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,Ne.width,Ne.height,Pe,Be,Ne.data):n.texImage2D(t.TEXTURE_2D,ae,He,Ne.width,Ne.height,0,Pe,Be,Ne.data)}else if(b.isDataArrayTexture)if(je){if(ct&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ae,He,xe.width,xe.height,xe.depth),V)if(b.layerUpdates.size>0){const ae=eg(xe.width,xe.height,b.format,b.type);for(const de of b.layerUpdates){const ue=xe.data.subarray(de*ae/xe.data.BYTES_PER_ELEMENT,(de+1)*ae/xe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,de,xe.width,xe.height,1,Pe,Be,ue)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Pe,Be,xe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,He,xe.width,xe.height,xe.depth,0,Pe,Be,xe.data);else if(b.isData3DTexture)je?(ct&&n.texStorage3D(t.TEXTURE_3D,Ae,He,xe.width,xe.height,xe.depth),V&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Pe,Be,xe.data)):n.texImage3D(t.TEXTURE_3D,0,He,xe.width,xe.height,xe.depth,0,Pe,Be,xe.data);else if(b.isFramebufferTexture){if(ct)if(je)n.texStorage2D(t.TEXTURE_2D,Ae,He,xe.width,xe.height);else{let ae=xe.width,de=xe.height;for(let ue=0;ue<Ae;ue++)n.texImage2D(t.TEXTURE_2D,ue,He,ae,de,0,Pe,Be,null),ae>>=1,de>>=1}}else if(Je.length>0){if(je&&ct){const ae=Te(Je[0]);n.texStorage2D(t.TEXTURE_2D,Ae,He,ae.width,ae.height)}for(let ae=0,de=Je.length;ae<de;ae++)Ne=Je[ae],je?V&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,Pe,Be,Ne):n.texImage2D(t.TEXTURE_2D,ae,He,Pe,Be,Ne);b.generateMipmaps=!1}else if(je){if(ct){const ae=Te(xe);n.texStorage2D(t.TEXTURE_2D,Ae,He,ae.width,ae.height)}V&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Pe,Be,xe)}else n.texImage2D(t.TEXTURE_2D,0,He,Pe,Be,xe);p(b)&&u(le),Ie.__version=ce.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function B(D,b,$){if(b.image.length!==6)return;const le=C(D,b),ge=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+$);const ce=i.get(ge);if(ge.version!==ce.__version||le===!0){n.activeTexture(t.TEXTURE0+$);const Ie=it.getPrimaries(it.workingColorSpace),we=b.colorSpace===pr?null:it.getPrimaries(b.colorSpace),Re=b.colorSpace===pr||Ie===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,xe=b.image[0]&&b.image[0].isDataTexture,Pe=[];for(let de=0;de<6;de++)!Ke&&!xe?Pe[de]=M(b.image[de],!0,r.maxCubemapSize):Pe[de]=xe?b.image[de].image:b.image[de],Pe[de]=Oe(b,Pe[de]);const Be=Pe[0],He=s.convert(b.format,b.colorSpace),Ne=s.convert(b.type),Je=v(b.internalFormat,He,Ne,b.colorSpace),je=b.isVideoTexture!==!0,ct=ce.__version===void 0||le===!0,V=ge.dataReady;let Ae=R(b,Be);j(t.TEXTURE_CUBE_MAP,b);let ae;if(Ke){je&&ct&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Je,Be.width,Be.height);for(let de=0;de<6;de++){ae=Pe[de].mipmaps;for(let ue=0;ue<ae.length;ue++){const me=ae[ue];b.format!==Ln?He!==null?je?V&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue,0,0,me.width,me.height,He,me.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue,Je,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue,0,0,me.width,me.height,He,Ne,me.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue,Je,me.width,me.height,0,He,Ne,me.data)}}}else{if(ae=b.mipmaps,je&&ct){ae.length>0&&Ae++;const de=Te(Pe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Je,de.width,de.height)}for(let de=0;de<6;de++)if(xe){je?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Pe[de].width,Pe[de].height,He,Ne,Pe[de].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,Pe[de].width,Pe[de].height,0,He,Ne,Pe[de].data);for(let ue=0;ue<ae.length;ue++){const De=ae[ue].image[de].image;je?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue+1,0,0,De.width,De.height,He,Ne,De.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue+1,Je,De.width,De.height,0,He,Ne,De.data)}}else{je?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,He,Ne,Pe[de]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,He,Ne,Pe[de]);for(let ue=0;ue<ae.length;ue++){const me=ae[ue];je?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue+1,0,0,He,Ne,me.image[de]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue+1,Je,He,Ne,me.image[de])}}}p(b)&&u(t.TEXTURE_CUBE_MAP),ce.__version=ge.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function K(D,b,$,le,ge,ce){const Ie=s.convert($.format,$.colorSpace),we=s.convert($.type),Re=v($.internalFormat,Ie,we,$.colorSpace),Ke=i.get(b),xe=i.get($);if(xe.__renderTarget=b,!Ke.__hasExternalTextures){const Pe=Math.max(1,b.width>>ce),Be=Math.max(1,b.height>>ce);ge===t.TEXTURE_3D||ge===t.TEXTURE_2D_ARRAY?n.texImage3D(ge,ce,Re,Pe,Be,b.depth,0,Ie,we,null):n.texImage2D(ge,ce,Re,Pe,Be,0,Ie,we,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Ee(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,ge,xe.__webglTexture,0,oe(b)):(ge===t.TEXTURE_2D||ge>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,ge,xe.__webglTexture,ce),n.bindFramebuffer(t.FRAMEBUFFER,null)}function J(D,b,$){if(t.bindRenderbuffer(t.RENDERBUFFER,D),b.depthBuffer){const le=b.depthTexture,ge=le&&le.isDepthTexture?le.type:null,ce=x(b.stencilBuffer,ge),Ie=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=oe(b);Ee(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,we,ce,b.width,b.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,we,ce,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ce,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ie,t.RENDERBUFFER,D)}else{const le=b.textures;for(let ge=0;ge<le.length;ge++){const ce=le[ge],Ie=s.convert(ce.format,ce.colorSpace),we=s.convert(ce.type),Re=v(ce.internalFormat,Ie,we,ce.colorSpace),Ke=oe(b);$&&Ee(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ke,Re,b.width,b.height):Ee(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ke,Re,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Re,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function he(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=i.get(b.depthTexture);le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);const ge=le.__webglTexture,ce=oe(b);if(b.depthTexture.format===ta)Ee(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ge,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ge,0);else if(b.depthTexture.format===ma)Ee(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ge,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function k(D){const b=i.get(D),$=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const le=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){const ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ge)};le.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=le}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");he(b.__webglFramebuffer,D)}else if($){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=t.createRenderbuffer(),J(b.__webglDepthbuffer[le],D,!1);else{const ge=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,ce)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),J(b.__webglDepthbuffer,D,!1);else{const le=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,ge)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ie(D,b,$){const le=i.get(D);b!==void 0&&K(le.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&k(D)}function se(D){const b=D.texture,$=i.get(D),le=i.get(b);D.addEventListener("dispose",T);const ge=D.textures,ce=D.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=b.version,a.memory.textures++),ce){$.__webglFramebuffer=[];for(let we=0;we<6;we++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[we]=[];for(let Re=0;Re<b.mipmaps.length;Re++)$.__webglFramebuffer[we][Re]=t.createFramebuffer()}else $.__webglFramebuffer[we]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let we=0;we<b.mipmaps.length;we++)$.__webglFramebuffer[we]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(Ie)for(let we=0,Re=ge.length;we<Re;we++){const Ke=i.get(ge[we]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=t.createTexture(),a.memory.textures++)}if(D.samples>0&&Ee(D)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let we=0;we<ge.length;we++){const Re=ge[we];$.__webglColorRenderbuffer[we]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[we]);const Ke=s.convert(Re.format,Re.colorSpace),xe=s.convert(Re.type),Pe=v(Re.internalFormat,Ke,xe,Re.colorSpace,D.isXRRenderTarget===!0),Be=oe(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,Pe,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,$.__webglColorRenderbuffer[we])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),J($.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),j(t.TEXTURE_CUBE_MAP,b);for(let we=0;we<6;we++)if(b.mipmaps&&b.mipmaps.length>0)for(let Re=0;Re<b.mipmaps.length;Re++)K($.__webglFramebuffer[we][Re],D,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re);else K($.__webglFramebuffer[we],D,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(b)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ie){for(let we=0,Re=ge.length;we<Re;we++){const Ke=ge[we],xe=i.get(Ke);n.bindTexture(t.TEXTURE_2D,xe.__webglTexture),j(t.TEXTURE_2D,Ke),K($.__webglFramebuffer,D,Ke,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,0),p(Ke)&&u(t.TEXTURE_2D)}n.unbindTexture()}else{let we=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(we=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(we,le.__webglTexture),j(we,b),b.mipmaps&&b.mipmaps.length>0)for(let Re=0;Re<b.mipmaps.length;Re++)K($.__webglFramebuffer[Re],D,b,t.COLOR_ATTACHMENT0,we,Re);else K($.__webglFramebuffer,D,b,t.COLOR_ATTACHMENT0,we,0);p(b)&&u(we),n.unbindTexture()}D.depthBuffer&&k(D)}function W(D){const b=D.textures;for(let $=0,le=b.length;$<le;$++){const ge=b[$];if(p(ge)){const ce=g(D),Ie=i.get(ge).__webglTexture;n.bindTexture(ce,Ie),u(ce),n.unbindTexture()}}}const ee=[],U=[];function ye(D){if(D.samples>0){if(Ee(D)===!1){const b=D.textures,$=D.width,le=D.height;let ge=t.COLOR_BUFFER_BIT;const ce=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ie=i.get(D),we=b.length>1;if(we)for(let Re=0;Re<b.length;Re++)n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=t.STENCIL_BUFFER_BIT)),we){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);const Ke=i.get(b[Re]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ke,0)}t.blitFramebuffer(0,0,$,le,0,0,$,le,ge,t.NEAREST),l===!0&&(ee.length=0,U.length=0,ee.push(t.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ee.push(ce),U.push(ce),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,U)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ee))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),we)for(let Re=0;Re<b.length;Re++){n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);const Ke=i.get(b[Re]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.TEXTURE_2D,Ke,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const b=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function oe(D){return Math.min(r.maxSamples,D.samples)}function Ee(D){const b=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ve(D){const b=a.render.frame;d.get(D)!==b&&(d.set(D,b),D.update())}function Oe(D,b){const $=D.colorSpace,le=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==_a&&$!==pr&&(it.getTransfer($)===pt?(le!==Ln||ge!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),b}function Te(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=te,this.setTexture2DArray=Q,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=ie,this.setupRenderTarget=se,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ee}function nb(t,e){function n(i,r=pr){let s;const a=it.getTransfer(r);if(i===Zi)return t.UNSIGNED_BYTE;if(i===gp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===vp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Xy)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Wy)return t.BYTE;if(i===jy)return t.SHORT;if(i===ko)return t.UNSIGNED_SHORT;if(i===mp)return t.INT;if(i===fs)return t.UNSIGNED_INT;if(i===Hi)return t.FLOAT;if(i===qo)return t.HALF_FLOAT;if(i===qy)return t.ALPHA;if(i===Yy)return t.RGB;if(i===Ln)return t.RGBA;if(i===$y)return t.LUMINANCE;if(i===Zy)return t.LUMINANCE_ALPHA;if(i===ta)return t.DEPTH_COMPONENT;if(i===ma)return t.DEPTH_STENCIL;if(i===Ky)return t.RED;if(i===yp)return t.RED_INTEGER;if(i===Jy)return t.RG;if(i===xp)return t.RG_INTEGER;if(i===_p)return t.RGBA_INTEGER;if(i===ec||i===tc||i===nc||i===ic)if(a===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ec)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ec)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===If||i===Df||i===Uf||i===kf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===If)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Df)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ff||i===Of||i===zf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ff||i===Of)return a===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bf||i===Hf||i===Vf||i===Gf||i===Wf||i===jf||i===Xf||i===qf||i===Yf||i===$f||i===Zf||i===Kf||i===Jf||i===Qf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$f)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qf)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rc||i===eh||i===th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rc)return a===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qy||i===nh||i===ih||i===rh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ih)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class ib extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xn extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rb={type:"move"};class hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const p=n.getJointPose(M,i),u=this._getHandJoint(c,M);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),m=.02,y=.005;c.inputState.pinching&&f>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new rn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ki({vertexShader:sb,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new at(new Ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lb extends Sa{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,f=null,m=null,y=null;const M=new ob,p=n.getContextAttributes();let u=null,g=null;const v=[],x=[],R=new Me;let w=null;const T=new cn;T.viewport=new mt;const L=new cn;L.viewport=new mt;const E=[T,L],S=new ib;let A=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let B=v[I];return B===void 0&&(B=new hd,v[I]=B),B.getTargetRaySpace()},this.getControllerGrip=function(I){let B=v[I];return B===void 0&&(B=new hd,v[I]=B),B.getGripSpace()},this.getHand=function(I){let B=v[I];return B===void 0&&(B=new hd,v[I]=B),B.getHandSpace()};function z(I){const B=x.indexOf(I.inputSource);if(B===-1)return;const K=v[B];K!==void 0&&(K.update(I.inputSource,I.frame,c||a),K.dispatchEvent({type:I.type,data:I.inputSource}))}function Y(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",te);for(let I=0;I<v.length;I++){const B=x[I];B!==null&&(x[I]=null,v[I].disconnect(B))}A=null,H=null,M.reset(),e.setRenderTarget(u),m=null,f=null,h=null,r=null,g=null,C.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",te),p.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){const B={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,B),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new hs(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let B=null,K=null,J=null;p.depth&&(J=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,B=p.stencil?ma:ta,K=p.stencil?pa:fs);const he={colorFormat:n.RGBA8,depthFormat:J,scaleFactor:s};h=new XRWebGLBinding(r,n),f=h.createProjectionLayer(he),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new hs(f.textureWidth,f.textureHeight,{format:Ln,type:Zi,depthTexture:new mx(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),C.setContext(r),C.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function te(I){for(let B=0;B<I.removed.length;B++){const K=I.removed[B],J=x.indexOf(K);J>=0&&(x[J]=null,v[J].disconnect(K))}for(let B=0;B<I.added.length;B++){const K=I.added[B];let J=x.indexOf(K);if(J===-1){for(let k=0;k<v.length;k++)if(k>=x.length){x.push(K),J=k;break}else if(x[k]===null){x[k]=K,J=k;break}if(J===-1)break}const he=v[J];he&&he.connect(K)}}const Q=new O,F=new O;function N(I,B,K){Q.setFromMatrixPosition(B.matrixWorld),F.setFromMatrixPosition(K.matrixWorld);const J=Q.distanceTo(F),he=B.projectionMatrix.elements,k=K.projectionMatrix.elements,ie=he[14]/(he[10]-1),se=he[14]/(he[10]+1),W=(he[9]+1)/he[5],ee=(he[9]-1)/he[5],U=(he[8]-1)/he[0],ye=(k[8]+1)/k[0],oe=ie*U,Ee=ie*ye,ve=J/(-U+ye),Oe=ve*-U;if(B.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Oe),I.translateZ(ve),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),he[10]===-1)I.projectionMatrix.copy(B.projectionMatrix),I.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const Te=ie+ve,D=se+ve,b=oe-Oe,$=Ee+(J-Oe),le=W*se/D*Te,ge=ee*se/D*Te;I.projectionMatrix.makePerspective(b,$,le,ge,Te,D),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function G(I,B){B===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(B.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let B=I.near,K=I.far;M.texture!==null&&(M.depthNear>0&&(B=M.depthNear),M.depthFar>0&&(K=M.depthFar)),S.near=L.near=T.near=B,S.far=L.far=T.far=K,(A!==S.near||H!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,H=S.far),T.layers.mask=I.layers.mask|2,L.layers.mask=I.layers.mask|4,S.layers.mask=T.layers.mask|L.layers.mask;const J=I.parent,he=S.cameras;G(S,J);for(let k=0;k<he.length;k++)G(he[k],J);he.length===2?N(S,T,L):S.projectionMatrix.copy(T.projectionMatrix),Z(I,S,J)};function Z(I,B,K){K===null?I.matrix.copy(B.matrixWorld):(I.matrix.copy(K.matrixWorld),I.matrix.invert(),I.matrix.multiply(B.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(B.projectionMatrix),I.projectionMatrixInverse.copy(B.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Fo*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(I){l=I,f!==null&&(f.fixedFoveation=I),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=I)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(S)};let fe=null;function j(I,B){if(d=B.getViewerPose(c||a),y=B,d!==null){const K=d.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let J=!1;K.length!==S.cameras.length&&(S.cameras.length=0,J=!0);for(let k=0;k<K.length;k++){const ie=K[k];let se=null;if(m!==null)se=m.getViewport(ie);else{const ee=h.getViewSubImage(f,ie);se=ee.viewport,k===0&&(e.setRenderTargetTextures(g,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(g))}let W=E[k];W===void 0&&(W=new cn,W.layers.enable(k),W.viewport=new mt,E[k]=W),W.matrix.fromArray(ie.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ie.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(se.x,se.y,se.width,se.height),k===0&&(S.matrix.copy(W.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),J===!0&&S.cameras.push(W)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")){const k=h.getDepthInformation(K[0]);k&&k.isValid&&k.texture&&M.init(e,k,r.renderState)}}for(let K=0;K<v.length;K++){const J=x[K],he=v[K];J!==null&&he!==void 0&&he.update(J,B,c||a)}fe&&fe(I,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),y=null}const C=new hx;C.setAnimationLoop(j),this.setAnimationLoop=function(I){fe=I},this.dispose=function(){}}}const jr=new di,cb=new Et;function ub(t,e){function n(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,ux(t)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,g,v,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),h(p,u)):u.isMeshPhongMaterial?(s(p,u),d(p,u)):u.isMeshStandardMaterial?(s(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,x)):u.isMeshMatcapMaterial?(s(p,u),y(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),M(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,g,v):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,n(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,n(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===En&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,n(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===En&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,n(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,n(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const g=e.get(u),v=g.envMap,x=g.envMapRotation;v&&(p.envMap.value=v,jr.copy(x),jr.x*=-1,jr.y*=-1,jr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),p.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(jr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,n(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,g,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*g,p.scale.value=v*.5,u.map&&(p.map.value=u.map,n(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,n(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function d(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function h(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,g){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===En&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,u){u.matcap&&(p.matcap.value=u.matcap)}function M(p,u){const g=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function db(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,v){const x=v.program;i.uniformBlockBinding(g,x)}function c(g,v){let x=r[g.id];x===void 0&&(y(g),x=d(g),r[g.id]=x,g.addEventListener("dispose",p));const R=v.program;i.updateUBOMapping(g,R);const w=e.render.frame;s[g.id]!==w&&(f(g),s[g.id]=w)}function d(g){const v=h();g.__bindingPointIndex=v;const x=t.createBuffer(),R=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,R,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,x),x}function h(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){const v=r[g.id],x=g.uniforms,R=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let w=0,T=x.length;w<T;w++){const L=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,S=L.length;E<S;E++){const A=L[E];if(m(A,w,E,R)===!0){const H=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let Y=0;for(let te=0;te<z.length;te++){const Q=z[te],F=M(Q);typeof Q=="number"||typeof Q=="boolean"?(A.__data[0]=Q,t.bufferSubData(t.UNIFORM_BUFFER,H+Y,A.__data)):Q.isMatrix3?(A.__data[0]=Q.elements[0],A.__data[1]=Q.elements[1],A.__data[2]=Q.elements[2],A.__data[3]=0,A.__data[4]=Q.elements[3],A.__data[5]=Q.elements[4],A.__data[6]=Q.elements[5],A.__data[7]=0,A.__data[8]=Q.elements[6],A.__data[9]=Q.elements[7],A.__data[10]=Q.elements[8],A.__data[11]=0):(Q.toArray(A.__data,Y),Y+=F.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,H,A.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(g,v,x,R){const w=g.value,T=v+"_"+x;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const L=R[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return R[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function y(g){const v=g.uniforms;let x=0;const R=16;for(let T=0,L=v.length;T<L;T++){const E=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,A=E.length;S<A;S++){const H=E[S],z=Array.isArray(H.value)?H.value:[H.value];for(let Y=0,te=z.length;Y<te;Y++){const Q=z[Y],F=M(Q),N=x%R,G=N%F.boundary,Z=N+G;x+=G,Z!==0&&R-Z<F.storage&&(x+=R-Z),H.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=F.storage}}}const w=x%R;return w>0&&(x+=R-w),g.__size=x,g.__cache={},this}function M(g){const v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function p(g){const v=g.target;v.removeEventListener("dispose",p);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),t.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function u(){for(const g in r)t.deleteBuffer(r[g]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}class Tp{constructor(e={}){const{canvas:n=QE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const y=new Uint32Array(4),M=new Int32Array(4);let p=null,u=null;const g=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=br,this.toneMappingExposure=1;const x=this;let R=!1,w=0,T=0,L=null,E=-1,S=null;const A=new mt,H=new mt;let z=null;const Y=new Qe(0);let te=0,Q=n.width,F=n.height,N=1,G=null,Z=null;const fe=new mt(0,0,Q,F),j=new mt(0,0,Q,F);let C=!1;const I=new Ep;let B=!1,K=!1;const J=new Et,he=new Et,k=new O,ie=new mt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function ee(){return L===null?N:1}let U=i;function ye(P,X){return n.getContext(P,X)}try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${pp}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",ue,!1),n.addEventListener("webglcontextcreationerror",me,!1),U===null){const X="webgl2";if(U=ye(X,P),U===null)throw ye(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let oe,Ee,ve,Oe,Te,D,b,$,le,ge,ce,Ie,we,Re,Ke,xe,Pe,Be,He,Ne,Je,je,ct,V;function Ae(){oe=new vA(U),oe.init(),je=new nb(U,oe),Ee=new dA(U,oe,e,je),ve=new QC(U,oe),Ee.reverseDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Oe=new _A(U),Te=new OC,D=new tb(U,oe,ve,Te,Ee,je,Oe),b=new hA(x),$=new gA(x),le=new C2(U),ct=new cA(U,le),ge=new yA(U,le,Oe,ct),ce=new MA(U,ge,le,Oe),He=new SA(U,Ee,D),xe=new fA(Te),Ie=new FC(x,b,$,oe,Ee,ct,xe),we=new ub(x,Te),Re=new BC,Ke=new XC(oe),Be=new lA(x,b,$,ve,ce,m,l),Pe=new KC(x,ce,Ee),V=new db(U,Oe,Ee,ve),Ne=new uA(U,oe,Oe),Je=new xA(U,oe,Oe),Oe.programs=Ie.programs,x.capabilities=Ee,x.extensions=oe,x.properties=Te,x.renderLists=Re,x.shadowMap=Pe,x.state=ve,x.info=Oe}Ae();const ae=new lb(x,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=oe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=oe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(P){P!==void 0&&(N=P,this.setSize(Q,F,!1))},this.getSize=function(P){return P.set(Q,F)},this.setSize=function(P,X,ne=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=P,F=X,n.width=Math.floor(P*N),n.height=Math.floor(X*N),ne===!0&&(n.style.width=P+"px",n.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(Q*N,F*N).floor()},this.setDrawingBufferSize=function(P,X,ne){Q=P,F=X,N=ne,n.width=Math.floor(P*ne),n.height=Math.floor(X*ne),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(fe)},this.setViewport=function(P,X,ne,re){P.isVector4?fe.set(P.x,P.y,P.z,P.w):fe.set(P,X,ne,re),ve.viewport(A.copy(fe).multiplyScalar(N).round())},this.getScissor=function(P){return P.copy(j)},this.setScissor=function(P,X,ne,re){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,X,ne,re),ve.scissor(H.copy(j).multiplyScalar(N).round())},this.getScissorTest=function(){return C},this.setScissorTest=function(P){ve.setScissorTest(C=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){Z=P},this.getClearColor=function(P){return P.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(P=!0,X=!0,ne=!0){let re=0;if(P){let q=!1;if(L!==null){const Se=L.texture.format;q=Se===_p||Se===xp||Se===yp}if(q){const Se=L.texture.type,be=Se===Zi||Se===fs||Se===ko||Se===pa||Se===gp||Se===vp,Ue=Be.getClearColor(),ke=Be.getClearAlpha(),Xe=Ue.r,qe=Ue.g,Fe=Ue.b;be?(y[0]=Xe,y[1]=qe,y[2]=Fe,y[3]=ke,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=Xe,M[1]=qe,M[2]=Fe,M[3]=ke,U.clearBufferiv(U.COLOR,0,M))}else re|=U.COLOR_BUFFER_BIT}X&&(re|=U.DEPTH_BUFFER_BIT),ne&&(re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",ue,!1),n.removeEventListener("webglcontextcreationerror",me,!1),Re.dispose(),Ke.dispose(),Te.dispose(),b.dispose(),$.dispose(),ce.dispose(),ct.dispose(),V.dispose(),Ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",$n),ae.removeEventListener("sessionend",bi),hi.stop()};function de(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const P=Oe.autoReset,X=Pe.enabled,ne=Pe.autoUpdate,re=Pe.needsUpdate,q=Pe.type;Ae(),Oe.autoReset=P,Pe.enabled=X,Pe.autoUpdate=ne,Pe.needsUpdate=re,Pe.type=q}function me(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function De(P){const X=P.target;X.removeEventListener("dispose",De),ut(X)}function ut(P){dt(P),Te.remove(P)}function dt(P){const X=Te.get(P).programs;X!==void 0&&(X.forEach(function(ne){Ie.releaseProgram(ne)}),P.isShaderMaterial&&Ie.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ne,re,q,Se){X===null&&(X=se);const be=q.isMesh&&q.matrixWorld.determinant()<0,Ue=Zo(P,X,ne,re,q);ve.setMaterial(re,be);let ke=ne.index,Xe=1;if(re.wireframe===!0){if(ke=ge.getWireframeAttribute(ne),ke===void 0)return;Xe=2}const qe=ne.drawRange,Fe=ne.attributes.position;let st=qe.start*Xe,vt=(qe.start+qe.count)*Xe;Se!==null&&(st=Math.max(st,Se.start*Xe),vt=Math.min(vt,(Se.start+Se.count)*Xe)),ke!==null?(st=Math.max(st,0),vt=Math.min(vt,ke.count)):Fe!=null&&(st=Math.max(st,0),vt=Math.min(vt,Fe.count));const xt=vt-st;if(xt<0||xt===1/0)return;ct.setup(q,re,Ue,ne,ke);let mn,ot=Ne;if(ke!==null&&(mn=le.get(ke),ot=Je,ot.setIndex(mn)),q.isMesh)re.wireframe===!0?(ve.setLineWidth(re.wireframeLinewidth*ee()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(q.isLine){let ze=re.linewidth;ze===void 0&&(ze=1),ve.setLineWidth(ze*ee()),q.isLineSegments?ot.setMode(U.LINES):q.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else q.isPoints?ot.setMode(U.POINTS):q.isSprite&&ot.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ot.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))ot.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ze=q._multiDrawStarts,Ri=q._multiDrawCounts,lt=q._multiDrawCount,Zn=ke?le.get(ke).bytesPerElement:1,vs=Te.get(re).currentProgram.getUniforms();for(let Tn=0;Tn<lt;Tn++)vs.setValue(U,"_gl_DrawID",Tn),ot.render(ze[Tn]/Zn,Ri[Tn])}else if(q.isInstancedMesh)ot.renderInstances(st,xt,q.count);else if(ne.isInstancedBufferGeometry){const ze=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ri=Math.min(ne.instanceCount,ze);ot.renderInstances(st,xt,Ri)}else ot.render(st,xt)};function tt(P,X,ne){P.transparent===!0&&P.side===Gn&&P.forceSinglePass===!1?(P.side=En,P.needsUpdate=!0,Or(P,X,ne),P.side=Nr,P.needsUpdate=!0,Or(P,X,ne),P.side=Gn):Or(P,X,ne)}this.compile=function(P,X,ne=null){ne===null&&(ne=P),u=Ke.get(ne),u.init(X),v.push(u),ne.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),P!==ne&&P.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();const re=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Se=q.material;if(Se)if(Array.isArray(Se))for(let be=0;be<Se.length;be++){const Ue=Se[be];tt(Ue,ne,q),re.add(Ue)}else tt(Se,ne,q),re.add(Se)}),v.pop(),u=null,re},this.compileAsync=function(P,X,ne=null){const re=this.compile(P,X,ne);return new Promise(q=>{function Se(){if(re.forEach(function(be){Te.get(be).currentProgram.isReady()&&re.delete(be)}),re.size===0){q(P);return}setTimeout(Se,10)}oe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Kt=null;function At(P){Kt&&Kt(P)}function $n(){hi.stop()}function bi(){hi.start()}const hi=new hx;hi.setAnimationLoop(At),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(P){Kt=P,ae.setAnimationLoop(P),P===null?hi.stop():hi.start()},ae.addEventListener("sessionstart",$n),ae.addEventListener("sessionend",bi),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(X),X=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,X,L),u=Ke.get(P,v.length),u.init(X),v.push(u),he.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I.setFromProjectionMatrix(he),K=this.localClippingEnabled,B=xe.init(this.clippingPlanes,K),p=Re.get(P,g.length),p.init(),g.push(p),ae.enabled===!0&&ae.isPresenting===!0){const Se=x.xr.getDepthSensingMesh();Se!==null&&Ft(Se,X,-1/0,x.sortObjects)}Ft(P,X,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(G,Z),W=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,W&&Be.addToRenderList(p,P),this.info.render.frame++,B===!0&&xe.beginShadows();const ne=u.state.shadowsArray;Pe.render(ne,P,X),B===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=p.opaque,q=p.transmissive;if(u.setupLights(),X.isArrayCamera){const Se=X.cameras;if(q.length>0)for(let be=0,Ue=Se.length;be<Ue;be++){const ke=Se[be];gt(re,q,P,ke)}W&&Be.render(P);for(let be=0,Ue=Se.length;be<Ue;be++){const ke=Se[be];$e(p,P,ke,ke.viewport)}}else q.length>0&&gt(re,q,P,X),W&&Be.render(P),$e(p,P,X);L!==null&&(D.updateMultisampleRenderTarget(L),D.updateRenderTargetMipmap(L)),P.isScene===!0&&P.onAfterRender(x,P,X),ct.resetDefaultState(),E=-1,S=null,v.pop(),v.length>0?(u=v[v.length-1],B===!0&&xe.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?p=g[g.length-1]:p=null};function Ft(P,X,ne,re){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||I.intersectsSprite(P)){re&&ie.setFromMatrixPosition(P.matrixWorld).applyMatrix4(he);const be=ce.update(P),Ue=P.material;Ue.visible&&p.push(P,be,Ue,ne,ie.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||I.intersectsObject(P))){const be=ce.update(P),Ue=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ie.copy(P.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ie.copy(be.boundingSphere.center)),ie.applyMatrix4(P.matrixWorld).applyMatrix4(he)),Array.isArray(Ue)){const ke=be.groups;for(let Xe=0,qe=ke.length;Xe<qe;Xe++){const Fe=ke[Xe],st=Ue[Fe.materialIndex];st&&st.visible&&p.push(P,be,st,ne,ie.z,Fe)}}else Ue.visible&&p.push(P,be,Ue,ne,ie.z,null)}}const Se=P.children;for(let be=0,Ue=Se.length;be<Ue;be++)Ft(Se[be],X,ne,re)}function $e(P,X,ne,re){const q=P.opaque,Se=P.transmissive,be=P.transparent;u.setupLightsView(ne),B===!0&&xe.setGlobalState(x.clippingPlanes,ne),re&&ve.viewport(A.copy(re)),q.length>0&&Fr(q,X,ne),Se.length>0&&Fr(Se,X,ne),be.length>0&&Fr(be,X,ne),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function gt(P,X,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[re.id]===void 0&&(u.state.transmissionRenderTarget[re.id]=new hs(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?qo:Zi,minFilter:vr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const Se=u.state.transmissionRenderTarget[re.id],be=re.viewport||A;Se.setSize(be.z,be.w);const Ue=x.getRenderTarget();x.setRenderTarget(Se),x.getClearColor(Y),te=x.getClearAlpha(),te<1&&x.setClearColor(16777215,.5),x.clear(),W&&Be.render(ne);const ke=x.toneMapping;x.toneMapping=br;const Xe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),u.setupLightsView(re),B===!0&&xe.setGlobalState(x.clippingPlanes,re),Fr(P,ne,re),D.updateMultisampleRenderTarget(Se),D.updateRenderTargetMipmap(Se),oe.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Fe=0,st=X.length;Fe<st;Fe++){const vt=X[Fe],xt=vt.object,mn=vt.geometry,ot=vt.material,ze=vt.group;if(ot.side===Gn&&xt.layers.test(re.layers)){const Ri=ot.side;ot.side=En,ot.needsUpdate=!0,wa(xt,ne,re,mn,ot,ze),ot.side=Ri,ot.needsUpdate=!0,qe=!0}}qe===!0&&(D.updateMultisampleRenderTarget(Se),D.updateRenderTargetMipmap(Se))}x.setRenderTarget(Ue),x.setClearColor(Y,te),Xe!==void 0&&(re.viewport=Xe),x.toneMapping=ke}function Fr(P,X,ne){const re=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Se=P.length;q<Se;q++){const be=P[q],Ue=be.object,ke=be.geometry,Xe=re===null?be.material:re,qe=be.group;Ue.layers.test(ne.layers)&&wa(Ue,X,ne,ke,Xe,qe)}}function wa(P,X,ne,re,q,Se){P.onBeforeRender(x,X,ne,re,q,Se),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(x,X,ne,re,P,Se),q.transparent===!0&&q.side===Gn&&q.forceSinglePass===!1?(q.side=En,q.needsUpdate=!0,x.renderBufferDirect(ne,X,re,q,P,Se),q.side=Nr,q.needsUpdate=!0,x.renderBufferDirect(ne,X,re,q,P,Se),q.side=Gn):x.renderBufferDirect(ne,X,re,q,P,Se),P.onAfterRender(x,X,ne,re,q,Se)}function Or(P,X,ne){X.isScene!==!0&&(X=se);const re=Te.get(P),q=u.state.lights,Se=u.state.shadowsArray,be=q.state.version,Ue=Ie.getParameters(P,q.state,Se,X,ne),ke=Ie.getProgramCacheKey(Ue);let Xe=re.programs;re.environment=P.isMeshStandardMaterial?X.environment:null,re.fog=X.fog,re.envMap=(P.isMeshStandardMaterial?$:b).get(P.envMap||re.environment),re.envMapRotation=re.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Xe===void 0&&(P.addEventListener("dispose",De),Xe=new Map,re.programs=Xe);let qe=Xe.get(ke);if(qe!==void 0){if(re.currentProgram===qe&&re.lightsStateVersion===be)return Aa(P,Ue),qe}else Ue.uniforms=Ie.getUniforms(P),P.onBeforeCompile(Ue,x),qe=Ie.acquireProgram(Ue,ke),Xe.set(ke,qe),re.uniforms=Ue.uniforms;const Fe=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Fe.clippingPlanes=xe.uniform),Aa(P,Ue),re.needsLights=Jo(P),re.lightsStateVersion=be,re.needsLights&&(Fe.ambientLightColor.value=q.state.ambient,Fe.lightProbe.value=q.state.probe,Fe.directionalLights.value=q.state.directional,Fe.directionalLightShadows.value=q.state.directionalShadow,Fe.spotLights.value=q.state.spot,Fe.spotLightShadows.value=q.state.spotShadow,Fe.rectAreaLights.value=q.state.rectArea,Fe.ltc_1.value=q.state.rectAreaLTC1,Fe.ltc_2.value=q.state.rectAreaLTC2,Fe.pointLights.value=q.state.point,Fe.pointLightShadows.value=q.state.pointShadow,Fe.hemisphereLights.value=q.state.hemi,Fe.directionalShadowMap.value=q.state.directionalShadowMap,Fe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Fe.spotShadowMap.value=q.state.spotShadowMap,Fe.spotLightMatrix.value=q.state.spotLightMatrix,Fe.spotLightMap.value=q.state.spotLightMap,Fe.pointShadowMap.value=q.state.pointShadowMap,Fe.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=qe,re.uniformsList=null,qe}function Ta(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=sc.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Aa(P,X){const ne=Te.get(P);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function Zo(P,X,ne,re,q){X.isScene!==!0&&(X=se),D.resetTextureUnits();const Se=X.fog,be=re.isMeshStandardMaterial?X.environment:null,Ue=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_a,ke=(re.isMeshStandardMaterial?$:b).get(re.envMap||be),Xe=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,qe=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Fe=!!ne.morphAttributes.position,st=!!ne.morphAttributes.normal,vt=!!ne.morphAttributes.color;let xt=br;re.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xt=x.toneMapping);const mn=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ot=mn!==void 0?mn.length:0,ze=Te.get(re),Ri=u.state.lights;if(B===!0&&(K===!0||P!==S)){const Fn=P===S&&re.id===E;xe.setState(re,P,Fn)}let lt=!1;re.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ri.state.version||ze.outputColorSpace!==Ue||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==ke||re.fog===!0&&ze.fog!==Se||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==xe.numPlanes||ze.numIntersection!==xe.numIntersection)||ze.vertexAlphas!==Xe||ze.vertexTangents!==qe||ze.morphTargets!==Fe||ze.morphNormals!==st||ze.morphColors!==vt||ze.toneMapping!==xt||ze.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,ze.__version=re.version);let Zn=ze.currentProgram;lt===!0&&(Zn=Or(re,X,q));let vs=!1,Tn=!1,Ca=!1;const _t=Zn.getUniforms(),pi=ze.uniforms;if(ve.useProgram(Zn.program)&&(vs=!0,Tn=!0,Ca=!0),re.id!==E&&(E=re.id,Tn=!0),vs||S!==P){ve.buffers.depth.getReversed()?(J.copy(P.projectionMatrix),t2(J),n2(J),_t.setValue(U,"projectionMatrix",J)):_t.setValue(U,"projectionMatrix",P.projectionMatrix),_t.setValue(U,"viewMatrix",P.matrixWorldInverse);const Qi=_t.map.cameraPosition;Qi!==void 0&&Qi.setValue(U,k.setFromMatrixPosition(P.matrixWorld)),Ee.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&_t.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Tn=!0,Ca=!0)}if(q.isSkinnedMesh){_t.setOptional(U,q,"bindMatrix"),_t.setOptional(U,q,"bindMatrixInverse");const Fn=q.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),_t.setValue(U,"boneTexture",Fn.boneTexture,D))}q.isBatchedMesh&&(_t.setOptional(U,q,"batchingTexture"),_t.setValue(U,"batchingTexture",q._matricesTexture,D),_t.setOptional(U,q,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",q._indirectTexture,D),_t.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",q._colorsTexture,D));const ba=ne.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&He.update(q,ne,Zn),(Tn||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,_t.setValue(U,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(pi.envMap.value=ke,pi.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&X.environment!==null&&(pi.envMapIntensity.value=X.environmentIntensity),Tn&&(_t.setValue(U,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&Ko(pi,Ca),Se&&re.fog===!0&&we.refreshFogUniforms(pi,Se),we.refreshMaterialUniforms(pi,re,N,F,u.state.transmissionRenderTarget[P.id]),sc.upload(U,Ta(ze),pi,D)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(sc.upload(U,Ta(ze),pi,D),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&_t.setValue(U,"center",q.center),_t.setValue(U,"modelViewMatrix",q.modelViewMatrix),_t.setValue(U,"normalMatrix",q.normalMatrix),_t.setValue(U,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Fn=re.uniformsGroups;for(let Qi=0,er=Fn.length;Qi<er;Qi++){const Fp=Fn[Qi];V.update(Fp,Zn),V.bind(Fp,Zn)}}return Zn}function Ko(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Jo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,X,ne){Te.get(P.texture).__webglTexture=X,Te.get(P.depthTexture).__webglTexture=ne;const re=Te.get(P);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ne===void 0,re.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){const ne=Te.get(P);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,ne=0){L=P,w=X,T=ne;let re=!0,q=null,Se=!1,be=!1;if(P){const ke=Te.get(P);if(ke.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(U.FRAMEBUFFER,null),re=!1;else if(ke.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(ke.__hasExternalTextures)D.rebindTextures(P,Te.get(P.texture).__webglTexture,Te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Fe=P.depthTexture;if(ke.__boundDepthTexture!==Fe){if(Fe!==null&&Te.has(Fe)&&(P.width!==Fe.image.width||P.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(be=!0);const qe=Te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qe[X])?q=qe[X][ne]:q=qe[X],Se=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?q=Te.get(P).__webglMultisampledFramebuffer:Array.isArray(qe)?q=qe[ne]:q=qe,A.copy(P.viewport),H.copy(P.scissor),z=P.scissorTest}else A.copy(fe).multiplyScalar(N).floor(),H.copy(j).multiplyScalar(N).floor(),z=C;if(ve.bindFramebuffer(U.FRAMEBUFFER,q)&&re&&ve.drawBuffers(P,q),ve.viewport(A),ve.scissor(H),ve.setScissorTest(z),Se){const ke=Te.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,ke.__webglTexture,ne)}else if(be){const ke=Te.get(P.texture),Xe=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.__webglTexture,ne||0,Xe)}E=-1},this.readRenderTargetPixels=function(P,X,ne,re,q,Se,be){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Ue=Ue[be]),Ue){ve.bindFramebuffer(U.FRAMEBUFFER,Ue);try{const ke=P.texture,Xe=ke.format,qe=ke.type;if(!Ee.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-re&&ne>=0&&ne<=P.height-q&&U.readPixels(X,ne,re,q,je.convert(Xe),je.convert(qe),Se)}finally{const ke=L!==null?Te.get(L).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(P,X,ne,re,q,Se,be){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Ue=Ue[be]),Ue){const ke=P.texture,Xe=ke.format,qe=ke.type;if(!Ee.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-re&&ne>=0&&ne<=P.height-q){ve.bindFramebuffer(U.FRAMEBUFFER,Ue);const Fe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Fe),U.bufferData(U.PIXEL_PACK_BUFFER,Se.byteLength,U.STREAM_READ),U.readPixels(X,ne,re,q,je.convert(Xe),je.convert(qe),0);const st=L!==null?Te.get(L).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,st);const vt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await e2(U,vt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Fe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Se),U.deleteBuffer(Fe),U.deleteSync(vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,ne=0){P.isTexture!==!0&&(Za("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);const re=Math.pow(2,-ne),q=Math.floor(P.image.width*re),Se=Math.floor(P.image.height*re),be=X!==null?X.x:0,Ue=X!==null?X.y:0;D.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,be,Ue,q,Se),ve.unbindTexture()},this.copyTextureToTexture=function(P,X,ne=null,re=null,q=0){P.isTexture!==!0&&(Za("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,P=arguments[1],X=arguments[2],q=arguments[3]||0,ne=null);let Se,be,Ue,ke,Xe,qe,Fe,st,vt;const xt=P.isCompressedTexture?P.mipmaps[q]:P.image;ne!==null?(Se=ne.max.x-ne.min.x,be=ne.max.y-ne.min.y,Ue=ne.isBox3?ne.max.z-ne.min.z:1,ke=ne.min.x,Xe=ne.min.y,qe=ne.isBox3?ne.min.z:0):(Se=xt.width,be=xt.height,Ue=xt.depth||1,ke=0,Xe=0,qe=0),re!==null?(Fe=re.x,st=re.y,vt=re.z):(Fe=0,st=0,vt=0);const mn=je.convert(X.format),ot=je.convert(X.type);let ze;X.isData3DTexture?(D.setTexture3D(X,0),ze=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(D.setTexture2DArray(X,0),ze=U.TEXTURE_2D_ARRAY):(D.setTexture2D(X,0),ze=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);const Ri=U.getParameter(U.UNPACK_ROW_LENGTH),lt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Zn=U.getParameter(U.UNPACK_SKIP_PIXELS),vs=U.getParameter(U.UNPACK_SKIP_ROWS),Tn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);const Ca=P.isDataArrayTexture||P.isData3DTexture,_t=X.isDataArrayTexture||X.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const pi=Te.get(P),ba=Te.get(X),Fn=Te.get(pi.__renderTarget),Qi=Te.get(ba.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let er=0;er<Ue;er++)Ca&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(P).__webglTexture,q,qe+er),P.isDepthTexture?(_t&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(X).__webglTexture,q,vt+er),U.blitFramebuffer(ke,Xe,Se,be,Fe,st,Se,be,U.DEPTH_BUFFER_BIT,U.NEAREST)):_t?U.copyTexSubImage3D(ze,q,Fe,st,vt+er,ke,Xe,Se,be):U.copyTexSubImage2D(ze,q,Fe,st,vt+er,ke,Xe,Se,be);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _t?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(ze,q,Fe,st,vt,Se,be,Ue,mn,ot,xt.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(ze,q,Fe,st,vt,Se,be,Ue,mn,xt.data):U.texSubImage3D(ze,q,Fe,st,vt,Se,be,Ue,mn,ot,xt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,q,Fe,st,Se,be,mn,ot,xt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,q,Fe,st,xt.width,xt.height,mn,xt.data):U.texSubImage2D(U.TEXTURE_2D,q,Fe,st,Se,be,mn,ot,xt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ri),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zn),U.pixelStorei(U.UNPACK_SKIP_ROWS,vs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Tn),q===0&&X.generateMipmaps&&U.generateMipmap(ze),ve.unbindTexture()},this.copyTextureToTexture3D=function(P,X,ne=null,re=null,q=0){return P.isTexture!==!0&&(Za("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,re=arguments[1]||null,P=arguments[2],X=arguments[3],q=arguments[4]||0),Za('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,ne,re,q)},this.initRenderTarget=function(P){Te.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),ve.unbindTexture()},this.resetState=function(){w=0,T=0,L=null,ve.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}class Ap extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class fb{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new O;class Cp{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyMatrix4(e),this.setXYZ(n,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyNormalMatrix(e),this.setXYZ(n,an.x,an.y,an.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.transformDirection(e),this.setXYZ(n,an.x,an.y,an.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=si(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=si(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=si(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=si(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new wn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Cp(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _x extends rn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=In,d=In,h,f){super(null,a,o,l,c,d,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sx extends rn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const d=i[r],f=i[r+1]-d,m=(a-d)/f;return(r+m)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Me:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){const i=new O,r=[],s=[],a=[],o=new O,l=new Et;for(let m=0;m<=e;m++){const y=m/e;r[m]=this.getTangentAt(y,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const y=Math.acos(qt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,y))}a[m].crossVectors(r[m],s[m])}if(n===!0){let m=Math.acos(qt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let y=1;y<=e;y++)s[y].applyMatrix4(l.makeRotationAxis(r[y],m*y)),a[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bp extends Ci{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Me){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*d-m*h+this.aX,c=f*h+m*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class hb extends bp{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Rp(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,d,h){let f=(a-s)/c-(o-s)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+h)+(l-o)/h;f*=d,m*=d,r(a,o,f,m)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const Fl=new O,pd=new Rp,md=new Rp,gd=new Rp;class pb extends Ci{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new O){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%s]:(Fl.subVectors(r[0],r[1]).add(r[0]),c=Fl);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?d=r[(o+2)%s]:(Fl.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let y=Math.pow(c.distanceToSquared(h),m),M=Math.pow(h.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(d),m);M<1e-4&&(M=1),y<1e-4&&(y=M),p<1e-4&&(p=M),pd.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,y,M,p),md.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,y,M,p),gd.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,y,M,p)}else this.curveType==="catmullrom"&&(pd.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),md.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),gd.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return i.set(pd.calc(l),md.calc(l),gd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function tg(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function mb(t,e){const n=1-t;return n*n*e}function gb(t,e){return 2*(1-t)*t*e}function vb(t,e){return t*t*e}function ho(t,e,n,i){return mb(t,e)+gb(t,n)+vb(t,i)}function yb(t,e){const n=1-t;return n*n*n*e}function xb(t,e){const n=1-t;return 3*n*n*t*e}function _b(t,e){return 3*(1-t)*t*t*e}function Sb(t,e){return t*t*t*e}function po(t,e,n,i,r){return yb(t,e)+xb(t,n)+_b(t,i)+Sb(t,r)}class Mx extends Ci{constructor(e=new Me,n=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Me){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(po(e,r.x,s.x,a.x,o.x),po(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mb extends Ci{constructor(e=new O,n=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new O){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(po(e,r.x,s.x,a.x,o.x),po(e,r.y,s.y,a.y,o.y),po(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ex extends Ci{constructor(e=new Me,n=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Me){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Me){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eb extends Ci{constructor(e=new O,n=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new O){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new O){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wx extends Ci{constructor(e=new Me,n=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Me){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ho(e,r.x,s.x,a.x),ho(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wb extends Ci{constructor(e=new O,n=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new O){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ho(e,r.x,s.x,a.x),ho(e,r.y,s.y,a.y),ho(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tx extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Me){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],d=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(tg(o,l.x,c.x,d.x,h.x),tg(o,l.y,c.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Me().fromArray(r))}return this}}var oh=Object.freeze({__proto__:null,ArcCurve:hb,CatmullRomCurve3:pb,CubicBezierCurve:Mx,CubicBezierCurve3:Mb,EllipseCurve:bp,LineCurve:Ex,LineCurve3:Eb,QuadraticBezierCurve:wx,QuadraticBezierCurve3:wb,SplineCurve:Tx});class Tb extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(n.push(d),i=d)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new oh[r.type]().fromJSON(r))}return this}}class lh extends Tb{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new Ex(this.currentPoint.clone(),new Me(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new wx(this.currentPoint.clone(),new Me(e,n),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){const o=new Mx(this.currentPoint.clone(),new Me(e,n),new Me(i,r),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new Tx(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,n+d,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){const c=new bp(e,n,i,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Nt extends pn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],f=[],m=[];let y=0;const M=[],p=i/2;let u=0;g(),a===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(m,2));function g(){const x=new O,R=new O;let w=0;const T=(n-e)/i;for(let L=0;L<=s;L++){const E=[],S=L/s,A=S*(n-e)+e;for(let H=0;H<=r;H++){const z=H/r,Y=z*l+o,te=Math.sin(Y),Q=Math.cos(Y);R.x=A*te,R.y=-S*i+p,R.z=A*Q,h.push(R.x,R.y,R.z),x.set(te,T,Q).normalize(),f.push(x.x,x.y,x.z),m.push(z,1-S),E.push(y++)}M.push(E)}for(let L=0;L<r;L++)for(let E=0;E<s;E++){const S=M[E][L],A=M[E+1][L],H=M[E+1][L+1],z=M[E][L+1];(e>0||E!==0)&&(d.push(S,A,z),w+=3),(n>0||E!==s-1)&&(d.push(A,H,z),w+=3)}c.addGroup(u,w,0),u+=w}function v(x){const R=y,w=new Me,T=new O;let L=0;const E=x===!0?e:n,S=x===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,p*S,0),f.push(0,S,0),m.push(.5,.5),y++;const A=y;for(let H=0;H<=r;H++){const Y=H/r*l+o,te=Math.cos(Y),Q=Math.sin(Y);T.x=E*Q,T.y=p*S,T.z=E*te,h.push(T.x,T.y,T.z),f.push(0,S,0),w.x=te*.5+.5,w.y=Q*.5*S+.5,m.push(w.x,w.y),y++}for(let H=0;H<r;H++){const z=R+H,Y=A+H;x===!0?d.push(Y,Y+1,z):d.push(Y+1,Y,z),L+=3}c.addGroup(u,L,x===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends Nt{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Uc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pp extends pn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),c(i),d(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){const v=new O,x=new O,R=new O;for(let w=0;w<n.length;w+=3)m(n[w+0],v),m(n[w+1],x),m(n[w+2],R),l(v,x,R,g)}function l(g,v,x,R){const w=R+1,T=[];for(let L=0;L<=w;L++){T[L]=[];const E=g.clone().lerp(x,L/w),S=v.clone().lerp(x,L/w),A=w-L;for(let H=0;H<=A;H++)H===0&&L===w?T[L][H]=E:T[L][H]=E.clone().lerp(S,H/A)}for(let L=0;L<w;L++)for(let E=0;E<2*(w-L)-1;E++){const S=Math.floor(E/2);E%2===0?(f(T[L][S+1]),f(T[L+1][S]),f(T[L][S])):(f(T[L][S+1]),f(T[L+1][S+1]),f(T[L+1][S]))}}function c(g){const v=new O;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(g),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function d(){const g=new O;for(let v=0;v<s.length;v+=3){g.x=s[v+0],g.y=s[v+1],g.z=s[v+2];const x=p(g)/2/Math.PI+.5,R=u(g)/Math.PI+.5;a.push(x,1-R)}y(),h()}function h(){for(let g=0;g<a.length;g+=6){const v=a[g+0],x=a[g+2],R=a[g+4],w=Math.max(v,x,R),T=Math.min(v,x,R);w>.9&&T<.1&&(v<.2&&(a[g+0]+=1),x<.2&&(a[g+2]+=1),R<.2&&(a[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function m(g,v){const x=g*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function y(){const g=new O,v=new O,x=new O,R=new O,w=new Me,T=new Me,L=new Me;for(let E=0,S=0;E<s.length;E+=9,S+=6){g.set(s[E+0],s[E+1],s[E+2]),v.set(s[E+3],s[E+4],s[E+5]),x.set(s[E+6],s[E+7],s[E+8]),w.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),R.copy(g).add(v).add(x).divideScalar(3);const A=p(R);M(w,S+0,g,A),M(T,S+2,v,A),M(L,S+4,x,A)}}function M(g,v,x,R){R<0&&g.x===1&&(a[v]=g.x-1),x.x===0&&x.z===0&&(a[v]=R/2/Math.PI+.5)}function p(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pp(e.vertices,e.indices,e.radius,e.details)}}class ch extends lh{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new lh().fromJSON(r))}return this}}const Ab={triangulate:function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=Ax(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,d,h,f,m;if(i&&(s=Lb(t,e,s,n)),t.length>80*n){o=c=t[0],l=d=t[1];for(let y=n;y<r;y+=n)h=t[y],f=t[y+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>d&&(d=f);m=Math.max(c-o,d-l),m=m!==0?32767/m:0}return Oo(s,a,n,o,l,m,0),a}};function Ax(t,e,n,i,r){let s,a;if(r===Vb(t,e,n,i)>0)for(s=e;s<n;s+=i)a=ng(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=ng(s,t[s],t[s+1],a);return a&&lu(a,a.next)&&(Bo(a),a=a.next),a}function ps(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(lu(n,n.next)||bt(n.prev,n,n.next)===0)){if(Bo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Oo(t,e,n,i,r,s,a){if(!t)return;!a&&s&&kb(t,i,r,s);let o=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,s?bb(t,i,r,s):Cb(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),Bo(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=Rb(ps(t),e,n),Oo(t,e,n,i,r,s,2)):a===2&&Pb(t,e,n,i,r,s):Oo(ps(t),e,n,i,r,s,1);break}}}function Cb(t){const e=t.prev,n=t,i=t.next;if(bt(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,d=r<s?r<a?r:a:s<a?s:a,h=o<l?o<c?o:c:l<c?l:c,f=r>s?r>a?r:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c;let y=i.next;for(;y!==e;){if(y.x>=d&&y.x<=f&&y.y>=h&&y.y<=m&&qs(r,o,s,l,a,c,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function bb(t,e,n,i){const r=t.prev,s=t,a=t.next;if(bt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,d=r.y,h=s.y,f=a.y,m=o<l?o<c?o:c:l<c?l:c,y=d<h?d<f?d:f:h<f?h:f,M=o>l?o>c?o:c:l>c?l:c,p=d>h?d>f?d:f:h>f?h:f,u=uh(m,y,e,n,i),g=uh(M,p,e,n,i);let v=t.prevZ,x=t.nextZ;for(;v&&v.z>=u&&x&&x.z<=g;){if(v.x>=m&&v.x<=M&&v.y>=y&&v.y<=p&&v!==r&&v!==a&&qs(o,d,l,h,c,f,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=m&&x.x<=M&&x.y>=y&&x.y<=p&&x!==r&&x!==a&&qs(o,d,l,h,c,f,x.x,x.y)&&bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=u;){if(v.x>=m&&v.x<=M&&v.y>=y&&v.y<=p&&v!==r&&v!==a&&qs(o,d,l,h,c,f,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=g;){if(x.x>=m&&x.x<=M&&x.y>=y&&x.y<=p&&x!==r&&x!==a&&qs(o,d,l,h,c,f,x.x,x.y)&&bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rb(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!lu(r,s)&&Cx(r,i,i.next,s)&&zo(r,s)&&zo(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Bo(i),Bo(i.next),i=t=s),i=i.next}while(i!==t);return ps(i)}function Pb(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zb(a,o)){let l=bx(a,o);a=ps(a,a.next),l=ps(l,l.next),Oo(a,e,n,i,r,s,0),Oo(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function Lb(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=Ax(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Ob(c));for(r.sort(Nb),s=0;s<r.length;s++)n=Ib(r[s],n);return n}function Nb(t,e){return t.x-e.x}function Ib(t,e){const n=Db(t,e);if(!n)return e;const i=bx(n,t);return ps(i,i.next),ps(n,n.next)}function Db(t,e){let n=e,i=-1/0,r;const s=t.x,a=t.y;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){const f=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=s&&f>i&&(i=f,r=n.x<n.next.x?n:n.next,f===s))return r}n=n.next}while(n!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let d=1/0,h;n=r;do s>=n.x&&n.x>=l&&s!==n.x&&qs(a<c?s:i,a,l,c,a<c?i:s,a,n.x,n.y)&&(h=Math.abs(a-n.y)/(s-n.x),zo(n,t)&&(h<d||h===d&&(n.x>r.x||n.x===r.x&&Ub(r,n)))&&(r=n,d=h)),n=n.next;while(n!==o);return r}function Ub(t,e){return bt(t.prev,t,e.prev)<0&&bt(e.next,t,t.next)<0}function kb(t,e,n,i){let r=t;do r.z===0&&(r.z=uh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Fb(r)}function Fb(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1);return t}function uh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Ob(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function qs(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function zb(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Bb(t,e)&&(zo(t,e)&&zo(e,t)&&Hb(t,e)&&(bt(t.prev,t,e.prev)||bt(t,e.prev,e))||lu(t,e)&&bt(t.prev,t,t.next)>0&&bt(e.prev,e,e.next)>0)}function bt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function lu(t,e){return t.x===e.x&&t.y===e.y}function Cx(t,e,n,i){const r=zl(bt(t,e,n)),s=zl(bt(t,e,i)),a=zl(bt(n,i,t)),o=zl(bt(n,i,e));return!!(r!==s&&a!==o||r===0&&Ol(t,n,e)||s===0&&Ol(t,i,e)||a===0&&Ol(n,t,i)||o===0&&Ol(n,e,i))}function Ol(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function zl(t){return t>0?1:t<0?-1:0}function Bb(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Cx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function zo(t,e){return bt(t.prev,t,t.next)<0?bt(t,e,t.next)>=0&&bt(t,t.prev,e)>=0:bt(t,e,t.prev)<0||bt(t,t.next,e)<0}function Hb(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function bx(t,e){const n=new dh(t.i,t.x,t.y),i=new dh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function ng(t,e,n,i){const r=new dh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function dh(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vb(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class mo{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return mo.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];ig(e),rg(i,e);let a=e.length;n.forEach(ig);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,rg(i,n[l]);const o=Ab.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ig(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function rg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class kc extends pn{constructor(e=new ch([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Tt(r,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,d=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1;let f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,m=n.bevelThickness!==void 0?n.bevelThickness:.2,y=n.bevelSize!==void 0?n.bevelSize:m-.1,M=n.bevelOffset!==void 0?n.bevelOffset:0,p=n.bevelSegments!==void 0?n.bevelSegments:3;const u=n.extrudePath,g=n.UVGenerator!==void 0?n.UVGenerator:Gb;let v,x=!1,R,w,T,L;u&&(v=u.getSpacedPoints(d),x=!0,f=!1,R=u.computeFrenetFrames(d,!1),w=new O,T=new O,L=new O),f||(p=0,m=0,y=0,M=0);const E=o.extractPoints(c);let S=E.shape;const A=E.holes;if(!mo.isClockWise(S)){S=S.reverse();for(let W=0,ee=A.length;W<ee;W++){const U=A[W];mo.isClockWise(U)&&(A[W]=U.reverse())}}const z=mo.triangulateShape(S,A),Y=S;for(let W=0,ee=A.length;W<ee;W++){const U=A[W];S=S.concat(U)}function te(W,ee,U){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(ee,U)}const Q=S.length,F=z.length;function N(W,ee,U){let ye,oe,Ee;const ve=W.x-ee.x,Oe=W.y-ee.y,Te=U.x-W.x,D=U.y-W.y,b=ve*ve+Oe*Oe,$=ve*D-Oe*Te;if(Math.abs($)>Number.EPSILON){const le=Math.sqrt(b),ge=Math.sqrt(Te*Te+D*D),ce=ee.x-Oe/le,Ie=ee.y+ve/le,we=U.x-D/ge,Re=U.y+Te/ge,Ke=((we-ce)*D-(Re-Ie)*Te)/(ve*D-Oe*Te);ye=ce+ve*Ke-W.x,oe=Ie+Oe*Ke-W.y;const xe=ye*ye+oe*oe;if(xe<=2)return new Me(ye,oe);Ee=Math.sqrt(xe/2)}else{let le=!1;ve>Number.EPSILON?Te>Number.EPSILON&&(le=!0):ve<-Number.EPSILON?Te<-Number.EPSILON&&(le=!0):Math.sign(Oe)===Math.sign(D)&&(le=!0),le?(ye=-Oe,oe=ve,Ee=Math.sqrt(b)):(ye=ve,oe=Oe,Ee=Math.sqrt(b/2))}return new Me(ye/Ee,oe/Ee)}const G=[];for(let W=0,ee=Y.length,U=ee-1,ye=W+1;W<ee;W++,U++,ye++)U===ee&&(U=0),ye===ee&&(ye=0),G[W]=N(Y[W],Y[U],Y[ye]);const Z=[];let fe,j=G.concat();for(let W=0,ee=A.length;W<ee;W++){const U=A[W];fe=[];for(let ye=0,oe=U.length,Ee=oe-1,ve=ye+1;ye<oe;ye++,Ee++,ve++)Ee===oe&&(Ee=0),ve===oe&&(ve=0),fe[ye]=N(U[ye],U[Ee],U[ve]);Z.push(fe),j=j.concat(fe)}for(let W=0;W<p;W++){const ee=W/p,U=m*Math.cos(ee*Math.PI/2),ye=y*Math.sin(ee*Math.PI/2)+M;for(let oe=0,Ee=Y.length;oe<Ee;oe++){const ve=te(Y[oe],G[oe],ye);J(ve.x,ve.y,-U)}for(let oe=0,Ee=A.length;oe<Ee;oe++){const ve=A[oe];fe=Z[oe];for(let Oe=0,Te=ve.length;Oe<Te;Oe++){const D=te(ve[Oe],fe[Oe],ye);J(D.x,D.y,-U)}}}const C=y+M;for(let W=0;W<Q;W++){const ee=f?te(S[W],j[W],C):S[W];x?(T.copy(R.normals[0]).multiplyScalar(ee.x),w.copy(R.binormals[0]).multiplyScalar(ee.y),L.copy(v[0]).add(T).add(w),J(L.x,L.y,L.z)):J(ee.x,ee.y,0)}for(let W=1;W<=d;W++)for(let ee=0;ee<Q;ee++){const U=f?te(S[ee],j[ee],C):S[ee];x?(T.copy(R.normals[W]).multiplyScalar(U.x),w.copy(R.binormals[W]).multiplyScalar(U.y),L.copy(v[W]).add(T).add(w),J(L.x,L.y,L.z)):J(U.x,U.y,h/d*W)}for(let W=p-1;W>=0;W--){const ee=W/p,U=m*Math.cos(ee*Math.PI/2),ye=y*Math.sin(ee*Math.PI/2)+M;for(let oe=0,Ee=Y.length;oe<Ee;oe++){const ve=te(Y[oe],G[oe],ye);J(ve.x,ve.y,h+U)}for(let oe=0,Ee=A.length;oe<Ee;oe++){const ve=A[oe];fe=Z[oe];for(let Oe=0,Te=ve.length;Oe<Te;Oe++){const D=te(ve[Oe],fe[Oe],ye);x?J(D.x,D.y+v[d-1].y,v[d-1].x+U):J(D.x,D.y,h+U)}}}I(),B();function I(){const W=r.length/3;if(f){let ee=0,U=Q*ee;for(let ye=0;ye<F;ye++){const oe=z[ye];he(oe[2]+U,oe[1]+U,oe[0]+U)}ee=d+p*2,U=Q*ee;for(let ye=0;ye<F;ye++){const oe=z[ye];he(oe[0]+U,oe[1]+U,oe[2]+U)}}else{for(let ee=0;ee<F;ee++){const U=z[ee];he(U[2],U[1],U[0])}for(let ee=0;ee<F;ee++){const U=z[ee];he(U[0]+Q*d,U[1]+Q*d,U[2]+Q*d)}}i.addGroup(W,r.length/3-W,0)}function B(){const W=r.length/3;let ee=0;K(Y,ee),ee+=Y.length;for(let U=0,ye=A.length;U<ye;U++){const oe=A[U];K(oe,ee),ee+=oe.length}i.addGroup(W,r.length/3-W,1)}function K(W,ee){let U=W.length;for(;--U>=0;){const ye=U;let oe=U-1;oe<0&&(oe=W.length-1);for(let Ee=0,ve=d+p*2;Ee<ve;Ee++){const Oe=Q*Ee,Te=Q*(Ee+1),D=ee+ye+Oe,b=ee+oe+Oe,$=ee+oe+Te,le=ee+ye+Te;k(D,b,$,le)}}}function J(W,ee,U){l.push(W),l.push(ee),l.push(U)}function he(W,ee,U){ie(W),ie(ee),ie(U);const ye=r.length/3,oe=g.generateTopUV(i,r,ye-3,ye-2,ye-1);se(oe[0]),se(oe[1]),se(oe[2])}function k(W,ee,U,ye){ie(W),ie(ee),ie(ye),ie(ee),ie(U),ie(ye);const oe=r.length/3,Ee=g.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);se(Ee[0]),se(Ee[1]),se(Ee[3]),se(Ee[1]),se(Ee[2]),se(Ee[3])}function ie(W){r.push(l[W*3+0]),r.push(l[W*3+1]),r.push(l[W*3+2])}function se(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Wb(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=n[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new oh[r.type]().fromJSON(r)),new kc(i,e.options)}}const Gb={generateTopUV:function(t,e,n,i,r){const s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],d=e[r*3+1];return[new Me(s,a),new Me(o,l),new Me(c,d)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],d=e[i*3+1],h=e[i*3+2],f=e[r*3],m=e[r*3+1],y=e[r*3+2],M=e[s*3],p=e[s*3+1],u=e[s*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-h),new Me(f,1-y),new Me(M,1-u)]:[new Me(o,1-l),new Me(d,1-h),new Me(m,1-y),new Me(p,1-u)]}};function Wb(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class Lp extends Pp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Lp(e.radius,e.detail)}}class Np extends pn{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let h=e;const f=(n-e)/r,m=new O,y=new Me;for(let M=0;M<=r;M++){for(let p=0;p<=i;p++){const u=s+p/i*a;m.x=h*Math.cos(u),m.y=h*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/n+1)/2,y.y=(m.y/n+1)/2,d.push(y.x,y.y)}h+=f}for(let M=0;M<r;M++){const p=M*(i+1);for(let u=0;u<i;u++){const g=u+p,v=g,x=g+i+1,R=g+i+2,w=g+1;o.push(v,x,w),o.push(x,R,w)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Np(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ip extends pn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new O,f=new O,m=[],y=[],M=[],p=[];for(let u=0;u<=i;u++){const g=[],v=u/i;let x=0;u===0&&a===0?x=.5/n:u===i&&l===Math.PI&&(x=-.5/n);for(let R=0;R<=n;R++){const w=R/n;h.x=-e*Math.cos(r+w*s)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(r+w*s)*Math.sin(a+v*o),y.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),p.push(w+x,1-v),g.push(c++)}d.push(g)}for(let u=0;u<i;u++)for(let g=0;g<n;g++){const v=d[u][g+1],x=d[u][g],R=d[u+1][g],w=d[u+1][g+1];(u!==0||a>0)&&m.push(v,x,w),(u!==i-1||l<Math.PI)&&m.push(x,R,w)}this.setIndex(m),this.setAttribute("position",new Tt(y,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ip(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cu extends pn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],l=[],c=[],d=new O,h=new O,f=new O;for(let m=0;m<=i;m++)for(let y=0;y<=r;y++){const M=y/r*s,p=m/i*Math.PI*2;h.x=(e+n*Math.cos(p))*Math.cos(M),h.y=(e+n*Math.cos(p))*Math.sin(M),h.z=n*Math.sin(p),o.push(h.x,h.y,h.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(y/r),c.push(m/i)}for(let m=1;m<=i;m++)for(let y=1;y<=r;y++){const M=(r+1)*m+y-1,p=(r+1)*(m-1)+y-1,u=(r+1)*(m-1)+y,g=(r+1)*m+y;a.push(M,p,g),a.push(p,u,g)}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vn extends $o{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ex,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uu extends $t{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class jb extends uu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const vd=new Et,sg=new O,ag=new O;class Rx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ep,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;sg.setFromMatrixPosition(e.matrixWorld),n.position.copy(sg),ag.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ag),n.updateMatrixWorld(),vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const og=new Et,Va=new O,yd=new O;class Xb extends Rx{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Va.setFromMatrixPosition(e.matrixWorld),i.position.copy(Va),yd.copy(i.position),yd.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(yd),i.updateMatrixWorld(),r.makeTranslation(-Va.x,-Va.y,-Va.z),og.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(og)}}class Px extends uu{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Xb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class qb extends Rx{constructor(){super(new px(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ss extends uu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new qb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Lx extends uu{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Yb extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Nx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=lg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function lg(){return performance.now()}class $b extends fb{constructor(e,n,i=1){super(e,n),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const n=super.clone(e);return n.meshPerAttribute=this.meshPerAttribute,n}toJSON(e){const n=super.toJSON(e);return n.isInstancedInterleavedBuffer=!0,n.meshPerAttribute=this.meshPerAttribute,n}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pp);function Zb(t,e,n,i){if(t<e)return null;const r=i?Math.min(t-e,n/2,32):0;return t+n-r}function cg(t,e,n,i,r,s,a){const o=t.find(d=>d.id===e)?.team,l=t.filter(d=>d.id!==e&&!d.isBot&&!d.reconnecting&&d.alive&&(n==="ffa"||d.team!==o));if(i&&i!=="detected_person")return l.find(d=>d.id===i);if(!Number.isFinite(r))return;let c;for(const d of l){if(!Number.isFinite(d.seenAt)||s-d.seenAt>1600)continue;const h=Math.abs((r-d.compass+360)%360-180);h<=a&&(c=d,a=h)}return c}function dr(t){t.removeFromParent();const e=new Set;t.traverse(n=>{n.geometry&&e.add(n.geometry),Array.isArray(n.material)?n.material.forEach(i=>e.add(i)):n.material&&e.add(n.material)}),e.forEach(n=>n.dispose())}const Ga=new O;function zn(t,e,n,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Ga.copy(e),Ga[i]=0,Ga.normalize();const c=.5*a/(a+o),d=1-Ga.angleTo(t)/l;return Math.sign(Ga[n])===1?d*c:o/(a+o)+c+c*(1-d)}class go extends oi{constructor(e=1,n=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,n/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new O,l=new O,c=new O(e,n,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,y=new O,M=.5/r;for(let p=0,u=0;p<d.length;p+=3,u+=2)switch(o.fromArray(d,p),l.copy(o),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),d[p+0]=c.x*Math.sign(o.x)+l.x*s,d[p+1]=c.y*Math.sign(o.y)+l.y*s,d[p+2]=c.z*Math.sign(o.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/m)){case 0:y.set(1,0,0),f[u+0]=zn(y,l,"z","y",s,i),f[u+1]=1-zn(y,l,"y","z",s,n);break;case 1:y.set(-1,0,0),f[u+0]=1-zn(y,l,"z","y",s,i),f[u+1]=1-zn(y,l,"y","z",s,n);break;case 2:y.set(0,1,0),f[u+0]=1-zn(y,l,"x","z",s,e),f[u+1]=zn(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),f[u+0]=1-zn(y,l,"x","z",s,e),f[u+1]=1-zn(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),f[u+0]=1-zn(y,l,"x","y",s,e),f[u+1]=1-zn(y,l,"y","x",s,n);break;case 5:y.set(0,0,-1),f[u+0]=zn(y,l,"x","y",s,e),f[u+1]=1-zn(y,l,"y","x",s,n);break}}}function Ix(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,l=new pn;let c=0;for(let d=0;d<t.length;++d){const h=t[d];let f=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m])}if(e){let m;if(n)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,d),c+=m}}if(n){let d=0;const h=[];for(let f=0;f<t.length;++f){const m=t[f].index;for(let y=0;y<m.count;++y)h.push(m.getX(y)+d);d+=t[f].attributes.position.count}l.setIndex(h)}for(const d in s){const h=ug(s[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(const d in a){const h=a[d][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<h;++f){const m=[];for(let M=0;M<a[d].length;++M)m.push(a[d][M][f]);const y=ug(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(y)}}return l}function ug(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const d=t[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=d.itemSize),n!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*n}const a=new e(s),o=new wn(a,n,i);let l=0;for(let c=0;c<t.length;++c){const d=t[c];if(d.isInterleavedBufferAttribute){const h=l/n;for(let f=0,m=d.count;f<m;f++)for(let y=0;y<n;y++){const M=d.getComponent(f,y);o.setComponent(f+h,y,M)}}else a.set(d.array,l);l+=d.count*n}return r!==void 0&&(o.gpuType=r),o}let vi;function Kb(){if(vi)return vi;const t=256,e=new Uint8Array(t*t*4);let n=93021;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<e.length;r+=4)e[r]=i()*255,e[r+2]=i()*255,e[r+3]=255;for(let r=0;r<490;r++){const s=i()*t,a=i()*t,o=4+i()*48,l=(i()-.5)*(r%7===0?1:.16);for(let c=0;c<o;c++){const d=((Math.floor(a+c*l)&255)*t+(Math.floor(s+c)&255))*4;e[d+1]=Math.sin(Math.PI*c/o)*i()*240}}return vi=new _x(e,t,t,Ln),vi.wrapS=vi.wrapT=Uo,vi.minFilter=TE,vi.magFilter=jn,vi.generateMipmaps=!0,vi.needsUpdate=!0,vi}function xi(t,e,n,i=1){const r=new vn({color:t,metalness:e,roughness:n});return r.onBeforeCompile=s=>{s.uniforms.finishMap={value:Kb()},s.uniforms.abrade={value:i};const a=`varying vec3 propPos; varying vec3 propN; varying float edgeLight;
`;s.vertexShader=a+`attribute float bevel;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
propPos=position; propN=normal; edgeLight=bevel;`),s.fragmentShader=a+`uniform sampler2D finishMap; uniform float abrade;
`+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 finishUV = vec2(propPos.z + 0.73*propPos.x, propPos.y + 0.59*propPos.x);
        vec3 grit = texture2D(finishMap, finishUV * 2.3).rgb;
        float patches = texture2D(finishMap, finishUV * 0.095).b;
        float worn = abrade*(grit.g*.23+edgeLight*(.13+patches*.57));
        float occlusion = .78+.22*smoothstep(-.8,.3,propN.y);
        diffuseColor.rgb *= occlusion*(.77+.26*grit.r+.2*patches);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.41,.416,.414), clamp(worn*.50,0.,.68));
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+.17*(grit.r-.5)+.12*(patches-.5)-.15*worn,.18,.95);
      `).replace("#include <opaque_fragment>",`
        vec3 viewDir=normalize(vViewPosition);
        vec3 r=reflect(-viewDir,normal);
        float edge=pow(1.-clamp(dot(normal,viewDir),0.,1.),4.);
        float sky=smoothstep(-.22,.48,r.y);
        float strip=smoothstep(.68,.99,dot(r,normalize(vec3(-.3,.75,.43))));
        float back=smoothstep(.78,.985,dot(r,normalize(vec3(.18,.52,-.83))));
        float glint=smoothstep(.83,.997,dot(r,normalize(vec3(.75,.18,.78))));
        vec3 lit=vec3(.12,.135,.15)+sky*vec3(.39,.44,.5)+
                 vec3(1.,.94,.82)*strip*1.8+vec3(.86,.93,1.)*back*2.+vec3(.82,.89,1.)*glint;
        vec3 f0=mix(vec3(.032), diffuseColor.rgb, metalnessFactor);
        outgoingLight += occlusion*(lit*(f0+.17*edge)*(1.-.55*roughnessFactor)
          + diffuseColor.rgb*metalnessFactor*.48);
        #include <opaque_fragment>
      `)},r}const xd=new Map;function Jb(t){if(typeof document>"u")return null;if(!xd.has(t)){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.fillStyle="white",n.font="900 60px sans-serif",n.fillText(t,6,59,398),n.fillRect(8,71,492,4),n.font="bold 28px monospace",n.fillText("LW  /  SERIES 04",8,109);for(let r=0;r<28;r++)n.fillRect(330+r*6,85,1+r*r%5,28);for(let r=0;r<3;r++){n.beginPath();const s=418+r*26;n.moveTo(s,58),n.lineTo(s+15,58),n.lineTo(s+26,15),n.lineTo(s+11,15),n.fill()}const i=new Sx(e);i.anisotropy=4,xd.set(t,i)}return new fi({map:xd.get(t),color:13290180,transparent:!0,opacity:.78,depthWrite:!1,toneMapped:!1})}function Qb(){const t=xi(883612,.6,.26,.46),e=t.onBeforeCompile;return t.customProgramCacheKey=()=>"ion-enamel",t.onBeforeCompile=n=>{e(n),n.fragmentShader=n.fragmentShader.replace("float worn =",`
      vec2 p = vec2(propPos.z+.31*propPos.y, propPos.y+.65*propPos.x*abs(propN.y));
      float u = p.x + .61*p.y;
      float swirl = p.y+.046*sin(p.x*19.)+.021*sin(36.*p.x+7.*p.y);
      float crest = .5+.5*sin(22.*swirl+9.*p.x);
      float contour = abs(fract(63.*swirl+1.6*p.x)-.5);
      float fine = (1.-smoothstep(.018,.09,contour))*(1.-smoothstep(.09,.42,fwidth(63.*swirl)));
      vec3 enamel=mix(vec3(.004,.016,.053),vec3(.006,.39,.57),pow(crest,1.9));
      enamel+=fine*vec3(.18,.53,.68);
      float band=mod(u+.156,.307);
      float gold=step(.013,band)*step(band,.043)+step(.049,band)*step(band,.052);
      enamel=mix(enamel,vec3(.95,.315,.023),gold);
      enamel=mix(enamel,vec3(.77,.865,.86),step(.058,band)*step(band,.068));
      diffuseColor.rgb=enamel;
      float worn =`).replace("#include <opaque_fragment>",`
        outgoingLight += vec3(.026,.32,.49)*edge*(.5+.5*sin(17.*u))+vec3(.025,.05,.08)*fine;
        #include <opaque_fragment>`)},t}let yi;function e3(){if(!yi){const e=new Uint8Array(262144);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const r=((i>>2)+(n>>2))%2,s=.5+.5*Math.cos(Math.PI*.5*(r?n:i)),a=i%64<2||n%64<2?-.14:0,o=.5+.5*Math.sin(i*15+n*n*.1),l=.79+.21*s+a+.115*o;e.set([l*216,l*222,l*224,255],(n*256+i)*4)}yi=new _x(e,256,256,Ln),yi.wrapS=yi.wrapT=Uo,yi.minFilter=vr,yi.magFilter=jn,yi.generateMipmaps=!0,yi.anisotropy=4,yi.needsUpdate=!0}return new vn({vertexColors:!0,map:yi,roughness:.84})}function Dx(t,e="standard",n={}){const i=Wi[e]||Wi.standard,r=i===Wi.standard,s={onyx:6844016,arx:4277568,smg:5590595,shotgun:3619904,flux:9730393,prism:6515554,rpg90:6646100},a=e==="ion",o=a?Qb():xi(r?s[t]:i.primary,i.metalness,.1+i.roughness*.77),l=xi(r?2369066:i.secondary,.45,.51,.73),c=xi(1513753,.08,.83,.24),d=xi(7830395,.86,.31),h=xi(4408906,.7,.36),f=xi(526601,.05,.94,0),m=xi(r?12420163:i.accent,.64,.39),y=xi(9315611,.23,.53),M=xi(r?t==="onyx"?5847083:3289908:i.secondary,.14,.62,.46),p=new fi({toneMapped:!1,color:r?16737335:i.emissive}),u=new xn;u.name="weapon_"+t;const g=new Map,v=Math.PI/2,{muzzle:x=0,barrel:R=0,magWell:w=0,grip:T=0,trigger:L=0,scope:E=0}=n;function S(k,ie,se,W,ee,U=0,ye=0,oe=0,Ee=!1){k.index&&(k=k.toNonIndexed());const ve=k.attributes.normal,Oe=new Float32Array(ve.count);if(Ee)for(let Te=0;Te<Oe.length;Te++){const D=Math.max(Math.abs(ve.getX(Te)),Math.abs(ve.getY(Te)),Math.abs(ve.getZ(Te)));Oe[Te]=Math.min(1,(1-D)*4)*.57}k.setAttribute("bevel",new wn(Oe,1)),k.applyMatrix4(new Et().makeRotationFromEuler(new di(U,ye,oe))),k.translate(se,W,ee).scale(.01,.01,.01),g.has(ie)||g.set(ie,[]),g.get(ie).push(k)}function A(k,ie,se,W,ee,U,ye,oe=0,Ee=0){S(oe?new go(ee,U,ye,1,oe):new oi(ee,U,ye),k,ie,se,W,Ee,0,0,!!oe)}function H(k,ie,se,W=.32,ee=0){const U=new ch(se.map(([oe,Ee])=>new Me(oe,Ee))),ye=new kc(U,{depth:ie-2*W,bevelSize:W,bevelThickness:W,bevelSegments:1,steps:1,bevelEnabled:W>0});ye.translate(0,0,W-ie/2).rotateY(-v),S(ye,k,ee,0,0,0,0,0,!0)}const z=(k,ie,se,W,ee,U=24,ye=0)=>S(new Nt(ie,ie,ee,U),k,ye,se,W,v),Y=k=>{k(-1),k(1)};function te(k,ie,se,W=.65){Y(ee=>{S(new Nt(W,W,.28,14),f,ee*k,ie,se,0,0,v),S(new Nt(W*.79,W*.79,.34,12),h,ee*(k+.07),ie,se,0,0,v),S(new Nt(W*.43,W*.43,.08,6),f,ee*(k+.25),ie,se,0,0,v)})}const Q=Jb(Pt[t].name);function F(k,ie,se,W){Q&&Y(ee=>S(new Ir(W,W/4),Q,ee*k,ie,se,0,ee*v))}function N(k,ie,se,W,ee){A(l,0,W-.46,(ie+se)/2,ee-.65,.94,se-ie,.17);for(let U=ie+.73;U<se;U+=1.95)A(k,0,W+.17,U,ee,.8,1.17,.16)}function G(k,ie){const se=[[k-5,-4],[k+4,-4],[k+4,-9],[k+8,-ie+2],[k+8,-ie],[k-1,-ie],[k-2,-ie+3],[k-4,-14],[k-6,-10]];H(l,7.8,se,.62),Y(W=>{H(M,.85,[[k-3,-8],[k+2.7,-9],[k+6.5,-ie+1.3],[k-.3,-ie+1.4],[k-2.4,-14]],.18,W*3.97);for(let ee=0;ee<8+T;ee++)A(c,W*4.45,-12-ee*1.14,k+.68+ee*.4,.26,.46,5.6,.1,-.13)}),te(4.42,-10.1,k,.67),A(c,0,-ie,k+3.5,8.5,1.8+T*.45,10,.49),H(l,2.5,[[k-18,-4],[k-17,-10],[k-15,-12],[k-4,-12],[k-4,-11],[k-14,-11],[k-16,-9],[k-17,-4]],.19),H(L?m:h,1.4,[[k-10,-4],[k-10,-7],[k-12,-9.5],[k-10.3,-9],[k-8.6,-7],[k-8.6,-4]],.14)}function Z(k,ie,se){const W=ie+w*2,ee=[[k-5,-6],[k+5,-6],[k+4,-W*.54],[k+4+se,-W],[k-6+se,-W+1],[k-6,-W*.54]];H(l,6.3,ee,.43),Y(U=>{for(let ye=-1;ye<=1;ye++){const oe=k+ye*2.36;H(c,.42,[[oe-.7,-11],[oe+.68,-11],[oe+.5+se,-W+2],[oe-1.1+se,-W+2]],.09,U*3.22)}}),A(c,0,-W+.4,k-1+se,7.4,2.25,11.8,.46,-.09),A(h,0,-W+1.2,k-1+se,7.55,.38,11.5,.08,-.09)}function fe(k,ie){z(l,3.6,2,(22+k)/2,k-22,16),ie?(A(l,0,-3.2,(k+21)/2,3.3,2,k-20,.41,-.095),H(l,6,[[k-9,5],[k,5],[k,-11],[k-3,-10],[k-6,0],[k-9,1]])):(H(M,8.6,[[k-24,4],[k-19,6],[k-2,6],[k,3],[k,-12],[k-4,-11],[k-19,-3],[k-24,-2]],.73),Y(se=>H(c,.69,[[k-17,1],[k-3,1],[k-3,-7]],.21,4.39*se)),A(l,0,5.6,k-11,9.5,2.4,21,.84),te(4.54,2.6,k-4)),A(c,0,-3,k+.8,8.7,18.8,2.6,.79);for(let se=0;se<10;se++)A(l,0,4.5-se*1.65,k+2.1,7.4,.67,.49,.1)}function j(k,ie,se){H(o,9.8,[[ie,se-1],[ie+3,se],[k-3,se],[k,se-3],[k,-2.5],[k-4,-5.8],[3,-5.8],[-1,-9],[ie+4,-8],[ie,-4]],.65),Y(W=>{H(l,1,[[ie+1,se-1.5],[k-3,se-1.5],[k-4,se-2.9],[ie+2,se-2.9]],.14,W*4.94),H(h,.79,[[ie+1,-2],[k-3,-2],[k-6,-4.9],[1,-5],[-2,-7.5],[ie+2,-7]],.14,W*4.94),A(f,W*5.02,2,9,.6,3.55,12,.29),A(h,W*5.36,2.1,10,.25,2.73,9,.12),A(l,W*5.88,2.1,14,1.15,1.84,2.3,.26);for(let ee=0;ee<4;ee++)A(l,W*5.05,1.6,k-2-ee*1.04,.41,4,.49,.1,-.23)});for(const W of[ie+2,2,k-3])te(5.29,-3.44,W,.69);F(5.04,1.58,(ie+2)*.5,Math.min(13,-ie-1)),H(l,10.25,[[k-1.7,se-.2],[k+1,se-2.6],[k+1,-2],[k-1.7,-4]],.29),A(l,0,1.5,k+1.1,7.7,6.2,1.07,.47),A(h,0,1.6,k+1.7,5.9,3.9,.42,.19),A(f,0,1.6,k+1.95,4.7,2.55,.13);for(const W of[-3.5,3.5])z(d,.48,3.6,k+1.64,.32,10,W)}function C(k,ie,se,W,ee=6.7){H(W,se,[[k,ee-1.6],[k+2,ee],[ie,ee],[ie,-4.5],[k+3,-4.5],[k,-2]],.84);const U=Math.floor((ie-k-3)/4.8);Y(ye=>{for(let oe=0;oe<U;oe++){const Ee=k+4+oe*4.8;for(const ve of[ee-2.36,-.56])A(h,ye*se/2,ve,Ee,.38,2.14,3.95,.18),A(f,ye*(se/2+.16),ve,Ee,.35,1.53,3.57,.17),a&&A(p,ye*(se/2+.35),ve-.39,Ee,.07,.21,2.83,.04)}A(l,ye*(se/2-.22),-2.9,(k+ie)/2,.9,.79,ie-k-6,.16)});for(const ye of[k+1.6,ie-1])te(se/2+.04,1.54,ye);N(l,k+1,ie,ee+.84,4.5),A(c,0,-4.72,(k+ie)/2,se*.72,1.16,ie-k-4,.31),T&&A(M,0,-7-T,-26,5.1,5+T*3,6,1,-.31)}const I=R*4;let B,K,J=6;if(t==="onyx"){K=9.5,B=-46-I,G(18,26),H(o,8.8,[[-11,7],[13,7],[18,9],[22,8],[19,5],[23,2],[22,-7],[14,-8],[8,-5],[-8,-5],[-11,-2]],.62),H(o,7.1,[[B,6.8],[B+2,8],[-9,8],[-9,-3.1],[B+5,-3.1],[B,-.6]],.5),A(l,0,8.49,(B-10)/2,5.3,1.25,-B-9,.28),Y(k=>{A(h,k*3.58,2.4,(B-11)/2,.38,3.94,-B-14,.17);for(let ie=0;ie<5;ie++)A(f,k*3.65,5.8,B+3+ie*3,.46,1.65,1.7,.22,.27)}),F(3.89,2.4,-26,12),z(l,6.83,.85,1,17,40),z(h,6.68,.85,.91,15.2,40);for(let k=0;k<9;k++){const ie=k*Math.PI*2/9;S(new Nt(1.46,1.46,11.5,12),l,5.59*Math.sin(ie),.85+5.59*Math.cos(ie),-.4,v),z(m,.93,.85+4.81*Math.cos(ie),9.65,.4,16,4.81*Math.sin(ie))}for(const k of[-7,8])z(d,6.86,.85,k,.37);for(const k of[12,17])te(4.46,-1,k,.84);for(let k=0;k<6;k++)A(l,0,4.1,13.5+k*1.04,9.15,5,.43,.12,-.28);A(l,0,7.66,5,5,2.9,27,.45),J=15,A(c,0,-26,21,8.3,1+w*.64,10,.34),T&&A(M,0,-4,-21,6,2+T,13,.45)}else if(t==="rpg90"){K=13,B=-76-I,z(o,8.65,2,-8,93+I,36);for(const k of[-48-I/2,-31,-17,12,27,36])z(l,9.1,2,k,2.45,36),z(h,9.27,2,k+.77,.38,36);z(M,9.05,2,20,12,32),S(new Nt(11,9,9,32),l,0,2,42,v),S(new Nt(8.2,1.6,19,32),M,0,2,B+9.5,v),z(m,7.99,2,B+18.5,.84),z(l,8,2,B+21,7+I,32),G(-1,24),A(l,0,11,0,6,3.3,34,.49),A(l,0,-9,-26,6,11+T*3,7,.81),A(l,0,-6,16,10,4+w,21,.69),Y(k=>A(l,k*8.45,2,-3,1.65,6.1,21,.6)),F(9.32,2,-3,16)}else if(t==="shotgun"){B=-61-I,K=11,j(23,-14,9),G(13,22),H(M,10.8,[[20,7],[43,7],[48,4],[47,-12],[39,-10],[20,-4]],.86),A(c,0,-3,47.8,11,19,3,.8),z(l,3.2,3,B/2,-B),z(h,2.62,-3,B/2+2,-B-5),C(B+11,-14,10.6,l,7);for(let k=0;k<9;k++)A(M,0,-3,-20-2.4*k,11.1,6.1,1.36,.54);Y(k=>A(l,k*5.45,-.1,30,1.1,9.7,19,.48));for(let k=0;k<4+w;k++){const ie=22+k*3.3;S(new Nt(1.48,1.48,8.2,14),y,-6.8,-.4,ie),S(new Nt(1.51,1.51,1.6,14),m,-6.8,4.1,ie),A(l,-7.9,.36,ie,1.1,2.4,3,.18)}N(l,-14,23,10,5)}else{const k=t==="smg"||t==="flux";if(B=-({arx:71,smg:48,flux:43,prism:78}[t]+I),K=10,j(22,-15,8.2),G(t==="arx"?18:14.4,k?22:24),Z(t==="flux"?-7:-8,t==="smg"?32:t==="prism"?19:25,t==="smg"?-5:-2.7),H(o,8.4,[[-15,-4],[-1,-4],[-2,-11],[-14,-11]],.36),te(4.31,-8.5,-11,.51),t!=="flux")fe(t==="prism"?53:k?42:48,k);else{A(c,0,.2,24,9.2,10.6,2.5,1.04),A(l,0,.7,25.23,7.55,6.02,.54,.26),A(f,0,.7,25.47,6.6,5,.16,.08);for(let se=0;se<3;se++)A(se===1?m:h,0,-2.88-se*.67,25.32,5.75,.28,.35,.08);for(const se of[-3.77,3.77]){A(p,se,.7,25.32,.18,3.9,.34,.07);for(const W of[-3.9,4.22])z(d,.26,W,25.34,.21,10,se)}Y(se=>{H(o,1.07,[[13,7.85],[19,7.85],[23.66,4.5],[23.66,-3.75],[21.2,-4.3],[19.1,3],[11,3.7]],.23,se*5.2),A(p,se*5.84,4.87,16.62,.25,.36,6.8,.08);for(let W=0;W<4;W++)A(l,se*5.84,1.11-W*.95,21.77,.24,.4,2.3,.12,-.23)}),te(5.61,5.97,19.22,.53),A(m,0,-9.51,-7,9,1.28,13.2,.32);for(let se=0;se<5;se++)A(p,0,-12.6-se*1.82,-9,6.72,.46,4.91,.16);z(m,2.52,3,B+4.3,1.33),z(p,2.52,3,B+3.31,.45)}if(z(l,2.35,3,(B-14)/2,-B-14),C(B+(k?6:13),-15,k?9.7:10.7,t==="smg"?M:o,8.2),N(h,-15,19,9.09,4.8),t==="prism"&&(z(h,3.37,3,B+7,11),Y(se=>A(M,se*5.49,1,-43,1.1,6.4,20,.47))),t==="flux"||t==="prism")for(let se=0;se<3;se++)A(se===0?p:m,0,1,-20-se*2,11.52,2.55,.89,.13,.3)}if(t!=="rpg90"||x){const k=(t==="shotgun"?3.46:2.85)+x*.42,ie=3.6+x*4.7;z(l,k,3,B-ie/2+.9,ie),z(h,k+.16,3,B+.31,.91),z(d,k+.05,3,B-ie+1.26,.34),z(f,k*.8,3,B-ie+.83,.23);for(let se=0;se<1+x;se++)z(c,k+.11,3,B-se*2.2-.66,.48);B-=ie}const he=Math.max(E,["arx","shotgun","prism","rpg90"].includes(t)?1:0);if(he){const k=5+he*2;A(l,0,K+1,J,9.8,2.85,14+he,.53),A(h,0,K+2.56,J,9.1,1.26,13,.42);const ie=K+6.97,se=[[-5,-4.5],[-5,2.25],[-3.2,4.76],[3.2,4.76],[5,2.25],[5,-4.5]],W=new ch(se.map(([ye,oe])=>new Me(ye,oe)));W.holes.push(new lh(se.map(([ye,oe])=>new Me(ye*.765,oe*.765))));const ee=new kc(W,{depth:k,bevelThickness:.22,bevelSize:.19,bevelSegments:1});S(ee,l,0,ie,J-k/2);const U=new fi({color:6067090,transparent:!0,opacity:.17,side:Gn,depthWrite:!1});S(new Ir(7.55,6.6),U,0,ie,J),S(new Np(.35,.49,24),p,0,ie,J+.22),Y(ye=>{for(let oe=0;oe<3;oe++)A(h,ye*5.12,ie-1,J+1.7-oe*1.7,.48,4,.65,.19);S(new Nt(1.33,1.33,1.88,20),l,5.5*ye,K+1.64,J+4,0,0,v)}),A(he>1?m:h,0,ie+5,J,4.4,.6,3,.17)}else A(l,0,K+.14,J,7.83,1.25,5,.31),Y(k=>{A(l,2.63*k,K+1.37,J,2.6,3.15,4,.44),z(p,.44,K+1.83,J+2.04,.22,12,k*2.49)}),A(l,0,K-.31,B+9,1.57,6.6,2.86,.27),z(p,.45,K+2.46,B+10.5,.27,10);for(const[k,ie]of g){const se=Ix(ie);u.add(new at(se,k)),ie.forEach(W=>W.dispose())}return u.userData={weaponId:t,muzzlePoint:new O(0,.03,B*.01),adsOffset:new O(0,-(K+(he?6.97:3.48))*.01,.18)},u}const dg={whole:{pos:[.65,.18,.92],target:[-.04,0,0]},muzzle:{pos:[.34,.1,-.45],target:[0,.03,-.58]},barrel:{pos:[.44,.11,-.22],target:[0,.02,-.35]},scope:{pos:[.32,.24,.2],target:[0,.14,-.02]},trigger:{pos:[.34,-.02,.24],target:[0,-.06,.1]},magWell:{pos:[.38,-.12,.16],target:[0,-.12,-.04]},grip:{pos:[.38,-.12,-.1],target:[0,-.1,-.24]}};function Ux({weaponId:t="arx",finishId:e="standard",upgrades:n={},focusSlot:i="whole",interactive:r=!0,autoSpin:s=!1,lowPower:a=!1,reduceMotion:o=!1,className:l="",style:c={}}){const d=pe.useRef(null),h=pe.useRef(null),f=pe.useRef({rotY:Math.PI+.32,rotX:.06,targetRotY:Math.PI+.32,targetRotX:.06,dragging:!1,lastX:0,lastY:0,focusSlot:i});f.current.focusSlot=i,pe.useEffect(()=>{const p=d.current;if(!p)return;const u=p.clientWidth||500,g=p.clientHeight||300,v=new Tp({alpha:!0,antialias:!0});v.setPixelRatio(Math.min(window.devicePixelRatio||1,a?1:2)),v.setSize(u,g),v.toneMapping=ru,v.toneMappingExposure=1.25,p.innerHTML="",p.appendChild(v.domElement);const x=new Ap,R=new cn(36,u/g,.05,30);R.position.set(1.22,.16,.42);const w=new O(0,0,0);x.add(new Lx(14412542,1.15));const T=new ss(16774379,2.65);T.position.set(2.8,3.2,2.2),x.add(T);const L=new ss(8387071,3.45);L.position.set(-2.5,1.5,-2.5),x.add(L);const E=new ss(16757346,1.06);E.position.set(1.5,-1,2),x.add(E);const S=new xn,A=Dx(t,e,n);S.add(A),x.add(S);const H=t==="onyx"?1.28:t==="rpg90"?.88:1.05;S.scale.setScalar(H);const z=new Ma().setFromObject(A),Y=z.getCenter(new O),te=z.getSize(new O).multiplyScalar(H),Q=A.userData.muzzlePoint.z,F={muzzle:Q+.035,barrel:Q*.64,scope:0,trigger:.08,grip:t==="onyx"?.21:.15,magWell:t==="onyx"?.06:-.07},N=new O,G=new O;let Z=0,fe=-1/0;const j=o||window.matchMedia("(prefers-reduced-motion: reduce)").matches,C=new Nx;let I=!0;const B=()=>{Z||(Z=requestAnimationFrame(K))};h.current=B;const K=()=>{Z=0;const he=performance.now();if(!f.current.dragging&&he-fe<(a?48:22))return B();fe=he;const k=Math.min(.07,C.getDelta()),ie=C.elapsedTime,se=f.current;s&&!j&&!se.dragging&&(se.targetRotY+=k*.117*Math.cos(ie*.49),T.position.z=1.7+Math.sin(ie*.94)*2.3);const W=j?1:1-Math.exp(-k*6);se.rotY+=(se.targetRotY-se.rotY)*W,se.rotX+=(se.targetRotX-se.rotX)*W,S.rotation.y=se.rotY,S.rotation.x=se.rotX+(s?-.18:-.08),S.position.y=j?0:Math.sin(ie*1.6)*.012;const ee=dg[se.focusSlot]||dg.whole;if(se.focusSlot==="whole"){const ye=Math.max(te.y,te.z/R.aspect)*(s?2.07:1.89);G.copy(Y).multiplyScalar(H).applyQuaternion(S.quaternion),N.set(1,.23,-.13).setLength(ye).add(G)}else G.set(0,ee.target[1],F[se.focusSlot]??0).multiplyScalar(H).applyQuaternion(S.quaternion),N.set(.55,.11,-.14).add(G);const U=I||j?1:1-Math.exp(-k*9);I=!1,R.position.lerp(N,U),w.lerp(G,U),R.lookAt(w),v.render(x,R),(s&&!j||Math.abs(se.rotY-se.targetRotY)+Math.abs(se.rotX-se.targetRotX)>2e-4||R.position.distanceToSquared(N)>1e-8||w.distanceToSquared(G)>1e-8)&&B()};K();const J=()=>{if(!p)return;const he=p.clientWidth||500,k=p.clientHeight||300;R.aspect=he/k,R.updateProjectionMatrix(),v.setSize(he,k),B()};return window.addEventListener("resize",J),()=>{cancelAnimationFrame(Z),window.removeEventListener("resize",J),h.current=null,dr(x),v.dispose(),v.forceContextLoss()}},[t,e,JSON.stringify(n),s,a,o]),pe.useEffect(()=>{h.current?.(),i==="whole"?(f.current.targetRotY=Math.PI+(s?.48:.25),f.current.targetRotX=.05):(f.current.targetRotY=Math.PI+.12,f.current.targetRotX=.04)},[i]);const m=p=>{r&&(p.currentTarget.setPointerCapture?.(p.pointerId),f.current.dragging=!0,f.current.lastX=p.clientX,f.current.lastY=p.clientY)},y=p=>{if(!r||!f.current.dragging)return;h.current?.();const u=p.clientX-f.current.lastX,g=p.clientY-f.current.lastY;f.current.lastX=p.clientX,f.current.lastY=p.clientY,f.current.targetRotY+=u*.012,f.current.targetRotX=Math.max(-.55,Math.min(.55,f.current.targetRotX+g*.008))},M=()=>{f.current.dragging=!1};return _.jsx("div",{ref:d,className:l,style:{width:"100%",height:"100%",touchAction:"none",cursor:r?"grab":"default",...c},onPointerDown:m,onPointerMove:y,onPointerUp:M,onPointerCancel:M,onPointerLeave:M})}const Is=[["dawn","Horizon"],["storm","Ion Storm"],["breakwater","Breakwater"]];function du({title:t,onBack:e,children:n}){return _.jsxs("header",{className:"pagehead",children:[_.jsx("button",{className:"iconBtn","aria-label":"Back",onClick:()=>{We.uiClick(),e()},children:_.jsx(Qc,{})}),_.jsx("strong",{className:"pageTitle",children:t}),_.jsx("div",{className:"toolbar horizontal",children:n})]})}function Dp({items:t,active:e,onChange:n}){return _.jsx("nav",{className:"tabs",children:t.map(([i,r])=>_.jsx("button",{"aria-pressed":i===e,onClick:()=>{We.uiClick(),n(i)},children:r},i))})}function t3({value:t,onChange:e}){return _.jsx("div",{className:"scenes",children:Is.map(([n,i])=>_.jsxs("button",{style:{backgroundImage:"linear-gradient(transparent,#050810d9),url(/"+n+".png)"},"aria-pressed":n===t,onClick:()=>{We.uiClick(),e(n)},children:[n===t&&_.jsx(op,{size:15})," ",i]},n))})}function kx({profile:t}){return _.jsxs("span",{className:"funds",children:[_.jsx("i",{className:"lw-lbucks-coin",children:"L"}),t.lbucks.toLocaleString()]})}function n3({profile:t,onNavigate:e,onCreateSquad:n,onPreferences:i,notice:r}){const[s,a]=pe.useState(t.settings.mode||"ffa"),[o,l]=pe.useState(!1),[c,d]=pe.useState(""),h=t.equippedWeapon,f=Pt[h],m=tu(t.rating),y=t.weaponUpgrades[h]||{},M=t.weaponFinishes[h]||"standard",{mk:p}=fp(y),{scene:u="dawn",graphics:g,reducedMotion:v}=t.settings,x=Math.max(0,Is.findIndex(E=>E[0]===u)),R=[kS,vS,HS][x],w=window.LightWarsNative&&t.settings.serverUrl==="ws://127.0.0.1:8080",T=E=>()=>{We.uiClick(),e(E)},L=async()=>{We.uiClick(),l(!0);try{await n(s)}catch(E){l(!1),d(E.message)}};return _.jsxs("main",{className:"lw-screen arena home",children:[u==="storm"&&g!=="battery"&&!v&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&_.jsx(YM,{}),_.jsxs("header",{className:"command",children:[_.jsxs("div",{className:"brand",children:[_.jsx("i",{}),"LIGHT WARS ",_.jsx("em",{children:"AR"})]}),_.jsxs("button",{className:"identity",disabled:o,"aria-label":"Player profile",onClick:T("locker"),children:[_.jsx("span",{className:"levelBadge",children:t.level}),_.jsxs("span",{children:[t.callsign,_.jsxs("small",{children:[m.name," · ",t.xp%350," / 350 XP"]}),_.jsx("i",{className:"xpTrack",children:_.jsx("b",{style:{width:100*(t.xp%350)/350+"%"}})})]})]}),_.jsx(kx,{profile:t}),_.jsxs("button",{"aria-label":"Cycle menu scene",className:"sceneCycle",onClick:()=>{We.uiClick(),i({scene:Is[(x+1)%Is.length][0]})},children:[_.jsx(R,{size:17}),Is[x][1],_.jsx("span",{children:Is.map(([E])=>_.jsx("i",{className:E===u?"lit":""},E))})]}),_.jsx("button",{className:"iconBtn",disabled:o,"aria-label":"Settings",onClick:T("settings"),children:_.jsx(PS,{size:20})})]}),_.jsxs("section",{className:"homeStage",children:[_.jsxs("div",{className:"matchPick",children:[_.jsxs("div",{className:"micro signal",children:[w?_.jsx(Ly,{size:15}):_.jsx(Ay,{size:14}),w?"LOCAL MULTIPLAYER":"ONLINE MULTIPLAYER"]}),_.jsx("div",{className:"modeRow",children:["ffa","teams"].map(E=>_.jsxs("button",{disabled:o,"aria-pressed":s===E,onClick:()=>{a(E),i({mode:E}),We.uiClick()},children:[E==="ffa"?_.jsx(lp,{}):_.jsx(OS,{}),_.jsx("span",{children:E==="ffa"?"FREE FOR ALL":"TEAMS"}),_.jsxs("small",{children:[hp,"–",nu," PLAYERS"]})]},E))}),_.jsxs("button",{className:"lw-btn-primary startBtn",disabled:o,onClick:L,children:[o?"CONNECTING…":"CREATE ROOM",_.jsx(qm,{})]}),_.jsxs("button",{className:"joinBtn",disabled:o,onClick:T("join"),children:[_.jsx(cp,{size:18}),"JOIN WITH CODE"]}),_.jsx("small",{role:"status",children:c||r||(w?"Play together on one Wi-Fi network or hotspot.":"Join friends with a four-character code.")})]}),_.jsxs("div",{className:"showcase",children:[_.jsx(Ux,{weaponId:h,finishId:M,upgrades:y,autoSpin:!0,reduceMotion:v,lowPower:g==="battery"}),_.jsxs("button",{className:"equipped",disabled:o,onClick:T("gunsmith"),children:[_.jsxs("small",{className:"micro",children:[Wi[M]?.name,"　/　MK ",p]}),_.jsxs("b",{children:[f.name,_.jsx(qm,{size:20})]})]})]})]}),_.jsx("nav",{className:"dock",children:[["gunsmith",GS,"GUNSMITH"],["locker",SS,"LOCKER"],["supply_drops",oo,"SUPPLY DROPS"],["leaderboard",dp,"LEADERBOARD"]].map(([E,S,A])=>_.jsxs("button",{onClick:T(E),disabled:o,children:[_.jsx(S,{}),A,E==="supply_drops"&&t.supplyDrops.length>0&&_.jsx("b",{children:t.supplyDrops.length})]},E))})]})}function Up(t,e){const n=Uy.includes(t)?t:"onyx",i=Object.prototype.hasOwnProperty.call(Wi,e)?e:"standard";return"/cards/"+n+"-"+i+".webp"}function i3({room:t,notice:e,localPlayerId:n,profile:i,onDuration:r,onToggleArmoryRules:s,onSwitchTeam:a,onSaveShirtColor:o,onStartMatch:l,onLeave:c}){const[d,h]=pe.useState(!1),[f,m]=pe.useState("Starting camera…"),[y,M]=pe.useState(2),[p,u]=pe.useState(i.shirtColor||{h:215,s:.65,v:.65,hex:"#3B82F6"}),g=t?.hostId===n,v=g&&t.barrierRules?YS(t,i):null,x=t.maxPlayers||nu,R=t?.players||[],w=R.length>=5,T=Array.from({length:w?x:Math.min(5,x)},(F,N)=>R[N]||null),L=nt.ws?.port,E=R.filter(F=>F.ready===!1||F.reconnecting),S=!E.length&&t.status==="lobby"&&R.length>=hp&&(t.mode!=="teams"||new Set(R.map(F=>F.team)).size===2);pe.useEffect(()=>{if(!(!L||!g||t.status!=="lobby"))return Ve.startNearbyBeacon({type:"LIGHTWARS_SQUAD",maxPlayers:x,protocol:"lw303",code:t.code,port:L}),()=>Ve.stopNearbyBeacon()},[L,g,t.code,t.status]),pe.useEffect(()=>{if(!d)return;Ve.setCameraActive(!0);let F=0;const N=setInterval(()=>{const G=Ve.hasCameraPermission(),Z=G&&Ve.sampleShirtColor();if(!Z?.hex){F=0,m(G?"Waiting for camera…":"Allow camera access to calibrate");return}m(""),u(Z),F+=1;const fe=Math.max(0,2-Math.floor(F/5));M(fe),F>=10&&(clearInterval(N),Ve.setCameraActive(!1),h(!1),We.upgradeInstall(),Ve.vibrate("kill"),o({...Z,calibrated:!0}))},200);return()=>{clearInterval(N),Ve.setCameraActive(!1)}},[d]);const[A,H]=pe.useState("");pe.useEffect(()=>{if(!A)return;const F=setTimeout(()=>H(""),3e3);return()=>clearTimeout(F)},[A]);const z=async()=>{if(We.uiClick(),Ve.isNative())Ve.shareSquadCode(t.code,L?"":nt.serverUrl);else try{await navigator.clipboard.writeText(t.code),H("Room code copied")}catch{H("Share this code with friends · "+t.code)}};if(d)return _.jsxs("div",{className:"lw-screen-transparent",style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"},children:[_.jsx("div",{style:{width:170,height:170,borderRadius:12,border:"3px dashed #ffbd50",boxShadow:"0 0 0 9999px rgba(10, 18, 34, 0.58)",display:"flex",alignItems:"center",justifyContent:"center"},children:_.jsx("div",{style:{width:42,height:42,borderRadius:"50%",background:p.hex,border:"3px solid #fff"}})}),_.jsxs("div",{className:"lw-chamfer-sm",style:{marginTop:22,background:"rgba(15, 20, 25, 0.92)",padding:"12px 24px",textAlign:"center",border:"1px solid rgba(34,211,238,0.45)"},children:[_.jsx("div",{className:"lw-display",style:{fontSize:18,fontWeight:900,color:"#ffc45b"},children:f||`POINT AT YOUR SHIRT · ${y}S`}),_.jsx("div",{style:{fontSize:11,color:"#CBD5E1",marginTop:4},children:f?"Cancel to play without calibration":`Sampling your shirt color · ${p.hex}`}),_.jsx("button",{className:"lw-btn-dark",style:{marginTop:10,padding:"5px 14px",fontSize:11},onClick:()=>h(!1),children:"CANCEL"})]})]});const Y=[60,180,300,600],te=t.durationSec||180,Q=t.armoryRules==="upgraded";return _.jsxs("div",{className:"lw-screen arena lobby",children:[_.jsxs("header",{className:"pagehead",children:[_.jsx("button",{"aria-label":"Leave room",className:"iconBtn",onClick:c,children:_.jsx(Qc,{})}),_.jsx("strong",{className:"pageTitle",children:"SQUAD ROOM"}),_.jsxs("span",{className:"micro",children:[t.mode==="teams"?"TEAMS":"FREE FOR ALL","　",R.length," / ",x]}),v&&_.jsx("button",{className:"outline restoreSides",onClick:()=>nt.send({type:"restore_sides",sides:v}),children:"RESTORE SIDES"}),_.jsxs("button",{className:"horizontal roomCode",onClick:z,children:[_.jsx("span",{className:"micro",children:"CODE"}),t.code,_.jsx(LS,{size:18})]})]}),_.jsx("section",{className:w?"lineup compact":"lineup",children:T.map((F,N)=>{if(!F)return _.jsxs("button",{className:"invite",onClick:z,children:[_.jsx(AS,{}),_.jsx("span",{children:"INVITE"})]},N);const G=F.id===n,Z=t.mode==="teams"&&i.settings.rememberTeams!==!1&&i.squadMemory?.find(fe=>fe.id===F.playId);return _.jsxs("article",{className:G?"mine":"",children:[_.jsxs("span",{className:"micro",children:[F.reconnecting?"RECONNECTING":F.ready===!1?"IN RESULTS":t.hostId===F.id?"HOST":Z?Z.ally?"PAST ALLY":"PAST RIVAL":"PLAYER "+(N+1),G?" / YOU":""]}),_.jsx("strong",{children:F.callsign}),_.jsx("img",{src:Up(F.weaponId,F.finishId),decoding:"async",alt:""}),(!w||t.mode!=="teams")&&_.jsx("span",{children:Pt[F.weaponId]?.name||"ONYX-7"}),t.mode==="teams"&&_.jsxs("button",{className:"horizontal",disabled:!G,style:{color:F.team==="blue"?"#89cdff":"#ff8981"},"aria-label":G?"Switch team":F.team,onClick:()=>a(F.team==="blue"?"red":"blue"),children:[F.team.toUpperCase()," ",G&&_.jsx(mS,{size:15})]})]},N)})}),_.jsx("div",{className:"roomAdvice",role:"status",children:A||(E.length?"Waiting for "+E.length+(E.length===1?" player":" players")+" to return":e||(R.length===1?"Waiting for one more player. Tap the code to invite friends.":S?t.mode==="teams"?"Tap your team to switch sides.":R.length+" players ready":"Teams need one player on each side. Tap your team to switch."))}),_.jsxs("footer",{className:"horizontal",children:[_.jsxs("button",{className:"outline",disabled:!g,"aria-label":"Match duration",onClick:()=>{We.uiClick(),r(Y[(Y.indexOf(te)+1)%Y.length])},children:[Math.floor(te/60)," MIN",g?" ↻":""]}),_.jsx("button",{className:"outline",disabled:!g,"aria-pressed":Q,onClick:()=>s(Q?"base":"upgraded"),children:Q?"UPGRADES ON":"BASE STATS"}),Ve.isNative()&&_.jsxs("button",{className:"outline",onClick:()=>{m("Starting camera…"),M(2),h(!0)},children:[_.jsx(IS,{size:17,color:i.shirtColor?.calibrated?i.shirtColor.hex:void 0})," SHIRT COLOR"]}),_.jsx("button",{className:"primary startBtn",disabled:R.length>1&&(!g||!S),onClick:R.length===1?z:l,children:R.length===1?"SHARE YOUR CODE":g?E.length?"WAITING FOR PLAYERS":S?"START MATCH":"SPLIT TEAMS":"WAITING FOR HOST"})]})]})}function r3({onJoinCode:t,onBack:e,local:n}){const[i,r]=pe.useState(""),[s,a]=pe.useState(""),[o,l]=pe.useState(!1),c=h=>{const f=h.match(/\bcode\s*[:#-]?\s*([A-Z0-9]{4})\b/i);r((f?.[1]||h).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4)),a("")};async function d(h){if(h.preventDefault(),!(o||i.length!==4)){h.currentTarget.querySelector("input").blur(),We.uiClick(),l(!0),a("");try{await t(i)}catch(f){l(!1),a(f.message)}}}return _.jsxs("div",{className:"lw-screen arena enterRoom",children:[_.jsx("button",{className:"iconBtn","aria-label":o?"Cancel connection":"Back",onClick:e,children:_.jsx(Qc,{})}),_.jsxs("section",{children:[_.jsxs("span",{className:"micro horizontal",children:[n?_.jsx(Ly,{size:18}):_.jsx(Ay,{size:18})," ",n?"LOCAL NETWORK":"ONLINE MULTIPLAYER"]}),_.jsxs("h1",{children:["JOIN",_.jsx("br",{}),"THE SQUAD"]}),_.jsx("p",{children:n?"Connect to the host’s Wi-Fi or hotspot.":"Connect to the same game server as your host."})]}),_.jsxs("form",{className:"glass",onSubmit:d,children:[_.jsxs("label",{className:"micro horizontal",htmlFor:"code",children:[_.jsx(cp,{size:18})," ROOM CODE"]}),_.jsx("input",{autoFocus:!0,id:"code",placeholder:"K7QX","aria-label":"Room code",enterKeyHint:"go",autoComplete:"off",autoCapitalize:"characters",value:i,disabled:o,onChange:h=>c(h.target.value),onPaste:h=>{h.preventDefault(),c(h.clipboardData.getData("text"))}}),_.jsx("span",{role:"alert",children:s||(o?"Looking for the host… Tap Back to cancel.":"Enter four characters or paste the invite.")}),_.jsx("button",{className:"primary startBtn",disabled:o||i.length!==4,children:o?"CONNECTING…":"JOIN ROOM"})]})]})}function s3({profile:t,onEquipWeapon:e,onUnlockWeapon:n,onInstallUpgrade:i,onSelectFinish:r,onBack:s}){const[a,o]=pe.useState(t.equippedWeapon||"arx"),[l,c]=pe.useState("whole"),[d,h]=pe.useState(null),[f,m]=pe.useState(!1),y=Pt[a]||Pt.arx,M=!!t.settings?.unlockAll,p=M||(t.unlockedWeapons||[]).includes(a),u=t.equippedWeapon===a,g=t.weaponUpgrades&&t.weaponUpgrades[a]||{},v=t.weaponFinishes&&t.weaponFinishes[a]||"standard",x=Pc(a,g,!1),{gunLevel:R,mk:w}=fp(g),T=ri[y.rarity]||ri.rare,L=l!=="whole"?y.parts[l]:null,E=L?Number(g[l]||0):0,S=L?E>=L.maxTier:!1,A=L&&!S?L.costs[E]:0,H=pe.useMemo(()=>!L||S?g:{...g,[l]:E+1},[g,l,E,L,S]),z=Pc(a,H,!1),Y=(C,I)=>C==="damage"?`${Math.round(I)} DMG`:C==="fireRate"?`${Math.round(I)} RPM`:C==="magSize"?`${Math.round(I)} RDS`:C==="reloadMs"?`${(I/1e3).toFixed(2)}S`:C==="accuracy"?`${Math.round(I)} ACC`:C==="adsZoom"?`${I.toFixed(2)}X`:C==="blastRadius"?`${I.toFixed(1)}M`:`${I}`,te={damage:240,fireRate:1200,magSize:36,reloadMs:2800,accuracy:100,adsZoom:2,blastRadius:6},Q=(C,I)=>C==="reloadMs"?Math.max(15,Math.min(100,(3e3-I)/2400*100)):Math.max(12,Math.min(100,I/(te[C]||100)*100)),F={damage:"Damage",fireRate:"Fire Rate",magSize:"Capacity",reloadMs:"Reload Speed",accuracy:"Precision",adsZoom:"Optic Zoom",blastRadius:"Blast Radius"},N=t.lbucks||0,G=p?M?0:A:y.unlockCost,Z=N<G||p&&(L?S:u),fe=p?L?S?"MAX TIER":"INSTALL":u?"EQUIPPED":"EQUIP":"UNLOCK",j=()=>{Z||(We.upgradeInstall(),p?L?i(a,l,G):e(a):n(a,G))};return _.jsxs("div",{className:"lw-screen workshop",children:[_.jsxs("header",{className:"pagehead",children:[_.jsx("button",{"aria-label":"Back",className:"iconBtn",onClick:s,children:_.jsx(Qc,{})}),_.jsx("strong",{className:"pageTitle",children:"GUNSMITH"}),_.jsxs("div",{className:"funds",children:[_.jsx("i",{className:"lw-lbucks-coin",children:"L"}),N.toLocaleString()]}),_.jsxs("button",{className:"outline","aria-pressed":f,onClick:()=>{h(null),c("whole"),m(!f)},children:[_.jsx(ES,{size:16})," FINISHES"]})]}),_.jsx("nav",{className:"rack",children:Uy.map(C=>_.jsxs("button",{"aria-pressed":a===C,onClick:()=>{We.uiClick(),h(null),o(C),c("whole")},children:[C===t.equippedWeapon?_.jsx(op,{size:13}):!M&&!t.unlockedWeapons?.includes(C)&&_.jsx(Jl,{size:11}),_.jsx("span",{children:Pt[C].name.split(" ")[0]})]},C))}),_.jsxs("section",{className:"bench",children:[_.jsxs("div",{className:"model",children:[_.jsx(Ux,{weaponId:a,finishId:f&&d||v,upgrades:g,reduceMotion:t.settings?.reducedMotion,focusSlot:l,lowPower:t.settings?.graphics==="battery"}),_.jsx("small",{className:"horizontal",children:f&&d?_.jsxs(_.Fragment,{children:[_.jsx(Jl,{size:14})," PREVIEW · ",Wi[d].name.toUpperCase()]}):_.jsxs(_.Fragment,{children:[_.jsx(CS,{size:14})," DRAG TO ROTATE"]})})]}),_.jsxs("aside",{className:"sheet",children:[_.jsxs("div",{className:"micro",style:{color:T.color},children:[y.rarity,"　/　MK ",w,"　/　LV ",R]}),_.jsx("strong",{className:"pageTitle",children:y.name}),f?_.jsx("div",{className:"paints",children:Object.values(Wi).map(C=>{const I=M||C.id==="standard"||t.unlockedFinishes?.includes(C.id);return _.jsxs("button",{"aria-pressed":(d||v)===C.id,onClick:()=>{We.uiClick(),h(I?null:C.id),I&&r(a,C.id)},children:[_.jsx("i",{style:{background:"linear-gradient(120deg,"+C.primary+" 55%,"+C.secondary+" 55%)"}}),C.name,!I&&_.jsx(Jl,{size:10})]},C.id)})}):_.jsxs(_.Fragment,{children:[_.jsx("div",{className:"metrics",children:Object.keys(F).filter(C=>x[C]>0).map(C=>_.jsxs("div",{children:[_.jsx("span",{children:F[C]}),_.jsxs("div",{children:[_.jsx("i",{style:{width:Q(C,z[C])+"%"}}),_.jsx("b",{style:{width:Q(C,x[C])+"%"}})]}),_.jsx("b",{style:{color:z[C]!==x[C]?"#85ffd1":"inherit"},children:Y(C,z[C])})]},C))}),L&&_.jsx("small",{children:L.names[Math.min(E,L.maxTier-1)]}),_.jsxs("button",{className:"lw-btn-primary purchase",disabled:Z,onClick:j,children:[N<G?"NEED "+(G-N)+" MORE":fe," ",G>0&&N>=G&&_.jsxs(_.Fragment,{children:[_.jsx("i",{className:"lw-lbucks-coin",children:"L"}),G]})]})]})]})]}),_.jsx("nav",{className:"rack components",children:["whole",...eu].map(C=>{const I=y.parts[C];return _.jsxs("button",{"aria-pressed":l===C&&!f,onClick:()=>{m(!1),c(C),We.uiClick()},children:[I?.label||"OVERVIEW",_.jsx("small",{children:I?"TIER "+(g[C]||0)+" / "+I.maxTier:"360°"})]},C)})})]})}function kp(t){const e=Do[t]||Do.sunset_squadron,n={jets:"dawn",lightning:"storm",grid:"breakwater"}[e.motif];return{"--accent":e.accent,backgroundImage:n?"linear-gradient(95deg,#060c1ed6,#06111c0c),url(/"+n+".png)":"repeating-linear-gradient(116deg,transparent 0 8%,#ffffff12 8% 9%),"+e.gradient}}function a3({callsign:t,weaponId:e,finishId:n,tagCardId:i,rank:r,prefix:s="Tagged by",compact:a=!1}){const o=Up(e,n);return _.jsxs("article",{style:kp(i),className:"playerTag"+(a?" smallCard":""),children:[_.jsx("span",{className:"micro",children:s}),_.jsx("strong",{children:t}),_.jsx("img",{alt:Pt[e]?.name||"",src:o}),_.jsxs("footer",{className:"horizontal",children:[_.jsx(Ty,{size:17}),r,_.jsx("span",{children:Pt[e]?.name})]})]})}function o3({profile:t,onUpdateCallsign:e,onSelectTagCard:n,onSelectGadget:i,onSelectTracer:r,onBack:s}){const[a,o]=pe.useState(t.callsign),[l,c]=pe.useState("card"),[d,h]=pe.useState(null),f=tu(t.rating),[m,y,M,p]={card:[Do,t.unlockedTagCards,t.equippedTagCard,n],gadget:[Ti,null,t.equippedGadget,i],tracer:[Lc,t.unlockedTracers,t.equippedTracer,r]}[l],u=w=>!y||y.includes(w)||t.settings.unlockAll,g=d||M,v=m[g],x=a.trim().toUpperCase()!==t.callsign,R=w=>{if(w.preventDefault(),a.trim().length<2)return;const T=a.trim().toUpperCase().slice(0,14);o(T),e(T),We.upgradeInstall(),w.currentTarget.querySelector("input").blur()};return _.jsxs("main",{className:"lw-screen subpage",children:[_.jsx(du,{title:"LOCKER",onBack:s,children:_.jsx(Dp,{items:[["card","Tag cards"],["gadget","Gadgets"],["tracer","Tracers"]],active:l,onChange:w=>{h(null),c(w)}})}),_.jsxs("section",{className:"locker",children:[_.jsxs("aside",{children:[_.jsxs("form",{className:"nameEdit horizontal",onSubmit:R,children:[_.jsx(TS,{size:15}),_.jsx("input",{"aria-label":"Callsign",value:a,maxLength:14,onChange:w=>o(w.target.value.toUpperCase())}),_.jsx("button",{disabled:!x||a.trim().length<2,className:"primary",children:x?"SAVE":"SAVED"})]}),_.jsx(a3,{compact:!0,prefix:"LEVEL "+t.level,callsign:t.callsign,rank:f.name,tagCardId:l==="card"?g:t.equippedTagCard,weaponId:t.equippedWeapon,finishId:t.weaponFinishes[t.equippedWeapon]}),_.jsxs("div",{className:"lockerCaption",children:[_.jsx("span",{className:"micro",children:u(g)?"Equipped":"Locked preview"}),_.jsx("strong",{className:"pageTitle",children:v.name.toUpperCase()}),_.jsx("p",{children:l==="gadget"?v.desc:u(g)?l==="card"?"Shown when you tag another player.":"The color of your shot effects.":"Find this item in supply drops."})]})]}),_.jsx("div",{className:"wardrobe "+l,children:Object.values(m).map(w=>{const T={grenade:by,flashbang:up,nova:Ry,cooldown:Ny}[w.id];return _.jsxs("button",{"aria-pressed":g===w.id,style:l==="card"?kp(w.id):{"--accent":w.color||"#78ddea"},onClick:()=>{We.uiClick(),h(w.id),u(w.id)&&p(w.id)},children:[T&&_.jsx(T,{}),l==="tracer"&&_.jsx("i",{}),_.jsxs("span",{children:[w.name,_.jsx("small",{children:w.count?w.count+" PER LIFE":w.rarity})]}),w.id===M?_.jsx(op,{size:16}):u(w.id)?null:_.jsx(Jl,{size:14})]},w.id)})})]})]})}function l3({rarity:t="legendary",stage:e="ready",settings:n={}}){const i=pe.useRef(null),r=pe.useRef(null);pe.useEffect(()=>{r.current?.()},[e]);const s=pe.useRef(e);return s.current=e,pe.useEffect(()=>{const a=i.current;if(!a)return;const o=ri[t]||ri.legendary,l=a.clientWidth||500,c=a.clientHeight||300,d=n.graphics==="battery",h=n.reducedMotion||matchMedia("(prefers-reduced-motion: reduce)").matches,f=new Tp({alpha:!0,antialias:!d});f.setPixelRatio(d?1:Math.min(window.devicePixelRatio||1,2)),f.setSize(l,c),f.toneMapping=ru,f.toneMappingExposure=1.3,a.innerHTML="",a.appendChild(f.domElement);const m=new Ap,y=new cn(34,l/c,.1,30);y.position.set(1.52,1.53,3.34),y.lookAt(0,.25,0),m.add(new Lx(16777215,.9));const M=new ss(16777215,2.2);M.position.set(3,5,4),m.add(M);const p=new ss(6743551,3);p.position.set(-2,3,-4),m.add(p);const u=new Qe(o.color),g=new Px(u,5,6);g.position.set(0,.52,.2),m.add(g);const v=new xn,x=new at(new Nt(1.38,1.48,.12,36),new vn({color:4147030,metalness:.85,roughness:.28}));x.position.y=-.1,v.add(x);const R=new at(new Nt(1.18,1.24,.06,36),new vn({color:u,metalness:.72,roughness:.22,emissive:u,emissiveIntensity:.45}));R.position.y=-.02,v.add(R);const w=new at(new cu(1.32,.032,10,48),new vn({color:6583435,metalness:.9,roughness:.2}));w.rotation.x=Math.PI/2,w.position.y=-.02,v.add(w),m.add(v);const T=new xn,L=new vn({color:4937059,metalness:.54,roughness:.26}),E=new vn({color:2042167,metalness:.52,roughness:.34}),S=new fi({color:u}),A=new at(new go(1.48,.56,.96,2,.035),L);A.position.y=.28,T.add(A);for(const K of[-.72,.72])for(const J of[-.46,.46]){const he=new at(new oi(.12,.58,.12),E);he.position.set(K,.28,J),T.add(he)}const H=new at(new oi(1.52,.055,.99),S);H.position.y=.56,T.add(H);const z=new xn;z.position.set(0,.58,-.48);const Y=new at(new go(1.5,.34,.98,2,.045),L);Y.position.set(0,.17,.48),z.add(Y);const te=new at(new oi(1.32,.1,.74),E);te.position.set(0,.36,.48),z.add(te);const Q=new at(new oi(.24,.14,.08),S);Q.position.set(0,.08,.98),z.add(Q),T.add(z);const F=new at(new Nt(.95,.42,3.2,24,1,!0),new fi({color:u,transparent:!0,opacity:0,side:Gn}));F.position.y=1.9,T.add(F);const N=(K,J,he,k,ie,se,W,ee,U=0)=>{const ye=new at(new go(se,W,ee,1,.013),J);ye.position.set(he,k,ie),ye.rotation.z=U,K.add(ye)},G=new vn({color:16756811,metalness:.4,roughness:.26});N(T,E,0,.27,.491,1.13,.38,.05);for(let K=-1;K<=1;K++)N(T,S,K*.103,.275,.521,.062,.22,.021,-.36);for(const K of[-1,1]){N(T,G,K*.55,.28,0,.075,.59,1.08),N(z,G,K*.55,.19,.47,.077,.41,1.065);for(let J=0;J<4;J++)N(T,E,.751*K,.148+J*.082,0,.028,.043,.67);N(z,S,K*.36,.166,.98,.18,.033,.031)}m.add(T);let Z=0;const fe=new Nx;let j=0,C=-1/0;const I=()=>{h||(Z=requestAnimationFrame(I));const K=performance.now();if(!h&&K-C<(d?48:23))return;C=K;const J=Math.min(.07,fe.getDelta()),he=fe.elapsedTime,k=s.current;k==="ready"?(T.position.y=Math.sin(he*2.1)*.02,T.rotation.z=0,j+=(.14-j)*.08,g.intensity=4.5+Math.sin(he*4)*1.2,F.material.opacity=.08+Math.sin(he*3)*.04):k==="opening"?(T.position.y=Math.sin(he*36)*.035,T.rotation.z=Math.sin(he*48)*.045,j+=(-1.35-j)*Math.min(1,J*6),g.intensity=12,F.material.opacity=Math.min(.75,F.material.opacity+J*2.2)):(T.position.y=0,T.rotation.z=0,j+=(-1.55-j)*.1,g.intensity=8,F.material.opacity=.45+Math.sin(he*4)*.1),h?(T.position.y=0,T.rotation.z=0,j=k==="ready"?0:-1.55,g.intensity=4,F.material.opacity=0):T.rotation.y=.18*Math.sin(.92*he),z.rotation.x=j,h||(v.rotation.y+=J*.25),f.render(m,y)};r.current=h?I:null,I();const B=()=>{if(!a)return;const K=a.clientWidth||500,J=a.clientHeight||300;y.aspect=K/J,y.updateProjectionMatrix(),f.setSize(K,J),r.current?.()};return window.addEventListener("resize",B),()=>{r.current=null,cancelAnimationFrame(Z),window.removeEventListener("resize",B),dr(m),f.dispose(),f.forceContextLoss()}},[t,n.reducedMotion,n.graphics]),_.jsx("div",{ref:i,style:{width:"100%",height:"100%"}})}function c3({profile:t,onConsumeDrop:e,onBack:n}){const i=t.supplyDrops||[],r=i[0]||"legendary",[s,a]=pe.useState("ready"),[o,l]=pe.useState(null),[c,d]=pe.useState(!1),h=v=>{const x=Object.values(Wi).filter(S=>S.rarity===v&&!(t.unlockedFinishes||[]).includes(S.id)),R=Object.values(Do).filter(S=>S.rarity===v&&!(t.unlockedTagCards||[]).includes(S.id)),w=Object.values(Lc).filter(S=>S.rarity===v&&!(t.unlockedTracers||[]).includes(S.id)),T=Math.random();if(x.length>0&&T<.5){const S=x[Math.floor(Math.random()*x.length)];return{type:"finish",id:S.id,title:S.name,subtitle:"WEAPON FINISH",color:S.primary,accent:S.accent,rarity:v}}if(R.length>0&&T<.78){const S=R[Math.floor(Math.random()*R.length)];return{type:"tagCard",id:S.id,title:S.name,subtitle:"TAG CARD THEME",color:S.accent,rarity:v}}if(w.length>0&&T<.9){const S=w[Math.floor(Math.random()*w.length)];return{type:"tracer",id:S.id,title:S.name,subtitle:"TRACER COLOR",color:S.color,rarity:v}}const E={common:120,rare:220,epic:360,mythic:550,legendary:900}[v]||200;return{type:"lbucks",amount:E,title:`+${E} L-BUCKS`,subtitle:"CURRENCY JACKPOT",color:"#3B82F6",rarity:v}},f=pe.useRef(!1),m=pe.useRef();pe.useEffect(()=>()=>clearTimeout(m.current),[]);const y=o?.rarity||r,M=ri[y],p=()=>{if(f.current||!i.length)return;f.current=!0;const v=h(r);if(e(v),l(v),We.supplyDropOpen(),Ve.vibrate("supply_drop"),t.settings.reducedMotion||matchMedia("(prefers-reduced-motion: reduce)").matches){a("revealed");return}a("opening"),m.current=setTimeout(()=>a("revealed"),900)},u=()=>{if(s==="opening"){clearTimeout(m.current),a("revealed");return}if(!i.length){n();return}f.current=!1,a("ready"),l(null)},g=!o&&!i.length;return _.jsxs("main",{className:"lw-screen subpage",children:[_.jsxs(du,{title:"SUPPLY DROPS",onBack:n,children:[_.jsx(kx,{profile:t}),_.jsx("button",{className:"outline","aria-pressed":c,onClick:()=>d(v=>!v),children:c?"CLOSE":"DROP ODDS"})]}),_.jsxs("section",{className:"drops",style:{"--rarity":M.color},children:[_.jsx("div",{className:"pedestal",children:g?_.jsx(oo,{size:"23vh"}):_.jsx(l3,{rarity:y,stage:s,settings:t.settings})}),_.jsx("div",{className:"glass dropDetails",children:c?_.jsxs("div",{className:"odds",children:[_.jsx("strong",{className:"pageTitle",children:"RARITY ODDS"}),Ya.map(v=>_.jsxs("div",{children:[_.jsx("span",{children:ri[v].label}),_.jsx("i",{children:_.jsx("b",{style:{background:ri[v].color,width:ri[v].odds*2.5+"%"}})}),ri[v].odds,"%"]},v)),_.jsx("p",{children:"Wins guarantee Rare or higher. Other completed matches have a 55% chance of a drop."})]}):g?_.jsxs(_.Fragment,{children:[_.jsx("span",{className:"micro",children:"COLLECTION"}),_.jsx("strong",{className:"pageTitle",children:"ALL OPENED"}),_.jsx("p",{children:"Complete matches to earn more. Every win guarantees a drop."}),_.jsx("button",{className:"primary",onClick:n,children:"BACK TO HOME"})]}):_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"micro horizontal",children:[_.jsx(oo,{size:17})," ",i.length," IN QUEUE"]}),_.jsxs("div",{className:"rewardTitle","aria-live":"polite",children:[_.jsx("small",{className:"micro",style:{color:M.color},children:s==="revealed"?o.subtitle:M.label}),_.jsx("strong",{children:s==="revealed"?o.title:"SUPPLY DROP"})]}),s==="revealed"?_.jsxs("p",{className:"horizontal",children:[_.jsx(US,{size:18})," ",o.type==="lbucks"?"Added to your balance.":o.type==="finish"?"Available in Gunsmith.":"Available in your Locker."]}):_.jsxs("div",{className:"queue",children:[i.slice(0,6).map((v,x)=>_.jsx(oo,{color:ri[v].color},x)),i.length>6&&"+"+(i.length-6)]}),_.jsx("button",{className:"primary",onClick:s==="ready"?p:u,children:s==="ready"?"OPEN DROP":s==="opening"?"SKIP":i.length?"NEXT DROP":"DONE"})]})})]})]})}function u3({result:t,localPlayerId:e,onContinue:n,onPlayAgain:i}){const{mode:r,standings:s,teamScores:a,supplyDropEarned:o,earnedLbucks:l}=t,c=r==="teams",{draw:d,won:h}=t,f=m=>()=>{We.uiClick(),m()};return _.jsxs("main",{className:"lw-screen arena recap",children:[_.jsxs("section",{children:[_.jsx(dp,{size:"10vh",color:"#ffca65"}),_.jsxs("small",{className:"micro",children:[t.levelUp?"LEVEL UP　·　":"",c?"TEAMS":"FREE FOR ALL"]}),_.jsx("h1",{className:"lw-display",children:d?"DRAW":h?"VICTORY":"MATCH COMPLETE"}),c&&_.jsxs("strong",{children:["BLUE ",a.blue,"　/　",a.red," RED"]}),_.jsxs("div",{className:"horizontal",children:[_.jsx("i",{className:"lw-lbucks-coin",children:"L"})," +",l,"　·　+",t.gainedXp," XP　·　+",t.ratingDelta," RATING"]}),o&&_.jsxs("div",{className:"horizontal",children:[_.jsx(oo,{size:18})," ",o.toUpperCase()," DROP"]})]}),_.jsxs("div",{className:"board lw-scroll",children:[_.jsxs("div",{className:"micro",children:[_.jsx("span",{children:"#"}),_.jsx("span",{children:"PLAYER"}),_.jsx("span",{children:"TAGS"}),_.jsx("span",{children:"OUTS"})]}),s.map(m=>_.jsxs("div",{className:m.id===e?"mine":"",children:[_.jsx("span",{children:m.place}),_.jsxs("b",{style:{color:c?m.team==="blue"?"#8bcfff":"#ff9187":"inherit"},children:[m.callsign," ",m.id===e?" · YOU":""]}),_.jsx("span",{children:m.kills}),_.jsx("span",{children:m.deaths})]},m.id))]}),_.jsxs("footer",{className:"horizontal",children:[_.jsxs("button",{className:"outline",onClick:f(n),children:[_.jsx(_S,{size:17})," HOME"]}),_.jsx("button",{className:"primary startBtn",onClick:f(i),children:"BACK TO ROOM"})]})]})}function d3({profile:t,serverUrl:e,onBack:n,onClear:i}){const[r,s]=pe.useState([]),[a,o]=pe.useState("Loading"),[l,c]=pe.useState("rank"),d=pe.useRef(0),h=window.LightWarsNative&&e==="ws://127.0.0.1:8080";async function f(){const u=++d.current;o("Loading");const g=h?null:await nt.fetchLeaderboard(e);d.current===u&&(s(g||[]),o(h?"This phone":g?"Server rankings":"Offline · Local results"))}pe.useEffect(()=>(f(),()=>{d.current++}),[e]);const m={...t.stats,id:t.id,callsign:t.callsign,rating:t.rating},y=[...r.filter(u=>u.id!==t.id),m].sort((u,g)=>g.rating-u.rating||g.kills-u.kills),M=tu(t.rating),p=t.stats;return _.jsxs("main",{className:"lw-screen subpage",children:[_.jsx(du,{title:"LEADERBOARD",onBack:n,children:_.jsx(Dp,{items:[["rank","Rankings"],["recent","History"],["friends","Players"]],active:l,onChange:c})}),_.jsxs("section",{className:"records",children:[_.jsxs("div",{className:"career glass",children:[_.jsx(dp,{color:M.color,size:"8vh"}),_.jsx("strong",{className:"pageTitle",children:M.name}),_.jsxs("span",{className:"micro",children:[t.rating.toLocaleString()," RATING"]}),_.jsx("div",{children:["Matches","Wins","Tags","Win rate"].map((u,g)=>_.jsxs("p",{children:[u,_.jsx("b",{children:[p.matches,p.wins,p.kills,Math.round(100*p.wins/Math.max(1,p.matches))+"%"][g]})]},u))})]}),l==="friends"?_.jsxs("div",{className:"glass tablePane",children:[_.jsxs("header",{children:[_.jsx("b",{className:"micro",children:"Team matches · This device"}),!!t.squadMemory?.length&&_.jsx("button",{onClick:()=>{window.confirm("Forget all teammates and opponents and reset your play ID?")&&i()},children:"FORGET ALL"})]}),t.squadMemory?.length?_.jsxs("div",{className:"lw-scroll",children:[_.jsxs("div",{className:"recordRow peopleRow micro",children:[_.jsx("span",{children:"Player"}),_.jsx("span",{children:"With"}),_.jsx("span",{children:"Against"}),_.jsx("span",{children:"Last side"})]}),t.squadMemory.map(u=>_.jsxs("div",{className:"recordRow peopleRow",children:[_.jsx("b",{children:u.name}),_.jsx("span",{children:u.together}),_.jsx("span",{children:u.against}),_.jsx("span",{style:{color:u.ally?"#8be7ff":"#ff9b87"},children:u.ally?"ALLY":"RIVAL"})]},u.id))]}):_.jsx("div",{className:"emptyRecord",children:"Finish a Teams match to remember players."})]}):l==="rank"?_.jsxs("div",{className:"glass tablePane",children:[_.jsxs("header",{children:[_.jsx("b",{className:"micro",children:a}),!h&&_.jsxs("button",{className:"horizontal",disabled:a==="Loading",onClick:f,children:[_.jsx(Py,{size:14}),"Refresh"]})]}),_.jsxs("div",{className:"lw-scroll",children:[_.jsxs("div",{className:"recordRow micro",children:[_.jsx("span",{children:"#"}),_.jsx("span",{children:"Player"}),_.jsx("span",{children:"Rating"}),_.jsx("span",{children:"Tags"}),_.jsx("span",{children:"Wins"})]}),y.map((u,g)=>_.jsxs("div",{className:"recordRow "+(u.id===t.id?"mine":""),children:[_.jsx("span",{children:g+1}),_.jsxs("b",{children:[u.callsign,u.id===t.id?" · YOU":""]}),_.jsx("span",{children:u.rating}),_.jsx("span",{children:u.kills}),_.jsx("span",{children:u.wins})]},u.id))]})]}):_.jsxs("div",{className:"glass tablePane",children:[_.jsx("header",{className:"micro",children:"Last 20 matches · This device"}),t.history?.length?_.jsx("div",{className:"lw-scroll",children:t.history.map((u,g)=>_.jsxs("div",{className:"recordRow logEntry",children:[_.jsxs("span",{style:{color:u.won?"#80efcb":"#c6d1df"},children:[u.draw?"DRAW":u.won?"WIN":u.mode==="teams"?"LOSS":"#"+u.place,_.jsx("small",{children:u.mode==="teams"?"TEAMS":"FFA"})]}),_.jsxs("b",{children:[Pt[u.weaponId]?.name,_.jsx("small",{children:new Date(u.date).toLocaleDateString()})]}),_.jsxs("span",{children:[u.kills," / ",u.deaths,_.jsx("small",{children:"TAGS / OUTS"})]}),_.jsxs("span",{children:["+",u.gainedXp," XP"]})]},g))}):_.jsxs("div",{className:"emptyRecord",children:[_.jsx(xS,{}),"Finish your first match to see it here."]})]})]})]})}function _d({label:t,icon:e,value:n,onChange:i}){return _.jsxs("div",{className:"setting",children:[_.jsxs("span",{children:[_.jsx(e,{}),t]}),_.jsx("button",{role:"switch","aria-label":t,"aria-checked":!!n,className:"lw-toggle "+(n?"on":""),onClick:()=>i(!n)})]})}function f3({updates:t,profile:e,onUpdateSettings:n,onResetProgress:i,onBack:r}){const s=e.settings,[a,o]=pe.useState("play"),l=Ve.isNative()?"ws://127.0.0.1:8080":location.origin,[c,d]=pe.useState(s.serverUrl===l?"":s.serverUrl),[h,f]=pe.useState(""),m=u=>{We.uiClick(),n(u)},y=(u,g,v)=>_.jsx(_d,{label:g,icon:v,value:s[u],onChange:x=>m({[u]:x})}),M=()=>{const u=c.trim();try{if(u&&!/^(https?:\/\/|wss?:\/\/)?[\w.-]+(:\d+)?\/?$/i.test(u))throw Error();const g=new URL(u?nt.normalizeWsUrl(u):l);if(!g.hostname)throw Error();m({serverUrl:u?g.origin:l}),f(u?"Server saved.":"Default connection restored.")}catch{f("Enter a host name with an optional port or HTTPS address.")}},p=Math.round(100*(s.volume??.82));return _.jsxs("main",{className:"lw-screen subpage",children:[_.jsx(du,{title:"SETTINGS",onBack:r,children:_.jsx(Dp,{items:[["play","Controls"],["visual","Display"],["system","System"],...window.LightWarsUpdates?[["updates","Updates"]]:[]],active:a,onChange:o})}),_.jsxs("section",{className:"settingsGrid lw-scroll",children:[a==="play"&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"glass",children:[_.jsx(_d,{label:"Sound effects",icon:BS,value:s.sound!==!1,onChange:u=>{We.setEnabled(u),u&&We.unlock(),m({sound:u})}}),_.jsxs("div",{className:"horizontal",children:[_.jsx("input",{type:"range","aria-label":"Effects volume",min:"0",max:"100",step:"1",disabled:s.sound===!1,value:p,onChange:u=>n({volume:Number(u.target.value)/100})}),p,"% ",_.jsx("button",{className:"outline",disabled:s.sound===!1||p===0,onClick:()=>We.fireWeapon(e.equippedWeapon),children:"TEST"})]}),y("haptics","Haptics",zS)]}),_.jsxs("div",{className:"glass",children:[_.jsxs("div",{className:"setting",children:[_.jsxs("span",{children:[_.jsx(DS,{}),"Gyro sensitivity"]}),_.jsxs("b",{children:[s.sensitivity.toFixed(2),"×"]})]}),_.jsx("input",{type:"range","aria-label":"Gyro sensitivity",min:".5",max:"2",step:".05",value:s.sensitivity,onChange:u=>n({sensitivity:Number(u.target.value)})}),_.jsx("button",{className:"outline",onClick:()=>m({sensitivity:1,volume:.82,sound:!0,haptics:!0}),children:"RESTORE CONTROLS"}),_.jsx("p",{children:"Adjust how quickly your view turns when you move your phone."})]})]}),a==="visual"&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"glass",children:[_.jsx("span",{className:"micro",children:"Graphics quality"}),_.jsx("div",{className:"setting",children:["high","battery"].map(u=>_.jsx("button",{className:"outline","aria-pressed":s.graphics===u,onClick:()=>m({graphics:u}),children:u==="high"?"HIGH DETAIL":"BATTERY SAVER"},u))}),y("reducedMotion","Reduce motion",VS),y("reduceFlash","Reduce flashes",up)]}),_.jsxs("div",{className:"glass",children:[_.jsx("span",{className:"micro",children:"Menu scene"}),_.jsx(t3,{value:s.scene,onChange:u=>n({scene:u})}),_.jsx("p",{children:"Choose your backdrop. Matches use your camera."})]})]}),a==="updates"&&_.jsx(XS,{updates:t,settings:s,save:n}),a==="system"&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"glass",children:[_.jsx("div",{className:"setting",children:_.jsxs("span",{children:[_.jsx(cp,{}),"Multiplayer server"]})}),_.jsx("p",{children:Ve.isNative()?"Leave blank for Wi-Fi or hotspot play.":"Leave blank to use the current site."}),_.jsx("input",{value:c,"aria-label":"Server URL",placeholder:"Optional server URL",onChange:u=>{d(u.target.value),f("")}}),_.jsxs("div",{className:"horizontal",children:[_.jsx("button",{className:"outline",onClick:()=>{d(""),m({serverUrl:l}),f("Default connection restored.")},children:"DEFAULT"}),_.jsx("button",{className:"primary",onClick:M,children:"SAVE"})]}),_.jsx("p",{role:"status",children:h})]}),_.jsxs("div",{className:"glass",children:[_.jsx(_d,{label:"Remember players",icon:Ym,value:s.rememberTeams!==!1,onChange:u=>m({rememberTeams:u})}),y("visionDebug","Camera diagnostics",Cy),y("unlockAll","Unlock all · Sandbox",MS),_.jsxs("p",{className:"horizontal",children:[_.jsx(Ym,{size:18}),"Camera frames stay on your device."]}),_.jsxs("div",{className:"horizontal",children:[Ve.isNative()&&_.jsxs("button",{className:"outline",onClick:()=>Ve.requestPermissions(),children:[_.jsx(gS,{size:15}),"CAMERA"]}),_.jsx("button",{className:"outline danger",onClick:()=>{window.confirm("Erase this profile, match history and all unlocks on this device?")&&(i(),d(""),f("Profile reset."))},children:"RESET SAVE"})]})]})]})]})]})}function h3({rows:t}){const[e,n]=pe.useState(()=>performance.now());return pe.useEffect(()=>{if(!t.length)return;n(performance.now());const i=setInterval(()=>n(performance.now()),200);return()=>clearInterval(i)},[t]),t.length?_.jsxs("aside",{className:t.length>6?"knockouts dense":"knockouts","aria-label":"Knocked out opponents",children:[_.jsxs("header",{children:[_.jsx(FS,{})," OPPONENTS OUT"]}),t.map(i=>_.jsxs("div",{children:[_.jsx("b",{children:i.callsign}),_.jsx("span",{children:i.until>e?Math.ceil((i.until-e)/1e3)+"s":"…"})]},i.id))]}):null}function p3(t){let e=t,n=null,i=0;const r=Math.min(t,.8);return{sample(s,a){if(!a||n===null||s-n>3500){n=s,i=0;return}i++;const o=s-n;if(o<2200)return;const l=1e3*i/o,c=l<43?Math.max(r,e-.2):l>56?Math.min(t,e+.1):e;if(n=s,i=0,!(Math.abs(c-e)<.001))return e=c,e}}}function m3(t){let e=-1/0,n;return(i,r)=>{if(!Number.isFinite(r)||i-e<250)return;const s=Math.round(r*10)/10;i-e<750&&Math.abs((s-n+540)%360-180)<.5||t({type:"telemetry",compass:s})!==!1&&(e=i,n=s)}}function g3(t,e,n){const i=e?240:80,r=new Ir(2,2),s=new Yb;s.setIndex(r.index),s.setAttribute("position",r.attributes.position),s.instanceCount=i;const a=new $b(new Float32Array(i*13),13);a.setUsage(kE);for(const[g,v,x]of[["origin",3,0],["velocity",3,3],["tint",3,6],["timing",4,9]])s.setAttribute(g,new Cp(a,v,x));const o={value:0},l=new Ki({transparent:!0,depthWrite:!1,blending:_f,side:Gn,forceSinglePass:!0,toneMapped:!1,uniforms:{clock:o},vertexShader:`
      uniform float clock;
      attribute vec3 origin,velocity,tint;
      attribute vec4 timing;
      varying vec2 vCoord;
      varying vec3 vTint;
      varying float vAge,vKind;
      void main(){
        float age=clock-timing.x;
        if(age<0. || age>=timing.y){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=age/timing.y;
        float kind=timing.w;
        float r=timing.z;
        vec3 loc=origin+velocity*age;
        if(kind==1.) loc.y-=age*age*3.4;
        vec4 p=viewMatrix*vec4(loc,1.);
        vec2 q=position.xy;
        if(kind==1. || kind==2.) {
          vec3 v=mat3(viewMatrix)*velocity;
          vec2 dir=normalize(v.xy+v.z*p.xy/max(-p.z,.01)+vec2(.000001,0.));
          float len=kind==1.?r*4.:r*8.;
          p.xy+=q.x*r*vec2(-dir.y,dir.x)+q.y*len*dir;
        } else {
          if(kind==3.) r*=.08+1.28*t-.36*t*t;
          else if(kind==4.) r*=.4+t*1.4;
          else r*=.8+.55*t;
          p.xy+=q*r;
        }
        gl_Position=projectionMatrix*p;
        vCoord=q;vAge=t;vTint=tint;vKind=kind;
      }`,fragmentShader:`
      varying vec2 vCoord;
      varying vec3 vTint;
      varying float vAge,vKind;
      void main(){
        vec2 p=vCoord;
        float d=length(p);
        if(d>=1.)discard;
        float a=1.-vAge, core=0., halo=0.;
        if(vKind==0.){
          core=exp(-d*d*145.)+exp(-abs(p.x*p.y)*300.)*.43*(1.-d);
          halo=pow(1.-d,3.)+.24*exp(-abs(p.y)*58.)*(1.-abs(p.x));
          a*=a;
        }else if(vKind==3.){
          halo=.61*exp(-abs(d-.81)*32.)+.22*exp(-abs(d-.74)*112.);
        }else if(vKind==4.){
          halo=.21*pow(1.-d,2.)*(.77+.23*sin(18.*p.x+sin(16.*p.y)+5.*vAge));
        }else{
          core=exp(-p.x*p.x*45.)*(1.-abs(p.y));
          halo=(1.-d)*(1.-d);
        }
        vec3 c=mix(vTint,vec3(1.),min(1.,core));
        gl_FragColor=vec4(c,min(1.,(core+halo)*a));
      }`}),c=new at(s,l);t.add(c),c.frustumCulled=!1,c.visible=!1,c.renderOrder=4;const d=new Qe(n).convertLinearToSRGB(),h=new Qe(1,.45,.09),f=new Qe(.8,.96,1);let m=0,y=-1,M=0;function p(g,v,x,R,w,T,L,E){const S=a.array;let A=m*13;S[A++]=g.x,S[A++]=g.y,S[A++]=g.z,S[A++]=v,S[A++]=x,S[A++]=R,S[A++]=w.r,S[A++]=w.g,S[A++]=w.b,S[A++]=M,S[A++]=T,S[A++]=L,S[A]=E,m=(m+1)%i,y=Math.max(y,M+T)}function u(g,v,x,R){for(let w=0;w<v;w++){const T=Math.random()*6.2832,L=x*(.35+Math.random()*.65);p(g,Math.cos(T)*L,(Math.sin(T)+.35)*L,(Math.random()-.57)*L,w%4===0?f:R,(.09+.2*Math.random())*Math.sqrt(x),(.003+.003*Math.random())*x,1)}}return{shot(g,v,x){const R=x?.095:.245;p(g,0,0,0,d,.109,R,0),p(g,v.x*32,v.y*32,v.z*32,d,.14,.022,2),e&&(p(g,.05,.3,0,d,.34,R*.74,4),x||u(g,9,1.27,d)),a.needsUpdate=!0},blast(g,v,x){const R=x?f:h;p(g,0,0,0,R,.34,v,0),p(g,0,0,0,R,.46,v*1.25,3),u(g,e?65:21,6.3,R);for(let w=0;w<(e?12:4);w++)p(g,(Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*5,R,.45+Math.random()*.48,v*.38,4);a.needsUpdate=!0},update(g){c.visible=y>M,o.value=M,M+=g}}}function v3(t,e){if(t.userData.weaponId!=="flux")return{update(){},dispose(){}};const n=document.createElement("canvas");n.width=192,n.height=144;const i=n.getContext("2d"),r=new Sx(n);r.colorSpace=Rn;const s=new at(new Ir(.064,.048),new fi({map:r,toneMapped:!1}));s.position.set(0,.007,.256),t.add(s);let a;function o(l,c){const d=c?"••":String(l).padStart(2,"0");if(a===d)return;a=d;const h=c?"#ffbd48":l<=e*.2?"#ff6937":"#55faff";i.fillStyle="#03141b",i.fillRect(0,0,192,144),i.fillStyle=h,i.shadowBlur=12,i.shadowColor=h,i.font="bold 100px monospace",i.textAlign="center",i.fillText(d,96,99),i.globalAlpha=.23,i.fillRect(17,115,158,12),i.globalAlpha=1,i.fillRect(17,115,158*l/e,12),i.shadowBlur=0;for(let f=0;f<144;f+=4)i.fillStyle="rgba(0,0,0,.1)",i.fillRect(0,f,192,1);r.needsUpdate=!0}return o(e,!1),{update:o,dispose(){r.dispose()}}}function fu(t,e=!1){const n=[];function i(o,l,c,d,h,f=0,m=0,y=0){o.index&&(o=o.toNonIndexed()),o.rotateX(f).rotateY(m).rotateZ(y).translate(c,d,h);const M=new Qe(l),p=new Float32Array(o.attributes.position.count*3);for(let u=0;u<p.length;u+=3)M.toArray(p,u);o.setAttribute("color",new wn(p,3)),n.push(o)}t(i,(o,l,c,d,...h)=>i(new go(o,l,c,1,Math.min(o,l,c)*.37),d,...h),(o,l,c,d,...h)=>i(new Ip(1,12,9).scale(o,l,c),d,...h));const a=Ix(n);return n.forEach(o=>o.dispose()),new at(a,e?e3():new vn({vertexColors:!0,roughness:.72,metalness:.06}))}const ia=2106668,Ho=1120029,as=4344146,Fx=13145940;function y3(){return fu((t,e)=>{const n=(l,c,d,h,f)=>t(new Nt(d,h,c,18),f,0,l,0),i=new Nt(.066,.092,.81,36,64,!0),r=i.attributes.position,s=[];for(let l=0;l<r.count;l++){const c=r.getX(l),d=r.getY(l),h=r.getZ(l),f=Math.atan2(h,c),m=74*d+1.5*Math.sin(3*f+d*17)+.9*Math.cos(f-d*8),y=Math.pow(.5+.5*Math.sin(m),4),M=1+.028*Math.cos(f*6+12*d)+.055*Math.sin(.54*m)-.085*y;r.setXYZ(l,c*M,d,h*M),s.push(.88-.43*y+.08*Math.sin(18*f+d*60))}i.computeVertexNormals();const a=i.toNonIndexed();t(a,4674138,0,.39,0);const o=a.attributes.color;for(let l=0;l<o.count;l++){const c=s[i.index.getX(l)];o.setXYZ(l,o.getX(l)*c,o.getY(l)*c,o.getZ(l)*c)}i.dispose(),n(.86,.2,.054,.071,ia),n(.788,.026,.071,.072,Fx),n(.846,.083,.069,.07,Ho),n(.95,.054,.054,.059,as),n(.958,.012,.055,.057,10530748),e(.064,.09,.015,6384756,0,.845,.067),e(.054,.068,.015,Ho,0,.845,.074);for(let l=-1;l<=1;l++)e(.008,.033,.004,5633791,.014*l,.845,.082,0,0,-.26);n(.734,.034,.074,.075,1449767),n(.698,.011,.076,.077,15110462);for(let l=0;l<32;l++){const c=l*Math.PI/16;e(.006,.009,.01,9993061,.074*Math.cos(c),.738,.074*Math.sin(c),0,-c,0)}},!0)}function x3(t){return fu((e,n,i)=>{i(.052,.068,.077,ia,0,0,0,.2),i(.047,.051,.05,ia,0,-.027,.054),n(.029,.091,.106,as,t*.035,.006,.002,.12),n(.016,.071,.083,Ho,t*.049,.005,.006,.12);for(let r=0;r<3;r++)n(.008,.008,.066,as,t*.057,.023-r*.018,.008,.16);for(let r=0;r<8;r++)n(.004,.003,.009,11841952,t*.051,.044,.043-r*.012);i(.021,.025,.065,as,-t*.012,.055,-.002,.38,-t*.23),i(.019,.02,.035,ia,-t*.021,.069,-.049,.05,-t*.37)})}function _3(t){return fu((e,n,i)=>{for(let r=0;r<4;r++){const s=.043-r*.029,a=.053-(r===3?.012:0);i(.023,.016,.029,as,t*.022,s,0),n(.037,.027,a,ia,t*.01,s,-.024,0,t*.34),n(.059,.026,.028,as,-t*.029,s,-.046,0,t*.1),i(.018,.013,.022,ia,-t*.06,s,-.035),n(.016,.021,.031,Ho,t*.032,s,-.011,0,t*.25)}})}const Bn=(t,e,n)=>{const i=nx.clamp((n-t)/(e-t),0,1);return i*i*(3-2*i)},S3=new O(0,1,0);function M3(t,e,n){const i=n==="onyx",r=n==="flux"||n==="smg",s={onyx:.21,flux:.135,prism:.135,smg:.16,arx:.19,shotgun:.12,rpg90:-.02}[n],a=[-1,1].map(h=>{const f=new xn,m=_3(h);m.position.z=-.04,f.add(x3(h),m);const y=y3(),M=new O(h*(h<0?.29:.41),-.325,-.14),p=h<0?new O(i?-.069:-.078,i?-.086:-.049,i?.088:r?-.215:-.29):new O(.059,-.108,s);return t.add(y,f),{hand:f,curl:m,arm:y,anchor:p,side:h,elbow:M}}),o=fu((h,f)=>{f(.075,.166,.072,Ho,0,0,0),f(.081,.035,.078,as,0,-.07,0);for(let m=0;m<3;m++)f(.081,.008,.075,5364967,0,.046-m*.015,0);f(.072,.014,.066,Fx,0,.084,0)});a[0].hand.add(o),o.position.set(.073,.041,-.044);const l=new O,c=new O,d=new O;return(h,f,m)=>{const y=Bn(0,.21,m)-Bn(.74,1,m),M=Bn(.08,.29,m)-Bn(.71,.94,m),p=Bn(.29,.47,m)-Bn(.49,.66,m),u=Bn(.52,.66,m)-Bn(.7,.81,m);e.position.x+=.035*y,e.position.y+=.034*y-.026*p,e.rotation.y=(.12+.042*Number(i))*(1-h)+y*.48,e.rotation.z=-.07*(1-h)-y*.72+u*.14,e.rotation.x+=.15*y-.1*p+.06*u,o.visible=m>.43&&m<.71;for(const{hand:g,curl:v,arm:x,anchor:R,side:w,elbow:T}of a)g.position.copy(R).applyQuaternion(e.quaternion).add(e.position),g.quaternion.copy(e.quaternion),w<0?(d.set(.023-.147*p+.062*u,-.156-.147*p+.051*u,-.49+.118*p),g.position.lerp(d,M),g.position.y-=.014*f,g.rotateZ(.32*(1-M)-.48*M),g.rotateX(.21+.38*u),g.rotateY(-.18-.55*p),v.rotation.y=.82*(Bn(.06,.18,m)-Bn(.29,.44,m)+Bn(.67,.73,m)-Bn(.78,.93,m))):(g.rotateX(.21),g.rotateY(.18),v.rotation.y=-.1*f),c.set(0,-.03,.06).applyQuaternion(g.quaternion).add(g.position),l.subVectors(c,T),x.position.copy(T),x.scale.y=l.length(),x.quaternion.setFromUnitVectors(S3,l.normalize())}}function E3(t="grenade"){const e=new xn,n=t==="flashbang"?14870768:4937059,i=t==="flashbang"?3718648:15680580,r=new at(new Nt(.055,.055,.14,12),new vn({color:n,metalness:.65,roughness:.35}));e.add(r);const s=new at(new Nt(.06,.06,.028,12),new vn({color:i,emissive:i,emissiveIntensity:2.2}));s.position.y=.025,e.add(s);const a=new at(new Nt(.032,.042,.035,10),new vn({color:1976635,metalness:.8,roughness:.25}));return a.position.y=.082,e.add(a),e}function w3(){const t=new xn,e=new at(new Nt(.038,.038,.34,10),new vn({color:3359061,metalness:.8,roughness:.25}));e.rotation.x=Math.PI/2,t.add(e);const n=new at(new Uc(.048,.12,10),new vn({color:16347926,emissive:15357964,emissiveIntensity:1.5}));n.rotation.x=-Math.PI/2,n.position.z=-.22,t.add(n);const i=new at(new Uc(.045,.18,8),new fi({color:16436245,transparent:!0,opacity:.9}));return i.rotation.x=Math.PI/2,i.position.z=.24,t.add(i),t}function T3(){const t=new xn;t.add(new at(new Lp(.09,1),new fi({color:14198527})));const e=new cu(.14,.009,6,28),n=new fi({color:10179839});for(let i=0;i<3;i++){const r=new at(e,n);r.rotation.set(i*Math.PI/3,.6*i,0),t.add(r)}return t}function A3({killer:t,clock:e,tags:n,outs:i,until:r}){const s=Ti[t.method]?.name||Pt[t.weaponId]?.name||"Tag",[a]=pe.useState(()=>Math.max(0,r-performance.now()));return _.jsxs("section",{className:"tagRecap","aria-label":"Tag recap",children:[_.jsxs("header",{children:[_.jsxs("b",{children:[_.jsx("i",{})," TAGGED"]}),_.jsxs("span",{children:[e,"　·　MATCH LIVE"]})]}),_.jsxs("div",{className:"recapStripe",style:kp(t.tagCardId),children:[_.jsxs("div",{children:[_.jsxs("small",{children:[_.jsx(lp,{})," TAGGED BY"]}),_.jsx("strong",{style:{fontSize:"min(14vh,"+Math.min(8,64/Math.max(1,t.callsign.length))+"vw)"},children:t.callsign}),_.jsxs("span",{children:[_.jsx(Ty,{}),t.rank]})]}),_.jsx("img",{src:Up(t.weaponId,t.finishId),alt:""}),_.jsxs("b",{children:[s,t.damage?"　/　"+t.damage+" HP":""]})]}),_.jsxs("footer",{children:[_.jsxs("div",{children:[_.jsx("small",{children:"YOUR SCORE"}),_.jsxs("strong",{children:[n," ",n===1?"TAG":"TAGS","　·　",i," ",i===1?"OUT":"OUTS"]})]}),_.jsxs("div",{className:"respawn",children:[_.jsx(bS,{}),_.jsx("span",{children:"RESPAWN IN"}),_.jsxs("b",{children:[t.respawnSec,"s"]})]})]}),_.jsx("div",{className:"returnTrack",children:_.jsx("i",{style:{animationDelay:a-4e3+"ms"}})})]})}function Sd(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/60),i=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function C3({mode:t,room:e,localPlayerId:n,profile:i,recovering:r,onQuit:s}){const a=pe.useRef(null),o=pe.useRef(null),[l,c]=pe.useState([]),d=j=>j.id!==n&&(t==="ffa"||j.team!==e.players.find(C=>C.id===n)?.team);pe.useEffect(()=>c(j=>j.filter(C=>e.players.some(I=>I.id===C.id))),[e.players]);const[h,f]=pe.useState(!1),[m,y]=pe.useState(0),M=!!i.settings?.reduceFlash;pe.useEffect(()=>{const j=()=>{const C=A.current;C.firing=!1,z(),C.paused=!C.paused,C.paused&&We.stop(),S(I=>({...I,paused:C.paused}))};return window.addEventListener("lw-menu",j),()=>window.removeEventListener("lw-menu",j)},[]);const p=i.equippedWeapon||"arx",u=i.weaponFinishes&&i.weaponFinishes[p]||"standard",g=i.weaponUpgrades&&i.weaponUpgrades[p]||{},v=e&&e.armoryRules==="base",x=Pc(p,g,v),R=Pt[p]||Pt.arx,w=i.equippedGadget||"grenade",T=Ti[w]||Ti.grenade,L=(Lc[i.equippedTracer]||Lc.cyan).color;pe.useEffect(()=>{const j=A.current;j.localPlayers.length?j.localPlayers=j.localPlayers.filter(C=>{const I=e.players.find(B=>B.id===C.id);return I&&(C.reconnecting=I.reconnecting),!!I}):j.localPlayers=e.players.map(C=>({...C})),j.paused&&S(C=>({...C}))},[e.players]),pe.useEffect(()=>{if(!r)return;const j=A.current;j.firing=!1,j.guardPointer=null,N.current.active=!1,We.stop();for(const C of j.projectiles)dr(C.mesh);j.projectiles=[]},[r]);const[E,S]=pe.useState({hp:170,maxHp:170,ammo:x.magSize,maxAmmo:x.magSize,reserveMags:x.reserveMags,reloading:!1,ads:!1,gadgetCount:T.count,overdriveMs:0,timerSec:e.timeLeftSec??180,wave:1,score:0,kills:0,deaths:0,earnedLbucks:0,bossesDefeated:0,teamScores:{blue:0,red:0},bannerText:"",hitmarker:null,taggedBy:null,impact:null,firingCue:null,flashbangAlpha:0,shield:0,readyIn:0,paused:!1,visionPeople:[],visionCrosshair:null,visionLuma:128}),A=pe.useRef({hp:170,maxHp:170,ammo:x.magSize,reserveMags:x.reserveMags,reloading:!1,reloadEnd:0,ads:!1,firing:!1,nextShotAt:0,lastCue:-1/0,lastImpact:-1/0,gadgetCount:T.count,lastGadgetTime:-1/0,shieldUntil:0,readyAt:0,guardPointer:null,flashUntil:0,overdriveUntil:0,alive:!0,respawnAt:0,paused:!1,finished:!1,wave:1,waveClearing:!1,score:0,kills:0,deaths:0,earnedLbucks:0,bossesDefeated:0,timerSec:e.timeLeftSec??180,teamScores:{blue:0,red:0},baseYaw:null,touchYawOffset:0,touchPitchOffset:0,currentYaw:0,currentPitch:0,currentCompass:0,recoilPitch:0,recoilZ:0,adsLerp:0,projectiles:[],latestVision:{people:[],crosshairTarget:null,luma:128},localPlayers:[],bannerTimeout:null,hitTimeout:null,fireFn:null,reloadFn:null,gadgetFn:null,recenterFn:null}),H=j=>j.guardPointer===null&&performance.now()>=Math.max(j.shieldUntil,j.flashUntil),z=j=>{const C=A.current;C.guardPointer===null||j&&C.guardPointer!==j.pointerId||(C.guardPointer=null,C.shieldUntil>performance.now()&&(C.shieldUntil=0,C.readyAt=performance.now()+co,S(I=>({...I,shield:0,readyIn:co/1e3})),nt.send({type:"shield",active:!1})))},Y=j=>{const C=A.current,I=performance.now();if(!(!C.alive||!nt.connected||C.paused||C.guardPointer!==null||I<C.readyAt)){j.currentTarget.setPointerCapture(j.pointerId),C.guardPointer=j.pointerId,C.firing=!1,C.ads=!1;for(const B of C.projectiles)dr(B.mesh);C.projectiles=[],C.shieldUntil=I+vf,C.readyAt=C.shieldUntil+co,S(B=>({...B,ads:!1,shield:vf/1e3})),nt.send({type:"shield",active:!0})}},te=(j,C=2600)=>{S(I=>({...I,bannerText:j})),clearTimeout(A.current.bannerTimeout),A.current.bannerTimeout=setTimeout(()=>{S(I=>({...I,bannerText:""}))},C)},Q=(j,C)=>{const I=performance.now();S(B=>({...B,hitmarker:{id:I,type:j,dmg:C||B.hitmarker?.dmg||0}})),clearTimeout(A.current.hitTimeout),A.current.hitTimeout=setTimeout(()=>{S(B=>({...B,hitmarker:null}))},390)};pe.useEffect(()=>{f(!1),Ve.setCameraActive(!0);const j=Ve.isNative()?setInterval(()=>f(!Ve.hasCameraPermission()),1500):null;!Ve.isNative()&&!navigator.mediaDevices?.getUserMedia&&f(!0);let C=!1,I=null;return!Ve.isNative()&&navigator.mediaDevices?.getUserMedia&&navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:!1}).then(B=>{if(C)return B.getTracks().forEach(K=>K.stop());I=B,o.current&&(o.current.srcObject=B,o.current.play().catch(()=>{}))}).catch(()=>{C||f(!0)}),()=>{clearInterval(j),C=!0,Ve.setCameraActive(!1),I&&I.getTracks().forEach(B=>B.stop())}},[m]),pe.useEffect(()=>{if(e?.players){const j=e.players.find(I=>I.id===n),C=e.players.filter(I=>I.id!==n&&(t==="ffa"||I.team!==j?.team)).map(I=>({id:I.id,callsign:I.callsign,team:I.team,h:I.shirtColor?.h??-1,s:I.shirtColor?.s??.5,v:I.shirtColor?.v??.5,calibrated:!!I.shirtColor?.calibrated}));Ve.setVisionOpponents(C)}else Ve.setVisionOpponents([]);return()=>{Ve.setVisionOpponents([])}},[t,e,n]);const F=(j,C,I)=>{const B=A.current,K=performance.now();B.hp=j,K-B.lastImpact>180&&j>0&&(Ve.vibrate("incoming"),We.incoming(),B.lastImpact=K),S(J=>{const he=J.impact,k=he?.name===I&&K-he.at<450?he.amount:0;return{...J,hp:j,firingCue:null,impact:{name:I,amount:k+C,at:K}}})};pe.useEffect(()=>nt.subscribeMatch(C=>{const I=A.current;if(C.type==="shield_state"||C.type==="room_resumed"){const B=performance.now();I.shieldUntil=C.shieldMs?B+C.shieldMs:0,I.readyAt=B+(C.readyMs||0),C.shieldMs||(I.guardPointer=null),S(K=>({...K,shield:Math.ceil((C.shieldMs||0)/1e3),readyIn:Math.ceil((C.readyMs||0)/1e3)}))}if(C.type==="cast_result")C.message&&te(C.message,1100),Number.isInteger(C.charges)&&(I.gadgetCount=C.charges,S(B=>({...B,gadgetCount:C.charges})));else if(C.type==="shield_block")te(C.defending?"BLOCKED":"OPPONENT SHIELDED",650);else if(C.type==="room_resumed"){I.flashUntil=performance.now()+(C.flashMs||0),I.flashDuration=Nc;const B=C.room.players.find(he=>he.id===n);if(!B)return;const K=performance.now(),J=B.life!==I.localPlayers.find(he=>he.id===n)?.life;I.localPlayers=C.room.players.map(he=>({...he})),c(C.room.players.filter(he=>!he.alive&&d(he)).map(he=>({id:he.id,callsign:he.callsign,until:K+he.respawnMs}))),Object.assign(I,{alive:B.alive,hp:B.hp,kills:B.kills,deaths:B.deaths,earnedLbucks:40*B.kills,timerSec:C.room.timeLeftSec,teamScores:C.room.teamScores,firing:!1,respawnAt:B.alive?0:K+C.respawnMs,overdriveUntil:K+C.boostMs,gadgetCount:Math.min(J?T.count:I.gadgetCount,C.charges)}),(J||!B.alive)&&(I.ammo=x.magSize,I.reloading=!1,I.ads=!1,I.lastGadgetTime=-1/0,I.nextShotAt=0),S(he=>({...he,hp:B.hp,kills:B.kills,deaths:B.deaths,teamScores:I.teamScores,timerSec:I.timerSec,ammo:I.ammo,reloading:I.reloading,ads:I.ads,gadgetCount:I.gadgetCount,impact:null,firingCue:null,taggedBy:B.alive?null:{...C.killer,respawnSec:Math.ceil(C.respawnMs/1e3)}})),te("CONNECTION RESTORED",1400)}else if(C.type==="headings"){const B=performance.now();for(const[K,J]of C.samples){const he=I.localPlayers.find(k=>k.id===K);he&&K!==n&&Object.assign(he,{compass:J,seenAt:B})}}else if(C.type==="match_tick")I.timerSec=C.timeLeftSec,I.teamScores=C.teamScores||I.teamScores,S(B=>({...B,timerSec:C.timeLeftSec,teamScores:I.teamScores}));else if(C.type==="player_telemetry"){const B=I.localPlayers.find(K=>K.id===C.playerId);B&&Object.assign(B,{compass:C.compass,seenAt:performance.now()})}else if(C.type==="player_firing"&&I.alive){const B=I.localPlayers.find(K=>K.id===n);if(t==="ffa"||C.team!==B?.team){I.paused||We.remote();const K=performance.now();S(J=>J.impact?J:{...J,firingCue:{name:C.callsign,at:K}})}}else if(C.type==="cooldown_pulse"&&C.playerId===n){const B=C.hp-I.hp;I.hp=C.hp,B>0&&te("COOLDOWN OVERDRIVE · +"+B+" HP",2e3),S(K=>({...K,hp:C.hp}))}else if(C.type==="player_damaged")C.targetId===n?F(C.remainingHp,C.damage,C.attackerCallsign):C.attackerId===n&&(C.remainingHp>0&&We.hit(C.zone==="HEAD"),Ve.vibrate("hit"),Q(C.zone==="HEAD"?"head":"normal",C.damage));else if(C.type==="player_eliminated"){if(d(C.victim)){const J={id:C.victim.id,callsign:C.victim.callsign,until:performance.now()+(C.respawnMs||4e3)};c(he=>[...he.filter(k=>k.id!==J.id),J])}const B=I.localPlayers.find(J=>J.id===C.victim.id);B&&(B.alive=!1,B.deaths=C.deaths??B.deaths+1,B.seenAt=null),I.teamScores=C.teamScores||I.teamScores,S(J=>({...J,teamScores:I.teamScores}));const K=I.localPlayers.find(J=>J.id===C.killer.id);if(K&&(K.kills=C.kills),C.victim.id!==n&&te(`${C.killer.callsign}  ·  TAGGED  ·  ${C.victim.callsign}`,1800),C.killer.id===n&&(I.kills=C.kills,I.earnedLbucks=40*I.kills,We.kill(),Ve.vibrate("kill"),Q("kill",0),S(J=>({...J,kills:I.kills,earnedLbucks:I.earnedLbucks,teamScores:C.teamScores||J.teamScores}))),C.victim.id===n){I.alive=!1,I.reloading=!1,I.hp=0,I.deaths=C.deaths??I.deaths+1,I.ads=!1,I.overdriveUntil=0,I.flashUntil=0,I.guardPointer=null,I.shieldUntil=I.readyAt=0;for(const J of I.projectiles)dr(J.mesh);I.projectiles=[],I.firing=!1,I.respawnAt=performance.now()+(C.respawnMs||4e3),We.tagged(),Ve.vibrate("tagged"),S(J=>({...J,hp:0,ads:!1,reloading:!1,flashbangAlpha:0,overdriveMs:0,shield:0,readyIn:0,deaths:I.deaths,taggedBy:{...C.killer,weaponId:C.killer.weaponId,finishId:C.killer.finishId,tagCardId:C.killer.tagCardId,rank:C.killer.rank,respawnSec:Math.ceil((C.respawnMs||4e3)/1e3)}}))}}else if(C.type==="player_respawn"){c(K=>K.filter(J=>J.id!==C.playerId));const B=I.localPlayers.find(K=>K.id===C.playerId);B&&Object.assign(B,{alive:!0,life:C.life??(B.life||1)+1,seenAt:null}),C.playerId===n&&(I.alive=!0,We.play("revive",.42),I.hp=C.hp||170,I.ammo=x.magSize,I.gadgetCount=T.count,I.reloading=!1,I.respawnAt=0,I.nextShotAt=0,I.lastGadgetTime=-1/0,I.firing=!1,I.lastCue=-1/0,S(K=>({...K,hp:I.hp,ammo:I.ammo,gadgetCount:I.gadgetCount,taggedBy:null,impact:null,reloading:!1})))}else if(C.type==="flashbang_hit"&&I.alive&&C.targetId===n){const B=e?.players?.find(K=>K.id===n);(t==="ffa"||C.fromTeam!==B?.team)&&(We.flashbang(),Ve.vibrate("flashbang"),I.firing=!1,I.flashDuration=C.durationMs||Nc,I.flashUntil=performance.now()+I.flashDuration,S(K=>({...K,flashbangAlpha:1})))}else if(C.type==="blast_zone"){const B=e?.players?.find(K=>K.id===n);if((t==="ffa"||C.fromTeam!==B?.team)&&(We.explosion(),Ve.vibrate("explosion"),!C.serverDamage&&I.alive)){const K=Math.min(I.hp,Math.round((C.damage||75)*.65));F(Math.max(1,I.hp-K),K,C.fromCallsign)}}}),[n,t]),pe.useEffect(()=>{const j=a.current;if(!j)return;const C=A.current,I=new Set,B=(ue,me)=>{const De=setTimeout(()=>{I.delete(De),ue()},me);I.add(De)},K=j.clientWidth||window.innerWidth,J=j.clientHeight||window.innerHeight,he=i.settings?.graphics!=="battery",k=new Tp({alpha:!0,antialias:he,powerPreference:"high-performance"}),ie=he?Math.min(window.devicePixelRatio||1,2):1,se=p3(ie);k.setPixelRatio(ie),k.setSize(K,J),k.setClearColor(0,0),k.toneMapping=ru,k.toneMappingExposure=1.22,j.innerHTML="",j.appendChild(k.domElement);const W=new Ap,ee=new cn(64,K/J,.05,80);ee.rotation.order="YXZ",W.add(ee);const U=new jb(14874111,7492420,1.52);W.add(U);const ye=new ss(16772820,2.24);ye.position.set(3,6,4),W.add(ye);const oe=new ss(5824511,2.5);oe.position.set(-4,1.7,-4),W.add(oe);const Ee=g3(W,he,L),ve=new xn,Oe=Dx(p,u,v?{}:g);ve.add(Oe);const Te=v3(Oe,x.magSize),D=Oe.userData.muzzlePoint.clone(),b=new Px(L,0,1.05,1.65);b.position.copy(D),b.position.y+=.046,ve.add(b);const $=new O(.196,-.165,p==="onyx"?-.64:-.63),le=M3(ee,ve,p),ge=new O(0,Oe.userData.adsOffset.y,-.66);ve.position.copy($),ee.add(ve);const ce=(ue,me=3.2,De=!1)=>{De?We.flashbang():We.explosion(),Ve.vibrate(De?"flashbang":"explosion"),M||Ee.blast(ue,me,De)},Ie=(ue,me)=>{nt.connected&&nt.send({type:"tactical_event",gadget:me,damage:ue,bearing:C.currentCompass})},we=()=>{!nt.connected||C.reloading||!C.alive||C.paused||C.ammo>=x.magSize||(C.reloading=!0,C.reloadEnd=performance.now()+x.reloadMs,We.reload(x.reloadMs/1e3),Ve.vibrate("reload"),S(ue=>({...ue,reloading:!0})))},Re=(ue=!1)=>{const me=performance.now();if(!H(C)||!nt.connected||!C.alive||C.paused||C.reloading||C.finished)return;const De=me<C.overdriveUntil?1.35:1,ut=6e4/x.fireRate/De,dt=Zb(me,C.nextShotAt,ut,ue);if(dt===null)return;if(C.ammo<=0){We.emptyClick(),we();return}C.nextShotAt=dt,ee.updateMatrixWorld(),me-C.lastCue>=320&&(nt.send({type:"firing"}),C.lastCue=me),C.ammo-=1,C.recoilPitch=Math.min(.18,C.recoilPitch+x.recoil*.055),C.recoilZ=Math.min(.16,C.recoilZ+x.recoil*.065),b.intensity=M?0:he?.68:.19,We.fireWeapon(p),Ve.vibrate(`fire_${p}`);const tt=D.clone();ve.localToWorld(tt);const Kt=new O(0,0,-1).applyQuaternion(ee.quaternion).normalize();if(p==="rpg90"){const At=w3();At.position.copy(tt),At.quaternion.copy(ee.quaternion),W.add(At),C.projectiles.push({kind:"player_rocket",mesh:At,vel:Kt.clone().multiplyScalar(14.5),age:0,maxAge:2.2,damage:x.damage,blastRadius:x.blastRadius||3.8})}else if(M||Ee.shot(tt,Kt,C.ads),nt.connected){const At=C.latestVision?.crosshairTarget,$n=cg(C.localPlayers,n,t,At?.id,C.hasHeading?C.currentCompass:null,me,C.ads?26:18);if($n){const bi=$n.id===At?.id;nt.send({type:"report_hit",targetId:$n.id,targetLife:$n.life,damage:Math.round(x.damage*(bi?At.multiplier||1:.85)),zone:bi?At.zone:"TORSO",method:bi?"vision_pose_shirt":"compass_fallback"})}}S(At=>({...At,ammo:C.ammo})),C.ammo===0&&B(()=>{C.ammo||we()},220)},Ke=()=>{const ue=performance.now();if(!H(C)||!nt.connected||!C.alive||C.paused||C.gadgetCount<=0||ue-C.lastGadgetTime<T.cooldownMs)return;if(T.delayMs){if(!e.barrierRules)return te("UPDATE THE HOST TO USE THIS GADGET",1600);const dt=cg(C.localPlayers,n,t,C.latestVision?.crosshairTarget?.id,C.hasHeading?C.currentCompass:null,ue,C.ads?26:18);if(!dt)return te("NO TARGET",950);if(!nt.send({type:"tactical_event",gadget:w,targetId:dt.id,targetLife:dt.life}))return}if(C.lastGadgetTime=ue,C.gadgetCount-=1,S(dt=>({...dt,gadgetCount:C.gadgetCount})),w==="cooldown"){We.cooldownPulse(),Ve.vibrate("reload"),C.ammo=x.magSize,C.reloading=!1,C.overdriveUntil=ue+5e3,te("COOLDOWN OVERDRIVE",2e3),S(dt=>({...dt,ammo:C.ammo,reloading:!1,overdriveMs:5e3})),nt.send({type:"tactical_event",gadget:"cooldown"});return}We.uiClick(),Ve.vibrate("ui_tap");const me=w==="nova"?T3():E3(w),De=new O(-.18,-.1,-.45);ee.localToWorld(De),me.position.copy(De),W.add(me);const ut=new O(0,.28,-1).applyQuaternion(ee.quaternion).normalize();C.projectiles.push({kind:w==="flashbang"?"player_flashbang":"player_grenade",mesh:me,vel:ut.multiplyScalar(7.6),age:0,fuse:T.delayMs?T.delayMs/1e3:1.35,due:ue+(T.delayMs||1350),directed:!!T.delayMs,damage:T.damage,blastRadius:T.blastRadius})};C.fireFn=Re,C.reloadFn=we,C.gadgetFn=Ke,C.recenterFn=()=>{C.baseYaw=null,C.touchYawOffset=0,C.touchPitchOffset=0};let xe=0;const Pe=performance.now();let Be=Pe,He=0;const Ne=m3(ue=>nt.send(ue));let Je=!0,je=!1,ct=-1/0;k.compileAsync?k.compileAsync(W,ee).catch(()=>{}).finally(()=>{Je&&(je=!0)}):je=!0;const V=ue=>{xe=requestAnimationFrame(V);const me=Math.max(0,Math.min(.05,(ue-Be)/1e3));if(Be=ue,C.finished)return;const De=Ve.getSensorData(),ut=i.settings?.sensitivity||1;if(C.hasHeading=De?.active&&Number.isFinite(De.compass),C.alive&&C.hasHeading&&nt.connected&&Ne(ue,De.compass),De&&De.active){const Ft=-(De.yaw*Math.PI)/180;C.baseYaw===null&&(C.baseYaw=Ft);const $e=(Ft-C.baseYaw)*ut;C.currentYaw=$e+C.touchYawOffset,C.currentPitch=Math.max(-1.15,Math.min(1.15,De.pitch*Math.PI/180*ut+C.touchPitchOffset)),C.currentCompass=De.compass||0}else C.currentYaw=C.touchYawOffset,C.currentPitch=Math.max(-1.15,Math.min(1.15,C.touchPitchOffset));ee.rotation.y=C.currentYaw,ee.rotation.x=C.currentPitch+C.recoilPitch,ee.rotation.z=0,C.recoilPitch+=(0-C.recoilPitch)*Math.min(1,me*14),C.recoilZ+=(0-C.recoilZ)*Math.min(1,me*14),C.adsLerp+=((C.ads&&!C.reloading?1:0)-C.adsLerp)*Math.min(1,me*13);const dt=C.reloading?nx.clamp(1-(C.reloadEnd-ue)/x.reloadMs,0,1):0,tt=C.ads&&!C.reloading?64/(x.adsZoom||1.3):64;Math.abs(ee.fov-tt)>.08&&(ee.fov+=(tt-ee.fov)*Math.min(1,me*12),ee.updateProjectionMatrix());const Kt=Math.sin(ue*.0024)*.004*(1-C.adsLerp*.7),At=Math.cos(ue*.0048)*.003*(1-C.adsLerp*.7);ve.position.lerpVectors($,ge,C.adsLerp),ve.position.x+=Kt,ve.position.y+=At,ve.position.z+=C.recoilZ,ve.rotation.x=C.recoilPitch*1.6,le(C.adsLerp,Math.min(1,C.recoilZ*22),dt),b.intensity*=Math.exp(-me*26);const $n=C.latestVision?.luma;if(Number.isFinite($n)&&$n>0){const Ft=.88+Math.min(.61,$n/388);k.toneMappingExposure+=(Ft-k.toneMappingExposure)*Math.min(me*1.7,1)}C.reloading&&ue>=C.reloadEnd&&(C.reloading=!1,C.ammo=x.magSize,S(Ft=>({...Ft,reloading:!1,ammo:C.ammo}))),!C.paused&&C.firing&&R.fireMode==="auto"&&Re(!0);for(let Ft=C.projectiles.length-1;Ft>=0;Ft--){const $e=C.projectiles[Ft];if($e.age+=me,$e.kind==="player_grenade"||$e.kind==="player_flashbang"){if($e.vel.y-=13.5*me,$e.mesh.position.addScaledVector($e.vel,me),$e.mesh.rotation.x+=me*7,$e.mesh.rotation.z+=me*5,$e.mesh.position.y<-1.15&&($e.mesh.position.y=-1.15,$e.vel.y=Math.abs($e.vel.y)*.42,$e.vel.x*=.72,$e.vel.z*=.72),ue>=$e.due){const gt=$e.kind==="player_flashbang";ce($e.mesh.position.clone(),$e.blastRadius,gt),$e.directed||Ie($e.damage,"grenade"),dr($e.mesh),C.projectiles.splice(Ft,1)}}else $e.kind==="player_rocket"&&($e.mesh.position.addScaledVector($e.vel,me),($e.age>=$e.maxAge||$e.mesh.position.length()>16)&&(ce($e.mesh.position.clone(),$e.blastRadius,!1),Ie($e.damage,"rpg_blast"),dr($e.mesh),C.projectiles.splice(Ft,1)))}if(Ee.update(me),He+=me,He>=.085){He=0;const Ft=i.settings?.visionDebug;Ve.isNative()&&(C.latestVision=Ve.getLatestVision());const $e=C.latestVision;S(gt=>{const Fr=gt.impact&&ue-gt.impact.at<950?gt.impact:null,wa=gt.firingCue&&ue-gt.firingCue.at<550?gt.firingCue:null,Or=C.flashUntil>ue?Math.min(1,(C.flashUntil-ue)/(C.flashDuration*.72)):0,Ta=Math.max(0,Math.ceil((C.shieldUntil-ue)/1e3)),Aa=Math.max(0,Math.ceil((C.readyAt-ue)/1e3)),Zo=C.overdriveUntil>ue?5e3:0,Ko=gt.taggedBy?Math.max(1,Math.ceil((C.respawnAt-ue)/1e3)):null,Jo=gt.taggedBy&&gt.taggedBy.respawnSec!==Ko?{...gt.taggedBy,respawnSec:Ko}:gt.taggedBy;return!Ft&&Ta===gt.shield&&Aa===gt.readyIn&&gt.impact===Fr&&gt.firingCue===wa&&gt.flashbangAlpha===Or&&gt.overdriveMs===Zo&&gt.taggedBy===Jo?gt:{...gt,shield:Ta,readyIn:Aa,impact:Fr,firingCue:wa,flashbangAlpha:Or,overdriveMs:Zo,taggedBy:Jo,...Ft?{visionPeople:$e?.people||[],visionCrosshair:$e?.crosshairTarget,visionLuma:$e?.luma??128}:{}}})}const bi=C.alive&&!C.paused&&nt.connected,hi=se.sample(ue,bi&&je);hi&&k.setPixelRatio(hi),!(!je&&ue-Pe<4e3)&&(!bi&&ue-ct<100||(ct=ue,Te.update(C.ammo,C.reloading),k.render(W,ee)))};xe=requestAnimationFrame(V);const Ae=()=>{if(!j)return;const ue=j.clientWidth||window.innerWidth,me=j.clientHeight||window.innerHeight;ee.aspect=ue/me,ee.updateProjectionMatrix(),k.setSize(ue,me)},ae=()=>{z(),C.firing=!1,N.current.active=!1,We.stop()},de=()=>{document.hidden&&ae()};return document.addEventListener("visibilitychange",de),window.addEventListener("blur",ae),window.addEventListener("resize",Ae),()=>{Je=!1,document.removeEventListener("visibilitychange",de),window.removeEventListener("blur",ae),cancelAnimationFrame(xe),window.removeEventListener("resize",Ae),I.forEach(clearTimeout),clearTimeout(C.bannerTimeout),clearTimeout(C.hitTimeout),We.stop(),Te.dispose(),dr(W),C.projectiles=[],k.dispose(),k.forceContextLoss(),k.domElement.remove()}},[t,p,u]);const N=pe.useRef({active:!1,x:0,y:0}),G=j=>{N.current.active||(j.currentTarget.setPointerCapture?.(j.pointerId),N.current={active:!0,id:j.pointerId,x:j.clientX,y:j.clientY})},Z=j=>{if(!N.current.active||N.current.id!==j.pointerId)return;const C=j.clientX-N.current.x,I=j.clientY-N.current.y;N.current.x=j.clientX,N.current.y=j.clientY,A.current.touchYawOffset-=C*.0055,A.current.touchPitchOffset=Math.max(-1.05,Math.min(1.05,A.current.touchPitchOffset-I*.0045))},fe=j=>{N.current.id===j.pointerId&&(N.current.active=!1)};return _.jsxs("div",{className:"lw-screen-transparent",children:[!Ve.isNative()&&_.jsx("video",{ref:o,autoPlay:!0,playsInline:!0,muted:!0,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",zIndex:0,background:"radial-gradient(circle at 50% 40%, #243854, #0d1626)"}}),r&&_.jsx("div",{className:"networkRecovery",role:"status",children:_.jsxs("div",{children:[_.jsx("b",{children:"RECONNECTING…"}),_.jsx("span",{children:"Holding your place in the match"}),_.jsx("button",{className:"outline",onClick:s,children:"LEAVE MATCH"})]})}),h&&_.jsx("button",{className:"camProblem",onClick:()=>y(j=>j+1),children:window.isSecureContext||Ve.isNative()?"Camera unavailable · Tap to retry":"Camera needs HTTPS · Use the Android app or a secure link"}),_.jsx("div",{ref:a,onPointerDown:G,onPointerMove:Z,onPointerUp:fe,onPointerCancel:fe,onLostPointerCapture:fe,style:{position:"absolute",inset:0,zIndex:2}}),i.settings?.visionDebug&&E.visionPeople.length>0&&_.jsx("div",{style:{position:"absolute",inset:0,zIndex:4,pointerEvents:"none"},children:E.visionPeople.map((j,C)=>_.jsxs("div",{children:[_.jsx("div",{style:{position:"absolute",left:`${j.x*100}%`,top:`${j.y*100}%`,width:`${j.w*100}%`,height:`${j.h*100}%`,border:`1.5px solid ${E.visionCrosshair?.id===j.id?"#EF4444":"rgba(255,193,74,0.65)"}`,borderRadius:4,boxShadow:E.visionCrosshair?.id===j.id?"0 0 14px rgba(239,68,68,0.55)":"none"},children:_.jsxs("div",{style:{position:"absolute",top:-18,left:0,background:"rgba(15,29,52,0.82)",padding:"1px 6px",borderRadius:3,fontSize:10,fontWeight:800,color:E.visionCrosshair?.id===j.id?"#FCA5A5":"#67E8F9",whiteSpace:"nowrap"},children:[j.callsign," · ",j.distMeters,"m"]})}),i.settings?.visionDebug&&j.keypoints&&Object.entries(j.keypoints).map(([I,B])=>_.jsx("div",{style:{position:"absolute",left:`${B[0]*100}%`,top:`${B[1]*100}%`,width:7,height:7,borderRadius:"50%",background:"#ffbf47",transform:"translate(-50%, -50%)",boxShadow:"0 0 6px #ffbf47"}},I))]},j.id+C))}),_.jsxs("div",{style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",zIndex:5,pointerEvents:"none"},children:[E.ads?_.jsx("div",{style:{width:42,height:42,borderRadius:"50%",border:"1.5px solid rgba(255,193,74,0.85)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 12px rgba(255,193,74,0.4)"},children:_.jsx("div",{style:{width:5,height:5,borderRadius:"50%",background:E.visionCrosshair?"#EF4444":"#ffbf47"}})}):_.jsxs("div",{style:{position:"relative",width:28,height:28},children:[_.jsx("div",{style:{position:"absolute",left:13,top:0,width:2,height:7,background:E.visionCrosshair?"#EF4444":"rgba(255,255,255,0.85)"}}),_.jsx("div",{style:{position:"absolute",left:13,bottom:0,width:2,height:7,background:E.visionCrosshair?"#EF4444":"rgba(255,255,255,0.85)"}}),_.jsx("div",{style:{position:"absolute",top:13,left:0,width:7,height:2,background:E.visionCrosshair?"#EF4444":"rgba(255,255,255,0.85)"}}),_.jsx("div",{style:{position:"absolute",top:13,right:0,width:7,height:2,background:E.visionCrosshair?"#EF4444":"rgba(255,255,255,0.85)"}}),_.jsx("div",{style:{position:"absolute",left:12,top:12,width:4,height:4,borderRadius:"50%",background:E.visionCrosshair?"#EF4444":"#ffbf47"}})]}),E.hitmarker&&_.jsx("div",{className:"lw-hitmarker-anim",style:{position:"absolute",left:"50%",top:"50%",width:34,height:34},children:_.jsx("svg",{viewBox:"0 0 34 34",width:"34",height:"34",children:_.jsxs("g",{stroke:E.hitmarker.type==="kill"?"#EF4444":E.hitmarker.type==="head"?"#FACC15":"#FFFFFF",strokeWidth:"2.8",strokeLinecap:"round",children:[_.jsx("line",{x1:"4",y1:"4",x2:"12",y2:"12"}),_.jsx("line",{x1:"30",y1:"4",x2:"22",y2:"12"}),_.jsx("line",{x1:"4",y1:"30",x2:"12",y2:"22"}),_.jsx("line",{x1:"30",y1:"30",x2:"22",y2:"22"})]})})},E.hitmarker.id),E.hitmarker?.dmg>0&&_.jsx("strong",{className:"lw-damage-number",children:E.hitmarker.dmg},E.hitmarker.id),!E.taggedBy&&(E.reloading||E.ammo<=E.maxAmmo*.2)&&_.jsx("span",{className:"lw-ammo-warning",children:E.reloading?"RELOADING":E.ammo?"LOW AMMO":"EMPTY"})]}),!E.taggedBy&&E.hp>0&&E.hp<=E.maxHp*.3&&_.jsx("div",{className:"lw-low-health"}),E.impact&&_.jsx("div",{className:"lw-impact-rim"}),!E.taggedBy&&(E.impact||E.firingCue)&&_.jsx("div",{className:E.impact?"lw-alert lw-alert-hit":"lw-alert",children:E.impact?_.jsxs(_.Fragment,{children:[_.jsxs("b",{children:["−",E.impact.amount," HP"]})," ",E.impact.name]}):_.jsxs(_.Fragment,{children:[_.jsx("b",{children:"FIRING"})," ",E.firingCue.name]})}),E.overdriveMs>0&&_.jsx("div",{style:{position:"absolute",inset:0,zIndex:6,pointerEvents:"none",boxShadow:"inset 0 0 55px rgba(34, 211, 238, 0.48)"}}),E.shield>0&&_.jsx("div",{className:"shieldField",children:_.jsxs("span",{children:["SHIELDED　",E.shield,"s"]})}),E.flashbangAlpha>0&&_.jsxs(_.Fragment,{children:[_.jsx("div",{className:"flashWash"+(M?" dim":""),style:{opacity:E.flashbangAlpha}}),_.jsx("span",{className:"flashLabel",children:"FLASHED"})]}),!E.taggedBy&&_.jsx(h3,{rows:l}),_.jsxs("div",{className:"matchHud",children:[_.jsxs("header",{children:[_.jsx("button",{className:"roundCtrl pause","aria-label":"Pause",onClick:()=>window.dispatchEvent(new Event("lw-menu")),children:_.jsx(wS,{size:17})}),_.jsxs("div",{className:"readout life",children:[_.jsxs("b",{children:[Math.ceil(E.hp)," ",_.jsx("small",{children:"HP"})]}),_.jsx("i",{children:_.jsx("span",{style:{background:E.hp<=E.maxHp*.3?"#ff584f":"#b2f5d6",width:100*E.hp/E.maxHp+"%"}})})]}),_.jsxs("div",{className:"matchClock",children:[t==="teams"&&_.jsx("strong",{style:{color:"#8bcfff"},children:E.teamScores.blue}),_.jsx("span",{children:Sd(E.timerSec)}),t==="teams"&&_.jsx("strong",{style:{color:"#ff9187"},children:E.teamScores.red}),t!=="teams"&&_.jsxs("small",{children:[E.kills," TAGS"]})]}),_.jsxs("div",{className:"readout ammo",children:[_.jsxs("b",{style:{color:E.ammo<=E.maxAmmo*.2?"#ffbb64":"inherit"},children:[E.ammo," ",_.jsxs("small",{children:["/ ",E.maxAmmo]})]}),_.jsx("i",{children:E.reloading?_.jsx("span",{className:"reloadProgress",style:{animationDuration:x.reloadMs+"ms"}}):_.jsx("span",{style:{width:100*E.ammo/E.maxAmmo+"%"}})})]})]}),E.bannerText&&_.jsx("div",{className:"matchToast",children:E.bannerText}),_.jsxs("div",{className:"controls leftSide",children:[e.barrierRules&&_.jsxs("button",{className:"roundCtrl barrier","aria-label":"Hold shield","aria-pressed":E.shield>0,"data-cooling":!E.shield&&E.readyIn>0,onPointerDown:Y,onPointerUp:z,onPointerCancel:z,onLostPointerCapture:z,children:[_.jsx(NS,{}),E.shield?"GUARD":E.readyIn?E.readyIn+"s":"HOLD"]}),_.jsxs("button",{className:"roundCtrl gadgetAction "+w,"aria-label":T.name,disabled:!E.gadgetCount||E.shield>0||E.flashbangAlpha>0,onClick:()=>A.current.gadgetFn?.(),children:[w==="grenade"?_.jsx(by,{}):w==="flashbang"?_.jsx(up,{}):w==="nova"?_.jsx(Ry,{}):_.jsx(Ny,{}),w==="flashbang"?"FLASH":w==="nova"?"NOVA":"",_.jsx("small",{children:E.gadgetCount})]}),_.jsxs("button",{className:"roundCtrl mainCtrl","aria-pressed":E.ads,onClick:()=>{A.current.ads=!A.current.ads,We.uiClick(),S(j=>({...j,ads:A.current.ads}))},children:[_.jsx(lp,{}),"AIM"]})]}),_.jsxs("div",{className:"controls rightSide",children:[_.jsx("button",{className:"roundCtrl","aria-label":"Reload",onClick:()=>A.current.reloadFn?.(),children:_.jsx(RS,{style:{animation:E.reloading?"rotateReload .75s linear infinite":"none"}})}),_.jsx("button",{className:"roundCtrl mainCtrl fire",disabled:E.shield>0||E.flashbangAlpha>0,onPointerDown:j=>{!H(A.current)||!A.current.alive||(j.stopPropagation(),j.currentTarget.setPointerCapture(j.pointerId),A.current.firing=!0,A.current.fireFn?.())},onPointerUp:()=>{A.current.firing=!1},onLostPointerCapture:()=>{A.current.firing=!1},onPointerCancel:()=>{A.current.firing=!1},children:"FIRE"})]}),i.settings?.visionDebug&&_.jsxs("div",{style:{position:"absolute",bottom:10,left:"50%",transform:"translateX(-50%)",background:"rgba(10,18,30,0.8)",padding:"4px 12px",borderRadius:6,fontSize:11,color:"#67E8F9",display:"flex",gap:10},children:[_.jsxs("span",{children:[_.jsx(Cy,{size:12,style:{verticalAlign:-2}})," PEOPLE: ",E.visionPeople.length]}),_.jsxs("span",{children:["LUMA: ",E.visionLuma]}),_.jsxs("span",{children:["LOCK: ",E.visionCrosshair?`${E.visionCrosshair.callsign} (${E.visionCrosshair.zone})`:"NONE"]})]})]}),E.taggedBy&&_.jsx(A3,{killer:E.taggedBy,clock:Sd(E.timerSec),tags:E.kills,outs:E.deaths,until:A.current.respawnAt}),E.paused&&_.jsxs("div",{className:"liveMenu",children:[_.jsxs("div",{className:"board lw-scroll",children:[_.jsxs("div",{className:"micro",children:[_.jsx("span",{children:"#"}),_.jsx("span",{children:"PLAYER"}),_.jsx("span",{children:"TAGS"}),_.jsx("span",{children:"OUTS"})]}),Fy(A.current.localPlayers).map(j=>_.jsxs("div",{className:j.id===n?"mine":"",children:[_.jsx("span",{children:j.place}),_.jsx("b",{style:{color:t==="teams"?j.team==="blue"?"#93dafa":"#ff9382":"inherit"},children:j.callsign}),_.jsx("span",{children:j.kills}),_.jsx("span",{children:j.deaths})]},j.id))]}),_.jsxs("section",{children:[_.jsxs("strong",{className:"pageTitle",children:[Sd(E.timerSec),"　LIVE"]}),_.jsx("span",{children:"The match continues while this menu is open."}),_.jsx("button",{className:"primary",onClick:()=>window.dispatchEvent(new Event("lw-menu")),children:"RESUME MATCH"}),_.jsx("button",{className:"outline",onClick:()=>{A.current.recenterFn?.(),window.dispatchEvent(new Event("lw-menu"))},children:"RECENTER VIEW"}),_.jsx("button",{className:"outline",onClick:s,children:"LEAVE MATCH"})]})]})]})}const fh="lightwars_ar_profile_v3";function b3(){const t=R3();return!Ve.isNative()&&location.protocol.startsWith("http")&&t.settings.serverUrl==="ws://127.0.0.1:8080"&&(t.settings={...t.settings,serverUrl:location.origin}),t.playId||(t.playId=gf()),t}function R3(){try{const t=window.LightWarsNative?.loadProfile?.()||localStorage.getItem(fh);if(t){const e=JSON.parse(t);return{...Ui,...e,unlockedFinishes:[...new Set([...Ui.unlockedFinishes,...e.unlockedFinishes||[]])],unlockedWeapons:[...new Set([...Ui.unlockedWeapons,...e.unlockedWeapons||[]])],stats:{...Ui.stats,...e.stats||{}},settings:{...Ui.settings,...e.settings||{}},weaponFinishes:{...Ui.weaponFinishes,...e.weaponFinishes||{}},weaponUpgrades:{...Ui.weaponUpgrades,...e.weaponUpgrades||{}}}}}catch{}return{...Ui}}function P3(){const[t,e]=pe.useState(b3),[n,i]=pe.useState("home"),r=WS(t.settings,n),[s,a]=pe.useState(null),[o,l]=pe.useState(t.id),[c,d]=pe.useState(!1),[h,f]=pe.useState(null),[m,y]=pe.useState(!1),M=pe.useRef(!1),p=pe.useRef(null),[u,g]=pe.useState(""),v=F=>e(N=>({...N,settings:{...N.settings,...F}}));pe.useEffect(()=>{const F=document.documentElement;F.dataset.scene=t.settings.scene||"dawn",F.dataset.motion=t.settings.reducedMotion?"reduced":"full",F.dataset.power=t.settings.graphics},[t.settings]),pe.useEffect(()=>{if(!u)return;const F=setTimeout(()=>g(""),5e3);return()=>clearTimeout(F)},[u]),pe.useEffect(()=>{try{const F=JSON.stringify(t);window.LightWarsNative?.saveProfile?.(F),localStorage.setItem(fh,F)}catch{}},[t]),pe.useEffect(()=>We.bind(),[]),pe.useEffect(()=>We.setVolume(t.settings?.volume),[t.settings?.volume]),pe.useEffect(()=>{ZS(),We.setEnabled(t.settings?.sound!==!1),Ve.setHapticsEnabled(t.settings?.haptics!==!1)},[t.settings?.sound,t.settings?.haptics]),pe.useEffect(()=>{const F=()=>{nt.session&&(nt.disconnect(),y(!1),d(!1),a(null),i("home"))};return window.addEventListener("pagehide",F),()=>window.removeEventListener("pagehide",F)},[]),pe.useEffect(()=>(window.__lwBackPressed=()=>{if(n==="home"&&nt.session){nt.disconnect();return}if(n==="combat"&&m){L();return}if(n==="combat"){window.dispatchEvent(new Event("lw-menu"));return}if(n==="squad_room"||n==="podium"||n==="join"){L();return}n!=="home"&&i("home")},()=>{delete window.__lwBackPressed}),[n,c,m]),pe.useEffect(()=>nt.subscribe(F=>{switch(F.type){case"_reconnecting":y(!0);break;case"_disconnected":g(F.message||"Connection lost. Check the host and rejoin."),a(null),y(!1),d(!1),i(N=>["combat","squad_room"].includes(N)?"home":N);break;case"room_joined":p.current=F.clientId,l(F.clientId),a(F.room),d(!0),i("squad_room");break;case"room_resumed":y(!1),a(F.room),!F.result&&F.room.status==="lobby"&&i("squad_room");break;case"room_update":a(F.room);break;case"match_cancelled":y(!1),a(F.room),i("squad_room"),g("Match stopped. Waiting for enough players.");break;case"match_started":M.current=!1,a(F.room),i("combat"),g("");break;case"match_ended":{if(M.current)return;const N=F.standings.find(G=>G.id===p.current);if(!N)return;M.current=!0,a(F.room),y(!1),z({...F,mode:F.room.mode,earnedLbucks:80+40*N.kills},p.current);break}}}),[t]);const x=(F=t)=>{const N=F.equippedWeapon||"onyx",G=F.weaponUpgrades&&F.weaponUpgrades[N]||{},{gunLevel:Z,mk:fe}=fp(G);return{profileId:F.id,playId:F.settings.rememberTeams===!1?void 0:F.playId,upgrades:G,gadgetId:F.equippedGadget,callsign:F.callsign,weaponId:N,finishId:F.weaponFinishes&&F.weaponFinishes[N]||"standard",gunLevel:Z,gunMk:fe,tagCardId:F.equippedTagCard||"sunset_squadron",rank:tu(F.rating||1e3).name,shirtColor:F.shirtColor}},R=async(F,N)=>{if(g(""),!Ve.isNative()&&typeof window.DeviceOrientationEvent?.requestPermission=="function")try{window.DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}const G=x();await nt.enter(N?{type:"join_room",code:N,player:G}:{type:"create_room",mode:F,armoryRules:"base",durationSec:180,player:G},t.settings?.serverUrl)},w=F=>R(F),T=F=>R(null,F),L=()=>{y(!1),Ve.stopNearbyBeacon(),nt.disconnect(),d(!1),a(null),i("home")},E=F=>nt.send({type:"update_room_settings",armoryRules:F}),S=F=>nt.send({type:"update_player",player:{team:F}}),A=F=>{e(N=>({...N,shirtColor:F})),nt.send({type:"update_player",player:{shirtColor:F}})},H=()=>nt.send({type:"start_match"}),z=(F,N)=>{const{next:G,result:Z}=$S(t,F,N);e(G),f(Z),(!Ve.isNative()||t.settings.serverUrl!=="ws://127.0.0.1:8080")&&nt.submitLeaderboard(G.settings.serverUrl,{id:G.id,callsign:G.callsign,rating:G.rating,kills:G.stats.kills,wins:G.stats.wins,weaponId:G.equippedWeapon}),i("podium")},Y=(F,N)=>{e(G=>{if((G.lbucks||0)<N)return G;const Z=Array.from(new Set([...G.unlockedWeapons||[],F]));return{...G,lbucks:G.lbucks-N,unlockedWeapons:Z,equippedWeapon:F}})},te=(F,N,G)=>{e(Z=>{if((Z.lbucks||0)<G)return Z;const fe={...Z.weaponUpgrades&&Z.weaponUpgrades[F]||{}},j=Pt[F].parts[N].maxTier,C=Number(fe[N]||0);return C>=j?Z:(fe[N]=C+1,{...Z,lbucks:Z.lbucks-G,weaponUpgrades:{...Z.weaponUpgrades,[F]:fe}})})},Q=F=>{e(N=>{if(N.supplyDrops?.[0]!==F.rarity)return N;const G=(N.supplyDrops||[]).slice(1),Z={...N,supplyDrops:G};return F.type==="finish"?Z.unlockedFinishes=Array.from(new Set([...N.unlockedFinishes||[],F.id])):F.type==="tagCard"?Z.unlockedTagCards=Array.from(new Set([...N.unlockedTagCards||[],F.id])):F.type==="tracer"?Z.unlockedTracers=Array.from(new Set([...N.unlockedTracers||[],F.id])):F.type==="lbucks"&&(Z.lbucks=(N.lbucks||0)+(F.amount||150)),Z})};return n==="combat"&&s?_.jsx(C3,{recovering:m,mode:s.mode,room:s,localPlayerId:o,profile:t,onQuit:L},s.round):n==="squad_room"&&s?_.jsx(i3,{notice:u,room:s,localPlayerId:o,profile:t,onToggleArmoryRules:E,onDuration:F=>nt.send({type:"update_room_settings",durationSec:F}),onSwitchTeam:S,onSaveShirtColor:A,onStartMatch:H,onLeave:L}):n==="join"?_.jsx(r3,{local:Ve.isNative()&&t.settings.serverUrl==="ws://127.0.0.1:8080",onJoinCode:T,onBack:L}):n==="gunsmith"?_.jsx(s3,{profile:t,onEquipWeapon:F=>e(N=>({...N,equippedWeapon:F})),onUnlockWeapon:Y,onInstallUpgrade:te,onSelectFinish:(F,N)=>e(G=>({...G,weaponFinishes:{...G.weaponFinishes,[F]:N}})),onBack:()=>i("home")}):n==="locker"?_.jsx(o3,{profile:t,onUpdateCallsign:F=>e(N=>({...N,callsign:F})),onSelectTagCard:F=>e(N=>({...N,equippedTagCard:F})),onSelectGadget:F=>e(N=>({...N,equippedGadget:F})),onSelectTracer:F=>e(N=>({...N,equippedTracer:F})),onBack:()=>i("home")}):n==="supply_drops"?_.jsx(c3,{profile:t,onConsumeDrop:Q,onBack:()=>i("home")}):n==="podium"?_.jsx(u3,{result:h,localPlayerId:o,profile:t,onContinue:L,onPlayAgain:()=>{s?c&&nt.send({type:"return_to_lobby"})?i("squad_room"):L():i("home")}}):n==="leaderboard"?_.jsx(d3,{profile:t,onClear:()=>e(F=>({...F,squadMemory:[],playId:gf()})),serverUrl:t.settings?.serverUrl,onBack:()=>i("home")}):n==="settings"?_.jsx(f3,{updates:r,profile:t,onUpdateSettings:F=>e(N=>({...N,settings:{...N.settings,...F}})),onResetProgress:()=>{localStorage.removeItem(fh),e({...Ui,playId:gf(),id:"player_"+Math.random().toString(36).slice(2,9)})},onBack:()=>i("home")}):_.jsxs(_.Fragment,{children:[_.jsx(jS,{updates:r}),_.jsx(n3,{profile:t,onNavigate:F=>i(F),onCreateSquad:w,onPreferences:v,notice:u})]})}Md.createRoot(document.getElementById("root")).render(_.jsx(e_.StrictMode,{children:_.jsx(P3,{})}));
