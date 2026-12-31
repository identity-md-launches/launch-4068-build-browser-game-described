(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Hv={exports:{}},nh={},Gv={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ol=Symbol.for("react.element"),ry=Symbol.for("react.portal"),sy=Symbol.for("react.fragment"),oy=Symbol.for("react.strict_mode"),ay=Symbol.for("react.profiler"),ly=Symbol.for("react.provider"),cy=Symbol.for("react.context"),uy=Symbol.for("react.forward_ref"),hy=Symbol.for("react.suspense"),fy=Symbol.for("react.memo"),dy=Symbol.for("react.lazy"),sm=Symbol.iterator;function py(n){return n===null||typeof n!="object"?null:(n=sm&&n[sm]||n["@@iterator"],typeof n=="function"?n:null)}var Vv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wv=Object.assign,Xv={};function aa(n,e,t){this.props=n,this.context=e,this.refs=Xv,this.updater=t||Vv}aa.prototype.isReactComponent={};aa.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};aa.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function qv(){}qv.prototype=aa.prototype;function Cp(n,e,t){this.props=n,this.context=e,this.refs=Xv,this.updater=t||Vv}var Rp=Cp.prototype=new qv;Rp.constructor=Cp;Wv(Rp,aa.prototype);Rp.isPureReactComponent=!0;var om=Array.isArray,Yv=Object.prototype.hasOwnProperty,Pp={current:null},$v={key:!0,ref:!0,__self:!0,__source:!0};function Kv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Yv.call(e,i)&&!$v.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ol,type:n,key:s,ref:o,props:r,_owner:Pp.current}}function my(n,e){return{$$typeof:Ol,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Lp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Ol}function gy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var am=/\/+/g;function Th(n,e){return typeof n=="object"&&n!==null&&n.key!=null?gy(""+n.key):e.toString(36)}function Yc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Ol:case ry:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Th(o,0):i,om(r)?(t="",n!=null&&(t=n.replace(am,"$&/")+"/"),Yc(r,e,t,"",function(c){return c})):r!=null&&(Lp(r)&&(r=my(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(am,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",om(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Th(s,a);o+=Yc(s,e,t,l,r)}else if(l=py(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Th(s,a++),o+=Yc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function $l(n,e,t){if(n==null)return n;var i=[],r=0;return Yc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function vy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ri={current:null},$c={transition:null},_y={ReactCurrentDispatcher:ri,ReactCurrentBatchConfig:$c,ReactCurrentOwner:Pp};function Zv(){throw Error("act(...) is not supported in production builds of React.")}xt.Children={map:$l,forEach:function(n,e,t){$l(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return $l(n,function(){e++}),e},toArray:function(n){return $l(n,function(e){return e})||[]},only:function(n){if(!Lp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};xt.Component=aa;xt.Fragment=sy;xt.Profiler=ay;xt.PureComponent=Cp;xt.StrictMode=oy;xt.Suspense=hy;xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_y;xt.act=Zv;xt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Wv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Pp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Yv.call(e,l)&&!$v.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ol,type:n.type,key:r,ref:s,props:i,_owner:o}};xt.createContext=function(n){return n={$$typeof:cy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:ly,_context:n},n.Consumer=n};xt.createElement=Kv;xt.createFactory=function(n){var e=Kv.bind(null,n);return e.type=n,e};xt.createRef=function(){return{current:null}};xt.forwardRef=function(n){return{$$typeof:uy,render:n}};xt.isValidElement=Lp;xt.lazy=function(n){return{$$typeof:dy,_payload:{_status:-1,_result:n},_init:vy}};xt.memo=function(n,e){return{$$typeof:fy,type:n,compare:e===void 0?null:e}};xt.startTransition=function(n){var e=$c.transition;$c.transition={};try{n()}finally{$c.transition=e}};xt.unstable_act=Zv;xt.useCallback=function(n,e){return ri.current.useCallback(n,e)};xt.useContext=function(n){return ri.current.useContext(n)};xt.useDebugValue=function(){};xt.useDeferredValue=function(n){return ri.current.useDeferredValue(n)};xt.useEffect=function(n,e){return ri.current.useEffect(n,e)};xt.useId=function(){return ri.current.useId()};xt.useImperativeHandle=function(n,e,t){return ri.current.useImperativeHandle(n,e,t)};xt.useInsertionEffect=function(n,e){return ri.current.useInsertionEffect(n,e)};xt.useLayoutEffect=function(n,e){return ri.current.useLayoutEffect(n,e)};xt.useMemo=function(n,e){return ri.current.useMemo(n,e)};xt.useReducer=function(n,e,t){return ri.current.useReducer(n,e,t)};xt.useRef=function(n){return ri.current.useRef(n)};xt.useState=function(n){return ri.current.useState(n)};xt.useSyncExternalStore=function(n,e,t){return ri.current.useSyncExternalStore(n,e,t)};xt.useTransition=function(){return ri.current.useTransition()};xt.version="18.3.1";Gv.exports=xt;var qa=Gv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xy=qa,yy=Symbol.for("react.element"),My=Symbol.for("react.fragment"),Sy=Object.prototype.hasOwnProperty,wy=xy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ey={key:!0,ref:!0,__self:!0,__source:!0};function Jv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Sy.call(e,i)&&!Ey.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:yy,type:n,key:s,ref:o,props:r,_owner:wy.current}}nh.Fragment=My;nh.jsx=Jv;nh.jsxs=Jv;Hv.exports=nh;var Qv=Hv.exports;const Kc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Ty="arcade-sdk",by="arcade-host",jv=2,Of=/^[a-z][a-z0-9-]{1,23}$/,e_=4096;let Zc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Kc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},lm=!1,zf=new Set,kf="",Bf=null,Ya=!1,Hf=null,Oa=!1,Jc="",za=null;function Fs(n){window.parent!==window&&window.parent.postMessage({ns:Ty,v:jv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==by||e.v!==jv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(zf=new Set(e.owned.filter(t=>typeof t=="string"&&Of.test(t))),typeof e.saved=="string"&&e.saved.length<=e_&&(kf=e.saved),Oa=e.store===!0,Jc=typeof e.coin=="string"&&Of.test(e.coin)?e.coin:"",za==null||za(),za=null):e.type==="continue"&&Ya&&Bf?(Ya=!1,Bf()):e.type==="pause"&&Hf&&Hf())});function Ay(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);za=()=>{window.clearTimeout(t),e()},Fs({type:"hello"})})}const Fn={ready(){lm||(lm=!0,Fs({type:"ready"}))},gameplayStart(){Ya=!1,Fs({type:"gameplayStart"})},gameOver(n,e){Ya=!e,Fs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Zc=n},owns(n){return zf.has(n)},setOwnedForPreview(n){zf=new Set(n.filter(e=>Of.test(e)))},onContinue(n){Bf=n},onPause(n){Hf=n},hasStore(){return Oa},hasContinue(){return Oa&&Jc!==""},openStore(){Oa&&Fs({type:"store"})},offerContinue(){Oa&&Jc&&Ya&&Fs({type:"store",item:Jc})},loadSaved(){return kf},save(n){n.length>e_||(kf=n,Fs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Zc,stats:{...Zc.stats},camera:[...Zc.camera]}),writable:!1,configurable:!1});var t_={exports:{}},Ti={},n_={exports:{}},i_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(V,z){var Z=V.length;V.push(z);e:for(;0<Z;){var q=Z-1>>>1,j=V[q];if(0<r(j,z))V[q]=z,V[Z]=j,Z=q;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var z=V[0],Z=V.pop();if(Z!==z){V[0]=Z;e:for(var q=0,j=V.length,me=j>>>1;q<me;){var te=2*(q+1)-1,pe=V[te],X=te+1,Y=V[X];if(0>r(pe,Z))X<j&&0>r(Y,pe)?(V[q]=Y,V[X]=Z,q=X):(V[q]=pe,V[te]=Z,q=te);else if(X<j&&0>r(Y,Z))V[q]=Y,V[X]=Z,q=X;else break e}}return z}function r(V,z){var Z=V.sortIndex-z.sortIndex;return Z!==0?Z:V.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,p=!1,g=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(V){for(var z=t(c);z!==null;){if(z.callback===null)i(c);else if(z.startTime<=V)i(c),z.sortIndex=z.expirationTime,e(l,z);else break;z=t(c)}}function M(V){if(y=!1,x(V),!g)if(t(l)!==null)g=!0,W(E);else{var z=t(c);z!==null&&N(M,z.startTime-V)}}function E(V,z){g=!1,y&&(y=!1,d(S),S=-1),p=!0;var Z=f;try{for(x(z),h=t(l);h!==null&&(!(h.expirationTime>z)||V&&!R());){var q=h.callback;if(typeof q=="function"){h.callback=null,f=h.priorityLevel;var j=q(h.expirationTime<=z);z=n.unstable_now(),typeof j=="function"?h.callback=j:h===t(l)&&i(l),x(z)}else i(l);h=t(l)}if(h!==null)var me=!0;else{var te=t(c);te!==null&&N(M,te.startTime-z),me=!1}return me}finally{h=null,f=Z,p=!1}}var w=!1,_=null,S=-1,L=5,A=-1;function R(){return!(n.unstable_now()-A<L)}function B(){if(_!==null){var V=n.unstable_now();A=V;var z=!0;try{z=_(!0,V)}finally{z?D():(w=!1,_=null)}}else w=!1}var D;if(typeof m=="function")D=function(){m(B)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,O=C.port2;C.port1.onmessage=B,D=function(){O.postMessage(null)}}else D=function(){v(B,0)};function W(V){_=V,w||(w=!0,D())}function N(V,z){S=v(function(){V(n.unstable_now())},z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,W(E))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(V){switch(f){case 1:case 2:case 3:var z=3;break;default:z=f}var Z=f;f=z;try{return V()}finally{f=Z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,z){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Z=f;f=V;try{return z()}finally{f=Z}},n.unstable_scheduleCallback=function(V,z,Z){var q=n.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?q+Z:q):Z=q,V){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=Z+j,V={id:u++,callback:z,priorityLevel:V,startTime:Z,expirationTime:j,sortIndex:-1},Z>q?(V.sortIndex=Z,e(c,V),t(l)===null&&V===t(c)&&(y?(d(S),S=-1):y=!0,N(M,Z-q))):(V.sortIndex=j,e(l,V),g||p||(g=!0,W(E))),V},n.unstable_shouldYield=R,n.unstable_wrapCallback=function(V){var z=f;return function(){var Z=f;f=z;try{return V.apply(this,arguments)}finally{f=Z}}}})(i_);n_.exports=i_;var Cy=n_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ry=qa,wi=Cy;function De(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r_=new Set,al={};function to(n,e){Yo(n,e),Yo(n+"Capture",e)}function Yo(n,e){for(al[n]=e,n=0;n<e.length;n++)r_.add(e[n])}var Nr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gf=Object.prototype.hasOwnProperty,Py=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,cm={},um={};function Ly(n){return Gf.call(um,n)?!0:Gf.call(cm,n)?!1:Py.test(n)?um[n]=!0:(cm[n]=!0,!1)}function Iy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Ny(n,e,t,i){if(e===null||typeof e>"u"||Iy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function si(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Nn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Nn[n]=new si(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Nn[e]=new si(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Nn[n]=new si(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Nn[n]=new si(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Nn[n]=new si(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Nn[n]=new si(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Nn[n]=new si(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Nn[n]=new si(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Nn[n]=new si(n,5,!1,n.toLowerCase(),null,!1,!1)});var Ip=/[\-:]([a-z])/g;function Np(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Ip,Np);Nn[e]=new si(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Ip,Np);Nn[e]=new si(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Ip,Np);Nn[e]=new si(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Nn[n]=new si(n,1,!1,n.toLowerCase(),null,!1,!1)});Nn.xlinkHref=new si("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Nn[n]=new si(n,1,!1,n.toLowerCase(),null,!0,!0)});function Dp(n,e,t,i){var r=Nn.hasOwnProperty(e)?Nn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ny(e,t,r,i)&&(t=null),i||r===null?Ly(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var zr=Ry.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Kl=Symbol.for("react.element"),bo=Symbol.for("react.portal"),Ao=Symbol.for("react.fragment"),Up=Symbol.for("react.strict_mode"),Vf=Symbol.for("react.profiler"),s_=Symbol.for("react.provider"),o_=Symbol.for("react.context"),Fp=Symbol.for("react.forward_ref"),Wf=Symbol.for("react.suspense"),Xf=Symbol.for("react.suspense_list"),Op=Symbol.for("react.memo"),Zr=Symbol.for("react.lazy"),a_=Symbol.for("react.offscreen"),hm=Symbol.iterator;function ga(n){return n===null||typeof n!="object"?null:(n=hm&&n[hm]||n["@@iterator"],typeof n=="function"?n:null)}var an=Object.assign,bh;function ka(n){if(bh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);bh=e&&e[1]||""}return`
`+bh+n}var Ah=!1;function Ch(n,e){if(!n||Ah)return"";Ah=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Ah=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ka(n):""}function Dy(n){switch(n.tag){case 5:return ka(n.type);case 16:return ka("Lazy");case 13:return ka("Suspense");case 19:return ka("SuspenseList");case 0:case 2:case 15:return n=Ch(n.type,!1),n;case 11:return n=Ch(n.type.render,!1),n;case 1:return n=Ch(n.type,!0),n;default:return""}}function qf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ao:return"Fragment";case bo:return"Portal";case Vf:return"Profiler";case Up:return"StrictMode";case Wf:return"Suspense";case Xf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case o_:return(n.displayName||"Context")+".Consumer";case s_:return(n._context.displayName||"Context")+".Provider";case Fp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Op:return e=n.displayName||null,e!==null?e:qf(n.type)||"Memo";case Zr:e=n._payload,n=n._init;try{return qf(n(e))}catch{}}return null}function Uy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return qf(e);case 8:return e===Up?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function _s(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function l_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Fy(n){var e=l_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Zl(n){n._valueTracker||(n._valueTracker=Fy(n))}function c_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=l_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function xu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Yf(n,e){var t=e.checked;return an({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function fm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=_s(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function u_(n,e){e=e.checked,e!=null&&Dp(n,"checked",e,!1)}function $f(n,e){u_(n,e);var t=_s(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Kf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Kf(n,e.type,_s(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function dm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Kf(n,e,t){(e!=="number"||xu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ba=Array.isArray;function ko(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+_s(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Zf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(De(91));return an({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function pm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(De(92));if(Ba(t)){if(1<t.length)throw Error(De(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:_s(t)}}function h_(n,e){var t=_s(e.value),i=_s(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function mm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function f_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Jf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?f_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Jl,d_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Jl=Jl||document.createElement("div"),Jl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Jl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ll(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var $a={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Oy=["Webkit","ms","Moz","O"];Object.keys($a).forEach(function(n){Oy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),$a[e]=$a[n]})});function p_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||$a.hasOwnProperty(n)&&$a[n]?(""+e).trim():e+"px"}function m_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=p_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var zy=an({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qf(n,e){if(e){if(zy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(De(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(De(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(De(61))}if(e.style!=null&&typeof e.style!="object")throw Error(De(62))}}function jf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ed=null;function zp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var td=null,Bo=null,Ho=null;function gm(n){if(n=Bl(n)){if(typeof td!="function")throw Error(De(280));var e=n.stateNode;e&&(e=ah(e),td(n.stateNode,n.type,e))}}function g_(n){Bo?Ho?Ho.push(n):Ho=[n]:Bo=n}function v_(){if(Bo){var n=Bo,e=Ho;if(Ho=Bo=null,gm(n),e)for(n=0;n<e.length;n++)gm(e[n])}}function __(n,e){return n(e)}function x_(){}var Rh=!1;function y_(n,e,t){if(Rh)return n(e,t);Rh=!0;try{return __(n,e,t)}finally{Rh=!1,(Bo!==null||Ho!==null)&&(x_(),v_())}}function cl(n,e){var t=n.stateNode;if(t===null)return null;var i=ah(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(De(231,e,typeof t));return t}var nd=!1;if(Nr)try{var va={};Object.defineProperty(va,"passive",{get:function(){nd=!0}}),window.addEventListener("test",va,va),window.removeEventListener("test",va,va)}catch{nd=!1}function ky(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Ka=!1,yu=null,Mu=!1,id=null,By={onError:function(n){Ka=!0,yu=n}};function Hy(n,e,t,i,r,s,o,a,l){Ka=!1,yu=null,ky.apply(By,arguments)}function Gy(n,e,t,i,r,s,o,a,l){if(Hy.apply(this,arguments),Ka){if(Ka){var c=yu;Ka=!1,yu=null}else throw Error(De(198));Mu||(Mu=!0,id=c)}}function no(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function M_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function vm(n){if(no(n)!==n)throw Error(De(188))}function Vy(n){var e=n.alternate;if(!e){if(e=no(n),e===null)throw Error(De(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return vm(r),n;if(s===i)return vm(r),e;s=s.sibling}throw Error(De(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(De(189))}}if(t.alternate!==i)throw Error(De(190))}if(t.tag!==3)throw Error(De(188));return t.stateNode.current===t?n:e}function S_(n){return n=Vy(n),n!==null?w_(n):null}function w_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=w_(n);if(e!==null)return e;n=n.sibling}return null}var E_=wi.unstable_scheduleCallback,_m=wi.unstable_cancelCallback,Wy=wi.unstable_shouldYield,Xy=wi.unstable_requestPaint,fn=wi.unstable_now,qy=wi.unstable_getCurrentPriorityLevel,kp=wi.unstable_ImmediatePriority,T_=wi.unstable_UserBlockingPriority,Su=wi.unstable_NormalPriority,Yy=wi.unstable_LowPriority,b_=wi.unstable_IdlePriority,ih=null,ur=null;function $y(n){if(ur&&typeof ur.onCommitFiberRoot=="function")try{ur.onCommitFiberRoot(ih,n,void 0,(n.current.flags&128)===128)}catch{}}var Qi=Math.clz32?Math.clz32:Jy,Ky=Math.log,Zy=Math.LN2;function Jy(n){return n>>>=0,n===0?32:31-(Ky(n)/Zy|0)|0}var Ql=64,jl=4194304;function Ha(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function wu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ha(a):(s&=o,s!==0&&(i=Ha(s)))}else o=t&~r,o!==0?i=Ha(o):s!==0&&(i=Ha(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Qi(e),r=1<<t,i|=n[t],e&=~r;return i}function Qy(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jy(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Qi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=Qy(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function rd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function A_(){var n=Ql;return Ql<<=1,!(Ql&4194240)&&(Ql=64),n}function Ph(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function zl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Qi(e),n[e]=t}function eM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Qi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Bp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Qi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var zt=0;function C_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var R_,Hp,P_,L_,I_,sd=!1,ec=[],cs=null,us=null,hs=null,ul=new Map,hl=new Map,es=[],tM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xm(n,e){switch(n){case"focusin":case"focusout":cs=null;break;case"dragenter":case"dragleave":us=null;break;case"mouseover":case"mouseout":hs=null;break;case"pointerover":case"pointerout":ul.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(e.pointerId)}}function _a(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Bl(e),e!==null&&Hp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function nM(n,e,t,i,r){switch(e){case"focusin":return cs=_a(cs,n,e,t,i,r),!0;case"dragenter":return us=_a(us,n,e,t,i,r),!0;case"mouseover":return hs=_a(hs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ul.set(s,_a(ul.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,hl.set(s,_a(hl.get(s)||null,n,e,t,i,r)),!0}return!1}function N_(n){var e=Bs(n.target);if(e!==null){var t=no(e);if(t!==null){if(e=t.tag,e===13){if(e=M_(t),e!==null){n.blockedOn=e,I_(n.priority,function(){P_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Qc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=od(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);ed=i,t.target.dispatchEvent(i),ed=null}else return e=Bl(t),e!==null&&Hp(e),n.blockedOn=t,!1;e.shift()}return!0}function ym(n,e,t){Qc(n)&&t.delete(e)}function iM(){sd=!1,cs!==null&&Qc(cs)&&(cs=null),us!==null&&Qc(us)&&(us=null),hs!==null&&Qc(hs)&&(hs=null),ul.forEach(ym),hl.forEach(ym)}function xa(n,e){n.blockedOn===e&&(n.blockedOn=null,sd||(sd=!0,wi.unstable_scheduleCallback(wi.unstable_NormalPriority,iM)))}function fl(n){function e(r){return xa(r,n)}if(0<ec.length){xa(ec[0],n);for(var t=1;t<ec.length;t++){var i=ec[t];i.blockedOn===n&&(i.blockedOn=null)}}for(cs!==null&&xa(cs,n),us!==null&&xa(us,n),hs!==null&&xa(hs,n),ul.forEach(e),hl.forEach(e),t=0;t<es.length;t++)i=es[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<es.length&&(t=es[0],t.blockedOn===null);)N_(t),t.blockedOn===null&&es.shift()}var Go=zr.ReactCurrentBatchConfig,Eu=!0;function rM(n,e,t,i){var r=zt,s=Go.transition;Go.transition=null;try{zt=1,Gp(n,e,t,i)}finally{zt=r,Go.transition=s}}function sM(n,e,t,i){var r=zt,s=Go.transition;Go.transition=null;try{zt=4,Gp(n,e,t,i)}finally{zt=r,Go.transition=s}}function Gp(n,e,t,i){if(Eu){var r=od(n,e,t,i);if(r===null)Bh(n,e,i,Tu,t),xm(n,i);else if(nM(r,n,e,t,i))i.stopPropagation();else if(xm(n,i),e&4&&-1<tM.indexOf(n)){for(;r!==null;){var s=Bl(r);if(s!==null&&R_(s),s=od(n,e,t,i),s===null&&Bh(n,e,i,Tu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Bh(n,e,i,null,t)}}var Tu=null;function od(n,e,t,i){if(Tu=null,n=zp(i),n=Bs(n),n!==null)if(e=no(n),e===null)n=null;else if(t=e.tag,t===13){if(n=M_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Tu=n,null}function D_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qy()){case kp:return 1;case T_:return 4;case Su:case Yy:return 16;case b_:return 536870912;default:return 16}default:return 16}}var is=null,Vp=null,jc=null;function U_(){if(jc)return jc;var n,e=Vp,t=e.length,i,r="value"in is?is.value:is.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return jc=r.slice(n,1<i?1-i:void 0)}function eu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function tc(){return!0}function Mm(){return!1}function bi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?tc:Mm,this.isPropagationStopped=Mm,this}return an(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=tc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=tc)},persist:function(){},isPersistent:tc}),e}var la={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wp=bi(la),kl=an({},la,{view:0,detail:0}),oM=bi(kl),Lh,Ih,ya,rh=an({},kl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ya&&(ya&&n.type==="mousemove"?(Lh=n.screenX-ya.screenX,Ih=n.screenY-ya.screenY):Ih=Lh=0,ya=n),Lh)},movementY:function(n){return"movementY"in n?n.movementY:Ih}}),Sm=bi(rh),aM=an({},rh,{dataTransfer:0}),lM=bi(aM),cM=an({},kl,{relatedTarget:0}),Nh=bi(cM),uM=an({},la,{animationName:0,elapsedTime:0,pseudoElement:0}),hM=bi(uM),fM=an({},la,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),dM=bi(fM),pM=an({},la,{data:0}),wm=bi(pM),mM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _M(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=vM[n])?!!e[n]:!1}function Xp(){return _M}var xM=an({},kl,{key:function(n){if(n.key){var e=mM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=eu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?gM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xp,charCode:function(n){return n.type==="keypress"?eu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?eu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),yM=bi(xM),MM=an({},rh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Em=bi(MM),SM=an({},kl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xp}),wM=bi(SM),EM=an({},la,{propertyName:0,elapsedTime:0,pseudoElement:0}),TM=bi(EM),bM=an({},rh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),AM=bi(bM),CM=[9,13,27,32],qp=Nr&&"CompositionEvent"in window,Za=null;Nr&&"documentMode"in document&&(Za=document.documentMode);var RM=Nr&&"TextEvent"in window&&!Za,F_=Nr&&(!qp||Za&&8<Za&&11>=Za),Tm=" ",bm=!1;function O_(n,e){switch(n){case"keyup":return CM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function z_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Co=!1;function PM(n,e){switch(n){case"compositionend":return z_(e);case"keypress":return e.which!==32?null:(bm=!0,Tm);case"textInput":return n=e.data,n===Tm&&bm?null:n;default:return null}}function LM(n,e){if(Co)return n==="compositionend"||!qp&&O_(n,e)?(n=U_(),jc=Vp=is=null,Co=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return F_&&e.locale!=="ko"?null:e.data;default:return null}}var IM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Am(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!IM[n.type]:e==="textarea"}function k_(n,e,t,i){g_(i),e=bu(e,"onChange"),0<e.length&&(t=new Wp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ja=null,dl=null;function NM(n){Z_(n,0)}function sh(n){var e=Lo(n);if(c_(e))return n}function DM(n,e){if(n==="change")return e}var B_=!1;if(Nr){var Dh;if(Nr){var Uh="oninput"in document;if(!Uh){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),Uh=typeof Cm.oninput=="function"}Dh=Uh}else Dh=!1;B_=Dh&&(!document.documentMode||9<document.documentMode)}function Rm(){Ja&&(Ja.detachEvent("onpropertychange",H_),dl=Ja=null)}function H_(n){if(n.propertyName==="value"&&sh(dl)){var e=[];k_(e,dl,n,zp(n)),y_(NM,e)}}function UM(n,e,t){n==="focusin"?(Rm(),Ja=e,dl=t,Ja.attachEvent("onpropertychange",H_)):n==="focusout"&&Rm()}function FM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return sh(dl)}function OM(n,e){if(n==="click")return sh(e)}function zM(n,e){if(n==="input"||n==="change")return sh(e)}function kM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var tr=typeof Object.is=="function"?Object.is:kM;function pl(n,e){if(tr(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Gf.call(e,r)||!tr(n[r],e[r]))return!1}return!0}function Pm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Lm(n,e){var t=Pm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pm(t)}}function G_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?G_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function V_(){for(var n=window,e=xu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=xu(n.document)}return e}function Yp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function BM(n){var e=V_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&G_(t.ownerDocument.documentElement,t)){if(i!==null&&Yp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Lm(t,s);var o=Lm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var HM=Nr&&"documentMode"in document&&11>=document.documentMode,Ro=null,ad=null,Qa=null,ld=!1;function Im(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ld||Ro==null||Ro!==xu(i)||(i=Ro,"selectionStart"in i&&Yp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Qa&&pl(Qa,i)||(Qa=i,i=bu(ad,"onSelect"),0<i.length&&(e=new Wp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ro)))}function nc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Po={animationend:nc("Animation","AnimationEnd"),animationiteration:nc("Animation","AnimationIteration"),animationstart:nc("Animation","AnimationStart"),transitionend:nc("Transition","TransitionEnd")},Fh={},W_={};Nr&&(W_=document.createElement("div").style,"AnimationEvent"in window||(delete Po.animationend.animation,delete Po.animationiteration.animation,delete Po.animationstart.animation),"TransitionEvent"in window||delete Po.transitionend.transition);function oh(n){if(Fh[n])return Fh[n];if(!Po[n])return n;var e=Po[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in W_)return Fh[n]=e[t];return n}var X_=oh("animationend"),q_=oh("animationiteration"),Y_=oh("animationstart"),$_=oh("transitionend"),K_=new Map,Nm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ss(n,e){K_.set(n,e),to(e,[n])}for(var Oh=0;Oh<Nm.length;Oh++){var zh=Nm[Oh],GM=zh.toLowerCase(),VM=zh[0].toUpperCase()+zh.slice(1);Ss(GM,"on"+VM)}Ss(X_,"onAnimationEnd");Ss(q_,"onAnimationIteration");Ss(Y_,"onAnimationStart");Ss("dblclick","onDoubleClick");Ss("focusin","onFocus");Ss("focusout","onBlur");Ss($_,"onTransitionEnd");Yo("onMouseEnter",["mouseout","mouseover"]);Yo("onMouseLeave",["mouseout","mouseover"]);Yo("onPointerEnter",["pointerout","pointerover"]);Yo("onPointerLeave",["pointerout","pointerover"]);to("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));to("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));to("onBeforeInput",["compositionend","keypress","textInput","paste"]);to("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));to("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));to("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ga));function Dm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Gy(i,e,void 0,n),n.currentTarget=null}function Z_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Dm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Dm(r,a,c),s=l}}}if(Mu)throw n=id,Mu=!1,id=null,n}function Kt(n,e){var t=e[dd];t===void 0&&(t=e[dd]=new Set);var i=n+"__bubble";t.has(i)||(J_(e,n,2,!1),t.add(i))}function kh(n,e,t){var i=0;e&&(i|=4),J_(t,n,i,e)}var ic="_reactListening"+Math.random().toString(36).slice(2);function ml(n){if(!n[ic]){n[ic]=!0,r_.forEach(function(t){t!=="selectionchange"&&(WM.has(t)||kh(t,!1,n),kh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ic]||(e[ic]=!0,kh("selectionchange",!1,e))}}function J_(n,e,t,i){switch(D_(e)){case 1:var r=rM;break;case 4:r=sM;break;default:r=Gp}t=r.bind(null,e,t,n),r=void 0,!nd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Bh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Bs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}y_(function(){var c=s,u=zp(t),h=[];e:{var f=K_.get(n);if(f!==void 0){var p=Wp,g=n;switch(n){case"keypress":if(eu(t)===0)break e;case"keydown":case"keyup":p=yM;break;case"focusin":g="focus",p=Nh;break;case"focusout":g="blur",p=Nh;break;case"beforeblur":case"afterblur":p=Nh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=lM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=wM;break;case X_:case q_:case Y_:p=hM;break;case $_:p=TM;break;case"scroll":p=oM;break;case"wheel":p=AM;break;case"copy":case"cut":case"paste":p=dM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Em}var y=(e&4)!==0,v=!y&&n==="scroll",d=y?f!==null?f+"Capture":null:f;y=[];for(var m=c,x;m!==null;){x=m;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,d!==null&&(M=cl(m,d),M!=null&&y.push(gl(m,M,x)))),v)break;m=m.return}0<y.length&&(f=new p(f,g,null,t,u),h.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==ed&&(g=t.relatedTarget||t.fromElement)&&(Bs(g)||g[Dr]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=c,g=g?Bs(g):null,g!==null&&(v=no(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(y=Sm,M="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(y=Em,M="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?f:Lo(p),x=g==null?f:Lo(g),f=new y(M,m+"leave",p,t,u),f.target=v,f.relatedTarget=x,M=null,Bs(u)===c&&(y=new y(d,m+"enter",g,t,u),y.target=x,y.relatedTarget=v,M=y),v=M,p&&g)t:{for(y=p,d=g,m=0,x=y;x;x=so(x))m++;for(x=0,M=d;M;M=so(M))x++;for(;0<m-x;)y=so(y),m--;for(;0<x-m;)d=so(d),x--;for(;m--;){if(y===d||d!==null&&y===d.alternate)break t;y=so(y),d=so(d)}y=null}else y=null;p!==null&&Um(h,f,p,y,!1),g!==null&&v!==null&&Um(h,v,g,y,!0)}}e:{if(f=c?Lo(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var E=DM;else if(Am(f))if(B_)E=zM;else{E=FM;var w=UM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=OM);if(E&&(E=E(n,c))){k_(h,E,t,u);break e}w&&w(n,f,c),n==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&Kf(f,"number",f.value)}switch(w=c?Lo(c):window,n){case"focusin":(Am(w)||w.contentEditable==="true")&&(Ro=w,ad=c,Qa=null);break;case"focusout":Qa=ad=Ro=null;break;case"mousedown":ld=!0;break;case"contextmenu":case"mouseup":case"dragend":ld=!1,Im(h,t,u);break;case"selectionchange":if(HM)break;case"keydown":case"keyup":Im(h,t,u)}var _;if(qp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Co?O_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(F_&&t.locale!=="ko"&&(Co||S!=="onCompositionStart"?S==="onCompositionEnd"&&Co&&(_=U_()):(is=u,Vp="value"in is?is.value:is.textContent,Co=!0)),w=bu(c,S),0<w.length&&(S=new wm(S,n,null,t,u),h.push({event:S,listeners:w}),_?S.data=_:(_=z_(t),_!==null&&(S.data=_)))),(_=RM?PM(n,t):LM(n,t))&&(c=bu(c,"onBeforeInput"),0<c.length&&(u=new wm("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=_))}Z_(h,e)})}function gl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function bu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=cl(n,t),s!=null&&i.unshift(gl(n,s,r)),s=cl(n,e),s!=null&&i.push(gl(n,s,r))),n=n.return}return i}function so(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Um(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=cl(t,s),l!=null&&o.unshift(gl(t,l,a))):r||(l=cl(t,s),l!=null&&o.push(gl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var XM=/\r\n?/g,qM=/\u0000|\uFFFD/g;function Fm(n){return(typeof n=="string"?n:""+n).replace(XM,`
`).replace(qM,"")}function rc(n,e,t){if(e=Fm(e),Fm(n)!==e&&t)throw Error(De(425))}function Au(){}var cd=null,ud=null;function hd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var fd=typeof setTimeout=="function"?setTimeout:void 0,YM=typeof clearTimeout=="function"?clearTimeout:void 0,Om=typeof Promise=="function"?Promise:void 0,$M=typeof queueMicrotask=="function"?queueMicrotask:typeof Om<"u"?function(n){return Om.resolve(null).then(n).catch(KM)}:fd;function KM(n){setTimeout(function(){throw n})}function Hh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),fl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);fl(e)}function fs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function zm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ca=Math.random().toString(36).slice(2),lr="__reactFiber$"+ca,vl="__reactProps$"+ca,Dr="__reactContainer$"+ca,dd="__reactEvents$"+ca,ZM="__reactListeners$"+ca,JM="__reactHandles$"+ca;function Bs(n){var e=n[lr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Dr]||t[lr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=zm(n);n!==null;){if(t=n[lr])return t;n=zm(n)}return e}n=t,t=n.parentNode}return null}function Bl(n){return n=n[lr]||n[Dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Lo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(De(33))}function ah(n){return n[vl]||null}var pd=[],Io=-1;function ws(n){return{current:n}}function Qt(n){0>Io||(n.current=pd[Io],pd[Io]=null,Io--)}function qt(n,e){Io++,pd[Io]=n.current,n.current=e}var xs={},Yn=ws(xs),di=ws(!1),Ys=xs;function $o(n,e){var t=n.type.contextTypes;if(!t)return xs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function pi(n){return n=n.childContextTypes,n!=null}function Cu(){Qt(di),Qt(Yn)}function km(n,e,t){if(Yn.current!==xs)throw Error(De(168));qt(Yn,e),qt(di,t)}function Q_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(De(108,Uy(n)||"Unknown",r));return an({},t,i)}function Ru(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||xs,Ys=Yn.current,qt(Yn,n),qt(di,di.current),!0}function Bm(n,e,t){var i=n.stateNode;if(!i)throw Error(De(169));t?(n=Q_(n,e,Ys),i.__reactInternalMemoizedMergedChildContext=n,Qt(di),Qt(Yn),qt(Yn,n)):Qt(di),qt(di,t)}var wr=null,lh=!1,Gh=!1;function j_(n){wr===null?wr=[n]:wr.push(n)}function QM(n){lh=!0,j_(n)}function Es(){if(!Gh&&wr!==null){Gh=!0;var n=0,e=zt;try{var t=wr;for(zt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}wr=null,lh=!1}catch(r){throw wr!==null&&(wr=wr.slice(n+1)),E_(kp,Es),r}finally{zt=e,Gh=!1}}return null}var No=[],Do=0,Pu=null,Lu=0,Ri=[],Pi=0,$s=null,Er=1,Tr="";function Os(n,e){No[Do++]=Lu,No[Do++]=Pu,Pu=n,Lu=e}function ex(n,e,t){Ri[Pi++]=Er,Ri[Pi++]=Tr,Ri[Pi++]=$s,$s=n;var i=Er;n=Tr;var r=32-Qi(i)-1;i&=~(1<<r),t+=1;var s=32-Qi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Er=1<<32-Qi(e)+r|t<<r|i,Tr=s+n}else Er=1<<s|t<<r|i,Tr=n}function $p(n){n.return!==null&&(Os(n,1),ex(n,1,0))}function Kp(n){for(;n===Pu;)Pu=No[--Do],No[Do]=null,Lu=No[--Do],No[Do]=null;for(;n===$s;)$s=Ri[--Pi],Ri[Pi]=null,Tr=Ri[--Pi],Ri[Pi]=null,Er=Ri[--Pi],Ri[Pi]=null}var Si=null,Mi=null,jt=!1,Yi=null;function tx(n,e){var t=Ni(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Hm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Si=n,Mi=fs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Si=n,Mi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=$s!==null?{id:Er,overflow:Tr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ni(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Si=n,Mi=null,!0):!1;default:return!1}}function md(n){return(n.mode&1)!==0&&(n.flags&128)===0}function gd(n){if(jt){var e=Mi;if(e){var t=e;if(!Hm(n,e)){if(md(n))throw Error(De(418));e=fs(t.nextSibling);var i=Si;e&&Hm(n,e)?tx(i,t):(n.flags=n.flags&-4097|2,jt=!1,Si=n)}}else{if(md(n))throw Error(De(418));n.flags=n.flags&-4097|2,jt=!1,Si=n}}}function Gm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Si=n}function sc(n){if(n!==Si)return!1;if(!jt)return Gm(n),jt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!hd(n.type,n.memoizedProps)),e&&(e=Mi)){if(md(n))throw nx(),Error(De(418));for(;e;)tx(n,e),e=fs(e.nextSibling)}if(Gm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(De(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Mi=fs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Mi=null}}else Mi=Si?fs(n.stateNode.nextSibling):null;return!0}function nx(){for(var n=Mi;n;)n=fs(n.nextSibling)}function Ko(){Mi=Si=null,jt=!1}function Zp(n){Yi===null?Yi=[n]:Yi.push(n)}var jM=zr.ReactCurrentBatchConfig;function Ma(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(De(309));var i=t.stateNode}if(!i)throw Error(De(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(De(284));if(!t._owner)throw Error(De(290,n))}return n}function oc(n,e){throw n=Object.prototype.toString.call(e),Error(De(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Vm(n){var e=n._init;return e(n._payload)}function ix(n){function e(d,m){if(n){var x=d.deletions;x===null?(d.deletions=[m],d.flags|=16):x.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=gs(d,m),d.index=0,d.sibling=null,d}function s(d,m,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<m?(d.flags|=2,m):x):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,m,x,M){return m===null||m.tag!==6?(m=Kh(x,d.mode,M),m.return=d,m):(m=r(m,x),m.return=d,m)}function l(d,m,x,M){var E=x.type;return E===Ao?u(d,m,x.props.children,M,x.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Zr&&Vm(E)===m.type)?(M=r(m,x.props),M.ref=Ma(d,m,x),M.return=d,M):(M=au(x.type,x.key,x.props,null,d.mode,M),M.ref=Ma(d,m,x),M.return=d,M)}function c(d,m,x,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Zh(x,d.mode,M),m.return=d,m):(m=r(m,x.children||[]),m.return=d,m)}function u(d,m,x,M,E){return m===null||m.tag!==7?(m=Xs(x,d.mode,M,E),m.return=d,m):(m=r(m,x),m.return=d,m)}function h(d,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Kh(""+m,d.mode,x),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Kl:return x=au(m.type,m.key,m.props,null,d.mode,x),x.ref=Ma(d,null,m),x.return=d,x;case bo:return m=Zh(m,d.mode,x),m.return=d,m;case Zr:var M=m._init;return h(d,M(m._payload),x)}if(Ba(m)||ga(m))return m=Xs(m,d.mode,x,null),m.return=d,m;oc(d,m)}return null}function f(d,m,x,M){var E=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(d,m,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Kl:return x.key===E?l(d,m,x,M):null;case bo:return x.key===E?c(d,m,x,M):null;case Zr:return E=x._init,f(d,m,E(x._payload),M)}if(Ba(x)||ga(x))return E!==null?null:u(d,m,x,M,null);oc(d,x)}return null}function p(d,m,x,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(x)||null,a(m,d,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Kl:return d=d.get(M.key===null?x:M.key)||null,l(m,d,M,E);case bo:return d=d.get(M.key===null?x:M.key)||null,c(m,d,M,E);case Zr:var w=M._init;return p(d,m,x,w(M._payload),E)}if(Ba(M)||ga(M))return d=d.get(x)||null,u(m,d,M,E,null);oc(m,M)}return null}function g(d,m,x,M){for(var E=null,w=null,_=m,S=m=0,L=null;_!==null&&S<x.length;S++){_.index>S?(L=_,_=null):L=_.sibling;var A=f(d,_,x[S],M);if(A===null){_===null&&(_=L);break}n&&_&&A.alternate===null&&e(d,_),m=s(A,m,S),w===null?E=A:w.sibling=A,w=A,_=L}if(S===x.length)return t(d,_),jt&&Os(d,S),E;if(_===null){for(;S<x.length;S++)_=h(d,x[S],M),_!==null&&(m=s(_,m,S),w===null?E=_:w.sibling=_,w=_);return jt&&Os(d,S),E}for(_=i(d,_);S<x.length;S++)L=p(_,d,S,x[S],M),L!==null&&(n&&L.alternate!==null&&_.delete(L.key===null?S:L.key),m=s(L,m,S),w===null?E=L:w.sibling=L,w=L);return n&&_.forEach(function(R){return e(d,R)}),jt&&Os(d,S),E}function y(d,m,x,M){var E=ga(x);if(typeof E!="function")throw Error(De(150));if(x=E.call(x),x==null)throw Error(De(151));for(var w=E=null,_=m,S=m=0,L=null,A=x.next();_!==null&&!A.done;S++,A=x.next()){_.index>S?(L=_,_=null):L=_.sibling;var R=f(d,_,A.value,M);if(R===null){_===null&&(_=L);break}n&&_&&R.alternate===null&&e(d,_),m=s(R,m,S),w===null?E=R:w.sibling=R,w=R,_=L}if(A.done)return t(d,_),jt&&Os(d,S),E;if(_===null){for(;!A.done;S++,A=x.next())A=h(d,A.value,M),A!==null&&(m=s(A,m,S),w===null?E=A:w.sibling=A,w=A);return jt&&Os(d,S),E}for(_=i(d,_);!A.done;S++,A=x.next())A=p(_,d,S,A.value,M),A!==null&&(n&&A.alternate!==null&&_.delete(A.key===null?S:A.key),m=s(A,m,S),w===null?E=A:w.sibling=A,w=A);return n&&_.forEach(function(B){return e(d,B)}),jt&&Os(d,S),E}function v(d,m,x,M){if(typeof x=="object"&&x!==null&&x.type===Ao&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Kl:e:{for(var E=x.key,w=m;w!==null;){if(w.key===E){if(E=x.type,E===Ao){if(w.tag===7){t(d,w.sibling),m=r(w,x.props.children),m.return=d,d=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Zr&&Vm(E)===w.type){t(d,w.sibling),m=r(w,x.props),m.ref=Ma(d,w,x),m.return=d,d=m;break e}t(d,w);break}else e(d,w);w=w.sibling}x.type===Ao?(m=Xs(x.props.children,d.mode,M,x.key),m.return=d,d=m):(M=au(x.type,x.key,x.props,null,d.mode,M),M.ref=Ma(d,m,x),M.return=d,d=M)}return o(d);case bo:e:{for(w=x.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){t(d,m.sibling),m=r(m,x.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=Zh(x,d.mode,M),m.return=d,d=m}return o(d);case Zr:return w=x._init,v(d,m,w(x._payload),M)}if(Ba(x))return g(d,m,x,M);if(ga(x))return y(d,m,x,M);oc(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,x),m.return=d,d=m):(t(d,m),m=Kh(x,d.mode,M),m.return=d,d=m),o(d)):t(d,m)}return v}var Zo=ix(!0),rx=ix(!1),Iu=ws(null),Nu=null,Uo=null,Jp=null;function Qp(){Jp=Uo=Nu=null}function jp(n){var e=Iu.current;Qt(Iu),n._currentValue=e}function vd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Vo(n,e){Nu=n,Jp=Uo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(hi=!0),n.firstContext=null)}function Fi(n){var e=n._currentValue;if(Jp!==n)if(n={context:n,memoizedValue:e,next:null},Uo===null){if(Nu===null)throw Error(De(308));Uo=n,Nu.dependencies={lanes:0,firstContext:n}}else Uo=Uo.next=n;return e}var Hs=null;function e0(n){Hs===null?Hs=[n]:Hs.push(n)}function sx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,e0(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ur(n,i)}function Ur(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Jr=!1;function t0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ox(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Rr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ds(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Ct&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ur(n,t)}return r=i.interleaved,r===null?(e.next=e,e0(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ur(n,t)}function tu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Bp(n,t)}}function Wm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Du(n,e,t,i){var r=n.updateQueue;Jr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,y=a;switch(f=e,p=t,y.tag){case 1:if(g=y.payload,typeof g=="function"){h=g.call(p,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,f=typeof g=="function"?g.call(p,h,f):g,f==null)break e;h=an({},h,f);break e;case 2:Jr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Zs|=o,n.lanes=o,n.memoizedState=h}}function Xm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(De(191,r));r.call(i)}}}var Hl={},hr=ws(Hl),_l=ws(Hl),xl=ws(Hl);function Gs(n){if(n===Hl)throw Error(De(174));return n}function n0(n,e){switch(qt(xl,e),qt(_l,n),qt(hr,Hl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Jf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Jf(e,n)}Qt(hr),qt(hr,e)}function Jo(){Qt(hr),Qt(_l),Qt(xl)}function ax(n){Gs(xl.current);var e=Gs(hr.current),t=Jf(e,n.type);e!==t&&(qt(_l,n),qt(hr,t))}function i0(n){_l.current===n&&(Qt(hr),Qt(_l))}var nn=ws(0);function Uu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Vh=[];function r0(){for(var n=0;n<Vh.length;n++)Vh[n]._workInProgressVersionPrimary=null;Vh.length=0}var nu=zr.ReactCurrentDispatcher,Wh=zr.ReactCurrentBatchConfig,Ks=0,on=null,xn=null,Tn=null,Fu=!1,ja=!1,yl=0,eS=0;function On(){throw Error(De(321))}function s0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!tr(n[t],e[t]))return!1;return!0}function o0(n,e,t,i,r,s){if(Ks=s,on=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,nu.current=n===null||n.memoizedState===null?rS:sS,n=t(i,r),ja){s=0;do{if(ja=!1,yl=0,25<=s)throw Error(De(301));s+=1,Tn=xn=null,e.updateQueue=null,nu.current=oS,n=t(i,r)}while(ja)}if(nu.current=Ou,e=xn!==null&&xn.next!==null,Ks=0,Tn=xn=on=null,Fu=!1,e)throw Error(De(300));return n}function a0(){var n=yl!==0;return yl=0,n}function or(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?on.memoizedState=Tn=n:Tn=Tn.next=n,Tn}function Oi(){if(xn===null){var n=on.alternate;n=n!==null?n.memoizedState:null}else n=xn.next;var e=Tn===null?on.memoizedState:Tn.next;if(e!==null)Tn=e,xn=n;else{if(n===null)throw Error(De(310));xn=n,n={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},Tn===null?on.memoizedState=Tn=n:Tn=Tn.next=n}return Tn}function Ml(n,e){return typeof e=="function"?e(n):e}function Xh(n){var e=Oi(),t=e.queue;if(t===null)throw Error(De(311));t.lastRenderedReducer=n;var i=xn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Ks&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,on.lanes|=u,Zs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,tr(i,e.memoizedState)||(hi=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,on.lanes|=s,Zs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function qh(n){var e=Oi(),t=e.queue;if(t===null)throw Error(De(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);tr(s,e.memoizedState)||(hi=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function lx(){}function cx(n,e){var t=on,i=Oi(),r=e(),s=!tr(i.memoizedState,r);if(s&&(i.memoizedState=r,hi=!0),i=i.queue,l0(fx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Tn!==null&&Tn.memoizedState.tag&1){if(t.flags|=2048,Sl(9,hx.bind(null,t,i,r,e),void 0,null),bn===null)throw Error(De(349));Ks&30||ux(t,e,r)}return r}function ux(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=on.updateQueue,e===null?(e={lastEffect:null,stores:null},on.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function hx(n,e,t,i){e.value=t,e.getSnapshot=i,dx(e)&&px(n)}function fx(n,e,t){return t(function(){dx(e)&&px(n)})}function dx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!tr(n,t)}catch{return!0}}function px(n){var e=Ur(n,1);e!==null&&ji(e,n,1,-1)}function qm(n){var e=or();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ml,lastRenderedState:n},e.queue=n,n=n.dispatch=iS.bind(null,on,n),[e.memoizedState,n]}function Sl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=on.updateQueue,e===null?(e={lastEffect:null,stores:null},on.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function mx(){return Oi().memoizedState}function iu(n,e,t,i){var r=or();on.flags|=n,r.memoizedState=Sl(1|e,t,void 0,i===void 0?null:i)}function ch(n,e,t,i){var r=Oi();i=i===void 0?null:i;var s=void 0;if(xn!==null){var o=xn.memoizedState;if(s=o.destroy,i!==null&&s0(i,o.deps)){r.memoizedState=Sl(e,t,s,i);return}}on.flags|=n,r.memoizedState=Sl(1|e,t,s,i)}function Ym(n,e){return iu(8390656,8,n,e)}function l0(n,e){return ch(2048,8,n,e)}function gx(n,e){return ch(4,2,n,e)}function vx(n,e){return ch(4,4,n,e)}function _x(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function xx(n,e,t){return t=t!=null?t.concat([n]):null,ch(4,4,_x.bind(null,e,n),t)}function c0(){}function yx(n,e){var t=Oi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&s0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Mx(n,e){var t=Oi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&s0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Sx(n,e,t){return Ks&21?(tr(t,e)||(t=A_(),on.lanes|=t,Zs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,hi=!0),n.memoizedState=t)}function tS(n,e){var t=zt;zt=t!==0&&4>t?t:4,n(!0);var i=Wh.transition;Wh.transition={};try{n(!1),e()}finally{zt=t,Wh.transition=i}}function wx(){return Oi().memoizedState}function nS(n,e,t){var i=ms(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Ex(n))Tx(e,t);else if(t=sx(n,e,t,i),t!==null){var r=ti();ji(t,n,i,r),bx(t,e,i)}}function iS(n,e,t){var i=ms(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ex(n))Tx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,tr(a,o)){var l=e.interleaved;l===null?(r.next=r,e0(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=sx(n,e,r,i),t!==null&&(r=ti(),ji(t,n,i,r),bx(t,e,i))}}function Ex(n){var e=n.alternate;return n===on||e!==null&&e===on}function Tx(n,e){ja=Fu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function bx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Bp(n,t)}}var Ou={readContext:Fi,useCallback:On,useContext:On,useEffect:On,useImperativeHandle:On,useInsertionEffect:On,useLayoutEffect:On,useMemo:On,useReducer:On,useRef:On,useState:On,useDebugValue:On,useDeferredValue:On,useTransition:On,useMutableSource:On,useSyncExternalStore:On,useId:On,unstable_isNewReconciler:!1},rS={readContext:Fi,useCallback:function(n,e){return or().memoizedState=[n,e===void 0?null:e],n},useContext:Fi,useEffect:Ym,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,iu(4194308,4,_x.bind(null,e,n),t)},useLayoutEffect:function(n,e){return iu(4194308,4,n,e)},useInsertionEffect:function(n,e){return iu(4,2,n,e)},useMemo:function(n,e){var t=or();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=or();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=nS.bind(null,on,n),[i.memoizedState,n]},useRef:function(n){var e=or();return n={current:n},e.memoizedState=n},useState:qm,useDebugValue:c0,useDeferredValue:function(n){return or().memoizedState=n},useTransition:function(){var n=qm(!1),e=n[0];return n=tS.bind(null,n[1]),or().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=on,r=or();if(jt){if(t===void 0)throw Error(De(407));t=t()}else{if(t=e(),bn===null)throw Error(De(349));Ks&30||ux(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Ym(fx.bind(null,i,s,n),[n]),i.flags|=2048,Sl(9,hx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=or(),e=bn.identifierPrefix;if(jt){var t=Tr,i=Er;t=(i&~(1<<32-Qi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=yl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=eS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},sS={readContext:Fi,useCallback:yx,useContext:Fi,useEffect:l0,useImperativeHandle:xx,useInsertionEffect:gx,useLayoutEffect:vx,useMemo:Mx,useReducer:Xh,useRef:mx,useState:function(){return Xh(Ml)},useDebugValue:c0,useDeferredValue:function(n){var e=Oi();return Sx(e,xn.memoizedState,n)},useTransition:function(){var n=Xh(Ml)[0],e=Oi().memoizedState;return[n,e]},useMutableSource:lx,useSyncExternalStore:cx,useId:wx,unstable_isNewReconciler:!1},oS={readContext:Fi,useCallback:yx,useContext:Fi,useEffect:l0,useImperativeHandle:xx,useInsertionEffect:gx,useLayoutEffect:vx,useMemo:Mx,useReducer:qh,useRef:mx,useState:function(){return qh(Ml)},useDebugValue:c0,useDeferredValue:function(n){var e=Oi();return xn===null?e.memoizedState=n:Sx(e,xn.memoizedState,n)},useTransition:function(){var n=qh(Ml)[0],e=Oi().memoizedState;return[n,e]},useMutableSource:lx,useSyncExternalStore:cx,useId:wx,unstable_isNewReconciler:!1};function Wi(n,e){if(n&&n.defaultProps){e=an({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function _d(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:an({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var uh={isMounted:function(n){return(n=n._reactInternals)?no(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=ti(),r=ms(n),s=Rr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ds(n,s,r),e!==null&&(ji(e,n,r,i),tu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=ti(),r=ms(n),s=Rr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ds(n,s,r),e!==null&&(ji(e,n,r,i),tu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ti(),i=ms(n),r=Rr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ds(n,r,i),e!==null&&(ji(e,n,i,t),tu(e,n,i))}};function $m(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!pl(t,i)||!pl(r,s):!0}function Ax(n,e,t){var i=!1,r=xs,s=e.contextType;return typeof s=="object"&&s!==null?s=Fi(s):(r=pi(e)?Ys:Yn.current,i=e.contextTypes,s=(i=i!=null)?$o(n,r):xs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=uh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Km(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&uh.enqueueReplaceState(e,e.state,null)}function xd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},t0(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Fi(s):(s=pi(e)?Ys:Yn.current,r.context=$o(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(_d(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&uh.enqueueReplaceState(r,r.state,null),Du(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Qo(n,e){try{var t="",i=e;do t+=Dy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Yh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function yd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var aS=typeof WeakMap=="function"?WeakMap:Map;function Cx(n,e,t){t=Rr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ku||(ku=!0,Pd=i),yd(n,e)},t}function Rx(n,e,t){t=Rr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){yd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){yd(n,e),typeof i!="function"&&(ps===null?ps=new Set([this]):ps.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Zm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new aS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=MS.bind(null,n,e,t),e.then(n,n))}function Jm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Qm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Rr(-1,1),e.tag=2,ds(t,e,1))),t.lanes|=1),n)}var lS=zr.ReactCurrentOwner,hi=!1;function Qn(n,e,t,i){e.child=n===null?rx(e,null,t,i):Zo(e,n.child,t,i)}function jm(n,e,t,i,r){t=t.render;var s=e.ref;return Vo(e,r),i=o0(n,e,t,i,s,r),t=a0(),n!==null&&!hi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Fr(n,e,r)):(jt&&t&&$p(e),e.flags|=1,Qn(n,e,i,r),e.child)}function eg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!v0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Px(n,e,s,i,r)):(n=au(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:pl,t(o,i)&&n.ref===e.ref)return Fr(n,e,r)}return e.flags|=1,n=gs(s,i),n.ref=e.ref,n.return=e,e.child=n}function Px(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(pl(s,i)&&n.ref===e.ref)if(hi=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(hi=!0);else return e.lanes=n.lanes,Fr(n,e,r)}return Md(n,e,t,i,r)}function Lx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},qt(Oo,_i),_i|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,qt(Oo,_i),_i|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,qt(Oo,_i),_i|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,qt(Oo,_i),_i|=i;return Qn(n,e,r,t),e.child}function Ix(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Md(n,e,t,i,r){var s=pi(t)?Ys:Yn.current;return s=$o(e,s),Vo(e,r),t=o0(n,e,t,i,s,r),i=a0(),n!==null&&!hi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Fr(n,e,r)):(jt&&i&&$p(e),e.flags|=1,Qn(n,e,t,r),e.child)}function tg(n,e,t,i,r){if(pi(t)){var s=!0;Ru(e)}else s=!1;if(Vo(e,r),e.stateNode===null)ru(n,e),Ax(e,t,i),xd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Fi(c):(c=pi(t)?Ys:Yn.current,c=$o(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Km(e,o,i,c),Jr=!1;var f=e.memoizedState;o.state=f,Du(e,i,o,r),l=e.memoizedState,a!==i||f!==l||di.current||Jr?(typeof u=="function"&&(_d(e,t,u,i),l=e.memoizedState),(a=Jr||$m(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,ox(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Wi(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Fi(l):(l=pi(t)?Ys:Yn.current,l=$o(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&Km(e,o,i,l),Jr=!1,f=e.memoizedState,o.state=f,Du(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||di.current||Jr?(typeof p=="function"&&(_d(e,t,p,i),g=e.memoizedState),(c=Jr||$m(e,t,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Sd(n,e,t,i,s,r)}function Sd(n,e,t,i,r,s){Ix(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Bm(e,t,!1),Fr(n,e,s);i=e.stateNode,lS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Zo(e,n.child,null,s),e.child=Zo(e,null,a,s)):Qn(n,e,a,s),e.memoizedState=i.state,r&&Bm(e,t,!0),e.child}function Nx(n){var e=n.stateNode;e.pendingContext?km(n,e.pendingContext,e.pendingContext!==e.context):e.context&&km(n,e.context,!1),n0(n,e.containerInfo)}function ng(n,e,t,i,r){return Ko(),Zp(r),e.flags|=256,Qn(n,e,t,i),e.child}var wd={dehydrated:null,treeContext:null,retryLane:0};function Ed(n){return{baseLanes:n,cachePool:null,transitions:null}}function Dx(n,e,t){var i=e.pendingProps,r=nn.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),qt(nn,r&1),n===null)return gd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=dh(o,i,0,null),n=Xs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Ed(t),e.memoizedState=wd,n):u0(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return cS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=gs(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=gs(a,s):(s=Xs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Ed(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=wd,i}return s=n.child,n=s.sibling,i=gs(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function u0(n,e){return e=dh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ac(n,e,t,i){return i!==null&&Zp(i),Zo(e,n.child,null,t),n=u0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function cS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Yh(Error(De(422))),ac(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=dh({mode:"visible",children:i.children},r,0,null),s=Xs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Zo(e,n.child,null,o),e.child.memoizedState=Ed(o),e.memoizedState=wd,s);if(!(e.mode&1))return ac(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(De(419)),i=Yh(s,i,void 0),ac(n,e,o,i)}if(a=(o&n.childLanes)!==0,hi||a){if(i=bn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ur(n,r),ji(i,n,r,-1))}return g0(),i=Yh(Error(De(421))),ac(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=SS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Mi=fs(r.nextSibling),Si=e,jt=!0,Yi=null,n!==null&&(Ri[Pi++]=Er,Ri[Pi++]=Tr,Ri[Pi++]=$s,Er=n.id,Tr=n.overflow,$s=e),e=u0(e,i.children),e.flags|=4096,e)}function ig(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),vd(n.return,e,t)}function $h(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Ux(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Qn(n,e,i.children,t),i=nn.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ig(n,t,e);else if(n.tag===19)ig(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(qt(nn,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Uu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),$h(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Uu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}$h(e,!0,t,null,s);break;case"together":$h(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ru(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Fr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Zs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(De(153));if(e.child!==null){for(n=e.child,t=gs(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=gs(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function uS(n,e,t){switch(e.tag){case 3:Nx(e),Ko();break;case 5:ax(e);break;case 1:pi(e.type)&&Ru(e);break;case 4:n0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;qt(Iu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(qt(nn,nn.current&1),e.flags|=128,null):t&e.child.childLanes?Dx(n,e,t):(qt(nn,nn.current&1),n=Fr(n,e,t),n!==null?n.sibling:null);qt(nn,nn.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Ux(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),qt(nn,nn.current),i)break;return null;case 22:case 23:return e.lanes=0,Lx(n,e,t)}return Fr(n,e,t)}var Fx,Td,Ox,zx;Fx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Td=function(){};Ox=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Gs(hr.current);var s=null;switch(t){case"input":r=Yf(n,r),i=Yf(n,i),s=[];break;case"select":r=an({},r,{value:void 0}),i=an({},i,{value:void 0}),s=[];break;case"textarea":r=Zf(n,r),i=Zf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Au)}Qf(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(al.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(al.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Kt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};zx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Sa(n,e){if(!jt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function zn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function hS(n,e,t){var i=e.pendingProps;switch(Kp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zn(e),null;case 1:return pi(e.type)&&Cu(),zn(e),null;case 3:return i=e.stateNode,Jo(),Qt(di),Qt(Yn),r0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(sc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Yi!==null&&(Nd(Yi),Yi=null))),Td(n,e),zn(e),null;case 5:i0(e);var r=Gs(xl.current);if(t=e.type,n!==null&&e.stateNode!=null)Ox(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(De(166));return zn(e),null}if(n=Gs(hr.current),sc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[lr]=e,i[vl]=s,n=(e.mode&1)!==0,t){case"dialog":Kt("cancel",i),Kt("close",i);break;case"iframe":case"object":case"embed":Kt("load",i);break;case"video":case"audio":for(r=0;r<Ga.length;r++)Kt(Ga[r],i);break;case"source":Kt("error",i);break;case"img":case"image":case"link":Kt("error",i),Kt("load",i);break;case"details":Kt("toggle",i);break;case"input":fm(i,s),Kt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Kt("invalid",i);break;case"textarea":pm(i,s),Kt("invalid",i)}Qf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&rc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&rc(i.textContent,a,n),r=["children",""+a]):al.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Kt("scroll",i)}switch(t){case"input":Zl(i),dm(i,s,!0);break;case"textarea":Zl(i),mm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Au)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=f_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[lr]=e,n[vl]=i,Fx(n,e,!1,!1),e.stateNode=n;e:{switch(o=jf(t,i),t){case"dialog":Kt("cancel",n),Kt("close",n),r=i;break;case"iframe":case"object":case"embed":Kt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ga.length;r++)Kt(Ga[r],n);r=i;break;case"source":Kt("error",n),r=i;break;case"img":case"image":case"link":Kt("error",n),Kt("load",n),r=i;break;case"details":Kt("toggle",n),r=i;break;case"input":fm(n,i),r=Yf(n,i),Kt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=an({},i,{value:void 0}),Kt("invalid",n);break;case"textarea":pm(n,i),r=Zf(n,i),Kt("invalid",n);break;default:r=i}Qf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?m_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&d_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ll(n,l):typeof l=="number"&&ll(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(al.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Kt("scroll",n):l!=null&&Dp(n,s,l,o))}switch(t){case"input":Zl(n),dm(n,i,!1);break;case"textarea":Zl(n),mm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+_s(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ko(n,!!i.multiple,s,!1):i.defaultValue!=null&&ko(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Au)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return zn(e),null;case 6:if(n&&e.stateNode!=null)zx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(De(166));if(t=Gs(xl.current),Gs(hr.current),sc(e)){if(i=e.stateNode,t=e.memoizedProps,i[lr]=e,(s=i.nodeValue!==t)&&(n=Si,n!==null))switch(n.tag){case 3:rc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&rc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[lr]=e,e.stateNode=i}return zn(e),null;case 13:if(Qt(nn),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(jt&&Mi!==null&&e.mode&1&&!(e.flags&128))nx(),Ko(),e.flags|=98560,s=!1;else if(s=sc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(De(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(De(317));s[lr]=e}else Ko(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;zn(e),s=!1}else Yi!==null&&(Nd(Yi),Yi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||nn.current&1?yn===0&&(yn=3):g0())),e.updateQueue!==null&&(e.flags|=4),zn(e),null);case 4:return Jo(),Td(n,e),n===null&&ml(e.stateNode.containerInfo),zn(e),null;case 10:return jp(e.type._context),zn(e),null;case 17:return pi(e.type)&&Cu(),zn(e),null;case 19:if(Qt(nn),s=e.memoizedState,s===null)return zn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Sa(s,!1);else{if(yn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Uu(n),o!==null){for(e.flags|=128,Sa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return qt(nn,nn.current&1|2),e.child}n=n.sibling}s.tail!==null&&fn()>jo&&(e.flags|=128,i=!0,Sa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Uu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Sa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!jt)return zn(e),null}else 2*fn()-s.renderingStartTime>jo&&t!==1073741824&&(e.flags|=128,i=!0,Sa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=fn(),e.sibling=null,t=nn.current,qt(nn,i?t&1|2:t&1),e):(zn(e),null);case 22:case 23:return m0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?_i&1073741824&&(zn(e),e.subtreeFlags&6&&(e.flags|=8192)):zn(e),null;case 24:return null;case 25:return null}throw Error(De(156,e.tag))}function fS(n,e){switch(Kp(e),e.tag){case 1:return pi(e.type)&&Cu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Jo(),Qt(di),Qt(Yn),r0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return i0(e),null;case 13:if(Qt(nn),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(De(340));Ko()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Qt(nn),null;case 4:return Jo(),null;case 10:return jp(e.type._context),null;case 22:case 23:return m0(),null;case 24:return null;default:return null}}var lc=!1,Gn=!1,dS=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Fo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){un(n,e,i)}else t.current=null}function bd(n,e,t){try{t()}catch(i){un(n,e,i)}}var rg=!1;function pS(n,e){if(cd=Eu,n=V_(),Yp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(ud={focusedElem:n,selectionRange:t},Eu=!1,qe=e;qe!==null;)if(e=qe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,qe=n;else for(;qe!==null;){e=qe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,v=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Wi(e.type,y),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(De(163))}}catch(M){un(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,qe=n;break}qe=e.return}return g=rg,rg=!1,g}function el(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&bd(e,t,s)}r=r.next}while(r!==i)}}function hh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ad(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function kx(n){var e=n.alternate;e!==null&&(n.alternate=null,kx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[lr],delete e[vl],delete e[dd],delete e[ZM],delete e[JM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Bx(n){return n.tag===5||n.tag===3||n.tag===4}function sg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Bx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Cd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Au));else if(i!==4&&(n=n.child,n!==null))for(Cd(n,e,t),n=n.sibling;n!==null;)Cd(n,e,t),n=n.sibling}function Rd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Rd(n,e,t),n=n.sibling;n!==null;)Rd(n,e,t),n=n.sibling}var Cn=null,Xi=!1;function Br(n,e,t){for(t=t.child;t!==null;)Hx(n,e,t),t=t.sibling}function Hx(n,e,t){if(ur&&typeof ur.onCommitFiberUnmount=="function")try{ur.onCommitFiberUnmount(ih,t)}catch{}switch(t.tag){case 5:Gn||Fo(t,e);case 6:var i=Cn,r=Xi;Cn=null,Br(n,e,t),Cn=i,Xi=r,Cn!==null&&(Xi?(n=Cn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Cn.removeChild(t.stateNode));break;case 18:Cn!==null&&(Xi?(n=Cn,t=t.stateNode,n.nodeType===8?Hh(n.parentNode,t):n.nodeType===1&&Hh(n,t),fl(n)):Hh(Cn,t.stateNode));break;case 4:i=Cn,r=Xi,Cn=t.stateNode.containerInfo,Xi=!0,Br(n,e,t),Cn=i,Xi=r;break;case 0:case 11:case 14:case 15:if(!Gn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&bd(t,e,o),r=r.next}while(r!==i)}Br(n,e,t);break;case 1:if(!Gn&&(Fo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){un(t,e,a)}Br(n,e,t);break;case 21:Br(n,e,t);break;case 22:t.mode&1?(Gn=(i=Gn)||t.memoizedState!==null,Br(n,e,t),Gn=i):Br(n,e,t);break;default:Br(n,e,t)}}function og(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new dS),e.forEach(function(i){var r=wS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function ki(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Cn=a.stateNode,Xi=!1;break e;case 3:Cn=a.stateNode.containerInfo,Xi=!0;break e;case 4:Cn=a.stateNode.containerInfo,Xi=!0;break e}a=a.return}if(Cn===null)throw Error(De(160));Hx(s,o,r),Cn=null,Xi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){un(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Gx(e,n),e=e.sibling}function Gx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ki(e,n),nr(n),i&4){try{el(3,n,n.return),hh(3,n)}catch(y){un(n,n.return,y)}try{el(5,n,n.return)}catch(y){un(n,n.return,y)}}break;case 1:ki(e,n),nr(n),i&512&&t!==null&&Fo(t,t.return);break;case 5:if(ki(e,n),nr(n),i&512&&t!==null&&Fo(t,t.return),n.flags&32){var r=n.stateNode;try{ll(r,"")}catch(y){un(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&u_(r,s),jf(a,o);var c=jf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?m_(r,h):u==="dangerouslySetInnerHTML"?d_(r,h):u==="children"?ll(r,h):Dp(r,u,h,c)}switch(a){case"input":$f(r,s);break;case"textarea":h_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ko(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?ko(r,!!s.multiple,s.defaultValue,!0):ko(r,!!s.multiple,s.multiple?[]:"",!1))}r[vl]=s}catch(y){un(n,n.return,y)}}break;case 6:if(ki(e,n),nr(n),i&4){if(n.stateNode===null)throw Error(De(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){un(n,n.return,y)}}break;case 3:if(ki(e,n),nr(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{fl(e.containerInfo)}catch(y){un(n,n.return,y)}break;case 4:ki(e,n),nr(n);break;case 13:ki(e,n),nr(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(d0=fn())),i&4&&og(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Gn=(c=Gn)||u,ki(e,n),Gn=c):ki(e,n),nr(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(qe=n,u=n.child;u!==null;){for(h=qe=u;qe!==null;){switch(f=qe,p=f.child,f.tag){case 0:case 11:case 14:case 15:el(4,f,f.return);break;case 1:Fo(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){un(i,t,y)}}break;case 5:Fo(f,f.return);break;case 22:if(f.memoizedState!==null){lg(h);continue}}p!==null?(p.return=f,qe=p):lg(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=p_("display",o))}catch(y){un(n,n.return,y)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(y){un(n,n.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:ki(e,n),nr(n),i&4&&og(n);break;case 21:break;default:ki(e,n),nr(n)}}function nr(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Bx(t)){var i=t;break e}t=t.return}throw Error(De(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ll(r,""),i.flags&=-33);var s=sg(n);Rd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=sg(n);Cd(n,a,o);break;default:throw Error(De(161))}}catch(l){un(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function mS(n,e,t){qe=n,Vx(n)}function Vx(n,e,t){for(var i=(n.mode&1)!==0;qe!==null;){var r=qe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||lc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Gn;a=lc;var c=Gn;if(lc=o,(Gn=l)&&!c)for(qe=r;qe!==null;)o=qe,l=o.child,o.tag===22&&o.memoizedState!==null?cg(r):l!==null?(l.return=o,qe=l):cg(r);for(;s!==null;)qe=s,Vx(s),s=s.sibling;qe=r,lc=a,Gn=c}ag(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,qe=s):ag(n)}}function ag(n){for(;qe!==null;){var e=qe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Gn||hh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Gn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Wi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Xm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Xm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&fl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(De(163))}Gn||e.flags&512&&Ad(e)}catch(f){un(e,e.return,f)}}if(e===n){qe=null;break}if(t=e.sibling,t!==null){t.return=e.return,qe=t;break}qe=e.return}}function lg(n){for(;qe!==null;){var e=qe;if(e===n){qe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,qe=t;break}qe=e.return}}function cg(n){for(;qe!==null;){var e=qe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{hh(4,e)}catch(l){un(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){un(e,r,l)}}var s=e.return;try{Ad(e)}catch(l){un(e,s,l)}break;case 5:var o=e.return;try{Ad(e)}catch(l){un(e,o,l)}}}catch(l){un(e,e.return,l)}if(e===n){qe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,qe=a;break}qe=e.return}}var gS=Math.ceil,zu=zr.ReactCurrentDispatcher,h0=zr.ReactCurrentOwner,Di=zr.ReactCurrentBatchConfig,Ct=0,bn=null,gn=null,In=0,_i=0,Oo=ws(0),yn=0,wl=null,Zs=0,fh=0,f0=0,tl=null,li=null,d0=0,jo=1/0,Sr=null,ku=!1,Pd=null,ps=null,cc=!1,rs=null,Bu=0,nl=0,Ld=null,su=-1,ou=0;function ti(){return Ct&6?fn():su!==-1?su:su=fn()}function ms(n){return n.mode&1?Ct&2&&In!==0?In&-In:jM.transition!==null?(ou===0&&(ou=A_()),ou):(n=zt,n!==0||(n=window.event,n=n===void 0?16:D_(n.type)),n):1}function ji(n,e,t,i){if(50<nl)throw nl=0,Ld=null,Error(De(185));zl(n,t,i),(!(Ct&2)||n!==bn)&&(n===bn&&(!(Ct&2)&&(fh|=t),yn===4&&ts(n,In)),mi(n,i),t===1&&Ct===0&&!(e.mode&1)&&(jo=fn()+500,lh&&Es()))}function mi(n,e){var t=n.callbackNode;jy(n,e);var i=wu(n,n===bn?In:0);if(i===0)t!==null&&_m(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&_m(t),e===1)n.tag===0?QM(ug.bind(null,n)):j_(ug.bind(null,n)),$M(function(){!(Ct&6)&&Es()}),t=null;else{switch(C_(i)){case 1:t=kp;break;case 4:t=T_;break;case 16:t=Su;break;case 536870912:t=b_;break;default:t=Su}t=Jx(t,Wx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Wx(n,e){if(su=-1,ou=0,Ct&6)throw Error(De(327));var t=n.callbackNode;if(Wo()&&n.callbackNode!==t)return null;var i=wu(n,n===bn?In:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Hu(n,i);else{e=i;var r=Ct;Ct|=2;var s=qx();(bn!==n||In!==e)&&(Sr=null,jo=fn()+500,Ws(n,e));do try{xS();break}catch(a){Xx(n,a)}while(!0);Qp(),zu.current=s,Ct=r,gn!==null?e=0:(bn=null,In=0,e=yn)}if(e!==0){if(e===2&&(r=rd(n),r!==0&&(i=r,e=Id(n,r))),e===1)throw t=wl,Ws(n,0),ts(n,i),mi(n,fn()),t;if(e===6)ts(n,i);else{if(r=n.current.alternate,!(i&30)&&!vS(r)&&(e=Hu(n,i),e===2&&(s=rd(n),s!==0&&(i=s,e=Id(n,s))),e===1))throw t=wl,Ws(n,0),ts(n,i),mi(n,fn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(De(345));case 2:zs(n,li,Sr);break;case 3:if(ts(n,i),(i&130023424)===i&&(e=d0+500-fn(),10<e)){if(wu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){ti(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=fd(zs.bind(null,n,li,Sr),e);break}zs(n,li,Sr);break;case 4:if(ts(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Qi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=fn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*gS(i/1960))-i,10<i){n.timeoutHandle=fd(zs.bind(null,n,li,Sr),i);break}zs(n,li,Sr);break;case 5:zs(n,li,Sr);break;default:throw Error(De(329))}}}return mi(n,fn()),n.callbackNode===t?Wx.bind(null,n):null}function Id(n,e){var t=tl;return n.current.memoizedState.isDehydrated&&(Ws(n,e).flags|=256),n=Hu(n,e),n!==2&&(e=li,li=t,e!==null&&Nd(e)),n}function Nd(n){li===null?li=n:li.push.apply(li,n)}function vS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!tr(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ts(n,e){for(e&=~f0,e&=~fh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Qi(e),i=1<<t;n[t]=-1,e&=~i}}function ug(n){if(Ct&6)throw Error(De(327));Wo();var e=wu(n,0);if(!(e&1))return mi(n,fn()),null;var t=Hu(n,e);if(n.tag!==0&&t===2){var i=rd(n);i!==0&&(e=i,t=Id(n,i))}if(t===1)throw t=wl,Ws(n,0),ts(n,e),mi(n,fn()),t;if(t===6)throw Error(De(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,zs(n,li,Sr),mi(n,fn()),null}function p0(n,e){var t=Ct;Ct|=1;try{return n(e)}finally{Ct=t,Ct===0&&(jo=fn()+500,lh&&Es())}}function Js(n){rs!==null&&rs.tag===0&&!(Ct&6)&&Wo();var e=Ct;Ct|=1;var t=Di.transition,i=zt;try{if(Di.transition=null,zt=1,n)return n()}finally{zt=i,Di.transition=t,Ct=e,!(Ct&6)&&Es()}}function m0(){_i=Oo.current,Qt(Oo)}function Ws(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,YM(t)),gn!==null)for(t=gn.return;t!==null;){var i=t;switch(Kp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Cu();break;case 3:Jo(),Qt(di),Qt(Yn),r0();break;case 5:i0(i);break;case 4:Jo();break;case 13:Qt(nn);break;case 19:Qt(nn);break;case 10:jp(i.type._context);break;case 22:case 23:m0()}t=t.return}if(bn=n,gn=n=gs(n.current,null),In=_i=e,yn=0,wl=null,f0=fh=Zs=0,li=tl=null,Hs!==null){for(e=0;e<Hs.length;e++)if(t=Hs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Hs=null}return n}function Xx(n,e){do{var t=gn;try{if(Qp(),nu.current=Ou,Fu){for(var i=on.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Fu=!1}if(Ks=0,Tn=xn=on=null,ja=!1,yl=0,h0.current=null,t===null||t.return===null){yn=1,wl=e,gn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=In,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=Jm(o);if(p!==null){p.flags&=-257,Qm(p,o,a,s,e),p.mode&1&&Zm(s,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var y=new Set;y.add(l),e.updateQueue=y}else g.add(l);break e}else{if(!(e&1)){Zm(s,c,e),g0();break e}l=Error(De(426))}}else if(jt&&a.mode&1){var v=Jm(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Qm(v,o,a,s,e),Zp(Qo(l,a));break e}}s=l=Qo(l,a),yn!==4&&(yn=2),tl===null?tl=[s]:tl.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Cx(s,l,e);Wm(s,d);break e;case 1:a=l;var m=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(ps===null||!ps.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Rx(s,a,e);Wm(s,M);break e}}s=s.return}while(s!==null)}$x(t)}catch(E){e=E,gn===t&&t!==null&&(gn=t=t.return);continue}break}while(!0)}function qx(){var n=zu.current;return zu.current=Ou,n===null?Ou:n}function g0(){(yn===0||yn===3||yn===2)&&(yn=4),bn===null||!(Zs&268435455)&&!(fh&268435455)||ts(bn,In)}function Hu(n,e){var t=Ct;Ct|=2;var i=qx();(bn!==n||In!==e)&&(Sr=null,Ws(n,e));do try{_S();break}catch(r){Xx(n,r)}while(!0);if(Qp(),Ct=t,zu.current=i,gn!==null)throw Error(De(261));return bn=null,In=0,yn}function _S(){for(;gn!==null;)Yx(gn)}function xS(){for(;gn!==null&&!Wy();)Yx(gn)}function Yx(n){var e=Zx(n.alternate,n,_i);n.memoizedProps=n.pendingProps,e===null?$x(n):gn=e,h0.current=null}function $x(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=fS(t,e),t!==null){t.flags&=32767,gn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,gn=null;return}}else if(t=hS(t,e,_i),t!==null){gn=t;return}if(e=e.sibling,e!==null){gn=e;return}gn=e=n}while(e!==null);yn===0&&(yn=5)}function zs(n,e,t){var i=zt,r=Di.transition;try{Di.transition=null,zt=1,yS(n,e,t,i)}finally{Di.transition=r,zt=i}return null}function yS(n,e,t,i){do Wo();while(rs!==null);if(Ct&6)throw Error(De(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(De(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(eM(n,s),n===bn&&(gn=bn=null,In=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||cc||(cc=!0,Jx(Su,function(){return Wo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Di.transition,Di.transition=null;var o=zt;zt=1;var a=Ct;Ct|=4,h0.current=null,pS(n,t),Gx(t,n),BM(ud),Eu=!!cd,ud=cd=null,n.current=t,mS(t),Xy(),Ct=a,zt=o,Di.transition=s}else n.current=t;if(cc&&(cc=!1,rs=n,Bu=r),s=n.pendingLanes,s===0&&(ps=null),$y(t.stateNode),mi(n,fn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ku)throw ku=!1,n=Pd,Pd=null,n;return Bu&1&&n.tag!==0&&Wo(),s=n.pendingLanes,s&1?n===Ld?nl++:(nl=0,Ld=n):nl=0,Es(),null}function Wo(){if(rs!==null){var n=C_(Bu),e=Di.transition,t=zt;try{if(Di.transition=null,zt=16>n?16:n,rs===null)var i=!1;else{if(n=rs,rs=null,Bu=0,Ct&6)throw Error(De(331));var r=Ct;for(Ct|=4,qe=n.current;qe!==null;){var s=qe,o=s.child;if(qe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(qe=c;qe!==null;){var u=qe;switch(u.tag){case 0:case 11:case 15:el(8,u,s)}var h=u.child;if(h!==null)h.return=u,qe=h;else for(;qe!==null;){u=qe;var f=u.sibling,p=u.return;if(kx(u),u===c){qe=null;break}if(f!==null){f.return=p,qe=f;break}qe=p}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}qe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,qe=o;else e:for(;qe!==null;){if(s=qe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:el(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,qe=d;break e}qe=s.return}}var m=n.current;for(qe=m;qe!==null;){o=qe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,qe=x;else e:for(o=m;qe!==null;){if(a=qe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:hh(9,a)}}catch(E){un(a,a.return,E)}if(a===o){qe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,qe=M;break e}qe=a.return}}if(Ct=r,Es(),ur&&typeof ur.onPostCommitFiberRoot=="function")try{ur.onPostCommitFiberRoot(ih,n)}catch{}i=!0}return i}finally{zt=t,Di.transition=e}}return!1}function hg(n,e,t){e=Qo(t,e),e=Cx(n,e,1),n=ds(n,e,1),e=ti(),n!==null&&(zl(n,1,e),mi(n,e))}function un(n,e,t){if(n.tag===3)hg(n,n,t);else for(;e!==null;){if(e.tag===3){hg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ps===null||!ps.has(i))){n=Qo(t,n),n=Rx(e,n,1),e=ds(e,n,1),n=ti(),e!==null&&(zl(e,1,n),mi(e,n));break}}e=e.return}}function MS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=ti(),n.pingedLanes|=n.suspendedLanes&t,bn===n&&(In&t)===t&&(yn===4||yn===3&&(In&130023424)===In&&500>fn()-d0?Ws(n,0):f0|=t),mi(n,e)}function Kx(n,e){e===0&&(n.mode&1?(e=jl,jl<<=1,!(jl&130023424)&&(jl=4194304)):e=1);var t=ti();n=Ur(n,e),n!==null&&(zl(n,e,t),mi(n,t))}function SS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Kx(n,t)}function wS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(De(314))}i!==null&&i.delete(e),Kx(n,t)}var Zx;Zx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||di.current)hi=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return hi=!1,uS(n,e,t);hi=!!(n.flags&131072)}else hi=!1,jt&&e.flags&1048576&&ex(e,Lu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ru(n,e),n=e.pendingProps;var r=$o(e,Yn.current);Vo(e,t),r=o0(null,e,i,n,r,t);var s=a0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,pi(i)?(s=!0,Ru(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,t0(e),r.updater=uh,e.stateNode=r,r._reactInternals=e,xd(e,i,n,t),e=Sd(null,e,i,!0,s,t)):(e.tag=0,jt&&s&&$p(e),Qn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(ru(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=TS(i),n=Wi(i,n),r){case 0:e=Md(null,e,i,n,t);break e;case 1:e=tg(null,e,i,n,t);break e;case 11:e=jm(null,e,i,n,t);break e;case 14:e=eg(null,e,i,Wi(i.type,n),t);break e}throw Error(De(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),Md(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),tg(n,e,i,r,t);case 3:e:{if(Nx(e),n===null)throw Error(De(387));i=e.pendingProps,s=e.memoizedState,r=s.element,ox(n,e),Du(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Qo(Error(De(423)),e),e=ng(n,e,i,t,r);break e}else if(i!==r){r=Qo(Error(De(424)),e),e=ng(n,e,i,t,r);break e}else for(Mi=fs(e.stateNode.containerInfo.firstChild),Si=e,jt=!0,Yi=null,t=rx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ko(),i===r){e=Fr(n,e,t);break e}Qn(n,e,i,t)}e=e.child}return e;case 5:return ax(e),n===null&&gd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,hd(i,r)?o=null:s!==null&&hd(i,s)&&(e.flags|=32),Ix(n,e),Qn(n,e,o,t),e.child;case 6:return n===null&&gd(e),null;case 13:return Dx(n,e,t);case 4:return n0(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Zo(e,null,i,t):Qn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),jm(n,e,i,r,t);case 7:return Qn(n,e,e.pendingProps,t),e.child;case 8:return Qn(n,e,e.pendingProps.children,t),e.child;case 12:return Qn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,qt(Iu,i._currentValue),i._currentValue=o,s!==null)if(tr(s.value,o)){if(s.children===r.children&&!di.current){e=Fr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Rr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),vd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(De(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),vd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Qn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Vo(e,t),r=Fi(r),i=i(r),e.flags|=1,Qn(n,e,i,t),e.child;case 14:return i=e.type,r=Wi(i,e.pendingProps),r=Wi(i.type,r),eg(n,e,i,r,t);case 15:return Px(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),ru(n,e),e.tag=1,pi(i)?(n=!0,Ru(e)):n=!1,Vo(e,t),Ax(e,i,r),xd(e,i,r,t),Sd(null,e,i,!0,n,t);case 19:return Ux(n,e,t);case 22:return Lx(n,e,t)}throw Error(De(156,e.tag))};function Jx(n,e){return E_(n,e)}function ES(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ni(n,e,t,i){return new ES(n,e,t,i)}function v0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function TS(n){if(typeof n=="function")return v0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Fp)return 11;if(n===Op)return 14}return 2}function gs(n,e){var t=n.alternate;return t===null?(t=Ni(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function au(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")v0(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ao:return Xs(t.children,r,s,e);case Up:o=8,r|=8;break;case Vf:return n=Ni(12,t,e,r|2),n.elementType=Vf,n.lanes=s,n;case Wf:return n=Ni(13,t,e,r),n.elementType=Wf,n.lanes=s,n;case Xf:return n=Ni(19,t,e,r),n.elementType=Xf,n.lanes=s,n;case a_:return dh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case s_:o=10;break e;case o_:o=9;break e;case Fp:o=11;break e;case Op:o=14;break e;case Zr:o=16,i=null;break e}throw Error(De(130,n==null?n:typeof n,""))}return e=Ni(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Xs(n,e,t,i){return n=Ni(7,n,i,e),n.lanes=t,n}function dh(n,e,t,i){return n=Ni(22,n,i,e),n.elementType=a_,n.lanes=t,n.stateNode={isHidden:!1},n}function Kh(n,e,t){return n=Ni(6,n,null,e),n.lanes=t,n}function Zh(n,e,t){return e=Ni(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function bS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ph(0),this.expirationTimes=Ph(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ph(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function _0(n,e,t,i,r,s,o,a,l){return n=new bS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ni(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},t0(s),n}function AS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:bo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Qx(n){if(!n)return xs;n=n._reactInternals;e:{if(no(n)!==n||n.tag!==1)throw Error(De(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(pi(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(De(171))}if(n.tag===1){var t=n.type;if(pi(t))return Q_(n,t,e)}return e}function jx(n,e,t,i,r,s,o,a,l){return n=_0(t,i,!0,n,r,s,o,a,l),n.context=Qx(null),t=n.current,i=ti(),r=ms(t),s=Rr(i,r),s.callback=e??null,ds(t,s,r),n.current.lanes=r,zl(n,r,i),mi(n,i),n}function ph(n,e,t,i){var r=e.current,s=ti(),o=ms(r);return t=Qx(t),e.context===null?e.context=t:e.pendingContext=t,e=Rr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ds(r,e,o),n!==null&&(ji(n,r,o,s),tu(n,r,o)),o}function Gu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function fg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function x0(n,e){fg(n,e),(n=n.alternate)&&fg(n,e)}function CS(){return null}var e1=typeof reportError=="function"?reportError:function(n){console.error(n)};function y0(n){this._internalRoot=n}mh.prototype.render=y0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(De(409));ph(n,e,null,null)};mh.prototype.unmount=y0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Js(function(){ph(null,n,null,null)}),e[Dr]=null}};function mh(n){this._internalRoot=n}mh.prototype.unstable_scheduleHydration=function(n){if(n){var e=L_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<es.length&&e!==0&&e<es[t].priority;t++);es.splice(t,0,n),t===0&&N_(n)}};function M0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function dg(){}function RS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Gu(o);s.call(c)}}var o=jx(e,i,n,0,null,!1,!1,"",dg);return n._reactRootContainer=o,n[Dr]=o.current,ml(n.nodeType===8?n.parentNode:n),Js(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Gu(l);a.call(c)}}var l=_0(n,0,!1,null,null,!1,!1,"",dg);return n._reactRootContainer=l,n[Dr]=l.current,ml(n.nodeType===8?n.parentNode:n),Js(function(){ph(e,l,t,i)}),l}function vh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Gu(o);a.call(l)}}ph(e,o,n,r)}else o=RS(t,e,n,r,i);return Gu(o)}R_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ha(e.pendingLanes);t!==0&&(Bp(e,t|1),mi(e,fn()),!(Ct&6)&&(jo=fn()+500,Es()))}break;case 13:Js(function(){var i=Ur(n,1);if(i!==null){var r=ti();ji(i,n,1,r)}}),x0(n,1)}};Hp=function(n){if(n.tag===13){var e=Ur(n,134217728);if(e!==null){var t=ti();ji(e,n,134217728,t)}x0(n,134217728)}};P_=function(n){if(n.tag===13){var e=ms(n),t=Ur(n,e);if(t!==null){var i=ti();ji(t,n,e,i)}x0(n,e)}};L_=function(){return zt};I_=function(n,e){var t=zt;try{return zt=n,e()}finally{zt=t}};td=function(n,e,t){switch(e){case"input":if($f(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=ah(i);if(!r)throw Error(De(90));c_(i),$f(i,r)}}}break;case"textarea":h_(n,t);break;case"select":e=t.value,e!=null&&ko(n,!!t.multiple,e,!1)}};__=p0;x_=Js;var PS={usingClientEntryPoint:!1,Events:[Bl,Lo,ah,g_,v_,p0]},wa={findFiberByHostInstance:Bs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},LS={bundleType:wa.bundleType,version:wa.version,rendererPackageName:wa.rendererPackageName,rendererConfig:wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:zr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=S_(n),n===null?null:n.stateNode},findFiberByHostInstance:wa.findFiberByHostInstance||CS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{ih=uc.inject(LS),ur=uc}catch{}}Ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=PS;Ti.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!M0(e))throw Error(De(200));return AS(n,e,null,t)};Ti.createRoot=function(n,e){if(!M0(n))throw Error(De(299));var t=!1,i="",r=e1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=_0(n,1,!1,null,null,t,!1,i,r),n[Dr]=e.current,ml(n.nodeType===8?n.parentNode:n),new y0(e)};Ti.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(De(188)):(n=Object.keys(n).join(","),Error(De(268,n)));return n=S_(e),n=n===null?null:n.stateNode,n};Ti.flushSync=function(n){return Js(n)};Ti.hydrate=function(n,e,t){if(!gh(e))throw Error(De(200));return vh(null,n,e,!0,t)};Ti.hydrateRoot=function(n,e,t){if(!M0(n))throw Error(De(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=e1;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=jx(e,null,n,1,t??null,r,!1,s,o),n[Dr]=e.current,ml(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new mh(e)};Ti.render=function(n,e,t){if(!gh(e))throw Error(De(200));return vh(null,n,e,!1,t)};Ti.unmountComponentAtNode=function(n){if(!gh(n))throw Error(De(40));return n._reactRootContainer?(Js(function(){vh(null,null,n,!1,function(){n._reactRootContainer=null,n[Dr]=null})}),!0):!1};Ti.unstable_batchedUpdates=p0;Ti.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!gh(t))throw Error(De(200));if(n==null||n._reactInternals===void 0)throw Error(De(38));return vh(n,e,t,!1,i)};Ti.version="18.3.1-next-f1338f8080-20240426";function t1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t1)}catch(n){console.error(n)}}t1(),t_.exports=Ti;var IS=t_.exports,n1,pg=IS;n1=pg.createRoot,pg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const S0="187",NS=0,mg=1,DS=2,lu=1,i1=2,Va=3,Qs=0,Xn=1,Wn=2,qs=0,il=1,El=2,gg=3,vg=4,US=5,To=100,FS=101,OS=102,zS=103,kS=104,BS=200,HS=201,GS=202,VS=203,r1=204,s1=205,WS=206,XS=207,qS=208,YS=209,$S=210,KS=211,ZS=212,JS=213,QS=214,Dd=0,Ud=1,Fd=2,Tl=3,Od=4,zd=5,kd=6,Bd=7,_h=0,jS=1,ew=2,Pr=0,w0=1,E0=2,T0=3,xh=4,b0=5,A0=6,C0=7,o1=300,ea=301,bl=302,Jh=303,Qh=304,Al=1e3,br=1001,Hd=1002,Pn=1003,tw=1004,hc=1005,fi=1006,jh=1007,ss=1008,xi=1009,a1=1010,l1=1011,Cl=1012,R0=1013,fr=1014,Ki=1015,ni=1016,P0=1017,L0=1018,ta=1020,c1=35902,u1=35899,h1=1021,f1=1022,cr=1023,ys=1026,os=1027,I0=1028,N0=1029,js=1030,D0=1031,U0=1033,cu=33776,uu=33777,hu=33778,fu=33779,Gd=35840,Vd=35841,Wd=35842,Xd=35843,qd=36196,Yd=37492,$d=37496,Kd=37488,Zd=37489,Vu=37490,Jd=37491,Qd=37808,jd=37809,ep=37810,tp=37811,np=37812,ip=37813,rp=37814,sp=37815,op=37816,ap=37817,lp=37818,cp=37819,up=37820,hp=37821,fp=36492,dp=36494,pp=36495,mp=36283,gp=36284,Wu=36285,vp=36286,nw=3200,na=0,iw=1,ns="",ai="srgb",Xu="srgb-linear",qu="linear",Ut="srgb",ef=7680,rw=519,sw=512,ow=513,aw=514,d1=515,lw=516,cw=517,p1=518,m1=519,g1=35044,rl=35048,_g="300 es",Zi=2e3,Rl=2001;function uw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hw(){const n=Yu("canvas");return n.style.display="block",n}const xg={};function $u(...n){const e="THREE."+n.shift();console.log(e,...n)}function v1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ct(...n){n=v1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function bt(...n){n=v1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function du(...n){const e=n.join(" ");e in xg||(xg[e]=!0,ct(...n))}function fw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const dw={[Dd]:Dd,[Fd]:kd,[Od]:Od,[Tl]:zd,[Ud]:Ud,[kd]:Fd,[Bd]:Bd,[zd]:Tl};class io{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=Math.PI/180,Ku=180/Math.PI;function Ts(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function pw(n,e){return(n%e+e)%e}function nf(n,e,t){return(1-t)*n+t*e}function mw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _1(n,e){if(e.constructor===Float32Array)return n;const t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function x1(n,e){if(e.constructor===Float32Array)return n;const t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const em=class em{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};em.prototype.isVector2=!0;let xe=em;class dr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(h!==y||l!==f||c!==p||u!==g){let v=l*f+c*p+u*g+h*y;v<0&&(f=-f,p=-p,g=-g,y=-y,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),x=Math.sin(m);d=Math.sin(d*m)/x,a=Math.sin(a*m)/x,l=l*d+f*a,c=c*d+p*a,u=u*d+g*a,h=h*d+y*a}else{l=l*d+f*a,c=c*d+p*a,u=u*d+g*a,h=h*d+y*a;const m=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=m,c*=m,u*=m,h*=m}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tm=class tm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rf.copy(this).projectOnVector(e),this.sub(rf)}reflect(e){return this.sub(rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tm.prototype.isVector3=!0;let U=tm;const rf=new U,yg=new dr,nm=class nm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],y=r[0],v=r[3],d=r[6],m=r[1],x=r[4],M=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*y+a*m+l*E,s[3]=o*v+a*x+l*w,s[6]=o*d+a*M+l*_,s[1]=c*y+u*m+h*E,s[4]=c*v+u*x+h*w,s[7]=c*d+u*M+h*_,s[2]=f*y+p*m+g*E,s[5]=f*v+p*x+g*w,s[8]=f*d+p*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=h*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return du("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sf.makeScale(e,t)),this}rotate(e){return du("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sf.makeRotation(-e)),this}translate(e,t){return du("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nm.prototype.isMatrix3=!0;let ut=nm;const sf=new ut,Mg=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gw(){const n={enabled:!0,workingColorSpace:Xu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ut&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(r.r=Xo(r.r),r.g=Xo(r.g),r.b=Xo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ns?qu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xu]:{primaries:e,whitePoint:i,transfer:qu,toXYZ:Mg,fromXYZ:Sg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:Mg,fromXYZ:Sg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}const wt=gw();function Lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let oo;class vw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{oo===void 0&&(oo=Yu("canvas")),oo.width=e.width,oo.height=e.height;const r=oo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=oo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Lr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Lr(t[i]/255)*255):t[i]=Lr(t[i]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _w=0;class F0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(of(r[o].image)):s.push(of(r[o]))}else s=of(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function of(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let xw=0;const af=new U;class qn extends io{constructor(e=qn.DEFAULT_IMAGE,t=qn.DEFAULT_MAPPING,i=br,r=br,s=fi,o=ss,a=cr,l=xi,c=qn.DEFAULT_ANISOTROPY,u=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xw++}),this.uuid=Ts(),this.name="",this.source=new F0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==o1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Al:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Al:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=o1;qn.DEFAULT_ANISOTROPY=1;const im=class im{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],y=l[2],v=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(p+1)/2,E=(d+1)/2,w=(u+f)/4,_=(h+y)/4,S=(g+v)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=_/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-y)/m,this.z=(f-u)/m,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};im.prototype.isVector4=!0;let rn=im;class yw extends io{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new qn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new F0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends yw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class y1 extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mw extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const th=class th{constructor(e,t,i,r,s,o,a,l,c,u,h,f,p,g,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,y,v)}set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,y,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new th().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ao.setFromMatrixColumn(e,0).length(),s=1/ao.setFromMatrixColumn(e,1).length(),o=1/ao.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,g=c*u,y=c*h;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,g=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-y*h}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sw,e,ww)}lookAt(e,t,i){const r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Hr.crossVectors(i,gi),Hr.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Hr.crossVectors(i,gi)),Hr.normalize(),fc.crossVectors(gi,Hr),r[0]=Hr.x,r[4]=fc.x,r[8]=gi.x,r[1]=Hr.y,r[5]=fc.y,r[9]=gi.y,r[2]=Hr.z,r[6]=fc.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],y=i[6],v=i[10],d=i[14],m=i[3],x=i[7],M=i[11],E=i[15],w=r[0],_=r[4],S=r[8],L=r[12],A=r[1],R=r[5],B=r[9],D=r[13],C=r[2],O=r[6],W=r[10],N=r[14],V=r[3],z=r[7],Z=r[11],q=r[15];return s[0]=o*w+a*A+l*C+c*V,s[4]=o*_+a*R+l*O+c*z,s[8]=o*S+a*B+l*W+c*Z,s[12]=o*L+a*D+l*N+c*q,s[1]=u*w+h*A+f*C+p*V,s[5]=u*_+h*R+f*O+p*z,s[9]=u*S+h*B+f*W+p*Z,s[13]=u*L+h*D+f*N+p*q,s[2]=g*w+y*A+v*C+d*V,s[6]=g*_+y*R+v*O+d*z,s[10]=g*S+y*B+v*W+d*Z,s[14]=g*L+y*D+v*N+d*q,s[3]=m*w+x*A+M*C+E*V,s[7]=m*_+x*R+M*O+E*z,s[11]=m*S+x*B+M*W+E*Z,s[15]=m*L+x*D+M*N+E*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],y=e[7],v=e[11],d=e[15],m=l*p-c*f,x=a*p-c*h,M=a*f-l*h,E=o*p-c*u,w=o*f-l*u,_=o*h-a*u;return t*(y*m-v*x+d*M)-i*(g*m-v*E+d*w)+r*(g*x-y*E+d*_)-s*(g*M-y*w+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],y=e[13],v=e[14],d=e[15],m=t*a-i*o,x=t*l-r*o,M=t*c-s*o,E=i*l-r*a,w=i*c-s*a,_=r*c-s*l,S=u*y-h*g,L=u*v-f*g,A=u*d-p*g,R=h*v-f*y,B=h*d-p*y,D=f*d-p*v,C=m*D-x*B+M*R+E*A-w*L+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/C;return e[0]=(a*D-l*B+c*R)*O,e[1]=(r*B-i*D-s*R)*O,e[2]=(y*_-v*w+d*E)*O,e[3]=(f*w-h*_-p*E)*O,e[4]=(l*A-o*D-c*L)*O,e[5]=(t*D-r*A+s*L)*O,e[6]=(v*M-g*_-d*x)*O,e[7]=(u*_-f*M+p*x)*O,e[8]=(o*B-a*A+c*S)*O,e[9]=(i*A-t*B-s*S)*O,e[10]=(g*w-y*M+d*m)*O,e[11]=(h*M-u*w-p*m)*O,e[12]=(a*L-o*R-l*S)*O,e[13]=(t*R-i*L+r*S)*O,e[14]=(y*x-g*E-v*m)*O,e[15]=(u*E-h*x+f*m)*O,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,y=o*u,v=o*h,d=a*h,m=l*c,x=l*u,M=l*h,E=i.x,w=i.y,_=i.z;return r[0]=(1-(y+d))*E,r[1]=(p+M)*E,r[2]=(g-x)*E,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(f+d))*w,r[6]=(v+m)*w,r[7]=0,r[8]=(g+x)*_,r[9]=(v-m)*_,r[10]=(1-(f+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ao.set(r[0],r[1],r[2]).length();const a=ao.set(r[4],r[5],r[6]).length(),l=ao.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bi.copy(this);const c=1/o,u=1/a,h=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=h,Bi.elements[9]*=h,Bi.elements[10]*=h,t.setFromRotationMatrix(Bi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Zi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===Zi)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Rl)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Zi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===Zi)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Rl)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};th.prototype.isMatrix4=!0;let Rt=th;const ao=new U,Bi=new Rt,Sw=new U(0,0,0),ww=new U(1,1,1),Hr=new U,fc=new U,gi=new U,wg=new Rt,Eg=new dr;class Ei{constructor(e=0,t=0,i=0,r=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eg.setFromEuler(this),this.setFromQuaternion(Eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class O0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ew=0;const Tg=new U,lo=new dr,vr=new Rt,dc=new U,Ea=new U,Tw=new U,bw=new dr,bg=new U(1,0,0),Ag=new U(0,1,0),Cg=new U(0,0,1),Rg={type:"added"},Aw={type:"removed"},co={type:"childadded",child:null},lf={type:"childremoved",child:null};class dn extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ew++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new U,t=new Ei,i=new dr,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ut}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new O0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.multiply(lo),this}rotateOnWorldAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.premultiply(lo),this}rotateX(e){return this.rotateOnAxis(bg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(Cg,e)}translateOnAxis(e,t){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(Cg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dc.copy(e):dc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(Ea,dc,this.up):vr.lookAt(dc,Ea,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),lo.setFromRotationMatrix(vr),this.quaternion.premultiply(lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rg),co.child=e,this.dispatchEvent(co),co.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Aw),lf.child=e,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rg),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,Tw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,bw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dn.DEFAULT_UP=new U(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cw={type:"move"};class cf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const v=t.getJointPose(y,i),d=this._getHandJoint(c,y);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},pc={h:0,s:0,l:0};function uf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=wt.workingColorSpace){if(e=pw(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=uf(o,s,e+1/3),this.g=uf(o,s,e),this.b=uf(o,s,e-1/3)}return wt.colorSpaceToWorking(this,r),this}setStyle(e,t=ai){function i(s){s!==void 0&&parseFloat(s)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const i=M1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=Xo(e.r),this.g=Xo(e.g),this.b=Xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return wt.workingToColorSpace(Bn.copy(this),e),Math.round(vt(Bn.r*255,0,255))*65536+Math.round(vt(Bn.g*255,0,255))*256+Math.round(vt(Bn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Bn.copy(this),t);const i=Bn.r,r=Bn.g,s=Bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ai){wt.workingToColorSpace(Bn.copy(this),e);const t=Bn.r,i=Bn.g,r=Bn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+t,Gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gr),e.getHSL(pc);const i=nf(Gr.h,pc.h,t),r=nf(Gr.s,pc.s,t),s=nf(Gr.l,pc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ge;Ge.NAMES=M1;class z0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new z0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class k0 extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Hi=new U,_r=new U,hf=new U,xr=new U,uo=new U,ho=new U,Pg=new U,ff=new U,df=new U,pf=new U,mf=new rn,gf=new rn,vf=new rn;class Li{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hi.subVectors(e,t),r.cross(Hi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hi.subVectors(r,t),_r.subVectors(i,t),hf.subVectors(e,t);const o=Hi.dot(Hi),a=Hi.dot(_r),l=Hi.dot(hf),c=_r.dot(_r),u=_r.dot(hf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xr.x),l.addScaledVector(o,xr.y),l.addScaledVector(a,xr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return mf.setScalar(0),gf.setScalar(0),vf.setScalar(0),mf.fromBufferAttribute(e,t),gf.fromBufferAttribute(e,i),vf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(mf,s.x),o.addScaledVector(gf,s.y),o.addScaledVector(vf,s.z),o}static isFrontFacing(e,t,i,r){return Hi.subVectors(i,t),_r.subVectors(e,t),Hi.cross(_r).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Hi.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Li.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;uo.subVectors(r,i),ho.subVectors(s,i),ff.subVectors(e,i);const l=uo.dot(ff),c=ho.dot(ff);if(l<=0&&c<=0)return t.copy(i);df.subVectors(e,r);const u=uo.dot(df),h=ho.dot(df);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(uo,o);pf.subVectors(e,s);const p=uo.dot(pf),g=ho.dot(pf);if(g>=0&&p<=g)return t.copy(s);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ho,a);const v=u*g-p*h;if(v<=0&&h-u>=0&&p-g>=0)return Pg.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Pg,a);const d=1/(v+y+f);return o=y*d,a=f*d,t.copy(i).addScaledVector(uo,o).addScaledVector(ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bs{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gi):Gi.fromBufferAttribute(s,o),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),gc.subVectors(this.max,Ta),fo.subVectors(e.a,Ta),po.subVectors(e.b,Ta),mo.subVectors(e.c,Ta),Vr.subVectors(po,fo),Wr.subVectors(mo,po),Ps.subVectors(fo,mo);let t=[0,-Vr.z,Vr.y,0,-Wr.z,Wr.y,0,-Ps.z,Ps.y,Vr.z,0,-Vr.x,Wr.z,0,-Wr.x,Ps.z,0,-Ps.x,-Vr.y,Vr.x,0,-Wr.y,Wr.x,0,-Ps.y,Ps.x,0];return!_f(t,fo,po,mo,gc)||(t=[1,0,0,0,1,0,0,0,1],!_f(t,fo,po,mo,gc))?!1:(vc.crossVectors(Vr,Wr),t=[vc.x,vc.y,vc.z],_f(t,fo,po,mo,gc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const yr=[new U,new U,new U,new U,new U,new U,new U,new U],Gi=new U,mc=new bs,fo=new U,po=new U,mo=new U,Vr=new U,Wr=new U,Ps=new U,Ta=new U,gc=new U,vc=new U,Ls=new U;function _f(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ls.fromArray(n,s);const a=r.x*Math.abs(Ls.x)+r.y*Math.abs(Ls.y)+r.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),u=i.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const mn=new U,_c=new xe;let Rw=0;class hn extends io{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=g1,this.updateRanges=[],this.gpuType=Ki,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):x1(e,this.array)}}class S1 extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class w1 extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Pw=new bs,ba=new U,xf=new U;class ua{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Pw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);const t=ba.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(xf)),this.expandByPoint(ba.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Lw=0;const Ai=new Rt,yf=new dn,go=new U,vi=new bs,Aa=new bs,En=new U;class Yt extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lw++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uw(e)?w1:S1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return yf.lookAt(e),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Aa.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(vi.min,Aa.min),vi.expandByPoint(En),En.addVectors(vi.max,Aa.max),vi.expandByPoint(En)):(vi.expandByPoint(Aa.min),vi.expandByPoint(Aa.max))}vi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)En.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(En));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)En.fromBufferAttribute(a,c),l&&(go.fromBufferAttribute(e,c),En.add(go)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new U,l[L]=new U;const u=new U,h=new U,f=new U,p=new xe,g=new xe,y=new xe,v=new U,d=new U;function m(L,A,R){c[L]=c[A]=c[R]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,A),y.fromBufferAttribute(s,R),h.sub(u),f.sub(u),g.sub(p),y.sub(p);const B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(v.copy(h).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(B),d.copy(f).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(B),a[L].add(v),a[A].add(v),a[R].add(v),l[L].add(d),l[A].add(d),l[R].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,A=x.length;L<A;++L){const R=x[L],B=R.start,D=R.count;for(let C=B,O=B+D;C<O;C+=3)m(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new U,E=new U,w=new U,_=new U;function S(L){w.fromBufferAttribute(r,L),_.copy(w);const A=a[L];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),E.crossVectors(_,A);const B=E.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,B)}for(let L=0,A=i.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),y=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new hn(f,u,h)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Iw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=g1,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Lg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Kn=new U;class Zu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){$u("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$u("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_1(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):x1(e,this.data.array)}}const Mf=new U,Nw=new U,Dw=new ut;class Qr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Mf.subVectors(i,t).cross(Nw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Mf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Dw.getNormalMatrix(e),r=this.coplanarPoint(Mf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Uw=0;class pr extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=il,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=r1,this.blendDst=s1,this.blendEquation=To,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ef,this.stencilZFail=ef,this.stencilZPass=ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class E1 extends pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vo;const Ca=new U,_o=new U,xo=new U,yo=new xe,Ra=new xe,T1=new Rt,xc=new U,Pa=new U,yc=new U,Ig=new xe,Sf=new xe,Ng=new xe;class Fw extends dn{constructor(e=new E1){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Iw(t,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Zu(i,3,0,!1)),vo.setAttribute("uv",new Zu(i,2,3,!1))}this.geometry=vo,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),T1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-xo.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Mc(xc.set(-.5,-.5,0),xo,o,_o,r,s),Mc(Pa.set(.5,-.5,0),xo,o,_o,r,s),Mc(yc.set(.5,.5,0),xo,o,_o,r,s),Ig.set(0,0),Sf.set(1,0),Ng.set(1,1);let a=e.ray.intersectTriangle(xc,Pa,yc,!1,Ca);if(a===null&&(Mc(Pa.set(-.5,.5,0),xo,o,_o,r,s),Sf.set(0,1),a=e.ray.intersectTriangle(xc,yc,Pa,!1,Ca),a===null))return;const l=e.ray.origin.distanceTo(Ca);l<e.near||l>e.far||t.push({distance:l,point:Ca.clone(),uv:Li.getInterpolation(Ca,xc,Pa,yc,Ig,Sf,Ng,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Mc(n,e,t,i,r,s){yo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ra.x=s*yo.x-r*yo.y,Ra.y=r*yo.x+s*yo.y):Ra.copy(yo),n.copy(e),n.x+=Ra.x,n.y+=Ra.y,n.applyMatrix4(T1)}const Mr=new U,wf=new U,Sc=new U,wc=new U;class B0{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wf.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),wc.copy(this.origin).sub(wf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Sc),a=wc.dot(this.direction),l=-wc.dot(Sc),c=wc.lengthSq(),u=Math.abs(1-o*o);let h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(wf).addScaledVector(Sc,f),p}intersectSphere(e,t){if(e.radius<0)return null;Mr.subVectors(e.center,this.origin);const i=Mr.dot(this.direction),r=Mr.dot(Mr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,g=t.x-o.x,y=t.y-o.y,v=t.z-o.z,d=i.x-o.x,m=i.y-o.y,x=i.z-o.z,M=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let _,S,L,A,R,B,D,C,O,W,N,V;if(M>=E&&M>=w?(L=l,B=h,O=g,V=d,l>=0?(_=c,S=u,A=f,R=p,D=y,C=v,W=m,N=x):(_=u,S=c,A=p,R=f,D=v,C=y,W=x,N=m)):E>=w?(L=c,B=f,O=y,V=m,c>=0?(_=u,S=l,A=p,R=h,D=v,C=g,W=x,N=d):(_=l,S=u,A=h,R=p,D=g,C=v,W=d,N=x)):(L=u,B=p,O=v,V=x,u>=0?(_=l,S=c,A=h,R=f,D=g,C=y,W=d,N=m):(_=c,S=l,A=f,R=h,D=y,C=g,W=m,N=d)),L===0)return null;const z=_/L,Z=S/L,q=1/L,j=A-z*B,me=R-Z*B,te=D-z*O,pe=C-Z*O,X=W-z*V,Y=N-Z*V,re=X*pe-Y*te,de=j*Y-me*X,Ie=te*me-pe*j;if(r){if(re<0||de<0||Ie<0)return null}else if((re<0||de<0||Ie<0)&&(re>0||de>0||Ie>0))return null;const Te=re+de+Ie;if(Te===0)return null;const Ue=q*(re*B+de*O+Ie*V);return(Te>0?Ue<0:Ue>0)?null:this.at(Ue/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ha extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dg=new Rt,Is=new B0,Ec=new ua,Ug=new U,Tc=new U,bc=new U,Ac=new U,Ef=new U,Cc=new U,Fg=new U,Rc=new U;class ht extends dn{constructor(e=new Yt,t=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Ef.fromBufferAttribute(h,e),o?Cc.addScaledVector(Ef,u):Cc.addScaledVector(Ef.sub(t),u))}t.add(Cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(s),Is.copy(e.ray).recast(e.near),!(Ec.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ec,Ug)===null||Is.origin.distanceToSquared(Ug)>(e.far-e.near)**2))&&(Dg.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Dg),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,E=x;M<E;M+=3){const w=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);r=Pc(this,d,e,i,c,u,h,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=g,d=y;v<d;v+=3){const m=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);r=Pc(this,o,e,i,c,u,h,m,x,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,E=x;M<E;M+=3){const w=M,_=M+1,S=M+2;r=Pc(this,d,e,i,c,u,h,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=g,d=y;v<d;v+=3){const m=v,x=v+1,M=v+2;r=Pc(this,o,e,i,c,u,h,m,x,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Ow(n,e,t,i,r,s,o,a){let l;if(e.side===Xn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Qs,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Rc);return c<t.near||c>t.far?null:{distance:c,point:Rc.clone(),object:n}}function Pc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Tc),n.getVertexPosition(l,bc),n.getVertexPosition(c,Ac);const u=Ow(n,e,t,i,Tc,bc,Ac,Fg);if(u){const h=new U;Li.getBarycoord(Fg,Tc,bc,Ac,h),r&&(u.uv=Li.getInterpolatedAttribute(r,a,l,c,h,new xe)),s&&(u.uv1=Li.getInterpolatedAttribute(s,a,l,c,h,new xe)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Li.getNormal(Tc,bc,Ac,f.normal),u.face=f,u.barycoord=h}return u}class b1 extends qn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Pn,u=Pn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Og extends hn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Mo=new Rt,zg=new Rt,Lc=[],kg=new bs,zw=new Rt,La=new ht,Ia=new ua;class pu extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Og(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mo),kg.copy(e.boundingBox).applyMatrix4(Mo),this.boundingBox.union(kg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ua),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mo),Ia.copy(e.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),e.ray.intersectsSphere(Ia)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mo),zg.multiplyMatrices(i,Mo),La.matrixWorld=zg,La.raycast(e,Lc);for(let o=0,a=Lc.length;o<a;o++){const l=Lc[o];l.instanceId=s,l.object=this,t.push(l)}Lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Og(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new b1(new Float32Array(r*this.count),r,this.count,I0,Ki));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ns=new ua,kw=new xe(.5,.5),Ic=new U;class Pl{constructor(e=new Qr,t=new Qr,i=new Qr,r=new Qr,s=new Qr,o=new Qr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],g=s[8],y=s[9],v=s[10],d=s[11],m=s[12],x=s[13],M=s[14],E=s[15];if(r[0].setComponents(c-o,p-u,d-g,E-m).normalize(),r[1].setComponents(c+o,p+u,d+g,E+m).normalize(),r[2].setComponents(c+a,p+h,d+y,E+x).normalize(),r[3].setComponents(c-a,p-h,d-y,E-x).normalize(),i)r[4].setComponents(l,f,v,M).normalize(),r[5].setComponents(c-l,p-f,d-v,E-M).normalize();else if(r[4].setComponents(c-l,p-f,d-v,E-M).normalize(),t===Zi)r[5].setComponents(c+l,p+f,d+v,E+M).normalize();else if(t===Rl)r[5].setComponents(l,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);const t=kw.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ic.x=r.normal.x>0?e.max.x:e.min.x,Ic.y=r.normal.y>0?e.max.y:e.min.y,Ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bg=new Rt;class H0{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Bg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Pl),i[r].setFromProjectionMatrix(Bg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new H0().copy(this)}}class A1 extends pr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hg=new Rt,_p=new B0,Nc=new ua,Dc=new U;class C1 extends dn{constructor(e=new Yt,t=new A1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(r),Nc.radius+=s,e.ray.intersectsSphere(Nc)===!1)return;Hg.copy(r).invert(),_p.copy(e.ray).applyMatrix4(Hg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){const v=c.getX(g);Dc.fromBufferAttribute(h,v),Gg(Dc,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,y=p;g<y;g++)Dc.fromBufferAttribute(h,g),Gg(Dc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Gg(n,e,t,i,r,s,o){const a=_p.distanceSqToPoint(n);if(a<t){const l=new U;_p.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class R1 extends qn{constructor(e=[],t=ea,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bw extends qn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ia extends qn{constructor(e,t,i=fr,r,s,o,a=Pn,l=Pn,c,u=ys,h=1){if(u!==ys&&u!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new F0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class P1 extends ia{constructor(e,t=fr,i=ea,r,s,o=Pn,a=Pn,l,c=ys){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class L1 extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ms extends Yt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function g(y,v,d,m,x,M,E,w,_,S,L){const A=M/_,R=E/S,B=M/2,D=E/2,C=w/2,O=_+1,W=S+1;let N=0,V=0;const z=new U;for(let Z=0;Z<W;Z++){const q=Z*R-D;for(let j=0;j<O;j++){const me=j*A-B;z[y]=me*m,z[v]=q*x,z[d]=C,c.push(z.x,z.y,z.z),z[y]=0,z[v]=0,z[d]=w>0?1:-1,u.push(z.x,z.y,z.z),h.push(j/_),h.push(1-Z/S),N+=1}}for(let Z=0;Z<S;Z++)for(let q=0;q<_;q++){const j=f+q+O*Z,me=f+q+O*(Z+1),te=f+(q+1)+O*(Z+1),pe=f+(q+1)+O*Z;l.push(j,me,pe),l.push(me,te,pe),V+=6}a.addGroup(p,V,L),p+=V,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $i extends Yt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+s,y=r+1,v=new U,d=new U;for(let m=0;m<=g;m++){let x=0,M=0,E=0,w=0;if(m<=i){const L=m/i,A=L*Math.PI/2;M=-u-e*Math.cos(A),E=e*Math.sin(A),w=-e*Math.cos(A),x=L*h}else if(m<=i+s){const L=(m-i)/s;M=-u+L*t,E=e,w=0,x=h+L*f}else{const L=(m-i-s)/i,A=L*Math.PI/2;M=u+e*Math.sin(A),E=e*Math.cos(A),w=e*Math.sin(A),x=h+f+L*h}const _=Math.max(0,Math.min(1,x/p));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let L=0;L<=r;L++){const A=L/r,R=A*Math.PI*2,B=Math.sin(R),D=Math.cos(R);d.x=-E*D,d.y=M,d.z=E*B,a.push(d.x,d.y,d.z),v.set(-E*D,w,E*B),v.normalize(),l.push(v.x,v.y,v.z),c.push(A+S,_)}if(m>0){const L=(m-1)*y;for(let A=0;A<r;A++){const R=L+A,B=L+A+1,D=m*y+A,C=m*y+A+1;o.push(R,B,D),o.push(B,C,D)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class fa extends Yt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new U,u=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends Yt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let g=0;const y=[],v=i/2;let d=0;m(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function m(){const M=new U,E=new U;let w=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const L=[],A=S/s,R=A*(t-e)+e;for(let B=0;B<=r;B++){const D=B/r,C=D*l+a,O=Math.sin(C),W=Math.cos(C);E.x=R*O,E.y=-A*i+v,E.z=R*W,h.push(E.x,E.y,E.z),M.set(O,_,W).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-A),L.push(g++)}y.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){const A=y[L][S],R=y[L+1][S],B=y[L+1][S+1],D=y[L][S+1];(e>0||L!==0)&&(u.push(A,R,D),w+=3),(t>0||L!==s-1)&&(u.push(R,B,D),w+=3)}c.addGroup(d,w,0),d+=w}function x(M){const E=g,w=new xe,_=new U;let S=0;const L=M===!0?e:t,A=M===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,v*A,0),f.push(0,A,0),p.push(.5,.5),g++;const R=g;for(let B=0;B<=r;B++){const C=B/r*l+a,O=Math.cos(C),W=Math.sin(C);_.x=L*W,_.y=v*A,_.z=L*O,h.push(_.x,_.y,_.z),f.push(0,A,0),w.x=O*.5+.5,w.y=W*.5*A+.5,p.push(w.x,w.y),g++}for(let B=0;B<r;B++){const D=E+B,C=R+B;M===!0?u.push(C,C+1,D):u.push(C+1,C,D),S+=3}c.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gl extends Et{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class G0 extends Yt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const x=new U,M=new U,E=new U;for(let w=0;w<t.length;w+=3)p(t[w+0],x),p(t[w+1],M),p(t[w+2],E),l(x,M,E,m)}function l(m,x,M,E){const w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const L=m.clone().lerp(M,S/w),A=x.clone().lerp(M,S/w),R=w-S;for(let B=0;B<=R;B++)B===0&&S===w?_[S][B]=L:_[S][B]=L.clone().lerp(A,B/R)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){const A=Math.floor(L/2);L%2===0?(f(_[S][A+1]),f(_[S+1][A]),f(_[S][A])):(f(_[S][A+1]),f(_[S+1][A+1]),f(_[S+1][A]))}}function c(m){const x=new U;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(m),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function u(){const m=new U;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];const M=v(m)/2/Math.PI+.5,E=d(m)/Math.PI+.5;o.push(M,1-E)}g(),h()}function h(){for(let m=0;m<o.length;m+=6){const x=o[m+0],M=o[m+2],E=o[m+4],w=Math.max(x,M,E),_=Math.min(x,M,E);w>.9&&_<.1&&(x<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function f(m){s.push(m.x,m.y,m.z)}function p(m,x){const M=m*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function g(){const m=new U,x=new U,M=new U,E=new U,w=new xe,_=new xe,S=new xe;for(let L=0,A=0;L<s.length;L+=9,A+=6){m.set(s[L+0],s[L+1],s[L+2]),x.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),w.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),E.copy(m).add(x).add(M).divideScalar(3);const R=v(E);y(w,A+0,m,R),y(_,A+2,x,R),y(S,A+4,M,R)}}function y(m,x,M,E){E<0&&m.x===1&&(o[x]=m.x-1),M.x===0&&M.z===0&&(o[x]=E/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new G0(e.vertices,e.indices,e.radius,e.detail)}}class mr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new xe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new Rt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(vt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(vt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class V0 extends mr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hw extends V0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function W0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Vg=new U,Wg=new U,Tf=new W0,bf=new W0,Af=new W0;class Gw extends mr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Wg.subVectors(r[0],r[1]).add(r[0]),c=Wg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Vg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),v<1e-4&&(v=y),Tf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,y,v),bf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,y,v),Af.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,y,v)}else this.curveType==="catmullrom"&&(Tf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),bf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Af.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Tf.calc(l),bf.calc(l),Af.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Vw(n,e){const t=1-n;return t*t*e}function Ww(n,e){return 2*(1-n)*n*e}function Xw(n,e){return n*n*e}function sl(n,e,t,i){return Vw(n,e)+Ww(n,t)+Xw(n,i)}function qw(n,e){const t=1-n;return t*t*t*e}function Yw(n,e){const t=1-n;return 3*t*t*n*e}function $w(n,e){return 3*(1-n)*n*n*e}function Kw(n,e){return n*n*n*e}function ol(n,e,t,i,r){return qw(n,e)+Yw(n,t)+$w(n,i)+Kw(n,r)}class I1 extends mr{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ol(e,r.x,s.x,o.x,a.x),ol(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zw extends mr{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ol(e,r.x,s.x,o.x,a.x),ol(e,r.y,s.y,o.y,a.y),ol(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class N1 extends mr{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jw extends mr{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class D1 extends mr{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(sl(e,r.x,s.x,o.x),sl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qw extends mr{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(sl(e,r.x,s.x,o.x),sl(e,r.y,s.y,o.y),sl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class U1 extends mr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Xg(a,l.x,c.x,u.x,h.x),Xg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new xe().fromArray(r))}return this}}var xp=Object.freeze({__proto__:null,ArcCurve:Hw,CatmullRomCurve3:Gw,CubicBezierCurve:I1,CubicBezierCurve3:Zw,EllipseCurve:V0,LineCurve:N1,LineCurve3:Jw,QuadraticBezierCurve:D1,QuadraticBezierCurve3:Qw,SplineCurve:U1});class jw extends mr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new xp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class yp extends jw{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new N1(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new D1(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new I1(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new U1(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new V0(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ju extends yp{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new yp().fromJSON(r))}return this}}function e2(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=F1(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=s2(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],g=n[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ll(s,o,t,a,l,c,0),o}function F1(n,e,t,i,r){let s;if(r===g2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=qg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=qg(o/i|0,n[o],n[o+1],s);return s&&ra(s,s.next)&&(Nl(s),s=s.next),s}function eo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ra(t,t.next)||sn(t.prev,t,t.next)===0)){if(Nl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ll(n,e,t,i,r,s,o){if(!n)return;!o&&s&&u2(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?n2(n,i,r,s):t2(n)){e.push(l.i,n.i,c.i),Nl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=i2(eo(n),e),Ll(n,e,t,i,r,s,2)):o===2&&r2(n,e,t,i,r,s):Ll(eo(n),e,t,i,r,s,1);break}}}function t2(n){const e=n.prev,t=n,i=n.next;if(sn(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Wa(r,a,s,l,o,c,g.x,g.y)&&sn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function n2(n,e,t,i){const r=n.prev,s=n,o=n.next;if(sn(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(u,h,f),y=Math.max(a,l,c),v=Math.max(u,h,f),d=Mp(p,g,e,t,i),m=Mp(y,v,e,t,i);let x=n.prevZ,M=n.nextZ;for(;x&&x.z>=d&&M&&M.z<=m;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&Wa(a,u,l,h,c,f,x.x,x.y)&&sn(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&Wa(a,u,l,h,c,f,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&Wa(a,u,l,h,c,f,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=m;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&Wa(a,u,l,h,c,f,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function i2(n,e){let t=n;do{const i=t.prev,r=t.next.next;!ra(i,r)&&z1(i,t,t.next,r)&&Il(i,r)&&Il(r,i)&&(e.push(i.i,t.i,r.i),Nl(t),Nl(t.next),t=n=r),t=t.next}while(t!==n);return eo(t)}function r2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d2(o,a)){let l=k1(o,a);o=eo(o,o.next),l=eo(l,l.next),Ll(o,e,t,i,r,s,0),Ll(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function s2(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=F1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(f2(c))}r.sort(o2);for(let s=0;s<r.length;s++)t=a2(r[s],t);return t}function o2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function a2(n,e){const t=l2(n,e);if(!t)return e;const i=k1(t,n);return eo(i,i.next),eo(t,t.next)}function l2(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(ra(n,t))return t;do{if(ra(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&O1(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Il(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&c2(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function c2(n,e){return sn(n.prev,n,e.prev)<0&&sn(e.next,n,n.next)<0}function u2(n,e,t,i){let r=n;do r.z===0&&(r.z=Mp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,h2(r)}function h2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Mp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function f2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function O1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Wa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&O1(n,e,t,i,r,s,o,a)}function d2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!p2(n,e)&&(Il(n,e)&&Il(e,n)&&m2(n,e)&&(sn(n.prev,n,e.prev)||sn(n,e.prev,e))||ra(n,e)&&sn(n.prev,n,n.next)>0&&sn(e.prev,e,e.next)>0)}function sn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ra(n,e){return n.x===e.x&&n.y===e.y}function z1(n,e,t,i){const r=Fc(sn(n,e,t)),s=Fc(sn(n,e,i)),o=Fc(sn(t,i,n)),a=Fc(sn(t,i,e));return!!(r!==s&&o!==a||r===0&&Uc(n,t,e)||s===0&&Uc(n,i,e)||o===0&&Uc(t,n,i)||a===0&&Uc(t,e,i))}function Uc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fc(n){return n>0?1:n<0?-1:0}function p2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&z1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Il(n,e){return sn(n.prev,n,n.next)<0?sn(n,e,n.next)>=0&&sn(n,n.prev,e)>=0:sn(n,e,n.prev)<0||sn(n,n.next,e)<0}function m2(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function k1(n,e){const t=Sp(n.i,n.x,n.y),i=Sp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function qg(n,e,t,i){const r=Sp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class v2{static triangulate(e,t,i=2){return e2(e,t,i)}}class zo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return zo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Yg(e),$g(i,e);let o=e.length;t.forEach(Yg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,$g(i,t[l]);const a=v2.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Yg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $g(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Dl extends Yt{constructor(e=new Ju([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:_2;let x,M=!1,E,w,_,S;if(d){x=d.getSpacedPoints(u),M=!0,f=!1;const ae=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(u,ae),w=new U,_=new U,S=new U}f||(v=0,p=0,g=0,y=0);const L=a.extractPoints(c);let A=L.shape;const R=L.holes;if(!zo.isClockWise(A)){A=A.reverse();for(let ae=0,Ee=R.length;ae<Ee;ae++){const ye=R[ae];zo.isClockWise(ye)&&(R[ae]=ye.reverse())}}function D(ae){const ye=10000000000000001e-36;let _e=ae[0];for(let be=1;be<=ae.length;be++){const Ye=be%ae.length,Fe=ae[Ye],it=Fe.x-_e.x,nt=Fe.y-_e.y,tt=it*it+nt*nt,G=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(_e.x),Math.abs(_e.y)),mt=ye*G*G;if(tt<=mt){ae.splice(Ye,1),be--;continue}_e=Fe}}D(A),R.forEach(D);const C=R.length,O=A;for(let ae=0;ae<C;ae++){const Ee=R[ae];A=A.concat(Ee)}function W(ae,Ee,ye){return Ee||bt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(Ee,ye)}const N=A.length;function V(ae,Ee,ye){let _e,be,Ye;const Fe=ae.x-Ee.x,it=ae.y-Ee.y,nt=ye.x-ae.x,tt=ye.y-ae.y,G=Fe*Fe+it*it,mt=Fe*tt-it*nt;if(Math.abs(mt)>Number.EPSILON){const je=Math.sqrt(G),gt=Math.sqrt(nt*nt+tt*tt),Re=Ee.x-it/je,_t=Ee.y+Fe/je,ke=ye.x-tt/gt,Qe=ye.y+nt/gt,P=((ke-Re)*tt-(Qe-_t)*nt)/(Fe*tt-it*nt);_e=Re+Fe*P-ae.x,be=_t+it*P-ae.y;const T=_e*_e+be*be;if(T<=2)return new xe(_e,be);Ye=Math.sqrt(T/2)}else{let je=!1;Fe>Number.EPSILON?nt>Number.EPSILON&&(je=!0):Fe<-Number.EPSILON?nt<-Number.EPSILON&&(je=!0):Math.sign(it)===Math.sign(tt)&&(je=!0),je?(_e=-it,be=Fe,Ye=Math.sqrt(G)):(_e=Fe,be=it,Ye=Math.sqrt(G/2))}return new xe(_e/Ye,be/Ye)}const z=[];for(let ae=0,Ee=O.length,ye=Ee-1,_e=ae+1;ae<Ee;ae++,ye++,_e++)ye===Ee&&(ye=0),_e===Ee&&(_e=0),z[ae]=V(O[ae],O[ye],O[_e]);const Z=[];let q,j=z.concat();for(let ae=0,Ee=C;ae<Ee;ae++){const ye=R[ae];q=[];for(let _e=0,be=ye.length,Ye=be-1,Fe=_e+1;_e<be;_e++,Ye++,Fe++)Ye===be&&(Ye=0),Fe===be&&(Fe=0),q[_e]=V(ye[_e],ye[Ye],ye[Fe]);Z.push(q),j=j.concat(q)}let me;if(v===0)me=zo.triangulateShape(O,R);else{const ae=[],Ee=[];for(let ye=0;ye<v;ye++){const _e=ye/v,be=p*Math.cos(_e*Math.PI/2),Ye=g*Math.sin(_e*Math.PI/2)+y;for(let Fe=0,it=O.length;Fe<it;Fe++){const nt=W(O[Fe],z[Fe],Ye);de(nt.x,nt.y,-be),_e===0&&ae.push(nt)}for(let Fe=0,it=C;Fe<it;Fe++){const nt=R[Fe];q=Z[Fe];const tt=[];for(let G=0,mt=nt.length;G<mt;G++){const je=W(nt[G],q[G],Ye);de(je.x,je.y,-be),_e===0&&tt.push(je)}_e===0&&Ee.push(tt)}}me=zo.triangulateShape(ae,Ee)}const te=me.length,pe=g+y;for(let ae=0;ae<N;ae++){const Ee=f?W(A[ae],j[ae],pe):A[ae];M?(_.copy(E.normals[0]).multiplyScalar(Ee.x),w.copy(E.binormals[0]).multiplyScalar(Ee.y),S.copy(x[0]).add(_).add(w),de(S.x,S.y,S.z)):de(Ee.x,Ee.y,0)}for(let ae=1;ae<=u;ae++)for(let Ee=0;Ee<N;Ee++){const ye=f?W(A[Ee],j[Ee],pe):A[Ee];M?(_.copy(E.normals[ae]).multiplyScalar(ye.x),w.copy(E.binormals[ae]).multiplyScalar(ye.y),S.copy(x[ae]).add(_).add(w),de(S.x,S.y,S.z)):de(ye.x,ye.y,h/u*ae)}for(let ae=v-1;ae>=0;ae--){const Ee=ae/v,ye=p*Math.cos(Ee*Math.PI/2),_e=g*Math.sin(Ee*Math.PI/2)+y;for(let be=0,Ye=O.length;be<Ye;be++){const Fe=W(O[be],z[be],_e);de(Fe.x,Fe.y,h+ye)}for(let be=0,Ye=R.length;be<Ye;be++){const Fe=R[be];q=Z[be];for(let it=0,nt=Fe.length;it<nt;it++){const tt=W(Fe[it],q[it],_e);M?de(tt.x,tt.y+x[u-1].y,x[u-1].x+ye):de(tt.x,tt.y,h+ye)}}}X(),Y();function X(){const ae=r.length/3;if(f){let Ee=0,ye=N*Ee;for(let _e=0;_e<te;_e++){const be=me[_e];Ie(be[2]+ye,be[1]+ye,be[0]+ye)}Ee=u+v*2,ye=N*Ee;for(let _e=0;_e<te;_e++){const be=me[_e];Ie(be[0]+ye,be[1]+ye,be[2]+ye)}}else{for(let Ee=0;Ee<te;Ee++){const ye=me[Ee];Ie(ye[2],ye[1],ye[0])}for(let Ee=0;Ee<te;Ee++){const ye=me[Ee];Ie(ye[0]+N*u,ye[1]+N*u,ye[2]+N*u)}}i.addGroup(ae,r.length/3-ae,0)}function Y(){const ae=r.length/3;let Ee=0;re(O,Ee),Ee+=O.length;for(let ye=0,_e=R.length;ye<_e;ye++){const be=R[ye];re(be,Ee),Ee+=be.length}i.addGroup(ae,r.length/3-ae,1)}function re(ae,Ee){let ye=ae.length;for(;--ye>=0;){const _e=ye;let be=ye-1;be<0&&(be=ae.length-1);for(let Ye=0,Fe=u+v*2;Ye<Fe;Ye++){const it=N*Ye,nt=N*(Ye+1),tt=Ee+_e+it,G=Ee+be+it,mt=Ee+be+nt,je=Ee+_e+nt;Te(tt,G,mt,je)}}}function de(ae,Ee,ye){l.push(ae),l.push(Ee),l.push(ye)}function Ie(ae,Ee,ye){Ue(ae),Ue(Ee),Ue(ye);const _e=r.length/3,be=m.generateTopUV(i,r,_e-3,_e-2,_e-1);We(be[0]),We(be[1]),We(be[2])}function Te(ae,Ee,ye,_e){Ue(ae),Ue(Ee),Ue(_e),Ue(Ee),Ue(ye),Ue(_e);const be=r.length/3,Ye=m.generateSideWallUV(i,r,be-6,be-3,be-2,be-1);We(Ye[0]),We(Ye[1]),We(Ye[3]),We(Ye[1]),We(Ye[2]),We(Ye[3])}function Ue(ae){r.push(l[ae*3+0]),r.push(l[ae*3+1]),r.push(l[ae*3+2])}function We(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return x2(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new xp[r.type]().fromJSON(r)),new Dl(i,e.options)}}const _2={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new xe(s,o),new xe(a,l),new xe(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],y=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-h),new xe(f,1-g),new xe(y,1-d)]:[new xe(a,1-l),new xe(u,1-h),new xe(p,1-g),new xe(v,1-d)]}};function x2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Mh extends G0{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mh(e.radius,e.detail)}}class Vl extends Yt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=vt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new U,f=new xe,p=new U,g=new U,y=new U;let v=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let m=0;m<=t;m++){const x=i+m*u*r,M=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*M,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),f.x=m/t,f.y=w/(e.length-1),a.push(f.x,f.y);const _=l[3*w+0]*M,S=l[3*w+1],L=l[3*w+0]*E;c.push(_,S,L)}}for(let m=0;m<t;m++)for(let x=0;x<e.length-1;x++){const M=x+m*e.length,E=M,w=M+e.length,_=M+e.length+1,S=M+1;s.push(E,w,S),s.push(_,S,w)}this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.points,e.segments,e.phiStart,e.phiLength)}}class ei extends Yt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],y=[],v=[];for(let d=0;d<u;d++){const m=d*f-o;for(let x=0;x<c;x++){const M=x*h-s;g.push(M,-m,0),y.push(0,0,1),v.push(x/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const x=m+c*d,M=m+c*(d+1),E=m+1+c*(d+1),w=m+1+c*d;p.push(x,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(y,3)),this.setAttribute("uv",new ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nt extends Yt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new U,f=new U,p=[],g=[],y=[],v=[];for(let d=0;d<=i;d++){const m=[],x=d/i,M=o+x*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const L=S/t,A=r+L*s;h.x=-w*Math.cos(A),h.y=E,h.z=w*Math.sin(A),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),v.push(L+_,1-x),m.push(c++)}u.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const x=u[d][m+1],M=u[d][m],E=u[d+1][m],w=u[d+1][m+1];(d!==0||o>0)&&p.push(x,M,w),(d!==i-1||l<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(y,3)),this.setAttribute("uv",new ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qo extends Yt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new U,p=new U,g=new U;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),c.push(p.x,p.y,p.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),h.push(d/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const d=(r+1)*y+v-1,m=(r+1)*(y-1)+v-1,x=(r+1)*(y-1)+v,M=(r+1)*y+v;l.push(d,m,M),l.push(m,x,M)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function sa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Kg(r))r.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Kg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Jn(n){const e={};for(let t=0;t<n.length;t++){const i=sa(n[t]);for(const r in i)e[r]=i[r]}return e}function Kg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function y2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function B1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const Ul={clone:sa,merge:Jn};var M2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M2,this.fragmentShader=S2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=y2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class H1 extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hn extends pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class w2 extends pr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zg extends pr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class E2 extends pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class T2 extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class b2 extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wl extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class G1 extends Wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Cf=new Rt,Jg=new U,Qg=new U;class X0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jg),Qg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Cf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Rl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Oc=new U,zc=new dr,ir=new U;class V1 extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,zc,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,zc,ir.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Oc,zc,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,zc,ir.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xr=new U,jg=new xe,ev=new xe;class ci extends V1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ku*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ku*2*Math.atan(Math.tan(tf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,jg,ev),t.subVectors(ev,jg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class A2 extends X0{constructor(){super(new ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Ku*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class C2 extends Wl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new A2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class R2 extends X0{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class Rf extends Wl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new R2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class q0 extends V1{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class P2 extends X0{constructor(){super(new q0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qu extends Wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new P2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const So=-90,wo=1;class wp extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ci(So,wo,e,t);r.layers=this.layers,this.add(r);const s=new ci(So,wo,e,t);s.layers=this.layers,this.add(s);const o=new ci(So,wo,e,t);o.layers=this.layers,this.add(o);const a=new ci(So,wo,e,t);a.layers=this.layers,this.add(a);const l=new ci(So,wo,e,t);l.layers=this.layers,this.add(l);const c=new ci(So,wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class L2 extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class I2{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=N2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function N2(){this._document.hidden===!1&&this.reset()}const tv=new Rt;class D2{constructor(e,t,i=0,r=1/0){this.ray=new B0(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new O0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tv),this}intersectObject(e,t=!0,i=[]){return Ep(e,this,i,t),i.sort(nv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Ep(e[r],this,i,t);return i.sort(nv),i}}function nv(n,e){return n.distance-e.distance}function Ep(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Ep(s[o],e,t,!0)}}function iv(n,e,t,i){const r=U2(i);switch(t){case h1:return n*e;case I0:return n*e/r.components*r.byteLength;case N0:return n*e/r.components*r.byteLength;case js:return n*e*2/r.components*r.byteLength;case D0:return n*e*2/r.components*r.byteLength;case f1:return n*e*3/r.components*r.byteLength;case cr:return n*e*4/r.components*r.byteLength;case U0:return n*e*4/r.components*r.byteLength;case cu:case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hu:case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vd:case Xd:return Math.max(n,16)*Math.max(e,8)/4;case Gd:case Wd:return Math.max(n,8)*Math.max(e,8)/2;case qd:case Yd:case Kd:case Zd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $d:case Vu:case Jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ep:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case np:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ip:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case op:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ap:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case up:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fp:case dp:case pp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mp:case gp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wu:case vp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U2(n){switch(n){case xi:case a1:return{byteLength:1,components:1};case Cl:case l1:case ni:return{byteLength:2,components:1};case P0:case L0:return{byteLength:2,components:4};case fr:case R0:case Ki:return{byteLength:4,components:1};case c1:case u1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:S0}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=S0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function W1(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function F2(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const y=h[p];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var O2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z2=`#ifdef USE_ALPHAHASH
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
#endif`,k2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V2=`#ifdef USE_AOMAP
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
#endif`,W2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X2=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z2=`#ifdef USE_IRIDESCENCE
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
#endif`,J2=`#ifdef USE_BUMPMAP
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
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,oE=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,aE=`vec3 transformedNormal = objectNormal;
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
#endif`,lE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fE="gl_FragColor = linearToOutputTexel( gl_FragColor );",dE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gE=`#ifdef USE_ENVMAP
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
#endif`,vE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_E=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ME=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wE=`#ifdef USE_GRADIENTMAP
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
}`,EE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AE=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,CE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,RE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,DE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,UE=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,FE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,OE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qE=`#if defined( USE_POINTS_UV )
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
#endif`,YE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$E=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,JE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`#ifdef USE_MORPHTARGETS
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
#endif`,jE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sT=`#ifdef USE_NORMALMAP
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
#endif`,oT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_T=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,yT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,MT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ST=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wT=`#ifdef USE_SKINNING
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
#endif`,ET=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TT=`#ifdef USE_SKINNING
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
#endif`,bT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PT=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,LT=`#ifdef USE_TRANSMISSION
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
#endif`,IT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,NT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,UT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const FT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OT=`uniform sampler2D t2D;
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
}`,zT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GT=`#include <common>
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
}`,VT=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,WT=`#define DISTANCE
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
}`,XT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$T=`uniform float scale;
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
}`,KT=`uniform vec3 diffuse;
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
}`,ZT=`#include <common>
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
}`,JT=`uniform vec3 diffuse;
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
}`,QT=`#define LAMBERT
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
}`,jT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,e3=`#define MATCAP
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
}`,t3=`#define MATCAP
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
}`,n3=`#define NORMAL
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
}`,i3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r3=`#define PHONG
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
}`,s3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,o3=`#define STANDARD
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
}`,a3=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,l3=`#define TOON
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
}`,c3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,u3=`uniform float size;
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
}`,h3=`uniform vec3 diffuse;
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
}`,f3=`#include <common>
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
}`,d3=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,p3=`uniform float rotation;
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
}`,m3=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:O2,alphahash_pars_fragment:z2,alphamap_fragment:k2,alphamap_pars_fragment:B2,alphatest_fragment:H2,alphatest_pars_fragment:G2,aomap_fragment:V2,aomap_pars_fragment:W2,batching_pars_vertex:X2,batching_vertex:q2,begin_vertex:Y2,beginnormal_vertex:$2,bsdfs:K2,iridescence_fragment:Z2,bumpmap_pars_fragment:J2,clipping_planes_fragment:Q2,clipping_planes_pars_fragment:j2,clipping_planes_pars_vertex:eE,clipping_planes_vertex:tE,color_fragment:nE,color_pars_fragment:iE,color_pars_vertex:rE,color_vertex:sE,common:oE,defaultnormal_vertex:aE,displacementmap_pars_vertex:lE,displacementmap_vertex:cE,emissivemap_fragment:uE,emissivemap_pars_fragment:hE,colorspace_fragment:fE,colorspace_pars_fragment:dE,envmap_fragment:pE,envmap_common_pars_fragment:mE,envmap_pars_fragment:gE,envmap_pars_vertex:vE,envmap_physical_pars_fragment:CE,envmap_vertex:_E,fog_vertex:xE,fog_pars_vertex:yE,fog_fragment:ME,fog_pars_fragment:SE,gradientmap_pars_fragment:wE,lightmap_pars_fragment:EE,lights_lambert_fragment:TE,lights_lambert_pars_fragment:bE,lights_pars_begin:AE,lights_toon_fragment:RE,lights_toon_pars_fragment:PE,lights_phong_fragment:LE,lights_phong_pars_fragment:IE,lights_physical_fragment:NE,lights_physical_pars_fragment:DE,lights_fragment_begin:UE,lights_fragment_maps:FE,lights_fragment_end:OE,lightprobes_pars_fragment:zE,logdepthbuf_fragment:kE,logdepthbuf_pars_fragment:BE,logdepthbuf_pars_vertex:HE,logdepthbuf_vertex:GE,map_fragment:VE,map_pars_fragment:WE,map_particle_fragment:XE,map_particle_pars_fragment:qE,metalnessmap_fragment:YE,metalnessmap_pars_fragment:$E,morphinstance_vertex:KE,morphcolor_vertex:ZE,morphnormal_vertex:JE,morphtarget_pars_vertex:QE,morphtarget_vertex:jE,normal_fragment_begin:eT,normal_fragment_maps:tT,normal_pars_fragment:nT,normal_pars_vertex:iT,normal_vertex:rT,normalmap_pars_fragment:sT,clearcoat_normal_fragment_begin:oT,clearcoat_normal_fragment_maps:aT,clearcoat_pars_fragment:lT,iridescence_pars_fragment:cT,opaque_fragment:uT,packing:hT,premultiplied_alpha_fragment:fT,project_vertex:dT,dithering_fragment:pT,dithering_pars_fragment:mT,roughnessmap_fragment:gT,roughnessmap_pars_fragment:vT,shadowmap_pars_fragment:_T,shadowmap_pars_vertex:xT,shadowmap_vertex:yT,shadowmask_pars_fragment:MT,skinbase_vertex:ST,skinning_pars_vertex:wT,skinning_vertex:ET,skinnormal_vertex:TT,specularmap_fragment:bT,specularmap_pars_fragment:AT,tonemapping_fragment:CT,tonemapping_pars_fragment:RT,transmission_fragment:PT,transmission_pars_fragment:LT,uv_pars_fragment:IT,uv_pars_vertex:NT,uv_vertex:DT,worldpos_vertex:UT,background_vert:FT,background_frag:OT,backgroundCube_vert:zT,backgroundCube_frag:kT,cube_vert:BT,cube_frag:HT,depth_vert:GT,depth_frag:VT,distance_vert:WT,distance_frag:XT,equirect_vert:qT,equirect_frag:YT,linedashed_vert:$T,linedashed_frag:KT,meshbasic_vert:ZT,meshbasic_frag:JT,meshlambert_vert:QT,meshlambert_frag:jT,meshmatcap_vert:e3,meshmatcap_frag:t3,meshnormal_vert:n3,meshnormal_frag:i3,meshphong_vert:r3,meshphong_frag:s3,meshphysical_vert:o3,meshphysical_frag:a3,meshtoon_vert:l3,meshtoon_frag:c3,points_vert:u3,points_frag:h3,shadow_vert:f3,shadow_frag:d3,sprite_vert:p3,sprite_frag:m3},Ve={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ar={basic:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Jn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Jn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Jn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Jn([Ve.points,Ve.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Jn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Jn([Ve.common,Ve.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Jn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Jn([Ve.sprite,Ve.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Jn([Ve.common,Ve.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Jn([Ve.lights,Ve.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ar.physical={uniforms:Jn([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const kc={r:0,b:0,g:0},g3=new Rt,X1=new ut;X1.set(-1,0,0,0,1,0,0,0,1);function v3(n,e,t,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function p(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){const M=m.backgroundBlurriness>0;x=e.get(x,M)}return x}function g(m){let x=!1;const M=p(m);M===null?v(o,a):M&&M.isColor&&(v(M,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(m,x){const M=p(x);M&&M.isCubeTexture?(c===void 0&&(c=new ht(new Ms(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:sa(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g3.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(X1),c.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,(u!==M||h!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ht(new ei(2,2),new Ln({name:"BackgroundMaterial",uniforms:sa(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,x){m.getRGB(kc,B1(n)),t.buffers.color.setClear(kc.r,kc.g,kc.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:y,dispose:d}}function _3(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(R,B,D,C,O){let W=!1;const N=h(R,C,D,B);s!==N&&(s=N,c(s.object)),W=p(R,C,D,O),W&&g(R,C,D,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(R,B,D,C),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function h(R,B,D,C){const O=C.wireframe===!0;let W=i[B.id];W===void 0&&(W={},i[B.id]=W);const N=R.isInstancedMesh===!0?R.id:0;let V=W[N];V===void 0&&(V={},W[N]=V);let z=V[D.id];z===void 0&&(z={},V[D.id]=z);let Z=z[O];return Z===void 0&&(Z=f(l()),z[O]=Z),Z}function f(R){const B=[],D=[],C=[];for(let O=0;O<t;O++)B[O]=0,D[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,B,D,C){const O=s.attributes,W=B.attributes;let N=0;const V=D.getAttributes();for(const z in V)if(V[z].location>=0){const q=O[z];let j=W[z];if(j===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),q===void 0||q.attribute!==j||j&&q.data!==j.data)return!0;N++}return s.attributesNum!==N||s.index!==C}function g(R,B,D,C){const O={},W=B.attributes;let N=0;const V=D.getAttributes();for(const z in V)if(V[z].location>=0){let q=W[z];q===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));const j={};j.attribute=q,q&&q.data&&(j.data=q.data),O[z]=j,N++}s.attributes=O,s.attributesNum=N,s.index=C}function y(){const R=s.newAttributes;for(let B=0,D=R.length;B<D;B++)R[B]=0}function v(R){d(R,0)}function d(R,B){const D=s.newAttributes,C=s.enabledAttributes,O=s.attributeDivisors;D[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),O[R]!==B&&(n.vertexAttribDivisor(R,B),O[R]=B)}function m(){const R=s.newAttributes,B=s.enabledAttributes;for(let D=0,C=B.length;D<C;D++)B[D]!==R[D]&&(n.disableVertexAttribArray(D),B[D]=0)}function x(R,B,D,C,O,W,N){N===!0?n.vertexAttribIPointer(R,B,D,O,W):n.vertexAttribPointer(R,B,D,C,O,W)}function M(R,B,D,C){y();const O=C.attributes,W=D.getAttributes(),N=B.defaultAttributeValues;for(const V in W){const z=W[V];if(z.location>=0){let Z=O[V];if(Z===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){const q=Z.normalized,j=Z.itemSize,me=e.get(Z);if(me===void 0)continue;const te=me.buffer,pe=me.type,X=me.bytesPerElement,Y=pe===n.INT||pe===n.UNSIGNED_INT||Z.gpuType===R0;if(Z.isInterleavedBufferAttribute){const re=Z.data,de=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Ie=Z.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Te=0;Te<z.locationSize;Te++)d(z.location+Te,re.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<z.locationSize;Te++)v(z.location+Te);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Te=0;Te<z.locationSize;Te++)x(z.location+Te,j/z.locationSize,pe,q,de*X,(Ie+j/z.locationSize*Te)*X,Y)}else{if(Z.isInstancedBufferAttribute){for(let re=0;re<z.locationSize;re++)d(z.location+re,Z.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let re=0;re<z.locationSize;re++)v(z.location+re);n.bindBuffer(n.ARRAY_BUFFER,te);for(let re=0;re<z.locationSize;re++)x(z.location+re,j/z.locationSize,pe,q,j*X,j/z.locationSize*re*X,Y)}}else if(N!==void 0){const q=N[V];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(z.location,q);break;case 3:n.vertexAttrib3fv(z.location,q);break;case 4:n.vertexAttrib4fv(z.location,q);break;default:n.vertexAttrib1fv(z.location,q)}}}}m()}function E(){L();for(const R in i){const B=i[R];for(const D in B){const C=B[D];for(const O in C){const W=C[O];for(const N in W)u(W[N].object),delete W[N];delete C[O]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;const B=i[R.id];for(const D in B){const C=B[D];for(const O in C){const W=C[O];for(const N in W)u(W[N].object),delete W[N];delete C[O]}}delete i[R.id]}function _(R){for(const B in i){const D=i[B];for(const C in D){const O=D[C];if(O[R.id]===void 0)continue;const W=O[R.id];for(const N in W)u(W[N].object),delete W[N];delete O[R.id]}}}function S(R){for(const B in i){const D=i[B],C=R.isInstancedMesh===!0?R.id:0,O=D[C];if(O!==void 0){for(const W in O){const N=O[W];for(const V in N)u(N[V].object),delete N[V];delete O[W]}delete D[C],Object.keys(D).length===0&&delete i[B]}}}function L(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:m}}function x3(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function y3(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==cr&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==xi&&_!==Ki&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ct("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:M,maxSamples:E,samples:w}}function M3(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Qr,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?u(null):c();else{const m=s?0:i,x=m*4;let M=d.clippingState||null;l.value=M,M=u(g,f,x,p);for(let E=0;E!==x;++E)M[E]=t[E];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,g!==!0||v===null){const d=p+y*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,M=p;x!==y;++x,M+=4)o.copy(h[x]).applyMatrix4(m,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class Y0 extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new R1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ms(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:qs});s.uniforms.tEquirect.value=t;const o=new ht(r,s),a=t.minFilter;return t.minFilter===ss&&(t.minFilter=fi),new wp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const rv=256,S3=3,w3=20,q1=256,Y1=16,E3=3,T3=new U,b3=new Ge;class Fl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wp(1,10,null),this._boxMesh=new ht(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=T3}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(b3));const v=new wp(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=av(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ov(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rv,mw(e))}_fromTexture(e,t){e.mapping===ea||e.mapping===bl?this._setSize(e.image.length===0?rv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=sv(e,!1,!1),i=Math.log2(e)-S3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ea||e.mapping===bl?(this._cubemapMaterial===null&&(this._cubemapMaterial=av()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ov()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A3(),this._integrationMaterial=C3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Y1);for(let o=0;o<=i;o++){const a=Fl.lodToRoughness(o,i);if(o>i-E3)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(q1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function sv(n,e,t){return new Y0(n,{minFilter:ss,generateMipmaps:e,type:ni,colorSpace:Xu,depthBuffer:t})}function Xl(n,e,t){return new Ln({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Xn,blending:qs,depthTest:!1,depthWrite:!1})}function A3(){return Xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${q1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C3(){return Xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Y1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function R3(){return Xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ov(){return Xl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function av(){return Xl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Jh||p===Qh)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const y=new Y0(g.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===Jh||p===Qh,y=p===ea||p===bl;if(g||y){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Fl(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const m=f.image;return g&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new Fl(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,p){return p===Jh?f.mapping=ea:p===Qh&&(f.mapping=bl),f}function l(f){let p=0;const g=6;for(let y=0;y<g;y++)f[y]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function L3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&du("WebGLRenderer: "+i+" extension not supported."),r}}}function I3(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){const y=g.attributes;for(const v in y)e.update(y[v],n.ARRAY_BUFFER)}function h(g){const y=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const m=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?w1:S1,M=new x(Math.ceil(m/3)*6,1),E=M.array;if(y!==null){const _=y.array;d=y.version;for(let S=0,L=0;S<m;S+=3){const A=_[S+0],R=_[S+1],B=_[S+2];E[L++]=A,E[L++]=R,E[L++]=R,E[L++]=B,E[L++]=B,E[L++]=A}}else{d=v.version;for(let _=0,S=0;_<m;_+=3){const L=_+0,A=_+1,R=_+2;E[S++]=L,E[S++]=A,E[S++]=A,E[S++]=R,E[S++]=R,E[S++]=L}}M.version=d;const w=s.get(g);w&&e.remove(w),s.set(g,M)}function f(g){const y=s.get(g);if(y){const v=g.index;v!==null&&y.version<v.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const y=r[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function N3(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let y=0;for(let v=0;v<p;v++)y+=f[v];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function D3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:bt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function U3(n,e,t){const i=new WeakMap,r=new rn;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*h),S=new y1(_,E,w,h);S.type=Ki,S.needsUpdate=!0;const L=M*4;for(let R=0;R<h;R++){const B=d[R],D=m[R],C=x[R],O=E*w*4*R;for(let W=0;W<B.count;W++){const N=W*L;g===!0&&(r.fromBufferAttribute(B,W),_[O+N+0]=r.x,_[O+N+1]=r.y,_[O+N+2]=r.z,_[O+N+3]=0),y===!0&&(r.fromBufferAttribute(D,W),_[O+N+4]=r.x,_[O+N+5]=r.y,_[O+N+6]=r.z,_[O+N+7]=0),v===!0&&(r.fromBufferAttribute(C,W),_[O+N+8]=r.x,_[O+N+9]=r.y,_[O+N+10]=r.z,_[O+N+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new xe(E,w)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function F3(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const O3={[w0]:"LINEAR_TONE_MAPPING",[E0]:"REINHARD_TONE_MAPPING",[T0]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[A0]:"AGX_TONE_MAPPING",[C0]:"NEUTRAL_TONE_MAPPING",[b0]:"CUSTOM_TONE_MAPPING"};function z3(n,e,t,i,r,s){const o=new ii(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Yt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));const h=new H1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ht(u,h),p=new q0(-1,1,1,-1,0,1);let g=null,y=null,v=!1,d,m=null,x=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;const w=o.width,_=o.height;x.length>0&&a===null&&(a=new ii(w,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new ii(w,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ia(w,_),s===!0&&(c.format=os,c.type=ta)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<x.length;L++){const A=x[L];A.setSize&&A.setSize(w,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,w){if(v||E.toneMapping===Pr&&x.length===0)return!1;if(m=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Pr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=d,v=!0;let _=o,S=a;for(let L=0;L<x.length;L++){const A=x[L];A.enabled!==!1&&(A.render(E,S,_,w),A.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,h.defines={},wt.getTransfer(g)===Ut&&(h.defines.SRGB_TRANSFER="");const L=O3[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(f,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const $1=new qn,K1=new ia(1,1),Z1=new P1(1),J1=new y1,Q1=new Mw,j1=new R1,lv=[],cv=[],uv=new Float32Array(16),hv=new Float32Array(9),fv=new Float32Array(4);function da(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=lv[r];if(s===void 0&&(s=new Float32Array(r),lv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sh(n,e){let t=cv[e];t===void 0&&(t=new Int32Array(e),cv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function B3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function H3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function G3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function V3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;fv.set(i),n.uniformMatrix2fv(this.addr,!1,fv),Sn(t,i)}}function W3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;hv.set(i),n.uniformMatrix3fv(this.addr,!1,hv),Sn(t,i)}}function X3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;uv.set(i),n.uniformMatrix4fv(this.addr,!1,uv),Sn(t,i)}}function q3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function $3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function K3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function Z3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function J3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function Q3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function j3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function wh(n){return n.version===0&&(n.compareFunction=m1,n.needsUpdate=!0),n}function eb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=wh(K1):s=$1,t.setTexture2D(e||s,r)}function tb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Q1,r)}function nb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=wh(Z1):s=j1,t.setTextureCube(e||s,r)}function ib(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||J1,r)}function rb(n){switch(n){case 5126:return k3;case 35664:return B3;case 35665:return H3;case 35666:return G3;case 35674:return V3;case 35675:return W3;case 35676:return X3;case 5124:case 35670:return q3;case 35667:case 35671:return Y3;case 35668:case 35672:return $3;case 35669:case 35673:return K3;case 5125:return Z3;case 36294:return J3;case 36295:return Q3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function sb(n,e){n.uniform1fv(this.addr,e)}function ob(n,e){const t=da(e,this.size,2);n.uniform2fv(this.addr,t)}function ab(n,e){const t=da(e,this.size,3);n.uniform3fv(this.addr,t)}function lb(n,e){const t=da(e,this.size,4);n.uniform4fv(this.addr,t)}function cb(n,e){const t=da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ub(n,e){const t=da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hb(n,e){const t=da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fb(n,e){n.uniform1iv(this.addr,e)}function db(n,e){n.uniform2iv(this.addr,e)}function pb(n,e){n.uniform3iv(this.addr,e)}function mb(n,e){n.uniform4iv(this.addr,e)}function gb(n,e){n.uniform1uiv(this.addr,e)}function vb(n,e){n.uniform2uiv(this.addr,e)}function _b(n,e){n.uniform3uiv(this.addr,e)}function xb(n,e){n.uniform4uiv(this.addr,e)}function yb(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=wh(K1):o=$1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Mb(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Q1,s[o])}function Sb(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=wh(Z1):o=j1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function wb(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||J1,s[o])}function Eb(n){switch(n){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return ub;case 35676:return hb;case 5124:case 35670:return fb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return vb;case 36295:return _b;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}class Tb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}}class bb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eb(t.type)}}class Ab{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Pf=/(\w+)(\])?(\[|\.)?/g;function dv(n,e){n.seq.push(e),n.map[e.id]=e}function Cb(n,e,t){const i=n.name,r=i.length;for(Pf.lastIndex=0;;){const s=Pf.exec(i),o=Pf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){dv(t,c===void 0?new Tb(a,n,e):new bb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ab(a),dv(t,h)),t=h}}}class mu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Cb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function pv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Rb=37297;let Pb=0;function Lb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const mv=new ut;function Ib(n){wt._getMatrix(mv,wt.workingColorSpace,n);const e=`mat3( ${mv.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case qu:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Lb(n.getShaderSource(e),a)}else return s}function Nb(n,e){const t=Ib(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Db={[w0]:"Linear",[E0]:"Reinhard",[T0]:"Cineon",[xh]:"ACESFilmic",[A0]:"AgX",[C0]:"Neutral",[b0]:"Custom"};function Ub(n,e){const t=Db[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bc=new U;function Fb(){wt.getLuminanceCoefficients(Bc);const n=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ob(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function zb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Xa(n){return n!==""}function vv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _v(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tp(n){return n.replace(Bb,Hb)}function Hb(n,e){const t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tp(t)}const Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xv(n){return n.replace(Gb,Vb)}function Vb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Wb={[lu]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function Xb(n){return Wb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qb={[bl]:"ENVMAP_MODE_REFRACTION"};function Yb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $b={[_h]:"ENVMAP_BLENDING_MULTIPLY",[jS]:"ENVMAP_BLENDING_MIX",[ew]:"ENVMAP_BLENDING_ADD"};function Kb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$b[n.combine]||"ENVMAP_BLENDING_NONE"}function Zb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Xb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Yb(t),h=Kb(t),f=Ob(t),p=zb(s),g=r.createProgram();let y,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xa).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xa).join(`
`),v.length>0&&(v+=`
`)):(y=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),v=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Pr?Ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Nb("linearToOutputTexel",t.outputColorSpace),Fb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),o=Tp(o),o=vv(o,t),o=_v(o,t),a=Tp(a),a=vv(a,t),a=_v(a,t),o=xv(o),a=xv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===_g?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_g?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+y+o,x=d+v+a,M=pv(r,r.VERTEX_SHADER,m),E=pv(r,r.FRAGMENT_SHADER,x);r.attachShader(g,M),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(A){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(g)||"",B=r.getShaderInfoLog(M)||"",D=r.getShaderInfoLog(E)||"",C=R.trim(),O=B.trim(),W=D.trim();let N=!0,V=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,E);else{const z=gv(r,M,"vertex"),Z=gv(r,E,"fragment");bt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+z+`
`+Z)}else C!==""?ct("WebGLProgram: Program Info Log:",C):(O===""||W==="")&&(V=!1);V&&(A.diagnostics={runnable:N,programLog:C,vertexShader:{log:O,prefix:y},fragmentShader:{log:W,prefix:v}})}r.deleteShader(M),r.deleteShader(E),_=new mu(r,g),S=kb(r,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(g,Rb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let Jb=0;class Qb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new jb(e),t.set(e,i)),i}}class jb{constructor(e){this.id=Jb++,this.code=e,this.usedTimes=0}}function eA(n){return n===js||n===Vu||n===Wu}function tA(n,e,t,i,r,s){const o=new O0,a=new Qb,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,L,A,R,B){const D=A.fog,C=R.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||O,W),V=f[_.type];let z=i.precision;_.precision!==null&&(z=i.getMaxPrecision(_.precision),z!==_.precision&&ct("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=Z!==void 0?Z.length:0;let j=0;C.morphAttributes.position!==void 0&&(j=1),C.morphAttributes.normal!==void 0&&(j=2),C.morphAttributes.color!==void 0&&(j=3);let me,te,pe,X;if(V){const J=ar[V];me=J.vertexShader,te=J.fragmentShader}else{me=_.vertexShader,te=_.fragmentShader;const J=a.getVertexShaderStage(_),Se=a.getFragmentShaderStage(_);a.update(_,J,Se),pe=J.id,X=Se.id}const Y=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),de=R.isInstancedMesh===!0,Ie=R.isBatchedMesh===!0,Te=!!_.map,Ue=!!_.matcap,We=!!N,ae=We&&N.isPMREMTexture===!0,Ee=!!_.aoMap,ye=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,Ye=!!_.displacementMap,Fe=!!_.emissiveMap,it=!!_.metalnessMap,nt=!!_.roughnessMap,tt=_.anisotropy>0,G=_.clearcoat>0,mt=_.diffuseRoughness>0,je=_.dispersion>0,gt=_.retroreflectivity>0,Re=_.iridescence>0,_t=_.sheen>0,ke=_.transmission>0,Qe=tt&&!!_.anisotropyMap,P=G&&!!_.clearcoatMap,T=G&&!!_.clearcoatNormalMap,Q=G&&!!_.clearcoatRoughnessMap,ve=mt&&!!_.diffuseRoughnessMap,he=Re&&!!_.iridescenceMap,Ae=Re&&!!_.iridescenceThicknessMap,Ne=_t&&!!_.sheenColorMap,le=_t&&!!_.sheenRoughnessMap,ue=!!_.specularMap,Ce=!!_.specularColorMap,F=!!_.specularIntensityMap,ce=ke&&!!_.transmissionMap,se=ke&&!!_.thicknessMap,Me=!!_.gradientMap,Le=!!_.alphaMap,k=_.alphaTest>0,ie=!!_.alphaHash,ge=!!_.extensions;let K=Pr;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(K=n.toneMapping);const I=ae?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,$={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:me,fragmentShader:te,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:Ie,batchingColor:Ie&&R._colorsTexture!==null,instancing:de,instancingColor:de&&R.instanceColor!==null,instancingMorph:de&&R.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Te,matcap:Ue,envMap:We,envMapMode:We&&N.mapping,envMapPMREM:ae,envMapMaxLod:ae?I.length-1:null,envMapSize:ae?I[0].width:null,aoMap:Ee,lightMap:ye,bumpMap:_e,normalMap:be,displacementMap:Ye,emissiveMap:Fe,normalMapObjectSpace:be&&_.normalMapType===iw,normalMapTangentSpace:be&&_.normalMapType===na,packedNormalMap:be&&_.normalMapType===na&&eA(_.normalMap.format),metalnessMap:it,roughnessMap:nt,anisotropy:tt,anisotropyMap:Qe,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:mt,diffuseRoughnessMap:ve,dispersion:je,retroreflection:gt,iridescence:Re,iridescenceMap:he,iridescenceThicknessMap:Ae,sheen:_t,sheenColorMap:Ne,sheenRoughnessMap:le,specularMap:ue,specularColorMap:Ce,specularIntensityMap:F,transmission:ke,transmissionMap:ce,thicknessMap:se,gradientMap:Me,opaque:_.transparent===!1&&_.blending===il&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:k,alphaHash:ie,combine:_.combine,mapUv:Te&&p(_.map.channel),aoMapUv:Ee&&p(_.aoMap.channel),lightMapUv:ye&&p(_.lightMap.channel),bumpMapUv:_e&&p(_.bumpMap.channel),normalMapUv:be&&p(_.normalMap.channel),displacementMapUv:Ye&&p(_.displacementMap.channel),emissiveMapUv:Fe&&p(_.emissiveMap.channel),metalnessMapUv:it&&p(_.metalnessMap.channel),roughnessMapUv:nt&&p(_.roughnessMap.channel),anisotropyMapUv:Qe&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(_.sheenRoughnessMap.channel),specularMapUv:ue&&p(_.specularMap.channel),specularColorMapUv:Ce&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:ce&&p(_.transmissionMap.channel),thicknessMapUv:se&&p(_.thicknessMap.channel),alphaMapUv:Le&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(be||tt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Te||Le),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(J=>J.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Te&&_.map.isVideoTexture===!0&&wt.getTransfer(_.map.colorSpace)===Ut,decodeVideoTextureEmissive:Fe&&_.emissiveMap.isVideoTexture===!0&&wt.getTransfer(_.emissiveMap.colorSpace)===Ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wn,flipSided:_.side===Xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(v(S,_),d(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const S=f[_.type];let L;if(S){const A=ar[S];L=Ul.clone(A.uniforms)}else L=_.uniforms;return L}function x(_,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new Zb(n,S,_,r),c.push(L),u.set(S,L)),L}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:m,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:w}}function nA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function iA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,y,v,d){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:v,group:d},n[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=g,m.materialVariant=o(f),m.groupOrder=y,m.renderOrder=f.renderOrder,m.z=v,m.group=d),e++,m}function l(f,p,g,y,v,d,m){m.reversedDepth===!0&&(v=-v);const x=a(f,p,g,y,v,d);g.transmission>0?i.push(x):g.transparent===!0?r.push(x):t.push(x)}function c(f,p,g,y,v,d){const m=a(f,p,g,y,v,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function u(f,p){t.length>1&&t.sort(f||iA),i.length>1&&i.sort(p||Mv),r.length>1&&r.sort(p||Mv)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function rA(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Sv,n.set(i,[o])):r>=s.length?(o=new Sv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function oA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let aA=0;function lA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cA(n){const e=new sA,t=oA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new Rt,o=new Rt;function a(c){let u=0,h=0,f=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let p=0,g=0,y=0,v=0,d=0,m=0,x=0,M=0,E=0,w=0,_=0,S=0,L=0,A=0;c.sort(lA);for(let B=0,D=c.length;B<D;B++){const C=c[B],O=C.color,W=C.intensity,N=C.distance;let V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===js?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=O.r*W,h+=O.g*W,f+=O.b*W;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],W);A++}else if(C.isSunLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,q=t.get(C);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=V;const j=Z.getViewportCount();for(let me=0;me<j;me++)i.sunShadowMatrix[y+me]=Z.getMatrix(me),i.sunShadowCascade[y+me]=Z._cascadeData[me];y+=j,g++}i.sun[p]=z,p++}else if(C.isDirectionalLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,q=t.get(C);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,i.directionalShadow[v]=q,i.directionalShadowMap[v]=V,i.directionalShadowMatrix[v]=C.shadow.matrix,E++}i.directional[v]=z,v++}else if(C.isSpotLight){const z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(O).multiplyScalar(W),z.distance=N,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[m]=z;const Z=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,Z.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[m]=Z.matrix,C.castShadow){const q=t.get(C);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,i.spotShadow[m]=q,i.spotShadowMap[m]=V,_++}m++}else if(C.isRectAreaLight){const z=e.get(C);z.color.copy(O).multiplyScalar(W),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=z,x++}else if(C.isPointLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const Z=C.shadow,q=t.get(C);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=C.shadow.matrix,w++}i.point[d]=z,d++}else if(C.isHemisphereLight){const z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(W),z.groundColor.copy(C.groundColor).multiplyScalar(W),i.hemi[M]=z,M++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==d||R.spotLength!==m||R.rectAreaLength!==x||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,R.sunLength=p,R.directionalLength=v,R.pointLength=d,R.spotLength=m,R.rectAreaLength=x,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=A,i.version=aA++)}function l(c,u){let h=0,f=0,p=0,g=0,y=0,v=0;const d=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const M=c[m];if(M.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),f++}else if(M.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function wv(n){const e=new cA(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uA(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new wv(n),e.set(r,[a])):s>=o.length?(a=new wv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const hA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dA=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],pA=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ev=new Rt,Na=new U,Lf=new U;function mA(n,e,t){let i=new Pl;const r=new xe,s=new xe,o=new rn,a=new T2,l=new b2,c={},u=t.maxTextureSize,h={[Qs]:Xn,[Xn]:Qs,[Wn]:Wn},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:hA,fragmentShader:fA}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ht(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let d=this.type;this.render=function(w,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===i1&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lu);const L=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),B=n.state;B.setBlending(qs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const D=d!==this.type;D&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=w.length;C<O;C++){const W=w[C],N=W.shadow;if(N===void 0){ct("WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const V=N.getFrameExtents();r.multiply(V),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,N.mapSize.y=s.y));const z=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||D===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Va){if(W.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new ii(r.x,r.y,{format:js,type:ni,minFilter:fi,magFilter:fi,generateMipmaps:!1}),N.map.texture.name=W.name+".shadowMap",N.map.depthTexture=new ia(r.x,r.y,Ki),N.map.depthTexture.name=W.name+".shadowMapDepth",N.map.depthTexture.format=ys,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pn,N.map.depthTexture.magFilter=Pn}else W.isPointLight?(N.map=new Y0(r.x),N.map.depthTexture=new P1(r.x,fr)):(N.map=new ii(r.x,r.y),N.map.depthTexture=new ia(r.x,r.y,fr)),N.map.depthTexture.name=W.name+".shadowMap",N.map.depthTexture.format=ys,this.type===lu?(N.map.depthTexture.compareFunction=z?p1:d1,N.map.depthTexture.minFilter=fi,N.map.depthTexture.magFilter=fi):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pn,N.map.depthTexture.magFilter=Pn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);const Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();W.isPointLight!==!0&&N.updateMatrices(W,S);const q=N.camera.layers.mask&4294967294?N.camera.layers:S.layers;for(let j=0;j<Z;j++){const me=N.getCamera(j);if(W.isPointLight){const te=N.camera,pe=N.matrix,X=W.distance||te.far;X!==te.far&&(te.far=X,te.updateProjectionMatrix()),Na.setFromMatrixPosition(W.matrixWorld),te.position.copy(Na),Lf.copy(te.position),Lf.add(dA[j]),te.up.copy(pA[j]),te.lookAt(Lf),te.updateMatrixWorld(),pe.makeTranslation(-Na.x,-Na.y,-Na.z),Ev.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Ev,te.coordinateSystem,te.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,j),n.clear();else{j===0&&(n.setRenderTarget(N.map),n.clear());const te=N.getViewport(j);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),B.viewport(o)}i=N.getFrustum(j),M(_,S,me,W,q,this.type)}N.isPointLightShadow!==!0&&this.type===Va&&m(N,S),N.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(L,A,R)};function m(w,_){const S=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ii(r.x,r.y,{format:js,type:ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,p,y,null)}function x(w,_,S,L){let A=null;const R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)A=R;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const B=A.uuid,D=_.uuid;let C=c[B];C===void 0&&(C={},c[B]=C);let O=C[D];O===void 0&&(O=A.clone(),C[D]=O,_.addEventListener("dispose",E)),A=O}if(A.visible=_.visible,A.wireframe=_.wireframe,L===Va?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:h[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const B=n.properties.get(A);B.light=S}return A}function M(w,_,S,L,A,R){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Va)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const C=e.update(w),O=w.material;if(Array.isArray(O)){const W=C.groups;for(let N=0,V=W.length;N<V;N++){const z=W[N],Z=O[z.materialIndex];if(Z&&Z.visible){const q=x(w,Z,L,R);w.onBeforeShadow(n,w,_,S,C,q,z),n.renderBufferDirect(S,null,C,q,w,z),w.onAfterShadow(n,w,_,S,C,q,z)}}}else if(O.visible){const W=x(w,O,L,R);w.onBeforeShadow(n,w,_,S,C,W,null),n.renderBufferDirect(S,null,C,W,w,null),w.onAfterShadow(n,w,_,S,C,W,null)}}const D=w.children;for(let C=0,O=D.length;C<O;C++)M(D[C],_,S,L,A,R)}function E(w){w.target.removeEventListener("dispose",E);for(const S in c){const L=c[S],A=w.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function gA(n,e){function t(){let F=!1;const ce=new rn;let se=null;const Me=new rn(0,0,0,0);return{setMask:function(Le){se!==Le&&!F&&(n.colorMask(Le,Le,Le,Le),se=Le)},setLocked:function(Le){F=Le},setClear:function(Le,k,ie,ge,K){K===!0&&(Le*=ge,k*=ge,ie*=ge),ce.set(Le,k,ie,ge),Me.equals(ce)===!1&&(n.clearColor(Le,k,ie,ge),Me.copy(ce))},reset:function(){F=!1,se=null,Me.set(-1,0,0,0)}}}function i(){let F=!1,ce=!1,se=null,Me=null,Le=null;return{setReversed:function(k){if(ce!==k){const ie=e.get("EXT_clip_control");k?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ce=k;const ge=Le;Le=null,this.setClear(ge)}},getReversed:function(){return ce},setTest:function(k){k?re(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(k){se!==k&&!F&&(n.depthMask(k),se=k)},setFunc:function(k){if(ce&&(k=dw[k]),Me!==k){switch(k){case Dd:n.depthFunc(n.NEVER);break;case Ud:n.depthFunc(n.ALWAYS);break;case Fd:n.depthFunc(n.LESS);break;case Tl:n.depthFunc(n.LEQUAL);break;case Od:n.depthFunc(n.EQUAL);break;case zd:n.depthFunc(n.GEQUAL);break;case kd:n.depthFunc(n.GREATER);break;case Bd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=k}},setLocked:function(k){F=k},setClear:function(k){Le!==k&&(Le=k,ce&&(k=1-k),n.clearDepth(k))},reset:function(){F=!1,se=null,Me=null,Le=null,ce=!1}}}function r(){let F=!1,ce=null,se=null,Me=null,Le=null,k=null,ie=null,ge=null,K=null;return{setTest:function(I){F||(I?re(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(I){ce!==I&&!F&&(n.stencilMask(I),ce=I)},setFunc:function(I,$,J){(se!==I||Me!==$||Le!==J)&&(n.stencilFunc(I,$,J),se=I,Me=$,Le=J)},setOp:function(I,$,J){(k!==I||ie!==$||ge!==J)&&(n.stencilOp(I,$,J),k=I,ie=$,ge=J)},setLocked:function(I){F=I},setClear:function(I){K!==I&&(n.clearStencil(I),K=I)},reset:function(){F=!1,ce=null,se=null,Me=null,Le=null,k=null,ie=null,ge=null,K=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},p=new WeakMap,g=[],y=null,v=!1,d=null,m=null,x=null,M=null,E=null,w=null,_=null,S=new Ge(0,0,0),L=0,A=!1,R=null,B=null,D=null,C=null,O=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,V=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=V>=2);let Z=null,q={};const j=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),te=new rn().fromArray(j),pe=new rn().fromArray(me);function X(F,ce,se,Me){const Le=new Uint8Array(4),k=n.createTexture();n.bindTexture(F,k),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<se;ie++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(ce+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return k}const Y={};Y[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Tl),_e(!1),be(mg),re(n.CULL_FACE),Ee(qs);function re(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function de(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ie(F,ce){return f[F]!==ce?(n.bindFramebuffer(F,ce),f[F]=ce,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Te(F,ce){let se=g,Me=!1;if(F){se=p.get(ce),se===void 0&&(se=[],p.set(ce,se));const Le=F.textures;if(se.length!==Le.length||se[0]!==n.COLOR_ATTACHMENT0){for(let k=0,ie=Le.length;k<ie;k++)se[k]=n.COLOR_ATTACHMENT0+k;se.length=Le.length,Me=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Me=!0);Me&&n.drawBuffers(se)}function Ue(F){return y!==F?(n.useProgram(F),y=F,!0):!1}const We={[To]:n.FUNC_ADD,[FS]:n.FUNC_SUBTRACT,[OS]:n.FUNC_REVERSE_SUBTRACT};We[zS]=n.MIN,We[kS]=n.MAX;const ae={[BS]:n.ZERO,[HS]:n.ONE,[GS]:n.SRC_COLOR,[r1]:n.SRC_ALPHA,[$S]:n.SRC_ALPHA_SATURATE,[qS]:n.DST_COLOR,[WS]:n.DST_ALPHA,[VS]:n.ONE_MINUS_SRC_COLOR,[s1]:n.ONE_MINUS_SRC_ALPHA,[YS]:n.ONE_MINUS_DST_COLOR,[XS]:n.ONE_MINUS_DST_ALPHA,[KS]:n.CONSTANT_COLOR,[ZS]:n.ONE_MINUS_CONSTANT_COLOR,[JS]:n.CONSTANT_ALPHA,[QS]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(F,ce,se,Me,Le,k,ie,ge,K,I){if(F===qs){v===!0&&(de(n.BLEND),v=!1);return}if(v===!1&&(re(n.BLEND),v=!0),F!==US){if(F!==d||I!==A){if((m!==To||E!==To)&&(n.blendEquation(n.FUNC_ADD),m=To,E=To),I)switch(F){case il:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFunc(n.ONE,n.ONE);break;case gg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",F);break}else switch(F){case il:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gg:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vg:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",F);break}x=null,M=null,w=null,_=null,S.set(0,0,0),L=0,d=F,A=I}return}Le=Le||ce,k=k||se,ie=ie||Me,(ce!==m||Le!==E)&&(n.blendEquationSeparate(We[ce],We[Le]),m=ce,E=Le),(se!==x||Me!==M||k!==w||ie!==_)&&(n.blendFuncSeparate(ae[se],ae[Me],ae[k],ae[ie]),x=se,M=Me,w=k,_=ie),(ge.equals(S)===!1||K!==L)&&(n.blendColor(ge.r,ge.g,ge.b,K),S.copy(ge),L=K),d=F,A=!1}function ye(F,ce){F.side===Wn?de(n.CULL_FACE):re(n.CULL_FACE);let se=F.side===Xn;ce&&(se=!se),_e(se),F.blending===il&&F.transparent===!1?Ee(qs):Ee(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Me=F.stencilWrite;a.setTest(Me),Me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function be(F){F!==NS?(re(n.CULL_FACE),F!==B&&(F===mg?n.cullFace(n.BACK):F===DS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),B=F}function Ye(F){F!==D&&(N&&n.lineWidth(F),D=F)}function Fe(F,ce,se){F?(re(n.POLYGON_OFFSET_FILL),(C!==ce||O!==se)&&(C=ce,O=se,o.getReversed()&&(ce=-ce,se=-se),n.polygonOffset(ce,se))):de(n.POLYGON_OFFSET_FILL)}function it(F){F?re(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function nt(F){F===void 0&&(F=n.TEXTURE0+W-1),Z!==F&&(n.activeTexture(F),Z=F)}function tt(F,ce,se){se===void 0&&(Z===null?se=n.TEXTURE0+W-1:se=Z);let Me=q[se];Me===void 0&&(Me={type:void 0,texture:void 0},q[se]=Me),(Me.type!==F||Me.texture!==ce)&&(Z!==se&&(n.activeTexture(se),Z=se),n.bindTexture(F,ce||Y[F]),Me.type=F,Me.texture=ce)}function G(){const F=q[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function mt(){try{n.compressedTexImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function je(){try{n.compressedTexImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function gt(){try{n.texSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Re(){try{n.texSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function Qe(){try{n.texStorage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function P(){try{n.texStorage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function T(){try{n.texImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Q(){try{n.texImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function ve(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function he(F,ce){h[F]!==ce&&(n.pixelStorei(F,ce),h[F]=ce)}function Ae(F){te.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function Ne(F){pe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),pe.copy(F))}function le(F,ce){let se=c.get(ce);se===void 0&&(se=new WeakMap,c.set(ce,se));let Me=se.get(F);Me===void 0&&(Me=n.getUniformBlockIndex(ce,F.name),n.uniformBlockBinding(ce,Me,Me),se.set(F,Me))}function ue(F,ce,se){const Le=c.get(ce).get(F);l[Le]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Le,se),l[Le]=se)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,q={},f={},l={},p=new WeakMap,g=[],y=null,v=!1,d=null,m=null,x=null,M=null,E=null,w=null,_=null,S=new Ge(0,0,0),L=0,A=!1,R=null,B=null,D=null,C=null,O=null,te.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:de,bindFramebuffer:Ie,drawBuffers:Te,useProgram:Ue,setBlending:Ee,setMaterial:ye,setFlipSided:_e,setCullFace:be,setLineWidth:Ye,setPolygonOffset:Fe,setScissorTest:it,activeTexture:nt,bindTexture:tt,unbindTexture:G,compressedTexImage2D:mt,compressedTexImage3D:je,texImage2D:T,texImage3D:Q,pixelStorei:he,getParameter:ve,updateUBOMapping:le,uniformBlockBinding:ue,texStorage2D:Qe,texStorage3D:P,texSubImage2D:gt,texSubImage3D:Re,compressedTexSubImage2D:_t,compressedTexSubImage3D:ke,scissor:Ae,viewport:Ne,reset:Ce}}function vA(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,y=new FinalizationRegistry(P=>g.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return v?new OffscreenCanvas(P,T):Yu("canvas")}function m(P,T,Q){let ve=1;const he=Qe(P);if((he.width>Q||he.height>Q)&&(ve=Q/Math.max(he.width,he.height)),ve<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Ae=Math.floor(ve*he.width),Ne=Math.floor(ve*he.height);f===void 0&&(f=d(Ae,Ne));const le=T?d(Ae,Ne):f;return le.width=Ae,le.height=Ne,le.getContext("2d").drawImage(P,0,0,Ae,Ne),ct("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ae+"x"+Ne+")."),le}else return"data"in P&&ct("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function x(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,Q,ve,he,Ae=!1){if(P!==null){if(n[P]!==void 0)return n[P];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ne;ve&&(Ne=e.get("EXT_texture_norm16"),Ne||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=T;if(T===n.RED&&(Q===n.FLOAT&&(le=n.R32F),Q===n.HALF_FLOAT&&(le=n.R16F),Q===n.UNSIGNED_BYTE&&(le=n.R8),Q===n.UNSIGNED_SHORT&&Ne&&(le=Ne.R16_EXT),Q===n.SHORT&&Ne&&(le=Ne.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.R8UI),Q===n.UNSIGNED_SHORT&&(le=n.R16UI),Q===n.UNSIGNED_INT&&(le=n.R32UI),Q===n.BYTE&&(le=n.R8I),Q===n.SHORT&&(le=n.R16I),Q===n.INT&&(le=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(le=n.RG32F),Q===n.HALF_FLOAT&&(le=n.RG16F),Q===n.UNSIGNED_BYTE&&(le=n.RG8),Q===n.UNSIGNED_SHORT&&Ne&&(le=Ne.RG16_EXT),Q===n.SHORT&&Ne&&(le=Ne.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.RG8UI),Q===n.UNSIGNED_SHORT&&(le=n.RG16UI),Q===n.UNSIGNED_INT&&(le=n.RG32UI),Q===n.BYTE&&(le=n.RG8I),Q===n.SHORT&&(le=n.RG16I),Q===n.INT&&(le=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(le=n.RGB16UI),Q===n.UNSIGNED_INT&&(le=n.RGB32UI),Q===n.BYTE&&(le=n.RGB8I),Q===n.SHORT&&(le=n.RGB16I),Q===n.INT&&(le=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),Q===n.UNSIGNED_INT&&(le=n.RGBA32UI),Q===n.BYTE&&(le=n.RGBA8I),Q===n.SHORT&&(le=n.RGBA16I),Q===n.INT&&(le=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ne&&(le=Ne.RGB16_EXT),Q===n.SHORT&&Ne&&(le=Ne.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),T===n.RGBA){const ue=Ae?qu:wt.getTransfer(he);Q===n.FLOAT&&(le=n.RGBA32F),Q===n.HALF_FLOAT&&(le=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(le=ue===Ut?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ne&&(le=Ne.RGBA16_EXT),Q===n.SHORT&&Ne&&(le=Ne.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(P,T){let Q;return P?T===null||T===fr||T===ta?Q=n.DEPTH24_STENCIL8:T===Ki?Q=n.DEPTH32F_STENCIL8:T===Cl&&(Q=n.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fr||T===ta?Q=n.DEPTH_COMPONENT24:T===Ki?Q=n.DEPTH_COMPONENT32F:T===Cl&&(Q=n.DEPTH_COMPONENT16),Q}function S(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pn&&P.minFilter!==fi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),y.register(P,T,T)}function A(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function R(P){D(P.target)}function B(P){C(P.target)}function D(P){P.removeEventListener("dispose",R),A(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function C(P){P.removeEventListener("dispose",B),A(P),V(P)}function O(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):D(T))}g.clear(),h.clear()}function W(P){const T=i.get(P);if(T.__webglInit===void 0)return;const Q=P.source,ve=p.get(Q);if(ve){const he=ve[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&N(P),Object.keys(ve).length===0&&p.delete(Q)}i.remove(P)}function N(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const Q=P.source,ve=p.get(Q);delete ve[T.__cacheKey],o.memory.textures--}function V(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=P.depthTexture;if(Q&&Q.renderTarget===P&&D(Q),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let Ae=0;Ae<T.__webglFramebuffer[he].length;Ae++)n.deleteFramebuffer(T.__webglFramebuffer[he][Ae]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ve=P.textures;for(let he=0,Ae=ve.length;he<Ae;he++){const Ne=i.get(ve[he]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),o.memory.textures--),i.remove(ve[he])}i.remove(P)}let z=0;function Z(){z=0}function q(){return z}function j(P){z=P}function me(){const P=z;return P>=r.maxTextures&&ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,P}function te(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function pe(P,T){const Q=i.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){const ve=P.image;if(ve===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Q,P,T);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function X(P,T){const Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){ye(Q,P,T);return}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function Y(P,T){const Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){ye(Q,P,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function re(P,T){const Q=i.get(P);if(P.version>0&&Q.__version!==P.version){_e(Q,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}const de={[Al]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[Hd]:n.MIRRORED_REPEAT},Ie={[Pn]:n.NEAREST,[tw]:n.NEAREST_MIPMAP_NEAREST,[hc]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[jh]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},Te={[sw]:n.NEVER,[m1]:n.ALWAYS,[ow]:n.LESS,[d1]:n.LEQUAL,[aw]:n.EQUAL,[p1]:n.GEQUAL,[lw]:n.GREATER,[cw]:n.NOTEQUAL};function Ue(P,T){if(T.type===Ki&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fi||T.magFilter===jh||T.magFilter===hc||T.magFilter===ss||T.minFilter===fi||T.minFilter===jh||T.minFilter===hc||T.minFilter===ss)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,de[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,de[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,de[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ie[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ie[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==hc&&T.minFilter!==ss||T.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function We(P,T){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R),L(T));const ve=T.source;let he=p.get(ve);he===void 0&&(he={},p.set(ve,he));const Ae=te(T);if(Ae!==P.__cacheKey){he[Ae]===void 0&&(he[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),he[Ae].usedTimes++;const Ne=he[P.__cacheKey];Ne!==void 0&&(he[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&N(T)),P.__cacheKey=Ae,P.__webglTexture=he[Ae].texture}return Q}function ae(P,T,Q){return Math.floor(Math.floor(P/Q)/T)}function Ee(P,T,Q,ve){const Ae=P.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,ve,T.data);else{Ae.sort((F,ce)=>F.start-ce.start);let Ne=0;for(let F=1;F<Ae.length;F++){const ce=Ae[Ne],se=Ae[F],Me=ce.start+ce.count,Le=ae(se.start,T.width,4),k=ae(ce.start,T.width,4);se.start<=Me+1&&Le===k&&ae(se.start+se.count-1,T.width,4)===Le?ce.count=Math.max(ce.count,se.start+se.count-ce.start):(++Ne,Ae[Ne]=se)}Ae.length=Ne+1;const le=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let F=0,ce=Ae.length;F<ce;F++){const se=Ae[F],Me=Math.floor(se.start/4),Le=Math.ceil(se.count/4),k=Me%T.width,ie=Math.floor(Me/T.width),ge=Le,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie),t.texSubImage2D(n.TEXTURE_2D,0,k,ie,ge,K,Q,ve,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function ye(P,T,Q){let ve=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ve=n.TEXTURE_3D);const he=We(P,T),Ae=T.source;t.bindTexture(ve,P.__webglTexture,n.TEXTURE0+Q);const Ne=i.get(Ae);if(Ae.version!==Ne.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const K=wt.getPrimaries(wt.workingColorSpace),I=T.colorSpace===ns?null:wt.getPrimaries(T.colorSpace),$=T.colorSpace===ns||K===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ue=m(T.image,!1,r.maxTextureSize);ue=ke(T,ue);const Ce=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let ce=w(T.internalFormat,Ce,F,T.normalized,T.colorSpace,T.isVideoTexture);Ue(ve,T);let se;const Me=T.mipmaps,Le=T.isVideoTexture!==!0,k=Ne.__version===void 0||he===!0,ie=Ae.dataReady,ge=S(T,ue);if(T.isDepthTexture)ce=_(T.format===os,T.type),k&&(Le?t.texStorage2D(n.TEXTURE_2D,1,ce,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,ce,ue.width,ue.height,0,Ce,F,null));else if(T.isDataTexture)if(Me.length>0){Le&&k&&t.texStorage2D(n.TEXTURE_2D,ge,ce,Me[0].width,Me[0].height);for(let K=0,I=Me.length;K<I;K++)se=Me[K],Le?ie&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,se.width,se.height,Ce,F,se.data):t.texImage2D(n.TEXTURE_2D,K,ce,se.width,se.height,0,Ce,F,se.data);T.generateMipmaps=!1}else Le?(k&&t.texStorage2D(n.TEXTURE_2D,ge,ce,ue.width,ue.height),ie&&Ee(T,ue,Ce,F)):t.texImage2D(n.TEXTURE_2D,0,ce,ue.width,ue.height,0,Ce,F,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,ce,Me[0].width,Me[0].height,ue.depth);for(let K=0,I=Me.length;K<I;K++)if(se=Me[K],T.format!==cr)if(Ce!==null)if(Le){if(ie)if(T.layerUpdates.size>0){const $=iv(se.width,se.height,T.format,T.type);for(const J of T.layerUpdates){const Se=se.data.subarray(J*$/se.data.BYTES_PER_ELEMENT,(J+1)*$/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,J,se.width,se.height,1,Ce,Se)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,ue.depth,Ce,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,ce,se.width,se.height,ue.depth,0,se.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,ue.depth,Ce,F,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,ce,se.width,se.height,ue.depth,0,Ce,F,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Le&&k&&t.texStorage2D(n.TEXTURE_2D,ge,ce,Me[0].width,Me[0].height);for(let K=0,I=Me.length;K<I;K++)se=Me[K],T.format!==cr?Ce!==null?Le?ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,se.width,se.height,Ce,se.data):t.compressedTexImage2D(n.TEXTURE_2D,K,ce,se.width,se.height,0,se.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?ie&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,se.width,se.height,Ce,F,se.data):t.texImage2D(n.TEXTURE_2D,K,ce,se.width,se.height,0,Ce,F,se.data)}else if(T.isDataArrayTexture)if(Le){if(k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,ce,ue.width,ue.height,ue.depth),ie)if(T.layerUpdates.size>0){const K=iv(ue.width,ue.height,T.format,T.type);for(const I of T.layerUpdates){const $=ue.data.subarray(I*K/ue.data.BYTES_PER_ELEMENT,(I+1)*K/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,I,ue.width,ue.height,1,Ce,F,$)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ce,F,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,ue.width,ue.height,ue.depth,0,Ce,F,ue.data);else if(T.isData3DTexture)Le?(k&&t.texStorage3D(n.TEXTURE_3D,ge,ce,ue.width,ue.height,ue.depth),ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ce,F,ue.data)):t.texImage3D(n.TEXTURE_3D,0,ce,ue.width,ue.height,ue.depth,0,Ce,F,ue.data);else if(T.isFramebufferTexture){if(k)if(Le)t.texStorage2D(n.TEXTURE_2D,ge,ce,ue.width,ue.height);else{let K=ue.width,I=ue.height;for(let $=0;$<ge;$++)t.texImage2D(n.TEXTURE_2D,$,ce,K,I,0,Ce,F,null),K>>=1,I>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),ue.parentNode!==K){K.appendChild(ue),h.add(T),K.onpaint=I=>{const $=I.changedElements;for(const J of h)$.includes(J.image)&&(J.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{const $=n.RGBA,J=n.RGBA,Se=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$,J,Se,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Le&&k){const K=Qe(Me[0]);t.texStorage2D(n.TEXTURE_2D,ge,ce,K.width,K.height)}for(let K=0,I=Me.length;K<I;K++)se=Me[K],Le?ie&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ce,F,se):t.texImage2D(n.TEXTURE_2D,K,ce,Ce,F,se);T.generateMipmaps=!1}else if(Le){if(k){const K=Qe(ue);t.texStorage2D(n.TEXTURE_2D,ge,ce,K.width,K.height)}ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,F,ue)}else t.texImage2D(n.TEXTURE_2D,0,ce,Ce,F,ue);x(T)&&T.mipmapsAutoUpdate===!0&&M(ve),Ne.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,Q){if(T.image.length!==6)return;const ve=We(P,T),he=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Q);const Ae=i.get(he);if(he.version!==Ae.__version||ve===!0){t.activeTexture(n.TEXTURE0+Q);const Ne=wt.getPrimaries(wt.workingColorSpace),le=T.colorSpace===ns?null:wt.getPrimaries(T.colorSpace),ue=T.colorSpace===ns||Ne===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Ce=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ce=[];for(let J=0;J<6;J++)!Ce&&!F?ce[J]=m(T.image[J],!0,r.maxCubemapSize):ce[J]=F?T.image[J].image:T.image[J],ce[J]=ke(T,ce[J]);const se=ce[0],Me=s.convert(T.format,T.colorSpace),Le=s.convert(T.type);let k=w(T.internalFormat,Me,Le,T.normalized,T.colorSpace);const ie=T.isVideoTexture!==!0,ge=Ae.__version===void 0||ve===!0,K=he.dataReady;let I=S(T,se);Ue(n.TEXTURE_CUBE_MAP,T);let $;if(T.isDepthTexture){if(k=_(T.format===os,T.type),ge)if(ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,k,se.width,se.height);else for(let J=0;J<6;J++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,k,se.width,se.height,0,Me,Le,null)}else if(Ce){ie&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,I,k,se.width,se.height);for(let J=0;J<6;J++){$=ce[J].mipmaps;for(let Se=0;Se<$.length;Se++){const rt=$[Se];T.format!==cr?Me!==null?ie?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,rt.width,rt.height,Me,rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,k,rt.width,rt.height,0,rt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,rt.width,rt.height,Me,Le,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,k,rt.width,rt.height,0,Me,Le,rt.data)}}}else{if($=T.mipmaps,ie&&ge){$.length>0&&I++;const J=Qe(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,I,k,J.width,J.height)}for(let J=0;J<6;J++)if(F){ie?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ce[J].width,ce[J].height,Me,Le,ce[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,k,ce[J].width,ce[J].height,0,Me,Le,ce[J].data);for(let Se=0;Se<$.length;Se++){const st=$[Se].image[J].image;ie?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,st.width,st.height,Me,Le,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,k,st.width,st.height,0,Me,Le,st.data)}}else{ie?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me,Le,ce[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,k,Me,Le,ce[J]);for(let Se=0;Se<$.length;Se++){const rt=$[Se];ie?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Me,Le,rt.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,k,Me,Le,rt.image[J])}}}x(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ae.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,Q,ve,he,Ae){const Ne=s.convert(Q.format,Q.colorSpace),le=s.convert(Q.type),ue=w(Q.internalFormat,Ne,le,Q.normalized,Q.colorSpace),Ce=i.get(T),F=i.get(Q);if(F.__renderTarget=T,!Ce.__hasExternalTextures){const ce=Math.max(1,T.width>>Ae),se=Math.max(1,T.height>>Ae);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Ae,ue,ce,se,T.depth,0,Ne,le,null):t.texImage2D(he,Ae,ue,ce,se,0,Ne,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,he,F.__webglTexture,0,gt(T)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,he,F.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(P,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const ve=T.depthTexture,he=ve&&ve.isDepthTexture?ve.type:null,Ae=_(T.stencilBuffer,he),Ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(T),Ae,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(T),Ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,P)}else{const ve=T.textures;for(let he=0;he<ve.length;he++){const Ae=ve[he],Ne=s.convert(Ae.format,Ae.colorSpace),le=s.convert(Ae.type),ue=w(Ae.internalFormat,Ne,le,Ae.normalized,Ae.colorSpace);Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(T),ue,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(T),ue,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ue,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(P,T,Q){const ve=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);he.__renderTarget=T;const Ae=ve?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||Ae.width!==T.width||Ae.height!==T.height)&&(Ae.width=T.width,Ae.height=T.height,T.depthTexture.needsUpdate=!0),ve?re(T.depthTexture,0):pe(T.depthTexture,0);const Ne=he.__webglTexture,le=gt(T),ue=ve?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Ce=T.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ys)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ue,Ne,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ue,Ne,0);else if(T.depthTexture.format===os)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ue,Ne,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ue,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(P){const T=i.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ve=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ve){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ve.removeEventListener("dispose",he)};ve.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=ve}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let ve=0;ve<6;ve++)Fe(T.__webglFramebuffer[ve],P,ve);else P.texture.mipmaps.length>0?Fe(T.__webglFramebuffer[0],P,0):Fe(T.__webglFramebuffer,P,0);else if(Q){T.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ve]),T.__webglDepthbuffer[ve]===void 0)T.__webglDepthbuffer[ve]=n.createRenderbuffer(),Ye(T.__webglDepthbuffer[ve],P,!1);else{const he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ye(T.__webglDepthbuffer,P,!1);else{const he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(P,T,Q){const ve=i.get(P);T!==void 0&&be(ve.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&it(P)}function tt(P){const T=P.texture,Q=i.get(P),ve=i.get(T);P.addEventListener("dispose",B),L(P);const he=P.textures,Ae=P.isWebGLCubeRenderTarget===!0,Ne=he.length>1;if(Ne||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=T.version,o.memory.textures++),Ae){Q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps.length>0){Q.__webglFramebuffer[le]=[];for(let ue=0;ue<T.mipmaps.length;ue++)Q.__webglFramebuffer[le][ue]=n.createFramebuffer()}else Q.__webglFramebuffer[le]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)Q.__webglFramebuffer[le]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let le=0,ue=he.length;le<ue;le++){const Ce=i.get(he[le]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Re(P)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let le=0;le<he.length;le++){const ue=he[le];Q.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);const Ce=s.convert(ue.format,ue.colorSpace),F=s.convert(ue.type),ce=w(ue.internalFormat,Ce,F,ue.normalized,ue.colorSpace,P.isXRRenderTarget===!0),se=gt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ce,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,Q.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(Q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)be(Q.__webglFramebuffer[le][ue],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ue);else be(Q.__webglFramebuffer[le],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);x(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let le=0,ue=he.length;le<ue;le++){const Ce=he[le],F=i.get(Ce);let ce=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,F.__webglTexture),Ue(ce,Ce),be(Q.__webglFramebuffer,P,Ce,n.COLOR_ATTACHMENT0+le,ce,0),x(Ce)&&M(ce)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ve.__webglTexture),Ue(le,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)be(Q.__webglFramebuffer[ue],P,T,n.COLOR_ATTACHMENT0,le,ue);else be(Q.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,le,0);x(T)?M(le):T.mipmaps.length>0&&n.texParameteri(le,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&it(P)}function G(P){const T=P.textures;for(let Q=0,ve=T.length;Q<ve;Q++){const he=T[Q];if(x(he)&&he.mipmapsAutoUpdate===!0){const Ae=E(P),Ne=i.get(he).__webglTexture;t.bindTexture(Ae,Ne),M(Ae),t.unbindTexture()}}}const mt=[];function je(P){if(P.samples>0){if(Re(P)===!1){const T=P.textures,Q=P.width,ve=P.height;let he=n.COLOR_BUFFER_BIT;const Ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(P),le=T.length>1;if(le)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const F=i.get(T[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Q,ve,0,0,Q,ve,he,n.NEAREST),l===!0&&(mt.length=0,mt.push(n.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&mt.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const F=i.get(T[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function gt(P){return Math.min(r.maxSamples,P.samples)}function Re(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ke(P,T){const Q=P.colorSpace,ve=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Xu&&Q!==ns&&(wt.getTransfer(Q)===Ut?(ve!==cr||he!==xi)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",Q)),T}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=Z,this.getTextureUnits=q,this.setTextureUnits=j,this.setTexture2D=pe,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=re,this.rebindTextures=nt,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re,this.dispose=O}function _A(n,e){function t(i,r=ns){let s;const o=wt.getTransfer(r);if(i===xi)return n.UNSIGNED_BYTE;if(i===P0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===L0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===c1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===u1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===a1)return n.BYTE;if(i===l1)return n.SHORT;if(i===Cl)return n.UNSIGNED_SHORT;if(i===R0)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===h1)return n.ALPHA;if(i===f1)return n.RGB;if(i===cr)return n.RGBA;if(i===ys)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===I0)return n.RED;if(i===N0)return n.RED_INTEGER;if(i===js)return n.RG;if(i===D0)return n.RG_INTEGER;if(i===U0)return n.RGBA_INTEGER;if(i===cu||i===uu||i===hu||i===fu)if(o===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===cu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===cu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gd||i===Vd||i===Wd||i===Xd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Vu||i===Jd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===qd||i===Yd)return o===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$d)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kd)return s.COMPRESSED_R11_EAC;if(i===Zd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vu)return s.COMPRESSED_RG11_EAC;if(i===Jd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qd||i===jd||i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===op||i===ap||i===lp||i===cp||i===up||i===hp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Qd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ep)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tp)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===np)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ip)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rp)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sp)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===op)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ap)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lp)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cp)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===up)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hp)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fp||i===dp||i===pp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===fp)return o===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mp||i===gp||i===Wu||i===vp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===mp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const xA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yA=`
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

}`;class MA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new L1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:xA,fragmentShader:yA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SA extends io{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null;const y=typeof XRWebGLBinding<"u",v=new MA,d={},m=t.getContextAttributes();let x=null,M=null;const E=[],w=[],_=new xe;let S=null,L=null;const A=new ci;A.viewport=new rn;const R=new ci;R.viewport=new rn;const B=[A,R],D=new L2;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let pe=E[te];return pe===void 0&&(pe=new cf,E[te]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(te){let pe=E[te];return pe===void 0&&(pe=new cf,E[te]=pe),pe.getGripSpace()},this.getHand=function(te){let pe=E[te];return pe===void 0&&(pe=new cf,E[te]=pe),pe.getHandSpace()};function W(te){const pe=w.indexOf(te.inputSource);if(pe===-1)return;const X=E[pe];X!==void 0&&(X.update(te.inputSource,te.frame,c||o),X.dispatchEvent({type:te.type,data:te.inputSource}))}function N(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",V);for(let te=0;te<E.length;te++){const pe=w[te];pe!==null&&(w[te]=null,E[te].disconnect(pe))}C=null,O=null,v.reset();for(const te in d)delete d[te];if(e.setRenderTarget(x),p=null,f=null,h=null,r=null,M=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){const te=L.camera;te.fov=L.fov,te.zoom=L.zoom,te.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",N),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,Y=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=m.stencil?os:ys,Y=m.stencil?ta:fr);const de={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(de),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ii(f.textureWidth,f.textureHeight,{format:cr,type:xi,depthTexture:new ia(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const X={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ii(p.framebufferWidth,p.framebufferHeight,{format:cr,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(te){for(let pe=0;pe<te.removed.length;pe++){const X=te.removed[pe],Y=w.indexOf(X);Y>=0&&(w[Y]=null,E[Y].disconnect(X))}for(let pe=0;pe<te.added.length;pe++){const X=te.added[pe];let Y=w.indexOf(X);if(Y===-1){for(let de=0;de<E.length;de++)if(de>=w.length){w.push(X),Y=de;break}else if(w[de]===null){w[de]=X,Y=de;break}if(Y===-1)break}const re=E[Y];re&&re.connect(X)}}function z(te,pe){pe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(pe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let pe=te.near,X=te.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(X=v.depthFar)),D.near=R.near=A.near=pe,D.far=R.far=A.far=X,(C!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,O=D.far),D.layers.mask=te.layers.mask|6,A.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const Y=te.parent,re=D.cameras;z(D,Y);for(let de=0;de<re.length;de++)z(re[de],Y);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&te.isPerspectiveCamera&&(L={camera:te,fov:te.fov,zoom:te.zoom}),Z(te,D,Y)};function Z(te,pe,X){X===null?te.matrix.copy(pe.matrixWorld):(te.matrix.copy(X.matrixWorld),te.matrix.invert(),te.matrix.multiply(pe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(pe.projectionMatrix),te.projectionMatrixInverse.copy(pe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ku*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(te){return d[te]};let q=null;function j(te,pe){if(u=pe.getViewerPose(c||o),g=pe,u!==null){const X=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Y=!1;X.length!==D.cameras.length&&(D.cameras.length=0,Y=!0);for(let Te=0;Te<X.length;Te++){const Ue=X[Te];let We=null;if(p!==null)We=p.getViewport(Ue);else{const Ee=h.getViewSubImage(f,Ue);We=Ee.viewport,Te===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let ae=B[Te];ae===void 0&&(ae=new ci,ae.layers.enable(Te),ae.viewport=new rn,B[Te]=ae),ae.matrix.fromArray(Ue.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ue.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(We.x,We.y,We.width,We.height),Te===0&&(D.matrix.copy(ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Y===!0&&D.cameras.push(ae)}const re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const Te=h.getDepthInformation(X[0]);Te&&Te.isValid&&Te.texture&&v.init(Te,r.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Te=0;Te<X.length;Te++){const Ue=X[Te].camera;if(Ue){let We=d[Ue];We||(We=new L1,d[Ue]=We);const ae=h.getCameraImage(Ue);We.sourceTexture=ae}}}}for(let X=0;X<E.length;X++){const Y=w[X],re=E[X];Y!==null&&re!==void 0&&re.update(Y,pe,c||o)}q&&q(te,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}const me=new W1;me.setAnimationLoop(j),this.setAnimationLoop=function(te){q=te},this.dispose=function(){}}}const wA=new Rt,ey=new ut;ey.set(-1,0,0,0,1,0,0,0,1);function EA(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,B1(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,x,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,M)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),y(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,x):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Xn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Xn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),x=m.envMap,M=m.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(wA.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ey),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=x*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function y(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function TA(n,e,t,i){let r={},s={};function o(m,x){const M=x.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,x){let M=r[m.id];M===void 0&&(g(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",v));const E=x.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(c(m),s[m.id]=w)}function l(m){const x=n.createBuffer(),M=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(m){const x=r[m.id],M=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,_=M.length;w<_;w++){const S=M[w];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)u(S[L],w,L,E);else u(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,x,M,E){if(f(m,x,M,E)===!0){const w=m.__offset,_=m.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){const A=_[L],R=y(A,!0);h(A,m.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,m.__data)}}function h(m,x,M){typeof m=="number"||typeof m=="boolean"?x[M]=m:m.isMatrix3?(x[M]=m.elements[0],x[M+1]=m.elements[1],x[M+2]=m.elements[2],x[M+3]=0,x[M+4]=m.elements[3],x[M+5]=m.elements[4],x[M+6]=m.elements[5],x[M+7]=0,x[M+8]=m.elements[6],x[M+9]=m.elements[7],x[M+10]=m.elements[8],x[M+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-M),M):m.toArray(x,M)}function f(m,x,M,E){const w=m.value,_=x+"_"+M;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const S=E[_];let L=!1;for(let A=0;A<w.length;A++)p(w[A],S,A)===!0&&(L=!0);return L}return p(w,E,_)}function p(m,x,M){if(x[M]===void 0)return typeof m=="number"||typeof m=="boolean"?x[M]=m:ArrayBuffer.isView(m)?x[M]=m.slice():x[M]=m.clone(),!0;{const E=x[M];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return x[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const x=m.uniforms;let M=0;const E=16;for(let _=0,S=x.length;_<S;_++){const L=Array.isArray(x[_])?x[_]:[x[_]];for(let A=0,R=L.length;A<R;A++){const B=L[A],D=Array.isArray(B.value)?B.value:[B.value],C=Array.isArray(x[_])||Array.isArray(B.value);let O=M;for(let N=0,V=D.length;N<V;N++){const z=D[N],Z=y(z,C),q=M%E,j=q%Z.boundary,me=q+j;M+=j,me!==0&&E-me<Z.storage&&(M+=E-me),N===0&&(O=M),M+=Z.storage}const W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((M-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}const w=M%E;return w>0&&(M+=E-w),m.__size=M,m.__cache={},this}function y(m,x){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(m){const x=m.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const bA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let rr=null;function AA(){return rr===null&&(rr=new b1(bA,16,16,js,ni),rr.name="DFG_LUT",rr.minFilter=fi,rr.magFilter=fi,rr.wrapS=br,rr.wrapT=br,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}class CA{constructor(e={}){const{canvas:t=hw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=xi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const y=p,v=new Set([U0,D0,N0]),d=new Set([xi,fr,Cl,ta,P0,L0]),m=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let R=!1,B=null,D=null,C=null,O=null;this._outputColorSpace=ai;let W=0,N=0,V=null,z=-1,Z=null;const q=new rn,j=new rn;let me=null;const te=new Ge(0);let pe=0,X=t.width,Y=t.height,re=1,de=null,Ie=null;const Te=new rn(0,0,X,Y),Ue=new rn(0,0,X,Y);let We=!1;const ae=new Pl,Ee=new H0;let ye=!1,_e=!1;const be=new Rt,Ye=new U,Fe=new rn,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function tt(){return V===null?re:1}let G=i;function mt(b,H){return t.getContext(b,H)}let je,gt,Re,_t,ke,Qe,P,T,Q,ve,he,Ae,Ne,le,ue,Ce,F,ce,se,Me,Le,k,ie;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${S0}`),t.addEventListener("webglcontextlost",I,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",J,!1),G===null){const H="webgl2";if(G=mt(H,b),G===null)throw mt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(b){throw t.removeEventListener("webglcontextlost",I,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",J,!1),bt("WebGLRenderer: "+b.message),b}function ge(){je=new L3(G),je.init(),Le=new _A(G,je),gt=new y3(G,je,e,Le),Re=new gA(G,je),gt.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),D=G.createFramebuffer(),C=G.createFramebuffer(),O=G.createFramebuffer(),_t=new D3(G),ke=new nA,Qe=new vA(G,je,Re,ke,gt,Le,_t),P=new P3(A),T=new F2(G),k=new _3(G,T),Q=new I3(G,T,_t,k),ve=new F3(G,Q,T,k,_t),ce=new U3(G,gt,Qe),ue=new M3(ke),he=new tA(A,P,je,gt,k,ue),Ae=new EA(A,ke),Ne=new rA,le=new uA(je),F=new v3(A,P,Re,ve,g,l),Ce=new mA(A,ve,gt),ie=new TA(G,_t,gt,Re),se=new x3(G,je,_t),Me=new N3(G,je,_t),_t.programs=he.programs,A.capabilities=gt,A.extensions=je,A.properties=ke,A.renderLists=Ne,A.shadowMap=Ce,A.state=Re,A.info=_t}y!==xi&&(L=new z3(y,t.width,t.height,a,r,s));const K=new SA(A,G);this.xr=K,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=je.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=je.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(b){b!==void 0&&(re=b,this.setSize(X,Y,!1))},this.getSize=function(b){return b.set(X,Y)},this.setSize=function(b,H,oe=!0){if(K.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,Y=H,t.width=Math.floor(b*re),t.height=Math.floor(H*re),oe===!0&&(t.style.width=b+"px",t.style.height=H+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(X*re,Y*re).floor()},this.setDrawingBufferSize=function(b,H,oe){X=b,Y=H,re=oe,t.width=Math.floor(b*oe),t.height=Math.floor(H*oe),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(y===xi){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(q)},this.getViewport=function(b){return b.copy(Te)},this.setViewport=function(b,H,oe,ee){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,H,oe,ee),Re.viewport(q.copy(Te).multiplyScalar(tt()).round())},this.getScissor=function(b){return b.copy(Ue)},this.setScissor=function(b,H,oe,ee){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,H,oe,ee),Re.scissor(j.copy(Ue).multiplyScalar(tt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){Re.setScissorTest(We=b)},this.setOpaqueSort=function(b){de=b},this.setTransparentSort=function(b){Ie=b},this.getClearColor=function(b){return b.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,oe=!0){let ee=0;if(b){let ne=!1;if(V!==null){const we=V.texture.format;ne=v.has(we)}if(ne){const we=V.texture.type,Xe=d.has(we),Oe=F.getClearColor(),ze=F.getClearAlpha(),Ze=Oe.r,et=Oe.g,dt=Oe.b;Xe?(m[0]=Ze,m[1]=et,m[2]=dt,m[3]=ze,G.clearBufferuiv(G.COLOR,0,m)):(x[0]=Ze,x[1]=et,x[2]=dt,x[3]=ze,G.clearBufferiv(G.COLOR,0,x))}else ee|=G.COLOR_BUFFER_BIT}H&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),B=b},this.dispose=function(){t.removeEventListener("webglcontextlost",I,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",J,!1),F.dispose(),Ne.dispose(),le.dispose(),Qe.dispose(),ke.dispose(),P.dispose(),ve.dispose(),Q.dispose(),k.dispose(),ie.dispose(),he.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ft),K.removeEventListener("sessionend",en),Bt.stop()};function I(b){b.preventDefault(),$u("WebGLRenderer: Context Lost."),R=!0}function $(){$u("WebGLRenderer: Context Restored."),R=!1;const b=_t.autoReset,H=Ce.enabled,oe=Ce.autoUpdate,ee=Ce.needsUpdate,ne=Ce.type;ge(),_t.autoReset=b,Ce.enabled=H,Ce.autoUpdate=oe,Ce.needsUpdate=ee,Ce.type=ne}function J(b){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Se(b){const H=b.target;H.removeEventListener("dispose",Se),rt(H)}function rt(b){st(b),ke.remove(b)}function st(b){const H=ke.get(b).programs;H!==void 0&&(H.forEach(function(oe){he.releaseProgram(oe)}),b.isShaderMaterial&&he.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,oe,ee,ne,we){H===null&&(H=it);const Xe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Oe=Dt(b,H,oe,ee,ne);Re.setMaterial(ee,Xe);let ze=oe.index,Ze=1;if(ee.wireframe===!0){if(ze=Q.getWireframeAttribute(oe),ze===void 0)return;Ze=2}const et=oe.drawRange,dt=oe.attributes.position;let $e=et.start*Ze,St=(et.start+et.count)*Ze;we!==null&&($e=Math.max($e,we.start*Ze),St=Math.min(St,(we.start+we.count)*Ze)),ze!==null?($e=Math.max($e,0),St=Math.min(St,ze.count)):dt!=null&&($e=Math.max($e,0),St=Math.min(St,dt.count));const pn=St-$e;if(pn<0||pn===1/0)return;k.setup(ne,ee,Oe,oe,ze);let Vt,Ht=se;if(ze!==null&&(Vt=T.get(ze),Ht=Me,Ht.setIndex(Vt)),ne.isMesh)ee.wireframe===!0?(Re.setLineWidth(ee.wireframeLinewidth*tt()),Ht.setMode(G.LINES)):Ht.setMode(G.TRIANGLES);else if(ne.isLine){let Dn=ee.linewidth;Dn===void 0&&(Dn=1),Re.setLineWidth(Dn*tt()),ne.isLineSegments?Ht.setMode(G.LINES):ne.isLineLoop?Ht.setMode(G.LINE_LOOP):Ht.setMode(G.LINE_STRIP)}else ne.isPoints?Ht.setMode(G.POINTS):ne.isSprite&&Ht.setMode(G.TRIANGLES);if(ne.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Dn=ne._multiDrawStarts,Ke=ne._multiDrawCounts,$n=ne._multiDrawCount,Lt=ze?T.get(ze).bytesPerElement:1,Cs=ke.get(ee).currentProgram.getUniforms();for(let Un=0;Un<$n;Un++)Cs.setValue(G,"_gl_DrawID",Un),Ht.render(Dn[Un]/Lt,Ke[Un])}else if(ne.isInstancedMesh)Ht.renderInstances($e,pn,ne.count);else if(oe.isInstancedBufferGeometry){const Dn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ke=Math.min(oe.instanceCount,Dn);Ht.renderInstances($e,pn,Ke)}else Ht.render($e,pn)};function ot(b,H,oe,ee){B!==null&&b.isNodeMaterial&&B.setObject(ee,b),ye===!0&&ue.setState(b,oe,!1),b.transparent===!0&&b.side===Wn&&b.forceSinglePass===!1?(b.side=Xn,b.needsUpdate=!0,As(b,H,ee),b.side=Qs,b.needsUpdate=!0,As(b,H,ee),b.side=Wn):As(b,H,ee)}this.compile=function(b,H,oe=null){oe===null&&(oe=b),B!==null&&B.renderStart(b,H,oe),w=le.get(oe),w.init(H),S.push(w),oe.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),b!==oe&&b.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),_e=this.localClippingEnabled,ye=ue.init(this.clippingPlanes,_e),ye===!0&&ue.setGlobalState(this.clippingPlanes,H),B!==null&&Ce.render(w.state.shadowsArray,oe,H);const ee=new Set;return b.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const we=ne.material;if(we)if(Array.isArray(we))for(let Xe=0;Xe<we.length;Xe++){const Oe=we[Xe];ot(Oe,oe,H,ne),ee.add(Oe)}else ot(we,oe,H,ne),ee.add(we)}),w=S.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(b,H,oe=null){const ee=this.compile(b,H,oe);return new Promise(ne=>{function we(){if(ee.forEach(function(Xe){const ze=ke.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&ee.delete(Xe)}),ee.size===0){ne(b);return}setTimeout(we,10)}je.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let yt=null;function Mt(b){yt&&yt(b)}function Ft(){Bt.stop()}function en(){Bt.start()}const Bt=new W1;Bt.setAnimationLoop(Mt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(b){yt=b,K.setAnimationLoop(b),b===null?Bt.stop():Bt.start()},K.addEventListener("sessionstart",Ft),K.addEventListener("sessionend",en),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;B!==null&&B.renderStart(b,H);const oe=K.enabled===!0&&K.isPresenting===!0,ee=L!==null&&(V===null||oe)&&L.begin(A,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,H,V),w=le.get(b,S.length),w.init(H),w.state.textureUnits=Qe.getTextureUnits(),S.push(w),be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ee.setFromArrayCamera(H):ae.setFromProjectionMatrix(be,Zi,H.reversedDepth),_e=this.localClippingEnabled,ye=ue.init(this.clippingPlanes,_e),E=Ne.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Xe=A.xr.getDepthSensingMesh();Xe!==null&&vn(Xe,H,-1/0,A.sortObjects)}vn(b,H,0,A.sortObjects),E.finish(),B!==null&&B.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(de,Ie),nt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,nt&&F.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ue.beginShadows();const ne=w.state.shadowsArray;if(Ce.render(ne,b,H),ye===!0&&ue.endShadows(),(ee&&L.hasRenderPass())===!1){const Xe=E.opaque,Oe=E.transmissive;if(w.setupLights(),H.isArrayCamera){const ze=H.cameras;if(Oe.length>0)for(let Ze=0,et=ze.length;Ze<et;Ze++){const dt=ze[Ze];cn(Xe,Oe,b,dt)}nt&&F.render(b);for(let Ze=0,et=ze.length;Ze<et;Ze++){const dt=ze[Ze];ln(E,b,dt,dt.viewport)}}else Oe.length>0&&cn(Xe,Oe,b,H),nt&&F.render(b),ln(E,b,H)}V!==null&&N===0&&(Qe.updateMultisampleRenderTarget(V),Qe.updateRenderTargetMipmap(V)),ee&&L.end(A),b.isScene===!0&&b.onAfterRender(A,b,H),k.resetDefaultState(),z=-1,Z=null,S.pop(),S.length>0?(w=S[S.length-1],Qe.setTextureUnits(w.state.textureUnits),ye===!0&&ue.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,B!==null&&B.renderEnd()};function vn(b,H,oe,ee){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)oe=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Xe=H.isArrayCamera?Ee:ae;if(!b.frustumCulled||b.intersectsFrustum(Xe)){ee&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(be);const Oe=ve.update(b),ze=b.material;ze.visible&&E.push(b,Oe,ze,oe,Fe.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){const Xe=H.isArrayCamera?Ee:ae;if(!b.frustumCulled||b.intersectsFrustum(Xe)){const Oe=ve.update(b),ze=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Fe.copy(Oe.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(be)),Array.isArray(ze)){const Ze=Oe.groups;for(let et=0,dt=Ze.length;et<dt;et++){const $e=Ze[et],St=ze[$e.materialIndex];St&&St.visible&&E.push(b,Oe,St,oe,Fe.z,$e,H)}}else ze.visible&&E.push(b,Oe,ze,oe,Fe.z,null,H)}}}const we=b.children;for(let Xe=0,Oe=we.length;Xe<Oe;Xe++)vn(we[Xe],H,oe,ee)}function ln(b,H,oe,ee){const{opaque:ne,transmissive:we,transparent:Xe}=b;w.setupLightsView(oe),ye===!0&&ue.setGlobalState(A.clippingPlanes,oe),ee&&Re.viewport(q.copy(ee)),ne.length>0&&oi(ne,H,oe),we.length>0&&oi(we,H,oe),Xe.length>0&&oi(Xe,H,oe),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function cn(b,H,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){const $e=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new ii(1,1,{generateMipmaps:!0,type:$e?ni:xi,minFilter:ss,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}const we=w.state.transmissionRenderTarget[ee.id],Xe=ee.viewport||q;we.setSize(Xe.z*A.transmissionResolutionScale,Xe.w*A.transmissionResolutionScale);const Oe=A.getRenderTarget(),ze=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(te),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),nt&&F.render(oe);const et=A.toneMapping;A.toneMapping=Pr;const dt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),ye===!0&&ue.setGlobalState(A.clippingPlanes,ee),oi(b,oe,ee),Qe.updateMultisampleRenderTarget(we),Qe.updateRenderTargetMipmap(we),je.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let St=0,pn=H.length;St<pn;St++){const Vt=H[St],{object:Ht,geometry:Dn,material:Ke,group:$n}=Vt;if(Ke.side===Wn&&Ht.layers.test(ee.layers)){const Lt=Ke.side;Ke.side=Xn,Ke.needsUpdate=!0,ql(Ht,oe,ee,Dn,Ke,$n),Ke.side=Lt,Ke.needsUpdate=!0,$e=!0}}$e===!0&&(Qe.updateMultisampleRenderTarget(we),Qe.updateRenderTargetMipmap(we))}A.setRenderTarget(Oe,ze,Ze),A.setClearColor(te,pe),dt!==void 0&&(ee.viewport=dt),A.toneMapping=et}function oi(b,H,oe){const ee=H.isScene===!0?H.overrideMaterial:null;for(let ne=0,we=b.length;ne<we;ne++){const Xe=b[ne],{object:Oe,geometry:ze,group:Ze}=Xe;let et=Xe.material;et.allowOverride===!0&&ee!==null&&(et=ee),Oe.layers.test(oe.layers)&&ql(Oe,H,oe,ze,et,Ze)}}function ql(b,H,oe,ee,ne,we){B!==null&&ne.isNodeMaterial&&B.setObject(b,ne),b.onBeforeRender(A,H,oe,ee,ne,we),b.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ne.onBeforeRender(A,H,oe,ee,b,we),ne.transparent===!0&&ne.side===Wn&&ne.forceSinglePass===!1?(ne.side=Xn,ne.needsUpdate=!0,A.renderBufferDirect(oe,H,ee,ne,b,we),ne.side=Qs,ne.needsUpdate=!0,A.renderBufferDirect(oe,H,ee,ne,b,we),ne.side=Wn):A.renderBufferDirect(oe,H,ee,ne,b,we),b.onAfterRender(A,H,oe,ee,ne,we)}function ma(b){let H=0;for(const oe of b)oe.texture!==null&&H++;return H}function As(b,H,oe){H.isScene!==!0&&(H=it);const ee=ke.get(b),ne=w.state.lights,we=w.state.shadowsArray,Xe=ne.state.version,Oe=he.getParameters(b,ne.state,we,H,oe,w.state.lightProbeGridArray),ze=he.getProgramCacheKey(Oe);let Ze=ee.programs;ee.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;const et=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ee.envMap=P.get(b.envMap||ee.environment,et),ee.envMapRotation=ee.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Ze===void 0&&(b.addEventListener("dispose",Se),Ze=new Map,ee.programs=Ze,ee.programVariants=new Map);let dt=Ze.get(ze);if(dt!==void 0){if(ee.currentProgram===dt&&ee.lightsStateVersion===Xe)return Be(b,Oe),dt}else Oe.uniforms=he.getUniforms(b),B!==null&&b.isNodeMaterial&&B.build(b,oe,Oe),b.onBeforeCompile(Oe,A),dt=he.acquireProgram(Oe,ze),Ze.set(ze,dt),ee.uniforms=Oe.uniforms;const $e=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=ue.uniform),Be(b,Oe),ee.needsLights=$t(b),ee.lightsStateVersion=Xe,ee.needsLights&&($e.ambientLightColor.value=ne.state.ambient,$e.lightProbe.value=ne.state.probe,$e.sunLights.value=ne.state.sun,$e.sunLightShadows.value=ne.state.sunShadow,$e.directionalLights.value=ne.state.directional,$e.directionalLightShadows.value=ne.state.directionalShadow,$e.spotLights.value=ne.state.spot,$e.spotLightShadows.value=ne.state.spotShadow,$e.rectAreaLights.value=ne.state.rectArea,$e.ltc_1.value=ne.state.rectAreaLTC1,$e.ltc_2.value=ne.state.rectAreaLTC2,$e.pointLights.value=ne.state.point,$e.pointLightShadows.value=ne.state.pointShadow,$e.hemisphereLights.value=ne.state.hemi,$e.sunShadowMatrix.value=ne.state.sunShadowMatrix,$e.sunShadowCascade.value=ne.state.sunShadowCascade,$e.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,$e.spotLightMatrix.value=ne.state.spotLightMatrix,$e.spotLightMap.value=ne.state.spotLightMap,$e.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=ma(w.state.lightProbeGridArray),ee.currentProgram=dt,ee.uniformsList=null,dt}function fe(b,H,oe,ee,ne){const we=ke.get(b),Xe=we.currentProgram.id+","+ee+","+ne;let Oe=we.programVariants.get(Xe);return Oe===void 0?(Oe=As(b,H,oe),we.programVariants.set(Xe,Oe)):(we.currentProgram=Oe,we.uniformsList=null,we.outputColorSpace=ee,we.toneMapping=ne),Oe}function Pe(b){if(b.uniformsList===null){const H=b.currentProgram.getUniforms();b.uniformsList=mu.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function Be(b,H){const oe=ke.get(b);oe.outputColorSpace=H.outputColorSpace,oe.batching=H.batching,oe.batchingColor=H.batchingColor,oe.instancing=H.instancing,oe.instancingColor=H.instancingColor,oe.instancingMorph=H.instancingMorph,oe.skinning=H.skinning,oe.morphTargets=H.morphTargets,oe.morphNormals=H.morphNormals,oe.morphColors=H.morphColors,oe.morphTargetsCount=H.morphTargetsCount,oe.numClippingPlanes=H.numClippingPlanes,oe.numIntersection=H.numClipIntersection,oe.vertexAlphas=H.vertexAlphas,oe.vertexTangents=H.vertexTangents,oe.toneMapping=H.toneMapping}function Dt(b,H,oe,ee,ne){H.isScene!==!0&&(H=it),Qe.resetTextureUnits();const we=H.fog,Xe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Oe=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:wt.workingColorSpace,ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ze=P.get(ee.envMap||Xe,ze),et=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,dt=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),$e=!!oe.morphAttributes.position,St=!!oe.morphAttributes.normal,pn=!!oe.morphAttributes.color;let Vt=Pr;ee.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Vt=A.toneMapping);const Ht=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Dn=Ht!==void 0?Ht.length:0,Ke=ke.get(ee),$n=w.state.lights;if(ye===!0&&(_e===!0||b!==Z)){const tn=b===Z&&ee.id===z;ue.setState(ee,b,tn)}let Lt=!1,Cs=!1;ee.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==$n.state.version||ne.isBatchedMesh&&Ke.batching===!1||!ne.isBatchedMesh&&Ke.batching===!0||ne.isBatchedMesh&&Ke.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ke.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ke.instancing===!1||!ne.isInstancedMesh&&Ke.instancing===!0||ne.isSkinnedMesh&&Ke.skinning===!1||!ne.isSkinnedMesh&&Ke.skinning===!0||ne.isInstancedMesh&&Ke.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ke.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ke.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ke.instancingMorph===!1&&ne.morphTexture!==null||Ke.envMap!==Ze||ee.fog===!0&&Ke.fog!==we||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ue.numPlanes||Ke.numIntersection!==ue.numIntersection)||Ke.vertexAlphas!==et||Ke.vertexTangents!==dt||Ke.morphTargets!==$e||Ke.morphNormals!==St||Ke.morphColors!==pn||Ke.morphTargetsCount!==Dn||Ke.numLightProbeGrids!==ma(w.state.lightProbeGridArray)?Lt=!0:(Ke.outputColorSpace!==Oe||Ke.toneMapping!==Vt)&&(Cs=!0):(Lt=!0,Ke.__version=ee.version);let Un=Ke.currentProgram;(Lt===!0||Cs===!0)&&(Un=Cs===!0?fe(ee,H,ne,Oe,Vt):As(ee,H,ne),B&&ee.isNodeMaterial&&B.onUpdateProgram(ee,Un,Ke));let Yl=!1,kr=!1,Rs=!1;const At=Un.getUniforms(),An=Ke.uniforms;if(Re.useProgram(Un.program)&&(Yl=!0,kr=!0,Rs=!0),ee.id!==z&&(z=ee.id,kr=!0),Yl||Z!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),At.setValue(G,"projectionMatrix",b.projectionMatrix),At.setValue(G,"viewMatrix",b.matrixWorldInverse);const wn=At.map.cameraPosition;wn!==void 0&&wn.setValue(G,Ye.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&At.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&At.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,kr=!0,Rs=!0)}if(Ke.needsLights&&($n.state.sunShadowMap.length>0&&At.setValue(G,"sunShadowMap",$n.state.sunShadowMap,Qe),$n.state.directionalShadowMap.length>0&&At.setValue(G,"directionalShadowMap",$n.state.directionalShadowMap,Qe),$n.state.spotShadowMap.length>0&&At.setValue(G,"spotShadowMap",$n.state.spotShadowMap,Qe),$n.state.pointShadowMap.length>0&&At.setValue(G,"pointShadowMap",$n.state.pointShadowMap,Qe)),ne.isSkinnedMesh){At.setOptional(G,ne,"bindMatrix"),At.setOptional(G,ne,"bindMatrixInverse");const tn=ne.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),At.setValue(G,"boneTexture",tn.boneTexture,Qe))}ne.isBatchedMesh&&(At.setOptional(G,ne,"batchingTexture"),At.setValue(G,"batchingTexture",ne._matricesTexture,Qe),At.setOptional(G,ne,"batchingIdTexture"),At.setValue(G,"batchingIdTexture",ne._indirectTexture,Qe),At.setOptional(G,ne,"batchingColorTexture"),ne._colorsTexture!==null&&At.setValue(G,"batchingColorTexture",ne._colorsTexture,Qe));const zi=oe.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&ce.update(ne,oe,Un),(kr||Ke.receiveShadow!==ne.receiveShadow)&&(Ke.receiveShadow=ne.receiveShadow,At.setValue(G,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=AA()),kr){if(At.setValue(G,"toneMappingExposure",A.toneMappingExposure),Ke.needsLights&&Ot(An,Rs),we&&ee.fog===!0&&Ae.refreshFogUniforms(An,we),Ae.refreshMaterialUniforms(An,ee,re,Y,w.state.transmissionRenderTarget[b.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){const tn=M;let wn=0;for(const gr of w.state.lightProbeGridArray)gr.texture!==null&&(tn.textures[wn]=gr.texture,tn.min[wn]=gr.boundingBox.min,tn.max[wn]=gr.boundingBox.max,tn.resolution[wn]=gr.resolution,wn++);for(const gr in tn)tn[gr].length=wn;An.probesSH.value=tn.textures,An.probesMin.value=tn.min,An.probesMax.value=tn.max,An.probesResolution.value=tn.resolution}mu.upload(G,Pe(Ke),An,Qe)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(mu.upload(G,Pe(Ke),An,Qe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&At.setValue(G,"center",ne.center),At.setValue(G,"modelViewMatrix",ne.modelViewMatrix),At.setValue(G,"normalMatrix",ne.normalMatrix),At.setValue(G,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){const tn=ee.uniformsGroups;for(let wn=0,gr=tn.length;wn<gr;wn++){const rm=tn[wn];ie.update(rm,Un),ie.bind(rm,Un)}}return Un}function Ot(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function $t(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,H,oe){const ee=ke.get(b);ee.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=H,ke.get(b.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){const oe=ke.get(b);oe.__webglFramebuffer=H,oe.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,oe=0){V=b,W=H,N=oe;let ee=null,ne=!1,we=!1;if(b){const Oe=ke.get(b);if(Oe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(G.FRAMEBUFFER,Oe.__webglFramebuffer),q.copy(b.viewport),j.copy(b.scissor),me=b.scissorTest,Re.viewport(q),Re.scissor(j),Re.setScissorTest(me),z=-1;return}else if(Oe.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(Oe.__hasExternalTextures)Qe.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const et=b.depthTexture;if(Oe.__boundDepthTexture!==et){if(et!==null&&ke.has(et)&&(b.width!==et.image.width||b.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}const ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(we=!0);const Ze=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[H])?ee=Ze[H][oe]:ee=Ze[H],ne=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?ee=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?ee=Ze[oe]:ee=Ze,q.copy(b.viewport),j.copy(b.scissor),me=b.scissorTest}else q.copy(Te).multiplyScalar(re).floor(),j.copy(Ue).multiplyScalar(re).floor(),me=We;if(oe!==0&&(ee=D),Re.bindFramebuffer(G.FRAMEBUFFER,ee)&&Re.drawBuffers(b,ee),Re.viewport(q),Re.scissor(j),Re.setScissorTest(me),ne){const Oe=ke.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Oe.__webglTexture,oe)}else if(we){const Oe=H;for(let ze=0;ze<b.textures.length;ze++){const Ze=ke.get(b.textures[ze]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ze,Ze.__webglTexture,oe,Oe)}}else if(b!==null&&oe!==0){const Oe=ke.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Oe.__webglTexture,oe)}z=-1};function kt(b){const H=ke.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=gt.textureFormatReadable(b.format),H.__typeReadable=gt.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,oe,ee,ne,we,Xe,Oe=0){if(!(b&&b.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze){Re.bindFramebuffer(G.FRAMEBUFFER,ze);try{const Ze=b.textures[Oe],et=Ze.format,dt=Ze.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Oe);const $e=kt(Ze);if($e.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-ee&&oe>=0&&oe<=b.height-ne&&G.readPixels(H,oe,ee,ne,Le.convert(et),Le.convert(dt),we)}finally{const Ze=V!==null?ke.get(V).__webglFramebuffer:null;Re.bindFramebuffer(G.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(b,H,oe,ee,ne,we,Xe,Oe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze)if(H>=0&&H<=b.width-ee&&oe>=0&&oe<=b.height-ne){Re.bindFramebuffer(G.FRAMEBUFFER,ze);const Ze=b.textures[Oe],et=Ze.format,dt=Ze.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Oe);const $e=kt(Ze);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,St),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(H,oe,ee,ne,Le.convert(et),Le.convert(dt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const pn=V!==null?ke.get(V).__webglFramebuffer:null;Re.bindFramebuffer(G.FRAMEBUFFER,pn);const Vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await fw(G,Vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,St),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(St),G.deleteSync(Vt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,oe=0){const ee=Math.pow(2,-oe),ne=Math.floor(b.image.width*ee),we=Math.floor(b.image.height*ee),Xe=H!==null?H.x:0,Oe=H!==null?H.y:0;Qe.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,Xe,Oe,ne,we),Re.unbindTexture()},this.copyTextureToTexture=function(b,H,oe=null,ee=null,ne=0,we=0){let Xe,Oe,ze,Ze,et,dt,$e,St,pn;const Vt=b.isCompressedTexture?b.mipmaps[we]:b.image;if(oe!==null)Xe=oe.max.x-oe.min.x,Oe=oe.max.y-oe.min.y,ze=oe.isBox3?oe.max.z-oe.min.z:1,Ze=oe.min.x,et=oe.min.y,dt=oe.isBox3?oe.min.z:0;else{const At=Math.pow(2,-ne);Xe=Math.floor(Vt.width*At),Oe=Math.floor(Vt.height*At),b.isDataArrayTexture?ze=Vt.depth:b.isData3DTexture?ze=Math.floor(Vt.depth*At):ze=1,Ze=0,et=0,dt=0}ee!==null?($e=ee.x,St=ee.y,pn=ee.z):($e=0,St=0,pn=0);const Ht=Le.convert(H.format),Dn=Le.convert(H.type);let Ke;H.isData3DTexture?(Qe.setTexture3D(H,0),Ke=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Qe.setTexture2DArray(H,0),Ke=G.TEXTURE_2D_ARRAY):(Qe.setTexture2D(H,0),Ke=G.TEXTURE_2D),Re.activeTexture(G.TEXTURE0),Re.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Re.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Re.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const $n=Re.getParameter(G.UNPACK_ROW_LENGTH),Lt=Re.getParameter(G.UNPACK_IMAGE_HEIGHT),Cs=Re.getParameter(G.UNPACK_SKIP_PIXELS),Un=Re.getParameter(G.UNPACK_SKIP_ROWS),Yl=Re.getParameter(G.UNPACK_SKIP_IMAGES);Re.pixelStorei(G.UNPACK_ROW_LENGTH,Vt.width),Re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Vt.height),Re.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),Re.pixelStorei(G.UNPACK_SKIP_ROWS,et),Re.pixelStorei(G.UNPACK_SKIP_IMAGES,dt);const kr=b.isDataArrayTexture||b.isData3DTexture,Rs=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){const At=ke.get(b),An=ke.get(H),zi=ke.get(At.__renderTarget),tn=ke.get(An.__renderTarget);Re.bindFramebuffer(G.READ_FRAMEBUFFER,zi.__webglFramebuffer),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let wn=0;wn<ze;wn++)kr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,ne,dt+wn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(H).__webglTexture,we,pn+wn)),G.blitFramebuffer(Ze,et,Ze+Xe,et+Oe,$e,St,$e+Xe,St+Oe,G.DEPTH_BUFFER_BIT,G.NEAREST);Re.bindFramebuffer(G.READ_FRAMEBUFFER,null),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ne!==0||b.isRenderTargetTexture||ke.has(b)){const At=ke.get(b),An=ke.get(H);Re.bindFramebuffer(G.READ_FRAMEBUFFER,C),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let zi=0;zi<ze;zi++)kr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,At.__webglTexture,ne,dt+zi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,ne),Rs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,An.__webglTexture,we,pn+zi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,An.__webglTexture,we),ne!==0?G.blitFramebuffer(Ze,et,Ze+Xe,et+Oe,$e,St,$e+Xe,St+Oe,G.COLOR_BUFFER_BIT,G.NEAREST):Rs?G.copyTexSubImage3D(Ke,we,$e,St,pn+zi,Ze,et,Xe,Oe):G.copyTexSubImage2D(Ke,we,$e,St,Ze,et,Xe,Oe);Re.bindFramebuffer(G.READ_FRAMEBUFFER,null),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Rs?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Ke,we,$e,St,pn,Xe,Oe,ze,Ht,Dn,Vt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ke,we,$e,St,pn,Xe,Oe,ze,Ht,Vt.data):G.texSubImage3D(Ke,we,$e,St,pn,Xe,Oe,ze,Ht,Dn,Vt):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,$e,St,Xe,Oe,Ht,Dn,Vt.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,$e,St,Vt.width,Vt.height,Ht,Vt.data):G.texSubImage2D(G.TEXTURE_2D,we,$e,St,Xe,Oe,Ht,Dn,Vt);Re.pixelStorei(G.UNPACK_ROW_LENGTH,$n),Re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt),Re.pixelStorei(G.UNPACK_SKIP_PIXELS,Cs),Re.pixelStorei(G.UNPACK_SKIP_ROWS,Un),Re.pixelStorei(G.UNPACK_SKIP_IMAGES,Yl),we===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ke),Re.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){W=0,N=0,V=null,Re.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}const gu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class pa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const RA=new q0(-1,1,1,-1,0,1);class PA extends Yt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const LA=new PA;class $0{constructor(e){this._mesh=new ht(LA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,RA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class IA extends pa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ul.clone(e.uniforms),this.material=new Ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Tv extends pa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class NA extends pa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class DA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new xe);this._width=i.width,this._height=i.height,t=new ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new IA(gu),this.copyPass.material.blending=qs,this.timer=new I2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tv!==void 0&&(o instanceof Tv?i=!0:o instanceof NA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class UA extends pa{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const FA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class oa extends pa{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ii(s,o,{type:ni,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new ii(s,o,{type:ni,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new ii(s,o,{type:ni,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=FA;this.highPassUniforms=Ul.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ul.clone(gu.uniforms),this.blendMaterial=new Ln({uniforms:this.copyUniforms,vertexShader:gu.vertexShader,fragmentShader:gu.fragmentShader,premultipliedAlpha:!0,blending:El,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new ha,this._fsQuad=new $0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new xe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=oa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=oa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Ln({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}oa.BlurDirectionX=new xe(1,0);oa.BlurDirectionY=new xe(0,1);const Hc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class OA extends pa{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ul.clone(Hc.uniforms),this.material=new H1({name:Hc.name,uniforms:this.uniforms,vertexShader:Hc.vertexShader,fragmentShader:Hc.fragmentShader}),this._fsQuad=new $0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},wt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===w0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===E0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===T0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===A0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===C0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===b0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ds=n=>130.81*Math.pow(2,n/12),Gc=[[0,7,14,16],[-3,4,12,16],[-7,5,9,16],[-5,2,11,14]],bv=[[12,16,19,23,26],[12,16,19,21,24],[9,12,17,21,24],[11,14,19,21,26]];function zA(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.4),e.sampleRate);for(let D=0;D<2;D+=1){const C=s.getChannelData(D);for(let O=0;O<C.length;O+=1)C[O]=(Math.random()*2-1)*Math.pow(1-O/C.length,3.4)}const o=e.createConvolver();o.buffer=s;const a=e.createGain(),l=e.createGain();l.gain.value=.3,a.connect(o).connect(l).connect(t);const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=c.getChannelData(0);for(let D=0;D<u.length;D+=1)u[D]=Math.random()*2-1;const h=(D,C,O)=>{const W=e.createBufferSource();W.buffer=c,W.loop=!0;const N=e.createBiquadFilter();N.type=D,N.frequency.value=C,N.Q.value=O;const V=e.createGain();return V.gain.value=0,W.connect(N).connect(V).connect(i),W.start(0,Math.random()),{filter:N,gain:V}},f=h("bandpass",460,.6),p=h("lowpass",210,.3),g=h("bandpass",900,.5),y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=520;const v=e.createGain();v.gain.value=.028,y.connect(v).connect(i),v.connect(a);const d=Gc[0].map(D=>[-4,5].map(C=>{const O=e.createOscillator();return O.type="triangle",O.frequency.value=Ds(D),O.detune.value=C,O.connect(y),O.start(),O})),m=(D,C,O,W,N,V,z,Z=.006)=>{const q=e.createOscillator(),j=e.createGain();if(q.type=D,q.frequency.setValueAtTime(C,W),O!==C&&q.frequency.exponentialRampToValueAtTime(Math.max(20,O),W+N),j.gain.setValueAtTime(1e-4,W),j.gain.exponentialRampToValueAtTime(V,W+Z),j.gain.exponentialRampToValueAtTime(1e-4,W+N),q.connect(j).connect(i),z>0){const me=e.createGain();me.gain.value=z,j.connect(me).connect(a)}q.start(W),q.stop(W+N+.05)},x=(D,C,O,W,N,V,z=.01,Z=.8)=>{const q=e.createBufferSource();q.buffer=c,q.loop=!0;const j=e.createBiquadFilter();j.type=D,j.Q.value=Z,j.frequency.setValueAtTime(C,W),O!==C&&j.frequency.exponentialRampToValueAtTime(O,W+N);const me=e.createGain();me.gain.setValueAtTime(1e-4,W),me.gain.exponentialRampToValueAtTime(V,W+z),me.gain.exponentialRampToValueAtTime(1e-4,W+N),q.connect(j).connect(me).connect(i),q.start(W,Math.random()),q.stop(W+N+.05)},M=(D,C,O)=>{const W=Ds(D);m("triangle",W,W,C,2.2,O,.7,.004),m("sine",W*2,W*2,C,1.1,O*.4,.5,.003),m("sine",W*3.01,W*3.01,C,.35,O*.14,.2,.002)};let E=0,w=0,_=0,S=0,L=0,A=0,R=0,B=0;return{update(D,C){E+=D;const O=e.currentTime;for(f.filter.frequency.setTargetAtTime(430+Math.sin(E*.13)*150+Math.sin(E*.41)*70,O,.5),f.gain.gain.setTargetAtTime((.016+C.outdoors*.05)*(1+.4*Math.sin(E*.23)),O,.5),p.gain.gain.setTargetAtTime(C.fire*.13,O,.4),g.gain.gain.setTargetAtTime(C.water*.035*(1+.7*Math.sin(E*.9)),O,.4),O>=_&&(_=O+9.6,w=(w+1)%Gc.length,d.forEach((W,N)=>W.forEach(V=>V.frequency.setTargetAtTime(Ds(Gc[w][N]),O,.9))),y.frequency.setTargetAtTime(560-C.dusk*160,O,2)),L<O-1&&(L=O);L<O+.15;)S+=1,S%8===0?M(Gc[w][0],L,.05):Math.random()<.42&&M(bv[w][(S*2+Math.floor(Math.random()*2))%5],L+Math.random()*.02,.028+Math.random()*.014),L+=.6;for(A<O-1&&(A=O);A<O+.1;)C.fire>.04&&x("highpass",1500+Math.random()*3e3,1500,A,.02+Math.random()*.04,C.fire*(.03+Math.random()*.1),.002),A+=.05+Math.random()*.32;for(R<O-1&&(R=O+1);R<O+.1;){const W=(.008+C.outdoors*.026)*(1-C.dusk),N=2300+Math.random()*1500,V=2+Math.floor(Math.random()*4);if(W>.002)for(let z=0;z<V;z+=1)m("sine",N*(1+z%2*.16),N*(.86+Math.random()*.3),R+z*.14,.1,W,.9,.012);R+=2.4+Math.random()*6}for(B<O-1&&(B=O);B<O+.1;){const W=C.dusk*(.004+C.outdoors*.01);if(W>.001)for(let N=0;N<3;N+=1)m("sine",4300,4250,B+N*.055,.045,W,.1,.008);B+=.62+Math.random()*.3}},play(D){const C=e.currentTime+.004,O=bv[w],W=()=>O[Math.floor(Math.random()*O.length)];if(D==="dab")x("bandpass",1900+Math.random()*700,900,C,.13,.13,.012,.7),m("sine",190,120,C,.07,.06,0);else if(D==="knife")x("highpass",2600,5200,C,.24,.09,.05),x("bandpass",700,420,C,.2,.09,.03);else if(D==="load")x("lowpass",900,380,C,.16,.16,.03),m("sine",240,170,C+.02,.1,.05,.1);else if(D==="wash"){for(let N=0;N<6;N+=1)x("bandpass",700+Math.random()*900,500,C+N*.09,.14,.1,.03,2.4),m("sine",420+Math.random()*420,900,C+N*.09,.06,.03,.2);for(let N=0;N<9;N+=1)m("square",170+N%2*40,110,C+.72+N*.062,.035,.035,.15,.002)}else if(D==="pick")m("triangle",620,520,C,.07,.08,.2,.002),m("triangle",930,800,C+.05,.06,.05,.2,.002);else if(D==="grow"){const N=W();M(N+12,C+.05,.05),M(N+19,C+.19,.03)}else if(D==="cloud")x("bandpass",500,1500,C,.9,.05,.4),[0,7,12].forEach((N,V)=>m("sine",Ds(O[0]+N+12),Ds(O[0]+N+12),C+V*.12,1.8,.022,.9,.25));else if(D==="mountain")m("sine",62,41,C,1.7,.24,.3,.2),x("lowpass",260,90,C,1.6,.22,.25),[0,7,12,16].forEach((N,V)=>M(N,C+.3+V*.13,.05));else if(D==="cabin"){for(let N=0;N<4;N+=1)m("square",210,150,C+N*.13,.05,.05,.3,.002);[12,16,19].forEach((N,V)=>M(N,C+.6+V*.12,.045))}else if(D==="sky")O.forEach((N,V)=>m("sine",Ds(N+12),Ds(N+12),C+V*.13,2.4,.02,1,.35)),x("bandpass",700,2200,C,1.2,.03,.5);else if(D==="acorn")m("triangle",780,540,C,.09,.1,.2,.002),M(W()+12,C+.05,.04);else if(D==="squirrel"){for(let N=0;N<5;N+=1)m("square",2100+Math.random()*500,1500,C+N*.075,.045,.026,.4,.004);M(W()+12,C+.4,.05),M(W()+12,C+.55,.04)}else D==="log"?(m("triangle",170,90,C,.16,.24,.3,.003),m("triangle",130,80,C+.13,.12,.14,.3,.003),x("lowpass",1600,300,C+.08,.9,.22,.06)):D==="door"?(m("sawtooth",150,215,C,.5,.014,.4,.12),m("triangle",120,80,C+.02,.1,.12,.3,.003)):D==="hum"?[0,3,2,-2].forEach((N,V)=>m("sine",108*Math.pow(2,N/12),104*Math.pow(2,N/12),C+V*.21,.22,.045,.35,.05)):D==="hang"?(m("triangle",210,140,C,.08,.2,.3,.002),m("triangle",210,140,C+.22,.08,.2,.3,.002),[0,7,12,16,19,24].forEach((N,V)=>M(N,C+.5+V*.16,.06))):D==="plank"?m("triangle",104+Math.random()*22,66,C,.09,.09,.2,.003):D==="grass"?x("bandpass",2400+Math.random()*900,1300,C,.13,.034,.03,.6):(m("triangle",86+Math.random()*18,60,C,.08,.1,.12,.003),x("lowpass",500,200,C,.06,.04))}}}function Eh(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Yt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Av(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][f]);const g=Av(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Av(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new hn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const y=u.getComponent(f,g);a.setComponent(f+h,g,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function kA(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],f=e*.5,p=Math.log10(1/e),g=Math.pow(10,p),y=f*g;for(let d=0;d<s;d++){const m=i?i.getX(d):d;let x="";for(let M=0,E=a.length;M<E;M++){const w=a[M],_=n.getAttribute(w),S=_.itemSize;for(let L=0;L<S;L++)x+=`${Math.trunc(_[h[L]](m)*g+y)},`}x in t?u.push(t[x]):(l.push(m),t[x]=o,u.push(o),o++)}const v=n.clone();for(const d in n.attributes)v.setAttribute(d,Cv(n.attributes[d],l,c));for(const d in n.morphAttributes)v.morphAttributes[d]=n.morphAttributes[d].map(m=>Cv(m,l,c));return v.setIndex(u),v}function Cv(n,e,t=new Map){const i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize;let o=i?t.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let u=0;u<s;u++)l[c*s+u]=r.array[e[c]*s+u];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}const a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}class _n{constructor(){this.groups=new Map,this.quiet=new Set}add(e,t,i=0,r=0,s=0,o=0,a=0,l=0){const c=t.index?t.toNonIndexed():t,u=new Rt().makeRotationFromEuler(new Ei(o,a,l,"YXZ"));u.setPosition(i,r,s),c.applyMatrix4(u);const h=this.groups.get(e);h?h.push(c):this.groups.set(e,[c])}noShadow(e){this.quiet.add(e)}build(e){this.groups.forEach((t,i)=>{const r=Eh(t,!1),s=new ht(r,i);s.castShadow=!this.quiet.has(i),s.receiveShadow=!0,e.add(s)}),this.groups.clear()}}function Je(n,e,t,i,r=Math.random()){const s=new Ms(n,e,t),o=s.getAttribute("uv"),a=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let l=0;l<6;l+=1){const[c,u]=a[l];for(let h=0;h<4;h+=1){const f=l*4+h,p=o.getX(f)*c*i,g=o.getY(f)*u*i;c>=u?o.setXY(f,p+r,g+r*3.7):o.setXY(f,g+r,p+r*3.7)}}return s}function qi(n,e,t,i=10){const r=new Et(e,e,n,i,1),s=r.getAttribute("uv"),o=Math.random(),a=(i+1)*2;for(let l=0;l<s.count;l+=1){const c=s.getX(l),u=s.getY(l);l<a?s.setXY(l,u*n*t+o,c+o):s.setXY(l,c*.12+o,u*.12)}return r.rotateZ(Math.PI/2),r.rotateX(Math.random()*6),r}function at(n,e){return new Hn({map:n.map,bumpMap:n.bump,bumpScale:e.bump??1,roughness:e.roughness,metalness:e.metalness??0,color:e.tint??16777215,vertexColors:e.vertexColors??!1})}function Ar(n,e,t,i){const r=new Mh(n,e);r.deleteAttribute("normal"),r.deleteAttribute("uv");const s=kA(r),o=s.getAttribute("position"),a=new U;for(let c=0;c<o.count;c+=1){a.fromBufferAttribute(o,c);const u=a.clone().normalize(),h=Math.sin(u.x*5.1+i)*Math.sin(u.y*6.3+i*1.7)*Math.sin(u.z*5.7+i*2.3)+.5*Math.sin(u.x*11.7+i*3.1)*Math.sin(u.y*10.3-i)*Math.sin(u.z*12.1);a.addScaledVector(u,h*t*n),o.setXYZ(c,a.x,a.y,a.z)}s.computeVertexNormals();const l=new Float32Array(o.count*2);for(let c=0;c<o.count;c+=1)l[c*2]=(o.getX(c)+o.getZ(c)*.7)/n*.5,l[c*2+1]=(o.getY(c)+o.getZ(c)*.3)/n*.5;return s.setAttribute("uv",new hn(l,2)),s}const qr=(n,e,t)=>({name:n,tone:new Ge(e),strength:t}),Ji=[qr("Titanium white","#f7f4ea",1),qr("Cadmium yellow","#fbc81a",1.1),qr("Yellow ochre","#c98d2c",1),qr("Bright red","#d8301d",.9),qr("Alizarin crimson","#8e1838",.75),qr("Phthalo blue","#1a4fa0",.7),qr("Sap green","#4d7a28",.9),qr("Van Dyke brown","#55331f",.8)];class BA{constructor(){this.parts=Ji.map(()=>0)}get total(){return this.parts.reduce((e,t)=>e+t,0)}get clean(){return this.total<.05}get kinds(){return this.parts.filter(e=>e>.2).length}add(e){const t=this.total;if(t>4)for(let i=0;i<this.parts.length;i+=1)this.parts[i]*=4/t;this.parts[e]+=1}wash(){this.parts.fill(0)}key(){return this.parts.reduce((e,t,i)=>e+(t>.2?1<<i:0),0)}tone(e){let t=0,i=0,r=0,s=0;return this.parts.forEach((o,a)=>{if(o<=0)return;const l=o*Ji[a].strength,c=Ji[a].tone;t+=Math.log(Math.max(.012,c.r))*l,i+=Math.log(Math.max(.012,c.g))*l,r+=Math.log(Math.max(.012,c.b))*l,s+=l}),s<=0?e.setRGB(.8,.76,.66):e.setRGB(Math.exp(t/s),Math.exp(i/s),Math.exp(r/s))}}function Zt(n,e,t){const i=e>0?1:0,r=Math.abs(e),s=o=>{const a=o<=.0031308?o*12.92:1.055*Math.pow(o,.4166666666666667)-.055;return Math.round(Math.max(0,Math.min(1,a+(i-a)*r))*255)};return`rgba(${s(n.r)}, ${s(n.g)}, ${s(n.b)}, ${t})`}function Jt(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Tt=(n,e,t)=>Math.max(e,Math.min(t,n)),Gt=(n,e,t)=>n+(e-n)*t,Xt=(n,e,t)=>{const i=Tt((t-n)/(e-n),0,1);return i*i*(3-2*i)};function Vc(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function as(n,e){const t=Math.floor(n),i=Math.floor(e);let r=n-t,s=e-i;r=r*r*(3-2*r),s=s*s*(3-2*s);const o=Vc(t,i),a=Vc(t+1,i),l=Vc(t,i+1),c=Vc(t+1,i+1);return o+(a-o)*r+(l-o)*s+(o-a-l+c)*r*s}function vs(n,e,t){let i=0,r=.5,s=0;for(let o=0;o<t;o+=1)i+=as(n,e)*r,s+=r,r*=.5,n=n*2.03+17.1,e=e*2.03+9.7;return i/s}function er(n,e,t,i,r){const s=new Float32Array(n*n),o=Jt(r);let a=.5,l=0,c=e,u=t;for(let h=0;h<i&&c<=n&&u<=n;h+=1){const f=new Float32Array(c*u);for(let p=0;p<f.length;p+=1)f[p]=o();for(let p=0;p<n;p+=1){const g=p*u/n,y=Math.floor(g)%u,v=(y+1)%u;let d=g-Math.floor(g);d=d*d*(3-2*d);for(let m=0;m<n;m+=1){const x=m*c/n,M=Math.floor(x)%c,E=(M+1)%c;let w=x-Math.floor(x);w=w*w*(3-2*w);const _=f[y*c+M],S=f[y*c+E],L=f[v*c+M],A=f[v*c+E];s[p*n+m]+=a*(_+(S-_)*w+(L-_)*d+(_-S-L+A)*w*d)}}l+=a,a*=.5,c*=2,u*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}function ui(n){return n.getContext("2d")}function Or(n,e,t){const i=new Bw(n);return e&&(i.wrapS=Al,i.wrapT=Al),t&&(i.colorSpace=ai),i.anisotropy=8,i}function ro(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=ui(i),o=ui(r),a=s.createImageData(e,e),l=o.createImageData(e,e),c=[0,0,0,0];for(let u=0;u<e;u+=1)for(let h=0;h<e;h+=1){const f=u*e+h;t(f,h,u,c);for(let p=0;p<3;p+=1)a.data[f*4+p]=Tt(c[p],0,1)*255,l.data[f*4+p]=Tt(c[3],0,1)*255;a.data[f*4+3]=255,l.data[f*4+3]=255}return s.putImageData(a,0,0),o.putImageData(l,0,0),{map:Or(i,!0,!0),bump:Or(r,!0,!1)}}function Cr(n,e,t,i){const s=er(512,2,18,4,e),o=er(512,8,128,2,e+1),a=er(512,3,4,3,e+2);return ro(n,512,(l,c,u,h)=>{const f=Math.abs(Math.sin((s[l]*3.4+a[l]*1.2)*Math.PI)),p=1+(f-.55)*i+(o[l]-.5)*i*.9+(a[l]-.5)*.5;h[0]=t[0]*p,h[1]=t[1]*(p*.94+.05),h[2]=t[2]*(p*.86+.1),h[3]=.35+f*.3+o[l]*.35})}function If(n,e){const r=er(1024,3,40,4,e),s=er(1024,4,4,4,e+4),o=Jt(e),a=[],l=[];for(let c=0;c<6;c+=1)a.push(.9+o()*.24,.9+o()*.24),l.push(o()*1024);return ro(n,1024,(c,u,h,f)=>{const p=h/1024*6,g=Math.floor(p)%6,y=Math.min(p-Math.floor(p),1-(p-Math.floor(p)))/6*1024,v=Math.abs((u-l[g]+1024*1.5)%1024-1024/2),d=(u-l[g]+1024)%1024<1024/2?0:1,m=Math.min(v,1024/2-v),x=Math.min(1,Math.min(y/3.2,m/2.4)),M=Math.abs(Math.sin((r[c]*6+g*1.7)*Math.PI)),E=a[g*2+d]*(.86+M*.14+(s[c]-.5)*.36)*(.25+x*.75);f[0]=.66*E,f[1]=.455*E,f[2]=.285*E,f[3]=x*(.6+M*.3)})}function K0(n,e){const i=Jt(e),r=6,s=[];for(let a=0;a<r;a+=1)for(let l=0;l<r;l+=1)s.push([(l+.5+(i()-.5)*.7)/r,(a+.5+(i()-.5)*.7)/r,.72+i()*.5,i()]);const o=er(512,8,8,5,e+1);return ro(n,512,(a,l,c,u)=>{const h=l/512,f=c/512;let p=9,g=9,y=1,v=0;for(const M of s){let E=Math.abs(h-M[0]),w=Math.abs(f-M[1]);E>.5&&(E=1-E),w>.5&&(w=1-w);const _=Math.sqrt(E*E+w*w*1.7);_<p?(g=p,p=_,y=M[2],v=M[3]):_<g&&(g=_)}const d=Tt((g-p)*r*1.7,0,1),m=Tt(d*4,0,1),x=(.55+o[a]*.9)*y;u[0]=(.42+v*.07)*x*m+.2*(1-m),u[1]=.4*x*m+.185*(1-m),u[2]=(.4-v*.07)*x*m+.165*(1-m),u[3]=Math.sqrt(d)*.75+o[a]*.25})}function Vs(n,e,t,i){const s=er(256,5,5,4,i);return ro(n,256,(o,a,l,c)=>{const u=((a>>1)+(l>>1))%2===0?1:.86,h=t>0&&(a%32<3||l%32<3)?1-t*.2:1,f=u*h*(.8+s[o]*.4);c[0]=e[0]*f,c[1]=e[1]*f,c[2]=e[2]*f,c[3]=u*(.5+s[o]*.5)})}function HA(n,e){const i=er(512,6,6,4,e),r=[[.52,.17,.13],[.72,.6,.42],[.16,.27,.32],[.62,.36,.16],[.7,.58,.42],[.22,.3,.2]];return ro(n,512,(s,o,a,l)=>{const c=(o/512-.5)*2,u=(a/512-.5)*2,h=Math.sqrt(c*c+u*u)*15,f=Math.floor(h),p=Math.atan2(u,c),g=.72+.28*Math.sin(p*(f+1)*5+f*2.1),y=Math.sin((h-f)*Math.PI),v=r[(f*5+Math.floor(f/3))%r.length],d=(.45+y*.6)*g*(.75+i[s]*.5);l[0]=v[0]*d,l[1]=v[1]*d,l[2]=v[2]*d,l[3]=y*g})}function GA(n,e){const i=er(512,6,6,5,e),r=er(512,90,24,2,e+3);return ro(n,512,(s,o,a,l)=>{const c=.77+i[s]*.24+(r[s]-.5)*.3;l[0]=c*1.02,l[1]=c,l[2]=c*.92,l[3]=i[s]*.5+r[s]*.5})}function Ui(n,e,t){const r=n.canvas2d(512,512),s=n.canvas2d(512,512),o=ui(r),a=ui(s);o.fillStyle="#d8d8d8",o.fillRect(0,0,512,512),a.fillStyle="#777",a.fillRect(0,0,512,512);const l=Jt(e);for(let c=0;c<900;c+=1){const u=l()*512,h=l()*512,f=t+(l()-.5)*1.1,p=14+l()*44,g=3+l()*9,y=Math.floor(168+l()*87),v=Math.floor(70+l()*160);for(let d=-512;d<=512;d+=512)for(let m=-512;m<=512;m+=512)if(!(u+m<-60||u+m>572||h+d<-60||h+d>572))for(let x=0;x<4;x+=1){const M=(x-1.5)*g*.26,E=u+m-Math.sin(f)*M,w=h+d+Math.cos(f)*M,_=x%2===0?0:26;o.strokeStyle=`rgba(${y-_}, ${y-_}, ${y-_}, 0.5)`,a.strokeStyle=`rgba(${v-_}, ${v-_}, ${v-_}, 0.75)`;for(const S of[o,a])S.lineWidth=g*.3,S.lineCap="round",S.beginPath(),S.moveTo(E,w),S.lineTo(E+Math.cos(f)*p,w+Math.sin(f)*p),S.stroke()}}return{map:Or(r,!0,!0),bump:Or(s,!0,!1)}}function Vn(n,e,t,i,r=.42){const o=er(256,t,i,4,e);return ro(n,256,(a,l,c,u)=>{const h=.93-r*.5+o[a]*r;u[0]=h,u[1]=h,u[2]=h,u[3]=o[a]})}function VA(n,e){const i=n.canvas2d(256,256),r=ui(i),s=Jt(e);for(let o=0;o<46;o+=1){const a=20+s()*216,l=(s()-.5)*100,c=256*(.3+s()*.62),u=2.5+s()*3.5,h=Math.floor(140+s()*115);r.fillStyle=`rgb(${h}, ${h}, ${Math.floor(h*.86)})`,r.beginPath(),r.moveTo(a-u,256),r.quadraticCurveTo(a-u*.5+l*.25,256-c*.6,a+l,256-c),r.quadraticCurveTo(a+u*.5+l*.25,256-c*.6,a+u,256),r.closePath(),r.fill()}return Or(i,!1,!0)}function WA(n){const t=n.canvas2d(128,128),i=ui(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.3,"rgba(255, 255, 255, 0.5)"),r.addColorStop(.65,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Or(t,!1,!0)}function XA(n,e){const r=n.canvas2d(512,256),s=ui(r),o=Jt(e),a=[];for(let u=0;u<46;u+=1){const h=o()*2-1,f=Math.sqrt(Math.max(0,1-h*h))*(.55+o()*.45),p=16+(1-Math.abs(h))*34*(.5+o()*.7);a.push([512/2+h*(512*.38),256*.74-f*256*.42*o(),p])}const l=(u,h,f,p,g)=>{const y=s.createRadialGradient(u,h,0,u,h,f);y.addColorStop(0,`rgba(${p}, ${g})`),y.addColorStop(.55,`rgba(${p}, ${g*.62})`),y.addColorStop(1,`rgba(${p}, 0)`),s.fillStyle=y,s.fillRect(u-f,h-f,f*2,f*2)};for(const[u,h,f]of a)l(u,h+7,f*1.18,"176, 184, 205",.62);for(const[u,h,f]of a)l(u+f*.1,h-f*.18,f*.9,"232, 234, 242",.62);for(const[u,h,f]of a)l(u+f*.22,h-f*.42,f*.55,"255, 255, 255",.85);s.globalCompositeOperation="destination-out";const c=s.createLinearGradient(0,256*.7,0,256*.94);return c.addColorStop(0,"rgba(0, 0, 0, 0)"),c.addColorStop(1,"rgba(0, 0, 0, 1)"),s.fillStyle=c,s.fillRect(0,256*.7,512,256*.3),s.globalCompositeOperation="source-over",Or(r,!1,!0)}function qA(n){const t=n.canvas2d(128,128),i=ui(t),r=["255, 90, 20","255, 130, 35","255, 175, 70","255, 215, 130","255, 244, 205"];for(let s=0;s<5;s+=1){const o=s/4,a=128*(.34-o*.21),l=128*(.08+o*.36);i.fillStyle=`rgba(${r[s]}, ${.3+o*.2})`,i.beginPath(),i.moveTo(128/2,l),i.bezierCurveTo(128/2+a*.4,128*.42,128/2+a,128*.6,128/2+a*.7,128*.86),i.quadraticCurveTo(128/2,128*1,128/2-a*.7,128*.86),i.bezierCurveTo(128/2-a,128*.6,128/2-a*.4,128*.42,128/2,l),i.fill()}return Or(t,!1,!0)}const Ci=[{kind:"tree",name:"Fan brush",paints:"trees"},{kind:"cloud",name:"Round brush",paints:"clouds"},{kind:"mountain",name:"Palette knife",paints:"a mountain"},{kind:"cabin",name:"Liner brush",paints:"a little cabin"},{kind:"glow",name:"Two-inch brush",paints:"sky and wildflowers"}];function YA(n){return{wood:at(Cr(n,91,[.74,.5,.28],.16),{roughness:.4,bump:.2}),metal:at(Vn(n,92,6,6),{roughness:.3,metalness:.9,bump:.4,tint:14277858}),bristle:Vn(n,93,48,3)}}function Z0(n,e){const t=new Pt,i=at(n.bristle,{roughness:.8,bump:2,tint:12559992}),r=Ci[e].kind,s=(c,u,h)=>{const f=new ht(c,u);return f.position.y=h,f.castShadow=!0,t.add(f),f},o=c=>new Vl(c.map(([u,h])=>new xe(u,h)),12);if(r==="mountain"){s(o([[.001,0],[.013,.01],[.015,.09],[.009,.16],[.005,.17]]),n.wood,0),s(new Et(.0035,.0035,.07,6),n.metal,.2);const c=new Ju;c.moveTo(-.02,0),c.lineTo(.02,0),c.lineTo(.024,.045),c.quadraticCurveTo(.018,.09,0,.115),c.quadraticCurveTo(-.018,.09,-.024,.045),s(new Dl(c,{depth:.002,bevelEnabled:!1}),n.metal,.225);const u=new Ju;return u.moveTo(.023,0),u.quadraticCurveTo(.018,.045,0,.07),u.quadraticCurveTo(-.018,.045,-.023,0),s(new Dl(u,{depth:.005,bevelEnabled:!1}).translate(0,0,-.0015),i,.271),{group:t,hair:i}}const a=r==="cabin",l=r==="glow";if(s(o(a?[[.001,0],[.004,.02],[.006,.12],[.004,.24]]:[[.001,0],[.007,.02],[.011,.1],[.006,.2],[.008,.24]]),n.wood,0),r==="tree"){s(new Et(.011,.007,.04,10).scale(1,1,.6),n.metal,.26);const c=new fa(.062,18,Math.PI*.16,Math.PI*.68),u=c.clone().rotateY(Math.PI);s(c,i,.277),s(u,i,.277),s(new Nt(.013,10,8).scale(1.3,1.6,.5),i,.288)}else r==="cloud"?(s(new Et(.018,.009,.045,12),n.metal,.262),s(o([[.017,0],[.024,.03],[.022,.055],[.001,.066]]),i,.284)):l?(s(new Ms(.075,.035,.016),n.metal,.255),s(new Ms(.078,.062,.017),i,.302)):(s(new Et(.005,.004,.035,8),n.metal,.255),s(new Gl(.005,.06,8),i,.3));return{group:t,hair:i}}class $A{constructor(e,t){this.root=new Pt,this.brush=new Pt,this.drip=new Ge,this.tip=new U(.2,-.16,-.52),this.aim=new U,this.stroke=9,this.swirl=9,this.beat=9,this.swap=1,this.index=0,this.walk=0,this.models=Ci.map((u,h)=>Z0(t,h));for(const u of this.models)u.group.position.y=-.335,u.group.visible=!1,this.brush.add(u.group);const i=at(Vn(e,95,6,6,.1),{roughness:.7,bump:.1,tint:15119249}),r=at(Vs(e,[.6,.27,.2],.6,96),{roughness:.95,bump:.6}),s=new Pt,o=new ht(new Nt(.036,14,10).scale(1,1.25,.78),i);o.position.set(.012,-.035,.022),s.add(o);for(let u=0;u<4;u+=1){const h=new ht(new $i(.0095,.036,4,8),i);h.position.set(-.012+u*.002,.004-u*.017,.004),h.rotation.set(.35,0,1.25+u*.06),s.add(h)}const a=new ht(new $i(.011,.034,4,8),i);a.position.set(.012,.012,.012),a.rotation.set(.2,0,.5),s.add(a);const l=new ht(new Et(.03,.05,.42,14),r);l.position.set(.07,-.26,.09),l.rotation.set(-.38,0,.27),s.add(l);const c=new ht(new qo(.031,.009,8,16),r);c.position.set(.031,-.077,.034),c.rotation.set(1.2,.2,0),s.add(c),s.position.y=-.335+.13,this.brush.add(s),this.brush.rotation.set(.62,.18,.5,"YXZ"),this.root.add(this.brush),this.hold(0)}hold(e){e!==this.index&&(this.swap=0),this.index=e,this.models.forEach((t,i)=>{t.group.visible=i===e})}wet(e,t){this.drip.set(12559992).lerp(e,t)}dab(){this.stroke=0}stir(){this.swirl=0}shake(){this.beat=0}update(e,t,i,r,s,o){this.stroke+=e,this.swirl+=e,this.beat+=e,this.swap=Math.min(1,this.swap+e*4),this.walk+=e*r*7;for(const a of this.models)a.hair.color.lerp(this.drip,Math.min(1,e*10));if(this.aim.set(.21*s,-.17,-.5),i){const a=Tt(.62/Math.max(.3,i.length()),0,1);this.aim.copy(i).multiplyScalar(a),this.aim.x+=.012,this.aim.y-=.006}if(this.stroke<.24){const a=Math.sin(this.stroke/.24*Math.PI);this.aim.z-=a*.05,this.aim.y-=a*.016}this.swirl<.6&&(this.aim.x+=Math.cos(this.swirl*21)*.014,this.aim.y+=Math.sin(this.swirl*21)*.01),this.beat<1&&(this.aim.x+=Math.sin(this.beat*44)*.035*(1-this.beat)),o||(this.aim.x+=Math.sin(this.walk*.5)*.006*Math.min(1,r),this.aim.y+=Math.abs(Math.sin(this.walk*.5))*-.008*Math.min(1,r)+Math.sin(t*1.3)*.0016),this.aim.y-=(1-this.swap)*.2,this.tip.lerp(this.aim,1-Math.exp(-e*16)),this.brush.position.copy(this.tip)}}function KA(n,e,t,i){const r=at(Vn(n,101,6,6,.1),{roughness:.62,bump:.12,tint:15382421}),s=at(Vs(n,[.2,.27,.4],0,102),{roughness:.95,bump:1.4}),o=at(Vs(n,[.62,.72,.84],1,103),{roughness:.92,bump:1.2}),a=at(Ui(n,104,.4),{roughness:.95,bump:4,tint:8014378}),l=at(Ui(n,105,1.4),{roughness:.95,bump:3,tint:9067064}),c=at(Vn(n,106,9,9),{roughness:.6,bump:1,tint:4074012}),u=e.metal,h=at(Vn(n,107,3,3),{roughness:.25,tint:16777215}),f=at(Vn(n,108,6,6),{roughness:.15,tint:3955320}),p=at(Vn(n,109,9,9),{roughness:.6,tint:11034702}),g=Jt(66),y=new Pt;y.position.copy(t);const v=Math.atan2(i.x-t.x,i.z-t.z);y.rotation.y=v;const d=new _n;for(const j of[-1,1])d.add(s,new Et(.098,.078,.82,14),j*.1,.5,0,j*.02,0,j*.035),d.add(c,new $i(.056,.15,6,12).rotateX(Math.PI/2).scale(1,.95,1),j*.115,.055,.045);d.add(s,new Nt(.17,18,12).scale(1.12,.72,.84),0,.93,0),d.build(y);const m=new Pt;m.position.y=.95,y.add(m);const x=new _n;x.add(o,new Vl([[.001,0],[.155,.005],[.17,.06],[.172,.2],[.19,.36],[.186,.45],[.13,.52],[.066,.55]].map(([j,me])=>new xe(j,me)),26).scale(1.1,1,.74)),x.add(c,new qo(.166,.018,8,28).rotateX(Math.PI/2).scale(1.1,1.2,.74),0,.02,0),x.add(u,Je(.05,.036,.012,2),0,.02,.14);for(const j of[-1,1])x.add(o,Je(.045,.1,.01,3),j*.05,.515,.088,-.5,j*.35,j*.55);for(let j=0;j<4;j+=1)x.add(h,new Et(.008,.008,.006,8).rotateX(Math.PI/2),0,.13+j*.095,.128+j*.004);x.add(r,new Et(.052,.062,.12,14),0,.57,.004),x.add(r,new Nt(.05,12,8).scale(1,1.2,.5),0,.5,.098),x.build(m);const M=new Pt;M.position.set(0,.615,.008),m.add(M);const E=new _n;E.add(r,new Nt(.105,28,22).scale(.9,1.18,.98),0,.11,0),E.add(r,new Nt(.018,12,10).scale(.95,.85,1.05),0,.093,.112),E.add(r,new $i(.011,.036,4,8),0,.117,.101,-.24,0,0);for(const j of[-1,1])E.add(r,new Nt(.024,10,8).scale(.45,1,.7),j*.096,.105,0),E.add(r,new Nt(.03,12,10).scale(1,.7,.5),j*.045,.082,.079),E.add(h,new Nt(.0155,14,10).scale(1.1,.8,.7),j*.036,.128,.0855),E.add(f,new Nt(.0075,10,8).scale(1,1,.55),j*.0355,.1275,.0955),E.add(l,new $i(.0062,.03,4,8).rotateZ(Math.PI/2),j*.037,.154,.0925,0,j*.36,j*-.14),E.add(l,new $i(.0125,.034,5,10).rotateZ(Math.PI/2),j*.023,.07,.1,0,j*.4,j*-.3);E.add(p,new qo(.026,.0045,6,16,Math.PI*.8).rotateZ(Math.PI*1.1),0,.071,.099,-.15,0,0),E.build(M);const w=[-1,1].map(j=>{const me=new ht(new Nt(.018,14,8,0,Math.PI*2,0,Math.PI/2).scale(1.12,.95,.85),r);return me.position.set(j*.036,.129,.0845),M.add(me),me}),_=new Pt;_.position.set(0,.06,.02),M.add(_);const S=new _n;for(let j=0;j<150;j+=1){const me=(j/149*2-1)*1.72,te=g(),pe=.094-te*.018,X=.03-te*.094+Math.abs(me)*.036;Math.abs(me)<.4&&X>-.008||S.add(l,Ar(.0175+g()*.008,1,.3,j),Math.sin(me)*pe,X,Math.cos(me)*pe-.02)}S.build(_);const L=new _n;for(let j=0;j<230;j+=1){const me=(j+.5)/230,te=Math.acos(1-1.62*me),pe=j*2.39996,X=Math.sin(te)*Math.cos(pe),Y=Math.cos(te),re=Math.sin(te)*Math.sin(pe);if(re>.42&&Y<.56||re>.05&&Y<-.15)continue;const de=.142+g()*.024;L.add(a,Ar(.034+g()*.014,1,.34,j*1.3),X*de*1.02,.135+Y*de*1,re*de*.96-.018)}L.build(M);const A=j=>{const me=new Pt;me.position.set(j*.215,.455,0);const te=new Pt;te.position.y=-.27;const pe=new Pt;pe.position.y=-.25;const X=new _n;X.add(o,new Nt(.068,14,10),0,0,0),X.add(o,new Et(.064,.052,.27,14),0,-.135,0),X.build(me);const Y=new _n;Y.add(o,new Nt(.053,14,10),0,0,0),Y.add(o,new Et(.052,.05,.1,14),0,-.05,0),Y.add(o,new qo(.046,.012,8,16).rotateX(Math.PI/2),0,-.1,0),Y.add(r,new Et(.036,.029,.15,12),0,-.17,0),Y.build(te);const re=new _n;re.add(r,new Nt(.038,14,10).scale(.8,1.15,.95),0,-.02,0);for(let de=0;de<4;de+=1)re.add(r,new $i(.0095,.04,4,8),-j*.012,-.05,-.024+de*.016,0,0,j*-.5);return re.build(pe),te.add(pe),me.add(te),m.add(me),{shoulder:me,elbow:te,hand:pe}},R=A(-1),B=A(1),D=Z0(e,0);D.hair.color.set(3105336),D.group.position.set(0,-.1,-.06),D.group.rotation.set(1.25,0,0),R.hand.add(D.group);const C=new _n,O=at(Vn(n,110,4,20),{roughness:.5,bump:.5,tint:12159576});C.add(O,new Et(.21,.21,.012,34).scale(1.25,1,.8)),Ji.forEach((j,me)=>{const te=new Hn({color:j.tone,roughness:.35,bumpMap:O.bumpMap,bumpScale:1}),pe=me/Ji.length*Math.PI*1.3;C.add(te,Ar(.022,1,.3,me).scale(1,.5,1),Math.cos(pe)*.2,.012,Math.sin(pe)*-.12)});const W=new Pt;C.build(W),W.position.set(.17,.2,.26),W.rotation.set(.25,.3,-.1),m.add(W);let N=0,V=0,z=0,Z=2;const q=new U;return{group:y,speak(j){N=j},get talking(){return N>0},update(j,me,te){N=Math.max(0,N-j);const pe=te.distanceTo(y.position)<2.4&&te.y>-1,X=N>0||pe,Y=Math.atan2(te.x-y.position.x,te.z-y.position.z)-v,re=Math.atan2(Math.sin(Y),Math.cos(Y));V+=((X?Tt(re,-1.75,1.75):0)-V)*Math.min(1,j*2.6),m.rotation.y=V*.36,y.rotation.y=v+V*.14,M.rotation.y=V*.5+(X?0:Math.sin(me*.31)*.1),q.copy(te).sub(y.position);const de=X?Tt((q.y-1.68)/Math.max(1,Math.hypot(q.x,q.z)),-.3,.3):-.02;z+=((N>0?Math.sin(me*2.6)*.045+Math.sin(me*.9)*.03:.05)-de-z)*Math.min(1,j*5),M.rotation.x=z,M.rotation.z=Math.sin(me*.47)*.035+(N>0?.05:0),_.position.y=.06-(N>0?Math.max(0,Math.sin(me*11)*Math.sin(me*3.7+1))*.009:0),m.position.y=.95+Math.sin(me*1.35)*.0035,m.rotation.z=Math.sin(me*.36)*.014,Z-=j,Z<-.14&&(Z=2+g()*4);const Ie=Z<0?1:0;for(const ae of w)ae.rotation.x=Ie?.75:-.36;const Te=Math.sin(me*.42),Ue=!X&&Te>-.25?Math.max(0,Math.sin(me*5.2)):0,We=Math.sin(me*.21)*.16;R.shoulder.rotation.set(-.98-Ue*.05+Math.cos(me*.17)*.1+(X?.5:0),0,-.2+We*.6),R.elbow.rotation.set(-.72+Ue*.13-(X?.45:0),0,.18+We),B.shoulder.rotation.set(-.28+Math.sin(me*.8)*.015,0,.16),B.elbow.rotation.set(-1.32,0,-.34)}}}const ls=6,yi={uSun:{value:new U(.6,.4,-.7)},uSunTone:{value:new Ge(1,.9,.7)},uZenith:{value:new Ge(.1,.3,.7)},uHorizon:{value:new Ge(.7,.8,.9)},uGlowDir:{value:Array.from({length:ls},()=>new U(0,.2,-1))},uGlowTone:{value:Array.from({length:ls},()=>new U(0,0,0))},uGlowSize:{value:new Array(ls).fill(.3)},uNight:{value:0},uTime:{value:0}},ty=`
uniform vec3 uSun; uniform vec3 uSunTone; uniform vec3 uZenith; uniform vec3 uHorizon;
uniform vec3 uGlowDir[${ls}]; uniform vec3 uGlowTone[${ls}]; uniform float uGlowSize[${ls}];
uniform float uNight; uniform float uTime;
float skyHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float skyNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(skyHash(i), skyHash(i + vec2(1.0, 0.0)), f.x), mix(skyHash(i + vec2(0.0, 1.0)), skyHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
vec3 skyColour(vec3 dir, float disc) {
  float up = max(dir.y, 0.0);
  // The bands are broken up a little, like a sky laid on with a wide brush.
  vec2 flat2 = dir.xz / max(0.12, dir.y + 0.18);
  float streak = skyNoise(vec2(flat2.x * 0.9 + uTime * 0.004, flat2.y * 3.0)) - 0.5;
  streak += (skyNoise(vec2(flat2.x * 2.7, flat2.y * 9.0)) - 0.5) * 0.5;
  float t = pow(clamp(up + streak * 0.035, 0.0, 1.0), 0.52);
  vec3 c = mix(uHorizon, uZenith, clamp(t * 1.25, 0.0, 1.0));
  float d = max(dot(dir, uSun), 0.0);
  c += uSunTone * (pow(d, 5.0) * 0.16 + pow(d, 42.0) * 0.3);
  for (int i = 0; i < ${ls}; i += 1) {
    float away = distance(dir * vec3(1.0, 1.7, 1.0), uGlowDir[i] * vec3(1.0, 1.7, 1.0)) / uGlowSize[i];
    float amount = exp(-away * away * 2.2) * (0.72 + streak * 0.9);
    c = mix(c, uGlowTone[i], clamp(amount, 0.0, 0.85) * step(0.0001, dot(uGlowTone[i], vec3(1.0))));
  }
  c += uSunTone * smoothstep(0.99925, 0.99955, d) * 9.0 * disc;
  float star = step(0.9975, skyHash(floor(dir.xy * 260.0 / max(0.2, -dir.z + 0.4))));
  c += vec3(0.9, 0.95, 1.0) * star * uNight * smoothstep(0.08, 0.35, dir.y);
  return c;
}`;function ZA(){const n=new Ln({uniforms:yi,vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`${ty}
      varying vec3 vDir;
      void main() {
        gl_FragColor = vec4(skyColour(normalize(vDir), 1.0), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,side:Xn,depthWrite:!1}),e=new ht(new Nt(900,48,24),n);return e.frustumCulled=!1,e.renderOrder=-10,e}const Us=(n,e,t,i,r,s,o)=>({at:n,zenith:new Ge(e),horizon:new Ge(t),sun:new Ge(i),strength:r,fill:s,fog:o}),Wc=[Us(0,"#4f7fb4","#f3dcc0","#ffd2a0",2.3,.62,.0023),Us(.18,"#3d78bd","#cfe0ea","#ffe9c8",3.1,.8,.0015),Us(.48,"#2f6fbe","#c4dcec","#fff4e0",3.5,.9,.0011),Us(.7,"#3a70b0","#eed9b4","#ffdca0",3.3,.78,.0012),Us(.85,"#41608f","#ffb46c","#ffae5e",2.9,.55,.0014),Us(.95,"#3a4a78","#ff8250","#ff7f3c",1.9,.4,.0016),Us(1,"#28335e","#ef6a4a","#ff6a34",.9,.3,.0018)],Vi={sun:new Ge,strength:1,fill:1,fog:.002,horizon:new Ge,zenith:new Ge,dusk:0};function JA(n){let e=0;for(;e<Wc.length-2&&n>Wc[e+1].at;)e+=1;const t=Wc[e],i=Wc[e+1],r=Tt((n-t.at)/(i.at-t.at),0,1);Vi.zenith.lerpColors(t.zenith,i.zenith,r),Vi.horizon.lerpColors(t.horizon,i.horizon,r),Vi.sun.lerpColors(t.sun,i.sun,r),Vi.strength=Gt(t.strength,i.strength,r),Vi.fill=Gt(t.fill,i.fill,r),Vi.fog=Gt(t.fog,i.fog,r),Vi.dusk=Xt(.72,.97,n);const s=n<.42?Math.sin(n/.42*Math.PI*.5):Math.cos((n-.42)/.58*Math.PI*.5),o=(n<.42?Gt(17,46,s):Gt(1.6,46,s))*(Math.PI/180),a=Gt(62,-13,Math.pow(n,.9))*(Math.PI/180);return yi.uSun.value.set(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)),yi.uSunTone.value.copy(Vi.sun),yi.uZenith.value.copy(Vi.zenith),yi.uHorizon.value.copy(Vi.horizon),yi.uNight.value=Xt(.94,1,n)*.7,Vi}function QA(n){const e=new k0,t=new ht(new Nt(20,32,16),new Ln({side:Xn,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; void main() {
        vec3 d = normalize(vDir);
        vec3 sky = mix(vec3(0.95, 0.92, 0.86), vec3(0.42, 0.6, 0.9), smoothstep(0.0, 0.7, d.y));
        vec3 ground = vec3(0.2, 0.16, 0.1);
        vec3 c = mix(ground, sky, smoothstep(-0.12, 0.1, d.y));
        c *= mix(0.45, 1.5, smoothstep(0.3, -0.6, d.z));
        gl_FragColor = vec4(c, 1.0);
      }`}));e.add(t);const i=new Fl(n),r=i.fromScene(e,.03);return i.dispose(),r.texture}const ju={summer:{grass:[.13,.22,.045],dry:[.3,.28,.085],far:[.09,.17,.09],tree:"#2f6238",leafy:"#6f9438",snow:0},autumn:{grass:[.26,.2,.05],dry:[.42,.26,.075],far:[.2,.15,.08],tree:"#35593a",leafy:"#d0762a",snow:0},winter:{grass:[.62,.68,.76],dry:[.72,.75,.8],far:[.5,.57,.68],tree:"#3d6350",leafy:"#a88a63",snow:1}},jA=n=>n==="autumn"?"autumn":n==="winter"?"winter":"summer",Ii=-9.3,It={x:4,half:.95,near:-73.5,far:-97,y:-8.5},sr=[[-140,26],[-60,9],[-22,.6],[-10,-.55],[8,-.6],[18,-2.3],[34,-4.2],[56,-6],[82,-8.2],[98,-9.9],[120,-13],[172,-13],[190,-9],[214,-4.5],[260,1.5],[330,9],[430,18],[640,26]];function eC(n){const e=sr.length-1;if(n<=sr[0][0])return sr[0][1];if(n>=sr[e][0])return sr[e][1];let t=0;for(;n>sr[t+1][0];)t+=1;const[i,r]=sr[t],[s,o]=sr[t+1],[a,l]=sr[Math.max(0,t-1)],[c,u]=sr[Math.min(e,t+2)],h=s-i,f=t===0?(o-r)/h:(o-l)/(s-a),p=t+1===e?(o-r)/h:(u-r)/(c-i),g=(n-i)/h,y=g*g,v=y*g;return(2*v-3*y+1)*r+(v-2*y+g)*h*f+(-2*v+3*y)*o+(v-y)*h*p}function jn(n,e){const t=Math.hypot(n,e),i=Xt(30,90,-e)*((vs(n*.014+5,3.3,2)-.5)*34+n*n/900);let r=eC(-e+i);return r+=Xt(70,330,Math.abs(n))*46*Xt(-60,40,-e),r+=(vs(n*.05+40,e*.05+11,3)-.5)*2.4*Xt(11,46,t)*(1-Xt(130,170,-e)*.4),r+=(vs(n*.011+9,e*.011+31,4)-.5)*34*Xt(185,330,t),r}function bp(n,e){if(e>-6||e<It.near)return 0;const t=Xt(-6,It.near+2,e),i=Gt(8.2,It.x,t)+Math.sin(e*.09)*3.2*Math.sin(Math.PI*t);return 1-Xt(.5,1.5,Math.abs(n-i)+(as(n*1.3,e*1.3)-.5)*.6)}const Ir={x:0,y:1.6,z:0},Wt={left:-.4575,right:.4575,low:-.25,high:.36},tC=1/(Wt.right-Wt.left),eh=["tree","cloud","mountain","cabin","flowers","glow"],ny=(n,e,t)=>(eh.indexOf(n)+1)*7919+Math.round(e*4093)*131+Math.round(t*4093),Rv=(n,e)=>((n-Ir.y)/e-Wt.low)/(Wt.high-Wt.low);function nC(n,e,t){for(let i=15;i<330;i+=i<60?.75:2){const r=jn(n*i,-i);if(Ir.y+e*i<=r&&r>Ii+.25)return i}return t}function iC(n,e,t){const i=Jt(ny(n,e,t)),r=Gt(Wt.left,Wt.right,e),s=Gt(Wt.low,Wt.high,t);if(n==="cloud"){const u=Math.max(.05,s),h=380+i()*50;return{x:r*h,y:Ir.y+u*h,z:-h,size:30+i()*22,depth:h,u:e,v:(u-Wt.low)/(Wt.high-Wt.low)}}if(n==="mountain"){const u=500+i()*60,h=Tt(s,.09,.28);return{x:r*u,y:-4,z:-u,size:h*u+5.6,depth:u,u:e,v:Rv(-4,u)}}if(n==="glow"){const u=Math.max(.03,s<0?-s*1.4:s);return{x:r,y:u,z:-1,size:.2+i()*.12,depth:999,u:e,v:(u-Wt.low)/(Wt.high-Wt.low)}}let o=nC(r,Math.min(s,n==="tree"?s:-.045),0),a=n==="tree"?5.2+i()*3.6:n==="cabin"?3.4:1;if(o===0){for(o=n==="tree"?30+i()*26:74;jn(r*o,-o)<Ii+.4;)o-=2;n==="tree"&&(a=Tt(Ir.y+s*o-jn(r*o,-o),6,19))}else a*=1+Math.max(0,o-40)/130;const l=r*o,c=jn(l,-o);return{x:l,y:c,z:-o,size:a,depth:o,u:e,v:Rv(c,o)}}const ks={tree:230,cloud:24,mountain:8,cabin:5,flowers:44,glow:ls},Yr=24,Nf=n=>{const e=Tt(n,0,1)-1;return 1+2.2*e*e*e+1.2*e*e};function rC(){const n=[],e=(t,i)=>{const r=t.getAttribute("position").count,s=new Float32Array(r*3);for(let a=0;a<r;a+=1)s.set(i,a*3);t.setAttribute("color",new hn(s,3));const o=new Float32Array(r*3);for(let a=0;a<r;a+=1)o.set([0,.86,.5],a*3);t.setAttribute("normal",new hn(o,3)),n.push(t)};for(let t=0;t<7;t+=1)for(const i of[0,Math.PI]){const r=new fa(.3,8).rotateY(i).scale(.56,1,1).translate(0,.36,0).rotateX(.3);e(r.rotateZ(t/7*Math.PI*2).rotateX(-.75).translate(0,1.5,.04),t%2?[1,1,1]:[.86,.86,.9])}return e(new Nt(.15,8,6).scale(1,1,.6).rotateX(-.75).translate(0,1.53,.06),[.42,.24,.07]),Eh(n,!1)}class sC{constructor(e,t,i){this.kit=e,this.scene=t,this.things=[],this.evergreens=[],this.leafies=[],this.clouds=[],this.mountains=[],this.cabins=[],this.patches=[],this.glows=[],this.matrix=new Rt,this.spin=new dr,this.euler=new Ei,this.at=new U,this.scale=new U,this.tone=new Ge,this.snow=0,this.settled=0;const r=(a,l,c)=>{const u=new pu(a,l,c);return u.instanceMatrix.setUsage(rl),u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,u.count=0,t.add(u),u};this.evergreenMesh=r(i.evergreen,i.foliage,ks.tree),this.evergreenTrunk=r(i.trunk,i.bark,ks.tree),this.leafyMesh=r(i.leafy,i.foliage,ks.tree),this.leafyTrunk=r(i.stem,i.bark,ks.tree);const s=at(Ui(e,71,.3),{roughness:.7,bump:.6,vertexColors:!0});this.flowerMesh=r(rC(),s,ks.flowers*Yr);const o=at(Ui(e,72,1.4),{roughness:.9,bump:.6,tint:6130234});this.stalkMesh=r(new Et(.035,.05,1.5,5).translate(0,.75,0),o,ks.flowers*Yr),this.stalkMesh.castShadow=!1,this.flowerMesh.castShadow=!1,this.cloudMaps=[3,14,25,36,47].map(a=>XA(e,a)),this.smokeMap=WA(e),this.rock=at(Ui(e,23,.9),{roughness:.96,bump:2.2,vertexColors:!0}),this.rock.fog=!1,this.rock.transparent=!0,this.timber=Cr(e,55,[.86,.8,.72],.6),this.shingle=at(Cr(e,56,[.3,.23,.18],.9),{roughness:.95,bump:3}),this.chimney=at(K0(e,57),{roughness:.95,bump:2})}count(e){return this.things.filter(t=>t.kind===e).length}setSnow(e){this.snow=e}clear(){this.things.length=0,this.evergreens=[],this.leafies=[],this.patches=[],this.glows=[];for(const e of this.clouds)this.scene.remove(e.mesh),e.mesh.material.dispose(),e.mesh.geometry.dispose();for(const e of this.mountains)this.scene.remove(e.mesh),e.mesh.geometry.dispose();for(const e of this.cabins)this.scene.remove(e.group),e.wall.dispose(),e.glass.dispose();this.clouds=[],this.mountains=[],this.cabins=[];for(const e of[this.evergreenMesh,this.evergreenTrunk,this.leafyMesh,this.leafyTrunk,this.flowerMesh,this.stalkMesh])e.count=0;for(const e of yi.uGlowTone.value)e.set(0,0,0)}nearest(e,t,i,r){let s=null,o=r;for(const a of this.things){if(a.kind!==e)continue;const l=Math.hypot((a.place.u-t)*1.5,a.place.v-i);l<o&&(o=l,s=a)}return s}add(e,t=!1){this.things.push(e);const i=t?9:0,r=Jt(e.seed);if(e.kind==="tree"){const s=e.leafy?this.leafies:this.evergreens;s.push({thing:e,age:i,slot:s.length,turn:r()*6.3,lean:(r()-.5)*.06})}else if(e.kind==="flowers")this.patches.push({thing:e,age:i,slot:this.patches.length});else if(e.kind==="cloud"){const s=new ha({map:this.cloudMaps[e.seed%this.cloudMaps.length],transparent:!0,depthWrite:!1,fog:!1}),o=new ht(new ei(2.7,1.35),s);o.position.set(e.place.x,e.place.y,e.place.z),o.lookAt(Ir.x,Ir.y,Ir.z),o.renderOrder=-2,this.scene.add(o),this.clouds.push({thing:e,age:i,mesh:o})}else if(e.kind==="mountain"){const s=new ht(this.range(e),this.rock);s.position.set(e.place.x,e.place.y,e.place.z),s.renderOrder=-6,this.scene.add(s),this.mountains.push({thing:e,age:i,mesh:s})}else e.kind==="cabin"?this.cabins.push(this.lodge(e,i)):this.glows.push({thing:e,age:i});this.repaint()}recoat(e,t){e.tone.lerp(t,.55),e.coat=Math.min(1.5,e.coat*1.1);for(const i of this.mountains)i.thing===e&&(i.mesh.geometry.dispose(),i.mesh.geometry=this.range(e));for(const i of this.cabins)i.thing===e&&i.wall.color.copy(e.tone);for(const i of[this.evergreens,this.leafies])for(const r of i)r.thing===e&&(r.age=Math.min(r.age,.75));this.repaint()}repaint(){for(const[e,t]of[[this.evergreens,this.evergreenMesh],[this.leafies,this.leafyMesh]]){for(const i of e)this.tone.copy(i.thing.tone),this.snow>0&&this.tone.lerp(new Ge(.85,.9,1),.28*this.snow),t.setColorAt(i.slot,this.tone.multiplyScalar(1.12));t.instanceColor&&(t.instanceColor.needsUpdate=!0)}for(const e of this.patches){const t=Jt(e.thing.seed+1);for(let i=0;i<Yr;i+=1)this.tone.copy(e.thing.tone).lerp(new Ge(1,1,1),t()*.3).multiplyScalar(.75+t()*.6),this.flowerMesh.setColorAt(e.slot*Yr+i,this.tone)}this.flowerMesh.instanceColor&&(this.flowerMesh.instanceColor.needsUpdate=!0)}range(e){const r=e.place.size*e.coat,s=r*1.3,o=Jt(e.seed),a=o()*90,l=(o()-.5)*.3,c=new ei(2,1.1,64,30).rotateX(-Math.PI/2),u=c.getAttribute("position"),h=c.getAttribute("uv"),f=new Float32Array(u.count*4);for(let y=0;y<u.count;y+=1){const v=u.getX(y),d=u.getZ(y),m=Math.min(1,Math.hypot(v-l*(1-Math.abs(v)),d*1.75)),x=1-Math.abs(vs(v*3.2+a,d*3.2+a,4)*2-1),M=.5*Math.max(0,1-Math.hypot(v-.45*Math.sign(l+.001),d*2)*2.1);let E=Math.pow(1-m,1.16)*(1-.42*(1-x)*Xt(0,.3,m))+M*.5*m;E+=(vs(v*9+a,d*9,3)-.5)*.09*Xt(.02,.2,m)*(1-m),u.setXYZ(y,v*s,E*r,d*s),h.setXY(y,v*3,d*3)}c.computeVertexNormals();const p=c.getAttribute("normal"),g=new Ge(.93,.95,1).lerp(e.tone,.1);for(let y=0;y<u.count;y+=1){const v=u.getY(y)/r,d=vs(u.getX(y)*.05+a,u.getZ(y)*.05,3),m=Xt(.46,.64,v+(d-.5)*.6+this.snow*.25)*Xt(.4,.62,p.getY(y)+.12);this.tone.copy(e.tone).multiplyScalar(.62+d*.6).lerp(g,m),f.set([this.tone.r,this.tone.g,this.tone.b,Xt(.02,.42,v)*.92],y*4)}return c.setAttribute("color",new hn(f,4)),c}lodge(e,t){const i=new Pt,r=at(this.timber,{roughness:.85,bump:2});r.color.copy(e.tone);const s=new Hn({color:2827552,emissive:16754250,emissiveIntensity:.4,roughness:.3,bumpMap:this.timber.bump}),o=new _n;for(let l=0;l<8;l+=1){const c=.16+l*.26;for(const u of[-1.5,1.5])o.add(r,qi(5.3,.16,.5,8),0,c,u);for(const u of[-2.4,2.4])o.add(r,qi(3.5,.16,.5,8),u,c+.1,0,0,Math.PI/2,0)}for(let l=0;l<5;l+=1)for(const c of[-2.4,2.4])o.add(r,qi(3-l*.6,.16,.5,8),c,2.24+l*.25,0,0,Math.PI/2,0);for(const l of[-1,1])o.add(this.shingle,Je(6,.14,2.4,.4),0,2.72,l*.98,l*.69,0,0);o.add(this.chimney,Je(.75,2.4,.7,.5),1.4,2.9,-.5),o.add(this.shingle,Je(.95,1.75,.12,.5),0,.9,1.66);for(const l of[-1.45,1.45])o.add(s,Je(.95,.8,.1,.5),l,1.25,1.65);o.build(i),i.position.set(e.place.x,e.place.y-.12,e.place.z),i.rotation.y=Math.atan2(-e.place.x,-e.place.z)+(Jt(e.seed)()-.5)*.7;const a=Array.from({length:7},()=>{const l=new Fw(new E1({map:this.smokeMap,color:14341842,transparent:!0,opacity:.2,depthWrite:!1}));return i.add(l),l});return this.scene.add(i),{thing:e,age:t,group:i,wall:r,glass:s,smoke:a}}resolve(e,t){for(const i of[this.evergreens,this.leafies])for(const r of i){const s=t+.05*r.thing.place.size,o=e.x-r.thing.place.x,a=e.z-r.thing.place.z,l=Math.hypot(o,a);l<s&&l>.001&&(e.x+=o/l*(s-l),e.z+=a/l*(s-l))}for(const i of this.cabins){const r=3*i.group.scale.x+t,s=e.x-i.group.position.x,o=e.z-i.group.position.z,a=Math.hypot(s,o);a<r&&a>.001&&(e.x+=s/a*(r-a),e.z+=o/a*(r-a))}}update(e,t,i,r){const s=r?.3:1;for(const[a,l,c]of[[this.evergreens,this.evergreenMesh,this.evergreenTrunk],[this.leafies,this.leafyMesh,this.leafyTrunk]]){l.count=a.length,c.count=a.length;for(const u of a){u.age+=e;const h=u.thing.place,f=Math.max(.001,Nf(u.age/1.7))*h.size*u.thing.coat,p=(Math.sin(t*.9+h.x*.12)+Math.sin(t*1.7+h.z*.2)*.5)*.013*s;this.euler.set(p*.6,u.turn,u.lean+p),this.spin.setFromEuler(this.euler),this.matrix.compose(this.at.set(h.x,h.y-.12,h.z),this.spin,this.scale.setScalar(f)),l.setMatrixAt(u.slot,this.matrix),c.setMatrixAt(u.slot,this.matrix)}l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0}this.flowerMesh.count=this.patches.length*Yr,this.stalkMesh.count=this.flowerMesh.count;let o=!1;for(const a of this.patches){if(a.age>3&&this.settled===this.patches.length)continue;o=!0,a.age+=e;const l=Jt(a.thing.seed),c=a.thing.place,u=.2*(1+c.depth/42)*a.thing.coat;for(let h=0;h<Yr;h+=1){const f=l()*Math.PI*2,p=Math.sqrt(l())*(2.2+c.depth*.03),g=c.x+Math.cos(f)*p,y=c.z+Math.sin(f)*p,v=Math.max(.001,Nf((a.age-h*.04)/.9))*u*(.7+l()*.6);this.spin.setFromAxisAngle(this.at.set(0,1,0),Math.sin(f*5)*.8),this.matrix.compose(this.at.set(g,jn(g,y)+.05,y),this.spin,this.scale.setScalar(v)),this.flowerMesh.setMatrixAt(a.slot*Yr+h,this.matrix),this.stalkMesh.setMatrixAt(a.slot*Yr+h,this.matrix)}}o&&(this.flowerMesh.instanceMatrix.needsUpdate=!0,this.stalkMesh.instanceMatrix.needsUpdate=!0,this.settled=this.patches.length);for(const a of this.clouds){a.age+=e;const l=a.thing.place,c=l.size*a.thing.coat*(.55+.45*Xt(0,2.4,a.age));a.mesh.scale.set(c,c,1),a.mesh.position.x=l.x+Math.sin(t*.02+a.thing.seed)*9-Math.sin(a.thing.seed)*9*Math.max(0,1-a.age*.1),a.mesh.material.opacity=Xt(0,2,a.age)*.96,this.tone.copy(a.thing.tone).lerp(new Ge(1,1,1),.3),a.mesh.material.color.copy(i.sun).lerp(i.horizon,.45).multiplyScalar(.35+i.strength*.25).multiply(this.tone)}for(const a of this.mountains){a.age+=e;const l=Math.max(.01,1-Math.pow(1-Tt(a.age/2.6,0,1),3));a.mesh.scale.set(.7+l*.3,l,1)}this.rock.emissive.copy(i.horizon).multiplyScalar(.2*(.4+i.fill));for(const a of this.cabins)a.age+=e,a.group.scale.setScalar(Math.max(.01,Nf(a.age/1.6))*(a.thing.place.size/3.4)*a.thing.coat),a.glass.emissiveIntensity=.5+i.dusk*2.6,a.smoke.forEach((l,c)=>{const u=(t*.11+c/a.smoke.length)%1;l.position.set(1.4+u*u*2.6,4.2+u*4.4,-.5+Math.sin(u*5+c)*.3),l.scale.setScalar(.7+u*2.5),l.material.opacity=Math.sin(Math.min(1,u*1.1)*Math.PI)*.34*Xt(1,3,a.age)});this.glows.forEach((a,l)=>{a.age+=e;const c=a.thing.place;yi.uGlowDir.value[l].set(c.x,c.y,-1).normalize(),yi.uGlowSize.value[l]=c.size*a.thing.coat*1.15;const u=Xt(0,2.4,a.age)*(.45+i.strength*.2);yi.uGlowTone.value[l].set(a.thing.tone.r,a.thing.tone.g,a.thing.tone.b).lerp(new U(1,1,1),.12).multiplyScalar(u)})}}const Da='ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',Pv="#f6ead2",Lv="rgba(33, 22, 14, 0.72)";function Iv(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath()}function Nv(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function oC(n,e,t){const i=n.getContext("2d");if(!i)return;i.clearRect(0,0,n.width,n.height);const{free:r,shape:s}=e,o=e.width/2,a=e.height/2,l=t.live?11:4;i.lineWidth=4,i.strokeStyle="rgba(20, 14, 8, 0.45)",i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.stroke(),i.lineWidth=2,i.strokeStyle=t.live?"#fff6e2":"rgba(255, 246, 226, 0.75)",i.stroke(),t.wet&&(i.fillStyle=t.wet,i.beginPath(),i.arc(o,a,5,0,Math.PI*2),i.fill()),t.hold>0&&(i.lineWidth=5,i.strokeStyle="#ffc46b",i.beginPath(),i.arc(o,a,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.hold)),i.stroke());const c=s==="wide"?20:12,u=r.right-r.left-c*2,h=r.bottom-r.top;if(u<90||h<40)return;i.textBaseline="middle";const f=s==="wide",p=f?58:48;i.font=`600 ${f?16:15}px ${Da}`;const g=i.measureText(t.tool).width;i.font=`400 14px ${Da}`;const y=i.measureText(t.paints).width,v=Math.min(u,p+Math.max(g,y)+18),d=r.left+c,m=f?r.bottom-p-10:r.top+8;let x=-1;if(h>p+16){x=m+p,i.fillStyle=Lv,Iv(i,d,m,v,p,12),i.fill();const A=d+p/2,R=m+p/2,B=p/2-9;i.fillStyle=t.mix,i.beginPath(),i.arc(A,R,B,0,Math.PI*2),i.fill();let D=-Math.PI/2;i.lineWidth=4;for(const C of t.parts){const O=D+C.share*Math.PI*2;i.strokeStyle=C.tone,i.beginPath(),i.arc(A,R,B+3,D,O),i.stroke(),D=O}i.save(),i.beginPath(),i.rect(d,m,v-6,p),i.clip(),i.fillStyle=Pv,i.textAlign="left",i.font=`600 ${f?16:15}px ${Da}`,i.fillText(t.tool,d+p+2,m+p*.34),i.font=`400 14px ${Da}`,i.fillText(t.paints,d+p+2,m+p*.69),i.restore()}if(!t.prompt)return;i.font=`500 ${f?16:15}px ${Da}`;const M=[t.prompt];if(i.measureText(t.prompt).width>u-24){const A=t.prompt.lastIndexOf(" ",Math.ceil(t.prompt.length*.56));M[0]=t.prompt.slice(0,A),M.push(t.prompt.slice(A+1))}const E=Math.min(u,Math.max(...M.map(A=>i.measureText(A).width))+24),w=12+M.length*20,_=Math.max(r.left+c,Math.min(r.right-c-E,o-E/2));let S=a+28;S+w>r.bottom-6&&(S=a-28-w),!(S<r.top+4||(x>0&&_<d+v+8&&S<x+6&&S+w>m-6&&(S=f?m-w-8:x+8),S+w>r.bottom))&&(i.fillStyle=Lv,Iv(i,_,S,E,w,10),i.fill(),i.fillStyle=Pv,i.textAlign="center",M.forEach((A,R)=>i.fillText(A,_+E/2,S+17+R*20)))}function J0(n,e,t,i,r){return{kind:n,tone:i.clone(),place:iC(n,e,t),seed:ny(n,e,t),coat:1,leafy:r}}function Q0(n){return n.r>n.g*.92}const Eo=1024,aC=683;function lC(n,e){const r=n.canvas2d(256,171),s=ui(r),o=s.createImageData(256,171),a=ju[e];for(let l=0;l<256;l+=1){const c=Gt(Wt.left,Wt.right,(l+.5)/256);let u=171;for(let h=14;h<620&&u>0;h*=1.012){const f=c*h,p=jn(f,-h),g=p<Ii,v=(Math.max(p,Ii)-Ir.y)/h,d=Math.round((1-(v-Wt.low)/(Wt.high-Wt.low))*171);if(d>=u)continue;const m=1-Math.exp(-Math.pow(h*.0026,1.5)),x=Tt(as(f*.06,h*.06)*1.5-.35,0,1),M=Tt((h-90)/180,0,1),E=bp(f,-h),w=[0,1,2].map(S=>{let L=Gt(Gt(a.grass[S],a.dry[S],x),a.far[S],M);return L=Gt(L,[.36,.27,.16][S],E*.8),g&&(L=[.2,.33,.45][S]*(.8+as(f*.03,h*.3)*.5)),Gt(L,[.62,.72,.84][S],m)}),_=new Ge(w[0],w[1],w[2]).convertLinearToSRGB();for(let S=Math.max(0,d);S<u;S+=1){const L=(S*256+l)*4;o.data[L]=_.r*255,o.data[L+1]=_.g*255,o.data[L+2]=_.b*255,o.data[L+3]=255}u=Math.max(0,d)}}return s.putImageData(o,0,0),r}class Df{constructor(e,t){this.kit=e,this.season="",this.w=Math.round(Eo*t),this.h=Math.round(aC*t),this.px=this.w*tC,this.canvas=e.canvas2d(this.w,this.h),this.ctx=ui(this.canvas),this.base=e.canvas2d(this.w,this.h),this.sky=e.canvas2d(this.w,this.h),this.land=e.canvas2d(this.w,this.h),this.texture=Or(this.canvas,!1,!0)}prepare(e){if(this.season===e)return;this.season=e;const{w:t,h:i}=this,r=lC(this.kit,e),s=Jt(77),o=ui(this.sky),a=o.createLinearGradient(0,0,0,i*.68),l=e==="winter"?"#8fb0d0":e==="autumn"?"#7fa8c6":"#6fa4d2";a.addColorStop(0,l),a.addColorStop(.6,"#bcd6e4"),a.addColorStop(1,e==="autumn"?"#f6e2bd":"#f4ead2"),o.fillStyle=a,o.fillRect(0,0,t,i);for(let h=0;h<420;h+=1){const f=s()*t,p=s()*i*.66,g=(s()<.5?.5:-.5)+(s()-.5)*.5,y=(30+s()*60)*(t/Eo);o.strokeStyle=s()<.5?"rgba(255, 255, 255, 0.07)":"rgba(70, 120, 170, 0.055)",o.lineWidth=(8+s()*18)*(t/Eo),o.lineCap="round",o.beginPath(),o.moveTo(f,p),o.lineTo(f+Math.cos(g)*y,p+Math.sin(g)*y),o.stroke()}const c=ui(this.land);c.clearRect(0,0,t,i),c.drawImage(r,0,0,t,i);const u=ui(r).getImageData(0,0,r.width,r.height);for(let h=0;h<5200;h+=1){const f=s(),p=.5+s()*.5,g=Math.min(r.width-1,Math.floor(f*r.width)),v=(Math.min(r.height-1,Math.floor(p*r.height))*r.width+g)*4;if(u.data[v+3]===0)continue;const d=Tt((p-.6)/.4,0,1),m=.84+s()*.34,x=(5+s()*12+d*26)*(t/Eo),M=u.data[v+2]>u.data[v]*1.25&&p>.62&&p<.86;c.strokeStyle=`rgba(${Math.min(255,Math.round(u.data[v]*m))}, ${Math.min(255,Math.round(u.data[v+1]*m))}, ${Math.min(255,Math.round(u.data[v+2]*m))}, 0.6)`,c.lineWidth=(1+d*3.4+s()*1.6)*(t/Eo),c.lineCap="round",c.beginPath(),c.moveTo(f*t-x/2,p*i),c.lineTo(f*t+x/2,p*i+(M?0:(s()-.6)*x*.35)),c.stroke()}}redraw(e,t,i){this.prepare(t);const{ctx:r,w:s,h:o}=this;r.globalAlpha=1,r.drawImage(this.sky,0,0);const a=.5*(1-Tt(i,0,1));r.fillStyle=`rgba(246, 240, 226, ${a})`,r.fillRect(0,0,s,o);const l=e.slice().sort((c,u)=>u.place.depth-c.place.depth);for(const c of l)c.kind==="glow"&&this.glow(c);for(const c of l)c.kind==="mountain"&&this.mountain(c);for(const c of l)c.kind==="cloud"&&this.cloud(c);if(r.drawImage(this.land,0,0),a>.01){const c=ui(this.base);c.globalCompositeOperation="copy",c.drawImage(this.land,0,0),c.globalCompositeOperation="source-in",c.fillStyle=`rgba(246, 240, 226, ${a})`,c.fillRect(0,0,s,o),r.drawImage(this.base,0,0)}for(const c of l)c.place.depth>170&&c.place.depth<360&&this.reflection(c);for(const c of l)c.kind==="tree"?c.leafy?this.leafy(c):this.evergreen(c):c.kind==="cabin"?this.cabin(c):c.kind==="flowers"&&this.flowers(c);this.texture.needsUpdate=!0}at(e){return{x:e.place.u*this.w,y:(1-e.place.v)*this.h,s:e.place.size*e.coat/e.place.depth*this.px}}glow(e){const{ctx:t}=this,{x:i,y:r}=this.at(e),s=e.place.size*e.coat*this.px*1.5,o=t.createRadialGradient(i,r,0,i,r,s);o.addColorStop(0,Zt(e.tone,.2,.8)),o.addColorStop(.45,Zt(e.tone,.15,.42)),o.addColorStop(1,Zt(e.tone,.15,0)),t.save(),t.translate(0,r*.45),t.scale(1,.55),t.fillStyle=o,t.fillRect(i-s,r-s,s*2,s*2),t.restore()}mountain(e){const{ctx:t}=this,{x:i,y:r,s}=this.at(e),o=Jt(e.seed),a=s*(1.05+o()*.35),l=i+(o()-.5)*s*.2,c=[],u=[],h=9;for(let p=0;p<=h;p+=1){const g=p/h,y=p===0?0:(o()-.5)*s*.09,v=p===0?0:(o()-.5)*s*.09;c.push([Gt(l,i-a,Math.pow(g,.86))+y,r-s+s*g+y*.4]),u.push([Gt(l,i+a,Math.pow(g,.86))+v,r-s+s*g+v*.4])}const f=t.createLinearGradient(0,r-s,0,r);f.addColorStop(0,Zt(e.tone,-.42,1)),f.addColorStop(.55,Zt(e.tone,-.12,.95)),f.addColorStop(1,Zt(e.tone,.62,.35)),t.fillStyle=f,t.beginPath(),c.forEach(([p,g],y)=>{y===0?t.moveTo(p,g):t.lineTo(p,g)});for(let p=h;p>=0;p-=1)t.lineTo(u[p][0],u[p][1]);t.closePath(),t.fill(),t.save(),t.clip();for(let p=0;p<130;p+=1){const g=Math.pow(o(),1.2)*.8,y=o()<.62,v=a*Math.pow(g,.86),d=l+(y?o()*v*.92:-o()*v*.85),m=r-s+s*g,x=s*(.05+o()*.13)*(1.1-g*.5),M=y?.8+o()*.35:2+o()*.4;t.strokeStyle=y?Zt(e.tone,.9-g*.3,.66-g*.45):Zt(e.tone,.34,.42-g*.3),t.lineWidth=s*(.006+o()*.022),t.lineCap="butt",t.beginPath(),t.moveTo(d,m),t.lineTo(d+Math.cos(M)*x,m+Math.sin(M)*x),t.stroke()}t.restore()}cloud(e){const{ctx:t}=this,{x:i,y:r,s}=this.at(e),o=Jt(e.seed),a=s*1.35,l=(u,h,f,p,g)=>{const y=t.createRadialGradient(u,h,0,u,h,f);y.addColorStop(0,Zt(e.tone,p,g)),y.addColorStop(.6,Zt(e.tone,p,g*.5)),y.addColorStop(1,Zt(e.tone,p,0)),t.fillStyle=y,t.fillRect(u-f,h-f,f*2,f*2)},c=[];for(let u=0;u<15;u+=1){const h=o()*2-1;c.push([i+h*a,r-Math.sqrt(1-h*h)*s*.55*o(),s*(.2+(1-Math.abs(h))*.32)])}for(const[u,h,f]of c)l(u,h+f*.3,f*1.15,-.14,.42);for(const[u,h,f]of c)l(u,h,f,.38,.6);for(const[u,h,f]of c)l(u+f*.25,h-f*.35,f*.6,.86,.8)}reflection(e){const{ctx:t}=this,{x:i,s:r}=this.at(e),s=(1-((Ii-Ir.y)/186-Wt.low)/(Wt.high-Wt.low))*this.h,o=Jt(e.seed+9);for(let a=0;a<9;a+=1){const l=a/9,c=r*(.16-l*.08)*(.7+o()*.6);t.strokeStyle=Zt(e.tone,-.1,.34*(1-l)),t.lineWidth=Math.max(1,r*.05),t.lineCap="round",t.beginPath(),t.moveTo(i-c+(o()-.5)*r*.06,s+l*r*.7),t.lineTo(i+c,s+l*r*.7),t.stroke()}}evergreen(e){const{ctx:t}=this,{x:i,y:r,s}=this.at(e),o=Jt(e.seed),a=s*(.2+o()*.05);t.lineCap="round",t.strokeStyle="rgba(58, 40, 28, 0.95)",t.lineWidth=Math.max(1,s*.035),t.beginPath(),t.moveTo(i,r+s*.02),t.lineTo(i,r-s*.9),t.stroke(),t.fillStyle=Zt(e.tone,-.6,.35),t.beginPath(),t.ellipse(i,r,a*1.1,s*.035,0,0,Math.PI*2),t.fill();const l=Math.round(Tt(s/9,6,15));for(let c=0;c<2;c+=1)for(let u=0;u<l;u+=1){const h=(u+.4)/l,f=a*(.06+Math.pow(h,.9))*(.85+o()*.3),p=r-s+s*.9*h;for(let g=-1;g<=1;g+=2){const y=2+Math.floor(h*3);for(let v=0;v<y;v+=1){if(c===1&&o()<(g>0?.25:.62))continue;const d=f*((v+1)/y);t.strokeStyle=c===0?Zt(e.tone,-.5+o()*.16,.95):Zt(e.tone,g>0?.12+o()*.22:-.08,.85),t.lineWidth=Math.max(.9,s/l*(c===0?.62:.3));const m=i+g*d*(c===0?.1:.4);t.beginPath(),t.moveTo(m,p-(c===1?s*.012:0)),t.quadraticCurveTo(i+g*d*.7,p+s*.004,i+g*d,p+s*(.03+o()*.035)),t.stroke()}}}}leafy(e){const{ctx:t}=this,{x:i,y:r,s}=this.at(e),o=Jt(e.seed);t.strokeStyle="rgba(84, 62, 46, 0.95)",t.lineCap="round";for(let l=0;l<4;l+=1)t.lineWidth=Math.max(.9,s*(l===0?.05:.02)),t.beginPath(),t.moveTo(i,r-(l===0?-s*.02:s*.25)),t.lineTo(i+(l===0?0:(l-2)*s*.17),r-s*(l===0?.5:.62)),t.stroke();t.fillStyle=Zt(e.tone,-.6,.32),t.beginPath(),t.ellipse(i,r,s*.26,s*.035,0,0,Math.PI*2),t.fill();const a=Math.round(Tt(s*.5,16,46));for(let l=0;l<3;l+=1)for(let c=0;c<a;c+=1){const u=o()*Math.PI*2,h=Math.sqrt(o())*(1-l*.12),f=i+Math.cos(u)*h*s*.29+l*s*.02,p=r-s*.64+Math.sin(u)*h*s*.33-l*s*.03;t.fillStyle=Zt(e.tone,[-.42,-.06,.32][l]+(o()-.5)*.2,[.9,.85,.8][l]),t.beginPath(),t.ellipse(f,p,s*[.075,.05,.03][l],s*[.05,.034,.02][l],o()*3,0,Math.PI*2),t.fill()}}cabin(e){const{ctx:t}=this,{x:i,y:r}=this.at(e),s=Math.max(20*(this.w/Eo),this.at(e).s),o=s*1.5,a=s*.55,l=Jt(e.seed);t.fillStyle="rgba(30, 30, 24, 0.3)",t.beginPath(),t.ellipse(i,r,o*.72,s*.08,0,0,Math.PI*2),t.fill(),t.fillStyle=Zt(e.tone,-.12,1),t.fillRect(i-o/2,r-a,o,a);for(let c=0;c<6;c+=1)t.strokeStyle=Zt(e.tone,c%2===0?.26:-.42,.75),t.lineWidth=Math.max(.8,a*.07),t.beginPath(),t.moveTo(i-o*.53,r-a*((c+.5)/6)),t.lineTo(i+o*.53,r-a*((c+.5)/6)+(l()-.5)*1.2),t.stroke();t.fillStyle="rgba(105, 98, 92, 1)",t.fillRect(i+o*.22,r-s*1.12,o*.12,s*.5),t.fillStyle=Zt(e.tone,-.62,1),t.beginPath(),t.moveTo(i-o*.62,r-a*.95),t.lineTo(i-o*.42,r-s),t.lineTo(i+o*.42,r-s),t.lineTo(i+o*.62,r-a*.95),t.closePath(),t.fill(),t.strokeStyle=Zt(e.tone,.55,.7),t.lineWidth=Math.max(1,s*.05),t.beginPath(),t.moveTo(i-o*.42,r-s),t.lineTo(i+o*.42,r-s),t.stroke(),t.fillStyle="rgba(58, 36, 24, 1)",t.fillRect(i-o*.08,r-a*.78,o*.17,a*.78),t.fillStyle="rgba(255, 214, 120, 1)",t.fillRect(i-o*.36,r-a*.68,o*.16,a*.34),t.fillRect(i+o*.22,r-a*.68,o*.16,a*.34);for(let c=0;c<5;c+=1)t.fillStyle=`rgba(240, 238, 236, ${.34-c*.055})`,t.beginPath(),t.arc(i+o*.28+c*s*.07,r-s*(1.2+c*.13),s*(.06+c*.03),0,Math.PI*2),t.fill()}flowers(e){const{ctx:t}=this,{x:i,y:r}=this.at(e),s=Jt(e.seed),o=3.4/e.place.depth*this.px*e.coat;for(let a=0;a<30;a+=1){const l=s()*Math.PI*2,c=Math.sqrt(s())*o,u=Math.max(1.1,o*(.03+s()*.05));t.fillStyle=Zt(e.tone,(s()-.35)*.7,.92),t.beginPath(),t.ellipse(i+Math.cos(l)*c,r+Math.sin(l)*c*.22-u,u,u*.8,0,0,Math.PI*2),t.fill()}}}const iy="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",Dv=23;function cC(n,e){const t=n.filter(c=>c.kind==="mountain"||c.kind==="cabin"||c.kind==="glow").slice(-9),i=n.filter(c=>c.kind!=="mountain"&&c.kind!=="cabin"&&c.kind!=="glow"),r=Dv-t.length,s=Math.max(1,i.length/r),o=t.slice();for(let c=0;c<i.length&&o.length<Dv;c+=s)o.push(i[Math.floor(c)]);let a=e==="winter"?"w":e==="autumn"?"a":"s";const l=c=>iy[Tt(Math.round(c),0,61)];for(const c of o){const u=c.tone.clone().convertLinearToSRGB(),h=Math.round(Tt(u.r,0,1)*14)*225+Math.round(Tt(u.g,0,1)*14)*15+Math.round(Tt(u.b,0,1)*14);a+=l(eh.indexOf(c.kind))+l(c.place.u*61)+l(c.place.v*61)+l(Math.floor(h/62))+l(h%62)}return a}function uC(n){const e=n.startsWith("w")?"winter":n.startsWith("a")?"autumn":"summer",t=[];for(let i=1;i+4<n.length;i+=5){const r=[0,1,2,3,4].map(a=>iy.indexOf(n.charAt(i+a)));if(r.some(a=>a<0)||r[0]>=eh.length)continue;const s=r[3]*62+r[4],o=new Ge().setRGB(Math.min(1,Math.floor(s/225)/14),Math.floor(s/15)%15/14,s%15/14,ai);t.push(J0(eh[r[0]],r[1]/61,r[2]/61,o,Q0(o)))}return{things:t,season:e}}const hC=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,fC=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ua=14;class dC{constructor(e){this.capacity=e,this.count=0,this.geometry=new Yt,this.uniforms={uScale:{value:600}},this.data=new Float32Array(e*Ua),this.position=new hn(new Float32Array(e*3),3).setUsage(rl),this.colour=new hn(new Float32Array(e*4),4).setUsage(rl),this.size=new hn(new Float32Array(e),1).setUsage(rl),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.colour),this.geometry.setAttribute("aSize",this.size),this.points=new C1(this.geometry,new Ln({vertexShader:hC,fragmentShader:fC,uniforms:this.uniforms,blending:El,depthWrite:!1,transparent:!0})),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){this.count>=this.capacity||(this.data.set([e.x,e.y,e.z,e.vx,e.vy,e.vz,e.life,e.life,e.size,e.r,e.g,e.b,e.lift??0,e.drag??0],this.count*Ua),this.count+=1)}burst(e,t,i,r,s,o,a,l,c){for(let u=0;u<r;u+=1){const h=Math.random()*Math.PI*2,f=Math.random()*2-1,p=Math.sqrt(1-f*f),g=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(h)*p*g,vy:f*g*.6+s*.25,vz:Math.sin(h)*p*g,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l.r,g:l.g,b:l.b,lift:c,drag:1.4})}}clear(){this.count=0}update(e,t,i){const r=this.data;let s=0;for(;s<this.count;){const o=s*Ua;if(r[o+6]-=e,r[o+6]<=0){this.count-=1,r.copyWithin(o,this.count*Ua,(this.count+1)*Ua);continue}const a=Math.max(0,1-r[o+13]*e);r[o+3]*=a,r[o+4]=r[o+4]*a+r[o+12]*e,r[o+5]*=a,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const l=r[o+6]/r[o+7];this.position.setXYZ(s,r[o],r[o+1],r[o+2]),this.colour.setXYZW(s,r[o+9],r[o+10],r[o+11],Math.min(1,l*2.5)*Math.min(1,(1-l)*8)),this.size.setX(s,r[o+8]*(.6+.4*l)),s+=1}this.geometry.setDrawRange(0,this.count),this.position.needsUpdate=!0,this.colour.needsUpdate=!0,this.size.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}}function vu(n){return n.map(([e,t,i,r])=>{const s=new Ge(r);return J0(e,t,Math.min(.92,i*1.12),s,Q0(s))})}const pC=[["glow",.66,.46,"#f2c08a"],["mountain",.62,.8,"#6d7690"],["mountain",.36,.68,"#7c849c"],["cloud",.24,.84,"#f5efe6"],["cloud",.86,.74,"#f6e6da"],["tree",.2,.33,"#4a7050"],["tree",.27,.34,"#4a7050"],["tree",.33,.33,"#557a55"],["tree",.74,.33,"#4a7050"],["tree",.8,.34,"#557a55"],["tree",.88,.33,"#c98a3a"],["cabin",.7,.19,"#8a5a34"],["tree",.8,.16,"#3a6440"],["tree",.87,.14,"#2f5a36"],["flowers",.46,.12,"#e7c24a"],["tree",.1,.1,"#2f5a36"],["tree",.2,.06,"#28502f"],["flowers",.62,.08,"#d9668a"],["tree",.04,.04,"#24482b"],["tree",.95,.05,"#28502f"]],mC=[["glow",.4,.5,"#f08a4a"],["glow",.8,.62,"#b86a9a"],["mountain",.3,.72,"#6a5a78"],["mountain",.78,.66,"#7a6684"],["cloud",.6,.82,"#f2b48a"],["tree",.14,.33,"#3a4a4a"],["tree",.22,.34,"#3a4a4a"],["tree",.68,.33,"#3a4a4a"],["tree",.86,.12,"#2a3d38"],["tree",.93,.06,"#24342f"],["tree",.08,.08,"#24342f"]],gC=[["mountain",.52,.86,"#7486a2"],["cloud",.2,.78,"#ffffff"],["cloud",.86,.86,"#ffffff"],["tree",.1,.33,"#d08a2c"],["tree",.18,.34,"#c25a24"],["tree",.27,.33,"#dca23a"],["tree",.7,.33,"#c8702a"],["tree",.8,.34,"#e0a83c"],["cabin",.3,.16,"#6a4630"],["tree",.16,.12,"#c25a24"],["tree",.9,.08,"#d98a2c"],["tree",.8,.13,"#456a3a"],["flowers",.55,.08,"#e7c24a"]],vC=[["cloud",.42,.7,"#f0f2f6"],["cloud",.7,.88,"#ffffff"],["tree",.5,.33,"#4a7050"],["tree",.56,.34,"#4a7050"],["tree",.64,.33,"#4a7050"],["tree",.18,.74,"#2c5a3a"],["tree",.3,.6,"#35663f"],["tree",.88,.68,"#2c5a3a"],["cabin",.62,.15,"#9a6a40"],["flowers",.4,.1,"#ffffff"],["flowers",.52,.06,"#d8506a"]],Uv=()=>vu(pC),_C=()=>[vu(mC),vu(gC),vu(vC)];function xC(n){const e=at(Vn(n,121,4,24),{roughness:.4,bump:.6,tint:11036204}),t=at(Ui(n,122,.7),{roughness:.95,bump:3,tint:6176806}),i=new Nt(.03,14,10).scale(1,1.25,1).translate(0,.03,0),r=new Nt(.034,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,.75,1).translate(0,.042,0),s=new Et(.004,.006,.02,6).translate(0,.074,0);return()=>{const o=new Pt;for(const[a,l]of[[i,e],[r,t],[s,t]]){const c=new ht(a,l);c.castShadow=!0,o.add(c)}return o}}function yC(n,e,t,i){const r=at(Ui(n,123,1.3),{roughness:.95,bump:3,tint:11033132}),s=at(Ui(n,124,1.3),{roughness:.95,bump:2,tint:15522237}),o=at(Vn(n,125,5,5),{roughness:.12,bump:.1,tint:1511436}),a=new Pt;a.position.copy(t),e.add(a);const l=new Pt;a.add(l);const c=new _n;c.add(r,new Nt(.062,18,14).scale(.9,1.25,1),0,.085,0),c.add(r,new Nt(.046,16,12).scale(.95,1.15,.95),0,.142,.016),c.add(s,new Nt(.05,16,12).scale(.72,1.25,.6),0,.1,.037);for(const _ of[-1,1])c.add(r,new Nt(.036,12,10).scale(.62,1,1.15),_*.047,.05,.012),c.add(r,new $i(.0105,.036,4,8).rotateX(Math.PI/2),_*.036,.011,.05);c.build(l);const u=new Pt;u.position.set(0,.132,.04);const h=new _n;for(const _ of[-1,1])h.add(r,new $i(.0088,.036,4,8),_*.022,-.004,.016,1.15,_*-.35,0);h.build(u),l.add(u);const f=i();f.position.set(0,-.022,.042),f.scale.setScalar(.72),f.visible=!1,u.add(f);const p=new Pt;p.position.set(0,.198,.032),l.add(p);const g=new _n;g.add(r,new Nt(.0385,18,14).scale(.95,.92,1.12)),g.add(r,new Nt(.021,12,10).scale(1,.85,1.2),0,-.01,.034),g.add(s,new Nt(.018,12,10).scale(1.15,.7,1),0,-.02,.032),g.add(o,new Nt(.0052,8,6),0,-.004,.06);for(const _ of[-1,1])g.add(o,new Nt(.0082,12,10),_*.0285,.008,.021),g.add(r,new Gl(.0125,.037,8).scale(1,1,.55),_*.0215,.043,-.006,-.1,0,_*-.24);g.build(p);const y=[];let v=l;for(let _=0;_<9;_+=1){const S=new Pt;S.position.set(0,_===0?.04:.032,_===0?-.05:0);const L=_/8,A=new ht(Ar(.026+Math.sin(Math.min(1,L*.85+.12)*Math.PI)*.032,2,.28,_*2.2).scale(.95,1.15,.8),r);A.position.y=.018,A.castShadow=!0,S.add(A),v.add(S),v=S,y.push(S)}let d=0,m=9,x=0,M=0,E=0,w=1;return{at:t.clone().add(new U(0,.14,0)),feed(){d=7,m=0},get eating(){return d>0},update(_,S,L,A,R){d=Math.max(0,d-_),m+=_,w-=_,w<0&&(w=1.2+Math.random()*2.6,E=(Math.random()-.5)*1.5);const B=Math.hypot(L.x-t.x,L.z-t.z),D=B<4.5,C=D?Tt(Math.atan2(L.x-t.x,L.z-t.z),-1.3,1.3):-.5;M+=(C*.75-M)*Math.min(1,_*3),a.rotation.y=M,x+=((A&&B<3.2&&d<=0?1:0)-x)*Math.min(1,_*5);const O=m<.9?Math.abs(Math.sin(m/.9*Math.PI*2))*.075*(1-m/1.4):0;a.position.y=t.y+(R?O*.3:O),l.rotation.x=.2-x*.26-(d>0?.08:0),l.scale.y=1+x*.09+Math.sin(S*5)*.007;const W=d>0?Math.sin(S*24):0;p.rotation.set(-.14-x*.12+W*.035+(d>0?.26:0),D&&d<=0?E*.2:E,Math.sin(S*.8)*.06),u.rotation.x=d>0?-.55+W*.05:-.1-x*.35,f.visible=d>.6,f.scale.setScalar(.42+.3*Math.min(1,d/6));const N=Math.max(0,Math.sin(S*.9))*Math.sin(S*7)*.06;y.forEach((V,z)=>{const Z=z===0?-.7:z<5?.13:-.38;V.rotation.set(Z+N*(z/5),0,Math.sin(S*1.1-z*.35)*.05)})}}}const _u={...yi,uBank:{value:new Ge(.06,.1,.05)},uHaze:{value:new Ge(.7,.8,.9)},uFog:{value:.002}};function MC(){const n=new Ln({uniforms:_u,vertexShader:"varying vec3 vAt; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${ty}
      uniform vec3 uBank; uniform vec3 uHaze; uniform float uFog;
      varying vec3 vAt;
      float ripple(vec2 p) {
        float t = uTime;
        return skyNoise(p * vec2(0.35, 1.1) + vec2(t * 0.14, t * 0.24)) + 0.5 * skyNoise(p * vec2(0.9, 2.4) - vec2(t * 0.25, t * 0.1)) + 0.2 * skyNoise(p * vec2(3.0, 6.0) + vec2(0.0, t * 0.6));
      }
      void main() {
        vec3 away = vAt - cameraPosition;
        float dist = length(away);
        vec3 look = away / dist;
        vec2 p = vAt.xz;
        float t2 = uTime;
        float e = 0.12;
        float h = ripple(p);
        vec2 slope = vec2(ripple(p + vec2(e, 0.0)) - h, ripple(p + vec2(0.0, e)) - h) / e;
        float calm = 0.05 / (1.0 + dist * dist * 0.0009);
        vec3 n = normalize(vec3(-slope.x * calm, 1.0, -slope.y * calm));
        vec3 r = reflect(look, n);
        r.y = abs(r.y);
        vec3 mirror = skyColour(normalize(r), 0.35);
        // The dark of the far bank lies on the water where the view is low.
        mirror = mix(uBank * (0.5 + uHorizon * 1.1), mirror, smoothstep(0.035, 0.105, r.y + (h - 0.9) * 0.02));
        // Long bands of still and ruffled water, wide enough to read from the window.
        float band = skyNoise(vec2(p.x * 0.012 + t2 * 0.01, p.y * 0.085)) * 0.6 + skyNoise(vec2(p.x * 0.05, p.y * 0.3 + t2 * 0.05)) * 0.4;
        mirror *= 0.86 + band * 0.28;
        float fresnel = 0.16 + 0.84 * pow(1.0 - max(dot(-look, n), 0.0), 4.0);
        vec3 deep = vec3(0.025, 0.085, 0.1) * (0.4 + uHorizon * 0.9);
        vec3 c = mix(deep, mirror, fresnel);
        c += uSunTone * pow(max(dot(normalize(r), uSun), 0.0), 380.0) * 2.4;
        float f = 1.0 - exp(-pow(uFog * dist, 2.0));
        gl_FragColor = vec4(mix(c, uHaze, f), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new ht(new ei(420,170).rotateX(-Math.PI/2),n);return e.position.set(0,Ii,-150),e}function SC(n,e,t){const i=ZA();e.add(i);const r=MC();e.add(r);const s=n.quality==="low"?150:230,o=n.quality==="low"?160:250,a=(X,Y)=>Math.sign(X)*Math.pow(Math.abs(X),1.9)*Y,l=new Float32Array((s+1)*(o+1)*3),c=new Float32Array((s+1)*(o+1)*2),u=[];for(let X=0;X<=o;X+=1){const Y=-a(Gt(-.38,1,X/o),640);for(let re=0;re<=s;re+=1){const de=a(re/s*2-1,430),Ie=X*(s+1)+re;l[Ie*3]=de;const Te=de>-6.2&&de<9.8&&Y>-5.2&&Y<4.8;l[Ie*3+1]=Te?-.75:jn(de,Y),l[Ie*3+2]=Y,c[Ie*2]=de*.13,c[Ie*2+1]=Y*.13,re<s&&X<o&&u.push(Ie,Ie+1,Ie+s+1,Ie+1,Ie+s+2,Ie+s+1)}}const h=new Yt;h.setAttribute("position",new hn(l,3)),h.setAttribute("uv",new hn(c,2));const f=new hn(new Float32Array(l.length),3);h.setAttribute("color",f),h.setIndex(u),h.computeVertexNormals();const p=at(GA(n,3),{roughness:.97,bump:.3,vertexColors:!0});p.envMapIntensity=.55;const g=new ht(h,p);g.receiveShadow=!0,e.add(g);const y=at(K0(n,61),{roughness:1,bump:2,tint:7176857});for(let X=0;X<2;X+=1){const Y=690+X*110,re=220,de=[],Ie=[],Te=[];for(let ae=0;ae<=re;ae+=1){const Ee=ae/re*Math.PI*2,ye=16+X*26+vs(Math.cos(Ee)*5+20+X*7,Math.sin(Ee)*5+20,5)*(34+X*34);de.push(Math.sin(Ee)*Y,-30,-Math.cos(Ee)*Y,Math.sin(Ee)*(Y+60),ye,-Math.cos(Ee)*(Y+60)),Ie.push(ae*.5,0,ae*.5,2),ae<re&&Te.push(ae*2,ae*2+1,ae*2+2,ae*2+1,ae*2+3,ae*2+2)}const Ue=new Yt;Ue.setAttribute("position",new ft(de,3)),Ue.setAttribute("uv",new ft(Ie,2)),Ue.setIndex(Te),Ue.computeVertexNormals();const We=new ht(Ue,y);We.material.side=Wn,e.add(We)}const v=Jt(404),d=[];for(let X=0;X<4e3&&d.length<190;X+=1){const Y=(v()*2-1)*170,re=Gt(82,-230,v()),de=-re;Math.hypot(Y,re)<19||de>-5&&Math.abs(Y)<de*.6+15||jn(Y,re)<Ii+.8||Math.abs(Y)>60&&v()<.35||d.push([Y,re,7+v()*7+Math.max(0,Math.abs(Y)-60)*.03])}const m=new pu(t.evergreen,t.foliage,d.length),x=new pu(t.trunk,t.bark,d.length),M=new Rt,E=new dr,w=new U(0,1,0);d.forEach(([X,Y,re],de)=>{E.setFromAxisAngle(w,v()*6),M.compose(new U(X,jn(X,Y)-.15,Y),E,new U(re*(.9+v()*.3),re,re*(.9+v()*.3))),m.setMatrixAt(de,M),x.setMatrixAt(de,M)});for(const X of[m,x])X.castShadow=!0,X.receiveShadow=!0,X.computeBoundingSphere(),e.add(X);const _=new ei(1,1,1,1).translate(0,.46,0),S=_.clone().rotateY(Math.PI/2),L=new Yt,A=(X,Y)=>{const re=_.getAttribute(X),de=S.getAttribute(X),Ie=[];for(const Te of[re,de])for(const Ue of[0,2,1,2,3,1,1,2,0,1,3,2])Ie.push(Te.getX(Ue),Te.getY(Ue)),Y===3&&Ie.push(Te.getZ(Ue));return Ie};L.setAttribute("position",new ft(A("position",3),3)),L.setAttribute("uv",new ft(A("uv",2),2)),L.setAttribute("normal",new ft(Array.from({length:72},(X,Y)=>Y%3===1?1:0),3));const R=new Hn({map:VA(n,9),alphaTest:.42,roughness:.95});R.envMapIntensity=.5;const B=n.quality==="high"?7e3:n.quality==="medium"?4e3:1500,D=new pu(L,R,B),C=[];for(;C.length<B;){const X=(v()*2-1)*46,Y=Gt(15,-92,Math.pow(v(),1.25));X>-6.6&&X<10.4&&Y>-5.6&&Y<5.2||X>7.2&&X<9.4&&Y>-7.5&&Y<-5||bp(X,Y)>.2||jn(X,Y)<Ii+.15||as(X*.2+50,Y*.2)<.24||C.push([X,Y])}C.forEach(([X,Y],re)=>{E.setFromAxisAngle(w,v()*6);const de=.55+v()*.6;M.compose(new U(X,jn(X,Y)-.05,Y),E,new U(de,.3+v()*.45,de)),D.setMatrixAt(re,M)}),D.receiveShadow=!0,D.computeBoundingSphere(),e.add(D);const O=new _n,W=at(Vn(n,41,5,5,.6),{roughness:.9,bump:3,tint:10722448});for(let X=-7.6;X>It.near;X-=1.15+v()*.5){const Y=Xt(-6,It.near+2,X),re=Gt(8.2,It.x,Y)+Math.sin(X*.09)*3.2*Math.sin(Math.PI*Y)+(v()-.5)*.5,de=.3+v()*.2;O.add(W,new Et(de,de*1.1,.16,9).scale(1.25,1,.9),re,jn(re,X)-.015,X,0,v()*6,0)}for(let X=0;X<26;X+=1){const Y=(v()*2-1)*60,re=-80-v()*14;if(Math.abs(Y-It.x)<2.4)continue;const de=.3+v()*.7;O.add(W,new Mh(de,1).scale(1.3,.7,1),Y,jn(Y,re),re,v(),v()*6,0)}const N=at(Cr(n,19,[.42,.36,.29],.6),{roughness:.92,bump:2});for(let X=It.near;X>It.far;X-=.27)O.add(N,Je(It.half*2+v()*.12,.06,.24,.5),It.x,It.y-.03+v()*.012,X);for(let X=It.near-1;X>It.far;X-=4.3)for(const Y of[-1,1])O.add(N,qi(4.4,.1,.5),It.x+Y*(It.half+.06),It.y-1.5,X,0,0,Math.PI/2);O.build(e);const V=n.quality==="low"?300:900,z=new Float32Array(V*3);for(let X=0;X<V;X+=1)z.set([(v()*2-1)*34,v()*17-6,-5-v()*34],X*3);const Z=new Yt,q=new hn(z,3).setUsage(rl);Z.setAttribute("position",q);const j=new C1(Z,new A1({color:16777215,size:.07,transparent:!0,opacity:.8,depthWrite:!1}));j.frustumCulled=!1,j.visible=!1,e.add(j);const me=new Hn({color:2895670,roughness:.9,side:Wn}),te=Array.from({length:7},(X,Y)=>{const re=new Pt,de=[-1,1].map(Ie=>{const Te=new Yt;Te.setAttribute("position",new ft([0,0,-.22,Ie*1.15,0,.1,0,0,.24],3)),Te.computeVertexNormals();const Ue=new ht(Te,me);return re.add(Ue),Ue});return e.add(re),{group:re,wings:de,phase:Y*.41,off:[Y%3*5-5,Y%2*2.4,Y*3.2]}}),pe=new Ge;return{dress(X){const Y=ju[X];for(let re=0;re<f.count;re+=1){const de=l[re*3],Ie=l[re*3+1],Te=l[re*3+2],Ue=Tt(as(de*.06,-Te*.06)*1.5-.35,0,1),We=Xt(90,270,Math.hypot(de,Te)),ae=1-Xt(Ii+.1,Ii+1.1,Ie+as(de*.4,Te*.4)*.4),Ee=bp(de,Te)*(1-Y.snow*.6),ye=.8+vs(de*.09+70,Te*.09,3)*.42,_e=[0,1,2].map(be=>{let Ye=Gt(Gt(Y.grass[be],Y.dry[be],Ue),Y.far[be],We)*ye;return Ye=Gt(Ye,[.34,.28,.19][be],ae*(1-Y.snow*.5)),Gt(Ye,[.27,.2,.125][be],Ee*.7)});f.setXYZ(re,_e[0],_e[1],_e[2])}f.needsUpdate=!0;for(let re=0;re<B;re+=1){const[de,Ie]=C[re],Te=Tt(as(de*.06,-Ie*.06)*1.5-.35,0,1),Ue=1.5+re*37%11*.05;D.setColorAt(re,pe.setRGB(Gt(Y.grass[0],Y.dry[0],Te)*Ue,Gt(Y.grass[1],Y.dry[1],Te)*Ue,Gt(Y.grass[2],Y.dry[2],Te)*Ue))}D.instanceColor&&(D.instanceColor.needsUpdate=!0);for(let re=0;re<d.length;re+=1){const de=.7+re*53%17/28;pe.set(Y.tree).multiplyScalar(de),Y.snow>0&&pe.lerp(new Ge(.8,.86,.95),.36),m.setColorAt(re,pe)}m.instanceColor&&(m.instanceColor.needsUpdate=!0),_u.uBank.value.setRGB(Y.far[0]*.6,Y.far[1]*.6,Y.far[2]*.6),j.visible=Y.snow>0},update(X,Y,re,de){if(yi.uTime.value=Y,i.position.copy(de.position),_u.uHaze.value.copy(re.horizon),_u.uFog.value=re.fog,j.visible){for(let Ie=0;Ie<V;Ie+=1){let Te=z[Ie*3+1]-X*(.55+Ie%7*.07);Te<-7&&(Te=11),z[Ie*3+1]=Te,z[Ie*3]+=Math.sin(Y*.7+Ie)*X*.24}q.needsUpdate=!0}for(const Ie of te){const Te=Y*.055+Ie.phase*.12,Ue=62+Math.sin(Y*.03)*16;Ie.group.position.set(Math.sin(Te)*Ue+Ie.off[0],17+Ie.off[1]+Math.sin(Y*.21+Ie.phase)*2.4,-128+Math.cos(Te)*40+Ie.off[2]),Ie.group.rotation.set(0,Te+Math.PI/2,.16);const We=Math.max(0,Math.sin(Y*.9+Ie.phase*3))*Math.sin(Y*9+Ie.phase*5)*.62+.12;Ie.wings[0].rotation.z=-We,Ie.wings[1].rotation.z=We}},keepIn(X){const Y=X.x-It.x;if(X.z<It.near&&Math.abs(Y)<It.half+.3){X.x=It.x+Tt(Y,-.95+.22,It.half-.22),X.z=Math.max(It.far+.45,X.z);return}X.x=Tt(X.x,-46,46),X.z=Math.min(14,X.z);for(let re=0;re<60&&jn(X.x,X.z)<Ii+.3;re+=1)X.z+=.1;for(const[re,de,Ie]of d){const Te=.28+Ie*.03,Ue=X.x-re,We=X.z-de,ae=Math.hypot(Ue,We);ae<Te&&ae>.001&&(X.x+=Ue/ae*(Te-ae),X.z+=We/ae*(Te-ae))}}}}function wC(n,e){const t=jn(n,e);return e<It.near+.6&&e>It.far-.2&&Math.abs(n-It.x)<It.half+.1?Math.max(t,It.y):t}const jr={w:1.3,h:.867},lt={x0:5.7,x1:9.4,z0:-4.6,z1:3.4},Rn={x0:7.5,x1:8.9,far:-6.3};function Fv(n,e){if(n>-5.7&&n<lt.x0&&e>-4.3&&e<4.3||n>=lt.x0&&n<lt.x1&&e>lt.z0&&e<lt.z1)return 0;const t=wC(n,e);return n>Rn.x0&&n<Rn.x1&&e<=lt.z0&&e>Rn.far?Math.max(t,(e-Rn.far)/(lt.z0-Rn.far)*-t+t):t}function EC(n,e,t,i,r){const s=Jt(8),o=new _n,a=[],l=(I,$,J,Se)=>a.push({x0:I,x1:$,z0:J,z1:Se}),c=at(Cr(n,2,[.74,.545,.34],.3),{roughness:.78,bump:1.4}),u=at(Cr(n,4,[.5,.34,.21],.34),{roughness:.72,bump:1.2}),h=at(Cr(n,5,[.82,.65,.45],.26),{roughness:.6,bump:.8}),f=at(If(n,6),{roughness:.46,bump:1.2}),p=at(If(n,7),{roughness:.85,bump:2,tint:16773854}),g=at(Cr(n,9,[.27,.215,.175],.8),{roughness:.95,bump:3}),y=at(K0(n,10),{roughness:.92,bump:2.6}),v=at(Vn(n,11,10,10),{roughness:.5,metalness:.75,bump:1,tint:3815998}),d=at(Vs(n,[.56,.33,.22],0,12),{roughness:.96,bump:1.6}),m=at(Vn(n,13,5,5),{roughness:1,bump:2,tint:1840916}),x=at(If(n,14),{roughness:.82,bump:2.4,tint:14274496}),M=.17,E=.29,w=(I,$,J,Se,rt)=>{if($-I<.05)return;const st=qi($-I,M,.32),ot=(I+$)/2;rt?o.add(c,st,Se,J,ot,0,Math.PI/2,0):o.add(c,st,ot,J,Se)},_={x:2.65,low:.86,high:2.9},S={z0:1.05,z1:2.1,high:2.16};for(let I=0;I<11;I+=1){const $=.12+I*E;$>_.low-.1&&$<_.high+.1?(w(-6,-2.65,$,-4.1,!1),w(_.x,6,$,-4.1,!1)):w(-6,6,$,-4.1,!1),w(-6,6,$,4.1,!1);const J=$+E/2,Se=Math.min(4.5,(4.86-J)/.463);w(-Se,Se,J,-5.6,!0),J<S.high+.1?(w(-4.5,S.z0,J,5.6,!0),w(S.z1,4.5,J,5.6,!0)):w(-Se,Se,J,5.6,!0)}w(-4.5,4.5,-.02,-5.6,!0),w(-4.5,4.5,-.02,5.6,!0);for(const I of[-1,1])o.add(u,Je(11.1,.2,.06,.6),0,.09,I*3.91);o.add(u,Je(.06,.2,7.8,.6),-5.41,.09,0),o.add(u,Je(.06,.2,5,.6),5.41,.09,-1.5),o.add(u,Je(.06,.2,1.75,.6),5.41,.09,3.04);for(let I=3.42;I<4.9;I+=E){const $=(5.02-I)/.463;for(const J of[-5.6,5.6])w(-$,$,I,J,!0)}l(-6,6,-4.4,-3.85),l(-6,6,3.85,4.4),l(-5.9,-5.35,-4.4,4.4),l(5.35,5.85,-4.4,S.z0),l(5.35,5.85,S.z1,4.4);for(const I of[-1,1]){o.add(p,Je(12.6,.07,5.6,.45),0,3.86,I*2.47,I*.434,0,0),o.add(g,Je(12.8,.1,5.75,.3),0,4,I*2.5,I*.434,0,0);for(let $=0;$<8;$+=1)o.add(g,Je(12.86,.05,.72,.5),0,5.02-(.35+$*.66)*.42+.075,I*(.35+$*.66)*.907*1,I*.5,0,0);for(let $=-5.2;$<=5.3;$+=1.3)o.add(u,Je(.1,.17,5.2,.5),$,3.76,I*2.4,I*.434,0,0)}o.add(u,qi(12.6,.13,.4),0,4.86,0);for(const I of[-3.1,.4,3.1])o.add(u,qi(8.4,.13,.4),I,3.04,0,0,Math.PI/2,0);o.add(f,Je(11.4,.12,8.4,.62),0,-.06,0),o.add(y,Je(11.7,1.3,8.7,.45),0,-.78,0);const L=(_.low+_.high)/2,A=_.high-_.low;o.add(h,Je(_.x*2+.36,.14,.46,.5),0,_.high+.05,-4.08),o.add(h,Je(_.x*2+.5,.07,.62,.5),0,_.low-.035,-3.99);for(const I of[-2.65-.06,_.x+.06])o.add(h,Je(.14,A+.1,.46,.5),I,L,-4.08);for(const I of[-.92,.92])o.add(h,Je(.06,A,.09,.5),I,L,-4.12);const R=new ht(new ei(_.x*2,A),new Hn({color:14674674,transparent:!0,opacity:.035,roughness:1,metalness:0,depthWrite:!1}));R.position.set(0,L,-4.12),e.add(R);const B=at(Vs(n,[.78,.7,.56],0,15),{roughness:.95,bump:1.4});B.side=Wn;for(const I of[-1,1]){const $=new ei(.62,2.3,26,14),J=$.getAttribute("position");for(let Se=0;Se<J.count;Se+=1){const rt=J.getX(Se),st=J.getY(Se),ot=1-.5*Math.exp(-Math.pow((st+.35)*2.4,2));J.setXYZ(Se,rt*ot+I*.1*(1-ot),st,Math.sin(rt*46)*.035*ot)}$.computeVertexNormals(),o.add(B,$,I*(_.x+.2),1.87,-3.6)}o.add(v,new Et(.014,.014,6.3,8).rotateZ(Math.PI/2),0,3.02,-3.6);const D=1.4;o.add(y,Je(1.3,.14,2.5,.6),-4.8,.07,D);for(const I of[-1,1])o.add(y,Je(.85,1.3,.52,.6),-5.02,.7,D+I*.86);o.add(y,Je(.85,.2,2.24,.6),-5.02,1.45,D),o.add(m,Je(.1,1.2,1.3,.8),-5.36,.7,D),o.add(m,Je(.8,.02,1.24,.8),-5.02,.15,D),o.add(u,Je(.42,.12,2.5,.5),-4.78,1.61,D),o.add(y,Je(.56,2.7,1.72,.6),-5.16,2.95,D),o.add(y,Je(.5,2.6,1,.6),-5.2,5,D);for(let I=0;I<3;I+=1)o.add(v,new Et(.014,.014,.5,6).rotateZ(Math.PI/2),-4.9,.24,D-.3+I*.3);l(-5.6,-4.2,D-1.25,D+1.25),o.add(at(Vn(n,16,8,8),{roughness:.4,bump:.6,tint:6258572}),new Vl([[.001,0],[.07,.01],[.085,.09],[.05,.17],[.045,.21],[.06,.235]].map(([I,$])=>new xe(I,$)),18),-4.72,1.67,D+.98);for(const I of[-.98,-.8])o.add(u,Ar(.055,2,.35,I*9),-4.7,1.72,D+I);const C=qA(n),O=Array.from({length:7},(I,$)=>{const J=new ht(new ei(.42,.66).translate(0,.3,0),new ha({map:C,transparent:!0,blending:El,depthWrite:!1,side:Wn,color:16777215}));return J.position.set(-4.98+$%3*.08,.27,D-.33+$*.11),J.rotation.y=Math.PI/2+($-3)*.16,e.add(J),J}),W=new Hn({color:2759186,emissive:16734748,emissiveIntensity:1.6,roughness:1,bumpMap:m.bumpMap,emissiveMap:m.map});for(let I=0;I<4;I+=1)o.add(I<2?c:u,qi(.72,.065,1),-4.96+I%2*.14,.31+Math.floor(I/2)*.11,D,0,Math.PI/2+(I-1.5)*.3,0);for(let I=0;I<12;I+=1)o.add(W,Ar(.045,1,.3,I),-4.95+(s()-.5)*.34,.2,D+(s()-.5)*.7);const N=new Rf(16747068,10,9,1.8);N.position.set(-4.35,.75,D),e.add(N);const V=at(Vs(n,[.55,.4,.22],0,17),{roughness:.95,bump:3});V.side=Wn,o.add(V,new Et(.31,.25,.34,20,1,!0),-4.55,.17,-.35),l(-4.9,-4.2,-.7,0);const z=Array.from({length:5},(I,$)=>{const J=new ht(qi(.5,.062,1,8),c);return J.rotation.set(0,$%2*.4,1.1+$%3*.2),J.position.set(-4.62+$%3*.1,.32,-.5+$*.08),J.castShadow=!0,e.add(J),J}),Z=(I,$,J,Se,rt,st,ot,yt)=>{const Mt=new Pt;Mt.position.set(I,0,$),Mt.rotation.y=J;const Ft=new _n;for(const ln of[-1,1])Ft.add(h,Je(.055,2.05,.035,.7),ln*.34,.99,-.13,-ot,0,ln*.075);Ft.add(h,Je(.05,1.75,.035,.7),0,.84,-.62,.32,0,0),Ft.add(h,Je(1,.05,.13,.7),0,Se-st/2-.02,.03+st/2*Math.sin(ot)*.6),Ft.add(h,Je(.66,.05,.03,.7),0,.5,-.03),Ft.build(Mt);const en=new Pt;en.position.set(0,Se,.04),en.rotation.x=-ot;const Bt=new ht(Je(rt+.012,st+.012,.03,1),B);Bt.castShadow=!0,Bt.position.z=-.018;const vn=new ht(new ei(rt,st),j(yt));return vn.receiveShadow=!0,en.add(Bt,vn),Mt.add(en),e.add(Mt),vn},q=Ui(n,18,.25);function j(I){return new Hn({map:I.texture,emissiveMap:I.texture,emissive:16777215,emissiveIntensity:.3,bumpMap:q.bump,bumpScale:.8,roughness:.62})}const me={x:-.72,y:1.17,z:-1.1,yaw:.485,tilt:.23},te=Z(me.x,me.z,me.yaw,me.y,jr.w,jr.h,me.tilt,i);l(-1.3,-.25,-1.75,-.85),Z(3.75,-2.95,-.5,1.42,1.02,.68,.12,r),l(3.2,4.4,-3.6,-2.7);const pe=new Pt;pe.position.set(.95,0,-.72),pe.rotation.y=-.5;const X=new _n;X.add(u,Je(1.24,.05,.66,.6),0,.79,-.04);for(const I of[-.54,.54])for(const $ of[-.3,.22])X.add(u,Je(.06,.77,.06,.6),I,.385,$);X.add(u,Je(1.1,.04,.05,.6),0,.3,-.3),X.add(h,Je(.98,.07,.1,.8),0,.85,-.29),X.build(pe),l(.4,1.55,-1.15,-.3);const Y=new Pt;Y.position.set(-.1,.9,.06),Y.rotation.x=.42;const re=new Ju;re.absellipse(0,0,.37,.235,0,Math.PI*2,!1,0);const de=new yp;de.absellipse(.25,-.1,.03,.038,0,Math.PI*2,!0,0),re.holes.push(de);const Ie=new ht(new Dl(re,{depth:.012,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:40}).rotateX(-Math.PI/2),h);Ie.castShadow=!0,Ie.receiveShadow=!0,Y.add(Ie);const Te=Ui(n,20,.8),Ue=Ji.map((I,$)=>{const J=Math.PI*(1.08-$/(Ji.length-1)*1.16),Se=new ht(Ar(.042,3,.3,$*3.1).scale(1,.46,.92),new Hn({color:I.tone,roughness:.28,bumpMap:Te.bump,bumpScale:1.5}));return Se.position.set(Math.cos(J)*.295,.024,-Math.sin(J)*.17),Se.castShadow=!0,Y.add(Se),Se}),We=new Hn({color:15260864,roughness:.3,bumpMap:Te.bump,bumpScale:2}),ae=new ht(Ar(.1,4,.2,5).scale(1.25,.09,.72),We);ae.position.set(-.02,.018,.075),Y.add(ae),pe.add(Y);const Ee=Ci.map((I,$)=>{const J=Z0(t,$);return J.group.position.set(-.38+$*.19,.86,-.29),J.group.scale.setScalar(1.25),J.group.rotation.set(.05,0,($-2)*-.03),pe.add(J.group),J}),ye=new ht(new Et(.072,.066,.17,20,1,!0),new Hn({color:15266548,transparent:!0,opacity:.26,roughness:.08,metalness:.1,side:Wn,bumpMap:Te.bump,bumpScale:.2}));ye.position.set(.42,.9,.1);const _e=new Hn({color:12177106,transparent:!0,opacity:.55,roughness:.12,bumpMap:Te.bump,bumpScale:.3}),be=new ht(new Et(.064,.06,.11,20),_e);be.position.set(.42,.873,.1),pe.add(ye,be),e.add(pe),pe.updateMatrixWorld(!0);const Ye=(I,$)=>I.getWorldPosition(new U).add(new U(0,$,0)),Fe=new ht(new fa(1,56).rotateX(-Math.PI/2).scale(1.95,1,1.35),at(HA(n,21),{roughness:1,bump:4}));Fe.position.set(-.3,.012,1.35),Fe.receiveShadow=!0,e.add(Fe);const it=new _n;it.add(d,Je(.82,.24,.8,1.2),0,.36,0),it.add(d,Je(.72,.14,.68,1.2),0,.53,.05),it.add(d,Je(.84,.86,.2,1.2),0,.72,-.4,-.16,0,0);for(const I of[-1,1]){it.add(d,Je(.17,.36,.84,1.2),I*.46,.5,0),it.add(d,new Et(.1,.1,.84,14).rotateX(Math.PI/2),I*.46,.68,0);for(const $ of[-.32,.32])it.add(u,new Et(.03,.022,.24,8),I*.38,.12,$)}const nt=new Pt;it.build(nt),nt.position.set(-3.2,0,2.95),nt.rotation.y=-2.2,e.add(nt),l(-3.75,-2.65,2.4,3.5);const tt={x:4.1,z:3.62};for(const I of[.1,.62,1.14,1.66])o.add(u,Je(1.9,.04,.34,.6),tt.x,I,tt.z);for(const I of[-.95,.95])o.add(u,Je(.05,1.72,.36,.6),tt.x+I,.86,tt.z);l(3.1,5.1,3.4,3.9);const G=[8007460,3099214,9071156,4016684,5913170,12032616].map((I,$)=>at(Vs(n,[.9,.88,.84],0,30+$),{roughness:.85,bump:.8,tint:I}));for(const I of[.12,.64,1.16]){let $=-.88;for(;$<.7;){const J=.03+s()*.04,Se=.24+s()*.16;if(s()<.14){$+=.14;continue}o.add(G[Math.floor(s()*G.length)],Je(J,Se,.2+s()*.05,2),tt.x+$+J/2,I+Se/2,tt.z+.02,0,0,s()<.12?.12:0),$+=J+.004}}for(let I=0;I<5;I+=1)o.add(G[I*2%6],new Et(.05,.05,.13,14),tt.x-.7+I*.3,1.745,tt.z);for(let I=0;I<3;I+=1)o.add(B,Je(.95-I*.12,.66-I*.05,.025,1),2.35+I*.05,.34,3.62-I*.07,-.2,0,0);const mt=at(Ui(n,33,1.4),{roughness:.75,bump:1.4,tint:5208634});mt.side=Wn;const je=at(Vn(n,34,7,7),{roughness:.85,bump:1,tint:11559743}),gt=(I,$,J,Se)=>{o.add(je,new Et(.15*Se,.11*Se,.24*Se,18),I,$+.12*Se,J);for(let rt=0;rt<20;rt+=1){const st=new ei(.085*Se,.62*Se,2,7).translate(0,.31*Se,0),ot=st.getAttribute("position"),yt=.5+s()*.8;for(let Mt=0;Mt<ot.count;Mt+=1){const Ft=ot.getY(Mt)/(.62*Se),en=Math.sin(Math.min(1,Ft*1.05+.08)*Math.PI);ot.setXYZ(Mt,ot.getX(Mt)*en,ot.getY(Mt)*(1-Ft*yt*.45),Ft*Ft*yt*.42*Se+Math.abs(ot.getX(Mt))*.5)}st.computeVertexNormals(),o.add(mt,st,I,$+.22*Se,J,0,rt/20*Math.PI*2+s(),0)}};gt(-4.9,0,-3.35,1.5),l(-5.3,-4.6,-3.8,-3),gt(-2.15,_.low,-3.88,.62),gt(5,0,.3,1.2),l(4.75,5.35,.05,.55);const Re=new Hn({color:16769712,emissive:16760944,emissiveIntensity:1.6,roughness:.4,bumpMap:Te.bump,bumpScale:.2}),_t=(I,$,J,Se)=>{o.add(Re,new Et(.055,.065,.16,12),I,$,J),o.add(v,new Gl(.13,.09,14,1,!0),I,$+.13,J),o.add(v,new Et(.08,.08,.02,14),I,$-.09,J),Se>0&&o.add(v,new Et(.006,.006,Se,5),I,$+.16+Se/2,J)};o.noShadow(Re),_t(.4,2.52,1,.3);const ke=new C2(16767396,20,9,1.05,.9,1.7);ke.position.set(.4,2.62,1.35),ke.target.position.set(.1,.9,-1.2),e.add(ke,ke.target);const Qe=new Rf(13623536,5,10,1.6);Qe.position.set(0,2.1,-3),e.add(Qe);const P=(I,$,J,Se,rt,st)=>{const ot=Math.cos(Se),yt=Math.sin(Se);for(const Mt of[-1,1])o.add(h,Je(rt+.16,.08,.06,.8),I,$+Mt*(st/2+.04),J,0,Se,0),o.add(h,Je(.08,st,.06,.8),I+Mt*(rt/2+.04)*ot,$,J-Mt*(rt/2+.04)*yt,0,Se,0)},T={x:-4.84,y:2.42,z:D};P(T.x,T.y,T.z,Math.PI/2,jr.w,jr.h),o.add(u,Je(.02,jr.h,jr.w,.6),T.x-.02,T.y,T.z);const Q=[-2.6,-.6,1.4].map(I=>{P(I,1.85,3.88,Math.PI,1.05,.7);const $=new ht(new ei(1.05,.7),new Hn({color:13616302,bumpMap:q.bump,bumpScale:.8,roughness:.7}));return $.position.set(I,1.85,3.875),$.rotation.y=Math.PI,$.receiveShadow=!0,e.add($),$});for(const I of[S.z0-.02,S.z1+.02])o.add(h,Je(.44,S.high+.1,.1,.5),5.6,S.high/2,I);o.add(h,Je(.44,.12,S.z1-S.z0+.24,.5),5.6,S.high+.05,(S.z0+S.z1)/2);const ve=new Pt,he=new _n,Ae=S.z1-S.z0-.08;for(let I=0;I<5;I+=1)he.add(u,Je(.05,S.high-.04,Ae/5-.008,.6),0,S.high/2,-(I+.5)*(Ae/5));for(const I of[.4,1.75])he.add(h,Je(.03,.14,Ae-.06,.6),-.035,I,-Ae/2);he.add(v,new Nt(.035,12,8),-.07,1.02,-Ae+.1),he.build(ve),ve.position.set(5.62,.01,S.z1-.04),e.add(ve);let Ne=0,le=!1;const ue=lt.x1-lt.x0,Ce=lt.z1-lt.z0;o.add(x,Je(ue,.1,Ce,.62),(lt.x0+lt.x1)/2,-.05,(lt.z0+lt.z1)/2),o.add(u,Je(ue+.06,.2,.1,.5),(lt.x0+lt.x1)/2,-.18,lt.z0),o.add(u,Je(.1,.2,Ce,.5),lt.x1,-.18,(lt.z0+lt.z1)/2);const F=(I,$,J,Se)=>{const rt=Math.hypot(J-I,Se-$),st=Math.atan2(-(Se-$),J-I);o.add(u,Je(rt,.06,.11,.6),(I+J)/2,.95,($+Se)/2,0,st,0);for(const yt of[.35,.65])o.add(u,qi(rt,.035,.6,7),(I+J)/2,yt,($+Se)/2,0,st,0);const ot=Math.max(1,Math.round(rt/1.4));for(let yt=0;yt<=ot;yt+=1)o.add(u,Je(.1,1.7,.1,.6),I+(J-I)*yt/ot,.15,$+(Se-$)*yt/ot);l(Math.min(I,J)-.06,Math.max(I,J)+.06,Math.min($,Se)-.06,Math.max($,Se)+.06)};F(lt.x0+.3,lt.z0,Rn.x0,lt.z0),F(Rn.x1,lt.z0,lt.x1,lt.z0),F(lt.x1,lt.z0,lt.x1,lt.z1),F(lt.x0+.3,lt.z1,lt.x1,lt.z1);for(let I=0;I<4;I+=1)o.add(x,Je(Rn.x1-Rn.x0,.08,.42,.62),(Rn.x0+Rn.x1)/2,-.12-I*.14,lt.z0-.22-I*.4);l(Rn.x0-.15,Rn.x0,Rn.far,lt.z0),l(Rn.x1,Rn.x1+.15,Rn.far,lt.z0);for(let I=0;I<5;I+=1)for(let $=0;$<8-I%2;$+=1)o.add($%3===0?u:c,qi(.5,.082,1,8),6.12,.09+I*.145,-2.7+$*.17+I%2*.085);l(5.7,6.45,-2.9,-1.3),o.add(u,Je(.42,.06,1.6,.6),8.7,.46,1.9);for(const I of[1.25,2.55])o.add(u,Je(.36,.44,.08,.6),8.7,.22,I);l(8.45,8.95,1.1,2.7),_t(5.98,2.1,.75,0),o.add(v,Je(.2,.03,.03,1),5.88,2.28,.75);const ce=new Rf(16758886,0,8,1.8);ce.position.set(6.3,2,.75),e.add(ce),o.build(e);const se=te.parent??te;se.updateWorldMatrix(!0,!1);const Me=se.getWorldPosition(new U),Le=se.getWorldQuaternion(new dr),k=new U(T.x+.03,T.y,T.z),ie=new dr().setFromEuler(new Ei(0,Math.PI/2,0)),ge=se.parent,K={at:se.position.clone(),turn:se.quaternion.clone()};return{blocks:a,sheet:te,paints:Ue.map(I=>Ye(I,.01)),rack:Ee.map(I=>Ye(I.group,.34)),jar:Ye(be,.06),hearth:new U(-4.75,.6,D),basket:new U(-4.55,.35,-.35),woodpile:new U(6.2,.5,-2.1),hook:k,sill:new U(1.62,_.low,-3.84),bobAt:new U(4.55,0,-2),setPuddle(I,$){We.color.copy(I),ae.visible=$>.05;const J=.7+Math.min(1,$/4)*.4;ae.scale.set(J,1,J)},setWater(I){_e.color.copy(I)},setTool(I){Ee.forEach(($,J)=>{$.group.visible=J!==I})},setGallery(I){Q.forEach(($,J)=>{const Se=I[J]??null;$.material.map=Se,$.material.color.set(Se?16777215:13616302),$.material.needsUpdate=!0})},hang(I){if(I<=0){se.parent!==ge&&ge.add(se),se.position.copy(K.at),se.quaternion.copy(K.turn);return}se.parent!==e&&e.add(se);const $=Xt(0,1,I);se.position.lerpVectors(Me,k,$),se.position.y+=Math.sin($*Math.PI)*.55,se.position.z+=Math.sin($*Math.PI)*.5,se.quaternion.slerpQuaternions(Le,ie,$)},setLogs(I){z.forEach(($,J)=>{$.visible=J<I})},update(I,$,J,Se,rt){const st=.86+Math.sin($*11.3)*.06+Math.sin($*23.7)*.05+Math.sin($*5.1)*.05;N.intensity=(3+Se*13)*st*(.8+J.dusk*.5),W.emissiveIntensity=.7+Se*1.6*st,O.forEach((Mt,Ft)=>{const en=.62+.24*Math.sin($*(6.1+Ft*.7)+Ft*2.1)+.14*Math.sin($*(13+Ft)+Ft);Mt.scale.set(.75+Se*.35,(.25+Se*.85)*en,1),Mt.material.opacity=.35+Se*.4}),Qe.color.copy(J.horizon),Qe.intensity=1.5+J.fill*5.5,ke.intensity=15+J.dusk*4,Re.emissiveIntensity=1.1+J.dusk*1.6,ce.intensity=J.dusk*9;const ot=Math.hypot(rt.x-5.6,rt.z-(S.z0+S.z1)/2)<1.75,yt=ot!==le;return le=ot,Ne+=((ot?1:0)-Ne)*Math.min(1,I*4),ve.rotation.y=-Ne*1.75,{door:yt}},embers:()=>({x:-4.95+(Math.random()-.5)*.3,y:.45,z:D+(Math.random()-.5)*.6})}}function TC(n,e){const t=n.getAttribute("position"),i=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)i.fill(e(t.getY(r),Math.hypot(t.getX(r),t.getZ(r))),r*3,r*3+3);return n.setAttribute("color",new hn(i,3)),n}function bC(){const n=Jt(12),e=[],t=[],i=[],r=11,s=13;for(let a=0;a<r;a+=1){const l=a/(r-1),c=1-l*.68,u=.13+l*.1,h=.045+Math.pow(l,.85)*.185,f=n()*6,p=[];for(let g=0;g<s*2;g+=1){const y=f+g/(s*2)*Math.PI*2,v=g%2===0?h*(.88+n()*.28):h*.56;p.push([Math.cos(y)*v,c-u*(g%2===0?1:.8)+(n()-.5)*.014,Math.sin(y)*v,g%2===0?1.3:.72])}for(let g=0;g<p.length;g+=1){const y=p[g],v=p[(g+1)%p.length];e.push(0,c,0,v[0],v[1],v[2],y[0],y[1],y[2]),t.push(.5,c*2,g*.13,v[1]*2,g*.13+.1,y[1]*2),i.push(.78,.78,.78,v[3],v[3],v[3],y[3],y[3],y[3]),e.push(0,c-u*.62,0,y[0],y[1],y[2],v[0],v[1],v[2]),t.push(.5,c*2,g*.13,y[1]*2,g*.13+.1,v[1]*2),i.push(.34,.34,.34,.5,.5,.5,.5,.5,.5)}}const o=new Yt;return o.setAttribute("position",new ft(e,3)),o.setAttribute("uv",new ft(t,2)),o.setAttribute("color",new ft(i,3)),o.computeVertexNormals(),o}function AC(){const n=Jt(31),e=[],t=(i,r,s,o,a)=>{const l=Ar(o,a,.24,n()*40);l.translate(i,r,s),e.push(l)};t(0,.66,0,.23,3);for(let i=0;i<7;i+=1){const r=i/7*Math.PI*2+n()*.6;t(Math.cos(r)*.19,.52+n()*.2,Math.sin(r)*.19,.12+n()*.04,2)}return t(.05,.86,.02,.13,2),t(-.09,.8,-.05,.12,2),TC(Eh(e,!1),(i,r)=>.34+Math.max(0,i-.4)*1.15+r*.75)}function CC(n){const e=at(Ui(n,5,1.2),{roughness:.92,bump:2.4,vertexColors:!0});e.envMapIntensity=.9;const t=at(Cr(n,8,[.3,.215,.15],.8),{roughness:.95,bump:2}),i=new Et(.008,.026,.9,7).translate(0,.42,0),r=Eh([new Et(.018,.034,.62,7).translate(0,.29,0),new Et(.008,.016,.3,5).rotateZ(-.75).translate(.1,.5,0),new Et(.008,.016,.3,5).rotateZ(.8).translate(-.1,.47,.02)],!1);return{evergreen:bC(),leafy:AC(),trunk:i,stem:r,foliage:e,bark:t}}const RC={hello:["Good morning. The canvas is ready, the paint is out, and we have the whole day.","Come on in. There is a clean canvas by the window with your name on it.","Morning, friend. Let us see what the valley would like to be today."],hint:["Touch the brush to a colour, then to the canvas. That is really all there is to it.","Any brush, any colour. The valley will make room for it."],tree:["There he is. A happy little tree. Look out the window.","That tree looks glad to be here.","He was in the brush all along. You just let him out.","Look at that. Now he has a view of the lake."],grove:["A tree likes company. Give him a friend, and give that friend a friend.","That is getting to be a proper wood. The birds will be pleased.","Little trees, big trees, crooked ones. There is room for them all."],leafy:["Warm paint makes a leafy tree. Listen to it rustle.","That one has been saving that colour all year."],cloud:["A cloud goes wherever it likes. Yours has picked a good spot.","Just little circles. Let it float.","Nothing in the world is as free as a cloud."],mountain:["Now that is a mountain. It feels like it was always there.","Hardly any pressure. Let the knife do the work and the snow will follow.","Every valley wants something to look up at."],cabin:["Somebody is home already. See the smoke?","A little cabin. I wonder who lives there. You get to decide.","Put a lamp in the window and it will look after you all evening."],sky:["Look at the light change. You did that.","A soft sky, blended until it almost disappears.","The lake has noticed. It is holding the same colour."],flowers:["Wildflowers. Nobody planted them, and everybody is glad.","A bit of colour in the grass, just for whoever walks by."],coat:["A second coat. He is standing a little taller now.","You can always go back and give a thing more love."],mix:["Oh, that is a nice colour. I do not think it has a name yet.","Leave it a bit streaky. The canvas likes to finish the mixing.","Two colours met and became friends."],mud:["Even the brown ones are useful. The ground is made of colours like that.","When it goes a little muddy, that is just the earth asking for a turn."],wash:["Clean brush, fresh start. Shake it off and have some fun with it.","That is my favourite part. Everything in the room gets a little wet."],squirrel:["He will remember you for that.","Our friend on the sill approves of you.","Look at those hands. He could hold a brush."],fire:["Thank you. That takes the chill off.","Hear it crackle? That is good company."],outside:["Go and take a look around. It is your valley.","Fresh air is part of painting. Take your time."],lake:["From down there you can see it the way the fish do.","Stand still a while. The water does the rest."],visit:["I am only putting in a few branches. How is yours coming along?","There is no hurry. The light will wait for you.","If something lands where you did not mean it, that is just where it wanted to be.","Yours will not look like mine, and that is the best thing about it.","I like to stop and look out of the window. It does half the work."],quiet:["We do not make mistakes here. We just find out what the picture is about.","Sometimes I only listen to the fire for a bit.","The quiet is good, too.","You need a little dark so the light has somewhere to show.","Take a step back now and then. It looks different from over there.","Any place you would like to be, you can paint yourself into it."],noon:["The mist has gone. You can see clear across to the far bank."],gold:["Here comes the good light. Everything it touches turns to honey."],sunset:["The sun is nearly down. A few last touches, and we will hang yours over the fire."],hang:["There. Right where everyone can see it. That is a fine day of painting.","Up it goes. The room looks better already."]};class PC{constructor(){this.last=new Map}pick(e){const t=RC[e],i=this.last.get(e)??-1;let r=Math.floor(Math.random()*t.length);return r===i&&(r=(r+1)%t.length),this.last.set(e,r),t[r]}}const $r={x:.15,z:.55,yaw:.16,pitch:-.1},Kr=.26,Fa=1.62,LC=1.1,IC=7,NC={tree:10,cloud:15,mountain:40,cabin:40,flowers:12,glow:20},DC={tree:.017,cloud:.05,mountain:.06,cabin:.05,flowers:.03,glow:.08},UC={tree:"#2f6238",cloud:"#f7f4ee",mountain:"#6f7a92",cabin:"#8d5c36",flowers:"#e8c545",glow:"#f4c38c"},FC=[[-1.6,2.7],[2.4,1.7],[4.5,2.5],[7.1,2.5],[8.8,-2.6],[7.2,-10],[6.1,-19],[11.5,-27],[2.4,-35],[9,-47],[-4.5,-58],[6.4,-68],[It.x+.3,-94.5]];function OC(n){const e=new k0,t=new ci(62,16/9,.06,1500);t.rotation.order="YXZ",e.add(t),n.renderer.toneMappingExposure=1,e.environment=QA(n.renderer);const i=new z0(13623530,.002);e.fog=i;const r=CC(n),s=SC(n,e,r),o=new sC(n,e,r),a=new Df(n,1),l=new Df(n,.5),c=[0,1,2].map(()=>new Df(n,.4)),u=YA(n),h=EC(n,e,u,a,l),f=KA(n,u,h.bobAt,new U(3.75,0,-2.95));e.add(f.group);const p=xC(n),g=yC(n,e,h.sill,p),y=new $A(n,u);t.add(y.root);const v=new dC(n.quality==="low"?300:900);e.add(v.points);const d=zA(n),m=new PC,x=new Qu(16777215,3);x.castShadow=!0;const M=n.quality==="high"?2048:1024;x.shadow.mapSize.set(M,M),x.shadow.camera.left=-13,x.shadow.camera.right=13,x.shadow.camera.top=13,x.shadow.camera.bottom=-13,x.shadow.camera.near=1,x.shadow.camera.far=110,x.shadow.bias=-5e-4,x.shadow.normalBias=.035,e.add(x,x.target);const E=new G1(12375278,5917232,.8);e.add(E);const w=new Qu(14477044,.8);w.position.set(-14,26,40),e.add(w);const _=new ha({color:1182470,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1}),S=new ht(new ei(2,2),_);S.position.z=-.08,S.renderOrder=999,S.visible=!1,t.add(S);const L=FC.map(([fe,Pe],Be)=>{const Dt=p(),Ot=Fv(fe,Pe);return Dt.position.set(fe,Ot+.03,Pe),Dt.rotation.set(1.3,Be*1.7,.4),Dt.scale.setScalar(1.7),e.add(Dt),{model:Dt,at:new U(fe,Ot+.06,Pe),back:0}}),A=[...h.paints.map((fe,Pe)=>({spot:"paint",index:Pe,at:fe,reach:2.7,radius:.062})),...h.rack.map((fe,Pe)=>({spot:"brush",index:Pe,at:fe,reach:2.8,radius:.085})),{spot:"jar",index:0,at:h.jar,reach:2.7,radius:.1},{spot:"squirrel",index:0,at:g.at,reach:3.4,radius:.24},{spot:"fire",index:0,at:h.hearth,reach:3,radius:.5},{spot:"logs",index:0,at:h.basket,reach:3.1,radius:.32},{spot:"logs",index:1,at:h.woodpile,reach:3,radius:.5},{spot:"bob",index:0,at:new U(h.bobAt.x,1.45,h.bobAt.z),reach:4.2,radius:.4},{spot:"hook",index:0,at:h.hook,reach:4.4,radius:.55},...L.map((fe,Pe)=>({spot:"acorn",index:Pe,at:fe.at,reach:2.7,radius:.2}))],R=new U($r.x,0,$r.z),B=new U,D=new U,C=new U,O=new U(0,0,40),W=new xe,N=new xe(0,0),V=new D2,z=new Ge,Z=new Ge(12177106),q=new BA,j=new Set,me=new Set,te=Uv();let pe=$r.yaw,X=$r.pitch,Y=Fa,re=0,de=0,Ie="summer",Te=300,Ue=.36,We=0,ae=0,Ee=0,ye=0,_e=!1,be=!1,Ye=!1,Fe=-1,it=!1,nt=0,tt=.8,G=5,mt=0,je=0,gt=0,Re=0,_t=0,ke=0,Qe=0,P=0,T=0,Q=!1,ve=!1,he=9,Ae=-1,Ne=-1,le=0,ue=26,Ce=-1,F=!1,ce=!1,se=!1;const Me=(fe,Pe=!1)=>{if(!Pe&&le<8)return;const Be=m.pick(fe),Dt=3+Be.length*.05;n.hud.say(`Bob Ross: ${Be}`,Dt),f.speak(Dt*.8),d.play("hum"),le=0,ue=24+Math.random()*16},Le=fe=>fe==="tree"?ju[Ie].tree:UC[fe],k=()=>{const fe=_e||be?Math.min(te.length,1+Math.floor(Ue*1.12*te.length)):15;fe!==Ce&&(Ce=fe,l.redraw(te.slice(0,fe),Ie,fe/12))},ie=()=>{const fe=_C();c.forEach((Pe,Be)=>{const Dt=n.store.get(`wall${Be+1}`);if(typeof Dt=="string"&&Dt.length>5){const Ot=uC(Dt);Pe.redraw(Ot.things,Ot.season,1)}else Pe.redraw(fe[Be],Be===1?"autumn":"summer",1)}),h.setGallery(c.map(Pe=>Pe.texture))},ge=()=>{q.tone(z),h.setPuddle(z,q.total),y.wet(z,q.clean?0:.92)},K=fe=>{de=(fe+Ci.length)%Ci.length,y.hold(de),h.setTool(de),d.play("pick")},I=()=>{if(y.shake(),q.clean){d.play("pick");return}Z.lerp(q.tone(z),.22),h.setWater(Z),q.wash(),ke+=1,ye+=2,d.play("wash"),v.burst(h.jar.x,h.jar.y+.1,h.jar.z,n.reducedMotion?6:26,.9,.7,.012,z.clone().addScalar(.15),-2.4),ge(),(ke===1||Math.random()<.3)&&Me("wash")},$=fe=>{q.add(fe),ve=!0,y.stir(),ge(),d.play("load");const Pe=h.paints[fe];v.burst(Pe.x,Pe.y+.02,Pe.z,6,.24,.4,.01,Ji[fe].tone,-1),q.kinds>=2&&!j.has(q.key())&&(j.add(q.key()),ye+=15,q.kinds>=4?Me("mud"):(j.size===1||Math.random()<.3)&&Me("mix"))},J=(fe,Pe)=>{let Be=Ci[de].kind;Be==="glow"&&Pe<(0-Wt.low)/(Wt.high-Wt.low)-.015&&(Be="flowers"),q.clean?z.set(Le(Be)):q.tone(z),z.offsetHSL((Math.random()-.5)*.014,0,(Math.random()-.5)*.035),y.dab(),he=0,Ae=fe,Ne=Pe,d.play(Be==="mountain"?"knife":"dab");const Dt=o.count(Be)>=ks[Be],Ot=o.nearest(Be,fe,Pe,Dt?9:DC[Be]);let $t;Ot?(o.recoat(Ot,z),$t=Ot,Qe+=1,ye+=3,Qe===1&&Me("coat")):($t=J0(Be,fe,Pe,z,Q0(z)),o.add($t),ye+=NC[Be]),a.redraw(o.things,Ie,o.things.length/20),h.sheet.localToWorld(C.set((fe-.5)*jr.w,(Pe-.5)*jr.h,.02)),v.burst(C.x,C.y,C.z,7,.3,.45,.012,z,-1.4);const kt=$t.place;if(Be!=="glow"){const oe=Math.min(150,kt.depth),ee=oe/kt.depth,ne=Be==="cloud"?0:kt.size*.4;v.burst(kt.x*ee,Fa+(kt.y+ne-Fa)*ee,kt.z*ee,n.reducedMotion?6:22,oe*.045,1.5,oe*.011,new Ge(1.5,1.15,.6).lerp(z,.35),0)}if(Ot){d.play("grow");return}d.play(Be==="tree"||Be==="flowers"?"grow":Be==="glow"?"sky":Be);const b=!me.has(Be);me.add(Be),b&&(ye+=25);const H=Be==="tree"?$t.leafy?"leafy":o.count("tree")>5?"grove":"tree":Be==="glow"?"sky":Be;b?Me(H,!0):Math.random()<.18&&Me(H)},Se=fe=>{if(fe.spot==="paint")$(fe.index);else if(fe.spot==="brush")K(fe.index);else if(fe.spot==="jar")I();else if(fe.spot==="acorn"){const Pe=L[fe.index];Pe.back=48,Pe.model.visible=!1,je+=1,gt+=1,ye+=5,d.play("acorn"),v.burst(Pe.at.x,Pe.at.y,Pe.at.z,8,.5,.6,.02,new Ge(1,.7,.3),0)}else if(fe.spot==="squirrel"){if(je<=0||g.eating){d.play("pick");return}je-=1,Re+=1,ye+=25,g.feed(),d.play("squirrel"),Me("squirrel",Re===1)}else if(fe.spot==="logs"){if(mt>=2||fe.index===0&&G<=0){d.play("pick");return}fe.index===0&&(G-=1,h.setLogs(G)),mt+=1,d.play("pick")}else if(fe.spot==="fire"){if(mt<=0)return;mt-=1,_t+=1,ye+=20,tt=1.25,d.play("log");for(let Pe=0;Pe<26;Pe+=1){const Be=h.embers();v.emit({x:Be.x,y:Be.y,z:Be.z,vx:(Math.random()-.2)*.5,vy:.7+Math.random()*1.2,vz:(Math.random()-.5)*.4,life:1.4,size:.022,r:2.4,g:1,b:.25,lift:.3,drag:.5})}Me("fire",_t===1)}else fe.spot==="bob"&&(P+=1,P<=3&&(ye+=10),Me("visit",!0))},rt=(fe,Pe)=>{const Be=Pe.device==="touch"?"Use":Pe.device==="gamepad"?"X":"E";return fe.spot==="canvas"?"":fe.spot==="paint"?q.clean?Ji[fe.index].name:`Mix in ${Ji[fe.index].name.toLowerCase()}`:fe.spot==="brush"?`${Ci[fe.index].name}: paints ${Ci[fe.index].paints}`:fe.spot==="jar"?q.clean?"The brush is clean":"Wash the brush":fe.spot==="acorn"?`${Be}: pick up the acorn`:fe.spot==="squirrel"?g.eating?"Busy with an acorn":je>0?`${Be}: feed the squirrel`:"The squirrel would like an acorn":fe.spot==="logs"?mt>=2?"Your arms are full":fe.index===0&&G===0?"More logs out on the deck":`${Be}: take a log`:fe.spot==="fire"?mt>0?`${Be}: put a log on the fire`:tt<.45?"The fire could use a log":"A good warm fire":fe.spot==="bob"?`${Be}: talk with Bob Ross`:Ye?"Your painting goes up at sunset":o.things.length>0?`Hold ${Be}: hang your painting and end the day`:"Your painting will hang here tonight"},st=()=>{const fe=o.things.length;return Ye||Ue>.93?"Sunset. A few last touches":fe===0?ve?`Dab your canvas to paint ${Ci[de].paints}`:"Touch the brush to a colour":fe<3?"Dab again. Watch the window":me.has("mountain")?me.has("cloud")?me.has("cabin")?Re===0?je>0?"Feed the squirrel on the sill":"Find an acorn for the squirrel":!me.has("glow")&&!me.has("flowers")?"Brush colour into the sky":tt<.4?mt>0?"Put the log on the fire":"The fire is low. Fetch a log":j.size<3?"Mix a colour of your own":Q?"Paint whatever you like":"Walk down to the lake":"Take the liner brush. Paint a little cabin":"Take the round brush. Paint clouds":"Take the palette knife. Paint a mountain"},ot=()=>{t.updateMatrixWorld(!0),V.setFromCamera(N,t);const fe=V.intersectObject(h.sheet,!1)[0],Pe=fe&&fe.distance<3.4?fe.distance:1/0;let Be=null,Dt=1;for(const Ot of A){if(Ot.spot==="acorn"&&L[Ot.index].back>0||Ot.spot==="brush"&&Ot.index===de)continue;D.copy(Ot.at).sub(V.ray.origin);const $t=D.dot(V.ray.direction);if($t<.1||$t>Pe||D.length()>Ot.reach)continue;const kt=Math.sqrt(Math.max(0,D.lengthSq()-$t*$t))/(Ot.radius+$t*.012);kt<Dt&&(Dt=kt,Be=Ot)}return Be?{target:Be,u:0,v:0}:fe&&Pe<1/0&&fe.uv?{target:{spot:"canvas",index:0,at:fe.point,reach:3.4,radius:1},u:fe.uv.x,v:fe.uv.y}:{target:null,u:0,v:0}},yt=()=>R.x>-5.7&&R.x<5.6&&Math.abs(R.z)<4.1,Mt=()=>{for(let Pe=0;Pe<2;Pe+=1)for(const Be of h.blocks){const Dt=Tt(R.x,Be.x0,Be.x1),Ot=Tt(R.z,Be.z0,Be.z1),$t=R.x-Dt,kt=R.z-Ot,b=Math.hypot($t,kt);if(b>=Kr)continue;if(b>1e-4){R.x=Dt+$t/b*Kr,R.z=Ot+kt/b*Kr;continue}const H=[R.x-Be.x0,Be.x1-R.x,R.z-Be.z0,Be.z1-R.z],oe=H.indexOf(Math.min(...H));oe===0?R.x=Be.x0-Kr:oe===1?R.x=Be.x1+Kr:oe===2?R.z=Be.z0-Kr:R.z=Be.z1+Kr}const fe=R.x>=lt.x0-.2&&R.x<lt.x1+.2&&R.z>lt.z0-1.9&&R.z<lt.z1+.2;!yt()&&!fe&&(s.keepIn(R),o.resolve(R,Kr))},Ft=fe=>{We+=fe;const Pe=JA(Ue);i.color.copy(Pe.horizon),i.density=Pe.fog,x.color.copy(Pe.sun),x.intensity=Pe.strength,E.color.copy(Pe.zenith).lerp(new Ge(1,1,1),.35),E.intensity=Pe.fill*1.15,w.intensity=Pe.fill*1.05,e.environmentIntensity=.24+Pe.fill*.34;const Be=_e&&Math.hypot(R.x,R.z)>14;x.target.position.set(Be?R.x:1,Be?R.y:.5,Be?R.z:-.5),x.position.copy(x.target.position).addScaledVector(yi.uSun.value,55),tt=Math.max(.22,tt-fe/170);const Dt=Tt(tt,0,1);if(h.update(fe,We,Pe,Dt,_e?R:O).door&&_e&&d.play("door"),f.update(fe,We,t.position),g.update(fe,We,_e?R:O,je>0,n.reducedMotion),s.update(fe,We,Pe,t),o.update(fe,We,Pe,n.reducedMotion),k(),Math.random()<fe*(2+Dt*6)){const kt=h.embers();v.emit({x:kt.x,y:kt.y,z:kt.z,vx:.05,vy:.5+Math.random()*.6,vz:(Math.random()-.5)*.2,life:1.2,size:.016,r:2.2,g:.9,b:.25,lift:.2})}if(Math.random()<fe*5){const kt=.12+Pe.dusk*.1;v.emit({x:(Math.random()-.5)*6,y:.5+Math.random()*2.1,z:-3.6+Math.random()*4.4,vx:.02,vy:-.012,vz:.03,life:7,size:.012,r:kt*1.4,g:kt*1.15,b:kt*.8})}n.renderer.getDrawingBufferSize(W),v.update(fe,W.y,t.fov);const $t=!_e||yt();d.update(fe,{fire:Dt*($t?1:.05),outdoors:$t?0:1,water:$t?0:Xt(-30,-76,R.z),dusk:Pe.dusk}),y.root.visible=_e&&Fe<0},en=(fe,Pe,Be,Dt,Ot,$t)=>{t.position.set(fe,Pe,Be),t.lookAt(Dt,Ot,$t)},Bt=()=>{const fe=t.aspect>1.1,Pe=n.reducedMotion?0:Math.sin(We*.16)*.12;en(-1.55+(fe?0:.7),1.78,1.4+Pe,h.hook.x,fe?2.05:1.62,h.hook.z+(fe?.85:0))},vn=()=>{be=!0,_e=!1;const fe=o.things.length;if(fe>0){for(let Pe=3;Pe>1;Pe-=1){const Be=n.store.get(`wall${Pe-1}`);typeof Be=="string"&&n.store.set(`wall${Pe}`,Be)}n.store.set("wall1",cC(o.things,Ie))}n.end({won:!0,title:fe>0?"Your painting is on the wall":"A quiet day in the cabin",reason:fe>0?"The sun is down, the fire is warm, and everything you painted is still standing in the valley.":"The sun is down and the fire is warm. The canvas will be there tomorrow.",results:[{label:"Trees",value:String(o.count("tree"))},{label:"Clouds",value:String(o.count("cloud"))},{label:"Mountains",value:String(o.count("mountain"))},{label:"Little cabins",value:String(o.count("cabin"))},{label:"Colours mixed",value:String(j.size)},{label:"Squirrel fed",value:Re===0?"Not today":Re===1?"Once":Re===2?"Twice":`${Re} times`}]})};let ln=null;const cn=new xe;let oi="";const ql=fe=>{if(n.quality==="low"){fe.render(e,t);return}if(fe.getDrawingBufferSize(cn),!ln){const Be=new ii(cn.x,cn.y,{type:ni,samples:n.quality==="high"?4:0});ln=new DA(fe,Be),ln.addPass(new UA(e,t)),ln.addPass(new oa(new xe(cn.x/2,cn.y/2),.26,.6,1)),ln.addPass(new OA)}const Pe=`${cn.x}x${cn.y}`;Pe!==oi&&(oi=Pe,ln.setSize(cn.x,cn.y)),ln.render()},ma=()=>{o.clear();for(const fe of Uv())o.add(fe,!0);a.redraw(o.things.slice(0,13),Ie,.7)},As={scene:e,camera:t,render:ql,start(fe){Ie=jA(fe.season??""),Te=fe.day==="long"?600:300,Ue=0,Ee=0,ye=0,be=!1,Ye=!1,Fe=-1,it=!1,nt=0,tt=.85,G=5,mt=0,je=0,gt=0,Re=0,_t=0,ke=0,Qe=0,P=0,T=0,Q=!1,ve=!1,he=9,Ae=-1,Ne=-1,Ce=-1,F=!1,ce=!1,se=!1,me.clear(),j.clear(),q.wash(),Z.set(12177106),h.setWater(Z),h.setLogs(G),h.hang(0),o.clear(),o.setSnow(ju[Ie].snow),s.dress(Ie),a.redraw([],Ie,0),ie();for(const Pe of L)Pe.back=0,Pe.model.visible=!0;v.clear(),R.set($r.x,0,$r.z),B.set(0,0,0),pe=$r.yaw,X=$r.pitch,ae=0,Y=Fa,de=0,y.hold(0),h.setTool(0),ge(),S.visible=!1,_e=!0,Me("hello",!0)},update(fe,Pe){if(Ee+=fe,le+=fe,he+=fe,Fe>=0){const et=Fe;Fe+=fe,S.visible=Fe<1.4,_.opacity=Fe<.6?Xt(0,.6,Fe):1-Xt(.7,1.4,Fe),et<.65&&Fe>=.65&&(R.set(-1.3,0,1.4),tt=Math.max(tt,.75)),Fe>=.65&&Bt(),h.hang(Tt((Fe-1.3)/2.6,.001,1)),Fe>3.8&&!it&&(it=!0,d.play("hang"),Me("hang",!0)),Ft(fe),Nv(n.hud.canvas),n.hud.objective(""),Fe>=IC&&vn();return}Ue=Math.min(1,Ue+fe/(Ye?32:Te)),ae+=fe,ae>.25&&(pe-=Pe.look.x,X=Tt(X+Pe.look.y,-1.25,1.2));const Be=yt()?2.2:3.6,Dt=(-Math.sin(pe)*Pe.move.y+Math.cos(pe)*Pe.move.x)*Be,Ot=(-Math.cos(pe)*Pe.move.y-Math.sin(pe)*Pe.move.x)*Be,$t=1-Math.exp(-fe*9);B.x+=(Dt-B.x)*$t,B.z+=(Ot-B.z)*$t,R.x+=B.x*fe,R.z+=B.z*fe,Mt();const kt=yt(),b=Math.hypot(B.x,B.z),H=Fv(R.x,R.z);Y+=(H+Fa-Y)*Math.min(1,fe*11),R.y=H,re+=b*fe;const oe=kt?.72:.95;if(re>oe){re-=oe;const et=R.z<It.near&&H>Ii+.4,dt=!kt&&R.x>lt.x0-.2&&R.x<lt.x1&&R.z>lt.z0-1.6&&R.z<lt.z1;d.play(kt?"step":et||dt?"plank":"grass")}const ee=n.reducedMotion?0:Math.sin(re/oe*Math.PI)*.014*Math.min(1,b/2);t.position.set(R.x,Y+ee,R.z),t.rotation.set(X,pe,0);const ne=ot(),we=ne.target,Xe=Pe.pressed("use")||Pe.pressed("primary");if((we==null?void 0:we.spot)==="canvas"){const et=Math.hypot((ne.u-Ae)*1.5,ne.v-Ne);(Xe&&he>.08||Pe.held("primary")&&he>.17&&et>.034)&&J(ne.u,ne.v)}else(we==null?void 0:we.spot)==="hook"?o.things.length>0&&!Ye&&(Pe.held("use")||Pe.held("primary"))?(nt+=fe/LC,nt>=1&&(nt=0,Ye=!0,Ue=Math.max(Ue,.76))):nt=0:we&&Xe?Se(we):Xe&&y.dab();(we==null?void 0:we.spot)!=="hook"&&(nt=0),Pe.pressed("secondary")&&K(de+1),Pe.pressed("dash")&&I();for(const et of L)et.back<=0||(et.back-=fe,et.back<=0&&(et.model.visible=!0));!kt&&R.x>lt.x0&&(T===0&&(Me("outside",!0),ye+=10),T+=fe,!Q&&R.z<It.near&&(Q=!0,ye+=30,Me("lake",!0))),Ue>.3&&!F&&(F=!0,Me("noon")),Ue>.74&&!ce&&(ce=!0,Me("gold",!0)),Ue>.93&&!se&&(se=!0,Me("sunset",!0)),ue-=fe,ue<=0&&Me(o.things.length===0&&Ee<90?"hint":"quiet");const Oe=we&&(we.spot==="canvas"||we.spot==="paint"||we.spot==="jar")?t.worldToLocal(C.copy(we.at)):null;y.update(fe,We,Oe,Math.min(1,b/2.4),t.aspect<.8?.5:1,n.reducedMotion),Ft(fe);const ze=n.hud;ze.objective(st()),ze.meter("day","Daylight",1-Ue),ze.counter("painted","Painted",String(o.things.length)),ze.counter("acorns","Acorns",String(je)),ze.counter("logs","Logs",mt>0?String(mt):null),q.tone(z);const Ze=Math.max(.001,q.total);oC(ze.canvas,ze.layout(),{prompt:we?rt(we,Pe):"",hold:nt,live:we!==null,wet:(we==null?void 0:we.spot)==="canvas"?q.clean?Le(Ci[de].kind):Zt(z,0,.95):"",tool:Ci[de].name,paints:`Paints ${Ci[de].paints}`,mix:q.clean?"rgba(232, 218, 188, 1)":Zt(z,0,1),parts:q.parts.map((et,dt)=>({tone:Zt(Ji[dt].tone,0,1),share:et/Ze})).filter(et=>et.share>.02)}),Ue>=1&&(Fe=0,Ye=!1)},idle(fe){if(be)Bt();else{_e&&(_e=!1,Fe=-1,Ue=.36,h.hang(0),ma());const Pe=n.reducedMotion?0:Math.sin(We*.09);t.aspect>1.1?en(.25+Pe*.35,1.72,2.35,.75+Pe*.12,1.42,-3):en(1.5+Pe*.2,1.66,1.9,2+Pe*.1,.9,-3)}S.visible=!1,Ft(fe),Nv(n.hud.canvas)},resize(fe,Pe){const Be=fe/Math.max(1,Pe);t.fov=Be<.8?76:Be<1.25?68:60,t.updateProjectionMatrix()},snapshot(){return{score:Math.max(0,Math.floor(ye)),progress:Tt(Fe>=0||be?1:Ue,0,1),health:1,stats:{painted:o.things.length,trees:o.count("tree"),clouds:o.count("cloud"),mountains:o.count("mountain"),cabins:o.count("cabin"),flowers:o.count("flowers"),skies:o.count("glow"),secondCoats:Qe,coloursMixed:j.size,onBrush:Number(q.total.toFixed(2)),tool:de,washes:ke,carriedAcorns:je,carriedLogs:mt,found:gt,fed:Re,tended:_t,talks:P,fire:Number(Tt(tt,0,1).toFixed(2)),secondsOutside:Math.floor(T),x:Number(R.x.toFixed(2)),z:Number(R.z.toFixed(2))}}}};return s.dress(Ie),ie(),ma(),ge(),y.hold(0),As}const zC={title:"Happy Little Trees",tagline:"A day of painting with Bob Ross",briefing:"Dab trees, clouds, a mountain and a little cabin onto your canvas. Each one appears in the valley outside the window. There are no mistakes, and at sunset your painting goes up on the wall.",theme:{accent:"#ffc46b",ink:"#fbf1dc",surface:"#24170d"},actions:{primary:"Paint",secondary:"Brush",use:"Use",dash:"Wash"},options:[{id:"season",label:"Hills",choices:[{id:"summer",label:"Green"},{id:"autumn",label:"Gold"},{id:"winter",label:"White"}]},{id:"day",label:"Day",choices:[{id:"short",label:"5 minutes"},{id:"long",label:"10 minutes"}]}],setup:OC},kC=["primary","secondary","jump","dash","use"],Ov=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],zv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Xc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},BC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Uf=56,HC=.16;class GC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Uf);this.stickVector={x:s/a*(l/Uf),y:-o/a*(l/Uf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Xc[g]&&a.add(Xc[g]);for(const g of this.tapped)Xc[g]&&a.add(Xc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const y=E=>Math.abs(g.axes[E]??0)>HC?g.axes[E]:0,v=y(0),d=y(1),m=y(2),x=y(3);let M=v!==0||d!==0||m!==0||x!==0;i+=v,r-=d,s+=m*2.6*e,o-=x*1.8*e;for(const[E,w]of Object.entries(BC))(f=g.buttons[Number(E)])!=null&&f.pressed&&(a.add(w),M=!0);(p=g.buttons[9])!=null&&p.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const VC=[],Ff={items:VC},kv=Ff==null?void 0:Ff.items,j0=(Array.isArray(kv)?kv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),WC=new Set(j0.map(n=>n.id)),Bv=j0.some(n=>n.kind==="coin"),qc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},XC={low:1,medium:1.5,high:2},qC={low:1e6,medium:16e5,high:16e5},Ap=new Set,Zn=n=>(n&&Ap.size<4e3&&Ap.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Ap],writable:!1,configurable:!1});function He(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function YC(n,e){var Le;await Ay();let t={...qc},i={},r=0;try{const k=JSON.parse(Fn.loadSaved()||"{}");if(k&&typeof k=="object"){const ie=k.settings||{};t={volume:typeof ie.volume=="number"?Math.min(1,Math.max(0,ie.volume)):qc.volume,sensitivity:typeof ie.sensitivity=="number"?Math.min(3,Math.max(.2,ie.sensitivity)):qc.sensitivity,invertY:ie.invertY===!0,quality:["low","medium","high"].includes(ie.quality)?ie.quality:qc.quality,reducedMotion:typeof ie.reducedMotion=="boolean"?ie.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>Fn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=He("canvas",{id:"toki-view",tabindex:0}),u=He("canvas",{id:"toki-hud-canvas"}),h=He("div",{class:"toki-objective"}),f=He("div",{class:"toki-meters"}),p=He("div",{class:"toki-counters"}),g=He("div",{class:"toki-say",role:"status"}),y=He("div",{class:"toki-crosshair",hidden:!0}),v=He("div",{class:"toki-say-room"},[g]),d=He("div",{id:"toki-hud"},[h,f,p,v,y]),m=He("div",{class:"toki-safe"}),x=He("div",{class:"toki-stick",hidden:!0},[He("div",{class:"toki-knob"})]),M=He("div",{class:"toki-touch-buttons",hidden:!0}),E=He("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>nt()}),w=He("div",{id:"toki-screen",hidden:!0}),_=He("div",{id:"toki-shell"},[c,u,d,x,M,E,w,m]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new CA({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=i1,S.toneMapping=xh,S.info.autoReset=!1;let L=1,A=0,R=!1;const B=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ie=Math.sqrt(qC[t.quality]/k),ge=Math.min(window.devicePixelRatio||1,XC[t.quality],ie)*L;Math.abs(ge-S.getPixelRatio())>.01&&S.setPixelRatio(ge)};B();const D=new AudioContext,C=D.createGain(),O=D.createAnalyser();O.fftSize=512,C.gain.value=t.volume,C.connect(O),O.connect(D.destination);const W=new Float32Array(O.fftSize);let N=0;const V=new Map,z=new Map;let Z=0,q=null,j=!1;const me=[],te=()=>{const k=_.getBoundingClientRect(),ie=e.clientWidth||1,ge=e.clientHeight||1,K=cn=>{const oi=cn.getBoundingClientRect();return oi.width<1||oi.height<1?null:Object.freeze({left:Math.floor(oi.left-k.left),top:Math.floor(oi.top-k.top),right:Math.ceil(oi.right-k.left),bottom:Math.ceil(oi.bottom-k.top)})},I=window.getComputedStyle(m),$=cn=>Math.max(0,Math.round(parseFloat(cn)||0)),J=Object.freeze({top:$(I.paddingTop),right:$(I.paddingRight),bottom:$(I.paddingBottom),left:$(I.paddingLeft)}),Se=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),rt=K(h),st=K(f),ot=K(p),yt=K(v),Mt=K(M),Ft=K(E);let en=J.left,Bt=J.top,vn=ie-J.right,ln=ge-J.bottom;for(const cn of[rt,Ft,ot,st,yt])cn&&(cn.top+cn.bottom<ge?Bt=Math.max(Bt,cn.bottom):ln=Math.min(ln,cn.top));return Mt&&Mt.top<ln&&Mt.bottom>Bt&&((Mt.left-en)*(ln-Bt)>=(vn-en)*(Mt.top-Bt)?vn=Math.min(vn,Mt.left):ln=Mt.top),vn=Math.max(en,vn),ln=Math.max(Bt,ln),Object.freeze({width:ie,height:ge,shape:Se==="upright"||Se==="short"?Se:"wide",touch:!E.hidden,inset:J,objective:rt,meters:st,counters:ot,say:yt,actions:Mt,pause:Ft,free:Object.freeze({left:en,top:Bt,right:vn,bottom:ln})})},pe={layout(){return q??(q=te())},onLayout(k){typeof k=="function"&&me.length<8&&me.push(k)},objective(k){h.textContent!==k&&(q=null),h.textContent=Zn(k),h.hidden=!k},meter(k,ie,ge){let K=V.get(k);if(ge===null){K==null||K.row.remove(),V.delete(k),q=null;return}if(!K){q=null;const I=He("div",{class:"toki-meter-fill"}),$=He("div",{class:"toki-meter"},[He("span",{text:Zn(ie)}),He("div",{class:"toki-meter-track"},[I])]);f.append($),K={row:$,fill:I},V.set(k,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ge))*100)}%`},counter(k,ie,ge){let K=z.get(k);if(ge===null){K==null||K.row.remove(),z.delete(k),q=null;return}if(!K){q=null;const I=He("strong"),$=He("div",{class:"toki-counter"},[He("span",{text:Zn(ie)}),I]);p.append($),K={row:$,value:I},z.set(k,K)}K.value.textContent!==ge&&((K.value.textContent||"").length!==ge.length&&(q=null),K.value.textContent=Zn(ge))},say(k,ie=4){g.textContent=Zn(k),g.hidden=!k,q=null,window.clearTimeout(Z),k&&(Z=window.setTimeout(()=>{g.hidden=!0,q=null},ie*1e3))},crosshair(k){y.hidden=!k},canvas:u},X=()=>{var k;pe.objective("");for(const ie of[...V.keys()])pe.meter(ie,"",null);for(const ie of[...z.keys()])pe.counter(ie,"",null);pe.say(""),pe.crosshair(!1),(k=u.getContext("2d"))==null||k.clearRect(0,0,u.width,u.height)};let Y=a?"preview":"title",re=!1,de={title:"",reason:"",results:[],newBest:!1};const Ie=(k,ie)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,ie):"",Te={renderer:S,audio:{ctx:D,out:C},hud:pe,owns:k=>WC.has(k)&&Fn.owns(k),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(k,ie){const ge=document.createElement("canvas");return ge.width=Math.max(1,Math.min(4096,Math.floor(k))),ge.height=Math.max(1,Math.min(4096,Math.floor(ie))),ge},end(k){if(Y!=="playing")return;Y="ended",re=!!(k!=null&&k.won),We.releaseAll(),ye();const ie=Math.max(0,Math.floor(_e.snapshot().score||0)),ge=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(I=>({label:Ie(I==null?void 0:I.label,24),value:Ie(I==null?void 0:I.value,24)})).filter(I=>I.label&&I.value),K=ie>r;K&&(r=ie,s()),de={title:Ie(k==null?void 0:k.title,40),reason:Ie(k==null?void 0:k.reason,160),results:ge,newBest:K},Fn.gameOver(ie,re),ve("ended")},store:{get:k=>i[k],set(k,ie){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof ie=="string"?ie.slice(0,120):ie,s())}}};if(a){const k=(o.get("preview")||"").split(",").filter(Boolean);Fn.setOwnedForPreview(k),d.hidden=!0;const ie=new k0;ie.background=new Ge(1645345),ie.add(new G1(14673663,2105898,1.1));const ge=new Qu(16777215,2.4);ge.position.set(3,5,4),ge.castShadow=!0,ie.add(ge);const K=new Qu(10467327,1.2);K.position.set(-4,2,-3),ie.add(K);const I=new ht(new fa(1.6,48),new Hn({color:2369070,roughness:.9}));I.rotation.x=-Math.PI/2,I.receiveShadow=!0,ie.add(I);const $=n.preview?n.preview(Te,k):new Pt,J=new bs().setFromObject($),Se=J.getSize(new U),rt=J.getCenter(new U),st=1.5/Math.max(Se.x,Se.y,Se.z,.001),ot=new Pt;$.position.sub(rt),ot.add($),ot.scale.setScalar(st),ot.position.y=Se.y*st/2+.02,ie.add(ot);const yt=new ci(38,1,.1,50);yt.position.set(2.1,1.5,2.6),yt.lookAt(0,.7,0);const Mt=()=>{const Bt=e.clientWidth||1,vn=e.clientHeight||1;S.setSize(Bt,vn,!1),yt.aspect=Bt/vn,yt.updateProjectionMatrix()};new ResizeObserver(Mt).observe(e),Mt();let Ft=0;const en=Bt=>{l||(ot.rotation.y=Bt*6e-4),S.info.reset(),S.render(ie,yt),Ft+=1,Fn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ft,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Kc,audioPeak:0,camera:[yt.position.x,yt.position.y,yt.position.z],yaw:0,pitch:0,device:"keyboard"}),Ft===3&&Fn.ready(),window.requestAnimationFrame(en)};window.requestAnimationFrame(en);return}const Ue=kC.filter(k=>typeof n.actions[k]=="string"),We=new GC({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Y==="playing"?nt():Y==="paused"&&je==="pause"&&tt()},onTouch:()=>{gt=!0,Re()},onStick:k=>{x.hidden=!k,k&&(x.style.left=`${k.x}px`,x.style.top=`${k.y}px`,x.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of Ue){const ie=He("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:Zn(n.actions[k])}),ge=K=>I=>{I.preventDefault(),We.setTouchAction(k,K)};ie.addEventListener("pointerdown",ge(!0));for(const K of["pointerup","pointercancel","pointerleave"])ie.addEventListener(K,ge(!1));M.append(ie)}let ae=!1;const Ee=()=>{var k;if(We.device==="keyboard")try{const ie=c.requestPointerLock();(k=ie==null?void 0:ie.catch)==null||k.call(ie,()=>{})}catch{}},ye=()=>{document.pointerLockElement&&document.exitPointerLock(),ae=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ae=!0:ae&&Y==="playing"&&(ae=!1,nt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Y==="playing"&&nt()}),c.addEventListener("pointerdown",k=>{window.focus(),Y==="playing"&&k.pointerType==="mouse"&&Ee()});const _e=n.setup(Te),be={};for(const k of n.options||[])be[k.id]=((Le=k.choices[0])==null?void 0:Le.id)??"";let Ye=0,Fe=0;const it=()=>{X(),We.releaseAll(),_e.start({...be}),Ye=0,Fe=0,N=0,Y="playing",ve(null),D.resume(),Fn.gameplayStart(),Ee(),R=!1,A=0},nt=()=>{Y==="playing"&&(Y="paused",We.releaseAll(),ye(),D.suspend(),ve("pause"))},tt=()=>{Y==="paused"&&(Y="playing",ve(null),D.resume(),Ee())},G=()=>{X(),Y="title",D.resume(),ve("title")};Fn.onPause(()=>nt()),Fn.onContinue(()=>{Y!=="ended"||re||!Bv||!_e.resume||(We.releaseAll(),_e.resume(),Y="playing",ve(null),D.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||je!=="title"&&je!=="ended"&&je!=="pause"||(k.preventDefault(),je==="pause"?tt():it())});const mt=k=>{var ie;k&&(window.parent===window||(ie=navigator.userActivation)!=null&&ie.hasBeenActive)&&k.focus({preventScroll:!0})};let je=null,gt=!1;function Re(){const k=gt&&je===null;M.hidden===k&&(q=null,j=!0),M.hidden=!k,E.hidden=!k}let _t="title";const ke=(k,ie,ge,K=!1)=>He("button",{id:k,type:"button",class:K?"toki-button toki-primary":"toki-button",text:ie,onclick:ge}),Qe=(k,ie,ge,K)=>He("div",{class:"toki-field"},[He("span",{class:"toki-label",text:k}),He("div",{class:"toki-segmented",role:"group","aria-label":k},ie.map(I=>He("button",{type:"button",class:"toki-segment","aria-pressed":String(ge()===I.id),text:I.label,onclick:()=>{K(I.id),ve(je)}})))]),P=(k,ie,ge,K,I,$)=>{const J=He("input",{type:"range",min:ie,max:ge,step:K,value:I,"aria-label":k,oninput:()=>{$(Number(J.value)),s()}});return He("label",{class:"toki-field"},[He("span",{class:"toki-label",text:k}),J])},T=(k,ie,ge)=>{const K=He("input",{type:"checkbox","aria-label":k,oninput:()=>{ge(K.checked),s()}});return K.checked=ie,He("label",{class:"toki-field toki-toggle"},[He("span",{class:"toki-label",text:k}),K])},Q=()=>j0.length>0&&Fn.hasStore()?ke("toki-store","Store",()=>Fn.openStore()):null;function ve(k){if(je=k,Re(),w.hidden=k===null,w.dataset.screen=k??"",d.hidden=Y!=="playing"&&Y!=="paused",q=null,k===null){w.replaceChildren(),mt(c);return}let ie;if(k==="title")ie=He("div",{class:"toki-panel toki-title"},[He("h1",{text:Zn(n.title)}),He("p",{class:"toki-tagline",text:Zn(n.tagline)}),He("p",{class:"toki-briefing",text:Zn(n.briefing)}),...(n.options||[]).map(ge=>Qe(Zn(ge.label),ge.choices.map(K=>({id:K.id,label:Zn(K.label)})),()=>be[ge.id],K=>{be[ge.id]=K})),He("div",{class:"toki-row"},[ke("toki-play","Play",it,!0),Q(),ke("toki-settings","Settings",()=>{_t="title",ve("settings")}),ke("toki-controls","Controls",()=>{_t="title",ve("controls")})])]);else if(k==="pause")ie=He("div",{class:"toki-panel"},[He("h2",{text:"Paused"}),He("div",{class:"toki-column"},[ke("toki-resume","Resume",tt,!0),Q(),ke("toki-settings","Settings",()=>{_t="pause",ve("settings")}),ke("toki-controls","Controls",()=>{_t="pause",ve("controls")}),ke("toki-restart","Restart",it),ke("toki-title","Quit to title",G)])]);else if(k==="ended"){const ge=Math.max(0,Math.floor(_e.snapshot().score||0)),K=I=>I.toLocaleString("en-US");ie=He("div",{class:`toki-panel toki-ended ${re?"toki-won":"toki-lost"}`},[He("p",{class:"toki-tagline",text:re?"Run complete":"Run over"}),He("h2",{text:Zn(de.title)||(re?"You made it":"Not this time")}),de.reason?He("p",{class:"toki-briefing",text:Zn(de.reason)}):null,He("div",{class:"toki-scoreline"},[He("div",{class:"toki-score"},[He("span",{class:"toki-label",text:"Score"}),He("strong",{text:K(ge)})]),He("div",{class:"toki-score toki-best"},[He("span",{class:"toki-label",text:de.newBest?"New best":"Best"}),He("strong",{text:K(Math.max(r,ge))})])]),de.results.length?He("dl",{class:"toki-results"},de.results.flatMap(I=>[He("dt",{text:Zn(I.label)}),He("dd",{text:Zn(I.value)})])):null,He("div",{class:"toki-row"},[ke("toki-again","Play again",it,!0),!re&&Bv&&_e.resume&&Fn.hasContinue()?ke("toki-continue","Continue",()=>Fn.offerContinue()):null,Q(),ke("toki-title","Title",G)])])}else if(k==="settings")ie=He("div",{class:"toki-panel"},[He("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,ge=>{t.volume=ge,C.gain.value=ge}),P("Look sensitivity",.2,3,.1,t.sensitivity,ge=>{t.sensitivity=ge}),T("Invert look up and down",t.invertY,ge=>{t.invertY=ge}),Qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ge=>{t.quality=ge,S.shadowMap.enabled=ge!=="low",L=1,R=!1,A=0,B(),s()}),T("Reduce motion",t.reducedMotion,ge=>{t.reducedMotion=ge}),He("div",{class:"toki-row"},[ke("toki-back","Back",()=>ve(_t),!0)])]);else{const ge=[["Move",Ov[0][1],"Left stick"],["Look",Ov[1][1],"Right stick"],...Ue.map(K=>[n.actions[K],zv[K].keyboard,zv[K].controller]),["Pause","Esc or P","Start"]];ie=He("div",{class:"toki-panel"},[He("h2",{text:"Controls"}),He("table",{class:"toki-table"},[He("thead",{},[He("tr",{},[He("th",{text:""}),He("th",{text:"Keyboard and mouse"}),He("th",{text:"Controller"})])]),He("tbody",{},ge.map(([K,I,$])=>He("tr",{},[He("th",{text:K}),He("td",{text:I}),He("td",{text:$})])))]),He("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),He("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),He("div",{class:"toki-row"},[ke("toki-back","Back",()=>ve(_t),!0)])])}w.replaceChildren(ie),w.scrollTop=0,mt(ie.querySelector(".toki-primary"))}const he=()=>{var ge;const k=e.clientWidth||1,ie=e.clientHeight||1;B(),S.setSize(k,ie,!1),_e.camera.aspect=k/ie,_e.camera.updateProjectionMatrix(),u.width=k,u.height=ie,q=null,j=!0,(ge=_e.resize)==null||ge.call(_e,k,ie)};new ResizeObserver(he).observe(e),he();const Ae=new U,Ne=new U;let le=Kc;const ue=()=>{const k=_e.scene,ie={...Kc,environment:k.environment!==null,fog:k.fog!==null,post:typeof _e.render=="function"};return k.traverseVisible(ge=>{if(ge instanceof Wl){ie.lights+=1,ge.castShadow&&(ie.shadowLights+=1);return}if(!(ge instanceof ht))return;ie.meshes+=1,ge.castShadow&&(ie.casters+=1);const K=Array.isArray(ge.material)?ge.material[0]:ge.material;K&&(K instanceof Hn?(ie.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(ie.textured+=1),(K.bumpMap||K.normalMap)&&(ie.relief+=1),(ie.environment||K.envMap)&&(ie.reflecting+=1)):K instanceof E2||K instanceof w2||K instanceof Zg?(ie.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(ie.textured+=1),(K.bumpMap||K.normalMap)&&(ie.relief+=1),!(K instanceof Zg)&&K.envMap&&(ie.reflecting+=1)):K instanceof ha?ie.unlit+=1:ie.custom+=1)}),ie},Ce=[];let F=performance.now(),ce=0,se=0;const Me=k=>{var rt;const ie=(k-F)/1e3;F=k;const ge=Math.min(Math.max(ie,0),1/20);if(se+=1,j){j=!1;const st=pe.layout();for(const ot of me)ot(st)}Y==="playing"?(We.beginFrame(ge),_e.update(ge,We),Ye+=1,Fe+=ge):(Y==="title"||Y==="ended")&&((rt=_e.idle)==null||rt.call(_e,ge)),S.info.reset(),_e.render?_e.render(S):S.render(_e.scene,_e.camera);const K=ie>.25;Y!=="paused"&&!K&&(Ce.push(ie),Ce.length>90&&Ce.shift());const I=Ce.reduce((st,ot)=>st+ot,0)/Math.max(1,Ce.length),$=I>0?1/I:0;if(se%6===0&&D.state==="running"){O.getFloatTimeDomainData(W);let st=0;for(let ot=0;ot<W.length;ot+=1)st+=W[ot]*W[ot];N=Math.max(N,Math.sqrt(st/W.length))}if(K)ce=0;else if(Y!=="paused"&&Ce.length>=45&&!R){if(A>0)$<A*1.1&&(R=!0,L=1,B(),Ce.length=0),A=0,ce=0;else if(ce=$<50?ce+ie:0,ce>1.5&&L>.5){const st=L===1;st&&(A=$),L=Math.max(.5,L*(st?.7:.85)),B(),ce=0,Ce.length=0}}(se===2||se%60===0)&&(le=ue());const J=_e.snapshot();_e.camera.getWorldPosition(Ne),_e.camera.getWorldDirection(Ae);const Se={phase:Y,score:Math.max(0,Math.floor(J.score||0)),progress:Math.min(1,Math.max(0,J.progress||0)),health:Math.min(1,Math.max(0,J.health??1)),stats:J.stats||{},tick:Ye,runSeconds:Fe,fps:$,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:le,audioPeak:N,camera:[Ne.x,Ne.y,Ne.z],yaw:Math.atan2(Ae.x,Ae.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ae.y))),device:We.device};Fn.report(Se),se===2&&Fn.ready(),window.requestAnimationFrame(Me)};ve("title"),window.requestAnimationFrame(Me)}function $C(){const n=qa.useRef(null),e=qa.useRef(!1);return qa.useEffect(()=>{e.current||!n.current||(e.current=!0,YC(zC,n.current))},[]),Qv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}n1(document.getElementById("root")).render(Qv.jsx($C,{}));
