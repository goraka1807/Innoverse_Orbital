(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var xd={exports:{}},dl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function TE(){if(Tv)return dl;Tv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return dl.Fragment=e,dl.jsx=i,dl.jsxs=i,dl}var bv;function bE(){return bv||(bv=1,xd.exports=TE()),xd.exports}var Pt=bE(),Md={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Av;function AE(){if(Av)return oe;Av=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(T){return T===null||typeof T!="object"?null:(T=M&&T[M]||T["@@iterator"],typeof T=="function"?T:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,y={};function U(T,H,ht){this.props=T,this.context=H,this.refs=y,this.updater=ht||A}U.prototype.isReactComponent={},U.prototype.setState=function(T,H){if(typeof T!="object"&&typeof T!="function"&&T!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,T,H,"setState")},U.prototype.forceUpdate=function(T){this.updater.enqueueForceUpdate(this,T,"forceUpdate")};function O(){}O.prototype=U.prototype;function w(T,H,ht){this.props=T,this.context=H,this.refs=y,this.updater=ht||A}var V=w.prototype=new O;V.constructor=w,x(V,U.prototype),V.isPureReactComponent=!0;var z=Array.isArray;function L(){}var I={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function R(T,H,ht){var rt=ht.ref;return{$$typeof:o,type:T,key:H,ref:rt!==void 0?rt:null,props:ht}}function F(T,H){return R(T.type,H,T.props)}function W(T){return typeof T=="object"&&T!==null&&T.$$typeof===o}function tt(T){var H={"=":"=0",":":"=2"};return"$"+T.replace(/[=:]/g,function(ht){return H[ht]})}var mt=/\/+/g;function dt(T,H){return typeof T=="object"&&T!==null&&T.key!=null?tt(""+T.key):H.toString(36)}function k(T){switch(T.status){case"fulfilled":return T.value;case"rejected":throw T.reason;default:switch(typeof T.status=="string"?T.then(L,L):(T.status="pending",T.then(function(H){T.status==="pending"&&(T.status="fulfilled",T.value=H)},function(H){T.status==="pending"&&(T.status="rejected",T.reason=H)})),T.status){case"fulfilled":return T.value;case"rejected":throw T.reason}}throw T}function at(T,H,ht,rt,St){var zt=typeof T;(zt==="undefined"||zt==="boolean")&&(T=null);var Ct=!1;if(T===null)Ct=!0;else switch(zt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(T.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=T._init,at(Ct(T._payload),H,ht,rt,St)}}if(Ct)return St=St(T),Ct=rt===""?"."+dt(T,0):rt,z(St)?(ht="",Ct!=null&&(ht=Ct.replace(mt,"$&/")+"/"),at(St,H,ht,"",function(Jt){return Jt})):St!=null&&(W(St)&&(St=F(St,ht+(St.key==null||T&&T.key===St.key?"":(""+St.key).replace(mt,"$&/")+"/")+Ct)),H.push(St)),1;Ct=0;var bt=rt===""?".":rt+":";if(z(T))for(var wt=0;wt<T.length;wt++)rt=T[wt],zt=bt+dt(rt,wt),Ct+=at(rt,H,ht,zt,St);else if(wt=E(T),typeof wt=="function")for(T=wt.call(T),wt=0;!(rt=T.next()).done;)rt=rt.value,zt=bt+dt(rt,wt++),Ct+=at(rt,H,ht,zt,St);else if(zt==="object"){if(typeof T.then=="function")return at(k(T),H,ht,rt,St);throw H=String(T),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(T).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function K(T,H,ht){if(T==null)return T;var rt=[],St=0;return at(T,rt,"","",function(zt){return H.call(ht,zt,St++)}),rt}function et(T){if(T._status===-1){var H=T._result,ht=H();ht.then(function(rt){(T._status===0||T._status===-1)&&(T._status=1,T._result=rt,ht.status===void 0&&(ht.status="fulfilled",ht.value=rt))},function(rt){(T._status===0||T._status===-1)&&(T._status=2,T._result=rt,ht.status===void 0&&(ht.status="rejected",ht.reason=rt))}),T._status===-1&&(T._status=0,T._result=ht)}if(T._status===1)return T._result.default;throw T._result}var J=typeof reportError=="function"?reportError:function(T){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof T=="object"&&T!==null&&typeof T.message=="string"?String(T.message):String(T),error:T});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",T);return}console.error(T)};function ct(T){var H=I.T,ht={};ht.types=H!==null?H.types:null,I.T=ht;try{var rt=T(),St=I.S;St!==null&&St(ht,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(L,J)}catch(zt){J(zt)}finally{H!==null&&ht.types!==null&&(H.types=ht.types),I.T=H}}function vt(T){var H=I.T;if(H!==null){var ht=H.types;ht===null?H.types=[T]:ht.indexOf(T)===-1&&ht.push(T)}else ct(vt.bind(null,T))}var At={map:K,forEach:function(T,H,ht){K(T,function(){H.apply(this,arguments)},ht)},count:function(T){var H=0;return K(T,function(){H++}),H},toArray:function(T){return K(T,function(H){return H})||[]},only:function(T){if(!W(T))throw Error("React.Children.only expected to receive a single React element child.");return T}};return oe.Activity=m,oe.Children=At,oe.Component=U,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=w,oe.StrictMode=s,oe.Suspense=p,oe.ViewTransition=S,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,oe.__COMPILER_RUNTIME={__proto__:null,c:function(T){return I.H.useMemoCache(T)}},oe.addTransitionType=vt,oe.cache=function(T){return function(){return T.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(T,H,ht){if(T==null)throw Error("The argument must be a React element, but you passed "+T+".");var rt=x({},T.props),St=T.key;if(H!=null)for(zt in H.key!==void 0&&(St=""+H.key),H)!N.call(H,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&H.ref===void 0||(rt[zt]=H[zt]);var zt=arguments.length-2;if(zt===1)rt.children=ht;else if(1<zt){for(var Ct=Array(zt),bt=0;bt<zt;bt++)Ct[bt]=arguments[bt+2];rt.children=Ct}return R(T.type,St,rt)},oe.createContext=function(T){return T={$$typeof:h,_currentValue:T,_currentValue2:T,_threadCount:0,Provider:null,Consumer:null},T.Provider=T,T.Consumer={$$typeof:f,_context:T},T},oe.createElement=function(T,H,ht){var rt,St={},zt=null;if(H!=null)for(rt in H.key!==void 0&&(zt=""+H.key),H)N.call(H,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(St[rt]=H[rt]);var Ct=arguments.length-2;if(Ct===1)St.children=ht;else if(1<Ct){for(var bt=Array(Ct),wt=0;wt<Ct;wt++)bt[wt]=arguments[wt+2];St.children=bt}if(T&&T.defaultProps)for(rt in Ct=T.defaultProps,Ct)St[rt]===void 0&&(St[rt]=Ct[rt]);return R(T,zt,St)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(T){return{$$typeof:d,render:T}},oe.isValidElement=W,oe.lazy=function(T){return{$$typeof:v,_payload:{_status:-1,_result:T},_init:et}},oe.memo=function(T,H){return{$$typeof:g,type:T,compare:H===void 0?null:H}},oe.startTransition=ct,oe.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},oe.use=function(T){return I.H.use(T)},oe.useActionState=function(T,H,ht){return I.H.useActionState(T,H,ht)},oe.useCallback=function(T,H){return I.H.useCallback(T,H)},oe.useContext=function(T){return I.H.useContext(T)},oe.useDebugValue=function(){},oe.useDeferredValue=function(T,H){return I.H.useDeferredValue(T,H)},oe.useEffect=function(T,H){return I.H.useEffect(T,H)},oe.useEffectEvent=function(T){return I.H.useEffectEvent(T)},oe.useId=function(){return I.H.useId()},oe.useImperativeHandle=function(T,H,ht){return I.H.useImperativeHandle(T,H,ht)},oe.useInsertionEffect=function(T,H){return I.H.useInsertionEffect(T,H)},oe.useLayoutEffect=function(T,H){return I.H.useLayoutEffect(T,H)},oe.useMemo=function(T,H){return I.H.useMemo(T,H)},oe.useOptimistic=function(T,H){return I.H.useOptimistic(T,H)},oe.useReducer=function(T,H,ht){return I.H.useReducer(T,H,ht)},oe.useRef=function(T){return I.H.useRef(T)},oe.useState=function(T){return I.H.useState(T)},oe.useSyncExternalStore=function(T,H,ht){return I.H.useSyncExternalStore(T,H,ht)},oe.useTransition=function(){return I.H.useTransition()},oe.version="19.3.1",oe}var Rv;function Qp(){return Rv||(Rv=1,Md.exports=AE()),Md.exports}var Le=Qp(),Ed={exports:{}},pl={},Td={exports:{}},bd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cv;function RE(){return Cv||(Cv=1,(function(o){function e(k,at){var K=k.length;k.push(at);t:for(;0<K;){var et=K-1>>>1,J=k[et];if(0<l(J,at))k[et]=at,k[K]=J,K=et;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var at=k[0],K=k.pop();if(K!==at){k[0]=K;t:for(var et=0,J=k.length,ct=J>>>1;et<ct;){var vt=2*(et+1)-1,At=k[vt],T=vt+1,H=k[T];if(0>l(At,K))T<J&&0>l(H,At)?(k[et]=H,k[T]=K,et=T):(k[et]=At,k[vt]=K,et=vt);else if(T<J&&0>l(H,K))k[et]=H,k[T]=K,et=T;else break t}}return at}function l(k,at){var K=k.sortIndex-at.sortIndex;return K!==0?K:k.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,m=null,S=3,M=!1,E=!1,A=!1,x=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function w(k){for(var at=i(g);at!==null;){if(at.callback===null)s(g);else if(at.startTime<=k)s(g),at.sortIndex=at.expirationTime,e(p,at);else break;at=i(g)}}function V(k){if(A=!1,w(k),!E)if(i(p)!==null)E=!0,z||(z=!0,W());else{var at=i(g);at!==null&&dt(V,at.startTime-k)}}var z=!1,L=-1,I=5,N=-1;function R(){return x?!0:!(o.unstable_now()-N<I)}function F(){if(x=!1,z){var k=o.unstable_now();N=k;var at=!0;try{t:{E=!1,A&&(A=!1,U(L),L=-1),M=!0;var K=S;try{e:{for(w(k),m=i(p);m!==null&&!(m.expirationTime>k&&R());){var et=m.callback;if(typeof et=="function"){m.callback=null,S=m.priorityLevel;var J=et(m.expirationTime<=k);if(k=o.unstable_now(),typeof J=="function"){m.callback=J,w(k),at=!0;break e}m===i(p)&&s(p),w(k)}else s(p);m=i(p)}if(m!==null)at=!0;else{var ct=i(g);ct!==null&&dt(V,ct.startTime-k),at=!1}}break t}finally{m=null,S=K,M=!1}at=void 0}}finally{at?W():z=!1}}}var W;if(typeof O=="function")W=function(){O(F)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,mt=tt.port2;tt.port1.onmessage=F,W=function(){mt.postMessage(null)}}else W=function(){y(F,0)};function dt(k,at){L=y(function(){k(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(k){switch(S){case 1:case 2:case 3:var at=3;break;default:at=S}var K=S;S=at;try{return k()}finally{S=K}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(k,at){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var K=S;S=k;try{return at()}finally{S=K}},o.unstable_scheduleCallback=function(k,at,K){var et=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?et+K:et):K=et,k){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=K+J,k={id:v++,callback:at,priorityLevel:k,startTime:K,expirationTime:J,sortIndex:-1},K>et?(k.sortIndex=K,e(g,k),i(p)===null&&k===i(g)&&(A?(U(L),L=-1):A=!0,dt(V,K-et))):(k.sortIndex=J,e(p,k),E||M||(E=!0,z||(z=!0,W()))),k},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(k){var at=S;return function(){var K=S;S=at;try{return k.apply(this,arguments)}finally{S=K}}}})(bd)),bd}var wv;function CE(){return wv||(wv=1,Td.exports=RE()),Td.exports}var Ad={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv;function wE(){if(Dv)return On;Dv=1;var o=Qp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(v){return{$$typeof:f,_reason:v}},On.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},On.flushSync=function(v){var m=p.T,S=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=S,s.d.f()}},On.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},On.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},On.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:A}):S==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},On.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin);s.d.L(v,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},On.requestFormReset=function(v){s.d.r(v)},On.unstable_batchedUpdates=function(v,m){return v(m)},On.useFormState=function(v,m,S){return p.H.useFormState(v,m,S)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var Nv;function DE(){if(Nv)return Ad.exports;Nv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ad.exports=wE(),Ad.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function NE(){if(Uv)return pl;Uv=1;var o=CE(),e=Qp(),i=DE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return p(c),t;if(u===r)return p(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var _=!1,b=c.child;b;){if(b===a){_=!0,a=c,r=u;break}if(b===r){_=!0,r=c,a=u;break}b=b.sibling}if(!_){for(b=u.child;b;){if(b===a){_=!0,a=u,r=c;break}if(b===r){_=!0,r=u,a=c;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function O(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function w(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,I=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),mt=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),ct=Symbol.for("react.activity"),vt=Symbol.for("react.legacy_hidden"),At=Symbol.for("react.memo_cache_sentinel"),T=Symbol.for("react.view_transition"),H=Symbol.for("react.recoverable"),ht=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=ht&&t[ht]||t["@@iterator"],typeof t=="function"?t:null)}var St=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===St?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case tt:return"Profiler";case W:return"StrictMode";case at:return"Suspense";case K:return"SuspenseList";case ct:return"Activity";case T:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case dt:return t.displayName||"Context";case mt:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case et:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case J:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var Ct=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Jt={pending:!1,data:null,method:null,action:null},G=[],en=-1;function se(t){return{current:t}}function Lt(t){0>en||(t.current=G[en],G[en]=null,en--)}function Tt(t,n){en++,G[en]=t.current,t.current=n}var ie=se(null),kt=se(null),P=se(null),C=se(null);function ot(t,n){switch(Tt(P,n),Tt(kt,t),Tt(ie,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?L0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=L0(n),t=O0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(ie),Tt(ie,t)}function xt(){Lt(ie),Lt(kt),Lt(P)}function Et(t){var n=t.memoizedState;n!==null&&(Br._currentValue=n.memoizedState,Tt(C,t)),n=ie.current;var a=O0(n,t.type);n!==a&&(Tt(kt,t),Tt(ie,a))}function yt(t){kt.current===t&&(Lt(ie),Lt(kt)),C.current===t&&(Lt(C),Br._currentValue=Jt)}var Zt,Ft;function Vt(t){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",Ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+t+Ft}var ve=!1;function Dt(t,n){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Ot){var q=Ot}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Ot){q=Ot}_t=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){q=Ot}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Ot){if(Ot&&q&&typeof Ot.stack=="string")return[Ot.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),_=u[0],b=u[1];if(_&&b){var B=_.split(`
`),Z=b.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Z.length&&!Z[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===Z.length)for(r=B.length-1,c=Z.length-1;1<=r&&0<=c&&B[r]!==Z[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==Z[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==Z[c]){var lt=`
`+B[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=c);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Dt(t.type,!1);case 11:return Dt(t.type.render,!1);case 1:return Dt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,qt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,ue=o.unstable_shouldYield,Be=o.unstable_requestPaint,Y=o.unstable_now,Ht=o.unstable_getCurrentPriorityLevel,pt=o.unstable_ImmediatePriority,Mt=o.unstable_UserBlockingPriority,Gt=o.unstable_NormalPriority,Xt=o.unstable_LowPriority,ce=o.unstable_IdlePriority,Qe=o.log,vn=o.unstable_setDisableYieldValue,be=null,je=null;function yn(t){if(typeof Qe=="function"&&vn(t),je&&typeof je.setStrictMode=="function")try{je.setStrictMode(be,t)}catch{}}var In=Math.clz32?Math.clz32:Mo,Ll=Math.log,$i=Math.LN2;function Mo(t){return t>>>=0,t===0?32:31-(Ll(t)/$i|0)|0}var ps=256,ms=262144,ta=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?c=Bi(r):(_&=b,_!==0?c=Bi(_):a||(a=b&~t,a!==0&&(c=Bi(a))))):(b=r&~u,b!==0?c=Bi(b):_!==0?c=Bi(_):a||(a=r&~t,a!==0&&(c=Bi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-In(a),c=1<<r;n|=t[r],a&=~c}return n}function ju(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function To(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Zu(t,n,a,r,c,u){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,B=t.expirationTimes,Z=t.hiddenUpdates;for(a=_&~a;0<a;){var lt=31-In(a),_t=1<<lt;b[lt]=0,B[lt]=-1;var q=Z[lt];if(q!==null)for(Z[lt]=null,lt=0;lt<q.length;lt++){var st=q[lt];st!==null&&(st.lane&=-536870913)}a&=~_t}r!==0&&Pl(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(_&~n))}function Pl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-In(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-In(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(t.suspendedLanes|n))!==0?0:a}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ft(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:_v(t.type))}function Rt(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var Ut=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Ut,It="__reactProps$"+Ut,te="__reactContainer$"+Ut,re="__reactEvents$"+Ut,$t="__reactListeners$"+Ut,Ae="__reactHandles$"+Ut,we="__reactResources$"+Ut,Ye="__reactMarker$"+Ut,Ve="__reactLoad$"+Ut;function ye(t){delete t[Nt],delete t[It],delete t[$t],delete t[Ae]}function Kt(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[te]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Q0(t);t!==null;){if(a=t[Nt])return a;t=Q0(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[Nt]||t[te]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Sn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Ye]=!0}function zn(t){t[Ve]=void 0}var Ca=new Set,Xe={};function on(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},er={};function na(t){return ae.call(er,t)?!0:ae.call(Cn,t)?!1:Rn.test(t)?er[t]=!0:(Cn[t]=!0,!1)}var De=!1;function ym(){var t=De;return De=!1,t}function Il(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Sm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function kS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,u.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ku(t){if(!t._valueTracker){var n=Sm(t)?"checked":"value";t._valueTracker=kS(t,n,""+t[n])}}function xm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Sm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var YS=/[\n"\\]/g;function pi(t){return t.replace(YS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Qu(t,n,a,r,c,u,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Ju(t,ni(t.value)):Ju(t,ni(n)):a!=null?Ju(t,ni(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ni(b):t.removeAttribute("name")}function Mm(t,n,a,r,c,u,_,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Ku(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Ku(t)}function Ju(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function nr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Em(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function Tm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Ku(t)}function ir(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var qS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function bm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||qS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Am(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(bm(t,c,r),De=!0)}else for(var u in n)n.hasOwnProperty(u)&&bm(t,u,n[u])}function $u(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var WS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return jS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var tf=null;function ef(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ar=null,sr=null;function Rm(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[It]||null;t:switch(t=n.stateNode,n.type){case"input":if(Qu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[It]||null;if(!c)throw Error(s(90));Qu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&xm(r)}break t;case"textarea":Em(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&nr(t,!!a.multiple,n,!1)}}}var nf=!1;function Cm(t,n,a){if(nf)return t(n,a);nf=!0;try{var r=t(n);return r}finally{if(nf=!1,(ar!==null||sr!==null)&&(Bc(),ar&&(n=ar,t=sr,sr=ar=null,Rm(n),t)))for(n=0;n<t.length;n++)Rm(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[It]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),af=!1;if(aa)try{var Ao={};Object.defineProperty(Ao,"passive",{get:function(){af=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{af=!1}var wa=null,sf=null,Fl=null;function wm(){if(Fl)return Fl;var t,n=sf,a=n.length,r,c="value"in wa?wa.value:wa.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===c[u-r];r++);return Fl=c.slice(t,1<r?1-r:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function Dm(){return!1}function Gn(t){function n(a,r,c,u,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Gl:Dm,this.isPropagationStopped=Dm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=Gn(Da),Ro=L({},Da,{view:0,detail:0}),ZS=Gn(Ro),rf,of,Co,Xl=L({},Ro,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Co&&(Co&&t.type==="mousemove"?(rf=t.screenX-Co.screenX,of=t.screenY-Co.screenY):of=rf=0,Co=t),rf)},movementY:function(t){return"movementY"in t?t.movementY:of}}),Nm=Gn(Xl),KS=L({},Xl,{dataTransfer:0}),QS=Gn(KS),JS=L({},Ro,{relatedTarget:0}),lf=Gn(JS),$S=L({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),tx=Gn($S),ex=L({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nx=Gn(ex),ix=L({},Da,{data:0}),Um=Gn(ix),ax={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ox(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=rx[t])?!!n[t]:!1}function cf(){return ox}var lx=L({},Ro,{key:function(t){if(t.key){var n=ax[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?sx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cx=Gn(lx),ux=L({},Xl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lm=Gn(ux),fx=L({},Da,{submitter:0}),hx=Gn(fx),dx=L({},Ro,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cf}),px=Gn(dx),mx=L({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),gx=Gn(mx),_x=L({},Xl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),vx=Gn(_x),yx=L({},Da,{newState:0,oldState:0,source:0}),Sx=Gn(yx),xx=[9,13,27,32],uf=aa&&"CompositionEvent"in window,wo=null;aa&&"documentMode"in document&&(wo=document.documentMode);var Mx=aa&&"TextEvent"in window&&!wo,Om=aa&&(!uf||wo&&8<wo&&11>=wo),Pm=" ",Im=!1;function zm(t,n){switch(t){case"keyup":return xx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rr=!1;function Ex(t,n){switch(t){case"compositionend":return Bm(n);case"keypress":return n.which!==32?null:(Im=!0,Pm);case"textInput":return t=n.data,t===Pm&&Im?null:t;default:return null}}function Tx(t,n){if(rr)return t==="compositionend"||!uf&&zm(t,n)?(t=wm(),Fl=sf=wa=null,rr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Om&&n.locale!=="ko"?null:n.data;default:return null}}var bx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!bx[t.type]:n==="textarea"}function Hm(t,n,a,r){ar?sr?sr.push(r):sr=[r]:ar=r,n=kc(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Do=null,No=null;function Ax(t){R0(t,0)}function kl(t){var n=Me(t);if(xm(n))return t}function Gm(t,n){if(t==="change")return n}var Vm=!1;if(aa){var ff;if(aa){var hf="oninput"in document;if(!hf){var Xm=document.createElement("div");Xm.setAttribute("oninput","return;"),hf=typeof Xm.oninput=="function"}ff=hf}else ff=!1;Vm=ff&&(!document.documentMode||9<document.documentMode)}function km(){Do&&(Do.detachEvent("onpropertychange",Ym),No=Do=null)}function Ym(t){if(t.propertyName==="value"&&kl(No)){var n=[];Hm(n,No,t,ef(t)),Cm(Ax,n)}}function Rx(t,n,a){t==="focusin"?(km(),Do=n,No=a,Do.attachEvent("onpropertychange",Ym)):t==="focusout"&&km()}function Cx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(No)}function wx(t,n){if(t==="click")return kl(n)}function Dx(t,n){if(t==="input"||t==="change")return kl(n)}function Nx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:Nx;function Uo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!ii(t[c],n[c]))return!1}return!0}function df(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wm(t,n){var a=qm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=qm(a)}}function jm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?jm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Zm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=df(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=df(t.document)}return n}function pf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ux=aa&&"documentMode"in document&&11>=document.documentMode,or=null,mf=null,Lo=null,gf=!1;function Km(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gf||or==null||or!==df(r)||(r=or,"selectionStart"in r&&pf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Lo&&Uo(Lo,r)||(Lo=r,r=kc(mf,"onSelect"),0<r.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=or)))}function _s(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var lr={animationend:_s("Animation","AnimationEnd"),animationiteration:_s("Animation","AnimationIteration"),animationstart:_s("Animation","AnimationStart"),transitionrun:_s("Transition","TransitionRun"),transitionstart:_s("Transition","TransitionStart"),transitioncancel:_s("Transition","TransitionCancel"),transitionend:_s("Transition","TransitionEnd")},_f={},Qm={};aa&&(Qm=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function vs(t){if(_f[t])return _f[t];if(!lr[t])return t;var n=lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Qm)return _f[t]=n[a];return t}var Jm=vs("animationend"),$m=vs("animationiteration"),tg=vs("animationstart"),Lx=vs("transitionrun"),Ox=vs("transitionstart"),Px=vs("transitioncancel"),eg=vs("transitionend"),ng=new Map,vf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");vf.push("scrollEnd");function bi(t,n){ng.set(t,n),on(n,[t])}var Ix=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=Ix++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function ig(t){if(t==null||typeof t=="string")return t;var n=null,a=Cr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ra(t,n){return t=ig(t),n=ig(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],cr=0,yf=0;function ql(){for(var t=cr,n=yf=cr=0;n<t;){var a=mi[n];mi[n++]=null;var r=mi[n];mi[n++]=null;var c=mi[n];mi[n++]=null;var u=mi[n];if(mi[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}u!==0&&ag(a,c,u)}}function Wl(t,n,a,r){mi[cr++]=t,mi[cr++]=n,mi[cr++]=a,mi[cr++]=r,yf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Sf(t,n,a,r){return Wl(t,n,a,r),jl(t)}function ys(t,n){return Wl(t,null,null,n),jl(t)}function ag(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-In(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function jl(t){if(50<el)throw el=0,zc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ur={};function zx(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new zx(t,n,a,r)}function xf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function sg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Zl(t,n,a,r,c,u){var _=0;if(r=t,typeof r=="function")xf(r)&&(_=1);else if(typeof r=="string")_=fE(t,a,ie.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case ct:return t=Zn(31,a,n,c),t.elementType=ct,t.lanes=u,t;case F:return Ss(a.children,c,u,n);case W:_=8,c|=24;break;case tt:return t=Zn(12,a,n,c|2),t.elementType=tt,t.lanes=u,t;case at:return t=Zn(13,a,n,c),t.elementType=at,t.lanes=u,t;case K:return t=Zn(19,a,n,c),t.elementType=K,t.lanes=u,t;case vt:case T:return t=c|32,t=Zn(30,a,n,t),t.elementType=T,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case dt:_=10;break t;case mt:_=9;break t;case k:_=11;break t;case et:_=14;break t;case J:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function Ss(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function Mf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function rg(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function Ef(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var og=new WeakMap;function gi(t,n){if(typeof t=="object"&&t!==null){var a=og.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},og.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var fr=[],hr=0,Kl=null,Oo=0,_i=[],vi=0,Na=null,Hi=1,Gi="";function la(t,n){fr[hr++]=Oo,fr[hr++]=Kl,Kl=t,Oo=n}function lg(t,n,a){_i[vi++]=Hi,_i[vi++]=Gi,_i[vi++]=Na,Na=t;var r=Hi;t=Gi;var c=32-In(r)-1;r&=~(1<<c),a+=1;var u=32-In(n)+c;if(30<u){var _=c-c%5;u=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Hi=1<<32-In(n)+c|a<<c|r,Gi=u+t}else Hi=1<<u|a<<c|r,Gi=t}function Ql(t){t.return!==null&&(la(t,1),lg(t,1,0))}function Tf(t){for(;t===Kl;)Kl=fr[--hr],fr[hr]=null,Oo=fr[--hr],fr[hr]=null;for(;t===Na;)Na=_i[--vi],_i[vi]=null,Gi=_i[--vi],_i[vi]=null,Hi=_i[--vi],_i[vi]=null}function cg(t,n){_i[vi++]=Hi,_i[vi++]=Gi,_i[vi++]=Na,Hi=n.id,Gi=n.overflow,Na=t}var xn=null,qe=null,me=!1,Ua=null,yi=!1,bf=Error(s(519));function La(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Po(gi(n,t)),bf}function ug(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Nt]=t,n[It]=r,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<il.length;a++)xe(il[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),Mm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),Tm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||N0(n.textContent,a)?(r.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),r.onScroll!=null&&xe("scroll",n),r.onScrollEnd!=null&&xe("scrollend",n),r.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||La(t,!0)}function Jl(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:xn=xn.return}}function dr(t){if(t!==xn)return!1;if(!me)return Jl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ed(t.type,t.memoizedProps)),a=!a),a&&qe&&La(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=K0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=K0(t)}else n===27?(n=qe,Za(t.type)?(t=ud,ud=null,qe=t):qe=n):qe=xn?xi(t.stateNode.nextSibling):null;return!0}function xs(){qe=xn=null,me=!1}function Af(){var t=Ua;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Ua=null),t}function Po(t){Ua===null?Ua=[t]:Ua.push(t)}var Rf=se(null),Ms=null,ca=null;function Oa(t,n,a){Tt(Rf,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=Rf.current,Lt(Rf)}function $l(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Cf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var _=c.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=c;for(var B=0;B<n.length;B++)if(b.context===n[B]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),$l(u.return,a,t),r||(_=null);break t}u=b.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,u=_.alternate,u!==null&&(u.lanes|=a),$l(_,a,t),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),$l(c.return,a,t),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Es(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=c.type;ii(c.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(c===C.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Br):t=[Br])}c=c.return}return t!==null&&Cf(n,t,a,r),n.flags|=262144,t!==null}function tc(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ts(t){Ms=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return fg(Ms,t)}function ec(t,n){return Ms===null&&Ts(t),fg(t,n)}function fg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(s(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var Bx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Fx=o.unstable_scheduleCallback,Hx=o.unstable_NormalPriority,ln={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wf(){return{controller:new Bx,data:new Map,refCount:0}}function Io(t){t.refCount--,t.refCount===0&&Fx(Hx,function(){t.controller.abort()})}function hg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var zo=null;function Gx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Bo=null,Df=0,bs=0,pr=null;function Vx(t,n){if(Bo===null){var a=Bo=[];Df=0,bs=qh(),pr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Df++,n.then(dg,dg),n}function dg(){if(--Df===0&&(zo=null,Bo!==null)){pr!==null&&(pr.status="fulfilled");var t=Bo;Bo=null,bs=0,pr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Xx(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var pg=bt.S;bt.S=function(t,n){if(r0=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Vx(t,n),zo!==null)for(var a=Ur;a!==null;)hg(a,zo),a=a.next;if(a=t.types,a!==null){for(var r=Ur;r!==null;)hg(r,a),r=r.next;if(bs!==0){r=zo,r===null&&(r=zo=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}pg!==null&&pg(t,n)};var As=se(null);function Nf(){var t=As.current;return t!==null?t:ke.pooledCache}function nc(t,n){n===null?Tt(As,As.current):Tt(As,n.pool)}function mg(){var t=Nf();return t===null?null:{parent:ln._currentValue,pool:t}}var mr=Error(s(460)),Uf=Error(s(474)),ic=Error(s(542)),ac={then:function(){}};function gg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function _g(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,yg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,yg(t),t}throw Cs=n,mr}}function Rs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cs=a,mr):a}}var Cs=null;function vg(){if(Cs===null)throw Error(s(459));var t=Cs;return Cs=null,t}function yg(t){if(t===mr||t===ic)throw Error(s(483))}var gr=null,Fo=0;function sc(t){var n=Fo;return Fo+=1,gr===null&&(gr=[]),_g(gr,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function rc(t,n){throw n.$$typeof===I?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Sg(t){function n(j,X){if(t){var it=j.deletions;it===null?(j.deletions=[X],j.flags|=16):it.push(X)}}function a(j,X){if(!t)return null;for(;X!==null;)n(j,X),X=X.sibling;return null}function r(j){for(var X=new Map;j!==null;)j.key===null?X.set(j.index,j):X.set(j.key,j),j=j.sibling;return X}function c(j,X){return j=oa(j,X),j.index=0,j.sibling=null,j}function u(j,X,it){return j.index=it,t?(it=j.alternate,it!==null?(it=it.index,it<X?(j.flags|=2,X):it):(j.flags|=134217730,X)):(j.flags|=1048576,X)}function _(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,X,it,gt){return X===null||X.tag!==6?(X=Mf(it,j.mode,gt),X.return=j,X):(X=c(X,it),X.return=j,X)}function B(j,X,it,gt){var Yt=it.type;return Yt===F?(j=lt(j,X,it.props.children,gt,it.key),Pa(j,it),j):X!==null&&(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===J&&Rs(Yt)===X.type)?(X=c(X,it.props),Pa(X,it),X.return=j,X):(X=Zl(it.type,it.key,it.props,null,j.mode,gt),Pa(X,it),X.return=j,X)}function Z(j,X,it,gt){return X===null||X.tag!==4||X.stateNode.containerInfo!==it.containerInfo||X.stateNode.implementation!==it.implementation?(X=Ef(it,j.mode,gt),X.return=j,X):(X=c(X,it.children||[]),X.return=j,X)}function lt(j,X,it,gt,Yt){return X===null||X.tag!==7?(X=Ss(it,j.mode,gt,Yt),X.return=j,X):(X=c(X,it),X.return=j,X)}function _t(j,X,it){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Mf(""+X,j.mode,it),X.return=j,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case N:return it=Zl(X.type,X.key,X.props,null,j.mode,it),Pa(it,X),it.return=j,it;case R:return X=Ef(X,j.mode,it),X.return=j,X;case J:return X=Rs(X),_t(j,X,it)}if(Ct(X)||rt(X))return X=Ss(X,j.mode,it,null),X.return=j,X;if(typeof X.then=="function")return _t(j,sc(X),it);if(X.$$typeof===dt)return _t(j,ec(j,X),it);rc(j,X)}return null}function q(j,X,it,gt){var Yt=X!==null?X.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Yt!==null?null:b(j,X,""+it,gt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case N:return it.key===Yt?B(j,X,it,gt):null;case R:return it.key===Yt?Z(j,X,it,gt):null;case J:return it=Rs(it),q(j,X,it,gt)}if(Ct(it)||rt(it))return Yt!==null?null:lt(j,X,it,gt,null);if(typeof it.then=="function")return q(j,X,sc(it),gt);if(it.$$typeof===dt)return q(j,X,ec(j,it),gt);rc(j,it)}return null}function st(j,X,it,gt,Yt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return j=j.get(it)||null,b(X,j,""+gt,Yt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case N:return j=j.get(gt.key===null?it:gt.key)||null,B(X,j,gt,Yt);case R:return j=j.get(gt.key===null?it:gt.key)||null,Z(X,j,gt,Yt);case J:return gt=Rs(gt),st(j,X,it,gt,Yt)}if(Ct(gt)||rt(gt))return j=j.get(it)||null,lt(X,j,gt,Yt,null);if(typeof gt.then=="function")return st(j,X,it,sc(gt),Yt);if(gt.$$typeof===dt)return st(j,X,it,ec(X,gt),Yt);rc(X,gt)}return null}function Ot(j,X,it,gt){for(var Yt=null,Te=null,Qt=X,ne=X=0,fn=null;Qt!==null&&ne<it.length;ne++){Qt.index>ne?(fn=Qt,Qt=null):fn=Qt.sibling;var Ce=q(j,Qt,it[ne],gt);if(Ce===null){Qt===null&&(Qt=fn);break}t&&Qt&&Ce.alternate===null&&n(j,Qt),X=u(Ce,X,ne),Te===null?Yt=Ce:Te.sibling=Ce,Te=Ce,Qt=fn}if(ne===it.length)return a(j,Qt),me&&la(j,ne),Yt;if(Qt===null){for(;ne<it.length;ne++)Qt=_t(j,it[ne],gt),Qt!==null&&(X=u(Qt,X,ne),Te===null?Yt=Qt:Te.sibling=Qt,Te=Qt);return me&&la(j,ne),Yt}for(Qt=r(Qt);ne<it.length;ne++)fn=st(Qt,j,ne,it[ne],gt),fn!==null&&(t&&(Ce=fn.alternate,Ce!==null&&Qt.delete(Ce.key===null?ne:Ce.key)),X=u(fn,X,ne),Te===null?Yt=fn:Te.sibling=fn,Te=fn);return t&&Qt.forEach(function(ts){return n(j,ts)}),me&&la(j,ne),Yt}function jt(j,X,it,gt){if(it==null)throw Error(s(151));for(var Yt=null,Te=null,Qt=X,ne=X=0,fn=null,Ce=it.next();Qt!==null&&!Ce.done;ne++,Ce=it.next()){Qt.index>ne?(fn=Qt,Qt=null):fn=Qt.sibling;var ts=q(j,Qt,Ce.value,gt);if(ts===null){Qt===null&&(Qt=fn);break}t&&Qt&&ts.alternate===null&&n(j,Qt),X=u(ts,X,ne),Te===null?Yt=ts:Te.sibling=ts,Te=ts,Qt=fn}if(Ce.done)return a(j,Qt),me&&la(j,ne),Yt;if(Qt===null){for(;!Ce.done;ne++,Ce=it.next())Ce=_t(j,Ce.value,gt),Ce!==null&&(X=u(Ce,X,ne),Te===null?Yt=Ce:Te.sibling=Ce,Te=Ce);return me&&la(j,ne),Yt}for(Qt=r(Qt);!Ce.done;ne++,Ce=it.next())Ce=st(Qt,j,ne,Ce.value,gt),Ce!==null&&(t&&(fn=Ce.alternate,fn!==null&&Qt.delete(fn.key===null?ne:fn.key)),X=u(Ce,X,ne),Te===null?Yt=Ce:Te.sibling=Ce,Te=Ce);return t&&Qt.forEach(function(EE){return n(j,EE)}),me&&la(j,ne),Yt}function he(j,X,it,gt){if(typeof it=="object"&&it!==null&&it.type===F&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case N:t:{for(var Yt=it.key;X!==null;){if(X.key===Yt){if(Yt=it.type,Yt===F){if(X.tag===7){a(j,X.sibling),gt=c(X,it.props.children),Pa(gt,it),gt.return=j,j=gt;break t}}else if(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===J&&Rs(Yt)===X.type){a(j,X.sibling),gt=c(X,it.props),Pa(gt,it),gt.return=j,j=gt;break t}a(j,X);break}else n(j,X);X=X.sibling}it.type===F?(gt=Ss(it.props.children,j.mode,gt,it.key),Pa(gt,it),gt.return=j,j=gt):(gt=Zl(it.type,it.key,it.props,null,j.mode,gt),Pa(gt,it),gt.return=j,j=gt)}return _(j);case R:t:{for(Yt=it.key;X!==null;){if(X.key===Yt)if(X.tag===4&&X.stateNode.containerInfo===it.containerInfo&&X.stateNode.implementation===it.implementation){a(j,X.sibling),gt=c(X,it.children||[]),gt.return=j,j=gt;break t}else{a(j,X);break}else n(j,X);X=X.sibling}gt=Ef(it,j.mode,gt),gt.return=j,j=gt}return _(j);case J:return it=Rs(it),he(j,X,it,gt)}if(Ct(it))return Ot(j,X,it,gt);if(rt(it)){if(Yt=rt(it),typeof Yt!="function")throw Error(s(150));return it=Yt.call(it),jt(j,X,it,gt)}if(typeof it.then=="function")return he(j,X,sc(it),gt);if(it.$$typeof===dt)return he(j,X,ec(j,it),gt);rc(j,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,X!==null&&X.tag===6?(a(j,X.sibling),gt=c(X,it),gt.return=j,j=gt):(a(j,X),gt=Mf(it,j.mode,gt),gt.return=j,j=gt),_(j)):a(j,X)}return function(j,X,it,gt){try{Fo=0;var Yt=he(j,X,it,gt);return gr=null,Yt}catch(Qt){if(Qt===mr||Qt===ic)throw Qt;var Te=Zn(29,Qt,null,j.mode);return Te.lanes=gt,Te.return=j,Te}finally{}}}var ws=Sg(!0),xg=Sg(!1),Ia=!1;function Lf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Of(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ue&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=jl(t),ag(t,null,a),n}return Wl(t,r,n,a),jl(t)}function Ho(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function Pf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=_:u=u.next=_,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var If=!1;function Go(){if(If){var t=pr;if(t!==null)throw t}}function Vo(t,n,a,r){If=!1;var c=t.updateQueue;Ia=!1;var u=c.firstBaseUpdate,_=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var B=b,Z=B.next;B.next=null,_===null?u=Z:_.next=Z,_=B;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==_&&(b===null?lt.firstBaseUpdate=Z:b.next=Z,lt.lastBaseUpdate=B))}if(u!==null){var _t=c.baseState;_=0,lt=Z=B=null,b=u;do{var q=b.lane&-536870913,st=q!==b.lane;if(st?(Ee&q)===q:(r&q)===q){q!==0&&q===bs&&(If=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ot=t,jt=b;q=n;var he=a;switch(jt.tag){case 1:if(Ot=jt.payload,typeof Ot=="function"){_t=Ot.call(he,_t,q);break t}_t=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=jt.payload,q=typeof Ot=="function"?Ot.call(he,_t,q):Ot,q==null)break t;_t=L({},_t,q);break t;case 2:Ia=!0}}q=b.callback,q!==null&&(t.flags|=64,st&&(t.flags|=8192),st=c.callbacks,st===null?c.callbacks=[q]:st.push(q))}else st={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(Z=lt=st,B=_t):lt=lt.next=st,_|=q;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;st=b,b=st.next,st.next=null,c.lastBaseUpdate=st,c.shared.pending=null}}while(!0);lt===null&&(B=_t),c.baseState=B,c.firstBaseUpdate=Z,c.lastBaseUpdate=lt,u===null&&(c.shared.lanes=0),Ya|=_,t.lanes=_,t.memoizedState=_t}}function Mg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Eg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Mg(a[t],n)}var Fa=se(null),oc=se(0);function Tg(t,n){t=ma,Tt(oc,t),Tt(Fa,n),ma=t|n.baseLanes}function zf(){Tt(oc,ma),Tt(Fa,Fa.current)}function Bf(){ma=oc.current,Lt(Fa),Lt(oc)}var Dn=se(null),Bn=null;function Ha(t){var n=t.alternate;Tt(Nn,Nn.current&1),Tt(Dn,t),Bn===null&&(n===null||Fa.current!==null||n.memoizedState!==null)&&(Bn=t)}function Ff(t){Tt(Nn,Nn.current),Tt(Dn,t),Bn===null&&(Bn=t)}function bg(t){t.tag===22?(Tt(Nn,Nn.current),Tt(Dn,t),Bn===null&&(Bn=t)):Ga()}function Ga(){Tt(Nn,Nn.current),Tt(Dn,Dn.current)}function ai(t){Lt(Dn),Bn===t&&(Bn=null),Lt(Nn)}var Nn=se(0);function Xo(t,n){Tt(Dn,Dn.current),Tt(Nn,n)}function Hf(t){Lt(Nn),Lt(Dn),Bn===t&&(Bn=null)}function lc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ld(a)||cd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,fe=null,Fe=null,cn=null,cc=!1,_r=!1,Ds=!1,uc=0,ko=0,vr=null,kx=0;function nn(){throw Error(s(321))}function Gf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Vf(t,n,a,r,c,u){return fa=u,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?l_:c_,Ds=!1,u=a(r,c),Ds=!1,_r&&(u=Rg(n,a,r,c)),Ag(t),u}function Ag(t){bt.H=_c;var n=Fe!==null&&Fe.next!==null;if(fa=0,cn=Fe=fe=null,cc=!1,ko=0,vr=null,n)throw Error(s(300));t===null||un||(t=t.dependencies,t!==null&&tc(t)&&(un=!0))}function Rg(t,n,a,r){fe=t;var c=0;do{if(_r&&(vr=null),ko=0,_r=!1,25<=c)throw Error(s(301));if(c+=1,cn=Fe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}bt.H=Jx,u=n(a,r)}while(_r);return u}function Yx(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?Yo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(fe.flags|=1024),n}function Xf(){var t=uc!==0;return uc=0,t}function kf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Yf(t){if(cc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}cc=!1}fa=0,cn=Fe=fe=null,_r=!1,ko=uc=0,vr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?fe.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(Fe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=cn===null?fe.memoizedState:cn.next;if(n!==null)cn=n,Fe=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},cn===null?fe.memoizedState=cn=t:cn=cn.next=t}return cn}function fc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yo(t){var n=ko;return ko+=1,vr===null&&(vr=[]),t=_g(vr,t,n),n=fe,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?l_:c_),t}function hc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yo(t);if(t.$$typeof===H)return;if(t.$$typeof===dt)return wn(t)}throw Error(s(438,String(t)))}function qf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fc(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=At;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function dc(t){var n=rn();return Wf(n,Fe,t)}function Wf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var _=c.next;c.next=u.next,u.next=_}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var b=_=null,B=null,Z=n,lt=!1;do{var _t=Z.lane&-536870913;if(_t!==Z.lane?(Ee&_t)===_t:(fa&_t)===_t){var q=Z.revertLane;if(q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),_t===bs&&(lt=!0);else if((fa&q)===q){Z=Z.next,q===bs&&(lt=!0);continue}else _t={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=_t,_=u):B=B.next=_t,fe.lanes|=q,Ya|=q;_t=Z.action,Ds&&a(u,_t),u=Z.hasEagerState?Z.eagerState:a(u,_t)}else q={lane:_t,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=q,_=u):B=B.next=q,fe.lanes|=_t,Ya|=_t;Z=Z.next}while(Z!==null&&Z!==n);if(B===null?_=u:B.next=b,!ii(u,t.memoizedState)&&(un=!0,lt&&(a=pr,a!==null)))throw a;t.memoizedState=u,t.baseState=_,t.baseQueue=B,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function jf(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do u=t(u,_.action),_=_.next;while(_!==c);ii(u,n.memoizedState)||(un=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function Cg(t,n,a){var r=fe,c=rn(),u=me;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((Fe||c).memoizedState,a);if(_&&(c.memoizedState=a,un=!0),c=c.queue,Qf(Ng.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||_||cn!==null&&(cn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},Dg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));u||(fa&127)!==0||wg(r,n,a)}return a}function wg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=fc(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Dg(t,n,a,r){n.value=a,n.getSnapshot=r,Ug(n)&&Lg(t)}function Ng(t,n,a){return a(function(){Ug(n)&&Lg(t)})}function Ug(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Lg(t){var n=ys(t,2);n!==null&&$n(n,t,2)}function Zf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Ds){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function Og(t,n,a,r){return t.baseState=a,Wf(t,Fe,typeof r=="function"?r:ha)}function qx(t,n,a,r,c){if(gc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){u.listeners.push(_)}};bt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,Pg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function Pg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=bt.T,_={};_.types=u!==null?u.types:null,bt.T=_;try{var b=a(c,r),B=bt.S;B!==null&&B(_,b),Ig(t,n,b)}catch(Z){Kf(t,n,Z)}finally{u!==null&&_.types!==null&&(u.types=_.types),bt.T=u}}else try{u=a(c,r),Ig(t,n,u)}catch(Z){Kf(t,n,Z)}}function Ig(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){zg(t,n,r)},function(r){return Kf(t,n,r)}):zg(t,n,a)}function zg(t,n,a){n.status="fulfilled",n.value=a,Bg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Pg(t,a)))}function Kf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Bg(n),n=n.next;while(n!==r)}t.action=null}function Bg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Fg(t,n){return n}function Hg(t,n){if(me){var a=ke.formState;if(a!==null){t:{var r=fe;if(me){if(qe){e:{for(var c=qe,u=yi;c.nodeType!==8;){if(!u){c=null;break e}if(c=xi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){qe=xi(c.nextSibling),r=c.data==="F!";break t}}La(r)}r=!1}r&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fg,lastRenderedState:n},a.queue=r,a=s_.bind(null,fe,r),r.dispatch=a,r=Zf(!1),u=nh.bind(null,fe,!1,r.queue),r=Vn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=qx.bind(null,fe,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Gg(t){var n=rn();return Vg(n,Fe,t)}function Vg(t,n,a){if(n=Wf(t,n,Fg)[0],t=dc(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Yo(n)}catch(_){throw _===mr?ic:_}else r=n;n=rn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,yr(9,{destroy:void 0},Wx.bind(null,c,a),null)),[r,u,t]}function Wx(t,n){t.action=n}function Xg(t){var n=rn(),a=Fe;if(a!==null)return Vg(n,a,t);rn(),n=n.memoizedState,a=rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function yr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=fc(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function kg(){return rn().memoizedState}function pc(t,n,a,r){var c=Vn();fe.flags|=t,c.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function mc(t,n,a,r){var c=rn();r=r===void 0?null:r;var u=c.memoizedState.inst;Fe!==null&&r!==null&&Gf(r,Fe.memoizedState.deps)?c.memoizedState=yr(n,u,a,r):(fe.flags|=t,c.memoizedState=yr(1|n,u,a,r))}function Yg(t,n){pc(8390656,8,t,n)}function Qf(t,n){mc(2048,8,t,n)}function jx(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=fc(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function qg(t){var n=rn().memoizedState;return jx({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Wg(t,n){return mc(4,2,t,n)}function jg(t,n){return mc(4,4,t,n)}function Zg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Kg(t,n,a){a=a!=null?a.concat([t]):null,mc(4,4,Zg.bind(null,n,t),a)}function Jf(){}function Qg(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Gf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Jg(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Gf(n,r[1]))return r[0];if(r=t(),Ds){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r}function $f(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=l0(),fe.lanes|=t,Ya|=t,a)}function $g(t,n,a,r){return ii(a,n)?a:Fa.current!==null?(t=$f(t,a,r),ii(t,n)||(un=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ee&261930)===0?(un=!0,t.memoizedState=a):(t=l0(),fe.lanes|=t,Ya|=t,n)}function t_(t,n,a,r,c){var u=wt.p;wt.p=u!==0&&8>u?u:8;var _=bt.T,b={};b.types=_!==null?_.types:null,bt.T=b,nh(t,!1,n,a);try{var B=c(),Z=bt.S;if(Z!==null&&Z(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var lt=Xx(B,r);qo(t,n,lt,li(t))}else qo(t,n,r,li(t))}catch(_t){qo(t,n,{then:function(){},status:"rejected",reason:_t},li())}finally{wt.p=u,_!==null&&b.types!==null&&(_.types=b.types),bt.T=_}}function Zx(){}function th(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=e_(t).queue;t_(t,c,n,Jt,a===null?Zx:function(){return n_(t),a(r)})}function e_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Jt,baseState:Jt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:Jt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function n_(t){var n=e_(t);n.next===null&&(n=t.alternate.memoizedState),qo(t,n.next.queue,{},li())}function eh(){return wn(Br)}function i_(){return rn().memoizedState}function a_(){return rn().memoizedState}function Kx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=za(a);var r=Ba(n,t,a);r!==null&&($n(r,n,a),Ho(r,n,a)),n={cache:wf()},t.payload=n;return}n=n.return}}function Qx(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gc(t)?r_(n,a):(a=Sf(t,n,a,r),a!==null&&($n(a,t,r),o_(a,n,r)))}function s_(t,n,a){var r=li();qo(t,n,a,r)}function qo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gc(t))r_(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var _=n.lastRenderedState,b=u(_,a);if(c.hasEagerState=!0,c.eagerState=b,ii(b,_))return Wl(t,n,c,0),ke===null&&ql(),!1}catch{}finally{}if(a=Sf(t,n,c,r),a!==null)return $n(a,t,r),o_(a,n,r),!0}return!1}function nh(t,n,a,r){if(r={lane:2,revertLane:qh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gc(t)){if(n)throw Error(s(479))}else n=Sf(t,a,r,2),n!==null&&$n(n,t,2)}function gc(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function r_(t,n){_r=cc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function o_(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var _c={readContext:wn,use:hc,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},l_={readContext:wn,use:hc,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:Yg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pc(4194308,4,Zg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pc(4194308,4,t,n)},useInsertionEffect:function(t,n){pc(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var r=t();if(Ds){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Vn();if(a!==void 0){var c=a(n);if(Ds){yn(!0);try{a(n)}finally{yn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=Qx.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Zf(t);var n=t.queue,a=s_.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Jf,useDeferredValue:function(t,n){var a=Vn();return $f(a,t,n)},useTransition:function(){var t=Zf(!1);return t=t_.bind(null,fe,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,c=Vn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(Ee&127)!==0||wg(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,Yg(Ng.bind(null,r,u,t),[t]),r.flags|=2048,yr(9,{destroy:void 0},Dg.bind(null,r,u,a,n),null),a},useId:function(){var t=Vn(),n=ke.identifierPrefix;if(me){var a=Gi,r=Hi;a=(r&~(1<<32-In(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=uc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=kx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:eh,useFormState:Hg,useActionState:Hg,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=nh.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:qf,useCacheRefresh:function(){return Vn().memoizedState=Kx.bind(null,fe)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Ue&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},c_={readContext:wn,use:hc,useCallback:Qg,useContext:wn,useEffect:Qf,useImperativeHandle:Kg,useInsertionEffect:Wg,useLayoutEffect:jg,useMemo:Jg,useReducer:dc,useRef:kg,useState:function(){return dc(ha)},useDebugValue:Jf,useDeferredValue:function(t,n){var a=rn();return $g(a,Fe.memoizedState,t,n)},useTransition:function(){var t=dc(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:Cg,useId:i_,useHostTransitionStatus:eh,useFormState:Gg,useActionState:Gg,useOptimistic:function(t,n){var a=rn();return Og(a,Fe,t,n)},useMemoCache:qf,useCacheRefresh:a_,useEffectEvent:qg},Jx={readContext:wn,use:hc,useCallback:Qg,useContext:wn,useEffect:Qf,useImperativeHandle:Kg,useInsertionEffect:Wg,useLayoutEffect:jg,useMemo:Jg,useReducer:jf,useRef:kg,useState:function(){return jf(ha)},useDebugValue:Jf,useDeferredValue:function(t,n){var a=rn();return Fe===null?$f(a,t,n):$g(a,Fe.memoizedState,t,n)},useTransition:function(){var t=jf(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:Cg,useId:i_,useHostTransitionStatus:eh,useFormState:Xg,useActionState:Xg,useOptimistic:function(t,n){var a=rn();return Fe!==null?Og(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:qf,useCacheRefresh:a_,useEffectEvent:qg};function ih(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ah={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),c=za(r);c.payload=n,a!=null&&(c.callback=a),n=Ba(t,c,r),n!==null&&($n(n,t,r),Ho(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),c=za(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ba(t,c,r),n!==null&&($n(n,t,r),Ho(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=za(a);r.tag=2,n!=null&&(r.callback=n),n=Ba(t,r,a),n!==null&&($n(n,t,a),Ho(n,t,a))}};function u_(t,n,a,r,c,u,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,_):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,r)||!Uo(c,u):!0}function f_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&ah.enqueueReplaceState(n,n.state,null)}function Ns(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function h_(t){Yl(t)}function d_(t){console.error(t)}function p_(t){Yl(t)}function vc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function m_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function sh(t,n,a){return a=za(a),a.tag=3,a.payload={element:null},a.callback=function(){vc(t,n)},a}function g_(t){return t=za(t),t.tag=3,t}function __(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){m_(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){m_(n,a,r),typeof c!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function $x(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Es(n,a,c,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Fc():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ac?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Xh(t,r,c)),!1;case 22:return a.flags|=65536,r===ac?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Xh(t,r,c)),!1}throw Error(s(435,a.tag))}return Xh(t,r,c),Fc(),!1}if(me)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==bf&&(t=Error(s(422),{cause:r}),Po(gi(t,a)))):(r!==bf&&(n=Error(s(423),{cause:r}),Po(gi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=gi(r,a),c=sh(t.stateNode,r,c),Pf(t,c),an!==4&&(an=2)),!1;var u=Error(s(520),{cause:r});if(u=gi(u,a),tl===null?tl=[u]:tl.push(u),an!==4&&(an=2),n===null)return!0;r=gi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=sh(a.stateNode,r,t),Pf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(qa===null||!qa.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=g_(c),__(c,t,a,r),Pf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var rh=Error(s(461)),un=!1;function pn(t,n,a,r){n.child=t===null?xg(n,null,a,r):ws(n,t.child,a,r)}function v_(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Ts(n),r=Vf(t,n,a,_,u,c),b=Xf(),t!==null&&!un?(kf(t,n,c),da(t,n,c)):(me&&b&&Ql(n),n.flags|=1,pn(t,n,r,c),n.child)}function y_(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!xf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,S_(t,n,u,r,c)):(t=Zl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ph(t,c)){var _=u.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(_,r)&&t.ref===n.ref)return da(t,n,c)}return n.flags|=1,t=oa(u,r),t.ref=n.ref,t.return=n,n.child=t}function S_(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(Uo(u,r)&&t.ref===n.ref)if(un=!1,n.pendingProps=r=u,ph(t,c))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,da(t,n,c)}return oh(t,n,a,r,c)}function x_(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return M_(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nc(n,u!==null?u.cachePool:null),u!==null?Tg(n,u):zf(),bg(n);else return r=n.lanes=536870912,M_(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(nc(n,u.cachePool),Tg(n,u),Ga(),n.memoizedState=null):(t!==null&&nc(n,null),zf(),Ga());return pn(t,n,c,a),n.child}function Wo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function M_(t,n,a,r,c){var u=Nf();return u=u===null?null:{parent:ln._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&nc(n,null),zf(),bg(n),t!==null&&Es(t,n,r,!0),n.childLanes=c,null}function yc(t,n){return n=Sc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function E_(t,n,a){return ws(n,t.child,null,a),t=yc(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function tM(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=yc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Wo(null,t);if(Ff(n),(t=qe)?(t=Z0(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=rg(t),a.return=n,n.child=a,xn=n,qe=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return yc(n,r)}var u=t.memoizedState;if(u!==null){var _=u.dehydrated;if(Ff(n),c)if(n.flags&256)n.flags&=-257,n=E_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(un||Es(t,n,a,!1),c=(a&t.childLanes)!==0,un||c){if(Fa.current===null){if(r=ke,r!==null&&(_=Q(r,a),_!==0&&_!==u.retryLane))throw u.retryLane=_,ys(t,_),$n(r,t,_),rh;Fc()}n=E_(t,n,a)}else t=u.treeContext,qe=xi(_.nextSibling),xn=n,me=!0,Ua=null,yi=!1,t!==null&&cg(n,t),n=yc(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Sr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function oh(t,n,a,r,c){return Ts(n),a=Vf(t,n,a,r,void 0,c),r=Xf(),t!==null&&!un?(kf(t,n,c),da(t,n,c)):(me&&r&&Ql(n),n.flags|=1,pn(t,n,a,c),n.child)}function T_(t,n,a,r,c,u){return Ts(n),n.updateQueue=null,a=Rg(n,r,a,c),Ag(t),r=Xf(),t!==null&&!un?(kf(t,n,u),da(t,n,u)):(me&&r&&Ql(n),n.flags|=1,pn(t,n,a,u),n.child)}function b_(t,n,a,r,c){if(Ts(n),n.stateNode===null){var u=ur,_=a.contextType;typeof _=="object"&&_!==null&&(u=wn(_)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=ah,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Lf(n),_=a.contextType,u.context=typeof _=="object"&&_!==null?wn(_):ur,u.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(ih(n,a,_,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(_=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),_!==u.state&&ah.enqueueReplaceState(u,u.state,null),Vo(n,r,u,c),Go(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,B=Ns(a,b);u.props=B;var Z=u.context,lt=a.contextType;_=ur,typeof lt=="object"&&lt!==null&&(_=wn(lt));var _t=a.getDerivedStateFromProps;lt=typeof _t=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||Z!==_)&&f_(n,u,r,_),Ia=!1;var q=n.memoizedState;u.state=q,Vo(n,r,u,c),Go(),Z=n.memoizedState,b||q!==Z||Ia?(typeof _t=="function"&&(ih(n,a,_t,r),Z=n.memoizedState),(B=Ia||u_(n,a,B,r,q,Z,_))?(lt||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),u.props=r,u.state=Z,u.context=_,r=B):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Of(t,n),_=n.memoizedProps,lt=Ns(a,_),u.props=lt,_t=n.pendingProps,q=u.context,Z=a.contextType,B=ur,typeof Z=="object"&&Z!==null&&(B=wn(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(_!==_t||q!==B)&&f_(n,u,r,B),Ia=!1,q=n.memoizedState,u.state=q,Vo(n,r,u,c),Go();var st=n.memoizedState;_!==_t||q!==st||Ia||t!==null&&t.dependencies!==null&&tc(t.dependencies)?(typeof b=="function"&&(ih(n,a,b,r),st=n.memoizedState),(lt=Ia||u_(n,a,lt,r,q,st,B)||t!==null&&t.dependencies!==null&&tc(t.dependencies))?(Z||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,st,B),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,st,B)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=st),u.props=r,u.state=st,u.context=B,r=lt):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,Sr(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=ws(n,t.child,null,c),n.child=ws(n,null,a,c)):pn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=da(t,n,c),t}function A_(t,n,a,r){return xs(),n.flags|=256,pn(t,n,a,r),n.child}var lh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ch(t){return{baseLanes:t,cachePool:mg()}}function uh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function R_(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,_;if((_=u)||(_=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(c?Ha(n):Ga(),(t=qe)?(t=Z0(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=rg(t),a.return=n,n.child=a,xn=n,qe=null)):t=null,t===null)throw La(n);return cd(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(Ga(),c=n.mode,u=Sc({mode:"hidden",children:u},c),r=Ss(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=ch(a),r.childLanes=uh(t,_,a),n.memoizedState=lh,Wo(null,r)):(Ha(n),fh(n,u))}var b=t.memoizedState;if(b!==null){var B=b.dehydrated;if(B!==null)return eM(t,n,u,_,r,B,b,a)}return c?(Ga(),c=r.fallback,u=n.mode,b=t.child,B=b.sibling,r=oa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,B!==null?c=oa(B,c):(c=Ss(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Wo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=ch(a):(u=c.cachePool,u!==null?(b=ln._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=mg(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=uh(t,_,a),n.memoizedState=lh,Wo(t.child,r)):(Ha(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function fh(t,n){return n=Sc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Sc(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function xc(t,n,a){return ws(n,t.child,null,a),t=fh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function eM(t,n,a,r,c,u,_,b){if(a)return n.flags&256?(Ha(n),n.flags&=-257,xc(t,n,b)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,null):(Ga(),u=c.fallback,_=n.mode,c=Sc({mode:"visible",children:c.children},_),u=Ss(u,_,b,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,ws(n,t.child,null,b),c=n.child,c.memoizedState=ch(b),c.childLanes=uh(t,r,b),n.memoizedState=lh,Wo(null,c));if(Ha(n),cd(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Po({value:c,source:null,stack:null})),xc(t,n,b)}if(un||Es(t,n,b,!1),r=(b&t.childLanes)!==0,un||r){if(Fa.current!==null)return xc(t,n,b);if(r=ke,r!==null&&(c=Q(r,b),c!==0&&c!==_.retryLane))throw _.retryLane=c,ys(t,c),$n(r,t,c),rh;return ld(u)||Fc(),xc(t,n,b)}return ld(u)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,qe=xi(u.nextSibling),xn=n,me=!0,Ua=null,yi=!1,t!==null&&cg(n,t),n=fh(n,c.children),n.flags|=134221824,n)}function C_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),$l(t.return,n,a)}function w_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lc(a)===null&&(n=t),t=t.sibling}return n}function Mc(t,n,a,r,c,u){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=u)}function hh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function dh(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var _=Nn.current;if(n.flags&128)return Xo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Xo(n,_),c==="backwards"&&t!==null?(hh(t),pn(t,n,r,a),hh(t)):pn(t,n,r,a),r=me?Oo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&C_(t,a,n);else if(t.tag===19)C_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=w_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,hh(n)),Mc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&lc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Mc(n,!0,a,null,u,r);break;case"together":Mc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=w_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Mc(n,!1,c,a,u,r)}return n.child}function D_(t,n,a){var r=n.pendingProps;return Oa(n,n.type,r.value),pn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Es(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ph(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tc(t)))}function nM(t,n,a){switch(n.tag){case 3:ot(n,n.stateNode.containerInfo),Oa(n,ln,t.memoizedState.cache),xs();break;case 27:case 5:Et(n);break;case 4:ot(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ff(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ha(n),n.flags|=128,null;r=Es(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?R_(t,n,a):(Ha(n),t=da(t,n,a),t!==null?t.sibling:null)}Ha(n);break;case 19:if(n.flags&128)return dh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Es(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return dh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Xo(n,Nn.current),r)break;return null;case 22:return n.lanes=0,x_(t,n,a,n.pendingProps);case 24:Oa(n,ln,t.memoizedState.cache)}return da(t,n,a)}function N_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!ph(t,a)&&(n.flags&128)===0)return un=!1,nM(t,n,a);un=(t.flags&131072)!==0}else un=!1,me&&(n.flags&1048576)!==0&&lg(n,Oo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Rs(n.elementType),n.type=t,typeof t=="function")xf(t)?(r=Ns(t,r),n.tag=1,n=b_(null,n,t,r,a)):(n.tag=0,n=oh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===k){n.tag=11,n=v_(null,n,t,r,a);break t}else if(c===et){n.tag=14,n=y_(null,n,t,r,a);break t}else if(c===dt){n.tag=10,n.type=t,n=D_(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return oh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ns(r,n.pendingProps),b_(t,n,r,c,a);case 3:t:{if(ot(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Of(t,n),Vo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Oa(n,ln,r),r!==u.cache&&Cf(n,[ln],a,!0),Go(),r=_.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=A_(t,n,r,a);break t}else if(r!==c){c=gi(Error(s(424)),n),Po(c),n=A_(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=xi(t.firstChild),xn=n,me=!0,Ua=null,yi=!0,a=xg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(xs(),r===c){n=da(t,n,a);break t}pn(t,n,r,a)}n=n.child}return n;case 26:return Sr(t,n),t===null?(a=nv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=P0(n.type,n.pendingProps,P.current,n)):n.memoizedState=nv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Et(n),t===null&&me&&(r=n.stateNode=J0(n.type,n.pendingProps,P.current),xn=n,yi=!0,c=qe,Za(n.type)?(ud=c,qe=xi(r.firstChild)):qe=c),pn(t,n,n.pendingProps.children,a),Sr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((c=r=qe)&&(r=KM(r,n.type,n.pendingProps,yi),r!==null?(n.stateNode=r,xn=n,qe=xi(r.firstChild),yi=!1,c=!0):c=!1),c||La(n)),Et(n),c=n.type,u=n.pendingProps,_=t!==null?t.memoizedProps:null,r=u.children,ed(c,u)?r=null:_!==null&&ed(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=Vf(t,n,Yx,null,null,a),Br._currentValue=c),Sr(t,n),pn(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=qe)&&(a=QM(a,n.pendingProps,yi),a!==null?(n.stateNode=a,xn=n,qe=null,t=!0):t=!1),t||La(n)),null;case 13:return R_(t,n,a);case 4:return ot(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=ws(n,null,r,a):pn(t,n,r,a),n.child;case 11:return v_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Sr(t,n),pn(t,n,r,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return D_(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Ts(n),c=wn(c),r=r(c),n.flags|=1,pn(t,n,r,a),n.child;case 14:return y_(t,n,n.type,n.pendingProps,a);case 15:return S_(t,n,n.type,n.pendingProps,a);case 19:return dh(t,n,a);case 31:return tM(t,n,a);case 22:return x_(t,n,a,n.pendingProps);case 24:return Ts(n),r=wn(ln),t===null?(c=Nf(),c===null&&(c=ke,u=wf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Lf(n),Oa(n,ln,c)):((t.lanes&a)!==0&&(Of(t,n),Vo(n,null,null,a),Go()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Oa(n,ln,r)):(r=u.cache,Oa(n,ln,r),r!==c.cache&&Cf(n,[ln],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Sr(t,n),pn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function mh(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?rv(n,r):rv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(h0())t.flags|=8192;else throw Cs=ac,Uf}else t.flags&=-16777217}function U_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ov(n))if(h0())t.flags|=8192;else throw Cs=ac,Uf}function Ec(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,br|=n)}function jo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function iM(t,n,a){var r=n.pendingProps;switch(Tf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ua(ln),xt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(dr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Af())),We(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(pa(n),u!==null?(We(n),U_(n,u)):(We(n),mh(n,c,null,r,a))):u?u!==t.memoizedState?(pa(n),We(n),U_(n,u)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),We(n),mh(n,c,t,r,a)),null;case 27:if(yt(n),a=P.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}t=ie.current,dr(n)?ug(n):(t=J0(c,r,a),n.stateNode=t,pa(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(yt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}if(u=ie.current,dr(n))ug(n);else{var _=sl(P.current);switch(u){case 1:u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=_.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}u[Nt]=n,u[It]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)u.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=u;t:switch(Ln(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return We(n),n.subtreeFlags&=-33554433,mh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=P.current,dr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=xn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||N0(t.nodeValue,a)),t||La(n,!0)}else t=sl(t).createTextNode(r),t[Nt]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=dr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nt]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=Af(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return We(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=dr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Nt]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),c=!1}else c=Af(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Ec(n,n.updateQueue),We(n),null);case 4:return xt(),t===null&&Kh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return ua(n.type),We(n),null;case 19:if(Hf(n),r=n.memoizedState,r===null)return We(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)jo(r,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=lc(t),u!==null){for(n.flags|=128,jo(r,!1),t=u.updateQueue,n.updateQueue=t,Ec(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)sg(a,t),a=a.sibling;return Xo(n,Nn.current&1|2),me&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Pc&&(n.flags|=128,c=!0,jo(r,!1),n.lanes=4194304)}else{if(!c)if(t=lc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Ec(n,t),jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!me)return We(n),null}else 2*Y()-r.renderingStartTime>Pc&&a!==536870912&&(n.flags|=128,c=!0,jo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,u=Nn.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Xo(n,u):(a=u,Tt(Dn,n),Tt(Nn,a),Bn===null&&(Bn=n)),me&&la(n,r.treeForkCount),t}return We(n),null;case 22:case 23:return ai(n),Bf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&Ec(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Lt(As),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(ln),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(s(156,n.tag))}function aM(t,n){switch(Tf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(ln),xt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return yt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Hf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return xt(),null;case 10:return ua(n.type),null;case 22:case 23:return ai(n),Bf(),t!==null&&Lt(As),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(ln),null;case 25:return null;default:return null}}function L_(t,n){switch(Tf(n),n.tag){case 3:ua(ln),xt();break;case 26:case 27:case 5:yt(n);break;case 4:xt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Hf(n);break;case 10:ua(n.type);break;case 22:case 23:ai(n),Bf(),t!==null&&Lt(As);break;case 24:ua(ln)}}function Zo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,_=a.inst;r=u(),_.destroy=r}a=a.next}while(a!==c)}}catch(b){Ie(n,n.return,b)}}function Va(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,c=n;var B=a,Z=b;try{Z()}catch(lt){Ie(c,B,lt)}}}r=r.next}while(r!==u)}}catch(lt){Ie(n,n.return,lt)}}function O_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Eg(n,a)}catch(r){Ie(t,t.return,r)}}}function P_(t,n,a){a.props=Ns(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ie(t,n,r)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=sa(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=V0(u)),r=c.ref;break;case 7:if(t.stateNode===null){var _=new ci(t);m(t.child,!1,jM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ie(t,n,b)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ie(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ie(t,n,c)}else a.current=null}function Tc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)j0(t.stateNode,n[a])}function I_(t){for(var n=t.return;n!==null&&(_h(n)&&j0(t.stateNode,n.stateNode),!gh(n));)n=n.return}function Ko(t){for(var n=t.return;n!==null&&(_h(n)&&ZM(t.stateNode,n.stateNode),!gh(n));)n=n.return}function gh(t){return t.tag===5||t.tag===3||t.tag===27}function _h(t){return t&&t.tag===7&&t.stateNode!==null}function vh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ie(t,t.return,c)}}function yh(t,n,a){try{var r=t.stateNode;DM(r,t.type,a,n),r[It]=n}catch(c){Ie(t,t.return,c)}}function z_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function Sh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||z_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function xh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),Tc(t,r),De=!0;else if(c!==4&&(c===27&&(Tc(t,r),r=null,Za(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(xh(t,n,a,r),t=t.sibling;t!==null;)xh(t,n,a,r),t=t.sibling}function bc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Tc(t,r),De=!0;else if(c!==4&&(c===27&&(Tc(t,r),r=null,Za(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bc(t,n,a,r),t=t.sibling;t!==null;)bc(t,n,a,r),t=t.sibling}function B_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,r,a),n[Nt]=t,n[It]=a}catch(u){Ie(t,t.return,u)}}var Ac=!1,si=null;function F_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ac=!0)}var Xi=null;function H_(){var t=Xi;return Xi=null,t}var Kn=0;function xr(t,n,a,r,c){return Kn=0,G_(t.child,n,a,r,c)}function G_(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=ad(_);r.push(b),b.view&&(u=!0)}else u||ad(_).view&&(u=!0);Ac=!0,H0(_,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||G_(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function ki(t,n){for(;t!==null;)t.tag===5?G0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Rc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Rc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(xr(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function Mh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=sa(r,a),u=ra(r.default,a.paired?r.share:r.enter);u!=="none"?xr(t,c,u,null,!1)?(Rc(t),a.paired||n||wr(t,r.onEnter)):ki(t.child,!1):Rc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mh(t,n),t=t.sibling;else Rc(t)}function Eh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=ra(a.default,a.share);if(u!=="none"&&(xr(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,wr(t,a.onShare)):ki(t.child,!1)),n.delete(r),n.size===0)break}}}Eh(t)}t=t.sibling}}}function Th(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=si!==null?si.get(a):void 0,c=ra(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(xr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,si.delete(a),wr(t,n.onShare)):wr(t,n.onExit):ki(t.child,!1)),si!==null&&Eh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Th(t),t=t.sibling;else si!==null&&Eh(t)}function V_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&xr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&V_(t);t=t.sibling}}function bh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}bh(t)}t=t.sibling}}function Cc(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),bh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cc(t),t=t.sibling;else bh(t)}function X_(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&X_(t),t=t.sibling}function Ah(t,n,a,r,c,u,_){for(var b=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(u!==null&&Kn<u.length){var Z=u[Kn],lt=ad(B);(Z.view||lt.view)&&(b=!0);var _t;if(_t=(t.flags&4)===0)if(lt.clip)_t=!0;else{_t=Z.rect;var q=lt.rect;_t=_t.y!==q.y||_t.x!==q.x||_t.height!==q.height||_t.width!==q.width}_t&&(t.flags|=4),lt.abs?lt=!Z.abs:(Z=Z.rect,lt=lt.rect,lt=Z.height!==lt.height||Z.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&H0(B,Kn===0?a:a+"_"+Kn,c),b&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(B,Kn===0?r:r+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Ah(t,n.child,a,r,c,u,_)&&(b=!0));n=n.sibling}return b}function k_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=sa(a,r),u=ra(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Kn=0,c=Ah(r,b,c,c,u,_,!1),(t.flags&4)!==0&&c&&wr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&k_(t);t=t.sibling}}var Mn=!1,Oe=!1,Yi=!1,Rh=!1,Y_=typeof WeakSet=="function"?WeakSet:Set,En=null,qi=!1,Qo=!1,wc=!1,Ch=!1;function sM(t,n,a){if(t=t.containerInfo,$h=Fr,t=Zm(t),pf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,B=-1,Z=-1,lt=0,_t=0,q=t,st=null;e:for(;;){for(var Ot;q!==r||u!==0&&q.nodeType!==3||(B=b+u),q!==_||c!==0&&q.nodeType!==3||(Z=b+c),q.nodeType===3&&(b+=q.nodeValue.length),(Ot=q.firstChild)!==null;)st=q,q=Ot;for(;;){if(q===t)break e;if(st===r&&++lt===u&&(B=b),st===_&&++_t===c&&(Z=b),(Ot=q.nextSibling)!==null)break;q=st,st=q.parentNode}q=Ot}r=B===-1||Z===-1?null:{start:B,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(td={focusedElem:t,selectionRange:r},Fr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&Th(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&F_(t),Dc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Th(r),Dc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&F_(t),Dc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(a&&V_(t),Dc(a))}}si=null}function Dc(t){for(;En!==null;){var n=En,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var _=Ns(n.type,c);a=u.getSnapshotBeforeUpdate(_,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ie(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)od(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":od(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ra(c.default,c.update),c!=="none"&&xr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function q_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),r&4&&Zo(5,a);break;case 1:if(Wi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ie(a,a.return,_)}else{var c=Ns(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ie(a,a.return,_)}}r&64&&O_(a),r&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Eg(t,n)}catch(_){Ie(a,a.return,_)}}break;case 27:n===null&&r&4&&B_(a);case 26:case 5:Wi(t,a),n===null&&r&4&&vh(a),r&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),r&4&&K_(t,a);break;case 13:Wi(t,a),r&4&&Q_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=_M.bind(null,a),JM(t,a))));break;case 22:if(r=a.memoizedState!==null||Mn,!r){var u=n!==null&&n.memoizedState!==null||Oe;n=Mn,c=Oe,Mn=r,(Oe=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ci(t,a,r)):Wi(t,a),Mn=n,Oe=c}break;case 30:Wi(t,a),r&512&&Vi(a,a.return);break;case 7:r&512&&Vi(a,a.return);default:Wi(t,a)}}function wh(t,n){for(t=t.child;t!==null;)W_(t,n),t=t.sibling}function W_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,_=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(B){Ie(t,t.return,B)}Dh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(B){Ie(t,t.return,B)}break;case 18:try{var b=t.stateNode;n?F0(b,!0):F0(t.stateNode,!1)}catch(B){Ie(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&wh(t,n);break;default:wh(t,n)}}function Dh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:W_(a,r);break t;case 22:a.memoizedState===null&&Dh(a,r);break t;default:Dh(a,r)}}t=t.sibling}}function j_(t){var n=t.alternate;n!==null&&(t.alternate=null,j_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ye(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Qn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)Z_(t,n,a),a=a.sibling}function Z_(t,n,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Oe||Un(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Un(a,n),Ko(a);var r=$e,c=Qn;Za(a.type)&&($e=a.stateNode,Qn=!1),Ai(t,n,a),$0(a.stateNode,a.type,a.memoizedProps),$e=r,Qn=c;break;case 5:Oe||Un(a,n),Ko(a);case 6:if(a.tag===6&&Ko(a),r=$e,c=Qn,$e=null,Ai(t,n,a),$e=r,Qn=c,$e!==null)if(Qn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),De=!0}catch(u){Ie(a,n,u)}else try{$e.removeChild(a.stateNode),De=!0}catch(u){Ie(a,n,u)}break;case 18:$e!==null&&(Qn?(t=$e,B0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Hr(t)):B0($e,a.stateNode));break;case 4:r=$e,c=Qn,$e=a.stateNode.containerInfo,Qn=!0,Ai(t,n,a),$e=r,Qn=c;break;case 0:case 11:case 14:case 15:Va(2,a,n),Oe||Va(4,a,n),Ai(t,n,a);break;case 1:Oe||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&P_(a,n,r)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Oe=(r=Oe)||a.memoizedState!==null,Ai(t,n,a),Oe=r;break;case 30:Un(a,n),Ai(t,n,a);break;case 7:Oe||Un(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function K_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hr(t)}catch(a){Ie(n,n.return,a)}}}function Q_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hr(t)}catch(a){Ie(n,n.return,a)}}function rM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Y_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Y_),n;default:throw Error(s(435,t.tag))}}function Nc(t,n){var a=rM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=vM.bind(null,t,r);r.then(c,c)}})}function Xn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],_=t,b=n,B=b;t:for(;B!==null;){switch(B.tag){case 27:if(Za(B.type)){$e=B.stateNode,Qn=!1;break t}break;case 5:$e=B.stateNode,Qn=!1;break t;case 3:case 4:$e=B.stateNode.containerInfo,Qn=!0;break t}B=B.return}if($e===null)throw Error(s(160));Z_(_,b,u),$e=null,Qn=!1,_=u.alternate,_!==null&&(_.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)J_(n,t,a),n=n.sibling}var Ri=null;function J_(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var _=r[u];_.ref.impl=_.nextImpl}Xn(n,t,a),kn(t),c&4&&(Va(3,t,t.return),Zo(3,t),Va(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),c&512&&(Oe||r===null||Un(r,r.return)),c&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ri,Xn(n,t,a),kn(t),c&512&&(Oe||r===null||Un(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=P0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ye]||r[Nt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Ln(r,n,a),r[Nt]=t,Ze(r),n=r;break t;case"link":if(u=sv("link","href",c).get(n+(a.href||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(_,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;case"meta":if(u=sv("meta","content",c).get(n+(a.content||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(_,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Nt]=t,Ze(r),n=r}t.stateNode=n}else Mn||pd(u,t.type,t.stateNode);else t.stateNode=av(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Oe||n.parentNode.removeChild(n)):c.count--,a===null?Mn||pd(u,t.type,t.stateNode):av(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&yh(t,t.memoizedProps,r.memoizedProps);break;case 27:Xn(n,t,a),kn(t),c&512&&(Oe||r===null||Un(r,r.return)),r!==null&&c&4&&yh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Yi,Yi=!1,Xn(n,t,a),Yi=u,kn(t),c&512&&(Oe||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{ir(n,""),De=!0}catch(lt){Ie(t,t.return,lt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,yh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Rh=!0);break;case 6:if(Xn(n,t,a),kn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(lt){Ie(t,t.return,lt)}}break;case 3:if(De=!1,qc=null,u=Ri,Ri=rl(n.containerInfo),Xn(n,t,a),Ri=u,kn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Hr(n.containerInfo)}catch(lt){Ie(t,t.return,lt)}Rh&&(Rh=!1,$_(t)),De=!1;break;case 4:c=Yi,Yi=Mn,r=ym(),u=Ri,Ri=rl(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Ri=u,De&&Qo&&(wc=!0),De=r,Yi=c;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nc(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Oc=Y()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nc(t,n)));break;case 22:u=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=Mn,B=Oe,Z=Yi;Mn=b||u,Yi=Z||u,Oe=B||_,Xn(n,t,a),Oe=B,Yi=Z,Mn=b,kn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||_||Mn||Oe||(n=_||Oe,a=Mn,r=Oe,Mn=u||Mn,Oe=n,Xa(t,2),Mn=a,Oe=r),!u&&Yi||wh(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Nc(t,a))));break;case 19:Xn(n,t,a),kn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nc(t,n)));break;case 30:c&512&&(Oe||r===null||Un(r,r.return)),c=ym(),u=Qo,_=(a&335544064)===a,b=t.memoizedProps,Qo=_&&ra(b.default,b.update)!=="none",Xn(n,t,a),kn(t),_&&r!==null&&De&&(t.flags|=4),Qo=u,De=c;break;case 21:break;case 7:c&512&&(Oe||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(z_(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(_h(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(gh(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,B=Sh(t);bc(t,B,b,_);break;case 5:var Z=a.stateNode;a.flags&32&&(ir(Z,""),a.flags&=-33);var lt=Sh(t);bc(t,lt,Z,_);break;case 3:case 4:var _t=a.stateNode.containerInfo,q=Sh(t);xh(t,q,_t,_);break;default:throw Error(s(161))}}catch(st){Ie(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function $_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;$_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fr=!0,n.reset(),Fr=!1),t=t.sibling}}function Mr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)t0(n,t),n=n.sibling;else k_(n)}function t0(t,n){var a=t.alternate;if(a===null)Mh(t,!1);else switch(t.tag){case 3:if(Ch=qi=!1,H_(),Mr(n,t),!qi&&!wc){if(t=Xi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];G0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ch=!0}Xi=null;break;case 5:Mr(n,t);break;case 4:r=qi,qi=!1,Mr(n,t),qi&&(wc=!0),qi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Mh(t,!1):Mr(n,t));break;case 30:r=qi,c=H_(),qi=!1,Mr(n,t),qi&&(t.flags|=4);var u=t.memoizedProps,_=t.stateNode;n=sa(u,_),_=sa(a.memoizedProps,_);var b=ra(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=Ah(t,a,n,_,b,u,!0),Kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(wr(t,t.memoizedProps.onUpdate),Xi=c):c!==null&&(c.push.apply(c,Xi),Xi=c),qi=(t.flags&32)!==0?!0:r;break;default:Mr(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)q_(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Va(4,a,a.return),Xa(a,r);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&P_(a,a.return,c),Xa(a,r);break;case 27:(r&2)!==0&&$0(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Ko(a),Xa(a,r);break;case 6:Ko(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Oe||c.parentNode.removeChild(c),Xa(a,r);break;case 22:a.memoizedState===null&&Xa(a,r);break;case 30:Un(a,a.return),Xa(a,r);break;case 7:Un(a,a.return);default:Xa(a,r)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,_=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ci(c,u,a),Zo(4,u);break;case 1:if(Ci(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){Ie(r,r.return,lt)}if(r=u,c=r.updateQueue,c!==null){var B=r.stateNode;try{var Z=c.shared.hiddenCallbacks;if(Z!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Z.length;c++)Mg(Z[c],B)}catch(lt){Ie(r,r.return,lt)}}b&&_&64&&O_(u),Vi(u,u.return);break;case 27:(a&2)!==0&&B_(u);case 5:u.tag!==5&&u.tag!==27||I_(u),Ci(c,u,a),b&&r===null&&_&4&&vh(u),Vi(u,u.return);break;case 6:I_(u);break;case 26:B=u.stateNode,u.memoizedState!==null||B===null||Mn||pd(rl(B.ownerDocument),u.type,B),Ci(c,u,a),b&&r===null&&_&4&&vh(u),Vi(u,u.return);break;case 12:Ci(c,u,a);break;case 31:Ci(c,u,a),b&&_&4&&K_(c,u);break;case 13:Ci(c,u,a),b&&_&4&&Q_(c,u);break;case 22:u.memoizedState===null&&Ci(c,u,a),Vi(u,u.return);break;case 30:Ci(c,u,a),Vi(u,u.return);break;case 7:Vi(u,u.return);default:Ci(c,u,a)}n=n.sibling}}function Nh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Io(a))}function Uh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Io(t))}function Si(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)e0(t,n,a,r),n=n.sibling;else c&&X_(n)}function e0(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,r),u&2048&&Zo(9,n);break;case 1:Si(t,n,a,r);break;case 3:Si(t,n,a,r),c&&Ch&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Io(u)));break;case 12:if(u&2048){Si(t,n,a,r),u=n.stateNode;try{var _=n.memoizedProps,b=_.id,B=_.onPostCommit;typeof B=="function"&&B(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else Si(t,n,a,r);break;case 31:Si(t,n,a,r);break;case 13:Si(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&Cc(b),_._visibility&2?Si(t,n,a,r):Jo(t,n)):(c&&b!==null&&b.memoizedState!==null&&Cc(n),_._visibility&2?Si(t,n,a,r):(_._visibility|=2,Er(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Nh(b,n);break;case 24:Si(t,n,a,r),u&2048&&Uh(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(ki(u.child,!0),ki(n.child,!0))),Si(t,n,a,r);break;default:Si(t,n,a,r)}}function Er(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,_=n,b=a,B=r,Z=_.flags;switch(_.tag){case 0:case 11:case 15:Er(u,_,b,B,c),Zo(8,_);break;case 23:break;case 22:var lt=_.stateNode;_.memoizedState!==null?lt._visibility&2?Er(u,_,b,B,c):Jo(u,_):(lt._visibility|=2,Er(u,_,b,B,c)),c&&Z&2048&&Nh(_.alternate,_);break;case 24:Er(u,_,b,B,c),c&&Z&2048&&Uh(_.alternate,_);break;default:Er(u,_,b,B,c)}n=n.sibling}}function Jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Jo(a,r),c&2048&&Nh(r.alternate,r);break;case 24:Jo(a,r),c&2048&&Uh(r.alternate,r);break;default:Jo(a,r)}n=n.sibling}}var Us=8192;function Ls(t,n,a){if(t.subtreeFlags&Us)for(t=t.child;t!==null;)n0(t,n,a),t=t.sibling}function n0(t,n,a){switch(t.tag){case 26:Ls(t,n,a),t.flags&Us&&(t.memoizedState!==null?hE(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&cv(a,t)));break;case 5:Ls(t,n,a),t.flags&Us&&(t=t.stateNode,(n&335544128)===n&&cv(a,t));break;case 3:case 4:var r=Ri;Ri=rl(t.stateNode.containerInfo),Ls(t,n,a),Ri=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Us,Us=16777216,Ls(t,n,a),Us=r):Ls(t,n,a));break;case 30:if((t.flags&Us)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,si===null&&(si=new Map),si.set(r,c)}Ls(t,n,a);break;default:Ls(t,n,a)}}function i0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function $o(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,s0(r,t)}i0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)a0(t),t=t.sibling}function a0(t){switch(t.tag){case 0:case 11:case 15:$o(t),t.flags&2048&&Va(9,t,t.return);break;case 3:$o(t);break;case 12:$o(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uc(t)):$o(t);break;default:$o(t)}}function Uc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,s0(r,t)}i0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),Uc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uc(n));break;default:Uc(n)}t=t.sibling}}function s0(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Io(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,En=r;else t:for(a=t;En!==null;){r=En;var c=r.sibling,u=r.return;if(j_(r),r===a){En=null;break t}if(c!==null){c.return=u,En=c;break t}En=u}}}var oM={getCacheForType:function(t){var n=wn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(ln).controller.signal}},lM=typeof WeakMap=="function"?WeakMap:Map,Ue=0,ke=null,Se=null,Ee=0,Pe=0,ri=null,ka=!1,Tr=!1,Lh=!1,ma=0,an=0,Ya=0,Os=0,Lc=0,oi=0,br=0,tl=null,Jn=null,Oh=!1,Oc=0,r0=0,Pc=1/0,Ic=null,qa=null,tn=0,wi=null,Ps=null,ji=0,Ph=0,Ih=null,o0=null,Ar=null,Rr=null,Cr=null,el=0,zc=null;function li(){return(Ue&2)!==0&&Ee!==0?Ee&-Ee:bt.T!==null?qh():$()}function l0(){if(oi===0)if((Ee&536870912)===0||me){var t=ms;ms<<=1,(ms&3932160)===0&&(ms=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function wr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=V0(sa(t.memoizedProps,a))),Rr===null&&(Rr=[]),Rr.push(n.bind(null,r))}}function $n(t,n,a){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Dr(t,0),Wa(t,Ee,oi,!1)),gs(t,a),((Ue&2)===0||t!==ke)&&(t===ke&&((Ue&2)===0&&(Os|=a),an===4&&Wa(t,Ee,oi,!1)),Zi(t))}function c0(t,n,a){if((Ue&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),c=r?fM(t,n):Bh(t,n,!0),u=r;do{if(c===0){Tr&&!r&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!cM(a)){c=Bh(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;c=tl;var B=b.current.memoizedState.isDehydrated;if(B&&(Dr(b,_).flags|=256),_=Bh(b,_,!1),_!==2&&_!==6){if(Lh&&!B){b.errorRecoveryDisabledLanes|=u,Os|=u,c=4;break t}u=Jn,Jn=c,u!==null&&(Jn===null?Jn=u:Jn.push.apply(Jn,u))}c=_}if(u=!1,c!==2)continue}}if(c===1){Dr(t,0),Wa(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(r,n,oi,!ka);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Oc+300-Y(),10<c)){if(Wa(r,n,oi,!ka),ea(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=id(u0.bind(null,r,a,Jn,Ic,Oh,n,oi,Os,br,ka,u,"Throttled",-0,0),c);break t}u0(r,a,Jn,Ic,Oh,n,oi,Os,br,ka,u,null,-0,0)}}break}while(!0);Zi(t)}function u0(t,n,a,r,c,u,_,b,B,Z,lt,_t,q,st){t.timeoutHandle=-1;var Ot=n.subtreeFlags,jt=(u&335544064)===u;if(_t=null,(jt||Ot&8192||(Ot&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},si=null,n0(n,u,_t),jt&&(Ot=_t,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=cl.bind(Ot),jt.finished.then(Ot,Ot))),Ot=(u&62914560)===u?Oc-Y():(u&4194048)===u?r0-Y():0,Ot=dE(_t,Ot),Ot!==null)){ji=u,t.cancelPendingCommit=Ot(v0.bind(null,t,n,u,a,r,c,_,b,B,Z,lt,_t,null,q,st)),Wa(t,u,_,!Z);return}v0(t,n,u,a,r,c,_,b,B,Z,lt,_t)}function cM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!ii(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,r){n=Eo(t,n),n&=~Lc,n&=~Os,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-In(c),_=1<<u;r[u]=-1,c&=~_}a!==0&&Pl(t,a,n)}function Bc(){return(Ue&6)===0?(nl(0),!1):!0}function zh(){if(Se!==null){if(Pe===0)var t=Se.return;else t=Se,ca=Ms=null,Yf(t),gr=null,Fo=0,t=Se;for(;t!==null;)L_(t.alternate,t),t=t.return;Se=null}}function Dr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,LM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,zh(),ke=t,Se=a=oa(t.current,null),Ee=n,Pe=0,ri=null,ka=!1,Tr=Ra(t,n),Lh=!1,br=oi=Lc=Os=Ya=an=0,Jn=tl=null,Oh=!1,ma=Eo(t,n),ql(),a}function f0(t,n){fe=null,bt.H=_c,n===mr||n===ic?(n=vg(),Pe=3):n===Uf?(n=vg(),Pe=4):Pe=n===rh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Se===null&&(an=1,vc(t,gi(n,t.current)))}function h0(){var t=Dn.current;return t===null?!0:(Ee&4194048)===Ee?Bn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Bn:!1}function d0(){var t=bt.H;return bt.H=_c,t===null?_c:t}function p0(){var t=bt.A;return bt.A=oM,t}function Fc(){an=4,ka||(Ee&4194048)!==Ee&&Dn.current!==null||(Tr=!0),(Ya&134217727)===0&&(Os&134217727)===0||ke===null||Wa(ke,Ee,oi,!1)}function Bh(t,n,a){var r=Ue;Ue|=2;var c=d0(),u=p0();(ke!==t||Ee!==n)&&(Ic=null,Dr(t,n)),n=!1;var _=an;t:do try{if(Pe!==0&&Se!==null){var b=Se,B=ri;switch(Pe){case 8:zh(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var Z=Pe;if(Pe=0,ri=null,Nr(t,b,B,Z),a&&Tr){_=0;break t}break;default:Z=Pe,Pe=0,ri=null,Nr(t,b,B,Z)}}uM(),_=an;break}catch(lt){f0(t,lt)}while(!0);return n&&t.shellSuspendCounter++,ca=Ms=null,Ue=r,bt.H=c,bt.A=u,Se===null&&(ke=null,Ee=0,ql()),_}function uM(){for(;Se!==null;)m0(Se)}function fM(t,n){var a=Ue;Ue|=2;var r=d0(),c=p0();ke!==t||Ee!==n?(Ic=null,Pc=Y()+500,Dr(t,n)):Tr=Ra(t,n);t:do try{if(Pe!==0&&Se!==null){n=Se;var u=ri;e:switch(Pe){case 1:Pe=0,ri=null,Nr(t,n,u,1);break;case 2:case 9:if(gg(u)){Pe=0,ri=null,g0(n);break}n=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),Zi(t)},u.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:gg(u)?(Pe=0,ri=null,g0(n)):(Pe=0,ri=null,Nr(t,n,u,7));break;case 5:var _=null;switch(Se.tag){case 26:_=Se.memoizedState;case 5:case 27:var b=Se;if(_?ov(_):b.stateNode.complete){Pe=0,ri=null;var B=b.sibling;if(B!==null)Se=B;else{var Z=b.return;Z!==null?(Se=Z,Hc(Z)):Se=null}break e}}Pe=0,ri=null,Nr(t,n,u,5);break;case 6:Pe=0,ri=null,Nr(t,n,u,6);break;case 8:zh(),an=6;break t;default:throw Error(s(462))}}hM();break}catch(lt){f0(t,lt)}while(!0);return ca=Ms=null,bt.H=r,bt.A=c,Ue=a,Se!==null?0:(ke=null,Ee=0,ql(),an)}function hM(){for(;Se!==null&&!ue();)m0(Se)}function m0(t){var n=N_(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Hc(t):Se=n}function g0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=T_(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=T_(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Yf(n);var r=n;r===xn&&(me?(Jl(r),r.tag===5&&r.stateNode!=null&&(qe=r.stateNode)):(Jl(r),me=!0));default:L_(a,n),n=Se=sg(n,ma),n=N_(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Hc(t):Se=n}function Nr(t,n,a,r){ca=Ms=null,Yf(n),gr=null,Fo=0;var c=n.return;try{if($x(t,c,n,a,Ee)){an=1,vc(t,gi(a,t.current)),Se=null;return}}catch(u){if(c!==null)throw Se=c,u;an=1,vc(t,gi(a,t.current)),Se=null;return}n.flags&32768?(me||r===1?t=!0:Tr||(Ee&536870912)!==0?t=!1:(ka=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),_0(n,t)):Hc(n)}function Hc(t){var n=t;do{if((n.flags&32768)!==0){_0(n,ka);return}t=n.return;var a=iM(n.alternate,n,ma);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);an===0&&(an=5)}function _0(t,n){do{var a=aM(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);an=6,Se=null}function v0(t,n,a,r,c,u,_,b,B,Z,lt,_t){t.cancelPendingCommit=null;do Gc();while(tn!==0);if((Ue&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ke&&(Se=ke=null,Ee=0),Ps=n,wi=t,ji=a,Ih=c,o0=r,dM(t,n,a,_,b,B,_t)}}function dM(t,n,a,r,c,u,_){var b=n.lanes|n.childLanes;if(Ph=b,b|=yf,Zu(t,a,b,r,c,u),Rr=null,(a&335544064)===a?(Cr=Gx(t),r=10262):(Cr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,yM(Gt,function(){return Vh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ac=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,c=wt.p,wt.p=2,u=Ue,Ue|=4;try{sM(t,n,a)}finally{Ue=u,wt.p=c,bt.T=r}}tn=1,Ac?Ar=FM(_,t.containerInfo,Cr,Fh,Hh,mM,Gh,Vh,pM):(Fh(),Hh(),Gh())}function pM(t){if(tn!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function mM(){tn===3&&(tn=0,t0(Ps,wi),tn=4)}function Fh(){if(tn===1){tn=0;var t=wi,n=Ps,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var c=wt.p;wt.p=2;var u=Ue;Ue|=4;try{Qo=wc=!1,J_(n,t,a),a=td;var _=Zm(t.containerInfo),b=a.focusedElem,B=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&jm(b.ownerDocument.documentElement,b)){if(B!==null&&pf(b)){var Z=B.start,lt=B.end;if(lt===void 0&&(lt=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(lt,b.value.length);else{var _t=b.ownerDocument||document,q=_t&&_t.defaultView||window;if(q.getSelection){var st=q.getSelection(),Ot=b.textContent.length,jt=Math.min(B.start,Ot),he=B.end===void 0?jt:Math.min(B.end,Ot);!st.extend&&jt>he&&(_=he,he=jt,jt=_);var j=Wm(b,jt),X=Wm(b,he);if(j&&X&&(st.rangeCount!==1||st.anchorNode!==j.node||st.anchorOffset!==j.offset||st.focusNode!==X.node||st.focusOffset!==X.offset)){var it=_t.createRange();it.setStart(j.node,j.offset),st.removeAllRanges(),jt>he?(st.addRange(it),st.extend(X.node,X.offset)):(it.setEnd(X.node,X.offset),st.addRange(it))}}}}for(_t=[],st=b;st=st.parentNode;)st.nodeType===1&&_t.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<_t.length;b++){var gt=_t[b];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Fr=!!$h,td=$h=null}finally{Ue=u,wt.p=c,bt.T=r}}t.current=n,tn=2}}function Hh(){if(tn===2){tn=0;var t=wi,n=Ps,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=wt.p;wt.p=2;var c=Ue;Ue|=4;try{q_(t,n.alternate,n)}finally{Ue=c,wt.p=r,bt.T=a}}tn=3}}function Gh(){if(tn===4||tn===3){tn=0;var t=Ar;Ar=null,Be();var n=wi,a=Ps,r=ji,c=o0,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?tn=5:(tn=0,Ps=wi=null,y0(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(qa=null),ft(r),a=a.stateNode,je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=bt.T,u=wt.p,wt.p=2,bt.T=null;try{for(var _=n.onRecoverableError,b=0;b<c.length;b++){var B=c[b];_(B.value,{componentStack:B.stack})}}finally{bt.T=a,wt.p=u}}if(c=Rr,_=Cr,Cr=null,c!==null&&(Rr=null,_===null&&(_=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(_),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Gc(),Zi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===zc?el++:(el=0,zc=n):(el=0,zc=null),nl(0)}}function y0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Io(n)))}function Gc(){return Ar!==null&&(Ar.skipTransition(),Ar=null),Fh(),Hh(),Gh(),Vh()}function Vh(){if(tn!==5)return!1;var t=wi,n=Ph;Ph=0;var a=ft(ji),r=bt.T,c=wt.p;try{wt.p=32>a?32:a,bt.T=null,a=Ih,Ih=null;var u=wi,_=ji;if(tn=0,Ps=wi=null,ji=0,(Ue&6)!==0)throw Error(s(331));var b=Ue;if(Ue|=4,a0(u.current),e0(u,u.current,_,a),Ue=b,nl(0,!1),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(be,u)}catch{}return!0}finally{wt.p=c,bt.T=r,y0(t,n)}}function S0(t,n,a){n=gi(a,n),n=sh(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(gs(t,2),Zi(t))}function Ie(t,n,a){if(t.tag===3)S0(t,t,a);else for(;n!==null;){if(n.tag===3){S0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(qa===null||!qa.has(r))){t=gi(a,t),a=g_(2),r=Ba(n,a,2),r!==null&&(__(a,r,n,t),gs(r,2),Zi(r));break}}n=n.return}}function Xh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new lM;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Lh=!0,c.add(a),t=gM.bind(null,t,n,a),n.then(t,t))}function gM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Ee&a)===a&&((an===4||an===3&&(Ee&62914560)===Ee&&300>Y()-Oc)&&(Ue&2)===0?Dr(t,0):Lc|=a,br===Ee&&(br=0)),Zi(t)}function x0(t,n){n===0&&(n=Ol()),t=ys(t,n),t!==null&&(gs(t,n),Zi(t))}function _M(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),x0(t,a)}function vM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),x0(t,a)}function yM(t,n){return qt(t,n)}var Ur=null,Lr=null,kh=!1,Vc=!1,Yh=!1,ja=0;function Zi(t){t!==Lr&&t.next===null&&(Lr===null?Ur=Lr=t:Lr=Lr.next=t),Vc=!0,kh||(kh=!0,xM())}function nl(t,n){if(!Yh&&Vc){Yh=!0;do for(var a=!1,r=Ur;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var _=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-In(42|t)+1)-1,u&=c&~(_&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,b0(r,u))}else u=Ee,u=ea(r,r===ke?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ra(r,u)||(a=!0,b0(r,u));r=r.next}while(a);Yh=!1}}function SM(){M0()}function M0(){Vc=kh=!1;var t=0;ja!==0&&UM()&&(t=ja);for(var n=Y(),a=null,r=Ur;r!==null;){var c=r.next,u=E0(r,n);u===0?(r.next=null,a===null?Ur=c:a.next=c,c===null&&(Lr=a)):(a=r,(t!==0||(u&3)!==0)&&(Vc=!0)),r=c}tn!==0&&tn!==5||nl(t),ja!==0&&(ja=0)}function E0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var _=31-In(u),b=1<<_,B=c[_];B===-1?((b&a)===0||(b&r)!==0)&&(c[_]=ju(b,n)):B<=n&&(t.expiredLanes|=b),u&=~b}if(n=ke,a=Ee,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ge(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ra(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ge(r),ft(a)){case 2:case 8:a=Mt;break;case 32:a=Gt;break;case 268435456:a=ce;break;default:a=Gt}return r=T0.bind(null,t),a=qt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ge(r),t.callbackPriority=2,t.callbackNode=null,2}function T0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gc()&&t.callbackNode!==a)return null;var r=Ee;return r=ea(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(c0(t,r,n),E0(t,Y()),t.callbackNode!=null&&t.callbackNode===a?T0.bind(null,t):null)}function b0(t,n){if(Gc())return null;c0(t,n,!0)}function xM(){OM(function(){(Ue&6)!==0?qt(pt,SM):M0()})}function qh(){if(ja===0){var t=bs;t===0&&(t=ps,ps<<=1,(ps&261888)===0&&(ps=256)),ja=t}return ja}function A0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(t)}function MM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=A0((c[It]||null).action),_=r.submitter;_&&(n=(n=_[It]||null)?A0(n.formAction):_.getAttribute("formAction"),n!==null&&(u=n,_=null));var b=new Vl("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var B=new FormData(c,_);th(a,{pending:!0,data:B,method:c.method,action:u},null,B)}}else typeof u=="function"&&(b.preventDefault(),B=new FormData(c,_),th(a,{pending:!0,data:B,method:c.method,action:u},u,B))},currentTarget:c}]})}}for(var Wh=0;Wh<vf.length;Wh++){var jh=vf[Wh],EM=jh.toLowerCase(),TM=jh[0].toUpperCase()+jh.slice(1);bi(EM,"on"+TM)}bi(Jm,"onAnimationEnd"),bi($m,"onAnimationIteration"),bi(tg,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(Lx,"onTransitionRun"),bi(Ox,"onTransitionStart"),bi(Px,"onTransitionCancel"),bi(eg,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),bM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(il));function R0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],B=b.instance,Z=b.currentTarget;if(b=b.listener,B!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=Z;try{u(c)}catch(lt){Yl(lt)}c.currentTarget=null,u=B}else for(_=0;_<r.length;_++){if(b=r[_],B=b.instance,Z=b.currentTarget,b=b.listener,B!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=Z;try{u(c)}catch(lt){Yl(lt)}c.currentTarget=null,u=B}}}}function xe(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var r=t+"__bubble";a.has(r)||(C0(n,t,2,!1),a.add(r))}function Zh(t,n,a){var r=0;n&&(r|=4),C0(a,t,r,n)}var Xc="_reactListening"+Math.random().toString(36).slice(2);function Kh(t){if(!t[Xc]){t[Xc]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(bM.has(a)||Zh(a,!1,t),Zh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Xc]||(n[Xc]=!0,Zh("selectionchange",!1,n))}}function C0(t,n,a,r){switch(_v(n)){case 2:var c=_E;break;case 8:c=vE;break;default:c=gd}a=c.bind(null,n,a,t),c=void 0,!af||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Qh(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===c)break;if(_===4)for(_=r.return;_!==null;){var B=_.tag;if((B===3||B===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;b!==null;){if(_=Kt(b),_===null)return;if(B=_.tag,B===5||B===6||B===26||B===27){r=u=_;continue t}b=b.parentNode}}r=r.return}Cm(function(){var Z=u,lt=ef(a),_t=[];t:{var q=ng.get(t);if(q!==void 0){var st=Vl,Ot=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":st=cx;break;case"focusin":Ot="focus",st=lf;break;case"focusout":Ot="blur",st=lf;break;case"beforeblur":case"afterblur":st=lf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=Nm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=QS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=px;break;case Jm:case $m:case tg:st=tx;break;case eg:st=gx;break;case"scroll":case"scrollend":st=ZS;break;case"wheel":st=vx;break;case"copy":case"cut":case"paste":st=nx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Lm;break;case"submit":st=hx;break;case"toggle":case"beforetoggle":st=Sx}var jt=(n&4)!==0,he=!jt&&(t==="scroll"||t==="scrollend"),j=jt?q!==null?q+"Capture":null:q;jt=[];for(var X=Z,it;X!==null;){var gt=X;if(it=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||it===null||j===null||(gt=bo(X,j),gt!=null&&jt.push(al(X,gt,it))),he)break;X=X.return}0<jt.length&&(q=new st(q,Ot,null,a,lt),_t.push({event:q,listeners:jt}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",st&&a!==tf&&(Ot=a.relatedTarget||a.fromElement)&&(Kt(Ot)||Ot[te]))break t;(q||st)&&(Ot=lt.window===lt?lt:(st=lt.ownerDocument)?st.defaultView||st.parentWindow:window,q?(st=a.relatedTarget||a.toElement,q=Z,st=st?Kt(st):null,st!==null&&(he=f(st),jt=st.tag,st!==he||jt!==5&&jt!==27&&jt!==6)&&(st=null)):(q=null,st=Z),q!==st&&(jt=Nm,gt="onMouseLeave",j="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Lm,gt="onPointerLeave",j="onPointerEnter",X="pointer"),he=q==null?Ot:Me(q),it=st==null?Ot:Me(st),Ot=new jt(gt,X+"leave",q,a,lt),Ot.target=he,Ot.relatedTarget=it,gt=null,Kt(lt)===Z&&(jt=new jt(j,X+"enter",st,a,lt),jt.target=it,jt.relatedTarget=he,gt=jt),he=gt,jt=q&&st?z(q,st,AM):null,q!==null&&w0(_t,Ot,q,jt,!1),st!==null&&he!==null&&w0(_t,he,st,jt,!0)))}t:{if(q=Z?Me(Z):window,st=q.nodeName&&q.nodeName.toLowerCase(),st==="select"||st==="input"&&q.type==="file")var Yt=Gm;else if(Fm(q))if(Vm)Yt=Dx;else{Yt=Cx;var Te=Rx}else st=q.nodeName,!st||st.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Z&&$u(Z.elementType)&&(Yt=Gm):Yt=wx;if(Yt&&(Yt=Yt(t,Z))){Hm(_t,Yt,a,lt);break t}Te&&Te(t,q,Z)}switch(Te=Z?Me(Z):window,t){case"focusin":(Fm(Te)||Te.contentEditable==="true")&&(or=Te,mf=Z,Lo=null);break;case"focusout":Lo=mf=or=null;break;case"mousedown":gf=!0;break;case"contextmenu":case"mouseup":case"dragend":gf=!1,Km(_t,a,lt);break;case"selectionchange":if(Ux)break;case"keydown":case"keyup":Km(_t,a,lt)}var Qt;if(uf)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else rr?zm(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(Om&&a.locale!=="ko"&&(rr||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&rr&&(Qt=wm()):(wa=lt,sf="value"in wa?wa.value:wa.textContent,rr=!0)),Te=kc(Z,ne),0<Te.length&&(ne=new Um(ne,t,null,a,lt),_t.push({event:ne,listeners:Te}),Qt?ne.data=Qt:(Qt=Bm(a),Qt!==null&&(ne.data=Qt)))),(Qt=Mx?Ex(t,a):Tx(t,a))&&(ne=kc(Z,"onBeforeInput"),0<ne.length&&(Te=new Um("onBeforeInput","beforeinput",null,a,lt),_t.push({event:Te,listeners:ne}),Te.data=Qt)),MM(_t,t,Z,a,lt)}R0(_t,n)})}function al(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=bo(t,a),c!=null&&r.unshift(al(t,c,u)),c=bo(t,n),c!=null&&r.push(al(t,c,u))),t.tag===3)return r;t=t.return}return[]}function AM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function w0(t,n,a,r,c){for(var u=n._reactName,_=[];a!==null&&a!==r;){var b=a,B=b.alternate,Z=b.stateNode;if(b=b.tag,B!==null&&B===r)break;b!==5&&b!==26&&b!==27||Z===null||(B=Z,c?(Z=bo(a,u),Z!=null&&_.unshift(al(a,Z,B))):c||(Z=bo(a,u),Z!=null&&_.push(al(a,Z,B)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var RM=/\r\n?/g,CM=/\u0000|\uFFFD/g;function D0(t){return(typeof t=="string"?t:""+t).replace(RM,`
`).replace(CM,"")}function N0(t,n){return n=D0(n),D0(t)===n}function ze(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ir(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ir(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":Am(t,r,u);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ze(t,n,"name",c.name,c,null),ze(t,n,"formEncType",c.formEncType,c,null),ze(t,n,"formMethod",c.formMethod,c,null),ze(t,n,"formTarget",c.formTarget,c,null)):(ze(t,n,"encType",c.encType,c,null),ze(t,n,"method",c.method,c,null),ze(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Fi);return;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":xe("beforetoggle",t),xe("toggle",t),Il(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Il(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=WS.get(a)||a,Il(t,a,r);else return}De=!0}function Jh(t,n,a,r,c,u){switch(a){case"style":Am(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ir(t,r);else if(typeof r=="number"||typeof r=="bigint")ir(t,""+r);else return;break;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}De=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Il(t,a,r)}return}De=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var _=a[u];if(_!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ze(t,n,u,_,a,null)}}c&&ze(t,n,"srcSet",a.srcSet,a,null),r&&ze(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var b=u=_=c=null,B=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":c=lt;break;case"type":_=lt;break;case"checked":B=lt;break;case"defaultChecked":Z=lt;break;case"value":u=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:ze(t,n,r,lt,a,null)}}Mm(t,u,b,B,Z,_,c,!1);return;case"select":xe("invalid",t),r=_=u=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":u=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:ze(t,n,c,b,a,null)}n=u,a=_,t.multiple=!!r,n!=null?nr(t,!!r,n,!1):a!=null&&nr(t,!!r,a,!0);return;case"textarea":xe("invalid",t),u=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":c=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ze(t,n,_,b,a,null)}Tm(t,r,c,u);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:ze(t,n,B,r,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(r=0;r<il.length;r++)xe(il[r],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ze(t,n,Z,r,a,null)}return;default:if($u(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Jh(t,n,lt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&ze(t,n,b,r,a,null))}var wM={};function DM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,_=null,b=null,B=null,Z=null,lt=null;for(st in a){var _t=a[st];if(a.hasOwnProperty(st)&&_t!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":B=_t;default:r.hasOwnProperty(st)||ze(t,n,st,null,r,_t)}}for(var q in r){var st=r[q];if(_t=a[q],r.hasOwnProperty(q)&&(st!=null||_t!=null))switch(q){case"type":st!==_t&&(De=!0),u=st;break;case"name":st!==_t&&(De=!0),c=st;break;case"checked":st!==_t&&(De=!0),Z=st;break;case"defaultChecked":st!==_t&&(De=!0),lt=st;break;case"value":st!==_t&&(De=!0),_=st;break;case"defaultValue":st!==_t&&(De=!0),b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:st!==_t&&ze(t,n,q,st,r,_t)}}Qu(t,_,b,B,Z,lt,u,c);return;case"select":st=_=b=q=null;for(u in a)if(B=a[u],a.hasOwnProperty(u)&&B!=null)switch(u){case"value":break;case"multiple":st=B;default:r.hasOwnProperty(u)||ze(t,n,u,null,r,B)}for(c in r)if(u=r[c],B=a[c],r.hasOwnProperty(c)&&(u!=null||B!=null))switch(c){case"value":u!==B&&(De=!0),q=u;break;case"defaultValue":u!==B&&(De=!0),b=u;break;case"multiple":u!==B&&(De=!0),_=u;default:u!==B&&ze(t,n,c,u,r,B)}n=b,a=_,r=st,q!=null?nr(t,!!a,q,!1):!!r!=!!a&&(n!=null?nr(t,!!a,n,!0):nr(t,!!a,a?[]:"",!1));return;case"textarea":st=q=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ze(t,n,b,null,r,c)}for(_ in r)if(c=r[_],u=a[_],r.hasOwnProperty(_)&&(c!=null||u!=null))switch(_){case"value":c!==u&&(De=!0),q=c;break;case"defaultValue":c!==u&&(De=!0),st=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&ze(t,n,_,c,r,u)}Em(t,q,st);return;case"option":for(var Ot in a)if(q=a[Ot],a.hasOwnProperty(Ot)&&q!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:ze(t,n,Ot,null,r,q)}for(B in r)if(q=r[B],st=a[B],r.hasOwnProperty(B)&&q!==st&&(q!=null||st!=null))switch(B){case"selected":q!==st&&(De=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:ze(t,n,B,q,r,st)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)q=a[jt],a.hasOwnProperty(jt)&&q!=null&&!r.hasOwnProperty(jt)&&ze(t,n,jt,null,r,q);for(Z in r)if(q=r[Z],st=a[Z],r.hasOwnProperty(Z)&&q!==st&&(q!=null||st!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:ze(t,n,Z,q,r,st)}return;default:if($u(n)){for(var he in a)q=a[he],a.hasOwnProperty(he)&&q!==void 0&&!r.hasOwnProperty(he)&&Jh(t,n,he,void 0,r,q);for(lt in r)q=r[lt],st=a[lt],!r.hasOwnProperty(lt)||q===st||q===void 0&&st===void 0||Jh(t,n,lt,q,r,st);return}}for(var j in a)q=a[j],a.hasOwnProperty(j)&&q!=null&&!r.hasOwnProperty(j)&&ze(t,n,j,null,r,q);for(_t in r)q=r[_t],st=a[_t],!r.hasOwnProperty(_t)||q===st||q==null&&st==null||ze(t,n,_t,q,r,st)}function U0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function NM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,_=c.initiatorType,b=c.duration;if(u&&b&&U0(_)){for(_=0,b=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],Z=B.startTime;if(Z>b)break;var lt=B.transferSize,_t=B.initiatorType;lt&&U0(_t)&&(B=B.responseEnd,_+=lt*(B<b?1:(b-Z)/(B-Z)))}if(--r,n+=8*(u+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var $h=null,td=null;function sl(t){return t.nodeType===9?t:t.ownerDocument}function L0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function O0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function P0(t,n,a,r){return a=sl(a).createElement(t),a[Nt]=r,a[It]=n,Ln(a,t,n),Ze(a),a}function ed(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var nd=null;function UM(){var t=window.event;return t&&t.type==="popstate"?t===nd?!1:(nd=t,!0):(nd=null,!1)}var id=typeof setTimeout=="function"?setTimeout:void 0,LM=typeof clearTimeout=="function"?clearTimeout:void 0,I0=typeof Promise=="function"?Promise:void 0,z0=typeof requestAnimationFrame=="function"?requestAnimationFrame:id,OM=typeof queueMicrotask=="function"?queueMicrotask:typeof I0<"u"?function(t){return I0.resolve(null).then(t).catch(PM)}:id;function PM(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function B0(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Hr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")fd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,fd(a);for(var u=a.firstChild;u;){var _=u.nextSibling,b=u.nodeName;u[Ye]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=_}}else a==="body"&&fd(t.ownerDocument.body);a=c}while(a);Hr(n)}function F0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function H0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function G0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function IM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ad(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return IM(n,a,t)}function zM(t){return t.documentElement.clientHeight}function BM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function FM(t,n,a,r,c,u,_,b,B){var Z=n.nodeType===9?n:n.ownerDocument;try{var lt=Z.startViewTransition({update:function(){var q=Z.defaultView,st=q.navigation&&q.navigation.transition,Ot=Z.fonts.status;r();var jt=[];if(Ot==="loaded"&&(zM(Z),Z.fonts.status==="loading"&&jt.push(Z.fonts.ready)),Ot=jt.length,t!==null)for(var he=t.suspenseyImages,j=0,X=0;X<he.length;X++){var it=he[X];if(!it.complete){var gt=it.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<q.innerHeight&&gt.left<q.innerWidth){if(j+=lv(it),j>Wc){jt.length=Ot;break}it=new Promise(BM.bind(it)),jt.push(it)}}}if(0<jt.length)return q=Promise.race([Promise.all(jt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(c,c),(st?Promise.allSettled([st.finished,q]):q).then(u,u);if(c(),st)return st.finished.then(u,u);u()},types:a});Z.__reactViewTransition=lt;var _t=[];return lt.ready.then(function(){for(var q=Z.documentElement.getAnimations({subtree:!0}),st=0;st<q.length;st++){var Ot=q[st],jt=Ot.effect,he=jt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){_t.push(Ot),Ot=jt.getKeyframes();for(var j=he=void 0,X=!0,it=0;it<Ot.length;it++){var gt=Ot[it],Yt=gt.width;if(he===void 0)he=Yt;else if(he!==Yt){X=!1;break}if(Yt=gt.height,j===void 0)j=Yt;else if(j!==Yt){X=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}X&&he!==void 0&&j!==void 0&&(jt.setKeyframes(Ot),X=getComputedStyle(jt.target,jt.pseudoElement),X.width!==he||X.height!==j)&&(X=Ot[0],X.width=he,X.height=j,X=Ot[Ot.length-1],X.width=he,X.height=j,jt.setKeyframes(Ot))}}_()},function(q){Z.__reactViewTransition===lt&&(Z.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&B(q)}finally{r(),c(),_()}}),lt.finished.finally(function(){for(var q=0;q<_t.length;q++)_t[q].cancel();Z.__reactViewTransition===lt&&(Z.__reactViewTransition=null),b()}),lt}catch{return r(),c(),_(),null}}function Is(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Is.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Is.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},Is.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function V0(t){return{name:t,group:new Is("group",t),imagePair:new Is("image-pair",t),old:new Is("old",t),new:new Is("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(k0(u,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(B){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Or(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),m(this._fragmentFiber.child,!1,HM,t,b,r)}this._eventListeners=u}};function HM(t,n,a,r){return x(t).addEventListener(n,a,r),!1}ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=k0(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Or(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,GM,t,a,c),r.splice(n,1),u!==null&&u()}};function GM(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function Or(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function X0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function k0(t,n,a,r){if(t.length===0)return-1;r=X0(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&X0(u.optionsOrUseCapture)===r)return c}return-1}ci.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Y0,t,void 0,void 0)};function Y0(t,n){return t.tag===6?!1:(t=x(t),$M(t,n))}ci.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,sd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Y0(n[a],t);a--);};function sd(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=sl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,VM,t,void 0,void 0))};function VM(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,XM,t,void 0,void 0)};function XM(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,kM,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var r=Di[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Di[n++]=r}Di.length=n}};function kM(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Di=[],rd=!1;function YM(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),rd||(rd=!0,tE(function(){rd=!1;var r=Di;Di=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,qM,t,void 0,void 0),t};function qM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,sd,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),c=x(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),B=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||B||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||WM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function WM(t,n,a,r,c){var u=Kt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=z(a,u,V),n===null?n=!1:(m(n,!0,O,u,a),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=z(r,u,V),n===null?n=!1:(m(n,!0,w,u,r),u=y,U=y=null,n=u!==null)),n):!1}function q0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,sd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),q0(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=x(c),q0(c,a)):x(c).scrollIntoView(t),r+=a?-1:1}};function jM(t,n){return t=x(t),W0(t,n),!1}function W0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function j0(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Or(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var _=0,b=0;b<Di.length;b++){var B=Di[b];(B.fragmentInstance!==n||B.observer!==u||B.instance!==t)&&(Di[_++]=B)}Di.length=_,u.observe(t)}),W0(t,n))}function ZM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Or(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?YM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function od(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":od(a),ye(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function KM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function QM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function Z0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function ld(t){return t.data==="$?"||t.data==="$~"}function cd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function JM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ud=null;function K0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Q0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function $M(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function tE(t){z0(function(){z0(function(n){return t(n)})})}function J0(t,n,a){switch(n=sl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function $0(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ze(t,n,r,null,wM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ye(t)}function fd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ye(t)}var Mi=new Map,tv=new Set;function rl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=wt.d;wt.d={f:eE,r:nE,D:iE,C:aE,L:sE,m:rE,X:lE,S:oE,M:cE};function eE(){var t=ga.f(),n=Bc();return t||n}function nE(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?n_(n):ga.r(t)}var Pr=typeof document>"u"?null:document;function ev(t,n,a){var r=Pr;if(r&&typeof n=="string"&&n){var c=pi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),tv.has(c)||(tv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Ln(n,"link",t),Ze(n),r.head.appendChild(n)))}}function iE(t){ga.D(t),ev("dns-prefetch",t,null)}function aE(t,n){ga.C(t,n),ev("preconnect",t,n)}function sE(t,n,a){ga.L(t,n,a);var r=Pr;if(r&&t&&n){var c='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+pi(a.imageSizes)+'"]')):c+='[href="'+pi(t)+'"]';var u=c;switch(n){case"style":u=Ir(t);break;case"script":u=zr(t)}if(!(Mi.has(u)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(ol(u))||n==="script"&&r.querySelector(ll(u))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){zn(_)}),Ze(_),r.head.appendChild(_)}}}function rE(t,n){ga.m(t,n);var a=Pr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+pi(r)+'"][href="'+pi(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=zr(t)}if(!Mi.has(u)&&(t=L({rel:"modulepreload",href:t},n),Mi.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ll(u)))return}r=a.createElement("link"),Ln(r,"link",t),Ze(r),a.head.appendChild(r)}}}function oE(t,n,a){ga.S(t,n,a);var r=Pr;if(r&&t){var c=Sn(r).hoistableStyles,u=Ir(t);n=n||"default";var _=c.get(u);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(ol(u)))b.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(u))&&hd(t,a);var B=_=r.createElement("link");Ze(B),Ln(B,"link",t),B._p=new Promise(function(Z,lt){B.onload=Z,B.onerror=lt}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Yc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},c.set(u,_)}}}function lE(t,n){ga.X(t,n);var a=Pr;if(a&&t){var r=Sn(a).hoistableScripts,c=zr(t),u=r.get(c);u||(u=a.querySelector(ll(c)),u||(t=L({src:t,async:!0},n),(n=Mi.get(c))&&dd(t,n),u=a.createElement("script"),Ze(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function cE(t,n){ga.M(t,n);var a=Pr;if(a&&t){var r=Sn(a).hoistableScripts,c=zr(t),u=r.get(c);u||(u=a.querySelector(ll(c)),u||(t=L({src:t,async:!0,type:"module"},n),(n=Mi.get(c))&&dd(t,n),u=a.createElement("script"),Ze(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function nv(t,n,a,r){var c=(c=P.current)?rl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ir(a.href),n=Sn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ir(a.href);var u=Sn(c).hoistableStyles,_=u.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,_),(u=c.querySelector(ol(t)))?u._p||(_.instance=u,_.state.loading=5):(u=Mi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,u)),uE(c,t,u,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=Sn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ir(t){return'href="'+pi(t)+'"'}function ol(t){return'link[rel="stylesheet"]['+t+"]"}function iv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function uE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=zn.bind(null,n),Ln(n,"link",a),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function zr(t){return'[src="'+pi(t)+'"]'}function ll(t){return"script[async]"+t}function av(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(r)return n.instance=r,Ze(r),r;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),Ln(r,"style",c),Yc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Ir(a.href);var u=t.querySelector(ol(c));if(u)return n.state.loading|=4,n.instance=u,Ze(u),u;r=iv(a),(c=Mi.get(c))&&hd(r,c),u=(t.ownerDocument||t).createElement("link"),Ze(u);var _=u;return _._p=new Promise(function(b,B){_.onload=b,_.onerror=B}),Ln(u,"link",r),n.state.loading|=4,Yc(u,a.precedence,t),n.instance=u;case"script":return u=zr(a.src),(c=t.querySelector(ll(u)))?(n.instance=c,Ze(c),c):(r=a,(c=Mi.get(u))&&(r=L({},a),dd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ze(c),Ln(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yc(r,a.precedence,t));return n.instance}function Yc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)u=b;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function hd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function dd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qc=null;function sv(t,n,a){if(qc===null){var r=new Map,c=qc=new Map;c.set(a,r)}else c=qc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[Ye]||u[Nt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var _=u.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(u):r.set(_,[u])}}return r}function pd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function fE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function rv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function ov(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function lv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function cv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=lv(n),t.suspenseyImages.push(n)),t=pE.bind(t),n.decode().then(t,t))}function hE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Ir(r.href),u=n.querySelector(ol(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=cl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ze(u);return}u=n.ownerDocument||n,r=iv(r),(c=Mi.get(c))&&hd(r,c),u=u.createElement("link"),Ze(u);var _=u;_._p=new Promise(function(b,B){_.onload=b,_.onerror=B}),Ln(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=cl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wc=0;function dE(t,n){return t.stylesheets&&t.count===0&&Zc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Zc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Wc===0&&(Wc=62500*NM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Wc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function uv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Zc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function cl(){this.count--,uv(this)}function pE(){this.imgCount--,uv(this)}var jc=null;function Zc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,jc=new Map,n.forEach(mE,t),jc=null,cl.call(t))}function mE(t,n){if(!(n.state.loading&4)){var a=jc.get(t);if(a)var r=a.get(null);else{a=new Map,jc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var _=c[u];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),u=a.get(_)||r,u===r&&a.set(null,c),a.set(_,c),this.count++,r=cl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Br={$$typeof:dt,Provider:null,Consumer:null,_currentValue:Jt,_currentValue2:Jt,_threadCount:0};function gE(t,n,a,r,c,u,_,b,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=To(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=To(0),this.hiddenUpdates=To(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function fv(t,n,a,r,c,u,_,b,B,Z,lt,_t){return t=new gE(t,n,a,_,B,Z,lt,_t,b),n=1,u===!0&&(n|=24),u=Zn(3,null,null,n),t.current=u,u.stateNode=t,n=wf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Lf(u),t}function hv(t){return t?(t=ur,t):ur}function dv(t,n,a,r,c,u){c=hv(c),r.context===null?r.context=c:r.pendingContext=c,r=za(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=Ba(t,r,n),a!==null&&($n(a,t,n),Ho(a,t,n))}function pv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function md(t,n){pv(t,n),(t=t.alternate)&&pv(t,n)}function mv(t){if(t.tag===13||t.tag===31){var n=ys(t,67108864);n!==null&&$n(n,t,67108864),md(t,67108864)}}function gv(t){if(t.tag===13||t.tag===31){var n=li();n=ut(n);var a=ys(t,n);a!==null&&$n(a,t,n),md(t,n)}}var Fr=!0;function _E(t,n,a,r){var c=bt.T;bt.T=null;var u=wt.p;try{wt.p=2,gd(t,n,a,r)}finally{wt.p=u,bt.T=c}}function vE(t,n,a,r){var c=bt.T;bt.T=null;var u=wt.p;try{wt.p=8,gd(t,n,a,r)}finally{wt.p=u,bt.T=c}}function gd(t,n,a,r){if(Fr){var c=_d(r);if(c===null)Qh(t,n,r,Kc,a),vv(t,r);else if(SE(c,t,n,a,r))r.stopPropagation();else if(vv(t,r),n&4&&-1<yE.indexOf(t)){for(;c!==null;){var u=Je(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var _=Bi(u.pendingLanes);if(_!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var B=1<<31-In(_);b.entanglements[1]|=B,_&=~B}Zi(u),(Ue&6)===0&&(Pc=Y()+500,nl(0))}}break;case 31:case 13:b=ys(u,2),b!==null&&$n(b,u,2),Bc(),md(u,2)}if(u=_d(r),u===null&&Qh(t,n,r,Kc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else Qh(t,n,r,null,a)}}function _d(t){return t=ef(t),vd(t)}var Kc=null;function vd(t){if(Kc=null,t=Kt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Kc=t,null}function _v(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ht()){case pt:return 2;case Mt:return 8;case Gt:case Xt:return 32;case ce:return 268435456;default:return 32}default:return 32}}var yd=!1,Ka=null,Qa=null,Ja=null,ul=new Map,fl=new Map,$a=[],yE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function vv(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":fl.delete(n.pointerId)}}function hl(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Je(n),n!==null&&mv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function SE(t,n,a,r,c){switch(n){case"focusin":return Ka=hl(Ka,t,n,a,r,c),!0;case"dragenter":return Qa=hl(Qa,t,n,a,r,c),!0;case"mouseover":return Ja=hl(Ja,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return ul.set(u,hl(ul.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,fl.set(u,hl(fl.get(u)||null,t,n,a,r,c)),!0}return!1}function yv(t){var n=Kt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){gv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){gv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=_d(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);tf=r,a.target.dispatchEvent(r),tf=null}else return n=Je(a),n!==null&&mv(n),t.blockedOn=a,!1;n.shift()}return!0}function Sv(t,n,a){Qc(t)&&a.delete(n)}function xE(){yd=!1,Ka!==null&&Qc(Ka)&&(Ka=null),Qa!==null&&Qc(Qa)&&(Qa=null),Ja!==null&&Qc(Ja)&&(Ja=null),ul.forEach(Sv),fl.forEach(Sv)}function Jc(t,n){t.blockedOn===n&&(t.blockedOn=null,yd||(yd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,xE)))}var $c=null;function xv(t){$c!==t&&($c=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$c===t&&($c=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(vd(r||a)===null)continue;break}var u=Je(a);u!==null&&(t.splice(n,3),n-=3,th(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Hr(t){function n(B){return Jc(B,t)}Ka!==null&&Jc(Ka,t),Qa!==null&&Jc(Qa,t),Ja!==null&&Jc(Ja,t),ul.forEach(n),fl.forEach(n);for(var a=0;a<$a.length;a++){var r=$a[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)yv(a),a.blockedOn===null&&$a.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],_=c[It]||null;if(typeof u=="function")_||xv(a);else if(_){var b=null;if(u&&u.hasAttribute("formAction")){if(c=u,_=u[It]||null)b=_.formAction;else if(vd(c)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),xv(a)}}}function Mv(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Sd(t){this._internalRoot=t}tu.prototype.render=Sd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();dv(a,r,t,n,null,null)},tu.prototype.unmount=Sd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;dv(t.current,2,null,t,null,null),Bc(),n[te]=null}};function tu(t){this._internalRoot=t}tu.prototype.unstable_scheduleHydration=function(t){if(t){var n=$();t={blockedOn:null,target:t,priority:n};for(var a=0;a<$a.length&&n!==0&&n<$a[a].priority;a++);$a.splice(a,0,t),a===0&&yv(t)}};var Ev=e.version;if(Ev!=="19.3.1")throw Error(s(527,Ev,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var ME={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!eu.isDisabled&&eu.supportsFiber)try{be=eu.inject(ME),je=eu}catch{}}return pl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=h_,u=d_,_=p_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=fv(t,1,!1,null,null,a,r,null,c,u,_,Mv),t[te]=n.current,Kh(t),new Sd(n)},pl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=h_,_=d_,b=p_,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=fv(t,1,!0,n,a??null,r,c,B,u,_,b,Mv),n.context=hv(null),a=n.current,r=li(),r=ut(r),c=za(r),c.callback=null,Ba(a,c,r),a=r,n.current.lanes=a,gs(n,a),Zi(n),t[te]=n.current,Kh(t),new tu(n)},pl.version="19.3.1",pl}var Lv;function UE(){if(Lv)return Ed.exports;Lv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ed.exports=NE(),Ed.exports}var LE=UE();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jp="174",oo={ROTATE:0,DOLLY:1,PAN:2},no={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},OE=0,Ov=1,PE=2,nS=1,IE=2,Ma=3,fs=0,ei=1,Oi=2,cs=0,lo=1,Pv=2,Iv=3,zv=4,zE=5,Ys=100,BE=101,FE=102,HE=103,GE=104,VE=200,XE=201,kE=202,YE=203,sp=204,rp=205,qE=206,WE=207,jE=208,ZE=209,KE=210,QE=211,JE=212,$E=213,tT=214,op=0,lp=1,cp=2,ho=3,up=4,fp=5,hp=6,dp=7,iS=0,eT=1,nT=2,us=0,iT=1,aT=2,sT=3,aS=4,rT=5,oT=6,lT=7,sS=300,po=301,mo=302,pp=303,mp=304,Xu=306,gp=1e3,Ws=1001,_p=1002,zi=1003,cT=1004,nu=1005,Qi=1006,Rd=1007,js=1008,Aa=1009,rS=1010,oS=1011,El=1012,$p=1013,Ks=1014,Ea=1015,Cl=1016,tm=1017,em=1018,go=1020,lS=35902,cS=1021,uS=1022,Ii=1023,fS=1024,hS=1025,co=1026,_o=1027,dS=1028,nm=1029,pS=1030,im=1031,am=1033,wu=33776,Du=33777,Nu=33778,Uu=33779,vp=35840,yp=35841,Sp=35842,xp=35843,Mp=36196,Ep=37492,Tp=37496,bp=37808,Ap=37809,Rp=37810,Cp=37811,wp=37812,Dp=37813,Np=37814,Up=37815,Lp=37816,Op=37817,Pp=37818,Ip=37819,zp=37820,Bp=37821,Lu=36492,Fp=36494,Hp=36495,mS=36283,Gp=36284,Vp=36285,Xp=36286,uT=3200,fT=3201,gS=0,hT=1,ls="",hi="srgb",vo="srgb-linear",Pu="linear",He="srgb",Gr=7680,Bv=519,dT=512,pT=513,mT=514,_S=515,gT=516,_T=517,vT=518,yT=519,Fv=35044,Hv="300 es",Ta=2e3,Iu=2001;class $s{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gv=1234567;const xl=Math.PI/180,Tl=180/Math.PI;function So(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function _e(o,e,i){return Math.max(e,Math.min(i,o))}function sm(o,e){return(o%e+e)%e}function ST(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function xT(o,e,i){return o!==e?(i-o)/(e-o):0}function Ml(o,e,i){return(1-i)*o+i*e}function MT(o,e,i,s){return Ml(o,e,1-Math.exp(-i*s))}function ET(o,e=1){return e-Math.abs(sm(o,e*2)-e)}function TT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function bT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function AT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function RT(o,e){return o+Math.random()*(e-o)}function CT(o){return o*(.5-Math.random())}function wT(o){o!==void 0&&(Gv=o);let e=Gv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function DT(o){return o*xl}function NT(o){return o*Tl}function UT(o){return(o&o-1)===0&&o!==0}function LT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function OT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function PT(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),g=f((e+s)/2),v=h((e+s)/2),m=f((e-s)/2),S=h((e-s)/2),M=f((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*S,d*g);break;case"YZY":o.set(p*S,d*v,p*m,d*g);break;case"ZXZ":o.set(p*m,p*S,d*v,d*g);break;case"XZX":o.set(d*v,p*E,p*M,d*g);break;case"YXY":o.set(p*M,d*v,p*E,d*g);break;case"ZYZ":o.set(p*E,p*M,d*v,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function eo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const zu={DEG2RAD:xl,RAD2DEG:Tl,generateUUID:So,clamp:_e,euclideanModulo:sm,mapLinear:ST,inverseLerp:xT,lerp:Ml,damp:MT,pingpong:ET,smoothstep:TT,smootherstep:bT,randInt:AT,randFloat:RT,randFloatSpread:CT,seededRandom:wT,degToRad:DT,radToDeg:NT,isPowerOfTwo:UT,ceilPowerOfTwo:LT,floorPowerOfTwo:OT,setQuaternionFromProperEuler:PT,normalize:Yn,denormalize:eo};class le{constructor(e=0,i=0){le.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,s,l,f,h,d,p,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g)}set(e,i,s,l,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],g=s[1],v=s[4],m=s[7],S=s[2],M=s[5],E=s[8],A=l[0],x=l[3],y=l[6],U=l[1],O=l[4],w=l[7],V=l[2],z=l[5],L=l[8];return f[0]=h*A+d*U+p*V,f[3]=h*x+d*O+p*z,f[6]=h*y+d*w+p*L,f[1]=g*A+v*U+m*V,f[4]=g*x+v*O+m*z,f[7]=g*y+v*w+m*L,f[2]=S*A+M*U+E*V,f[5]=S*x+M*O+E*z,f[8]=S*y+M*w+E*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-s*f*v+s*d*p+l*f*g-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=v*h-d*g,S=d*p-v*f,M=g*f-h*p,E=i*m+s*S+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=m*A,e[1]=(l*g-v*s)*A,e[2]=(d*s-l*h)*A,e[3]=S*A,e[4]=(v*i-l*p)*A,e[5]=(l*f-d*i)*A,e[6]=M*A,e[7]=(s*p-g*i)*A,e[8]=(h*i-s*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(s*p,s*g,-s*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Cd.makeScale(e,i)),this}rotate(e){return this.premultiply(Cd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Cd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cd=new de;function vS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function IT(){const o=Bu("canvas");return o.style.display="block",o}const Vv={};function Xs(o){o in Vv||(Vv[o]=!0,console.warn(o))}function zT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function BT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function FT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Xv=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function HT(){const o={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(l.r=ba(l.r),l.g=ba(l.g),l.b=ba(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=uo(l.r),l.g=uo(l.g),l.b=uo(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ls?Pu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[vo]:{primaries:e,whitePoint:s,transfer:Pu,toXYZ:Xv,fromXYZ:kv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:s,transfer:He,toXYZ:Xv,fromXYZ:kv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),o}const Ne=HT();function ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Vr;class GT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=Bu("canvas")),Vr.width=e.width,Vr.height=e.height;const s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=ba(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ba(i[s]/255)*255):i[s]=ba(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let VT=0;class rm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:VT++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(wd(l[h].image)):f.push(wd(l[h]))}else f=wd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function wd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?GT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let XT=0;class Wn extends $s{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Ws,l=Ws,f=Qi,h=js,d=Ii,p=Aa,g=Wn.DEFAULT_ANISOTROPY,v=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:XT++}),this.uuid=So(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gp:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case _p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gp:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case _p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=sS;Wn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,s=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,g=p[0],v=p[4],m=p[8],S=p[1],M=p[5],E=p[9],A=p[2],x=p[6],y=p[10];if(Math.abs(v-S)<.01&&Math.abs(m-A)<.01&&Math.abs(E-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+A)<.1&&Math.abs(E+x)<.1&&Math.abs(g+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(g+1)/2,w=(M+1)/2,V=(y+1)/2,z=(v+S)/4,L=(m+A)/4,I=(E+x)/4;return O>w&&O>V?O<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(O),l=z/s,f=L/s):w>V?w<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(w),s=z/l,f=I/l):V<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(V),s=L/f,l=I/f),this.set(s,l,f,i),this}let U=Math.sqrt((x-E)*(x-E)+(m-A)*(m-A)+(S-v)*(S-v));return Math.abs(U)<.001&&(U=1),this.x=(x-E)/U,this.y=(m-A)/U,this.z=(S-v)/U,this.w=Math.acos((g+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this.w=_e(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this.w=_e(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kT extends $s{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new rm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends kT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class yS extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class YT extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],g=s[l+1],v=s[l+2],m=s[l+3];const S=f[h+0],M=f[h+1],E=f[h+2],A=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=E,e[i+3]=A;return}if(m!==A||p!==S||g!==M||v!==E){let x=1-d;const y=p*S+g*M+v*E+m*A,U=y>=0?1:-1,O=1-y*y;if(O>Number.EPSILON){const V=Math.sqrt(O),z=Math.atan2(V,y*U);x=Math.sin(x*z)/V,d=Math.sin(d*z)/V}const w=d*U;if(p=p*x+S*w,g=g*x+M*w,v=v*x+E*w,m=m*x+A*w,x===1-d){const V=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=V,g*=V,v*=V,m*=V}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],g=s[l+2],v=s[l+3],m=f[h],S=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+v*m+p*M-g*S,e[i+1]=p*E+v*S+g*m-d*M,e[i+2]=g*E+v*M+d*S-p*m,e[i+3]=v*E-d*m-p*S-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(s/2),v=d(l/2),m=d(f/2),S=p(s/2),M=p(l/2),E=p(f/2);switch(h){case"XYZ":this._x=S*v*m+g*M*E,this._y=g*M*m-S*v*E,this._z=g*v*E+S*M*m,this._w=g*v*m-S*M*E;break;case"YXZ":this._x=S*v*m+g*M*E,this._y=g*M*m-S*v*E,this._z=g*v*E-S*M*m,this._w=g*v*m+S*M*E;break;case"ZXY":this._x=S*v*m-g*M*E,this._y=g*M*m+S*v*E,this._z=g*v*E+S*M*m,this._w=g*v*m-S*M*E;break;case"ZYX":this._x=S*v*m-g*M*E,this._y=g*M*m+S*v*E,this._z=g*v*E-S*M*m,this._w=g*v*m+S*M*E;break;case"YZX":this._x=S*v*m+g*M*E,this._y=g*M*m+S*v*E,this._z=g*v*E-S*M*m,this._w=g*v*m-S*M*E;break;case"XZY":this._x=S*v*m-g*M*E,this._y=g*M*m-S*v*E,this._z=g*v*E+S*M*m,this._w=g*v*m+S*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],m=i[10],S=s+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_e(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+h*d+l*g-f*p,this._y=l*v+h*p+f*d-s*g,this._z=f*v+h*g+s*p-l*d,this._w=h*v-s*d-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),m=Math.sin((1-i)*v)/g,S=Math.sin(i*v)/g;return this._w=h*m+this._w*S,this._x=s*m+this._x*S,this._y=l*m+this._y*S,this._z=f*m+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,i=0,s=0){nt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Yv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Yv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*s),v=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*g+h*m-d*v,this.y=s+p*v+d*g-f*m,this.z=l+p*m+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Dd.copy(this).projectOnVector(e),this.sub(Dd)}reflect(e){return this.sub(Dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dd=new nt,Yv=new Js;class wl{constructor(e=new nt(1/0,1/0,1/0),i=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ni.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ni.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ni.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ni):Ni.fromBufferAttribute(f,h),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),iu.copy(s.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),au.subVectors(this.max,ml),Xr.subVectors(e.a,ml),kr.subVectors(e.b,ml),Yr.subVectors(e.c,ml),es.subVectors(kr,Xr),ns.subVectors(Yr,kr),zs.subVectors(Xr,Yr);let i=[0,-es.z,es.y,0,-ns.z,ns.y,0,-zs.z,zs.y,es.z,0,-es.x,ns.z,0,-ns.x,zs.z,0,-zs.x,-es.y,es.x,0,-ns.y,ns.x,0,-zs.y,zs.x,0];return!Nd(i,Xr,kr,Yr,au)||(i=[1,0,0,0,1,0,0,0,1],!Nd(i,Xr,kr,Yr,au))?!1:(su.crossVectors(es,ns),i=[su.x,su.y,su.z],Nd(i,Xr,kr,Yr,au))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _a=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ni=new nt,iu=new wl,Xr=new nt,kr=new nt,Yr=new nt,es=new nt,ns=new nt,zs=new nt,ml=new nt,au=new nt,su=new nt,Bs=new nt;function Nd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Bs.fromArray(o,f);const d=l.x*Math.abs(Bs.x)+l.y*Math.abs(Bs.y)+l.z*Math.abs(Bs.z),p=e.dot(Bs),g=i.dot(Bs),v=s.dot(Bs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const qT=new wl,gl=new nt,Ud=new nt;class Dl{constructor(e=new nt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):qT.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);const i=gl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(gl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Ud)),this.expandByPoint(gl.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new nt,Ld=new nt,ru=new nt,is=new nt,Od=new nt,ou=new nt,Pd=new nt;class Nl{constructor(e=new nt,i=new nt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Ld.copy(e).add(i).multiplyScalar(.5),ru.copy(i).sub(e).normalize(),is.copy(this.origin).sub(Ld);const f=e.distanceTo(i)*.5,h=-this.direction.dot(ru),d=is.dot(this.direction),p=-is.dot(ru),g=is.lengthSq(),v=Math.abs(1-h*h);let m,S,M,E;if(v>0)if(m=h*p-d,S=h*d-p,E=f*v,m>=0)if(S>=-E)if(S<=E){const A=1/v;m*=A,S*=A,M=m*(m+h*S+2*d)+S*(h*m+S+2*p)+g}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S<=-E?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+g):S<=E?(m=0,S=Math.min(Math.max(-f,-p),f),M=S*(S+2*p)+g):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+g);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Ld).addScaledVector(ru,S),M}intersectSphere(e,i){va.subVectors(e.center,this.origin);const s=va.dot(this.direction),l=va.dot(va)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return g>=0?(s=(e.min.x-S.x)*g,l=(e.max.x-S.x)*g):(s=(e.max.x-S.x)*g,l=(e.min.x-S.x)*g),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,p=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,p=(e.min.z-S.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,s,l,f){Od.subVectors(i,e),ou.subVectors(s,e),Pd.crossVectors(Od,ou);let h=this.direction.dot(Pd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;is.subVectors(this.origin,e);const p=d*this.direction.dot(ou.crossVectors(is,ou));if(p<0)return null;const g=d*this.direction.dot(Od.cross(is));if(g<0||p+g>h)return null;const v=-d*is.dot(Pd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,i,s,l,f,h,d,p,g,v,m,S,M,E,A,x){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g,v,m,S,M,E,A,x)}set(e,i,s,l,f,h,d,p,g,v,m,S,M,E,A,x){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=v,y[10]=m,y[14]=S,y[3]=M,y[7]=E,y[11]=A,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/qr.setFromMatrixColumn(e,0).length(),f=1/qr.setFromMatrixColumn(e,1).length(),h=1/qr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=M+E*g,i[5]=S-A*g,i[9]=-d*p,i[2]=A-S*g,i[6]=E+M*g,i[10]=h*p}else if(e.order==="YXZ"){const S=p*v,M=p*m,E=g*v,A=g*m;i[0]=S+A*d,i[4]=E*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=A+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*v,M=p*m,E=g*v,A=g*m;i[0]=S-A*d,i[4]=-h*m,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=A-S*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*v,M=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=E*g-M,i[8]=S*g+A,i[1]=p*m,i[5]=A*g+S,i[9]=M*g-E,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*g,E=d*p,A=d*g;i[0]=p*v,i[4]=A-S*m,i[8]=E*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*m+E,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*p,M=h*g,E=d*p,A=d*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=S*m+A,i[5]=h*v,i[9]=M*m-E,i[2]=E*m-M,i[6]=d*v,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WT,e,jT)}lookAt(e,i,s){const l=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),as.crossVectors(s,ui),as.lengthSq()===0&&(Math.abs(s.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),as.crossVectors(s,ui)),as.normalize(),lu.crossVectors(ui,as),l[0]=as.x,l[4]=lu.x,l[8]=ui.x,l[1]=as.y,l[5]=lu.y,l[9]=ui.y,l[2]=as.z,l[6]=lu.z,l[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],g=s[12],v=s[1],m=s[5],S=s[9],M=s[13],E=s[2],A=s[6],x=s[10],y=s[14],U=s[3],O=s[7],w=s[11],V=s[15],z=l[0],L=l[4],I=l[8],N=l[12],R=l[1],F=l[5],W=l[9],tt=l[13],mt=l[2],dt=l[6],k=l[10],at=l[14],K=l[3],et=l[7],J=l[11],ct=l[15];return f[0]=h*z+d*R+p*mt+g*K,f[4]=h*L+d*F+p*dt+g*et,f[8]=h*I+d*W+p*k+g*J,f[12]=h*N+d*tt+p*at+g*ct,f[1]=v*z+m*R+S*mt+M*K,f[5]=v*L+m*F+S*dt+M*et,f[9]=v*I+m*W+S*k+M*J,f[13]=v*N+m*tt+S*at+M*ct,f[2]=E*z+A*R+x*mt+y*K,f[6]=E*L+A*F+x*dt+y*et,f[10]=E*I+A*W+x*k+y*J,f[14]=E*N+A*tt+x*at+y*ct,f[3]=U*z+O*R+w*mt+V*K,f[7]=U*L+O*F+w*dt+V*et,f[11]=U*I+O*W+w*k+V*J,f[15]=U*N+O*tt+w*at+V*ct,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],m=e[6],S=e[10],M=e[14],E=e[3],A=e[7],x=e[11],y=e[15];return E*(+f*p*m-l*g*m-f*d*S+s*g*S+l*d*M-s*p*M)+A*(+i*p*M-i*g*S+f*h*S-l*h*M+l*g*v-f*p*v)+x*(+i*g*m-i*d*M-f*h*m+s*h*M+f*d*v-s*g*v)+y*(-l*d*v-i*p*m+i*d*S+l*h*m-s*h*S+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=e[9],S=e[10],M=e[11],E=e[12],A=e[13],x=e[14],y=e[15],U=m*x*g-A*S*g+A*p*M-d*x*M-m*p*y+d*S*y,O=E*S*g-v*x*g-E*p*M+h*x*M+v*p*y-h*S*y,w=v*A*g-E*m*g+E*d*M-h*A*M-v*d*y+h*m*y,V=E*m*p-v*A*p-E*d*S+h*A*S+v*d*x-h*m*x,z=i*U+s*O+l*w+f*V;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/z;return e[0]=U*L,e[1]=(A*S*f-m*x*f-A*l*M+s*x*M+m*l*y-s*S*y)*L,e[2]=(d*x*f-A*p*f+A*l*g-s*x*g-d*l*y+s*p*y)*L,e[3]=(m*p*f-d*S*f-m*l*g+s*S*g+d*l*M-s*p*M)*L,e[4]=O*L,e[5]=(v*x*f-E*S*f+E*l*M-i*x*M-v*l*y+i*S*y)*L,e[6]=(E*p*f-h*x*f-E*l*g+i*x*g+h*l*y-i*p*y)*L,e[7]=(h*S*f-v*p*f+v*l*g-i*S*g-h*l*M+i*p*M)*L,e[8]=w*L,e[9]=(E*m*f-v*A*f-E*s*M+i*A*M+v*s*y-i*m*y)*L,e[10]=(h*A*f-E*d*f+E*s*g-i*A*g-h*s*y+i*d*y)*L,e[11]=(v*d*f-h*m*f-v*s*g+i*m*g+h*s*M-i*d*M)*L,e[12]=V*L,e[13]=(v*A*l-E*m*l+E*s*S-i*A*S-v*s*x+i*m*x)*L,e[14]=(E*d*l-h*A*l-E*s*p+i*A*p+h*s*x-i*d*x)*L,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*S+i*d*S)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+s,g*d-l*p,g*p+l*d,0,g*d+l*p,v*d+s,v*p-l*h,0,g*p-l*d,v*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,m=d+d,S=f*g,M=f*v,E=f*m,A=h*v,x=h*m,y=d*m,U=p*g,O=p*v,w=p*m,V=s.x,z=s.y,L=s.z;return l[0]=(1-(A+y))*V,l[1]=(M+w)*V,l[2]=(E-O)*V,l[3]=0,l[4]=(M-w)*z,l[5]=(1-(S+y))*z,l[6]=(x+U)*z,l[7]=0,l[8]=(E+O)*L,l[9]=(x-U)*L,l[10]=(1-(S+A))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=qr.set(l[0],l[1],l[2]).length();const h=qr.set(l[4],l[5],l[6]).length(),d=qr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const g=1/f,v=1/h,m=1/d;return Ui.elements[0]*=g,Ui.elements[1]*=g,Ui.elements[2]*=g,Ui.elements[4]*=v,Ui.elements[5]*=v,Ui.elements[6]*=v,Ui.elements[8]*=m,Ui.elements[9]*=m,Ui.elements[10]*=m,i.setFromRotationMatrix(Ui),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Ta){const p=this.elements,g=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),S=(s+l)/(s-l);let M,E;if(d===Ta)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Iu)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Ta){const p=this.elements,g=1/(i-e),v=1/(s-l),m=1/(h-f),S=(i+e)*g,M=(s+l)*v;let E,A;if(d===Ta)E=(h+f)*m,A=-2*m;else if(d===Iu)E=f*m,A=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const qr=new nt,Ui=new Ke,WT=new nt(0,0,0),jT=new nt(1,1,1),as=new nt,lu=new nt,ui=new nt,qv=new Ke,Wv=new Js;class Ji{constructor(e=0,i=0,s=0,l=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],g=l[5],v=l[9],m=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(_e(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return qv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Wv.setFromEuler(this),this.setFromQuaternion(Wv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class om{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ZT=0;const jv=new nt,Wr=new Js,ya=new Ke,cu=new nt,_l=new nt,KT=new nt,QT=new Js,Zv=new nt(1,0,0),Kv=new nt(0,1,0),Qv=new nt(0,0,1),Jv={type:"added"},JT={type:"removed"},jr={type:"childadded",child:null},Id={type:"childremoved",child:null};class bn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new nt,i=new Ji,s=new Js,l=new nt(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ke},normalMatrix:{value:new de}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new om,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Zv,e)}rotateY(e){return this.rotateOnAxis(Kv,e)}rotateZ(e){return this.rotateOnAxis(Qv,e)}translateOnAxis(e,i){return jv.copy(e).applyQuaternion(this.quaternion),this.position.add(jv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Zv,e)}translateY(e){return this.translateOnAxis(Kv,e)}translateZ(e){return this.translateOnAxis(Qv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?cu.copy(e):cu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(_l,cu,this.up):ya.lookAt(cu,_l,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),Wr.setFromRotationMatrix(ya),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jv),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(JT),Id.child=e,this.dispatchEvent(Id),Id.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jv),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,KT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,QT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}bn.DEFAULT_UP=new nt(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new nt,Sa=new nt,zd=new nt,xa=new nt,Zr=new nt,Kr=new nt,$v=new nt,Bd=new nt,Fd=new nt,Hd=new nt,Gd=new sn,Vd=new sn,Xd=new sn;class Pi{constructor(e=new nt,i=new nt,s=new nt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Li.subVectors(e,i),l.cross(Li);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Li.subVectors(l,i),Sa.subVectors(s,i),zd.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(Sa),p=Li.dot(zd),g=Sa.dot(Sa),v=Sa.dot(zd),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(g*p-d*v)*S,E=(h*v-d*p)*S;return f.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,xa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,xa.x),p.addScaledVector(h,xa.y),p.addScaledVector(d,xa.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return Gd.setScalar(0),Vd.setScalar(0),Xd.setScalar(0),Gd.fromBufferAttribute(e,i),Vd.fromBufferAttribute(e,s),Xd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Gd,f.x),h.addScaledVector(Vd,f.y),h.addScaledVector(Xd,f.z),h}static isFrontFacing(e,i,s,l){return Li.subVectors(s,i),Sa.subVectors(e,i),Li.cross(Sa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Pi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;Zr.subVectors(l,s),Kr.subVectors(f,s),Bd.subVectors(e,s);const p=Zr.dot(Bd),g=Kr.dot(Bd);if(p<=0&&g<=0)return i.copy(s);Fd.subVectors(e,l);const v=Zr.dot(Fd),m=Kr.dot(Fd);if(v>=0&&m<=v)return i.copy(l);const S=p*m-v*g;if(S<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Zr,h);Hd.subVectors(e,f);const M=Zr.dot(Hd),E=Kr.dot(Hd);if(E>=0&&M<=E)return i.copy(f);const A=M*g-p*E;if(A<=0&&g>=0&&E<=0)return d=g/(g-E),i.copy(s).addScaledVector(Kr,d);const x=v*E-M*m;if(x<=0&&m-v>=0&&M-E>=0)return $v.subVectors(f,l),d=(m-v)/(m-v+(M-E)),i.copy(l).addScaledVector($v,d);const y=1/(x+A+S);return h=A*y,d=S*y,i.copy(s).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const SS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},uu={h:0,s:0,l:0};function kd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ne.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ne.workingColorSpace){if(e=sm(e,1),i=_e(i,0,1),s=_e(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=kd(h,f,e+1/3),this.g=kd(h,f,e),this.b=kd(h,f,e-1/3)}return Ne.toWorkingColorSpace(this,l),this}setStyle(e,i=hi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=hi){const s=SS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Ne.fromWorkingColorSpace(Hn.copy(this),e),Math.round(_e(Hn.r*255,0,255))*65536+Math.round(_e(Hn.g*255,0,255))*256+Math.round(_e(Hn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=hi){Ne.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,s=Hn.g,l=Hn.b;return e!==hi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+i,ss.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ss),e.getHSL(uu);const s=Ml(ss.h,uu.h,i),l=Ml(ss.s,uu.s,i),f=Ml(ss.l,uu.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Re;Re.NAMES=SS;let $T=0;class tr extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=So(),this.name="",this.type="Material",this.blending=lo,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=rp,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(s.blending=this.blending),this.side!==fs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==sp&&(s.blendSrc=this.blendSrc),this.blendDst!==rp&&(s.blendDst=this.blendDst),this.blendEquation!==Ys&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fo extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=iS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new nt,fu=new le;let tb=0;class di{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Fv,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fu.fromBufferAttribute(this,i),fu.applyMatrix3(e),this.setXY(i,fu.x,fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=eo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=eo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=eo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=eo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=eo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fv&&(e.usage=this.usage),e}}class xS extends di{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class MS extends di{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class An extends di{constructor(e,i,s){super(new Float32Array(e),i,s)}}let eb=0;const Ei=new Ke,Yd=new bn,Qr=new nt,fi=new wl,vl=new wl,Tn=new nt;class jn extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vS(e)?MS:xS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,s){return Ei.makeTranslation(e,i,s),this.applyMatrix4(Ei),this}scale(e,i,s){return Ei.makeScale(e,i,s),this.applyMatrix4(Ei),this}lookAt(e){return Yd.lookAt(e),Yd.updateMatrix(),this.applyMatrix4(Yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new An(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];vl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(fi.min,vl.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,vl.max),fi.expandByPoint(Tn)):(fi.expandByPoint(vl.min),fi.expandByPoint(vl.max))}fi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)Tn.fromBufferAttribute(d,g),p&&(Qr.fromBufferAttribute(e,g),Tn.add(Qr)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let I=0;I<s.count;I++)d[I]=new nt,p[I]=new nt;const g=new nt,v=new nt,m=new nt,S=new le,M=new le,E=new le,A=new nt,x=new nt;function y(I,N,R){g.fromBufferAttribute(s,I),v.fromBufferAttribute(s,N),m.fromBufferAttribute(s,R),S.fromBufferAttribute(f,I),M.fromBufferAttribute(f,N),E.fromBufferAttribute(f,R),v.sub(g),m.sub(g),M.sub(S),E.sub(S);const F=1/(M.x*E.y-E.x*M.y);isFinite(F)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(m,-M.y).multiplyScalar(F),x.copy(m).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(F),d[I].add(A),d[N].add(A),d[R].add(A),p[I].add(x),p[N].add(x),p[R].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let I=0,N=U.length;I<N;++I){const R=U[I],F=R.start,W=R.count;for(let tt=F,mt=F+W;tt<mt;tt+=3)y(e.getX(tt+0),e.getX(tt+1),e.getX(tt+2))}const O=new nt,w=new nt,V=new nt,z=new nt;function L(I){V.fromBufferAttribute(l,I),z.copy(V);const N=d[I];O.copy(N),O.sub(V.multiplyScalar(V.dot(N))).normalize(),w.crossVectors(z,N);const F=w.dot(p[I])<0?-1:1;h.setXYZW(I,O.x,O.y,O.z,F)}for(let I=0,N=U.length;I<N;++I){const R=U[I],F=R.start,W=R.count;for(let tt=F,mt=F+W;tt<mt;tt+=3)L(e.getX(tt+0)),L(e.getX(tt+1)),L(e.getX(tt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new di(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const l=new nt,f=new nt,h=new nt,d=new nt,p=new nt,g=new nt,v=new nt,m=new nt;if(e)for(let S=0,M=e.count;S<M;S+=3){const E=e.getX(S+0),A=e.getX(S+1),x=e.getX(S+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,x),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,x),d.add(v),p.add(v),g.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(x,g.x,g.y,g.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,m=d.normalized,S=new g.constructor(p.length*v);let M=0,E=0;for(let A=0,x=p.length;A<x;A++){d.isInterleavedBufferAttribute?M=p[A]*d.data.stride+d.offset:M=p[A]*v;for(let y=0;y<v;y++)S[E++]=g[M++]}return new di(S,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new jn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,s);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,m=g.length;v<m;v++){const S=g[v],M=e(S,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,S=g.length;m<S;m++){const M=g[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],m=f[g];for(let S=0,M=m.length;S<M;S++)v.push(m[S].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ty=new Ke,Fs=new Nl,hu=new Dl,ey=new nt,du=new nt,pu=new nt,mu=new nt,qd=new nt,gu=new nt,ny=new nt,_u=new nt;class Pn extends bn{constructor(e=new jn,i=new fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){gu.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],m=f[p];v!==0&&(qd.fromBufferAttribute(m,e),h?gu.addScaledVector(qd,v):gu.addScaledVector(qd.sub(i),v))}i.add(gu)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hu.copy(s.boundingSphere),hu.applyMatrix4(f),Fs.copy(e.ray).recast(e.near),!(hu.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(hu,ey)===null||Fs.origin.distanceToSquared(ey)>(e.far-e.near)**2))&&(ty.copy(f).invert(),Fs.copy(e.ray).applyMatrix4(ty),!(s.boundingBox!==null&&Fs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Fs)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=S.length;E<A;E++){const x=S[E],y=h[x.materialIndex],U=Math.max(x.start,M.start),O=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let w=U,V=O;w<V;w+=3){const z=d.getX(w),L=d.getX(w+1),I=d.getX(w+2);l=vu(this,y,e,s,g,v,m,z,L,I),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let x=E,y=A;x<y;x+=3){const U=d.getX(x),O=d.getX(x+1),w=d.getX(x+2);l=vu(this,h,e,s,g,v,m,U,O,w),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,A=S.length;E<A;E++){const x=S[E],y=h[x.materialIndex],U=Math.max(x.start,M.start),O=Math.min(p.count,Math.min(x.start+x.count,M.start+M.count));for(let w=U,V=O;w<V;w+=3){const z=w,L=w+1,I=w+2;l=vu(this,y,e,s,g,v,m,z,L,I),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let x=E,y=A;x<y;x+=3){const U=x,O=x+1,w=x+2;l=vu(this,h,e,s,g,v,m,U,O,w),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function nb(o,e,i,s,l,f,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===fs,d),p===null)return null;_u.copy(d),_u.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(_u);return g<i.near||g>i.far?null:{distance:g,point:_u.clone(),object:o}}function vu(o,e,i,s,l,f,h,d,p,g){o.getVertexPosition(d,du),o.getVertexPosition(p,pu),o.getVertexPosition(g,mu);const v=nb(o,e,i,s,du,pu,mu,ny);if(v){const m=new nt;Pi.getBarycoord(ny,du,pu,mu,m),l&&(v.uv=Pi.getInterpolatedAttribute(l,d,p,g,m,new le)),f&&(v.uv1=Pi.getInterpolatedAttribute(f,d,p,g,m,new le)),h&&(v.normal=Pi.getInterpolatedAttribute(h,d,p,g,m,new nt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:p,c:g,normal:new nt,materialIndex:0};Pi.getNormal(du,pu,mu,S.normal),v.face=S,v.barycoord=m}return v}class Ul extends jn{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],m=[];let S=0,M=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new An(g,3)),this.setAttribute("normal",new An(v,3)),this.setAttribute("uv",new An(m,2));function E(A,x,y,U,O,w,V,z,L,I,N){const R=w/L,F=V/I,W=w/2,tt=V/2,mt=z/2,dt=L+1,k=I+1;let at=0,K=0;const et=new nt;for(let J=0;J<k;J++){const ct=J*F-tt;for(let vt=0;vt<dt;vt++){const At=vt*R-W;et[A]=At*U,et[x]=ct*O,et[y]=mt,g.push(et.x,et.y,et.z),et[A]=0,et[x]=0,et[y]=z>0?1:-1,v.push(et.x,et.y,et.z),m.push(vt/L),m.push(1-J/I),at+=1}}for(let J=0;J<I;J++)for(let ct=0;ct<L;ct++){const vt=S+ct+dt*J,At=S+ct+dt*(J+1),T=S+(ct+1)+dt*(J+1),H=S+(ct+1)+dt*J;p.push(vt,At,H),p.push(At,T,H),K+=6}d.addGroup(M,K,N),M+=K,S+=at}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const s=yo(o[i]);for(const l in s)e[l]=s[l]}return e}function ib(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ES(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const ab={clone:yo,merge:qn};var sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sb,this.fragmentShader=rb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class TS extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ta}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new nt,iy=new le,ay=new le;class Ti extends TS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,i){return this.getViewBounds(e,iy,ay),i.subVectors(ay,iy)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(xl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/g,l*=h.width/p,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Jr=-90,$r=1;class ob extends bn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ti(Jr,$r,e,i);l.layers=this.layers,this.add(l);const f=new Ti(Jr,$r,e,i);f.layers=this.layers,this.add(f);const h=new Ti(Jr,$r,e,i);h.layers=this.layers,this.add(h);const d=new Ti(Jr,$r,e,i);d.layers=this.layers,this.add(d);const p=new Ti(Jr,$r,e,i);p.layers=this.layers,this.add(p);const g=new Ti(Jr,$r,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Ta)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Iu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,S,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class bS extends Wn{constructor(e,i,s,l,f,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:po,super(e,i,s,l,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lb extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new bS(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Qi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ul(5,5,5),f=new hs({name:"CubemapFromEquirect",uniforms:yo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:cs});f.uniforms.tEquirect.value=i;const h=new Pn(l,f),d=i.minFilter;return i.minFilter===js&&(i.minFilter=Qi),new ob(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}class io extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cb={type:"move"};class Wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const A of e.hand.values()){const x=i.getJointPose(A,s),y=this._getHandJoint(g,A);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],S=v.position.distanceTo(m.position),M=.02,E=.005;g.inputState.pinching&&S>M+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=M-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(cb)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new io;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class ub extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const jd=new nt,fb=new nt,hb=new de;class os{constructor(e=new nt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=jd.subVectors(s,i).cross(fb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(jd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||hb.getNormalMatrix(e),l=this.coplanarPoint(jd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hs=new Dl,yu=new nt;class lm{constructor(e=new os,i=new os,s=new os,l=new os,f=new os,h=new os){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ta){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],g=l[4],v=l[5],m=l[6],S=l[7],M=l[8],E=l[9],A=l[10],x=l[11],y=l[12],U=l[13],O=l[14],w=l[15];if(s[0].setComponents(p-f,S-g,x-M,w-y).normalize(),s[1].setComponents(p+f,S+g,x+M,w+y).normalize(),s[2].setComponents(p+h,S+v,x+E,w+U).normalize(),s[3].setComponents(p-h,S-v,x-E,w-U).normalize(),s[4].setComponents(p-d,S-m,x-A,w-O).normalize(),i===Ta)s[5].setComponents(p+d,S+m,x+A,w+O).normalize();else if(i===Iu)s[5].setComponents(d,m,A,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(yu.x=l.normal.x>0?e.max.x:e.min.x,yu.y=l.normal.y>0?e.max.y:e.min.y,yu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cm extends tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fu=new nt,Hu=new nt,sy=new Ke,yl=new Nl,Su=new Dl,Zd=new nt,ry=new nt;class AS extends bn{constructor(e=new jn,i=new cm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Fu.fromBufferAttribute(i,l-1),Hu.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Fu.distanceTo(Hu);e.setAttribute("lineDistance",new An(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Su.copy(s.boundingSphere),Su.applyMatrix4(l),Su.radius+=f,e.ray.intersectsSphere(Su)===!1)return;sy.copy(l).invert(),yl.copy(e.ray).applyMatrix4(sy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,v=s.index,S=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let A=M,x=E-1;A<x;A+=g){const y=v.getX(A),U=v.getX(A+1),O=xu(this,e,yl,p,y,U,A);O&&i.push(O)}if(this.isLineLoop){const A=v.getX(E-1),x=v.getX(M),y=xu(this,e,yl,p,A,x,E-1);y&&i.push(y)}}else{const M=Math.max(0,h.start),E=Math.min(S.count,h.start+h.count);for(let A=M,x=E-1;A<x;A+=g){const y=xu(this,e,yl,p,A,A+1,A);y&&i.push(y)}if(this.isLineLoop){const A=xu(this,e,yl,p,E-1,M,E-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function xu(o,e,i,s,l,f,h){const d=o.geometry.attributes.position;if(Fu.fromBufferAttribute(d,l),Hu.fromBufferAttribute(d,f),i.distanceSqToSegment(Fu,Hu,Zd,ry)>s)return;Zd.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Zd);if(!(g<e.near||g>e.far))return{distance:g,point:ry.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const oy=new nt,ly=new nt;class db extends AS{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)oy.fromBufferAttribute(i,l),ly.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+oy.distanceTo(ly);e.setAttribute("lineDistance",new An(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pb extends AS{constructor(e,i){super(e,i),this.isLineLoop=!0,this.type="LineLoop"}}class RS extends tr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cy=new Ke,kp=new Nl,Mu=new Dl,Eu=new nt;class mb extends bn{constructor(e=new jn,i=new RS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Mu.copy(s.boundingSphere),Mu.applyMatrix4(l),Mu.radius+=f,e.ray.intersectsSphere(Mu)===!1)return;cy.copy(l).invert(),kp.copy(e.ray).applyMatrix4(cy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=s.index,m=s.attributes.position;if(g!==null){const S=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let E=S,A=M;E<A;E++){const x=g.getX(E);Eu.fromBufferAttribute(m,x),uy(Eu,x,p,l,e,i,this)}}else{const S=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let E=S,A=M;E<A;E++)Eu.fromBufferAttribute(m,E),uy(Eu,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function uy(o,e,i,s,l,f,h){const d=kp.distanceSqToPoint(o);if(d<i){const p=new nt;kp.closestPointToPoint(o,p),p.applyMatrix4(s);const g=l.ray.origin.distanceTo(p);if(g<l.near||g>l.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class gb extends Wn{constructor(e,i,s,l,f,h,d,p,g){super(e,i,s,l,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class CS extends Wn{constructor(e,i,s,l,f,h,d,p,g,v=co){if(v!==co&&v!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===co&&(s=Ks),s===void 0&&v===_o&&(s=go),super(null,l,f,h,d,p,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:zi,this.minFilter=p!==void 0?p:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ku extends jn{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const f=[],h=[];d(l),g(s),v(),this.setAttribute("position",new An(f,3)),this.setAttribute("normal",new An(f.slice(),3)),this.setAttribute("uv",new An(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const O=new nt,w=new nt,V=new nt;for(let z=0;z<i.length;z+=3)M(i[z+0],O),M(i[z+1],w),M(i[z+2],V),p(O,w,V,U)}function p(U,O,w,V){const z=V+1,L=[];for(let I=0;I<=z;I++){L[I]=[];const N=U.clone().lerp(w,I/z),R=O.clone().lerp(w,I/z),F=z-I;for(let W=0;W<=F;W++)W===0&&I===z?L[I][W]=N:L[I][W]=N.clone().lerp(R,W/F)}for(let I=0;I<z;I++)for(let N=0;N<2*(z-I)-1;N++){const R=Math.floor(N/2);N%2===0?(S(L[I][R+1]),S(L[I+1][R]),S(L[I][R])):(S(L[I][R+1]),S(L[I+1][R+1]),S(L[I+1][R]))}}function g(U){const O=new nt;for(let w=0;w<f.length;w+=3)O.x=f[w+0],O.y=f[w+1],O.z=f[w+2],O.normalize().multiplyScalar(U),f[w+0]=O.x,f[w+1]=O.y,f[w+2]=O.z}function v(){const U=new nt;for(let O=0;O<f.length;O+=3){U.x=f[O+0],U.y=f[O+1],U.z=f[O+2];const w=x(U)/2/Math.PI+.5,V=y(U)/Math.PI+.5;h.push(w,1-V)}E(),m()}function m(){for(let U=0;U<h.length;U+=6){const O=h[U+0],w=h[U+2],V=h[U+4],z=Math.max(O,w,V),L=Math.min(O,w,V);z>.9&&L<.1&&(O<.2&&(h[U+0]+=1),w<.2&&(h[U+2]+=1),V<.2&&(h[U+4]+=1))}}function S(U){f.push(U.x,U.y,U.z)}function M(U,O){const w=U*3;O.x=e[w+0],O.y=e[w+1],O.z=e[w+2]}function E(){const U=new nt,O=new nt,w=new nt,V=new nt,z=new le,L=new le,I=new le;for(let N=0,R=0;N<f.length;N+=9,R+=6){U.set(f[N+0],f[N+1],f[N+2]),O.set(f[N+3],f[N+4],f[N+5]),w.set(f[N+6],f[N+7],f[N+8]),z.set(h[R+0],h[R+1]),L.set(h[R+2],h[R+3]),I.set(h[R+4],h[R+5]),V.copy(U).add(O).add(w).divideScalar(3);const F=x(V);A(z,R+0,U,F),A(L,R+2,O,F),A(I,R+4,w,F)}}function A(U,O,w,V){V<0&&U.x===1&&(h[O]=U.x-1),w.x===0&&w.z===0&&(h[O]=V/2/Math.PI+.5)}function x(U){return Math.atan2(U.z,-U.x)}function y(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ku(e.vertices,e.indices,e.radius,e.details)}}class um extends ku{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new um(e.radius,e.detail)}}class Yu extends jn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),g=d+1,v=p+1,m=e/d,S=i/p,M=[],E=[],A=[],x=[];for(let y=0;y<v;y++){const U=y*S-h;for(let O=0;O<g;O++){const w=O*m-f;E.push(w,-U,0),A.push(0,0,1),x.push(O/d),x.push(1-y/p)}}for(let y=0;y<p;y++)for(let U=0;U<d;U++){const O=U+g*y,w=U+g*(y+1),V=U+1+g*(y+1),z=U+1+g*y;M.push(O,w,z),M.push(w,V,z)}this.setIndex(M),this.setAttribute("position",new An(E,3)),this.setAttribute("normal",new An(A,3)),this.setAttribute("uv",new An(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yu(e.width,e.height,e.widthSegments,e.heightSegments)}}class fm extends jn{constructor(e=.5,i=1,s=32,l=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:f,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],g=[],v=[];let m=e;const S=(i-e)/l,M=new nt,E=new le;for(let A=0;A<=l;A++){for(let x=0;x<=s;x++){const y=f+x/s*h;M.x=m*Math.cos(y),M.y=m*Math.sin(y),p.push(M.x,M.y,M.z),g.push(0,0,1),E.x=(M.x/i+1)/2,E.y=(M.y/i+1)/2,v.push(E.x,E.y)}m+=S}for(let A=0;A<l;A++){const x=A*(s+1);for(let y=0;y<s;y++){const U=y+x,O=U,w=U+s+1,V=U+s+2,z=U+1;d.push(O,w,z),d.push(w,V,z)}}this.setIndex(d),this.setAttribute("position",new An(p,3)),this.setAttribute("normal",new An(g,3)),this.setAttribute("uv",new An(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bl extends jn{constructor(e=1,i=32,s=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let g=0;const v=[],m=new nt,S=new nt,M=[],E=[],A=[],x=[];for(let y=0;y<=s;y++){const U=[],O=y/s;let w=0;y===0&&h===0?w=.5/i:y===s&&p===Math.PI&&(w=-.5/i);for(let V=0;V<=i;V++){const z=V/i;m.x=-e*Math.cos(l+z*f)*Math.sin(h+O*d),m.y=e*Math.cos(h+O*d),m.z=e*Math.sin(l+z*f)*Math.sin(h+O*d),E.push(m.x,m.y,m.z),S.copy(m).normalize(),A.push(S.x,S.y,S.z),x.push(z+w,1-O),U.push(g++)}v.push(U)}for(let y=0;y<s;y++)for(let U=0;U<i;U++){const O=v[y][U+1],w=v[y][U],V=v[y+1][U],z=v[y+1][U+1];(y!==0||h>0)&&M.push(O,w,z),(y!==s-1||p<Math.PI)&&M.push(w,V,z)}this.setIndex(M),this.setAttribute("position",new An(E,3)),this.setAttribute("normal",new An(A,3)),this.setAttribute("uv",new An(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hm extends ku{constructor(e=1,i=0){const s=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],l=[2,1,0,0,3,2,1,3,0,2,3,1];super(s,l,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new hm(e.radius,e.detail)}}class Yp extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gS,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _b extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vb extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wS extends bn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Kd=new Ke,fy=new nt,hy=new nt;class yb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lm,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;fy.setFromMatrixPosition(e.matrixWorld),i.position.copy(fy),hy.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(hy),i.updateMatrixWorld(),Kd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class DS extends TS{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Sb extends yb{constructor(){super(new DS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dy extends wS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Sb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xb extends wS{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class Mb extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const py=new Ke;class Eb{constructor(e,i,s=0,l=1/0){this.ray=new Nl(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new om,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return py.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(py),this}intersectObject(e,i=!0,s=[]){return qp(e,this,s,i),s.sort(my),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)qp(e[l],this,s,i);return s.sort(my),s}}function my(o,e){return o.distance-e.distance}function qp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)qp(f[h],e,i,!0)}}class gy{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(_e(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Tb extends $s{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function _y(o,e,i,s){const l=bb(s);switch(i){case cS:return o*e;case fS:return o*e;case hS:return o*e*2;case dS:return o*e/l.components*l.byteLength;case nm:return o*e/l.components*l.byteLength;case pS:return o*e*2/l.components*l.byteLength;case im:return o*e*2/l.components*l.byteLength;case uS:return o*e*3/l.components*l.byteLength;case Ii:return o*e*4/l.components*l.byteLength;case am:return o*e*4/l.components*l.byteLength;case wu:case Du:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nu:case Uu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:case xp:return Math.max(o,16)*Math.max(e,8)/4;case vp:case Sp:return Math.max(o,8)*Math.max(e,8)/2;case Mp:case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Lu:case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case mS:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Vp:case Xp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function bb(o){switch(o){case Aa:case rS:return{byteLength:1,components:1};case El:case oS:case Cl:return{byteLength:2,components:1};case tm:case em:return{byteLength:2,components:4};case Ks:case $p:case Ea:return{byteLength:4,components:1};case lS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function NS(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Ab(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,m=g.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,E)=>M.start-E.start);let S=0;for(let M=1;M<m.length;M++){const E=m[S],A=m[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++S,m[S]=A)}m.length=S+1;for(let M=0,E=m.length;M<E;M++){const A=m[M];o.bufferSubData(g,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,p),g.version=d.version}}return{get:l,remove:f,update:h}}var Rb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cb=`#ifdef USE_ALPHAHASH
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
#endif`,wb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ub=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lb=`#ifdef USE_AOMAP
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
#endif`,Ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pb=`#ifdef USE_BATCHING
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
#endif`,Ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hb=`#ifdef USE_IRIDESCENCE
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
#endif`,Gb=`#ifdef USE_BUMPMAP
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kb=`#define PI 3.141592653589793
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
} // validated`,Qb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jb=`vec3 transformedNormal = objectNormal;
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
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",a1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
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
}`,m1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,S1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,b1=`struct PhysicalMaterial {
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
}`,A1=`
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,K1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fA=`float getShadowMask() {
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
}`,hA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dA=`#ifdef USE_SKINNING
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
#endif`,pA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mA=`#ifdef USE_SKINNING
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
#endif`,gA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_A=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SA=`#ifdef USE_TRANSMISSION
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
#endif`,xA=`#ifdef USE_TRANSMISSION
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
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const AA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RA=`uniform sampler2D t2D;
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
}`,CA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,DA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`#include <common>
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
}`,LA=`#if DEPTH_PACKING == 3200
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
}`,OA=`#define DISTANCE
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
}`,PA=`#define DISTANCE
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
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BA=`uniform float scale;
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
}`,FA=`uniform vec3 diffuse;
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
}`,HA=`#include <common>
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
}`,GA=`uniform vec3 diffuse;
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
}`,VA=`#define LAMBERT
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
}`,XA=`#define LAMBERT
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
}`,kA=`#define MATCAP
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
}`,YA=`#define MATCAP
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
}`,qA=`#define NORMAL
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
}`,WA=`#define NORMAL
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
}`,jA=`#define PHONG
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
}`,ZA=`#define PHONG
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
}`,KA=`#define STANDARD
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
}`,QA=`#define STANDARD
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
}`,JA=`#define TOON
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
}`,$A=`#define TOON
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
}`,tR=`uniform float size;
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
}`,eR=`uniform vec3 diffuse;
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
}`,nR=`#include <common>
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
}`,iR=`uniform vec3 color;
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
}`,aR=`uniform float rotation;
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
}`,sR=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Rb,alphahash_pars_fragment:Cb,alphamap_fragment:wb,alphamap_pars_fragment:Db,alphatest_fragment:Nb,alphatest_pars_fragment:Ub,aomap_fragment:Lb,aomap_pars_fragment:Ob,batching_pars_vertex:Pb,batching_vertex:Ib,begin_vertex:zb,beginnormal_vertex:Bb,bsdfs:Fb,iridescence_fragment:Hb,bumpmap_pars_fragment:Gb,clipping_planes_fragment:Vb,clipping_planes_pars_fragment:Xb,clipping_planes_pars_vertex:kb,clipping_planes_vertex:Yb,color_fragment:qb,color_pars_fragment:Wb,color_pars_vertex:jb,color_vertex:Zb,common:Kb,cube_uv_reflection_fragment:Qb,defaultnormal_vertex:Jb,displacementmap_pars_vertex:$b,displacementmap_vertex:t1,emissivemap_fragment:e1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:a1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:o1,envmap_pars_vertex:l1,envmap_physical_pars_fragment:y1,envmap_vertex:c1,fog_vertex:u1,fog_pars_vertex:f1,fog_fragment:h1,fog_pars_fragment:d1,gradientmap_pars_fragment:p1,lightmap_pars_fragment:m1,lights_lambert_fragment:g1,lights_lambert_pars_fragment:_1,lights_pars_begin:v1,lights_toon_fragment:S1,lights_toon_pars_fragment:x1,lights_phong_fragment:M1,lights_phong_pars_fragment:E1,lights_physical_fragment:T1,lights_physical_pars_fragment:b1,lights_fragment_begin:A1,lights_fragment_maps:R1,lights_fragment_end:C1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:U1,map_fragment:L1,map_pars_fragment:O1,map_particle_fragment:P1,map_particle_pars_fragment:I1,metalnessmap_fragment:z1,metalnessmap_pars_fragment:B1,morphinstance_vertex:F1,morphcolor_vertex:H1,morphnormal_vertex:G1,morphtarget_pars_vertex:V1,morphtarget_vertex:X1,normal_fragment_begin:k1,normal_fragment_maps:Y1,normal_pars_fragment:q1,normal_pars_vertex:W1,normal_vertex:j1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:K1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:$1,opaque_fragment:tA,packing:eA,premultiplied_alpha_fragment:nA,project_vertex:iA,dithering_fragment:aA,dithering_pars_fragment:sA,roughnessmap_fragment:rA,roughnessmap_pars_fragment:oA,shadowmap_pars_fragment:lA,shadowmap_pars_vertex:cA,shadowmap_vertex:uA,shadowmask_pars_fragment:fA,skinbase_vertex:hA,skinning_pars_vertex:dA,skinning_vertex:pA,skinnormal_vertex:mA,specularmap_fragment:gA,specularmap_pars_fragment:_A,tonemapping_fragment:vA,tonemapping_pars_fragment:yA,transmission_fragment:SA,transmission_pars_fragment:xA,uv_pars_fragment:MA,uv_pars_vertex:EA,uv_vertex:TA,worldpos_vertex:bA,background_vert:AA,background_frag:RA,backgroundCube_vert:CA,backgroundCube_frag:wA,cube_vert:DA,cube_frag:NA,depth_vert:UA,depth_frag:LA,distanceRGBA_vert:OA,distanceRGBA_frag:PA,equirect_vert:IA,equirect_frag:zA,linedashed_vert:BA,linedashed_frag:FA,meshbasic_vert:HA,meshbasic_frag:GA,meshlambert_vert:VA,meshlambert_frag:XA,meshmatcap_vert:kA,meshmatcap_frag:YA,meshnormal_vert:qA,meshnormal_frag:WA,meshphong_vert:jA,meshphong_frag:ZA,meshphysical_vert:KA,meshphysical_frag:QA,meshtoon_vert:JA,meshtoon_frag:$A,points_vert:tR,points_frag:eR,shadow_vert:nR,shadow_frag:iR,sprite_vert:aR,sprite_frag:sR},Bt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Re(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:qn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:qn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Re(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:qn([Bt.points,Bt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:qn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:qn([Bt.common,Bt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:qn([Bt.sprite,Bt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:qn([Bt.common,Bt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:qn([Bt.lights,Bt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Tu={r:0,b:0,g:0},Gs=new Ji,rR=new Ke;function oR(o,e,i,s,l,f,h){const d=new Re(0);let p=f===!0?0:1,g,v,m=null,S=0,M=null;function E(O){let w=O.isScene===!0?O.background:null;return w&&w.isTexture&&(w=(O.backgroundBlurriness>0?i:e).get(w)),w}function A(O){let w=!1;const V=E(O);V===null?y(d,p):V&&V.isColor&&(y(V,1),w=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(O,w){const V=E(w);V&&(V.isCubeTexture||V.mapping===Xu)?(v===void 0&&(v=new Pn(new Ul(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:yo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Gs.copy(w.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(rR.makeRotationFromEuler(Gs)),v.material.toneMapped=Ne.getTransfer(V.colorSpace)!==He,(m!==V||S!==V.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=V,S=V.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(g===void 0&&(g=new Pn(new Yu(2,2),new hs({name:"BackgroundMaterial",uniforms:yo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=V,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.toneMapped=Ne.getTransfer(V.colorSpace)!==He,V.matrixAutoUpdate===!0&&V.updateMatrix(),g.material.uniforms.uvTransform.value.copy(V.matrix),(m!==V||S!==V.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=V,S=V.version,M=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null))}function y(O,w){O.getRGB(Tu,ES(o)),s.buffers.color.setClear(Tu.r,Tu.g,Tu.b,w,h)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,w=1){d.set(O),p=w,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,y(d,p)},render:A,addToRenderList:x,dispose:U}}function lR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let f=l,h=!1;function d(R,F,W,tt,mt){let dt=!1;const k=m(tt,W,F);f!==k&&(f=k,g(f.object)),dt=M(R,tt,W,mt),dt&&E(R,tt,W,mt),mt!==null&&e.update(mt,o.ELEMENT_ARRAY_BUFFER),(dt||h)&&(h=!1,w(R,F,W,tt),mt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(mt).buffer))}function p(){return o.createVertexArray()}function g(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,F,W){const tt=W.wireframe===!0;let mt=s[R.id];mt===void 0&&(mt={},s[R.id]=mt);let dt=mt[F.id];dt===void 0&&(dt={},mt[F.id]=dt);let k=dt[tt];return k===void 0&&(k=S(p()),dt[tt]=k),k}function S(R){const F=[],W=[],tt=[];for(let mt=0;mt<i;mt++)F[mt]=0,W[mt]=0,tt[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:tt,object:R,attributes:{},index:null}}function M(R,F,W,tt){const mt=f.attributes,dt=F.attributes;let k=0;const at=W.getAttributes();for(const K in at)if(at[K].location>=0){const J=mt[K];let ct=dt[K];if(ct===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(ct=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(ct=R.instanceColor)),J===void 0||J.attribute!==ct||ct&&J.data!==ct.data)return!0;k++}return f.attributesNum!==k||f.index!==tt}function E(R,F,W,tt){const mt={},dt=F.attributes;let k=0;const at=W.getAttributes();for(const K in at)if(at[K].location>=0){let J=dt[K];J===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));const ct={};ct.attribute=J,J&&J.data&&(ct.data=J.data),mt[K]=ct,k++}f.attributes=mt,f.attributesNum=k,f.index=tt}function A(){const R=f.newAttributes;for(let F=0,W=R.length;F<W;F++)R[F]=0}function x(R){y(R,0)}function y(R,F){const W=f.newAttributes,tt=f.enabledAttributes,mt=f.attributeDivisors;W[R]=1,tt[R]===0&&(o.enableVertexAttribArray(R),tt[R]=1),mt[R]!==F&&(o.vertexAttribDivisor(R,F),mt[R]=F)}function U(){const R=f.newAttributes,F=f.enabledAttributes;for(let W=0,tt=F.length;W<tt;W++)F[W]!==R[W]&&(o.disableVertexAttribArray(W),F[W]=0)}function O(R,F,W,tt,mt,dt,k){k===!0?o.vertexAttribIPointer(R,F,W,mt,dt):o.vertexAttribPointer(R,F,W,tt,mt,dt)}function w(R,F,W,tt){A();const mt=tt.attributes,dt=W.getAttributes(),k=F.defaultAttributeValues;for(const at in dt){const K=dt[at];if(K.location>=0){let et=mt[at];if(et===void 0&&(at==="instanceMatrix"&&R.instanceMatrix&&(et=R.instanceMatrix),at==="instanceColor"&&R.instanceColor&&(et=R.instanceColor)),et!==void 0){const J=et.normalized,ct=et.itemSize,vt=e.get(et);if(vt===void 0)continue;const At=vt.buffer,T=vt.type,H=vt.bytesPerElement,ht=T===o.INT||T===o.UNSIGNED_INT||et.gpuType===$p;if(et.isInterleavedBufferAttribute){const rt=et.data,St=rt.stride,zt=et.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<K.locationSize;Ct++)y(K.location+Ct,rt.meshPerAttribute);R.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<K.locationSize;Ct++)x(K.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,At);for(let Ct=0;Ct<K.locationSize;Ct++)O(K.location+Ct,ct/K.locationSize,T,J,St*H,(zt+ct/K.locationSize*Ct)*H,ht)}else{if(et.isInstancedBufferAttribute){for(let rt=0;rt<K.locationSize;rt++)y(K.location+rt,et.meshPerAttribute);R.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let rt=0;rt<K.locationSize;rt++)x(K.location+rt);o.bindBuffer(o.ARRAY_BUFFER,At);for(let rt=0;rt<K.locationSize;rt++)O(K.location+rt,ct/K.locationSize,T,J,ct*H,ct/K.locationSize*rt*H,ht)}}else if(k!==void 0){const J=k[at];if(J!==void 0)switch(J.length){case 2:o.vertexAttrib2fv(K.location,J);break;case 3:o.vertexAttrib3fv(K.location,J);break;case 4:o.vertexAttrib4fv(K.location,J);break;default:o.vertexAttrib1fv(K.location,J)}}}}U()}function V(){I();for(const R in s){const F=s[R];for(const W in F){const tt=F[W];for(const mt in tt)v(tt[mt].object),delete tt[mt];delete F[W]}delete s[R]}}function z(R){if(s[R.id]===void 0)return;const F=s[R.id];for(const W in F){const tt=F[W];for(const mt in tt)v(tt[mt].object),delete tt[mt];delete F[W]}delete s[R.id]}function L(R){for(const F in s){const W=s[F];if(W[R.id]===void 0)continue;const tt=W[R.id];for(const mt in tt)v(tt[mt].object),delete tt[mt];delete W[R.id]}}function I(){N(),h=!0,f!==l&&(f=l,g(f.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:N,dispose:V,releaseStatesOfGeometry:z,releaseStatesOfProgram:L,initAttributes:A,enableAttribute:x,disableUnusedAttributes:U}}function cR(o,e,i){let s;function l(g){s=g}function f(g,v){o.drawArrays(s,g,v),i.update(v,s,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(s,g,v,m),i.update(v,s,m))}function d(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=v[E];i.update(M,s,1)}function p(g,v,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<g.length;E++)h(g[E],v[E],S[E]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,S,0,m);let E=0;for(let A=0;A<m;A++)E+=v[A]*S[A];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function uR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Ii&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const I=L===Cl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Aa&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ea&&!I)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:U,maxVaryings:O,maxFragmentUniforms:w,vertexTextures:V,maxSamples:z}}function fR(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new os,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||s!==0||l;return l=S,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,M){const E=m.clippingPlanes,A=m.clipIntersection,x=m.clipShadows,y=o.get(m);if(!l||E===null||E.length===0||f&&!x)f?v(null):g();else{const U=f?0:s,O=U*4;let w=y.clippingState||null;p.value=w,w=v(E,S,O,M);for(let V=0;V!==O;++V)w[V]=i[V];y.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,S,M,E){const A=m!==null?m.length:0;let x=null;if(A!==0){if(x=p.value,E!==!0||x===null){const y=M+A*4,U=S.matrixWorldInverse;d.getNormalMatrix(U),(x===null||x.length<y)&&(x=new Float32Array(y));for(let O=0,w=M;O!==A;++O,w+=4)h.copy(m[O]).applyMatrix4(U,d),h.normal.toArray(x,w),x[w+3]=h.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}function hR(o){let e=new WeakMap;function i(h,d){return d===pp?h.mapping=po:d===mp&&(h.mapping=mo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===pp||d===mp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new lb(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const ao=4,vy=[.125,.215,.35,.446,.526,.582],qs=20,Qd=new DS,yy=new Re;let Jd=null,$d=0,tp=0,ep=!1;const ks=(1+Math.sqrt(5))/2,to=1/ks,Sy=[new nt(-ks,to,0),new nt(ks,to,0),new nt(-to,0,ks),new nt(to,0,ks),new nt(0,ks,-to),new nt(0,ks,to),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],dR=new nt;class xy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=dR}=f;Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ty(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ey(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jd,$d,tp),this._renderer.xr.enabled=ep,e.scissorTest=!1,bu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Cl,format:Ii,colorSpace:vo,depthBuffer:!1},l=My(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=My(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pR(f)),this._blurMaterial=mR(f,e,i)}return l}_compileMaterial(e){const i=new Pn(this._lodPlanes[0],e);this._renderer.compile(i,Qd)}_sceneToCubeUV(e,i,s,l,f){const p=new Ti(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(yy),m.toneMapping=us,m.autoClear=!1;const E=new fo({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),A=new Pn(new Ul,E);let x=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,x=!0):(E.color.copy(yy),x=!0);for(let U=0;U<6;U++){const O=U%3;O===0?(p.up.set(0,g[U],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[U],f.y,f.z)):O===1?(p.up.set(0,0,g[U]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[U],f.z)):(p.up.set(0,g[U],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[U]));const w=this._cubeSize;bu(l,O*w,U>2?w:0,w,w),m.setRenderTarget(l),x&&m.render(A,p),m.render(e,p)}A.geometry.dispose(),A.material.dispose(),m.toneMapping=M,m.autoClear=S,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===po||e.mapping===mo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ty()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ey());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new Pn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;bu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Qd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Sy[(l-f-1)%Sy.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Pn(this._lodPlanes[l],g),S=g.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qs-1),A=f/E,x=isFinite(f)?1+Math.floor(v*A):qs;x>qs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${qs}`);const y=[];let U=0;for(let L=0;L<qs;++L){const I=L/A,N=Math.exp(-I*I/2);y.push(N),L===0?U+=N:L<x&&(U+=2*N)}for(let L=0;L<y.length;L++)y[L]=y[L]/U;S.envMap.value=e.texture,S.samples.value=x,S.weights.value=y,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:O}=this;S.dTheta.value=E,S.mipInt.value=O-s;const w=this._sizeLods[l],V=3*w*(l>O-ao?l-O+ao:0),z=4*(this._cubeSize-w);bu(i,V,z,3*w,2*w),p.setRenderTarget(i),p.render(m,Qd)}}function pR(o){const e=[],i=[],s=[];let l=o;const f=o-ao+1+vy.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-ao?p=vy[h-o+ao-1]:h===0&&(p=0),s.push(p);const g=1/(d-2),v=-g,m=1+g,S=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,E=6,A=3,x=2,y=1,U=new Float32Array(A*E*M),O=new Float32Array(x*E*M),w=new Float32Array(y*E*M);for(let z=0;z<M;z++){const L=z%3*2/3-1,I=z>2?0:-1,N=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];U.set(N,A*E*z),O.set(S,x*E*z);const R=[z,z,z,z,z,z];w.set(R,y*E*z)}const V=new jn;V.setAttribute("position",new di(U,A)),V.setAttribute("uv",new di(O,x)),V.setAttribute("faceIndex",new di(w,y)),e.push(V),l>ao&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function My(o,e,i){const s=new Qs(o,e,i);return s.texture.mapping=Xu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function bu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function mR(o,e,i){const s=new Float32Array(qs),l=new nt(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:dm(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Ey(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dm(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Ty(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function dm(){return`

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
	`}function gR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===pp||p===mp,v=p===po||p===mo;if(g||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new xy(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new xy(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function _R(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Xs("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function vR(o,e,i,s){const l={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const E in S.attributes)e.remove(S.attributes[E]);S.removeEventListener("dispose",h),delete l[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function g(m){const S=[],M=m.index,E=m.attributes.position;let A=0;if(M!==null){const U=M.array;A=M.version;for(let O=0,w=U.length;O<w;O+=3){const V=U[O+0],z=U[O+1],L=U[O+2];S.push(V,z,z,L,L,V)}}else if(E!==void 0){const U=E.array;A=E.version;for(let O=0,w=U.length/3-1;O<w;O+=3){const V=O+0,z=O+1,L=O+2;S.push(V,z,z,L,L,V)}}else return;const x=new(vS(S)?MS:xS)(S,1);x.version=A;const y=f.get(m);y&&e.remove(y),f.set(m,x)}function v(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function yR(o,e,i){let s;function l(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(s,M,f,S*h),i.update(M,s,1)}function g(S,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,S*h,E),i.update(M,s,E))}function v(S,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,E);let x=0;for(let y=0;y<E;y++)x+=M[y];i.update(x,s,1)}function m(S,M,E,A){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<S.length;y++)g(S[y]/h,M[y],A[y]);else{x.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,A,0,E);let y=0;for(let U=0;U<E;U++)y+=M[U]*A[U];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function SR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function xR(o,e,i){const s=new WeakMap,l=new sn;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==m){let R=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;S!==void 0&&S.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),A===!0&&(w=2),x===!0&&(w=3);let V=d.attributes.position.count*w,z=1;V>e.maxTextureSize&&(z=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const L=new Float32Array(V*z*4*m),I=new yS(L,V,z,m);I.type=Ea,I.needsUpdate=!0;const N=w*4;for(let F=0;F<m;F++){const W=y[F],tt=U[F],mt=O[F],dt=V*z*4*F;for(let k=0;k<W.count;k++){const at=k*N;E===!0&&(l.fromBufferAttribute(W,k),L[dt+at+0]=l.x,L[dt+at+1]=l.y,L[dt+at+2]=l.z,L[dt+at+3]=0),A===!0&&(l.fromBufferAttribute(tt,k),L[dt+at+4]=l.x,L[dt+at+5]=l.y,L[dt+at+6]=l.z,L[dt+at+7]=0),x===!0&&(l.fromBufferAttribute(mt,k),L[dt+at+8]=l.x,L[dt+at+9]=l.y,L[dt+at+10]=l.z,L[dt+at+11]=mt.itemSize===4?l.w:1)}}S={count:m,texture:I,size:new le(V,z)},s.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let x=0;x<g.length;x++)E+=g[x];const A=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function MR(o,e,i,s){let l=new WeakMap;function f(p){const g=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==g&&(S.update(),l.set(S,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const US=new Wn,by=new CS(1,1),LS=new yS,OS=new YT,PS=new bS,Ay=[],Ry=[],Cy=new Float32Array(16),wy=new Float32Array(9),Dy=new Float32Array(4);function xo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=Ay[l];if(f===void 0&&(f=new Float32Array(l),Ay[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function qu(o,e){let i=Ry[e];i===void 0&&(i=new Int32Array(e),Ry[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function ER(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function TR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function AR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function RR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;Dy.set(s),o.uniformMatrix2fv(this.addr,!1,Dy),_n(i,s)}}function CR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;wy.set(s),o.uniformMatrix3fv(this.addr,!1,wy),_n(i,s)}}function wR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;Cy.set(s),o.uniformMatrix4fv(this.addr,!1,Cy),_n(i,s)}}function DR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function NR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function UR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function OR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function PR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function IR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function zR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function BR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(by.compareFunction=_S,f=by):f=US,i.setTexture2D(e||f,l)}function FR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||OS,l)}function HR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||PS,l)}function GR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||LS,l)}function VR(o){switch(o){case 5126:return ER;case 35664:return TR;case 35665:return bR;case 35666:return AR;case 35674:return RR;case 35675:return CR;case 35676:return wR;case 5124:case 35670:return DR;case 35667:case 35671:return NR;case 35668:case 35672:return UR;case 35669:case 35673:return LR;case 5125:return OR;case 36294:return PR;case 36295:return IR;case 36296:return zR;case 35678:case 36198:case 36298:case 36306:case 35682:return BR;case 35679:case 36299:case 36307:return FR;case 35680:case 36300:case 36308:case 36293:return HR;case 36289:case 36303:case 36311:case 36292:return GR}}function XR(o,e){o.uniform1fv(this.addr,e)}function kR(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function YR(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function qR(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function WR(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jR(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function ZR(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function KR(o,e){o.uniform1iv(this.addr,e)}function QR(o,e){o.uniform2iv(this.addr,e)}function JR(o,e){o.uniform3iv(this.addr,e)}function $R(o,e){o.uniform4iv(this.addr,e)}function tC(o,e){o.uniform1uiv(this.addr,e)}function eC(o,e){o.uniform2uiv(this.addr,e)}function nC(o,e){o.uniform3uiv(this.addr,e)}function iC(o,e){o.uniform4uiv(this.addr,e)}function aC(o,e,i){const s=this.cache,l=e.length,f=qu(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||US,f[h])}function sC(o,e,i){const s=this.cache,l=e.length,f=qu(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||OS,f[h])}function rC(o,e,i){const s=this.cache,l=e.length,f=qu(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||PS,f[h])}function oC(o,e,i){const s=this.cache,l=e.length,f=qu(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||LS,f[h])}function lC(o){switch(o){case 5126:return XR;case 35664:return kR;case 35665:return YR;case 35666:return qR;case 35674:return WR;case 35675:return jR;case 35676:return ZR;case 5124:case 35670:return KR;case 35667:case 35671:return QR;case 35668:case 35672:return JR;case 35669:case 35673:return $R;case 5125:return tC;case 36294:return eC;case 36295:return nC;case 36296:return iC;case 35678:case 36198:case 36298:case 36306:case 35682:return aC;case 35679:case 36299:case 36307:return sC;case 35680:case 36300:case 36308:case 36293:return rC;case 36289:case 36303:case 36311:case 36292:return oC}}class cC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=VR(i.type)}}class uC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=lC(i.type)}}class fC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const np=/(\w+)(\])?(\[|\.)?/g;function Ny(o,e){o.seq.push(e),o.map[e.id]=e}function hC(o,e,i){const s=o.name,l=s.length;for(np.lastIndex=0;;){const f=np.exec(s),h=np.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){Ny(i,g===void 0?new cC(d,o,e):new uC(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new fC(d),Ny(i,m)),i=m}}}class Ou{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);hC(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Uy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const dC=37297;let pC=0;function mC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Ly=new de;function gC(o){Ne._getMatrix(Ly,Ne.workingColorSpace,o);const e=`mat3( ${Ly.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case Pu:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Oy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+mC(o.getShaderSource(e),h)}else return l}function _C(o,e){const i=gC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function vC(o,e){let i;switch(e){case iT:i="Linear";break;case aT:i="Reinhard";break;case sT:i="Cineon";break;case aS:i="ACESFilmic";break;case oT:i="AgX";break;case lT:i="Neutral";break;case rT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Au=new nt;function yC(){Ne.getLuminanceCoefficients(Au);const o=Au.x.toFixed(4),e=Au.y.toFixed(4),i=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function xC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function MC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Sl(o){return o!==""}function Py(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const EC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(o){return o.replace(EC,bC)}const TC=new Map;function bC(o,e){let i=pe[e];if(i===void 0){const s=TC.get(e);if(s!==void 0)i=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Wp(i)}const AC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zy(o){return o.replace(AC,RC)}function RC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function By(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function CC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===nS?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===IE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function wC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case Xu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case mo:e="ENVMAP_MODE_REFRACTION";break}return e}function NC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case iS:e="ENVMAP_BLENDING_MULTIPLY";break;case eT:e="ENVMAP_BLENDING_MIX";break;case nT:e="ENVMAP_BLENDING_ADD";break}return e}function UC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function LC(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=CC(i),g=wC(i),v=DC(i),m=NC(i),S=UC(i),M=SC(i),E=xC(f),A=l.createProgram();let x,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),y.length>0&&(y+=`
`)):(x=[By(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),y=[By(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==us?"#define TONE_MAPPING":"",i.toneMapping!==us?pe.tonemapping_pars_fragment:"",i.toneMapping!==us?vC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,_C("linearToOutputTexel",i.outputColorSpace),yC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=Wp(h),h=Py(h,i),h=Iy(h,i),d=Wp(d),d=Py(d,i),d=Iy(d,i),h=zy(h),d=zy(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",i.glslVersion===Hv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Hv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const O=U+x+h,w=U+y+d,V=Uy(l,l.VERTEX_SHADER,O),z=Uy(l,l.FRAGMENT_SHADER,w);l.attachShader(A,V),l.attachShader(A,z),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function L(F){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(A).trim(),tt=l.getShaderInfoLog(V).trim(),mt=l.getShaderInfoLog(z).trim();let dt=!0,k=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(dt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,V,z);else{const at=Oy(l,V,"vertex"),K=Oy(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+at+`
`+K)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(tt===""||mt==="")&&(k=!1);k&&(F.diagnostics={runnable:dt,programLog:W,vertexShader:{log:tt,prefix:x},fragmentShader:{log:mt,prefix:y}})}l.deleteShader(V),l.deleteShader(z),I=new Ou(l,A),N=MC(l,A)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let N;this.getAttributes=function(){return N===void 0&&L(this),N};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(A,dC)),R},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=pC++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=V,this.fragmentShader=z,this}let OC=0;class PC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new IC(e),i.set(e,s)),s}}class IC{constructor(e){this.id=OC++,this.code=e,this.usedTimes=0}}function zC(o,e,i,s,l,f,h){const d=new om,p=new PC,g=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(N){return g.add(N),N===0?"uv":`uv${N}`}function x(N,R,F,W,tt){const mt=W.fog,dt=tt.geometry,k=N.isMeshStandardMaterial?W.environment:null,at=(N.isMeshStandardMaterial?i:e).get(N.envMap||k),K=at&&at.mapping===Xu?at.image.height:null,et=E[N.type];N.precision!==null&&(M=l.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const J=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,ct=J!==void 0?J.length:0;let vt=0;dt.morphAttributes.position!==void 0&&(vt=1),dt.morphAttributes.normal!==void 0&&(vt=2),dt.morphAttributes.color!==void 0&&(vt=3);let At,T,H,ht;if(et){const be=Ki[et];At=be.vertexShader,T=be.fragmentShader}else At=N.vertexShader,T=N.fragmentShader,p.update(N),H=p.getVertexShaderID(N),ht=p.getFragmentShaderID(N);const rt=o.getRenderTarget(),St=o.state.buffers.depth.getReversed(),zt=tt.isInstancedMesh===!0,Ct=tt.isBatchedMesh===!0,bt=!!N.map,wt=!!N.matcap,Jt=!!at,G=!!N.aoMap,en=!!N.lightMap,se=!!N.bumpMap,Lt=!!N.normalMap,Tt=!!N.displacementMap,ie=!!N.emissiveMap,kt=!!N.metalnessMap,P=!!N.roughnessMap,C=N.anisotropy>0,ot=N.clearcoat>0,xt=N.dispersion>0,Et=N.iridescence>0,yt=N.sheen>0,Zt=N.transmission>0,Ft=C&&!!N.anisotropyMap,Vt=ot&&!!N.clearcoatMap,ve=ot&&!!N.clearcoatNormalMap,Dt=ot&&!!N.clearcoatRoughnessMap,Wt=Et&&!!N.iridescenceMap,ee=Et&&!!N.iridescenceThicknessMap,ae=yt&&!!N.sheenColorMap,qt=yt&&!!N.sheenRoughnessMap,ge=!!N.specularMap,ue=!!N.specularColorMap,Be=!!N.specularIntensityMap,Y=Zt&&!!N.transmissionMap,Ht=Zt&&!!N.thicknessMap,pt=!!N.gradientMap,Mt=!!N.alphaMap,Gt=N.alphaTest>0,Xt=!!N.alphaHash,ce=!!N.extensions;let Qe=us;N.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const vn={shaderID:et,shaderType:N.type,shaderName:N.name,vertexShader:At,fragmentShader:T,defines:N.defines,customVertexShaderID:H,customFragmentShaderID:ht,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Ct,batchingColor:Ct&&tt._colorsTexture!==null,instancing:zt,instancingColor:zt&&tt.instanceColor!==null,instancingMorph:zt&&tt.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:vo,alphaToCoverage:!!N.alphaToCoverage,map:bt,matcap:wt,envMap:Jt,envMapMode:Jt&&at.mapping,envMapCubeUVHeight:K,aoMap:G,lightMap:en,bumpMap:se,normalMap:Lt,displacementMap:S&&Tt,emissiveMap:ie,normalMapObjectSpace:Lt&&N.normalMapType===hT,normalMapTangentSpace:Lt&&N.normalMapType===gS,metalnessMap:kt,roughnessMap:P,anisotropy:C,anisotropyMap:Ft,clearcoat:ot,clearcoatMap:Vt,clearcoatNormalMap:ve,clearcoatRoughnessMap:Dt,dispersion:xt,iridescence:Et,iridescenceMap:Wt,iridescenceThicknessMap:ee,sheen:yt,sheenColorMap:ae,sheenRoughnessMap:qt,specularMap:ge,specularColorMap:ue,specularIntensityMap:Be,transmission:Zt,transmissionMap:Y,thicknessMap:Ht,gradientMap:pt,opaque:N.transparent===!1&&N.blending===lo&&N.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Gt,alphaHash:Xt,combine:N.combine,mapUv:bt&&A(N.map.channel),aoMapUv:G&&A(N.aoMap.channel),lightMapUv:en&&A(N.lightMap.channel),bumpMapUv:se&&A(N.bumpMap.channel),normalMapUv:Lt&&A(N.normalMap.channel),displacementMapUv:Tt&&A(N.displacementMap.channel),emissiveMapUv:ie&&A(N.emissiveMap.channel),metalnessMapUv:kt&&A(N.metalnessMap.channel),roughnessMapUv:P&&A(N.roughnessMap.channel),anisotropyMapUv:Ft&&A(N.anisotropyMap.channel),clearcoatMapUv:Vt&&A(N.clearcoatMap.channel),clearcoatNormalMapUv:ve&&A(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&A(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&A(N.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&A(N.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&A(N.sheenColorMap.channel),sheenRoughnessMapUv:qt&&A(N.sheenRoughnessMap.channel),specularMapUv:ge&&A(N.specularMap.channel),specularColorMapUv:ue&&A(N.specularColorMap.channel),specularIntensityMapUv:Be&&A(N.specularIntensityMap.channel),transmissionMapUv:Y&&A(N.transmissionMap.channel),thicknessMapUv:Ht&&A(N.thicknessMap.channel),alphaMapUv:Mt&&A(N.alphaMap.channel),vertexTangents:!!dt.attributes.tangent&&(Lt||C),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!dt.attributes.uv&&(bt||Mt),fog:!!mt,useFog:N.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:St,skinning:tt.isSkinnedMesh===!0,morphTargets:dt.morphAttributes.position!==void 0,morphNormals:dt.morphAttributes.normal!==void 0,morphColors:dt.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:bt&&N.map.isVideoTexture===!0&&Ne.getTransfer(N.map.colorSpace)===He,decodeVideoTextureEmissive:ie&&N.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(N.emissiveMap.colorSpace)===He,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Oi,flipSided:N.side===ei,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:ce&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&N.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return vn.vertexUv1s=g.has(1),vn.vertexUv2s=g.has(2),vn.vertexUv3s=g.has(3),g.clear(),vn}function y(N){const R=[];if(N.shaderID?R.push(N.shaderID):(R.push(N.customVertexShaderID),R.push(N.customFragmentShaderID)),N.defines!==void 0)for(const F in N.defines)R.push(F),R.push(N.defines[F]);return N.isRawShaderMaterial===!1&&(U(R,N),O(R,N),R.push(o.outputColorSpace)),R.push(N.customProgramCacheKey),R.join()}function U(N,R){N.push(R.precision),N.push(R.outputColorSpace),N.push(R.envMapMode),N.push(R.envMapCubeUVHeight),N.push(R.mapUv),N.push(R.alphaMapUv),N.push(R.lightMapUv),N.push(R.aoMapUv),N.push(R.bumpMapUv),N.push(R.normalMapUv),N.push(R.displacementMapUv),N.push(R.emissiveMapUv),N.push(R.metalnessMapUv),N.push(R.roughnessMapUv),N.push(R.anisotropyMapUv),N.push(R.clearcoatMapUv),N.push(R.clearcoatNormalMapUv),N.push(R.clearcoatRoughnessMapUv),N.push(R.iridescenceMapUv),N.push(R.iridescenceThicknessMapUv),N.push(R.sheenColorMapUv),N.push(R.sheenRoughnessMapUv),N.push(R.specularMapUv),N.push(R.specularColorMapUv),N.push(R.specularIntensityMapUv),N.push(R.transmissionMapUv),N.push(R.thicknessMapUv),N.push(R.combine),N.push(R.fogExp2),N.push(R.sizeAttenuation),N.push(R.morphTargetsCount),N.push(R.morphAttributeCount),N.push(R.numDirLights),N.push(R.numPointLights),N.push(R.numSpotLights),N.push(R.numSpotLightMaps),N.push(R.numHemiLights),N.push(R.numRectAreaLights),N.push(R.numDirLightShadows),N.push(R.numPointLightShadows),N.push(R.numSpotLightShadows),N.push(R.numSpotLightShadowsWithMaps),N.push(R.numLightProbes),N.push(R.shadowMapType),N.push(R.toneMapping),N.push(R.numClippingPlanes),N.push(R.numClipIntersection),N.push(R.depthPacking)}function O(N,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),N.push(d.mask)}function w(N){const R=E[N.type];let F;if(R){const W=Ki[R];F=ab.clone(W.uniforms)}else F=N.uniforms;return F}function V(N,R){let F;for(let W=0,tt=v.length;W<tt;W++){const mt=v[W];if(mt.cacheKey===R){F=mt,++F.usedTimes;break}}return F===void 0&&(F=new LC(o,R,N,f),v.push(F)),F}function z(N){if(--N.usedTimes===0){const R=v.indexOf(N);v[R]=v[v.length-1],v.pop(),N.destroy()}}function L(N){p.remove(N)}function I(){p.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:w,acquireProgram:V,releaseProgram:z,releaseShaderCache:L,programs:v,dispose:I}}function BC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function FC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Fy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Hy(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,S,M,E,A,x){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:S,material:M,groupOrder:E,renderOrder:m.renderOrder,z:A,group:x},o[e]=y):(y.id=m.id,y.object=m,y.geometry=S,y.material=M,y.groupOrder=E,y.renderOrder=m.renderOrder,y.z=A,y.group=x),e++,y}function d(m,S,M,E,A,x){const y=h(m,S,M,E,A,x);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,S,M,E,A,x){const y=h(m,S,M,E,A,x);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function g(m,S){i.length>1&&i.sort(m||FC),s.length>1&&s.sort(S||Fy),l.length>1&&l.sort(S||Fy)}function v(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:v,sort:g}}function HC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new Hy,o.set(s,[h])):l>=f.length?(h=new Hy,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function GC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new nt,color:new Re};break;case"SpotLight":i={position:new nt,direction:new nt,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=i,i}}}function VC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let XC=0;function kC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function YC(o){const e=new GC,i=VC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new nt);const l=new nt,f=new Ke,h=new Ke;function d(g){let v=0,m=0,S=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let M=0,E=0,A=0,x=0,y=0,U=0,O=0,w=0,V=0,z=0,L=0;g.sort(kC);for(let N=0,R=g.length;N<R;N++){const F=g[N],W=F.color,tt=F.intensity,mt=F.distance,dt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=W.r*tt,m+=W.g*tt,S+=W.b*tt;else if(F.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(F.sh.coefficients[k],tt);L++}else if(F.isDirectionalLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const at=F.shadow,K=i.get(F);K.shadowIntensity=at.intensity,K.shadowBias=at.bias,K.shadowNormalBias=at.normalBias,K.shadowRadius=at.radius,K.shadowMapSize=at.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=dt,s.directionalShadowMatrix[M]=F.shadow.matrix,U++}s.directional[M]=k,M++}else if(F.isSpotLight){const k=e.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(W).multiplyScalar(tt),k.distance=mt,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,s.spot[A]=k;const at=F.shadow;if(F.map&&(s.spotLightMap[V]=F.map,V++,at.updateMatrices(F),F.castShadow&&z++),s.spotLightMatrix[A]=at.matrix,F.castShadow){const K=i.get(F);K.shadowIntensity=at.intensity,K.shadowBias=at.bias,K.shadowNormalBias=at.normalBias,K.shadowRadius=at.radius,K.shadowMapSize=at.mapSize,s.spotShadow[A]=K,s.spotShadowMap[A]=dt,w++}A++}else if(F.isRectAreaLight){const k=e.get(F);k.color.copy(W).multiplyScalar(tt),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),s.rectArea[x]=k,x++}else if(F.isPointLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const at=F.shadow,K=i.get(F);K.shadowIntensity=at.intensity,K.shadowBias=at.bias,K.shadowNormalBias=at.normalBias,K.shadowRadius=at.radius,K.shadowMapSize=at.mapSize,K.shadowCameraNear=at.camera.near,K.shadowCameraFar=at.camera.far,s.pointShadow[E]=K,s.pointShadowMap[E]=dt,s.pointShadowMatrix[E]=F.shadow.matrix,O++}s.point[E]=k,E++}else if(F.isHemisphereLight){const k=e.get(F);k.skyColor.copy(F.color).multiplyScalar(tt),k.groundColor.copy(F.groundColor).multiplyScalar(tt),s.hemi[y]=k,y++}}x>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=S;const I=s.hash;(I.directionalLength!==M||I.pointLength!==E||I.spotLength!==A||I.rectAreaLength!==x||I.hemiLength!==y||I.numDirectionalShadows!==U||I.numPointShadows!==O||I.numSpotShadows!==w||I.numSpotMaps!==V||I.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=x,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=w+V-z,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=L,I.directionalLength=M,I.pointLength=E,I.spotLength=A,I.rectAreaLength=x,I.hemiLength=y,I.numDirectionalShadows=U,I.numPointShadows=O,I.numSpotShadows=w,I.numSpotMaps=V,I.numLightProbes=L,s.version=XC++)}function p(g,v){let m=0,S=0,M=0,E=0,A=0;const x=v.matrixWorldInverse;for(let y=0,U=g.length;y<U;y++){const O=g[y];if(O.isDirectionalLight){const w=s.directional[m];w.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(x),m++}else if(O.isSpotLight){const w=s.spot[M];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(x),M++}else if(O.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(x),h.identity(),f.copy(O.matrixWorld),f.premultiply(x),h.extractRotation(f),w.halfWidth.set(O.width*.5,0,0),w.halfHeight.set(0,O.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),E++}else if(O.isPointLight){const w=s.point[S];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(x),S++}else if(O.isHemisphereLight){const w=s.hemi[A];w.direction.setFromMatrixPosition(O.matrixWorld),w.direction.transformDirection(x),A++}}}return{setup:d,setupView:p,state:s}}function Gy(o){const e=new YC(o),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function qC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Gy(o),e.set(l,[d])):f>=h.length?(d=new Gy(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const WC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jC=`uniform sampler2D shadow_pass;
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
}`;function ZC(o,e,i){let s=new lm;const l=new le,f=new le,h=new sn,d=new _b({depthPacking:fT}),p=new vb,g={},v=i.maxTextureSize,m={[fs]:ei,[ei]:fs,[Oi]:Oi},S=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:WC,fragmentShader:jC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const E=new jn;E.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Pn(E,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nS;let y=this.type;this.render=function(z,L,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||z.length===0)return;const N=o.getRenderTarget(),R=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),W=o.state;W.setBlending(cs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const tt=y!==Ma&&this.type===Ma,mt=y===Ma&&this.type!==Ma;for(let dt=0,k=z.length;dt<k;dt++){const at=z[dt],K=at.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const et=K.getFrameExtents();if(l.multiply(et),f.copy(K.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/et.x),l.x=f.x*et.x,K.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/et.y),l.y=f.y*et.y,K.mapSize.y=f.y)),K.map===null||tt===!0||mt===!0){const ct=this.type!==Ma?{minFilter:zi,magFilter:zi}:{};K.map!==null&&K.map.dispose(),K.map=new Qs(l.x,l.y,ct),K.map.texture.name=at.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const J=K.getViewportCount();for(let ct=0;ct<J;ct++){const vt=K.getViewport(ct);h.set(f.x*vt.x,f.y*vt.y,f.x*vt.z,f.y*vt.w),W.viewport(h),K.updateMatrices(at,ct),s=K.getFrustum(),w(L,I,K.camera,at,this.type)}K.isPointLightShadow!==!0&&this.type===Ma&&U(K,I),K.needsUpdate=!1}y=this.type,x.needsUpdate=!1,o.setRenderTarget(N,R,F)};function U(z,L){const I=e.update(A);S.defines.VSM_SAMPLES!==z.blurSamples&&(S.defines.VSM_SAMPLES=z.blurSamples,M.defines.VSM_SAMPLES=z.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Qs(l.x,l.y)),S.uniforms.shadow_pass.value=z.map.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(L,null,I,S,A,null),M.uniforms.shadow_pass.value=z.mapPass.texture,M.uniforms.resolution.value=z.mapSize,M.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(L,null,I,M,A,null)}function O(z,L,I,N){let R=null;const F=I.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(F!==void 0)R=F;else if(R=I.isPointLight===!0?p:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const W=R.uuid,tt=L.uuid;let mt=g[W];mt===void 0&&(mt={},g[W]=mt);let dt=mt[tt];dt===void 0&&(dt=R.clone(),mt[tt]=dt,L.addEventListener("dispose",V)),R=dt}if(R.visible=L.visible,R.wireframe=L.wireframe,N===Ma?R.side=L.shadowSide!==null?L.shadowSide:L.side:R.side=L.shadowSide!==null?L.shadowSide:m[L.side],R.alphaMap=L.alphaMap,R.alphaTest=L.alphaTest,R.map=L.map,R.clipShadows=L.clipShadows,R.clippingPlanes=L.clippingPlanes,R.clipIntersection=L.clipIntersection,R.displacementMap=L.displacementMap,R.displacementScale=L.displacementScale,R.displacementBias=L.displacementBias,R.wireframeLinewidth=L.wireframeLinewidth,R.linewidth=L.linewidth,I.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const W=o.properties.get(R);W.light=I}return R}function w(z,L,I,N,R){if(z.visible===!1)return;if(z.layers.test(L.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&R===Ma)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,z.matrixWorld);const tt=e.update(z),mt=z.material;if(Array.isArray(mt)){const dt=tt.groups;for(let k=0,at=dt.length;k<at;k++){const K=dt[k],et=mt[K.materialIndex];if(et&&et.visible){const J=O(z,et,N,R);z.onBeforeShadow(o,z,L,I,tt,J,K),o.renderBufferDirect(I,null,tt,J,z,K),z.onAfterShadow(o,z,L,I,tt,J,K)}}}else if(mt.visible){const dt=O(z,mt,N,R);z.onBeforeShadow(o,z,L,I,tt,dt,null),o.renderBufferDirect(I,null,tt,dt,z,null),z.onAfterShadow(o,z,L,I,tt,dt,null)}}const W=z.children;for(let tt=0,mt=W.length;tt<mt;tt++)w(W[tt],L,I,N,R)}function V(z){z.target.removeEventListener("dispose",V);for(const I in g){const N=g[I],R=z.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}const KC={[op]:lp,[cp]:hp,[up]:dp,[ho]:fp,[lp]:op,[hp]:cp,[dp]:up,[fp]:ho};function QC(o,e){function i(){let Y=!1;const Ht=new sn;let pt=null;const Mt=new sn(0,0,0,0);return{setMask:function(Gt){pt!==Gt&&!Y&&(o.colorMask(Gt,Gt,Gt,Gt),pt=Gt)},setLocked:function(Gt){Y=Gt},setClear:function(Gt,Xt,ce,Qe,vn){vn===!0&&(Gt*=Qe,Xt*=Qe,ce*=Qe),Ht.set(Gt,Xt,ce,Qe),Mt.equals(Ht)===!1&&(o.clearColor(Gt,Xt,ce,Qe),Mt.copy(Ht))},reset:function(){Y=!1,pt=null,Mt.set(-1,0,0,0)}}}function s(){let Y=!1,Ht=!1,pt=null,Mt=null,Gt=null;return{setReversed:function(Xt){if(Ht!==Xt){const ce=e.get("EXT_clip_control");Ht?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);const Qe=Gt;Gt=null,this.setClear(Qe)}Ht=Xt},getReversed:function(){return Ht},setTest:function(Xt){Xt?rt(o.DEPTH_TEST):St(o.DEPTH_TEST)},setMask:function(Xt){pt!==Xt&&!Y&&(o.depthMask(Xt),pt=Xt)},setFunc:function(Xt){if(Ht&&(Xt=KC[Xt]),Mt!==Xt){switch(Xt){case op:o.depthFunc(o.NEVER);break;case lp:o.depthFunc(o.ALWAYS);break;case cp:o.depthFunc(o.LESS);break;case ho:o.depthFunc(o.LEQUAL);break;case up:o.depthFunc(o.EQUAL);break;case fp:o.depthFunc(o.GEQUAL);break;case hp:o.depthFunc(o.GREATER);break;case dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Mt=Xt}},setLocked:function(Xt){Y=Xt},setClear:function(Xt){Gt!==Xt&&(Ht&&(Xt=1-Xt),o.clearDepth(Xt),Gt=Xt)},reset:function(){Y=!1,pt=null,Mt=null,Gt=null,Ht=!1}}}function l(){let Y=!1,Ht=null,pt=null,Mt=null,Gt=null,Xt=null,ce=null,Qe=null,vn=null;return{setTest:function(be){Y||(be?rt(o.STENCIL_TEST):St(o.STENCIL_TEST))},setMask:function(be){Ht!==be&&!Y&&(o.stencilMask(be),Ht=be)},setFunc:function(be,je,yn){(pt!==be||Mt!==je||Gt!==yn)&&(o.stencilFunc(be,je,yn),pt=be,Mt=je,Gt=yn)},setOp:function(be,je,yn){(Xt!==be||ce!==je||Qe!==yn)&&(o.stencilOp(be,je,yn),Xt=be,ce=je,Qe=yn)},setLocked:function(be){Y=be},setClear:function(be){vn!==be&&(o.clearStencil(be),vn=be)},reset:function(){Y=!1,Ht=null,pt=null,Mt=null,Gt=null,Xt=null,ce=null,Qe=null,vn=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,g=new WeakMap;let v={},m={},S=new WeakMap,M=[],E=null,A=!1,x=null,y=null,U=null,O=null,w=null,V=null,z=null,L=new Re(0,0,0),I=0,N=!1,R=null,F=null,W=null,tt=null,mt=null;const dt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,at=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=at>=1):K.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=at>=2);let et=null,J={};const ct=o.getParameter(o.SCISSOR_BOX),vt=o.getParameter(o.VIEWPORT),At=new sn().fromArray(ct),T=new sn().fromArray(vt);function H(Y,Ht,pt,Mt){const Gt=new Uint8Array(4),Xt=o.createTexture();o.bindTexture(Y,Xt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ce=0;ce<pt;ce++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(Ht,0,o.RGBA,1,1,Mt,0,o.RGBA,o.UNSIGNED_BYTE,Gt):o.texImage2D(Ht+ce,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Gt);return Xt}const ht={};ht[o.TEXTURE_2D]=H(o.TEXTURE_2D,o.TEXTURE_2D,1),ht[o.TEXTURE_CUBE_MAP]=H(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[o.TEXTURE_2D_ARRAY]=H(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ht[o.TEXTURE_3D]=H(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),rt(o.DEPTH_TEST),h.setFunc(ho),se(!1),Lt(Ov),rt(o.CULL_FACE),G(cs);function rt(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function St(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function zt(Y,Ht){return m[Y]!==Ht?(o.bindFramebuffer(Y,Ht),m[Y]=Ht,Y===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ht),Y===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ht),!0):!1}function Ct(Y,Ht){let pt=M,Mt=!1;if(Y){pt=S.get(Ht),pt===void 0&&(pt=[],S.set(Ht,pt));const Gt=Y.textures;if(pt.length!==Gt.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let Xt=0,ce=Gt.length;Xt<ce;Xt++)pt[Xt]=o.COLOR_ATTACHMENT0+Xt;pt.length=Gt.length,Mt=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,Mt=!0);Mt&&o.drawBuffers(pt)}function bt(Y){return E!==Y?(o.useProgram(Y),E=Y,!0):!1}const wt={[Ys]:o.FUNC_ADD,[BE]:o.FUNC_SUBTRACT,[FE]:o.FUNC_REVERSE_SUBTRACT};wt[HE]=o.MIN,wt[GE]=o.MAX;const Jt={[VE]:o.ZERO,[XE]:o.ONE,[kE]:o.SRC_COLOR,[sp]:o.SRC_ALPHA,[KE]:o.SRC_ALPHA_SATURATE,[jE]:o.DST_COLOR,[qE]:o.DST_ALPHA,[YE]:o.ONE_MINUS_SRC_COLOR,[rp]:o.ONE_MINUS_SRC_ALPHA,[ZE]:o.ONE_MINUS_DST_COLOR,[WE]:o.ONE_MINUS_DST_ALPHA,[QE]:o.CONSTANT_COLOR,[JE]:o.ONE_MINUS_CONSTANT_COLOR,[$E]:o.CONSTANT_ALPHA,[tT]:o.ONE_MINUS_CONSTANT_ALPHA};function G(Y,Ht,pt,Mt,Gt,Xt,ce,Qe,vn,be){if(Y===cs){A===!0&&(St(o.BLEND),A=!1);return}if(A===!1&&(rt(o.BLEND),A=!0),Y!==zE){if(Y!==x||be!==N){if((y!==Ys||w!==Ys)&&(o.blendEquation(o.FUNC_ADD),y=Ys,w=Ys),be)switch(Y){case lo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Pv:o.blendFunc(o.ONE,o.ONE);break;case Iv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case lo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Pv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Iv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}U=null,O=null,V=null,z=null,L.set(0,0,0),I=0,x=Y,N=be}return}Gt=Gt||Ht,Xt=Xt||pt,ce=ce||Mt,(Ht!==y||Gt!==w)&&(o.blendEquationSeparate(wt[Ht],wt[Gt]),y=Ht,w=Gt),(pt!==U||Mt!==O||Xt!==V||ce!==z)&&(o.blendFuncSeparate(Jt[pt],Jt[Mt],Jt[Xt],Jt[ce]),U=pt,O=Mt,V=Xt,z=ce),(Qe.equals(L)===!1||vn!==I)&&(o.blendColor(Qe.r,Qe.g,Qe.b,vn),L.copy(Qe),I=vn),x=Y,N=!1}function en(Y,Ht){Y.side===Oi?St(o.CULL_FACE):rt(o.CULL_FACE);let pt=Y.side===ei;Ht&&(pt=!pt),se(pt),Y.blending===lo&&Y.transparent===!1?G(cs):G(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),f.setMask(Y.colorWrite);const Mt=Y.stencilWrite;d.setTest(Mt),Mt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ie(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):St(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(Y){R!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),R=Y)}function Lt(Y){Y!==OE?(rt(o.CULL_FACE),Y!==F&&(Y===Ov?o.cullFace(o.BACK):Y===PE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):St(o.CULL_FACE),F=Y}function Tt(Y){Y!==W&&(k&&o.lineWidth(Y),W=Y)}function ie(Y,Ht,pt){Y?(rt(o.POLYGON_OFFSET_FILL),(tt!==Ht||mt!==pt)&&(o.polygonOffset(Ht,pt),tt=Ht,mt=pt)):St(o.POLYGON_OFFSET_FILL)}function kt(Y){Y?rt(o.SCISSOR_TEST):St(o.SCISSOR_TEST)}function P(Y){Y===void 0&&(Y=o.TEXTURE0+dt-1),et!==Y&&(o.activeTexture(Y),et=Y)}function C(Y,Ht,pt){pt===void 0&&(et===null?pt=o.TEXTURE0+dt-1:pt=et);let Mt=J[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},J[pt]=Mt),(Mt.type!==Y||Mt.texture!==Ht)&&(et!==pt&&(o.activeTexture(pt),et=pt),o.bindTexture(Y,Ht||ht[Y]),Mt.type=Y,Mt.texture=Ht)}function ot(){const Y=J[et];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function xt(){try{o.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(){try{o.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{o.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Zt(){try{o.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ft(){try{o.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{o.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{o.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Wt(){try{o.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{o.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(Y){At.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),At.copy(Y))}function qt(Y){T.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),T.copy(Y))}function ge(Y,Ht){let pt=g.get(Ht);pt===void 0&&(pt=new WeakMap,g.set(Ht,pt));let Mt=pt.get(Y);Mt===void 0&&(Mt=o.getUniformBlockIndex(Ht,Y.name),pt.set(Y,Mt))}function ue(Y,Ht){const Mt=g.get(Ht).get(Y);p.get(Ht)!==Mt&&(o.uniformBlockBinding(Ht,Mt,Y.__bindingPointIndex),p.set(Ht,Mt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},et=null,J={},m={},S=new WeakMap,M=[],E=null,A=!1,x=null,y=null,U=null,O=null,w=null,V=null,z=null,L=new Re(0,0,0),I=0,N=!1,R=null,F=null,W=null,tt=null,mt=null,At.set(0,0,o.canvas.width,o.canvas.height),T.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:rt,disable:St,bindFramebuffer:zt,drawBuffers:Ct,useProgram:bt,setBlending:G,setMaterial:en,setFlipSided:se,setCullFace:Lt,setLineWidth:Tt,setPolygonOffset:ie,setScissorTest:kt,activeTexture:P,bindTexture:C,unbindTexture:ot,compressedTexImage2D:xt,compressedTexImage3D:Et,texImage2D:Wt,texImage3D:ee,updateUBOMapping:ge,uniformBlockBinding:ue,texStorage2D:ve,texStorage3D:Dt,texSubImage2D:yt,texSubImage3D:Zt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Vt,scissor:ae,viewport:qt,reset:Be}}function JC(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new le,v=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,C){return M?new OffscreenCanvas(P,C):Bu("canvas")}function A(P,C,ot){let xt=1;const Et=kt(P);if((Et.width>ot||Et.height>ot)&&(xt=ot/Math.max(Et.width,Et.height)),xt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const yt=Math.floor(xt*Et.width),Zt=Math.floor(xt*Et.height);m===void 0&&(m=E(yt,Zt));const Ft=C?E(yt,Zt):m;return Ft.width=yt,Ft.height=Zt,Ft.getContext("2d").drawImage(P,0,0,yt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+yt+"x"+Zt+")."),Ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(P,C,ot,xt,Et=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt=C;if(C===o.RED&&(ot===o.FLOAT&&(yt=o.R32F),ot===o.HALF_FLOAT&&(yt=o.R16F),ot===o.UNSIGNED_BYTE&&(yt=o.R8)),C===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.R8UI),ot===o.UNSIGNED_SHORT&&(yt=o.R16UI),ot===o.UNSIGNED_INT&&(yt=o.R32UI),ot===o.BYTE&&(yt=o.R8I),ot===o.SHORT&&(yt=o.R16I),ot===o.INT&&(yt=o.R32I)),C===o.RG&&(ot===o.FLOAT&&(yt=o.RG32F),ot===o.HALF_FLOAT&&(yt=o.RG16F),ot===o.UNSIGNED_BYTE&&(yt=o.RG8)),C===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RG16UI),ot===o.UNSIGNED_INT&&(yt=o.RG32UI),ot===o.BYTE&&(yt=o.RG8I),ot===o.SHORT&&(yt=o.RG16I),ot===o.INT&&(yt=o.RG32I)),C===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RGB16UI),ot===o.UNSIGNED_INT&&(yt=o.RGB32UI),ot===o.BYTE&&(yt=o.RGB8I),ot===o.SHORT&&(yt=o.RGB16I),ot===o.INT&&(yt=o.RGB32I)),C===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(yt=o.RGBA32UI),ot===o.BYTE&&(yt=o.RGBA8I),ot===o.SHORT&&(yt=o.RGBA16I),ot===o.INT&&(yt=o.RGBA32I)),C===o.RGB&&ot===o.UNSIGNED_INT_5_9_9_9_REV&&(yt=o.RGB9_E5),C===o.RGBA){const Zt=Et?Pu:Ne.getTransfer(xt);ot===o.FLOAT&&(yt=o.RGBA32F),ot===o.HALF_FLOAT&&(yt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(yt=Zt===He?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(yt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(yt=o.RGB5_A1)}return(yt===o.R16F||yt===o.R32F||yt===o.RG16F||yt===o.RG32F||yt===o.RGBA16F||yt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),yt}function w(P,C){let ot;return P?C===null||C===Ks||C===go?ot=o.DEPTH24_STENCIL8:C===Ea?ot=o.DEPTH32F_STENCIL8:C===El&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ks||C===go?ot=o.DEPTH_COMPONENT24:C===Ea?ot=o.DEPTH_COMPONENT32F:C===El&&(ot=o.DEPTH_COMPONENT16),ot}function V(P,C){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==zi&&P.minFilter!==Qi?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function z(P){const C=P.target;C.removeEventListener("dispose",z),I(C),C.isVideoTexture&&v.delete(C)}function L(P){const C=P.target;C.removeEventListener("dispose",L),R(C)}function I(P){const C=s.get(P);if(C.__webglInit===void 0)return;const ot=P.source,xt=S.get(ot);if(xt){const Et=xt[C.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&N(P),Object.keys(xt).length===0&&S.delete(ot)}s.remove(P)}function N(P){const C=s.get(P);o.deleteTexture(C.__webglTexture);const ot=P.source,xt=S.get(ot);delete xt[C.__cacheKey],h.memory.textures--}function R(P){const C=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(C.__webglFramebuffer[xt]))for(let Et=0;Et<C.__webglFramebuffer[xt].length;Et++)o.deleteFramebuffer(C.__webglFramebuffer[xt][Et]);else o.deleteFramebuffer(C.__webglFramebuffer[xt]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[xt])}else{if(Array.isArray(C.__webglFramebuffer))for(let xt=0;xt<C.__webglFramebuffer.length;xt++)o.deleteFramebuffer(C.__webglFramebuffer[xt]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let xt=0;xt<C.__webglColorRenderbuffer.length;xt++)C.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[xt]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ot=P.textures;for(let xt=0,Et=ot.length;xt<Et;xt++){const yt=s.get(ot[xt]);yt.__webglTexture&&(o.deleteTexture(yt.__webglTexture),h.memory.textures--),s.remove(ot[xt])}s.remove(P)}let F=0;function W(){F=0}function tt(){const P=F;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),F+=1,P}function mt(P){const C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function dt(P,C){const ot=s.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.version>0&&ot.__version!==P.version){const xt=P.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T(ot,P,C);return}}i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+C)}function k(P,C){const ot=s.get(P);if(P.version>0&&ot.__version!==P.version){T(ot,P,C);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+C)}function at(P,C){const ot=s.get(P);if(P.version>0&&ot.__version!==P.version){T(ot,P,C);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+C)}function K(P,C){const ot=s.get(P);if(P.version>0&&ot.__version!==P.version){H(ot,P,C);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+C)}const et={[gp]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[_p]:o.MIRRORED_REPEAT},J={[zi]:o.NEAREST,[cT]:o.NEAREST_MIPMAP_NEAREST,[nu]:o.NEAREST_MIPMAP_LINEAR,[Qi]:o.LINEAR,[Rd]:o.LINEAR_MIPMAP_NEAREST,[js]:o.LINEAR_MIPMAP_LINEAR},ct={[dT]:o.NEVER,[yT]:o.ALWAYS,[pT]:o.LESS,[_S]:o.LEQUAL,[mT]:o.EQUAL,[vT]:o.GEQUAL,[gT]:o.GREATER,[_T]:o.NOTEQUAL};function vt(P,C){if(C.type===Ea&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Qi||C.magFilter===Rd||C.magFilter===nu||C.magFilter===js||C.minFilter===Qi||C.minFilter===Rd||C.minFilter===nu||C.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,et[C.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,et[C.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,et[C.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,J[C.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,J[C.minFilter]),C.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,ct[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zi||C.minFilter!==nu&&C.minFilter!==js||C.type===Ea&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,l.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function At(P,C){let ot=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",z));const xt=C.source;let Et=S.get(xt);Et===void 0&&(Et={},S.set(xt,Et));const yt=mt(C);if(yt!==P.__cacheKey){Et[yt]===void 0&&(Et[yt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Et[yt].usedTimes++;const Zt=Et[P.__cacheKey];Zt!==void 0&&(Et[P.__cacheKey].usedTimes--,Zt.usedTimes===0&&N(C)),P.__cacheKey=yt,P.__webglTexture=Et[yt].texture}return ot}function T(P,C,ot){let xt=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(xt=o.TEXTURE_3D);const Et=At(P,C),yt=C.source;i.bindTexture(xt,P.__webglTexture,o.TEXTURE0+ot);const Zt=s.get(yt);if(yt.version!==Zt.__version||Et===!0){i.activeTexture(o.TEXTURE0+ot);const Ft=Ne.getPrimaries(Ne.workingColorSpace),Vt=C.colorSpace===ls?null:Ne.getPrimaries(C.colorSpace),ve=C.colorSpace===ls||Ft===Vt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Dt=A(C.image,!1,l.maxTextureSize);Dt=ie(C,Dt);const Wt=f.convert(C.format,C.colorSpace),ee=f.convert(C.type);let ae=O(C.internalFormat,Wt,ee,C.colorSpace,C.isVideoTexture);vt(xt,C);let qt;const ge=C.mipmaps,ue=C.isVideoTexture!==!0,Be=Zt.__version===void 0||Et===!0,Y=yt.dataReady,Ht=V(C,Dt);if(C.isDepthTexture)ae=w(C.format===_o,C.type),Be&&(ue?i.texStorage2D(o.TEXTURE_2D,1,ae,Dt.width,Dt.height):i.texImage2D(o.TEXTURE_2D,0,ae,Dt.width,Dt.height,0,Wt,ee,null));else if(C.isDataTexture)if(ge.length>0){ue&&Be&&i.texStorage2D(o.TEXTURE_2D,Ht,ae,ge[0].width,ge[0].height);for(let pt=0,Mt=ge.length;pt<Mt;pt++)qt=ge[pt],ue?Y&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,qt.width,qt.height,Wt,ee,qt.data):i.texImage2D(o.TEXTURE_2D,pt,ae,qt.width,qt.height,0,Wt,ee,qt.data);C.generateMipmaps=!1}else ue?(Be&&i.texStorage2D(o.TEXTURE_2D,Ht,ae,Dt.width,Dt.height),Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt.width,Dt.height,Wt,ee,Dt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,Dt.width,Dt.height,0,Wt,ee,Dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ue&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ht,ae,ge[0].width,ge[0].height,Dt.depth);for(let pt=0,Mt=ge.length;pt<Mt;pt++)if(qt=ge[pt],C.format!==Ii)if(Wt!==null)if(ue){if(Y)if(C.layerUpdates.size>0){const Gt=_y(qt.width,qt.height,C.format,C.type);for(const Xt of C.layerUpdates){const ce=qt.data.subarray(Xt*Gt/qt.data.BYTES_PER_ELEMENT,(Xt+1)*Gt/qt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,Xt,qt.width,qt.height,1,Wt,ce)}C.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,qt.width,qt.height,Dt.depth,Wt,qt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,pt,ae,qt.width,qt.height,Dt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Y&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,qt.width,qt.height,Dt.depth,Wt,ee,qt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,pt,ae,qt.width,qt.height,Dt.depth,0,Wt,ee,qt.data)}else{ue&&Be&&i.texStorage2D(o.TEXTURE_2D,Ht,ae,ge[0].width,ge[0].height);for(let pt=0,Mt=ge.length;pt<Mt;pt++)qt=ge[pt],C.format!==Ii?Wt!==null?ue?Y&&i.compressedTexSubImage2D(o.TEXTURE_2D,pt,0,0,qt.width,qt.height,Wt,qt.data):i.compressedTexImage2D(o.TEXTURE_2D,pt,ae,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Y&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,qt.width,qt.height,Wt,ee,qt.data):i.texImage2D(o.TEXTURE_2D,pt,ae,qt.width,qt.height,0,Wt,ee,qt.data)}else if(C.isDataArrayTexture)if(ue){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ht,ae,Dt.width,Dt.height,Dt.depth),Y)if(C.layerUpdates.size>0){const pt=_y(Dt.width,Dt.height,C.format,C.type);for(const Mt of C.layerUpdates){const Gt=Dt.data.subarray(Mt*pt/Dt.data.BYTES_PER_ELEMENT,(Mt+1)*pt/Dt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Mt,Dt.width,Dt.height,1,Wt,ee,Gt)}C.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Dt.width,Dt.height,Dt.depth,Wt,ee,Dt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,Dt.width,Dt.height,Dt.depth,0,Wt,ee,Dt.data);else if(C.isData3DTexture)ue?(Be&&i.texStorage3D(o.TEXTURE_3D,Ht,ae,Dt.width,Dt.height,Dt.depth),Y&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Dt.width,Dt.height,Dt.depth,Wt,ee,Dt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,Dt.width,Dt.height,Dt.depth,0,Wt,ee,Dt.data);else if(C.isFramebufferTexture){if(Be)if(ue)i.texStorage2D(o.TEXTURE_2D,Ht,ae,Dt.width,Dt.height);else{let pt=Dt.width,Mt=Dt.height;for(let Gt=0;Gt<Ht;Gt++)i.texImage2D(o.TEXTURE_2D,Gt,ae,pt,Mt,0,Wt,ee,null),pt>>=1,Mt>>=1}}else if(ge.length>0){if(ue&&Be){const pt=kt(ge[0]);i.texStorage2D(o.TEXTURE_2D,Ht,ae,pt.width,pt.height)}for(let pt=0,Mt=ge.length;pt<Mt;pt++)qt=ge[pt],ue?Y&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,Wt,ee,qt):i.texImage2D(o.TEXTURE_2D,pt,ae,Wt,ee,qt);C.generateMipmaps=!1}else if(ue){if(Be){const pt=kt(Dt);i.texStorage2D(o.TEXTURE_2D,Ht,ae,pt.width,pt.height)}Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Wt,ee,Dt)}else i.texImage2D(o.TEXTURE_2D,0,ae,Wt,ee,Dt);x(C)&&y(xt),Zt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function H(P,C,ot){if(C.image.length!==6)return;const xt=At(P,C),Et=C.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+ot);const yt=s.get(Et);if(Et.version!==yt.__version||xt===!0){i.activeTexture(o.TEXTURE0+ot);const Zt=Ne.getPrimaries(Ne.workingColorSpace),Ft=C.colorSpace===ls?null:Ne.getPrimaries(C.colorSpace),Vt=C.colorSpace===ls||Zt===Ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const ve=C.isCompressedTexture||C.image[0].isCompressedTexture,Dt=C.image[0]&&C.image[0].isDataTexture,Wt=[];for(let Mt=0;Mt<6;Mt++)!ve&&!Dt?Wt[Mt]=A(C.image[Mt],!0,l.maxCubemapSize):Wt[Mt]=Dt?C.image[Mt].image:C.image[Mt],Wt[Mt]=ie(C,Wt[Mt]);const ee=Wt[0],ae=f.convert(C.format,C.colorSpace),qt=f.convert(C.type),ge=O(C.internalFormat,ae,qt,C.colorSpace),ue=C.isVideoTexture!==!0,Be=yt.__version===void 0||xt===!0,Y=Et.dataReady;let Ht=V(C,ee);vt(o.TEXTURE_CUBE_MAP,C);let pt;if(ve){ue&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ht,ge,ee.width,ee.height);for(let Mt=0;Mt<6;Mt++){pt=Wt[Mt].mipmaps;for(let Gt=0;Gt<pt.length;Gt++){const Xt=pt[Gt];C.format!==Ii?ae!==null?ue?Y&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt,0,0,Xt.width,Xt.height,ae,Xt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt,ge,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt,0,0,Xt.width,Xt.height,ae,qt,Xt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt,ge,Xt.width,Xt.height,0,ae,qt,Xt.data)}}}else{if(pt=C.mipmaps,ue&&Be){pt.length>0&&Ht++;const Mt=kt(Wt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ht,ge,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Dt){ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Wt[Mt].width,Wt[Mt].height,ae,qt,Wt[Mt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ge,Wt[Mt].width,Wt[Mt].height,0,ae,qt,Wt[Mt].data);for(let Gt=0;Gt<pt.length;Gt++){const ce=pt[Gt].image[Mt].image;ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt+1,0,0,ce.width,ce.height,ae,qt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt+1,ge,ce.width,ce.height,0,ae,qt,ce.data)}}else{ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ae,qt,Wt[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ge,ae,qt,Wt[Mt]);for(let Gt=0;Gt<pt.length;Gt++){const Xt=pt[Gt];ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt+1,0,0,ae,qt,Xt.image[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt+1,ge,ae,qt,Xt.image[Mt])}}}x(C)&&y(o.TEXTURE_CUBE_MAP),yt.__version=Et.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function ht(P,C,ot,xt,Et,yt){const Zt=f.convert(ot.format,ot.colorSpace),Ft=f.convert(ot.type),Vt=O(ot.internalFormat,Zt,Ft,ot.colorSpace),ve=s.get(C),Dt=s.get(ot);if(Dt.__renderTarget=C,!ve.__hasExternalTextures){const Wt=Math.max(1,C.width>>yt),ee=Math.max(1,C.height>>yt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,yt,Vt,Wt,ee,C.depth,0,Zt,Ft,null):i.texImage2D(Et,yt,Vt,Wt,ee,0,Zt,Ft,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Lt(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,Et,Dt.__webglTexture,0,se(C)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,Et,Dt.__webglTexture,yt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function rt(P,C,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,P),C.depthBuffer){const xt=C.depthTexture,Et=xt&&xt.isDepthTexture?xt.type:null,yt=w(C.stencilBuffer,Et),Zt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ft=se(C);Lt(C)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ft,yt,C.width,C.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ft,yt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,yt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,P)}else{const xt=C.textures;for(let Et=0;Et<xt.length;Et++){const yt=xt[Et],Zt=f.convert(yt.format,yt.colorSpace),Ft=f.convert(yt.type),Vt=O(yt.internalFormat,Zt,Ft,yt.colorSpace),ve=se(C);ot&&Lt(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,Vt,C.width,C.height):Lt(C)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,Vt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Vt,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function St(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=s.get(C.depthTexture);xt.__renderTarget=C,(!xt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),dt(C.depthTexture,0);const Et=xt.__webglTexture,yt=se(C);if(C.depthTexture.format===co)Lt(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(C.depthTexture.format===_o)Lt(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function zt(P){const C=s.get(P),ot=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){const xt=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),xt){const Et=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,xt.removeEventListener("dispose",Et)};xt.addEventListener("dispose",Et),C.__depthDisposeCallback=Et}C.__boundDepthTexture=xt}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");St(C.__webglFramebuffer,P)}else if(ot){C.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[xt]),C.__webglDepthbuffer[xt]===void 0)C.__webglDepthbuffer[xt]=o.createRenderbuffer(),rt(C.__webglDepthbuffer[xt],P,!1);else{const Et=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,yt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),rt(C.__webglDepthbuffer,P,!1);else{const xt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Et)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(P,C,ot){const xt=s.get(P);C!==void 0&&ht(xt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&zt(P)}function bt(P){const C=P.texture,ot=s.get(P),xt=s.get(C);P.addEventListener("dispose",L);const Et=P.textures,yt=P.isWebGLCubeRenderTarget===!0,Zt=Et.length>1;if(Zt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=C.version,h.memory.textures++),yt){ot.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer[Ft]=[];for(let Vt=0;Vt<C.mipmaps.length;Vt++)ot.__webglFramebuffer[Ft][Vt]=o.createFramebuffer()}else ot.__webglFramebuffer[Ft]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Ft=0;Ft<C.mipmaps.length;Ft++)ot.__webglFramebuffer[Ft]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let Ft=0,Vt=Et.length;Ft<Vt;Ft++){const ve=s.get(Et[Ft]);ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Lt(P)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Ft=0;Ft<Et.length;Ft++){const Vt=Et[Ft];ot.__webglColorRenderbuffer[Ft]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[Ft]);const ve=f.convert(Vt.format,Vt.colorSpace),Dt=f.convert(Vt.type),Wt=O(Vt.internalFormat,ve,Dt,Vt.colorSpace,P.isXRRenderTarget===!0),ee=se(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Wt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,ot.__webglColorRenderbuffer[Ft])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),rt(ot.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(yt){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),vt(o.TEXTURE_CUBE_MAP,C);for(let Ft=0;Ft<6;Ft++)if(C.mipmaps&&C.mipmaps.length>0)for(let Vt=0;Vt<C.mipmaps.length;Vt++)ht(ot.__webglFramebuffer[Ft][Vt],P,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Vt);else ht(ot.__webglFramebuffer[Ft],P,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);x(C)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let Ft=0,Vt=Et.length;Ft<Vt;Ft++){const ve=Et[Ft],Dt=s.get(ve);i.bindTexture(o.TEXTURE_2D,Dt.__webglTexture),vt(o.TEXTURE_2D,ve),ht(ot.__webglFramebuffer,P,ve,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,0),x(ve)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Ft=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ft=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ft,xt.__webglTexture),vt(Ft,C),C.mipmaps&&C.mipmaps.length>0)for(let Vt=0;Vt<C.mipmaps.length;Vt++)ht(ot.__webglFramebuffer[Vt],P,C,o.COLOR_ATTACHMENT0,Ft,Vt);else ht(ot.__webglFramebuffer,P,C,o.COLOR_ATTACHMENT0,Ft,0);x(C)&&y(Ft),i.unbindTexture()}P.depthBuffer&&zt(P)}function wt(P){const C=P.textures;for(let ot=0,xt=C.length;ot<xt;ot++){const Et=C[ot];if(x(Et)){const yt=U(P),Zt=s.get(Et).__webglTexture;i.bindTexture(yt,Zt),y(yt),i.unbindTexture()}}}const Jt=[],G=[];function en(P){if(P.samples>0){if(Lt(P)===!1){const C=P.textures,ot=P.width,xt=P.height;let Et=o.COLOR_BUFFER_BIT;const yt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=s.get(P),Ft=C.length>1;if(Ft)for(let Vt=0;Vt<C.length;Vt++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Vt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Vt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Vt=0;Vt<C.length;Vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Ft){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Vt]);const ve=s.get(C[Vt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,ot,xt,0,0,ot,xt,Et,o.NEAREST),p===!0&&(Jt.length=0,G.length=0,Jt.push(o.COLOR_ATTACHMENT0+Vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Jt.push(yt),G.push(yt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Jt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ft)for(let Vt=0;Vt<C.length;Vt++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Vt,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Vt]);const ve=s.get(C[Vt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Vt,o.TEXTURE_2D,ve,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const C=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function se(P){return Math.min(l.maxSamples,P.samples)}function Lt(P){const C=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Tt(P){const C=h.render.frame;v.get(P)!==C&&(v.set(P,C),P.update())}function ie(P,C){const ot=P.colorSpace,xt=P.format,Et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ot!==vo&&ot!==ls&&(Ne.getTransfer(ot)===He?(xt!==Ii||Et!==Aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),C}function kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(g.width=P.naturalWidth||P.width,g.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(g.width=P.displayWidth,g.height=P.displayHeight):(g.width=P.width,g.height=P.height),g}this.allocateTextureUnit=tt,this.resetTextureUnits=W,this.setTexture2D=dt,this.setTexture2DArray=k,this.setTexture3D=at,this.setTextureCube=K,this.rebindTextures=Ct,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Lt}function $C(o,e){function i(s,l=ls){let f;const h=Ne.getTransfer(l);if(s===Aa)return o.UNSIGNED_BYTE;if(s===tm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===em)return o.UNSIGNED_SHORT_5_5_5_1;if(s===lS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===rS)return o.BYTE;if(s===oS)return o.SHORT;if(s===El)return o.UNSIGNED_SHORT;if(s===$p)return o.INT;if(s===Ks)return o.UNSIGNED_INT;if(s===Ea)return o.FLOAT;if(s===Cl)return o.HALF_FLOAT;if(s===cS)return o.ALPHA;if(s===uS)return o.RGB;if(s===Ii)return o.RGBA;if(s===fS)return o.LUMINANCE;if(s===hS)return o.LUMINANCE_ALPHA;if(s===co)return o.DEPTH_COMPONENT;if(s===_o)return o.DEPTH_STENCIL;if(s===dS)return o.RED;if(s===nm)return o.RED_INTEGER;if(s===pS)return o.RG;if(s===im)return o.RG_INTEGER;if(s===am)return o.RGBA_INTEGER;if(s===wu||s===Du||s===Nu||s===Uu)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===wu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Du)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Nu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Uu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===wu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Du)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Nu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Uu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===vp||s===yp||s===Sp||s===xp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===vp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===yp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Sp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===xp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Mp||s===Ep||s===Tp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Mp||s===Ep)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Tp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp||s===Ip||s===zp||s===Bp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===wp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Np)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ip)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===zp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Lu||s===Fp||s===Hp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Lu)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Fp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===mS||s===Gp||s===Vp||s===Xp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Lu)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Gp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Vp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Xp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===go?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`;class n2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Wn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new hs({vertexShader:t2,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Pn(new Yu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i2 extends $s{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,m=null,S=null,M=null,E=null;const A=new n2,x=i.getContextAttributes();let y=null,U=null;const O=[],w=[],V=new le;let z=null;const L=new Ti;L.viewport=new sn;const I=new Ti;I.viewport=new sn;const N=[L,I],R=new Mb;let F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let H=O[T];return H===void 0&&(H=new Wd,O[T]=H),H.getTargetRaySpace()},this.getControllerGrip=function(T){let H=O[T];return H===void 0&&(H=new Wd,O[T]=H),H.getGripSpace()},this.getHand=function(T){let H=O[T];return H===void 0&&(H=new Wd,O[T]=H),H.getHandSpace()};function tt(T){const H=w.indexOf(T.inputSource);if(H===-1)return;const ht=O[H];ht!==void 0&&(ht.update(T.inputSource,T.frame,g||h),ht.dispatchEvent({type:T.type,data:T.inputSource}))}function mt(){l.removeEventListener("select",tt),l.removeEventListener("selectstart",tt),l.removeEventListener("selectend",tt),l.removeEventListener("squeeze",tt),l.removeEventListener("squeezestart",tt),l.removeEventListener("squeezeend",tt),l.removeEventListener("end",mt),l.removeEventListener("inputsourceschange",dt);for(let T=0;T<O.length;T++){const H=w[T];H!==null&&(w[T]=null,O[T].disconnect(H))}F=null,W=null,A.reset(),e.setRenderTarget(y),M=null,S=null,m=null,l=null,U=null,At.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){f=T,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){d=T,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(T){g=T},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(T){if(l=T,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",tt),l.addEventListener("selectstart",tt),l.addEventListener("selectend",tt),l.addEventListener("squeeze",tt),l.addEventListener("squeezestart",tt),l.addEventListener("squeezeend",tt),l.addEventListener("end",mt),l.addEventListener("inputsourceschange",dt),x.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(V),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,rt=null,St=null;x.depth&&(St=x.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ht=x.stencil?_o:co,rt=x.stencil?go:Ks);const zt={colorFormat:i.RGBA8,depthFormat:St,scaleFactor:f};m=new XRWebGLBinding(l,i),S=m.createProjectionLayer(zt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),U=new Qs(S.textureWidth,S.textureHeight,{format:Ii,type:Aa,depthTexture:new CS(S.textureWidth,S.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,ht),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Qs(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),At.setContext(l),At.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function dt(T){for(let H=0;H<T.removed.length;H++){const ht=T.removed[H],rt=w.indexOf(ht);rt>=0&&(w[rt]=null,O[rt].disconnect(ht))}for(let H=0;H<T.added.length;H++){const ht=T.added[H];let rt=w.indexOf(ht);if(rt===-1){for(let zt=0;zt<O.length;zt++)if(zt>=w.length){w.push(ht),rt=zt;break}else if(w[zt]===null){w[zt]=ht,rt=zt;break}if(rt===-1)break}const St=O[rt];St&&St.connect(ht)}}const k=new nt,at=new nt;function K(T,H,ht){k.setFromMatrixPosition(H.matrixWorld),at.setFromMatrixPosition(ht.matrixWorld);const rt=k.distanceTo(at),St=H.projectionMatrix.elements,zt=ht.projectionMatrix.elements,Ct=St[14]/(St[10]-1),bt=St[14]/(St[10]+1),wt=(St[9]+1)/St[5],Jt=(St[9]-1)/St[5],G=(St[8]-1)/St[0],en=(zt[8]+1)/zt[0],se=Ct*G,Lt=Ct*en,Tt=rt/(-G+en),ie=Tt*-G;if(H.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ie),T.translateZ(Tt),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),St[10]===-1)T.projectionMatrix.copy(H.projectionMatrix),T.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const kt=Ct+Tt,P=bt+Tt,C=se-ie,ot=Lt+(rt-ie),xt=wt*bt/P*kt,Et=Jt*bt/P*kt;T.projectionMatrix.makePerspective(C,ot,xt,Et,kt,P),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function et(T,H){H===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(H.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(l===null)return;let H=T.near,ht=T.far;A.texture!==null&&(A.depthNear>0&&(H=A.depthNear),A.depthFar>0&&(ht=A.depthFar)),R.near=I.near=L.near=H,R.far=I.far=L.far=ht,(F!==R.near||W!==R.far)&&(l.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,W=R.far),L.layers.mask=T.layers.mask|2,I.layers.mask=T.layers.mask|4,R.layers.mask=L.layers.mask|I.layers.mask;const rt=T.parent,St=R.cameras;et(R,rt);for(let zt=0;zt<St.length;zt++)et(St[zt],rt);St.length===2?K(R,L,I):R.projectionMatrix.copy(L.projectionMatrix),J(T,R,rt)};function J(T,H,ht){ht===null?T.matrix.copy(H.matrixWorld):(T.matrix.copy(ht.matrixWorld),T.matrix.invert(),T.matrix.multiply(H.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(H.projectionMatrix),T.projectionMatrixInverse.copy(H.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Tl*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(T){p=T,S!==null&&(S.fixedFoveation=T),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=T)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)};let ct=null;function vt(T,H){if(v=H.getViewerPose(g||h),E=H,v!==null){const ht=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let rt=!1;ht.length!==R.cameras.length&&(R.cameras.length=0,rt=!0);for(let Ct=0;Ct<ht.length;Ct++){const bt=ht[Ct];let wt=null;if(M!==null)wt=M.getViewport(bt);else{const G=m.getViewSubImage(S,bt);wt=G.viewport,Ct===0&&(e.setRenderTargetTextures(U,G.colorTexture,S.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(U))}let Jt=N[Ct];Jt===void 0&&(Jt=new Ti,Jt.layers.enable(Ct),Jt.viewport=new sn,N[Ct]=Jt),Jt.matrix.fromArray(bt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(bt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(wt.x,wt.y,wt.width,wt.height),Ct===0&&(R.matrix.copy(Jt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),rt===!0&&R.cameras.push(Jt)}const St=l.enabledFeatures;if(St&&St.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Ct=m.getDepthInformation(ht[0]);Ct&&Ct.isValid&&Ct.texture&&A.init(e,Ct,l.renderState)}}for(let ht=0;ht<O.length;ht++){const rt=w[ht],St=O[ht];rt!==null&&St!==void 0&&St.update(rt,H,g||h)}ct&&ct(T,H),H.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:H}),E=null}const At=new NS;At.setAnimationLoop(vt),this.setAnimationLoop=function(T){ct=T},this.dispose=function(){}}}const Vs=new Ji,a2=new Ke;function s2(o,e){function i(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function s(x,y){y.color.getRGB(x.fogColor.value,ES(o)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function l(x,y,U,O,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(x,y):y.isMeshToonMaterial?(f(x,y),m(x,y)):y.isMeshPhongMaterial?(f(x,y),v(x,y)):y.isMeshStandardMaterial?(f(x,y),S(x,y),y.isMeshPhysicalMaterial&&M(x,y,w)):y.isMeshMatcapMaterial?(f(x,y),E(x,y)):y.isMeshDepthMaterial?f(x,y):y.isMeshDistanceMaterial?(f(x,y),A(x,y)):y.isMeshNormalMaterial?f(x,y):y.isLineBasicMaterial?(h(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?p(x,y,U,O):y.isSpriteMaterial?g(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,i(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===ei&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,i(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===ei&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,i(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,i(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const U=e.get(y),O=U.envMap,w=U.envMapRotation;O&&(x.envMap.value=O,Vs.copy(w),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),x.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(Vs)),x.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,x.aoMapTransform))}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function p(x,y,U,O){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*U,x.scale.value=O*.5,y.map&&(x.map.value=y.map,i(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function g(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function S(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,U){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function A(x,y){const U=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function r2(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,O){const w=O.program;s.uniformBlockBinding(U,w)}function g(U,O){let w=l[U.id];w===void 0&&(E(U),w=v(U),l[U.id]=w,U.addEventListener("dispose",x));const V=O.program;s.updateUBOMapping(U,V);const z=e.render.frame;f[U.id]!==z&&(S(U),f[U.id]=z)}function v(U){const O=m();U.__bindingPointIndex=O;const w=o.createBuffer(),V=U.__size,z=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,V,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,w),w}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(U){const O=l[U.id],w=U.uniforms,V=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let z=0,L=w.length;z<L;z++){const I=Array.isArray(w[z])?w[z]:[w[z]];for(let N=0,R=I.length;N<R;N++){const F=I[N];if(M(F,z,N,V)===!0){const W=F.__offset,tt=Array.isArray(F.value)?F.value:[F.value];let mt=0;for(let dt=0;dt<tt.length;dt++){const k=tt[dt],at=A(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,W+mt,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,mt),mt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,O,w,V){const z=U.value,L=O+"_"+w;if(V[L]===void 0)return typeof z=="number"||typeof z=="boolean"?V[L]=z:V[L]=z.clone(),!0;{const I=V[L];if(typeof z=="number"||typeof z=="boolean"){if(I!==z)return V[L]=z,!0}else if(I.equals(z)===!1)return I.copy(z),!0}return!1}function E(U){const O=U.uniforms;let w=0;const V=16;for(let L=0,I=O.length;L<I;L++){const N=Array.isArray(O[L])?O[L]:[O[L]];for(let R=0,F=N.length;R<F;R++){const W=N[R],tt=Array.isArray(W.value)?W.value:[W.value];for(let mt=0,dt=tt.length;mt<dt;mt++){const k=tt[mt],at=A(k),K=w%V,et=K%at.boundary,J=K+et;w+=et,J!==0&&V-J<at.storage&&(w+=V-J),W.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=w,w+=at.storage}}}const z=w%V;return z>0&&(w+=V-z),U.__size=w,U.__cache={},this}function A(U){const O={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(O.boundary=4,O.storage=4):U.isVector2?(O.boundary=8,O.storage=8):U.isVector3||U.isColor?(O.boundary=16,O.storage=12):U.isVector4?(O.boundary=16,O.storage=16):U.isMatrix3?(O.boundary=48,O.storage=48):U.isMatrix4?(O.boundary=64,O.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),O}function x(U){const O=U.target;O.removeEventListener("dispose",x);const w=h.indexOf(O.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},f={}}return{bind:p,update:g,dispose:y}}class o2{constructor(e={}){const{canvas:i=IT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),A=new Int32Array(4);let x=null,y=null;const U=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=us,this.toneMappingExposure=1;const w=this;let V=!1,z=0,L=0,I=null,N=-1,R=null;const F=new sn,W=new sn;let tt=null;const mt=new Re(0);let dt=0,k=i.width,at=i.height,K=1,et=null,J=null;const ct=new sn(0,0,k,at),vt=new sn(0,0,k,at);let At=!1;const T=new lm;let H=!1,ht=!1;this.transmissionResolutionScale=1;const rt=new Ke,St=new Ke,zt=new nt,Ct=new sn,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Jt(){return I===null?K:1}let G=s;function en(D,Q){return i.getContext(D,Q)}try{const D={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Jp}`),i.addEventListener("webglcontextlost",Mt,!1),i.addEventListener("webglcontextrestored",Gt,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),G===null){const Q="webgl2";if(G=en(Q,D),G===null)throw en(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let se,Lt,Tt,ie,kt,P,C,ot,xt,Et,yt,Zt,Ft,Vt,ve,Dt,Wt,ee,ae,qt,ge,ue,Be,Y;function Ht(){se=new _R(G),se.init(),ue=new $C(G,se),Lt=new uR(G,se,e,ue),Tt=new QC(G,se),Lt.reverseDepthBuffer&&S&&Tt.buffers.depth.setReversed(!0),ie=new SR(G),kt=new BC,P=new JC(G,se,Tt,kt,Lt,ue,ie),C=new hR(w),ot=new gR(w),xt=new Ab(G),Be=new lR(G,xt),Et=new vR(G,xt,ie,Be),yt=new MR(G,Et,xt,ie),ae=new xR(G,Lt,P),Dt=new fR(kt),Zt=new zC(w,C,ot,se,Lt,Be,Dt),Ft=new s2(w,kt),Vt=new HC,ve=new qC(se),ee=new oR(w,C,ot,Tt,yt,M,p),Wt=new ZC(w,yt,Lt),Y=new r2(G,ie,Lt,Tt),qt=new cR(G,se,ie),ge=new yR(G,se,ie),ie.programs=Zt.programs,w.capabilities=Lt,w.extensions=se,w.properties=kt,w.renderLists=Vt,w.shadowMap=Wt,w.state=Tt,w.info=ie}Ht();const pt=new i2(w,G);this.xr=pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const D=se.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=se.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(D){D!==void 0&&(K=D,this.setSize(k,at,!1))},this.getSize=function(D){return D.set(k,at)},this.setSize=function(D,Q,ut=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,at=Q,i.width=Math.floor(D*K),i.height=Math.floor(Q*K),ut===!0&&(i.style.width=D+"px",i.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(k*K,at*K).floor()},this.setDrawingBufferSize=function(D,Q,ut){k=D,at=Q,K=ut,i.width=Math.floor(D*ut),i.height=Math.floor(Q*ut),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(ct)},this.setViewport=function(D,Q,ut,ft){D.isVector4?ct.set(D.x,D.y,D.z,D.w):ct.set(D,Q,ut,ft),Tt.viewport(F.copy(ct).multiplyScalar(K).round())},this.getScissor=function(D){return D.copy(vt)},this.setScissor=function(D,Q,ut,ft){D.isVector4?vt.set(D.x,D.y,D.z,D.w):vt.set(D,Q,ut,ft),Tt.scissor(W.copy(vt).multiplyScalar(K).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(D){Tt.setScissorTest(At=D)},this.setOpaqueSort=function(D){et=D},this.setTransparentSort=function(D){J=D},this.getClearColor=function(D){return D.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(D=!0,Q=!0,ut=!0){let ft=0;if(D){let $=!1;if(I!==null){const Rt=I.texture.format;$=Rt===am||Rt===im||Rt===nm}if($){const Rt=I.texture.type,Ut=Rt===Aa||Rt===Ks||Rt===El||Rt===go||Rt===tm||Rt===em,Nt=ee.getClearColor(),It=ee.getClearAlpha(),te=Nt.r,re=Nt.g,$t=Nt.b;Ut?(E[0]=te,E[1]=re,E[2]=$t,E[3]=It,G.clearBufferuiv(G.COLOR,0,E)):(A[0]=te,A[1]=re,A[2]=$t,A[3]=It,G.clearBufferiv(G.COLOR,0,A))}else ft|=G.COLOR_BUFFER_BIT}Q&&(ft|=G.DEPTH_BUFFER_BIT),ut&&(ft|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Mt,!1),i.removeEventListener("webglcontextrestored",Gt,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),ee.dispose(),Vt.dispose(),ve.dispose(),kt.dispose(),C.dispose(),ot.dispose(),yt.dispose(),Be.dispose(),Y.dispose(),Zt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",In),pt.removeEventListener("sessionend",Ll),$i.stop()};function Mt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const D=ie.autoReset,Q=Wt.enabled,ut=Wt.autoUpdate,ft=Wt.needsUpdate,$=Wt.type;Ht(),ie.autoReset=D,Wt.enabled=Q,Wt.autoUpdate=ut,Wt.needsUpdate=ft,Wt.type=$}function Xt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ce(D){const Q=D.target;Q.removeEventListener("dispose",ce),Qe(Q)}function Qe(D){vn(D),kt.remove(D)}function vn(D){const Q=kt.get(D).programs;Q!==void 0&&(Q.forEach(function(ut){Zt.releaseProgram(ut)}),D.isShaderMaterial&&Zt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,ut,ft,$,Rt){Q===null&&(Q=bt);const Ut=$.isMesh&&$.matrixWorld.determinant()<0,Nt=ju(D,Q,ut,ft,$);Tt.setMaterial(ft,Ut);let It=ut.index,te=1;if(ft.wireframe===!0){if(It=Et.getWireframeAttribute(ut),It===void 0)return;te=2}const re=ut.drawRange,$t=ut.attributes.position;let Ae=re.start*te,we=(re.start+re.count)*te;Rt!==null&&(Ae=Math.max(Ae,Rt.start*te),we=Math.min(we,(Rt.start+Rt.count)*te)),It!==null?(Ae=Math.max(Ae,0),we=Math.min(we,It.count)):$t!=null&&(Ae=Math.max(Ae,0),we=Math.min(we,$t.count));const Ye=we-Ae;if(Ye<0||Ye===1/0)return;Be.setup($,ft,Nt,ut,It);let Ve,ye=qt;if(It!==null&&(Ve=xt.get(It),ye=ge,ye.setIndex(Ve)),$.isMesh)ft.wireframe===!0?(Tt.setLineWidth(ft.wireframeLinewidth*Jt()),ye.setMode(G.LINES)):ye.setMode(G.TRIANGLES);else if($.isLine){let Kt=ft.linewidth;Kt===void 0&&(Kt=1),Tt.setLineWidth(Kt*Jt()),$.isLineSegments?ye.setMode(G.LINES):$.isLineLoop?ye.setMode(G.LINE_LOOP):ye.setMode(G.LINE_STRIP)}else $.isPoints?ye.setMode(G.POINTS):$.isSprite&&ye.setMode(G.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ye.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Kt=$._multiDrawStarts,Je=$._multiDrawCounts,Me=$._multiDrawCount,Sn=It?xt.get(It).bytesPerElement:1,Ze=kt.get(ft).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)Ze.setValue(G,"_gl_DrawID",zn),ye.render(Kt[zn]/Sn,Je[zn])}else if($.isInstancedMesh)ye.renderInstances(Ae,Ye,$.count);else if(ut.isInstancedBufferGeometry){const Kt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Je=Math.min(ut.instanceCount,Kt);ye.renderInstances(Ae,Ye,Je)}else ye.render(Ae,Ye)};function be(D,Q,ut){D.transparent===!0&&D.side===Oi&&D.forceSinglePass===!1?(D.side=ei,D.needsUpdate=!0,ea(D,Q,ut),D.side=fs,D.needsUpdate=!0,ea(D,Q,ut),D.side=Oi):ea(D,Q,ut)}this.compile=function(D,Q,ut=null){ut===null&&(ut=D),y=ve.get(ut),y.init(Q),O.push(y),ut.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),D!==ut&&D.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ft=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){const Nt=Rt[Ut];be(Nt,ut,$),ft.add(Nt)}else be(Rt,ut,$),ft.add(Rt)}),y=O.pop(),ft},this.compileAsync=function(D,Q,ut=null){const ft=this.compile(D,Q,ut);return new Promise($=>{function Rt(){if(ft.forEach(function(Ut){kt.get(Ut).currentProgram.isReady()&&ft.delete(Ut)}),ft.size===0){$(D);return}setTimeout(Rt,10)}se.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let je=null;function yn(D){je&&je(D)}function In(){$i.stop()}function Ll(){$i.start()}const $i=new NS;$i.setAnimationLoop(yn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(D){je=D,pt.setAnimationLoop(D),D===null?$i.stop():$i.start()},pt.addEventListener("sessionstart",In),pt.addEventListener("sessionend",Ll),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Q),Q=pt.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,Q,I),y=ve.get(D,O.length),y.init(Q),O.push(y),St.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),T.setFromProjectionMatrix(St),ht=this.localClippingEnabled,H=Dt.init(this.clippingPlanes,ht),x=Vt.get(D,U.length),x.init(),U.push(x),pt.enabled===!0&&pt.isPresenting===!0){const Rt=w.xr.getDepthSensingMesh();Rt!==null&&Mo(Rt,Q,-1/0,w.sortObjects)}Mo(D,Q,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(et,J),wt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,wt&&ee.addToRenderList(x,D),this.info.render.frame++,H===!0&&Dt.beginShadows();const ut=y.state.shadowsArray;Wt.render(ut,D,Q),H===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=x.opaque,$=x.transmissive;if(y.setupLights(),Q.isArrayCamera){const Rt=Q.cameras;if($.length>0)for(let Ut=0,Nt=Rt.length;Ut<Nt;Ut++){const It=Rt[Ut];ms(ft,$,D,It)}wt&&ee.render(D);for(let Ut=0,Nt=Rt.length;Ut<Nt;Ut++){const It=Rt[Ut];ps(x,D,It,It.viewport)}}else $.length>0&&ms(ft,$,D,Q),wt&&ee.render(D),ps(x,D,Q);I!==null&&L===0&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(w,D,Q),Be.resetDefaultState(),N=-1,R=null,O.pop(),O.length>0?(y=O[O.length-1],H===!0&&Dt.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?x=U[U.length-1]:x=null};function Mo(D,Q,ut,ft){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)ut=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||T.intersectsSprite(D)){ft&&Ct.setFromMatrixPosition(D.matrixWorld).applyMatrix4(St);const Ut=yt.update(D),Nt=D.material;Nt.visible&&x.push(D,Ut,Nt,ut,Ct.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||T.intersectsObject(D))){const Ut=yt.update(D),Nt=D.material;if(ft&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ct.copy(D.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ct.copy(Ut.boundingSphere.center)),Ct.applyMatrix4(D.matrixWorld).applyMatrix4(St)),Array.isArray(Nt)){const It=Ut.groups;for(let te=0,re=It.length;te<re;te++){const $t=It[te],Ae=Nt[$t.materialIndex];Ae&&Ae.visible&&x.push(D,Ut,Ae,ut,Ct.z,$t)}}else Nt.visible&&x.push(D,Ut,Nt,ut,Ct.z,null)}}const Rt=D.children;for(let Ut=0,Nt=Rt.length;Ut<Nt;Ut++)Mo(Rt[Ut],Q,ut,ft)}function ps(D,Q,ut,ft){const $=D.opaque,Rt=D.transmissive,Ut=D.transparent;y.setupLightsView(ut),H===!0&&Dt.setGlobalState(w.clippingPlanes,ut),ft&&Tt.viewport(F.copy(ft)),$.length>0&&ta($,Q,ut),Rt.length>0&&ta(Rt,Q,ut),Ut.length>0&&ta(Ut,Q,ut),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ms(D,Q,ut,ft){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ft.id]===void 0&&(y.state.transmissionRenderTarget[ft.id]=new Qs(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Cl:Aa,minFilter:js,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const Rt=y.state.transmissionRenderTarget[ft.id],Ut=ft.viewport||F;Rt.setSize(Ut.z*w.transmissionResolutionScale,Ut.w*w.transmissionResolutionScale);const Nt=w.getRenderTarget();w.setRenderTarget(Rt),w.getClearColor(mt),dt=w.getClearAlpha(),dt<1&&w.setClearColor(16777215,.5),w.clear(),wt&&ee.render(ut);const It=w.toneMapping;w.toneMapping=us;const te=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),y.setupLightsView(ft),H===!0&&Dt.setGlobalState(w.clippingPlanes,ft),ta(D,ut,ft),P.updateMultisampleRenderTarget(Rt),P.updateRenderTargetMipmap(Rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let $t=0,Ae=Q.length;$t<Ae;$t++){const we=Q[$t],Ye=we.object,Ve=we.geometry,ye=we.material,Kt=we.group;if(ye.side===Oi&&Ye.layers.test(ft.layers)){const Je=ye.side;ye.side=ei,ye.needsUpdate=!0,Bi(Ye,ut,ft,Ve,ye,Kt),ye.side=Je,ye.needsUpdate=!0,re=!0}}re===!0&&(P.updateMultisampleRenderTarget(Rt),P.updateRenderTargetMipmap(Rt))}w.setRenderTarget(Nt),w.setClearColor(mt,dt),te!==void 0&&(ft.viewport=te),w.toneMapping=It}function ta(D,Q,ut){const ft=Q.isScene===!0?Q.overrideMaterial:null;for(let $=0,Rt=D.length;$<Rt;$++){const Ut=D[$],Nt=Ut.object,It=Ut.geometry,te=ft===null?Ut.material:ft,re=Ut.group;Nt.layers.test(ut.layers)&&Bi(Nt,Q,ut,It,te,re)}}function Bi(D,Q,ut,ft,$,Rt){D.onBeforeRender(w,Q,ut,ft,$,Rt),D.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(w,Q,ut,ft,D,Rt),$.transparent===!0&&$.side===Oi&&$.forceSinglePass===!1?($.side=ei,$.needsUpdate=!0,w.renderBufferDirect(ut,Q,ft,$,D,Rt),$.side=fs,$.needsUpdate=!0,w.renderBufferDirect(ut,Q,ft,$,D,Rt),$.side=Oi):w.renderBufferDirect(ut,Q,ft,$,D,Rt),D.onAfterRender(w,Q,ut,ft,$,Rt)}function ea(D,Q,ut){Q.isScene!==!0&&(Q=bt);const ft=kt.get(D),$=y.state.lights,Rt=y.state.shadowsArray,Ut=$.state.version,Nt=Zt.getParameters(D,$.state,Rt,Q,ut),It=Zt.getProgramCacheKey(Nt);let te=ft.programs;ft.environment=D.isMeshStandardMaterial?Q.environment:null,ft.fog=Q.fog,ft.envMap=(D.isMeshStandardMaterial?ot:C).get(D.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",ce),te=new Map,ft.programs=te);let re=te.get(It);if(re!==void 0){if(ft.currentProgram===re&&ft.lightsStateVersion===Ut)return Eo(D,Nt),re}else Nt.uniforms=Zt.getUniforms(D),D.onBeforeCompile(Nt,w),re=Zt.acquireProgram(Nt,It),te.set(It,re),ft.uniforms=Nt.uniforms;const $t=ft.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($t.clippingPlanes=Dt.uniform),Eo(D,Nt),ft.needsLights=To(D),ft.lightsStateVersion=Ut,ft.needsLights&&($t.ambientLightColor.value=$.state.ambient,$t.lightProbe.value=$.state.probe,$t.directionalLights.value=$.state.directional,$t.directionalLightShadows.value=$.state.directionalShadow,$t.spotLights.value=$.state.spot,$t.spotLightShadows.value=$.state.spotShadow,$t.rectAreaLights.value=$.state.rectArea,$t.ltc_1.value=$.state.rectAreaLTC1,$t.ltc_2.value=$.state.rectAreaLTC2,$t.pointLights.value=$.state.point,$t.pointLightShadows.value=$.state.pointShadow,$t.hemisphereLights.value=$.state.hemi,$t.directionalShadowMap.value=$.state.directionalShadowMap,$t.directionalShadowMatrix.value=$.state.directionalShadowMatrix,$t.spotShadowMap.value=$.state.spotShadowMap,$t.spotLightMatrix.value=$.state.spotLightMatrix,$t.spotLightMap.value=$.state.spotLightMap,$t.pointShadowMap.value=$.state.pointShadowMap,$t.pointShadowMatrix.value=$.state.pointShadowMatrix),ft.currentProgram=re,ft.uniformsList=null,re}function Ra(D){if(D.uniformsList===null){const Q=D.currentProgram.getUniforms();D.uniformsList=Ou.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function Eo(D,Q){const ut=kt.get(D);ut.outputColorSpace=Q.outputColorSpace,ut.batching=Q.batching,ut.batchingColor=Q.batchingColor,ut.instancing=Q.instancing,ut.instancingColor=Q.instancingColor,ut.instancingMorph=Q.instancingMorph,ut.skinning=Q.skinning,ut.morphTargets=Q.morphTargets,ut.morphNormals=Q.morphNormals,ut.morphColors=Q.morphColors,ut.morphTargetsCount=Q.morphTargetsCount,ut.numClippingPlanes=Q.numClippingPlanes,ut.numIntersection=Q.numClipIntersection,ut.vertexAlphas=Q.vertexAlphas,ut.vertexTangents=Q.vertexTangents,ut.toneMapping=Q.toneMapping}function ju(D,Q,ut,ft,$){Q.isScene!==!0&&(Q=bt),P.resetTextureUnits();const Rt=Q.fog,Ut=ft.isMeshStandardMaterial?Q.environment:null,Nt=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vo,It=(ft.isMeshStandardMaterial?ot:C).get(ft.envMap||Ut),te=ft.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,re=!!ut.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),$t=!!ut.morphAttributes.position,Ae=!!ut.morphAttributes.normal,we=!!ut.morphAttributes.color;let Ye=us;ft.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ye=w.toneMapping);const Ve=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ye=Ve!==void 0?Ve.length:0,Kt=kt.get(ft),Je=y.state.lights;if(H===!0&&(ht===!0||D!==R)){const Rn=D===R&&ft.id===N;Dt.setState(ft,D,Rn)}let Me=!1;ft.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Je.state.version||Kt.outputColorSpace!==Nt||$.isBatchedMesh&&Kt.batching===!1||!$.isBatchedMesh&&Kt.batching===!0||$.isBatchedMesh&&Kt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Kt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Kt.instancing===!1||!$.isInstancedMesh&&Kt.instancing===!0||$.isSkinnedMesh&&Kt.skinning===!1||!$.isSkinnedMesh&&Kt.skinning===!0||$.isInstancedMesh&&Kt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Kt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Kt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Kt.instancingMorph===!1&&$.morphTexture!==null||Kt.envMap!==It||ft.fog===!0&&Kt.fog!==Rt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Dt.numPlanes||Kt.numIntersection!==Dt.numIntersection)||Kt.vertexAlphas!==te||Kt.vertexTangents!==re||Kt.morphTargets!==$t||Kt.morphNormals!==Ae||Kt.morphColors!==we||Kt.toneMapping!==Ye||Kt.morphTargetsCount!==ye)&&(Me=!0):(Me=!0,Kt.__version=ft.version);let Sn=Kt.currentProgram;Me===!0&&(Sn=ea(ft,Q,$));let Ze=!1,zn=!1,Ca=!1;const Xe=Sn.getUniforms(),on=Kt.uniforms;if(Tt.useProgram(Sn.program)&&(Ze=!0,zn=!0,Ca=!0),ft.id!==N&&(N=ft.id,zn=!0),Ze||R!==D){Tt.buffers.depth.getReversed()?(rt.copy(D.projectionMatrix),BT(rt),FT(rt),Xe.setValue(G,"projectionMatrix",rt)):Xe.setValue(G,"projectionMatrix",D.projectionMatrix),Xe.setValue(G,"viewMatrix",D.matrixWorldInverse);const Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(G,zt.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&Xe.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Xe.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),R!==D&&(R=D,zn=!0,Ca=!0)}if($.isSkinnedMesh){Xe.setOptional(G,$,"bindMatrix"),Xe.setOptional(G,$,"bindMatrixInverse");const Rn=$.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Xe.setValue(G,"boneTexture",Rn.boneTexture,P))}$.isBatchedMesh&&(Xe.setOptional(G,$,"batchingTexture"),Xe.setValue(G,"batchingTexture",$._matricesTexture,P),Xe.setOptional(G,$,"batchingIdTexture"),Xe.setValue(G,"batchingIdTexture",$._indirectTexture,P),Xe.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Xe.setValue(G,"batchingColorTexture",$._colorsTexture,P));const dn=ut.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ae.update($,ut,Sn),(zn||Kt.receiveShadow!==$.receiveShadow)&&(Kt.receiveShadow=$.receiveShadow,Xe.setValue(G,"receiveShadow",$.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&Q.environment!==null&&(on.envMapIntensity.value=Q.environmentIntensity),zn&&(Xe.setValue(G,"toneMappingExposure",w.toneMappingExposure),Kt.needsLights&&Ol(on,Ca),Rt&&ft.fog===!0&&Ft.refreshFogUniforms(on,Rt),Ft.refreshMaterialUniforms(on,ft,K,at,y.state.transmissionRenderTarget[D.id]),Ou.upload(G,Ra(Kt),on,P)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Ou.upload(G,Ra(Kt),on,P),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Xe.setValue(G,"center",$.center),Xe.setValue(G,"modelViewMatrix",$.modelViewMatrix),Xe.setValue(G,"normalMatrix",$.normalMatrix),Xe.setValue(G,"modelMatrix",$.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const Rn=ft.uniformsGroups;for(let Cn=0,er=Rn.length;Cn<er;Cn++){const na=Rn[Cn];Y.update(na,Sn),Y.bind(na,Sn)}}return Sn}function Ol(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function To(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,Q,ut){kt.get(D.texture).__webglTexture=Q,kt.get(D.depthTexture).__webglTexture=ut;const ft=kt.get(D);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ut===void 0,ft.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){const ut=kt.get(D);ut.__webglFramebuffer=Q,ut.__useDefaultFramebuffer=Q===void 0};const gs=G.createFramebuffer();this.setRenderTarget=function(D,Q=0,ut=0){I=D,z=Q,L=ut;let ft=!0,$=null,Rt=!1,Ut=!1;if(D){const It=kt.get(D);if(It.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(G.FRAMEBUFFER,null),ft=!1;else if(It.__webglFramebuffer===void 0)P.setupRenderTarget(D);else if(It.__hasExternalTextures)P.rebindTextures(D,kt.get(D.texture).__webglTexture,kt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $t=D.depthTexture;if(It.__boundDepthTexture!==$t){if($t!==null&&kt.has($t)&&(D.width!==$t.image.width||D.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(D)}}const te=D.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ut=!0);const re=kt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(re[Q])?$=re[Q][ut]:$=re[Q],Rt=!0):D.samples>0&&P.useMultisampledRTT(D)===!1?$=kt.get(D).__webglMultisampledFramebuffer:Array.isArray(re)?$=re[ut]:$=re,F.copy(D.viewport),W.copy(D.scissor),tt=D.scissorTest}else F.copy(ct).multiplyScalar(K).floor(),W.copy(vt).multiplyScalar(K).floor(),tt=At;if(ut!==0&&($=gs),Tt.bindFramebuffer(G.FRAMEBUFFER,$)&&ft&&Tt.drawBuffers(D,$),Tt.viewport(F),Tt.scissor(W),Tt.setScissorTest(tt),Rt){const It=kt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It.__webglTexture,ut)}else if(Ut){const It=kt.get(D.texture),te=Q;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,ut,te)}else if(D!==null&&ut!==0){const It=kt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,ut)}N=-1},this.readRenderTargetPixels=function(D,Q,ut,ft,$,Rt,Ut){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=kt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){Tt.bindFramebuffer(G.FRAMEBUFFER,Nt);try{const It=D.texture,te=It.format,re=It.type;if(!Lt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-ft&&ut>=0&&ut<=D.height-$&&G.readPixels(Q,ut,ft,$,ue.convert(te),ue.convert(re),Rt)}finally{const It=I!==null?kt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(G.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(D,Q,ut,ft,$,Rt,Ut){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=kt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){const It=D.texture,te=It.format,re=It.type;if(!Lt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-ft&&ut>=0&&ut<=D.height-$){Tt.bindFramebuffer(G.FRAMEBUFFER,Nt);const $t=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(Q,ut,ft,$,ue.convert(te),ue.convert(re),0);const Ae=I!==null?kt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(G.FRAMEBUFFER,Ae);const we=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await zT(G,we,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.deleteBuffer($t),G.deleteSync(we),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,ut=0){D.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);const ft=Math.pow(2,-ut),$=Math.floor(D.image.width*ft),Rt=Math.floor(D.image.height*ft),Ut=Q!==null?Q.x:0,Nt=Q!==null?Q.y:0;P.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,ut,0,0,Ut,Nt,$,Rt),Tt.unbindTexture()};const Zu=G.createFramebuffer(),Pl=G.createFramebuffer();this.copyTextureToTexture=function(D,Q,ut=null,ft=null,$=0,Rt=null){D.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,D=arguments[1],Q=arguments[2],Rt=arguments[3]||0,ut=null),Rt===null&&($!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=$,$=0):Rt=0);let Ut,Nt,It,te,re,$t,Ae,we,Ye;const Ve=D.isCompressedTexture?D.mipmaps[Rt]:D.image;if(ut!==null)Ut=ut.max.x-ut.min.x,Nt=ut.max.y-ut.min.y,It=ut.isBox3?ut.max.z-ut.min.z:1,te=ut.min.x,re=ut.min.y,$t=ut.isBox3?ut.min.z:0;else{const dn=Math.pow(2,-$);Ut=Math.floor(Ve.width*dn),Nt=Math.floor(Ve.height*dn),D.isDataArrayTexture?It=Ve.depth:D.isData3DTexture?It=Math.floor(Ve.depth*dn):It=1,te=0,re=0,$t=0}ft!==null?(Ae=ft.x,we=ft.y,Ye=ft.z):(Ae=0,we=0,Ye=0);const ye=ue.convert(Q.format),Kt=ue.convert(Q.type);let Je;Q.isData3DTexture?(P.setTexture3D(Q,0),Je=G.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(P.setTexture2DArray(Q,0),Je=G.TEXTURE_2D_ARRAY):(P.setTexture2D(Q,0),Je=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);const Me=G.getParameter(G.UNPACK_ROW_LENGTH),Sn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ze=G.getParameter(G.UNPACK_SKIP_PIXELS),zn=G.getParameter(G.UNPACK_SKIP_ROWS),Ca=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ve.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ve.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,te),G.pixelStorei(G.UNPACK_SKIP_ROWS,re),G.pixelStorei(G.UNPACK_SKIP_IMAGES,$t);const Xe=D.isDataArrayTexture||D.isData3DTexture,on=Q.isDataArrayTexture||Q.isData3DTexture;if(D.isDepthTexture){const dn=kt.get(D),Rn=kt.get(Q),Cn=kt.get(dn.__renderTarget),er=kt.get(Rn.__renderTarget);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,er.__webglFramebuffer);for(let na=0;na<It;na++)Xe&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(D).__webglTexture,$,$t+na),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(Q).__webglTexture,Rt,Ye+na)),G.blitFramebuffer(te,re,Ut,Nt,Ae,we,Ut,Nt,G.DEPTH_BUFFER_BIT,G.NEAREST);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||kt.has(D)){const dn=kt.get(D),Rn=kt.get(Q);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,Zu),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Pl);for(let Cn=0;Cn<It;Cn++)Xe?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.__webglTexture,$,$t+Cn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,dn.__webglTexture,$),on?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rn.__webglTexture,Rt,Ye+Cn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rn.__webglTexture,Rt),$!==0?G.blitFramebuffer(te,re,Ut,Nt,Ae,we,Ut,Nt,G.COLOR_BUFFER_BIT,G.NEAREST):on?G.copyTexSubImage3D(Je,Rt,Ae,we,Ye+Cn,te,re,Ut,Nt):G.copyTexSubImage2D(Je,Rt,Ae,we,te,re,Ut,Nt);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Je,Rt,Ae,we,Ye,Ut,Nt,It,ye,Kt,Ve.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(Je,Rt,Ae,we,Ye,Ut,Nt,It,ye,Ve.data):G.texSubImage3D(Je,Rt,Ae,we,Ye,Ut,Nt,It,ye,Kt,Ve):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Ae,we,Ut,Nt,ye,Kt,Ve.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Ae,we,Ve.width,Ve.height,ye,Ve.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Ae,we,Ut,Nt,ye,Kt,Ve);G.pixelStorei(G.UNPACK_ROW_LENGTH,Me),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Sn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),G.pixelStorei(G.UNPACK_SKIP_ROWS,zn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ca),Rt===0&&Q.generateMipmaps&&G.generateMipmap(Je),Tt.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,ut=null,ft=null,$=0){return D.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ut=arguments[0]||null,ft=arguments[1]||null,D=arguments[2],Q=arguments[3],$=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Q,ut,ft,$)},this.initRenderTarget=function(D){kt.get(D).__webglFramebuffer===void 0&&P.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?P.setTextureCube(D,0):D.isData3DTexture?P.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?P.setTexture2DArray(D,0):P.setTexture2D(D,0),Tt.unbindTexture()},this.resetState=function(){z=0,L=0,I=null,Tt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}const Vy={type:"change"},pm={type:"start"},IS={type:"end"},Ru=new Nl,Xy=new os,l2=Math.cos(70*zu.DEG2RAD),mn=new nt,ti=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ip=1e-6;class c2 extends Tb{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oo.ROTATE,MIDDLE:oo.DOLLY,RIGHT:oo.PAN},this.touches={ONE:no.ROTATE,TWO:no.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Js,this._lastTargetPosition=new nt,this._quat=new Js().setFromUnitVectors(e.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gy,this._sphericalDelta=new gy,this._scale=1,this._panOffset=new nt,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new nt,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f2.bind(this),this._onPointerDown=u2.bind(this),this._onPointerUp=h2.bind(this),this._onContextMenu=y2.bind(this),this._onMouseWheel=m2.bind(this),this._onKeyDown=g2.bind(this),this._onTouchStart=_2.bind(this),this._onTouchMove=v2.bind(this),this._onMouseDown=d2.bind(this),this._onMouseMove=p2.bind(this),this._interceptControlDown=S2.bind(this),this._interceptControlUp=x2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vy),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new nt(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Ru.origin.copy(this.object.position),Ru.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ru.direction))<l2?this.object.lookAt(this.target):(Xy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ru.intersectPlane(Xy,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>ip||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ip||this._lastTargetPosition.distanceToSquared(this.target)>ip?(this.dispatchEvent(Vy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;mn.copy(l).sub(this.target);let f=mn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new le,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function u2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function f2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function h2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(IS),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function d2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case oo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case oo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(pm)}function p2(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function m2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(pm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(IS))}function g2(o){this.enabled!==!1&&this._handleKeyDown(o)}function _2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case no.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case no.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case no.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case no.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(pm)}function v2(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function y2(o){this.enabled!==!1&&o.preventDefault()}function S2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const M2=[[[-168,65],[-162,70],[-140,70],[-125,71],[-110,69],[-95,69],[-82,65],[-78,53],[-64,60],[-55,52],[-66,44],[-70,42],[-75,35],[-81,25],[-84,30],[-90,29],[-97,26],[-96,19],[-88,21],[-83,10],[-78,8],[-82,9],[-88,13],[-95,16],[-105,20],[-112,29],[-117,32],[-124,40],[-125,49],[-135,58],[-150,60],[-165,55]],[[-52,60],[-42,60],[-20,70],[-18,78],[-32,83],[-56,82],[-70,76],[-56,68]],[[-78,9],[-68,11],[-60,8],[-50,1],[-35,-6],[-38,-14],[-42,-23],[-53,-34],[-65,-43],[-68,-55],[-74,-52],[-73,-40],[-71,-18],[-81,-5],[-79,2]],[[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[5,61],[12,66],[20,70],[30,70],[40,67],[58,69],[60,55],[45,47],[40,42],[29,41],[23,37],[18,40],[12,44],[6,43],[0,38],[-5,36]],[[-6,50],[2,51],[1,55],[-2,58],[-6,57],[-5,54],[-9,52]],[[-17,15],[-16,21],[-10,31],[-5,35],[10,37],[12,33],[25,32],[33,31],[43,12],[51,12],[49,4],[41,-4],[40,-15],[35,-24],[28,-33],[18,-34],[15,-24],[12,-12],[9,4],[2,6],[-8,5],[-14,10]],[[44,-25],[47,-25],[50,-13],[48,-13],[44,-20]],[[26,41],[38,41],[45,47],[60,55],[58,69],[72,72],[102,76],[130,72],[158,70],[178,66],[164,58],[142,55],[136,44],[129,36],[124,40],[120,38],[122,31],[116,23],[108,21],[109,12],[104,10],[100,14],[102,2],[104,2],[98,16],[90,22],[85,19],[77,8],[72,19],[68,24],[57,26],[51,29],[48,29],[59,22],[52,15],[43,13],[35,30],[36,36],[28,36]],[[130,31],[133,34],[139,35],[142,39],[145,44],[141,44],[138,38],[132,34]],[[96,5],[105,-6],[115,-8],[114,-7],[104,-4],[95,5]],[[109,1],[118,5],[118,-3],[110,-3]],[[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[146,-18],[153,-27],[150,-37],[140,-38],[130,-32],[115,-34],[113,-26]],[[167,-46],[172,-42],[178,-37],[175,-36],[170,-43]],[[-180,-72],[-150,-74],[-120,-73],[-90,-72],[-60,-65],[-40,-72],[0,-70],[45,-69],[90,-67],[135,-67],[170,-72],[180,-72],[180,-90],[-180,-90]]];function ap(o,e,i,s){return[(o+180)/360*i,(90-e)/180*s]}function E2(){const i=document.createElement("canvas");i.width=1024,i.height=512;const s=i.getContext("2d");s.fillStyle="#0c131d",s.fillRect(0,0,1024,512),s.strokeStyle="rgba(130, 160, 195, 0.12)",s.lineWidth=1;for(let f=-150;f<=180;f+=30){const[h]=ap(f,0,1024,512);s.beginPath(),s.moveTo(h,0),s.lineTo(h,512),s.stroke()}for(let f=-60;f<=60;f+=30){const[,h]=ap(0,f,1024,512);s.strokeStyle=f===0?"rgba(130, 160, 195, 0.24)":"rgba(130, 160, 195, 0.12)",s.beginPath(),s.moveTo(0,h),s.lineTo(1024,h),s.stroke()}s.fillStyle="#182433",s.strokeStyle="#364d68",s.lineWidth=1.25,s.lineJoin="round";for(const f of M2)s.beginPath(),f.forEach(([h,d],p)=>{const[g,v]=ap(h,d,1024,512);p===0?s.moveTo(g,v):s.lineTo(g,v)}),s.closePath(),s.fill(),s.stroke();const l=new gb(i);return l.colorSpace=hi,l.anisotropy=4,l.needsUpdate=!0,l}const jp=1.5,mm=.25,gm=30,zS=.25,ky=18,T2=.08,so=Math.PI/180,BS=[{name:"Plane A",inclinationDeg:52,raanDeg:0,radius:2.15,speed:.16},{name:"Plane B",inclinationDeg:52,raanDeg:120,radius:2.28,speed:.145},{name:"Plane C",inclinationDeg:80,raanDeg:240,radius:2.41,speed:.13}],b2=["Relay","Earth Obs","Nav Sync","Comms","Earth Obs","Relay","Comms","Nav Sync","Weather","Relay","Earth Obs","Comms"],A2=[90,86,96,84,28,86,79,88,85,89,82,87],R2=[84,88,94,82,26,80,76,85,82,86,83,79],Al=BS.flatMap((o,e)=>Array.from({length:4},(i,s)=>{const l=e*4+s+1,f=`SAT-${String(l).padStart(2,"0")}`,h=s/4*Math.PI*2+e*.45;return{id:f,kind:"satellite",planeIndex:e,planeName:o.name,inclinationDeg:o.inclinationDeg,raanDeg:o.raanDeg,radius:o.radius,speed:o.speed,initialPhase:h,mission:b2[l-1],baseFuel:A2[l-1],baseBattery:R2[l-1]}}));function _m(o,e,i,s){const l=o*Math.cos(e),f=o*Math.sin(e),h=-f*Math.sin(i),d=f*Math.cos(i),p=Math.cos(s),g=Math.sin(s);return{x:l*p+d*g,y:h,z:-l*g+d*p}}function C2(o,e,i,s,l){const f=-o*Math.sin(e)*i,h=o*Math.cos(e)*i,d=-h*Math.sin(s),p=h*Math.cos(s),g=Math.cos(l),v=Math.sin(l);return{x:f*g+p*v,y:d,z:-f*v+p*g}}function w2(){const o=Al.find(x=>x.id==="SAT-07"),e=o.initialPhase+o.speed*ky,i=_m(o.radius,e,o.inclinationDeg*so,o.raanDeg*so),s=1/Math.hypot(i.x,i.y,i.z),l=i.x*s,f=i.y*s,h=i.z*s,d=88,p=d*so,g=Math.asin(-f/Math.sin(p)),v=Math.cos(g),m=Math.sin(g)*Math.cos(p),M=Math.atan2(l*m-h*v,l*v+h*m)/so,E=-.24,A=g-E*ky;return{id:"DEB-01",kind:"debris",inclinationDeg:d,raanDeg:M,radius:o.radius+T2,speed:E,initialPhase:A,scriptedTarget:"SAT-07"}}const Rl=[w2(),{id:"DEB-02",kind:"debris",inclinationDeg:38,raanDeg:45,radius:2.85,speed:-.12,initialPhase:.4},{id:"DEB-03",kind:"debris",inclinationDeg:66,raanDeg:165,radius:2.98,speed:.11,initialPhase:1.9},{id:"DEB-04",kind:"debris",inclinationDeg:28,raanDeg:280,radius:3.12,speed:-.1,initialPhase:3.1},{id:"DEB-05",kind:"debris",inclinationDeg:86,raanDeg:95,radius:3.25,speed:.095,initialPhase:4.5},{id:"DEB-06",kind:"debris",inclinationDeg:44,raanDeg:210,radius:2.74,speed:-.135,initialPhase:5.4}];function Zp(o,e){return Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z)}function Zs(o,e){const i=o.initialPhase+e*o.speed,s=o.inclinationDeg*so,l=o.raanDeg*so;return{position:_m(o.radius,i,s,l),velocity:C2(o.radius,i,o.speed,s,l)}}function Yy(o){return Math.max(0,Math.min(100,Math.round(o)))}function FS(o,e){return e?{...o,radius:o.radius+(e.radiusDelta??0),initialPhase:o.initialPhase+(e.phaseDelta??0),speed:o.speed+(e.speedDelta??0),inclinationDeg:o.inclinationDeg+(e.inclinationDeltaDeg??0),raanDeg:o.raanDeg+(e.raanDeltaDeg??0)}:o}function vm(o=null){return o?Al.map(e=>{const i=o instanceof Map?o.get(e.id):o[e.id];return i?FS(e,i):e}):Al}function D2(o,e){return o?o instanceof Map?o.get(e)??0:o[e]??0:0}function HS(o,e={}){const i=e.threshold??mm,s=e.lookAheadSeconds??gm,l=e.stepSeconds??zS,f=vm(e.orbitOverrides),h=[];for(const d of f)for(const p of Rl){let g=1/0,v=0;for(let m=0;m<=s+1e-9;m+=l){const S=o+m,M=Zs(d,S).position,E=Zs(p,S).position,A=Zp(M,E);A<g&&(g=A,v=m)}g<=i&&h.push({satelliteId:d.id,debrisId:p.id,distance:g,timeToClosestApproach:v,tcaTime:o+v,threshold:i})}return h.sort((d,p)=>d.distance-p.distance),h}function ro(o,e={}){const i=HS(o,e),s=new Set(i.map(p=>p.satelliteId)),l=new Set(i.map(p=>p.debrisId)),h=vm(e.orbitOverrides).map(p=>{const{position:g,velocity:v}=Zs(p,o),m=Yy(p.baseBattery+Math.sin(o*.12+p.initialPhase)*6),S=Yy(p.baseFuel-D2(e.fuelDeductions,p.id));return{id:p.id,planeIndex:p.planeIndex,planeName:p.planeName,inclinationDeg:p.inclinationDeg,raanDeg:p.raanDeg,radius:p.radius,speed:p.speed,initialPhase:p.initialPhase,position:g,velocity:v,fuel:S,battery:m,mission:p.mission,status:s.has(p.id)?"Alert":"Nominal"}}),d=Rl.map(p=>{const{position:g,velocity:v}=Zs(p,o);return{id:p.id,inclinationDeg:p.inclinationDeg,raanDeg:p.raanDeg,radius:p.radius,speed:p.speed,initialPhase:p.initialPhase,position:g,velocity:v,threatened:l.has(p.id)}});return{simTime:o,threshold:e.threshold??mm,lookAheadSeconds:e.lookAheadSeconds??gm,satellites:h,debris:d,alerts:i}}const N2=new Set(["SAT-01","SAT-02","SAT-03","SAT-04","SAT-05","SAT-06"]),U2=new Set(["SAT-07","SAT-08","SAT-09","SAT-10","SAT-11","SAT-12"]);function ds(o){return N2.has(o)?"A":U2.has(o)?"B":null}function L2(){let o=!1;const e=[];function i(p){o=!!p}function s(){return o}function l(p,g){return p===g||p==="VALIDATOR"||g==="VALIDATOR"||!o?!0:ds(p)===ds(g)}function f(p,g,v){const m=[],S=[],M=p.to==="ALL"?g.filter(E=>E!==p.from):[p.to];for(const E of M)l(p.from,E)?(m.push(E),v(E,p)):S.push(E);return S.length>0&&e.push({time:p.time,type:p.type,from:p.from,blocked:S.slice()}),{delivered:m,blocked:S}}function h(){return e.slice()}function d(){o=!1,e.length=0}return{setPartitioned:i,isPartitioned:s,canCommunicate:l,send:f,getBlockedLog:h,reset:d}}function O2(o,e){const i=[],s=o.filter(h=>ds(h)==="A").sort(),l=o.filter(h=>ds(h)==="B").sort(),f=(h,d)=>{for(let p=0;p<h.length;p++)i.push({from:h[p],to:h[(p+1)%h.length],group:d})};return e?(f(s,"A"),f(l,"B")):(f(s,"ALL"),f(l,"ALL"),s.length>0&&l.length>0&&(i.push({from:s[0],to:l[0],group:"BRIDGE"}),i.push({from:s[2],to:l[2],group:"BRIDGE"}),i.push({from:s[4],to:l[4],group:"BRIDGE"}))),i}const qy=3887465,Wy=8171744,jy=14258237,Zy=13884904,P2=16777215,I2=14258237,Cu=9082275,z2=14718528,B2=4549521,F2=6067399,H2=11043413;function Ky(o,e,i,s,l){const f=zu.degToRad(e),h=zu.degToRad(i),d=128,p=[];for(let m=0;m<d;m++){const S=m/d*Math.PI*2,M=_m(o,S,f,h);p.push(new nt(M.x,M.y,M.z))}const g=new jn().setFromPoints(p),v=new cm({color:s,transparent:!0,opacity:l});return new pb(g,v)}function G2(){const o=new io,e=[],i=[],s=[],l=new Map,f=new Map,h=new um(.052,0),d=new hm(.038,0),p=new bl(.18,12,12),g=new fo({transparent:!0,opacity:0,depthWrite:!1}),v=new fm(.095,.115,24),m=new fo({color:Wy,side:Oi,transparent:!0,opacity:.9}),S=new Pn(v,m);S.visible=!1,o.add(S);const M=new fo({color:jy,side:Oi,transparent:!0,opacity:.9}),E=new Pn(v,M);E.visible=!1,o.add(E);const A=new Pn(v,M);A.scale.setScalar(.85),A.visible=!1,o.add(A),BS.forEach(W=>{const tt=Ky(W.radius,W.inclinationDeg,W.raanDeg,qy,.6);o.add(tt),e.push(tt)}),Rl.forEach(W=>{const tt=Ky(W.radius,W.inclinationDeg,W.raanDeg,Cu,.16);o.add(tt),i.push({id:W.id,line:tt})}),Al.forEach(W=>{const tt=new io,mt=new Yp({color:Zy,roughness:.35,metalness:.45}),dt=new Pn(h,mt);tt.add(dt);const k=new Pn(p,g);k.userData.satelliteId=W.id,tt.add(k),o.add(tt),s.push(k),l.set(W.id,{config:W,anchor:tt,marker:dt,material:mt})}),Rl.forEach(W=>{const tt=new Yp({color:Cu,roughness:.55,metalness:.25}),mt=new Pn(d,tt);o.add(mt),f.set(W.id,{marker:mt,material:tt})});const x=Al.map(W=>W.id),y=24,U=new Float32Array(y*6),O=new Float32Array(y*6),w=new jn;w.setAttribute("position",new di(U,3)),w.setAttribute("color",new di(O,3));const V=new cm({vertexColors:!0,transparent:!0,opacity:.38}),z=new db(w,V);o.add(z);const L=new Re;let I=null;function N(W){I=W,S.visible=I!==null}function R(W,tt,mt=!1){let dt=-1,k=null,at=null;for(const vt of W.satellites){const At=l.get(vt.id);if(!At)continue;const T=vt.id===I,H=vt.status==="Alert";T&&(dt=vt.planeIndex),H&&!k&&(k=vt),At.anchor.position.set(vt.position.x,vt.position.y,vt.position.z),At.marker.rotation.y=W.simTime*.4,At.marker.scale.setScalar(T?1.45:H?1.25:1),T?(At.material.color.setHex(P2),S.position.copy(At.anchor.position),S.quaternion.copy(tt.quaternion)):H?At.material.color.setHex(I2):At.material.color.setHex(Zy)}e.forEach((vt,At)=>{const T=At===dt;vt.material.color.setHex(T?Wy:qy),vt.material.opacity=T?.92:dt===-1?.6:.35});for(const vt of W.debris){const At=f.get(vt.id);At&&(vt.threatened&&!at&&(at=vt),At.marker.position.set(vt.position.x,vt.position.y,vt.position.z),At.marker.rotation.x=W.simTime*.65,At.marker.rotation.y=W.simTime*.45,At.marker.scale.setScalar(vt.threatened?1.45:1),At.material.color.setHex(vt.threatened?z2:Cu))}i.forEach(({id:vt,line:At})=>{const T=W.debris.find(ht=>ht.id===vt),H=!!(T!=null&&T.threatened);At.material.color.setHex(H?jy:Cu),At.material.opacity=H?.55:.14}),k?(E.visible=!0,E.position.set(k.position.x,k.position.y,k.position.z),E.quaternion.copy(tt.quaternion)):E.visible=!1,at?(A.visible=!0,A.position.set(at.position.x,at.position.y,at.position.z),A.quaternion.copy(tt.quaternion)):A.visible=!1;const K=O2(x,mt),et=w.getAttribute("position"),J=w.getAttribute("color"),ct=Math.min(K.length,y);for(let vt=0;vt<ct;vt++){const At=K[vt],T=l.get(At.from),H=l.get(At.to);if(!T||!H)continue;et.setXYZ(vt*2,T.anchor.position.x,T.anchor.position.y,T.anchor.position.z),et.setXYZ(vt*2+1,H.anchor.position.x,H.anchor.position.y,H.anchor.position.z);const ht=mt?At.group==="A"?F2:H2:B2;L.setHex(ht),J.setXYZ(vt*2,L.r,L.g,L.b),J.setXYZ(vt*2+1,L.r,L.g,L.b)}w.setDrawRange(0,ct*2),et.needsUpdate=!0,J.needsUpdate=!0}function F(){h.dispose(),d.dispose(),p.dispose(),g.dispose(),v.dispose(),m.dispose(),M.dispose(),w.dispose(),V.dispose(),e.forEach(W=>{W.geometry.dispose(),W.material.dispose()}),i.forEach(({line:W})=>{W.geometry.dispose(),W.material.dispose()}),l.forEach(W=>W.material.dispose()),f.forEach(W=>W.material.dispose())}return{group:o,hitTargets:s,setSelected:N,applySnapshot:R,dispose:F}}function V2({selectedId:o,isPlaying:e,resetToken:i,simOverrides:s,partitioned:l,onSelect:f,onSnapshot:h}){const d=Le.useRef(null),p=Le.useRef(null),g=Le.useRef(e),v=Le.useRef(s),m=Le.useRef(!!l),S=Le.useRef(0),M=Le.useRef(-1/0),E=Le.useRef(f),A=Le.useRef(h);return Le.useEffect(()=>{E.current=f},[f]),Le.useEffect(()=>{A.current=h},[h]),Le.useEffect(()=>{g.current=e},[e]),Le.useEffect(()=>{v.current=s},[s]),Le.useEffect(()=>{m.current=!!l},[l]),Le.useEffect(()=>{var x;(x=p.current)==null||x.setSelected(o)},[o]),Le.useEffect(()=>{var x;S.current=0,M.current=-1/0,(x=A.current)==null||x.call(A,ro(0))},[i]),Le.useEffect(()=>{const x=d.current;if(!x)return;const y=new ub;y.background=new Re(461327);const U=x.clientWidth||window.innerWidth,O=x.clientHeight||window.innerHeight,w=new Ti(42,U/O,.1,100),V=U<O;w.position.set(V?5.8:4.6,V?3.3:2.7,V?6.4:5);const z=new o2({antialias:!0,powerPreference:"high-performance"});z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),z.setSize(U,O),z.toneMapping=aS,z.toneMappingExposure=1.05,x.appendChild(z.domElement);const L=new c2(w,z.domElement);L.enableDamping=!0,L.dampingFactor=.06,L.enablePan=!1,L.rotateSpeed=.6,L.zoomSpeed=.85,L.minDistance=2.6,L.maxDistance=12;const I=new xb(9413822,.85);y.add(I);const N=new dy(15791352,1.85);N.position.set(6,4,5),y.add(N);const R=new dy(6258590,.65);R.position.set(-5,-2,-5),y.add(R);const F=260,W=new Float32Array(F*3);for(let Lt=0;Lt<F;Lt++){const Tt=24+Math.random()*18,ie=Math.random()*Math.PI*2,kt=Math.acos(2*Math.random()-1);W[Lt*3]=Tt*Math.sin(kt)*Math.cos(ie),W[Lt*3+1]=Tt*Math.cos(kt),W[Lt*3+2]=Tt*Math.sin(kt)*Math.sin(ie)}const tt=new jn;tt.setAttribute("position",new di(W,3));const mt=new RS({color:8097443,size:.06,sizeAttenuation:!0,transparent:!0,opacity:.5}),dt=new mb(tt,mt);y.add(dt);const k=E2(),at=new bl(jp,64,48),K=new Yp({map:k,roughness:.9,metalness:.05}),et=new Pn(at,K);et.rotation.z=zu.degToRad(23.4),y.add(et);const J=new bl(jp*1.004,48,32),ct=new fo({color:4547458,wireframe:!1,transparent:!0,opacity:.06,depthWrite:!1}),vt=new Pn(J,ct);et.add(vt);const At=G2();p.current=At,y.add(At.group);const T=new Eb,H=new le;let ht=0,rt=0;function St(Lt){const Tt=z.domElement.getBoundingClientRect();H.x=(Lt.clientX-Tt.left)/Tt.width*2-1,H.y=-((Lt.clientY-Tt.top)/Tt.height)*2+1}function zt(Lt){St(Lt),T.setFromCamera(H,w);const Tt=T.intersectObjects(At.hitTargets,!1);return Tt.length>0?Tt[0].object.userData.satelliteId:null}function Ct(Lt){ht=Lt.clientX,rt=Lt.clientY}function bt(Lt){var ie;Math.hypot(Lt.clientX-ht,Lt.clientY-rt)>6||(ie=E.current)==null||ie.call(E,zt(Lt))}function wt(Lt){if(Lt.pointerType==="touch")return;const Tt=zt(Lt);z.domElement.style.cursor=Tt?"pointer":"grab"}z.domElement.style.cursor="grab",z.domElement.addEventListener("pointerdown",Ct),z.domElement.addEventListener("pointerup",bt),z.domElement.addEventListener("pointermove",wt);const Jt=new ResizeObserver(Lt=>{const Tt=Lt[0];if(!Tt)return;const ie=Tt.contentRect.width,kt=Tt.contentRect.height;ie===0||kt===0||(w.aspect=ie/kt,w.updateProjectionMatrix(),z.setSize(ie,kt))});Jt.observe(x);let G=0,en=performance.now();function se(Lt){var P;G=requestAnimationFrame(se);const Tt=Math.min((Lt-en)/1e3,.1);en=Lt,g.current&&(S.current+=Tt);const ie=S.current,kt=ro(ie,v.current);et.rotation.y=ie*.035,At.applySnapshot(kt,w,m.current),Lt-M.current>=100&&(M.current=Lt,(P=A.current)==null||P.call(A,kt)),L.update(),z.render(y,w)}return G=requestAnimationFrame(se),()=>{cancelAnimationFrame(G),Jt.disconnect(),z.domElement.removeEventListener("pointerdown",Ct),z.domElement.removeEventListener("pointerup",bt),z.domElement.removeEventListener("pointermove",wt),L.dispose(),At.dispose(),tt.dispose(),mt.dispose(),at.dispose(),K.dispose(),k.dispose(),J.dispose(),ct.dispose(),z.dispose(),z.domElement.parentNode===x&&x.removeChild(z.domElement),p.current=null}},[]),Pt.jsx("div",{ref:d,className:"scene-container","aria-label":"Interactive 3D Earth and simulated satellite constellation"})}const X2=20,k2=jp+.25,Y2=.001,q2=60;function W2(o){return[{id:"MN-01",satelliteId:o,label:"Altitude raise (+0.12 u)",delta:{radiusDelta:.12},fuelCost:6},{id:"MN-02",satelliteId:o,label:"Altitude lower (-0.28 u)",delta:{radiusDelta:-.28},fuelCost:10},{id:"MN-03",satelliteId:o,label:"Altitude raise (+0.34 u)",delta:{radiusDelta:.34},fuelCost:14}]}function j2(o,e){return o?o instanceof Map?o.get(e):o[e]:null}function Z2(o,e){const i=e==null?void 0:e.state;return i&&typeof i.radius=="number"&&typeof i.inclinationDeg=="number"&&typeof i.raanDeg=="number"&&typeof i.speed=="number"&&typeof i.initialPhase=="number"?{...o,radius:i.radius,inclinationDeg:i.inclinationDeg,raanDeg:i.raanDeg,speed:i.speed,initialPhase:i.initialPhase}:o}function K2(o,e,i,s={}){const l=s.threshold??mm,f=!!s.partitioned,h=s.lookAheadSeconds??gm,d=s.stepSeconds??zS,p=s.minFuelReserve??X2,g=s.minOrbitRadius??k2,v=s.maxPeerDataAge??q2,m=s.marginPerSecond??Y2,S=s.peerKnowledge??null,M=vm(s.orbitOverrides),E=M.find(R=>R.id===o);if(!E)return{approved:!1,manoeuvreId:e.id,reason:`Unknown satellite ${o}`,minDistance:0,closestObjectId:null,fuelAfter:0};let A=0;const x=new Map;if(f&&S)for(const R of M){if(R.id===o)continue;const F=j2(S,R.id);if(!F)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: missing peer data for ${R.id} during partition`,minDistance:null,closestObjectId:R.id,fuelAfter:null,stale:!0};const W=Math.max(0,i-F.timestamp);if(W>v)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: stale peer data for ${R.id} (age ${W.toFixed(1)}s > ${v.toFixed(1)}s limit)`,minDistance:null,closestObjectId:R.id,fuelAfter:null,stale:!0};W>A&&(A=W),x.set(R.id,Z2(R,F))}const y=f?A*m:0,U=l+y,O=typeof s.currentFuel=="number"?s.currentFuel:E.baseFuel,w=Math.round(O-e.fuelCost);if(w<p)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: fuel after burn ${w}% < ${p}% reserve`,minDistance:null,closestObjectId:null,fuelAfter:w};const V=FS(E,e.delta);if(V.radius<g)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: orbit radius ${V.radius.toFixed(2)} u < ${g.toFixed(2)} u floor`,minDistance:null,closestObjectId:null,fuelAfter:w};let z=1/0,L=null,I=0;for(let R=0;R<=h+1e-9;R+=d){const F=i+R,W=Zs(V,F).position;for(const tt of Rl){const mt=Zp(W,Zs(tt,F).position);mt<z&&(z=mt,L=tt.id,I=R)}for(const tt of M){if(tt.id===o)continue;const mt=x.get(tt.id)??tt,dt=Zp(W,Zs(mt,F).position);dt<z&&(z=dt,L=tt.id,I=R)}}const N=f&&y>0?` (incl. +${y.toFixed(3)} u margin for ${A.toFixed(1)}s data age)`:"";return z<=U?{approved:!1,manoeuvreId:e.id,reason:`Rejected: ${z.toFixed(3)} u ≤ ${U.toFixed(3)} u${N} vs ${L} at T+${(i+I).toFixed(1)}s`,minDistance:z,closestObjectId:L,tcaOffset:I,fuelAfter:w,threshold:U,ageMargin:y}:{approved:!0,manoeuvreId:e.id,reason:`Approved: min ${z.toFixed(3)} u > ${U.toFixed(3)} u${N} vs ${L}; fuel after ${w}% ≥ ${p}%`,minDistance:z,closestObjectId:L,tcaOffset:I,fuelAfter:w,threshold:U,ageMargin:y}}const Q2=4,J2=1,GS=4,Gu=40,Vu=35,$2=35,tw=[{id:"OBS-01",name:"Coastal Flood Watch",priority:"High",ownerId:"SAT-07",preferredInclinationDeg:52},{id:"OBS-02",name:"Polar Ice Survey",priority:"Medium",ownerId:"SAT-02",preferredInclinationDeg:52},{id:"OBS-03",name:"Thermal Grid Check",priority:"Low",ownerId:"SAT-11",preferredInclinationDeg:80}];function ew(o,e){let i=null;const s=[],l=new Set(e),f=new Map;return{id:o,group:ds(o),updateState(h){i=h?{id:h.id,planeName:h.planeName,inclinationDeg:h.inclinationDeg,raanDeg:h.raanDeg,radius:h.radius,speed:h.speed,initialPhase:h.initialPhase,fuel:h.fuel,battery:h.battery,status:h.status}:null},getOwnState(){return i},recordPeerState(h,d,p){f.set(h,{state:{...d},timestamp:p})},getPeerKnowledge(){return new Map(f)},getAssignedMissions(){return Array.from(l)},receiveMessage(h){s.push(h)},getInbox(){return s.slice()},evaluateAnnouncement(h){if(!i)return{type:"REJECT",reason:"Own state unavailable"};if(i.status==="Alert")return{type:"REJECT",reason:"Satellite currently threatened"};const d=i.fuel<Gu,p=i.battery<Vu;if(d||p){const E=[];return d&&E.push(`fuel ${i.fuel}% < ${Gu}%`),p&&E.push(`battery ${i.battery}% < ${Vu}%`),{type:"REJECT",reason:`Low resources (${E.join(", ")})`}}const g=Math.abs(i.inclinationDeg-h.preferredInclinationDeg);if(g>$2)return{type:"REJECT",reason:`Inclination ${i.inclinationDeg}° cannot cover target (${h.preferredInclinationDeg}°)`};const v=l.size,m=Math.max(0,1-g/45),S=.35*(i.fuel/100)+.35*(i.battery/100)+.2*m-.25*v,M=Number(S.toFixed(4));return{type:"BID",score:M,fuel:i.fuel,battery:i.battery,workload:v,coverage:Number(m.toFixed(2)),reason:`Score ${M.toFixed(2)} (fuel ${i.fuel}%, bat ${i.battery}%, load ${v}, cov ${Math.round(m*100)}%)`}},acceptAward(h){l.add(h)},releaseTask(h){l.delete(h)},reset(h){i=null,s.length=0,f.clear(),l.clear(),h.forEach(d=>l.add(d))}}}function Qy(o){return o.map(e=>({...e,version:1,leaseExpiresAt:GS,provisionalClaims:[]}))}function nw(o={}){const e=o.timeoutSeconds??Q2,i=o.replyIntervalSeconds??.1,s=o.leaseDurationSeconds??GS,l=o.heartbeatIntervalSeconds??J2,f=o.missions??tw,h=o.proposeManoeuvres??W2,d=L2();let p=Qy(f);const g=new Map,v=[],m=new Set,S=[];let M={},E={},A=null,x=null,y=null,U=-1/0,O=0,w=0;function V(){for(const et of p)for(const J of g.values())J.id===et.ownerId?J.acceptAward(et.id):J.releaseTask(et.id)}function z(et){if(!(g.size>0))for(const J of et){const ct=p.filter(vt=>vt.ownerId===J.id).map(vt=>vt.id);g.set(J.id,ew(J.id,ct))}}function L(et){const J={id:++w,...et};v.push(J);const ct=Array.from(g.keys());return d.send(J,ct,(vt,At)=>{var T;(T=g.get(vt))==null||T.receiveMessage(At)}),J}function I(et){if(et-U<l-1e-9)return;U=et;const J=Array.from(g.keys());for(const ct of g.values()){const vt=ct.getOwnState();if(!vt)continue;const At={time:et,type:"HEARTBEAT",from:ct.id,to:"ALL",state:vt};d.send(At,J,(T,H)=>{var ht;(ht=g.get(T))==null||ht.recordPeerState(H.from,H.state,et)}),ct.recordPeerState(ct.id,vt,et);for(const T of p)T.ownerId===ct.id&&!d.isPartitioned()&&(T.leaseExpiresAt=et+s)}}function N(et){if(d.isPartitioned())for(const J of p){if(et<J.leaseExpiresAt-1e-9)continue;const ct=ds(J.ownerId),vt=ct==="A"?"B":"A";if(J.provisionalClaims.some(rt=>rt.group===vt))continue;const At=Array.from(g.values()).filter(rt=>{if(ds(rt.id)!==vt)return!1;const St=rt.getOwnState();return St&&St.status!=="Alert"&&St.fuel>=Gu&&St.battery>=Vu}).sort((rt,St)=>rt.id.localeCompare(St.id));if(At.length===0)continue;const T=At[0],H=J.version+1,ht=`Owner ${J.ownerId} (Group ${ct}) unreachable past lease T+${J.leaseExpiresAt.toFixed(1)}s; Group ${vt} provisional claim (v${H})`;J.provisionalClaims.push({ownerId:T.id,group:vt,version:H,claimedAt:et,reason:ht}),T.acceptAward(J.id),L({time:et,type:"PROVISIONAL_CLAIM",from:T.id,to:"ALL",taskId:J.id,version:H,reason:ht}),L({time:et,type:"CONFLICT",from:T.id,to:"ALL",taskId:J.id,reason:`Dual ownership on ${J.id}: ${J.ownerId} (v${J.version}) and ${T.id} (v${H})`})}}function R(et){for(const J of p){if(J.provisionalClaims.length===0)continue;const ct=g.get(J.ownerId),vt=ct==null?void 0:ct.getOwnState(),At=vt&&vt.status==="Nominal"&&vt.fuel>=Gu&&vt.battery>=Vu,T=[{ownerId:J.ownerId,version:J.version,isOriginal:!0},...J.provisionalClaims.map(St=>({ownerId:St.ownerId,version:St.version,isOriginal:!1}))];let H,ht;At?(H=T[0],ht=`original healthy owner ${H.ownerId} kept ${J.id}`):(T.sort((St,zt)=>zt.version!==St.version?zt.version-St.version:St.ownerId.localeCompare(zt.ownerId)),H=T[0],ht=`highest version v${H.version}, tie-break lowest ID → ${H.ownerId}`);const rt=Math.max(...T.map(St=>St.version));J.previousOwnerId=J.ownerId!==H.ownerId?J.ownerId:J.previousOwnerId,J.ownerId=H.ownerId,J.version=rt+1,J.leaseExpiresAt=et+s,J.provisionalClaims=[],V(),L({time:et,type:"RECONCILED",from:H.ownerId,to:"ALL",taskId:J.id,version:J.version,reason:`Resolved ${J.id} (${ht}; now v${J.version})`})}}function F(et=O){if(d.isPartitioned())return at();d.setPartitioned(!0);for(const J of p)J.leaseExpiresAt=et+s;return L({time:et,type:"PARTITION",from:"BUS",to:"ALL",reason:"Communication link lost — split into Group A (SAT-01–06) and Group B (SAT-07–12)"}),at()}function W(et=O){return d.isPartitioned()&&(d.setPartitioned(!1),L({time:et,type:"RECONNECT",from:"BUS",to:"ALL",reason:"Communication link restored — reconciling mission ownership"}),R(et),U=-1/0,I(et)),at()}function tt(et,J,ct,vt){const At=vt.satellites.find(wt=>wt.id===et),T=At?At.fuel:void 0,H=h(et),ht=[];for(const wt of H){L({time:ct,incidentId:J,type:"PROPOSE",from:et,to:"VALIDATOR",manoeuvreId:wt.id,reason:`${wt.id} ${wt.label} (fuel cost ${wt.fuelCost}%, simplified simulated)`});const Jt=g.get(et),G=K2(et,wt,ct,{orbitOverrides:M,currentFuel:T,partitioned:d.isPartitioned(),peerKnowledge:Jt?Jt.getPeerKnowledge():null});ht.push({candidate:wt,verdict:G}),L({time:ct,incidentId:J,type:G.approved?"APPROVED":"REJECTED",from:"VALIDATOR",to:et,manoeuvreId:wt.id,reason:`${wt.id} ${G.reason}`})}const rt=ht.filter(wt=>wt.verdict.approved).sort((wt,Jt)=>wt.candidate.fuelCost-Jt.candidate.fuelCost);if(rt.length===0){A={incidentId:J,satelliteId:et,status:"NO_SAFE_MANOEUVRE",selected:null,fuelDeducted:0,threatCleared:!1,evaluations:ht,reason:"No safe manoeuvre — orbit unchanged"},L({time:ct,incidentId:J,type:"NO_SAFE_MANOEUVRE",from:"VALIDATOR",to:"ALL",reason:A.reason});return}const{candidate:St,verdict:zt}=rt[0];M={...M,[et]:St.delta},E={...E,[et]:(E[et]??0)+St.fuelCost},L({time:ct,incidentId:J,type:"APPLIED",from:et,to:"ALL",manoeuvreId:St.id,reason:`Applied ${St.id} ${St.label}; fuel deducted ${St.fuelCost}% (simplified simulated)`});const bt=!HS(ct,{orbitOverrides:M}).some(wt=>wt.satelliteId===et);A={incidentId:J,satelliteId:et,status:"APPLIED",selected:St,verdict:zt,fuelDeducted:St.fuelCost,threatCleared:bt,evaluations:ht,reason:bt?`Threat cleared after ${St.id} (min ${zt.minDistance.toFixed(3)} u)`:`Threat remains after ${St.id}`},L({time:ct,incidentId:J,type:bt?"THREAT_CLEARED":"NO_SAFE_MANOEUVRE",from:"VALIDATOR",to:"ALL",manoeuvreId:St.id,reason:A.reason})}function mt(et,J){if(!x)return;const ct=x,vt=g.get(ct.initiatorId),At=ct.bids.slice().sort((T,H)=>H.score!==T.score?H.score-T.score:T.from.localeCompare(H.from));if(At.length===0)ct.status="NO_BIDDER",ct.closedAt=et,ct.reason="No eligible bids received before timeout",L({time:et,incidentId:ct.incidentId,type:"NO_BIDDER",from:ct.initiatorId,to:"ALL",taskId:ct.taskId,reason:ct.reason});else{const T=At[0];ct.status="AWARDED",ct.winnerId=T.from,ct.winningScore=T.score,ct.closedAt=et,ct.reason=`Highest bid ${T.score.toFixed(2)} (${T.reason})`,L({time:et,incidentId:ct.incidentId,type:"AWARD",from:ct.initiatorId,to:T.from,taskId:ct.taskId,score:T.score,reason:`Awarded ${ct.taskId} to ${T.from} (score ${T.score.toFixed(2)})`});const H=g.get(T.from);H&&H.acceptAward(ct.taskId),vt&&vt.releaseTask(ct.taskId);const ht=p.find(rt=>rt.id===ct.taskId);ht&&(ht.ownerId=T.from,ht.previousOwnerId=ct.initiatorId,ht.version+=1,ht.leaseExpiresAt=et+s),V(),L({time:et,incidentId:ct.incidentId,type:"CONFIRM",from:T.from,to:ct.initiatorId,taskId:ct.taskId,reason:`Accepted ${ct.taskId} (${ct.taskName}, ${ct.priority} priority)`}),J&&tt(ct.initiatorId,ct.incidentId,et,J)}y={...ct,bids:ct.bids.slice(),rejections:ct.rejections.slice()},x=null}function dt(et){z(et.satellites);for(const ct of et.satellites){const vt=g.get(ct.id);vt&&vt.updateState(ct)}const J=et.simTime;if(O=J,I(J),N(J),!x)for(const ct of et.alerts){if(ct.satelliteId!=="SAT-07")continue;const vt=`${ct.satelliteId}:${ct.debrisId}:${Math.round(ct.tcaTime)}`;if(m.has(vt))continue;const At=g.get(ct.satelliteId),T=At?At.getAssignedMissions():[];if(T.length===0)continue;const H={High:3,Medium:2,Low:1},rt=T.map(Ct=>p.find(bt=>bt.id===Ct)).filter(Boolean).sort((Ct,bt)=>(H[bt.priority]??0)-(H[Ct.priority]??0))[0];if(!rt)continue;m.add(vt);const St=L({time:J,incidentId:vt,type:"ANNOUNCE",from:ct.satelliteId,to:"ALL",taskId:rt.id,taskName:rt.name,priority:rt.priority,preferredInclinationDeg:rt.preferredInclinationDeg,reason:`Threat ${ct.debrisId} (min ${ct.distance.toFixed(3)} u, TCA ${ct.timeToClosestApproach.toFixed(1)}s); requesting handover`}),zt=Array.from(g.values()).filter(Ct=>Ct.id!==ct.satelliteId).sort((Ct,bt)=>Ct.id.localeCompare(bt.id));x={incidentId:vt,initiatorId:ct.satelliteId,taskId:rt.id,taskName:rt.name,priority:rt.priority,startedAt:J,deadline:J+e,expectedReplies:zt.length,receivedReplies:0,bids:[],rejections:[],status:"OPEN",winnerId:null,reason:"Awaiting peer bids"},zt.forEach((Ct,bt)=>{const wt=Ct.evaluateAnnouncement(St),Jt=J+(bt+1)*i;S.push({incidentId:vt,deliverAt:Jt,from:Ct.id,to:ct.satelliteId,taskId:rt.id,decision:wt})});break}if(x){for(let At=S.length-1;At>=0;At--){const T=S[At];if(T.incidentId===x.incidentId&&!(T.deliverAt>J+1e-9))if(S.splice(At,1),x.receivedReplies+=1,T.decision.type==="BID"){const H=L({time:J,incidentId:T.incidentId,type:"BID",from:T.from,to:T.to,taskId:T.taskId,score:T.decision.score,reason:T.decision.reason});x.bids.push(H)}else{const H=L({time:J,incidentId:T.incidentId,type:"REJECT",from:T.from,to:T.to,taskId:T.taskId,reason:T.decision.reason});x.rejections.push(H)}}const ct=J>=x.deadline-1e-9;if(x.receivedReplies>=x.expectedReplies||ct){for(let At=S.length-1;At>=0;At--)S[At].incidentId===x.incidentId&&S.splice(At,1);mt(J,et)}}return at()}function k(){return{orbitOverrides:{...M},fuelDeductions:{...E}}}function at(){return{partitioned:d.isPartitioned(),missions:p.map(et=>({...et,provisionalClaims:et.provisionalClaims.map(J=>({...J}))})),messages:v.slice(),manoeuvre:A?{...A}:null,simOverrides:k(),negotiation:x?{...x,bids:x.bids.slice(),rejections:x.rejections.slice()}:y?{...y,bids:y.bids.slice(),rejections:y.rejections.slice()}:null}}function K(){d.reset(),p=Qy(f),v.length=0,m.clear(),S.length=0,M={},E={},A=null,x=null,y=null,U=-1/0,O=0,w=0;for(const[et,J]of g.entries()){const ct=p.filter(vt=>vt.ownerId===et).map(vt=>vt.id);J.reset(ct)}return at()}return{step:dt,getState:at,getSimOverrides:k,disconnect:F,reconnect:W,isPartitioned:()=>d.isPartitioned(),reset:K,agents:g,messageBus:d}}const iw=.55,aw=[{docId:"PROC-COL-01",title:"Collision Response Procedure",section:"Detection Threshold",synthetic:!0,excerpt:"Conjunction screening scans all 12 satellites against all 6 synthetic debris objects over a 30-second look-ahead window in 0.25-second steps. An alert is raised whenever predicted minimum separation falls at or below the 0.25 u distance threshold."},{docId:"PROC-COL-01",title:"Collision Response Procedure",section:"Candidate Avoidance Manoeuvres",synthetic:!0,excerpt:"After task handover is awarded, the threatened satellite proposes simplified, simulated circular-orbit changes: MN-01 (+0.12 u, fuel cost 6%), MN-02 (-0.28 u, fuel cost 10%), and MN-03 (+0.34 u, fuel cost 14%)."},{docId:"PROC-COL-01",title:"Collision Response Procedure",section:"Validator Checks",synthetic:!0,excerpt:"The deterministic onboard validator checks every candidate against all 6 debris objects and all 11 other satellites over the 30-second look-ahead window, plus the minimum fuel reserve (20% remaining after burn) and minimum orbit radius floor (1.75 u). Agents cannot override a validator verdict."},{docId:"PROC-COL-01",title:"Collision Response Procedure",section:"Partition Margin and Execution",synthetic:!0,excerpt:"During a communication partition, unreachable satellites are predicted from their last-known circular orbit parameters. The required clearance margin grows by +0.001 u per second of peer data age, up to a 60s maximum age limit beyond which approval is withheld as stale data. Only the lowest-cost approved manoeuvre is applied and deducted from fuel. If no candidate passes, the system records No safe manoeuvre and leaves the orbit unchanged."},{docId:"PROC-HND-01",title:"Task Handover Procedure",section:"Trigger and Announcement",synthetic:!0,excerpt:"When SAT-07 receives a distance-threshold alert while owning an observation mission (OBS-01), it initiates one Contract Net handover negotiation per incident. It broadcasts an ANNOUNCE message containing the task ID, name, priority, and preferred orbital inclination."},{docId:"PROC-HND-01",title:"Task Handover Procedure",section:"Bid Eligibility and Rejections",synthetic:!0,excerpt:"Each peer evaluates the announcement using only its own local state. An agent rejects the request if it is currently threatened (Alert), lacks minimum resources (fuel < 40% or battery < 35%), or cannot cover the target inclination (delta > 35°). Rejections must include a clear reason."},{docId:"PROC-HND-01",title:"Task Handover Procedure",section:"Scoring and Award",synthetic:!0,excerpt:"Eligible agents submit a BID scored as 0.35 * (fuel / 100) + 0.35 * (battery / 100) + 0.20 * coverage - 0.25 * workload. Bidding closes when all peers reply or after the 4s bounded timeout. The highest score wins (ties broken by lowest satellite ID), receiving an AWARD and replying with CONFIRM."},{docId:"PROC-HND-01",title:"Task Handover Procedure",section:"No Bidder and Single Ownership",synthetic:!0,excerpt:"If zero eligible bids arrive before timeout, the initiator logs NO_BIDDER and retains the mission. When a handover completes, mission reconciliation enforces that every observation mission has exactly one active owner."},{docId:"PROC-COM-01",title:"Communication Loss and Recovery Procedure",section:"Message Bus Partition",synthetic:!0,excerpt:"All agent messages pass through the message bus. When disconnected, the constellation splits into Group A (SAT-01–SAT-06) and Group B (SAT-07–SAT-12). Cross-group messages and heartbeats are blocked; agents keep only the last-known state and timestamp received from each unreachable peer."},{docId:"PROC-COM-01",title:"Communication Loss and Recovery Procedure",section:"Heartbeats and Lease Expiry",synthetic:!0,excerpt:"Agents broadcast heartbeats every 1s to refresh peer state timestamps and renew ownership leases (4s duration). During a partition, cross-group leases stop renewing and expire once simTime reaches leaseExpiresAt."},{docId:"PROC-COM-01",title:"Communication Loss and Recovery Procedure",section:"Provisional Claim and Conflict",synthetic:!0,excerpt:"When an owner is unreachable past lease expiry, the lowest-ID healthy eligible satellite in the other group may issue a PROVISIONAL_CLAIM with an incremented version number. A CONFLICT message is logged because the mission is temporarily owned by both groups."},{docId:"PROC-COM-01",title:"Communication Loss and Recovery Procedure",section:"Reconnect Reconciliation",synthetic:!0,excerpt:"When communication is restored, conflicts resolve deterministically. A reachable, healthy original owner (Nominal, fuel >= 40%, battery >= 35%) retains the task. Otherwise the claimant with the highest version wins, breaking ties by lowest satellite ID. The winning record advances its version, clears provisional claims, renews the lease, and logs RECONCILED."}],sw=new Set(["a","an","and","are","as","at","be","by","for","from","if","in","is","it","of","on","or","that","the","this","to","with","when"]);function VS(o){return String(o||"").toLowerCase().replace(/[^a-z0-9_-]+/g," ").split(/\s+/).filter(e=>e.length>1&&!sw.has(e))}const Jy=1.2,$y=.75,Wu=aw.map(o=>{const e=VS(`${o.title} ${o.section} ${o.excerpt}`),i=new Map;for(const s of e)i.set(s,(i.get(s)??0)+1);return{chunk:o,tokens:e,termFreq:i,length:e.length}}),XS=Wu.length,rw=Wu.reduce((o,e)=>o+e.length,0)/Math.max(1,XS),Kp=new Map;for(const o of Wu)for(const e of o.termFreq.keys())Kp.set(e,(Kp.get(e)??0)+1);function ow(o,e={}){const i=e.limit??3,s=e.minScore??iw,l=VS(o);if(l.length===0)return{results:[],message:"No matching procedure"};const f=Array.from(new Set(l)),h=[];for(const p of Wu){let g=0;for(const v of f){const m=p.termFreq.get(v)??0;if(m===0)continue;const S=Kp.get(v)??0,M=Math.log((XS-S+.5)/(S+.5)+1),E=m+Jy*(1-$y+$y*(p.length/rw));g+=M*(m*(Jy+1)/E)}g>=s&&h.push({docId:p.chunk.docId,title:p.chunk.title,section:p.chunk.section,excerpt:p.chunk.excerpt,synthetic:!0,score:Number(g.toFixed(3))})}h.sort((p,g)=>g.score-p.score);const d=h.slice(0,i);return{results:d,message:d.length===0?"No matching procedure":null}}const lw=new Set(["ANNOUNCE","AWARD","CONFIRM","NO_BIDDER","PROPOSE","APPROVED","REJECTED","APPLIED","THREAT_CLEARED","NO_SAFE_MANOEUVRE","PARTITION","RECONNECT","PROVISIONAL_CLAIM","CONFLICT","RECONCILED"]);function cw(o){if(!o||!lw.has(o.type))return null;const e=`${o.type.replace(/_/g," ")} ${o.reason??""}`;return ow(e,{limit:1}).results[0]??{notFound:!0,message:"No matching procedure"}}function tS(o){return`${o.x.toFixed(2)}, ${o.y.toFixed(2)}, ${o.z.toFixed(2)}`}function eS(o){return`T+${o.toFixed(1).padStart(5,"0")}s`}function uw(){var L;const[o,e]=Le.useState(null),[i,s]=Le.useState(null),[l,f]=Le.useState(!0),[h,d]=Le.useState(0),[p,g]=Le.useState(()=>typeof window<"u"?window.innerWidth>640:!0),v=Le.useRef(null);v.current||(v.current=nw());const[m,S]=Le.useState(()=>ro(0)),[M,E]=Le.useState(()=>v.current.step(ro(0))),A=Le.useCallback(I=>{const N=v.current.step(I),R=N.simOverrides,F=Object.keys(R.orbitOverrides).length>0||Object.keys(R.fuelDeductions).length>0?ro(I.simTime,R):I;S(F),E(N)},[]),x=Le.useCallback(()=>{const I=ro(0);v.current.reset(),s(null),S(I),E(v.current.step(I)),d(N=>N+1)},[]),y=Le.useCallback(()=>{const I=v.current.isPartitioned()?v.current.reconnect(m.simTime):v.current.disconnect(m.simTime);E(I)},[m.simTime]),U=Le.useMemo(()=>m.satellites.find(I=>I.id===o)??null,[m.satellites,o]),O=Le.useMemo(()=>U?M.missions.filter(I=>I.ownerId===U.id):[],[M.missions,U]),w=m.alerts[0]??null,V=M.negotiation,z=M.manoeuvre;return Pt.jsxs("div",{className:"app",children:[Pt.jsx(V2,{selectedId:o,isPlaying:l,resetToken:h,simOverrides:M.simOverrides,partitioned:M.partitioned,onSelect:e,onSnapshot:A}),Pt.jsxs("header",{className:"hud-top",children:[Pt.jsxs("div",{className:"brand-group",children:[Pt.jsxs("div",{className:"brand",children:[Pt.jsx("h1",{className:"brand-title",children:"ORBITAL"}),Pt.jsx("span",{className:"sim-label",children:"Simulated data"})]}),Pt.jsxs("p",{className:"hud-meta",children:["12 satellites · 6 debris · ",M.partitioned?"Partition A | B":"Links connected"]})]}),Pt.jsxs("div",{className:"sim-controls",role:"group","aria-label":"Simulation controls",children:[Pt.jsx("span",{className:"sim-clock","aria-label":"Simulation clock",children:eS(m.simTime)}),Pt.jsx("button",{type:"button",className:"ctrl-btn",onClick:()=>f(I=>!I),children:l?"Pause":"Play"}),Pt.jsx("button",{type:"button",className:`ctrl-btn ${M.partitioned?"ctrl-btn-alert":""}`,onClick:y,children:M.partitioned?"Reconnect":"Disconnect"}),Pt.jsx("button",{type:"button",className:"ctrl-btn",onClick:x,children:"Reset"})]})]}),w&&Pt.jsxs("button",{type:"button",className:"alert-banner",onClick:()=>e(w.satelliteId),"aria-live":"polite",children:[Pt.jsx("span",{className:"alert-tag",children:"Distance threshold"}),Pt.jsxs("span",{className:"alert-text",children:[w.satelliteId," / ",w.debrisId," · min"," ",w.distance.toFixed(3)," u (≤ ",w.threshold.toFixed(2)," u) · TCA"," ",w.timeToClosestApproach.toFixed(1),"s"]})]}),Pt.jsxs("aside",{className:`agent-panel ${p?"is-open":"is-collapsed"}`,"aria-label":"Agent negotiation log",children:[Pt.jsxs("div",{className:"agent-panel-header",children:[Pt.jsx("span",{className:"agent-panel-title",children:"Agent log"}),V&&Pt.jsx("span",{className:`neg-status neg-${V.status.toLowerCase()}`,children:V.status==="AWARDED"?`${V.taskId} → ${V.winnerId}`:V.status==="NO_BIDDER"?"No bidder":"Open"}),Pt.jsx("button",{type:"button",className:"ctrl-btn panel-toggle",onClick:()=>g(I=>!I),children:p?"Hide":"Log"})]}),p&&Pt.jsxs(Pt.Fragment,{children:[Pt.jsx("ul",{className:"mission-list","aria-label":"Observation missions",children:M.missions.map(I=>{var F,W;const N=((F=I.provisionalClaims)==null?void 0:F.length)>0,R=((W=I.provisionalClaims)==null?void 0:W.map(tt=>tt.ownerId))??[];return Pt.jsxs("li",{className:"mission-item",children:[Pt.jsx("span",{className:"mission-id",children:I.id}),Pt.jsxs("span",{className:"mission-prio",children:["v",I.version]}),Pt.jsx("span",{className:`mission-owner ${N?"owner-conflict":""}`,children:N?`${I.ownerId} + ${R.join(", ")}`:I.previousOwnerId?`${I.previousOwnerId} → ${I.ownerId}`:I.ownerId})]},I.id)})}),Pt.jsx("ol",{className:"message-log","aria-live":"polite",children:M.messages.length===0?Pt.jsx("li",{className:"log-empty",children:"No negotiation messages yet"}):M.messages.map(I=>{const N=cw(I);return Pt.jsxs("li",{className:"log-item",children:[Pt.jsxs("div",{className:"log-meta",children:[Pt.jsx("span",{className:"log-time",children:eS(I.time)}),Pt.jsx("span",{className:`log-type type-${I.type.toLowerCase()}`,children:I.type}),Pt.jsxs("span",{className:"log-route",children:[I.from," → ",I.to]})]}),Pt.jsx("p",{className:"log-reason",children:I.reason}),N&&(N.notFound?Pt.jsx("span",{className:"log-source-empty",children:N.message}):Pt.jsxs("button",{type:"button",className:"log-source-btn",onClick:()=>s(N),children:[N.docId," · ",N.section]}))]},I.id)})}),Pt.jsxs("p",{className:"agent-sub",children:["Contract Net · Simplified simulated manoeuvres",z?` · ${z.status==="NO_SAFE_MANOEUVRE"?"No safe manoeuvre":`${(L=z.selected)==null?void 0:L.id} ${z.threatCleared?"cleared threat":"applied"}`}`:""]})]})]}),i&&Pt.jsxs("section",{className:"proc-modal",role:"dialog","aria-label":"Procedure reference",children:[Pt.jsxs("div",{className:"proc-header",children:[Pt.jsx("span",{className:"proc-id",children:i.docId}),Pt.jsx("span",{className:"sim-label",children:"SYNTHETIC"}),Pt.jsx("button",{type:"button",className:"sat-close",onClick:()=>s(null),"aria-label":"Close procedure",children:"×"})]}),Pt.jsxs("p",{className:"proc-title",children:[i.title," — ",i.section]}),Pt.jsx("p",{className:"proc-excerpt",children:i.excerpt}),Pt.jsxs("p",{className:"agent-sub",children:["Local BM25 match (score ",i.score,") · Read-only"]})]}),Pt.jsx("footer",{className:"hud-bottom",children:U?Pt.jsxs("section",{className:"sat-readout","aria-live":"polite","aria-label":"Selected satellite state",children:[Pt.jsxs("div",{className:"sat-readout-row",children:[Pt.jsx("span",{className:"sat-id",children:U.id}),Pt.jsx("span",{className:`status-badge ${U.status==="Alert"?"status-alert":"status-nominal"}`,children:U.status}),Pt.jsx("button",{type:"button",className:"sat-close",onClick:()=>e(null),"aria-label":"Clear selection",children:"×"})]}),Pt.jsxs("dl",{className:"sat-grid",children:[Pt.jsxs("div",{children:[Pt.jsx("dt",{children:"Mission"}),Pt.jsx("dd",{children:U.mission})]}),Pt.jsxs("div",{children:[Pt.jsx("dt",{children:"Plane"}),Pt.jsxs("dd",{children:[U.planeName," · Grp ",ds(U.id)]})]}),Pt.jsxs("div",{children:[Pt.jsx("dt",{children:"Fuel"}),Pt.jsxs("dd",{children:[U.fuel,"%"]})]}),Pt.jsxs("div",{children:[Pt.jsx("dt",{children:"Battery"}),Pt.jsxs("dd",{children:[U.battery,"%"]})]}),O.length>0&&Pt.jsxs("div",{className:"sat-grid-wide",children:[Pt.jsx("dt",{children:"Obs Tasks"}),Pt.jsx("dd",{children:O.map(I=>`${I.id} (${I.priority})`).join(", ")})]}),Pt.jsxs("div",{className:"sat-grid-wide",children:[Pt.jsx("dt",{children:"Position (u)"}),Pt.jsx("dd",{children:tS(U.position)})]}),Pt.jsxs("div",{className:"sat-grid-wide",children:[Pt.jsx("dt",{children:"Velocity (u/s)"}),Pt.jsx("dd",{children:tS(U.velocity)})]})]}),Pt.jsx("p",{className:"sat-sub",children:"Simulated state · circular orbit"})]}):Pt.jsx("p",{className:"hud-hint",children:"Drag to rotate · Scroll or pinch to zoom · Tap a satellite"})})]})}LE.createRoot(document.getElementById("root")).render(Pt.jsx(Le.StrictMode,{children:Pt.jsx(uw,{})}));
