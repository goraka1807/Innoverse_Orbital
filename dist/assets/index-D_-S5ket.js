(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Sd={exports:{}},dl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mv;function vE(){if(Mv)return dl;Mv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return dl.Fragment=e,dl.jsx=i,dl.jsxs=i,dl}var Ev;function yE(){return Ev||(Ev=1,Sd.exports=vE()),Sd.exports}var kt=yE(),xd={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function SE(){if(Tv)return oe;Tv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(T){return T===null||typeof T!="object"?null:(T=M&&T[M]||T["@@iterator"],typeof T=="function"?T:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,y={};function L(T,F,ht){this.props=T,this.context=F,this.refs=y,this.updater=ht||A}L.prototype.isReactComponent={},L.prototype.setState=function(T,F){if(typeof T!="object"&&typeof T!="function"&&T!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,T,F,"setState")},L.prototype.forceUpdate=function(T){this.updater.enqueueForceUpdate(this,T,"forceUpdate")};function O(){}O.prototype=L.prototype;function w(T,F,ht){this.props=T,this.context=F,this.refs=y,this.updater=ht||A}var V=w.prototype=new O;V.constructor=w,x(V,L.prototype),V.isPureReactComponent=!0;var N=Array.isArray;function P(){}var B={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function C(T,F,ht){var rt=ht.ref;return{$$typeof:o,type:T,key:F,ref:rt!==void 0?rt:null,props:ht}}function G(T,F){return C(T.type,F,T.props)}function J(T){return typeof T=="object"&&T!==null&&T.$$typeof===o}function at(T){var F={"=":"=0",":":"=2"};return"$"+T.replace(/[=:]/g,function(ht){return F[ht]})}var gt=/\/+/g;function dt(T,F){return typeof T=="object"&&T!==null&&T.key!=null?at(""+T.key):F.toString(36)}function k(T){switch(T.status){case"fulfilled":return T.value;case"rejected":throw T.reason;default:switch(typeof T.status=="string"?T.then(P,P):(T.status="pending",T.then(function(F){T.status==="pending"&&(T.status="fulfilled",T.value=F)},function(F){T.status==="pending"&&(T.status="rejected",T.reason=F)})),T.status){case"fulfilled":return T.value;case"rejected":throw T.reason}}throw T}function it(T,F,ht,rt,St){var It=typeof T;(It==="undefined"||It==="boolean")&&(T=null);var Ct=!1;if(T===null)Ct=!0;else switch(It){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(T.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=T._init,it(Ct(T._payload),F,ht,rt,St)}}if(Ct)return St=St(T),Ct=rt===""?"."+dt(T,0):rt,N(St)?(ht="",Ct!=null&&(ht=Ct.replace(gt,"$&/")+"/"),it(St,F,ht,"",function(Jt){return Jt})):St!=null&&(J(St)&&(St=G(St,ht+(St.key==null||T&&T.key===St.key?"":(""+St.key).replace(gt,"$&/")+"/")+Ct)),F.push(St)),1;Ct=0;var bt=rt===""?".":rt+":";if(N(T))for(var wt=0;wt<T.length;wt++)rt=T[wt],It=bt+dt(rt,wt),Ct+=it(rt,F,ht,It,St);else if(wt=E(T),typeof wt=="function")for(T=wt.call(T),wt=0;!(rt=T.next()).done;)rt=rt.value,It=bt+dt(rt,wt++),Ct+=it(rt,F,ht,It,St);else if(It==="object"){if(typeof T.then=="function")return it(k(T),F,ht,rt,St);throw F=String(T),Error("Objects are not valid as a React child (found: "+(F==="[object Object]"?"object with keys {"+Object.keys(T).join(", ")+"}":F)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Z(T,F,ht){if(T==null)return T;var rt=[],St=0;return it(T,rt,"","",function(It){return F.call(ht,It,St++)}),rt}function tt(T){if(T._status===-1){var F=T._result,ht=F();ht.then(function(rt){(T._status===0||T._status===-1)&&(T._status=1,T._result=rt,ht.status===void 0&&(ht.status="fulfilled",ht.value=rt))},function(rt){(T._status===0||T._status===-1)&&(T._status=2,T._result=rt,ht.status===void 0&&(ht.status="rejected",ht.reason=rt))}),T._status===-1&&(T._status=0,T._result=ht)}if(T._status===1)return T._result.default;throw T._result}var Q=typeof reportError=="function"?reportError:function(T){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var F=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof T=="object"&&T!==null&&typeof T.message=="string"?String(T.message):String(T),error:T});if(!window.dispatchEvent(F))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",T);return}console.error(T)};function ut(T){var F=B.T,ht={};ht.types=F!==null?F.types:null,B.T=ht;try{var rt=T(),St=B.S;St!==null&&St(ht,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(P,Q)}catch(It){Q(It)}finally{F!==null&&ht.types!==null&&(F.types=ht.types),B.T=F}}function vt(T){var F=B.T;if(F!==null){var ht=F.types;ht===null?F.types=[T]:ht.indexOf(T)===-1&&ht.push(T)}else ut(vt.bind(null,T))}var At={map:Z,forEach:function(T,F,ht){Z(T,function(){F.apply(this,arguments)},ht)},count:function(T){var F=0;return Z(T,function(){F++}),F},toArray:function(T){return Z(T,function(F){return F})||[]},only:function(T){if(!J(T))throw Error("React.Children.only expected to receive a single React element child.");return T}};return oe.Activity=m,oe.Children=At,oe.Component=L,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=w,oe.StrictMode=s,oe.Suspense=p,oe.ViewTransition=S,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,oe.__COMPILER_RUNTIME={__proto__:null,c:function(T){return B.H.useMemoCache(T)}},oe.addTransitionType=vt,oe.cache=function(T){return function(){return T.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(T,F,ht){if(T==null)throw Error("The argument must be a React element, but you passed "+T+".");var rt=x({},T.props),St=T.key;if(F!=null)for(It in F.key!==void 0&&(St=""+F.key),F)!U.call(F,It)||It==="key"||It==="__self"||It==="__source"||It==="ref"&&F.ref===void 0||(rt[It]=F[It]);var It=arguments.length-2;if(It===1)rt.children=ht;else if(1<It){for(var Ct=Array(It),bt=0;bt<It;bt++)Ct[bt]=arguments[bt+2];rt.children=Ct}return C(T.type,St,rt)},oe.createContext=function(T){return T={$$typeof:h,_currentValue:T,_currentValue2:T,_threadCount:0,Provider:null,Consumer:null},T.Provider=T,T.Consumer={$$typeof:f,_context:T},T},oe.createElement=function(T,F,ht){var rt,St={},It=null;if(F!=null)for(rt in F.key!==void 0&&(It=""+F.key),F)U.call(F,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(St[rt]=F[rt]);var Ct=arguments.length-2;if(Ct===1)St.children=ht;else if(1<Ct){for(var bt=Array(Ct),wt=0;wt<Ct;wt++)bt[wt]=arguments[wt+2];St.children=bt}if(T&&T.defaultProps)for(rt in Ct=T.defaultProps,Ct)St[rt]===void 0&&(St[rt]=Ct[rt]);return C(T,It,St)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(T){return{$$typeof:d,render:T}},oe.isValidElement=J,oe.lazy=function(T){return{$$typeof:v,_payload:{_status:-1,_result:T},_init:tt}},oe.memo=function(T,F){return{$$typeof:g,type:T,compare:F===void 0?null:F}},oe.startTransition=ut,oe.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},oe.use=function(T){return B.H.use(T)},oe.useActionState=function(T,F,ht){return B.H.useActionState(T,F,ht)},oe.useCallback=function(T,F){return B.H.useCallback(T,F)},oe.useContext=function(T){return B.H.useContext(T)},oe.useDebugValue=function(){},oe.useDeferredValue=function(T,F){return B.H.useDeferredValue(T,F)},oe.useEffect=function(T,F){return B.H.useEffect(T,F)},oe.useEffectEvent=function(T){return B.H.useEffectEvent(T)},oe.useId=function(){return B.H.useId()},oe.useImperativeHandle=function(T,F,ht){return B.H.useImperativeHandle(T,F,ht)},oe.useInsertionEffect=function(T,F){return B.H.useInsertionEffect(T,F)},oe.useLayoutEffect=function(T,F){return B.H.useLayoutEffect(T,F)},oe.useMemo=function(T,F){return B.H.useMemo(T,F)},oe.useOptimistic=function(T,F){return B.H.useOptimistic(T,F)},oe.useReducer=function(T,F,ht){return B.H.useReducer(T,F,ht)},oe.useRef=function(T){return B.H.useRef(T)},oe.useState=function(T){return B.H.useState(T)},oe.useSyncExternalStore=function(T,F,ht){return B.H.useSyncExternalStore(T,F,ht)},oe.useTransition=function(){return B.H.useTransition()},oe.version="19.3.1",oe}var bv;function Zp(){return bv||(bv=1,xd.exports=SE()),xd.exports}var Oe=Zp(),Md={exports:{}},pl={},Ed={exports:{}},Td={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Av;function xE(){return Av||(Av=1,(function(o){function e(k,it){var Z=k.length;k.push(it);t:for(;0<Z;){var tt=Z-1>>>1,Q=k[tt];if(0<l(Q,it))k[tt]=it,k[Z]=Q,Z=tt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var it=k[0],Z=k.pop();if(Z!==it){k[0]=Z;t:for(var tt=0,Q=k.length,ut=Q>>>1;tt<ut;){var vt=2*(tt+1)-1,At=k[vt],T=vt+1,F=k[T];if(0>l(At,Z))T<Q&&0>l(F,At)?(k[tt]=F,k[T]=Z,tt=T):(k[tt]=At,k[vt]=Z,tt=vt);else if(T<Q&&0>l(F,Z))k[tt]=F,k[T]=Z,tt=T;else break t}}return it}function l(k,it){var Z=k.sortIndex-it.sortIndex;return Z!==0?Z:k.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,m=null,S=3,M=!1,E=!1,A=!1,x=!1,y=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function w(k){for(var it=i(g);it!==null;){if(it.callback===null)s(g);else if(it.startTime<=k)s(g),it.sortIndex=it.expirationTime,e(p,it);else break;it=i(g)}}function V(k){if(A=!1,w(k),!E)if(i(p)!==null)E=!0,N||(N=!0,J());else{var it=i(g);it!==null&&dt(V,it.startTime-k)}}var N=!1,P=-1,B=5,U=-1;function C(){return x?!0:!(o.unstable_now()-U<B)}function G(){if(x=!1,N){var k=o.unstable_now();U=k;var it=!0;try{t:{E=!1,A&&(A=!1,L(P),P=-1),M=!0;var Z=S;try{e:{for(w(k),m=i(p);m!==null&&!(m.expirationTime>k&&C());){var tt=m.callback;if(typeof tt=="function"){m.callback=null,S=m.priorityLevel;var Q=tt(m.expirationTime<=k);if(k=o.unstable_now(),typeof Q=="function"){m.callback=Q,w(k),it=!0;break e}m===i(p)&&s(p),w(k)}else s(p);m=i(p)}if(m!==null)it=!0;else{var ut=i(g);ut!==null&&dt(V,ut.startTime-k),it=!1}}break t}finally{m=null,S=Z,M=!1}it=void 0}}finally{it?J():N=!1}}}var J;if(typeof O=="function")J=function(){O(G)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,gt=at.port2;at.port1.onmessage=G,J=function(){gt.postMessage(null)}}else J=function(){y(G,0)};function dt(k,it){P=y(function(){k(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(k){switch(S){case 1:case 2:case 3:var it=3;break;default:it=S}var Z=S;S=it;try{return k()}finally{S=Z}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(k,it){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var Z=S;S=k;try{return it()}finally{S=Z}},o.unstable_scheduleCallback=function(k,it,Z){var tt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?tt+Z:tt):Z=tt,k){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=Z+Q,k={id:v++,callback:it,priorityLevel:k,startTime:Z,expirationTime:Q,sortIndex:-1},Z>tt?(k.sortIndex=Z,e(g,k),i(p)===null&&k===i(g)&&(A?(L(P),P=-1):A=!0,dt(V,Z-tt))):(k.sortIndex=Q,e(p,k),E||M||(E=!0,N||(N=!0,J()))),k},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(k){var it=S;return function(){var Z=S;S=it;try{return k.apply(this,arguments)}finally{S=Z}}}})(Td)),Td}var Rv;function ME(){return Rv||(Rv=1,Ed.exports=xE()),Ed.exports}var bd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cv;function EE(){if(Cv)return On;Cv=1;var o=Zp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(v){return{$$typeof:f,_reason:v}},On.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},On.flushSync=function(v){var m=p.T,S=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=S,s.d.f()}},On.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},On.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},On.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:A}):S==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},On.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin);s.d.L(v,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},On.requestFormReset=function(v){s.d.r(v)},On.unstable_batchedUpdates=function(v,m){return v(m)},On.useFormState=function(v,m,S){return p.H.useFormState(v,m,S)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var wv;function TE(){if(wv)return bd.exports;wv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),bd.exports=EE(),bd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv;function bE(){if(Dv)return pl;Dv=1;var o=ME(),e=Zp(),i=TE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,r=c;break}if(b===r){_=!0,r=u,a=c;break}b=b.sibling}if(!_){for(b=c.child;b;){if(b===a){_=!0,a=c,r=u;break}if(b===r){_=!0,r=c,a=u;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,L=null;function O(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function w(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(y=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,B=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),at=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),ut=Symbol.for("react.activity"),vt=Symbol.for("react.legacy_hidden"),At=Symbol.for("react.memo_cache_sentinel"),T=Symbol.for("react.view_transition"),F=Symbol.for("react.recoverable"),ht=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=ht&&t[ht]||t["@@iterator"],typeof t=="function"?t:null)}var St=Symbol.for("react.client.reference");function It(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===St?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case at:return"Profiler";case J:return"StrictMode";case it:return"Suspense";case Z:return"SuspenseList";case ut:return"Activity";case T:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case dt:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tt:return n=t.displayName||null,n!==null?n:It(t.type)||"Memo";case Q:n=t._payload,t=t._init;try{return It(t(n))}catch{}}return null}var Ct=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Jt={pending:!1,data:null,method:null,action:null},H=[],en=-1;function se(t){return{current:t}}function Lt(t){0>en||(t.current=H[en],H[en]=null,en--)}function Tt(t,n){en++,H[en]=t.current,t.current=n}var ie=se(null),Xt=se(null),I=se(null),R=se(null);function ot(t,n){switch(Tt(I,n),Tt(Xt,t),Tt(ie,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?U0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=U0(n),t=N0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(ie),Tt(ie,t)}function xt(){Lt(ie),Lt(Xt),Lt(I)}function Et(t){var n=t.memoizedState;n!==null&&(Br._currentValue=n.memoizedState,Tt(R,t)),n=ie.current;var a=N0(n,t.type);n!==a&&(Tt(Xt,t),Tt(ie,a))}function yt(t){Xt.current===t&&(Lt(ie),Lt(Xt)),R.current===t&&(Lt(R),Br._currentValue=Jt)}var Zt,Bt;function Gt(t){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",Bt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+t+Bt}var ve=!1;function Dt(t,n){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Ot){var q=Ot}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Ot){q=Ot}_t=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){q=Ot}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Ot){if(Ot&&q&&typeof Ot.stack=="string")return[Ot.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),_=c[0],b=c[1];if(_&&b){var z=_.split(`
`),j=b.split(`
`);for(u=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;u<j.length&&!j[u].includes("DetermineComponentFrameRoot");)u++;if(r===z.length||u===j.length)for(r=z.length-1,u=j.length-1;1<=r&&0<=u&&z[r]!==j[u];)u--;for(;1<=r&&0<=u;r--,u--)if(z[r]!==j[u]){if(r!==1||u!==1)do if(r--,u--,0>u||z[r]!==j[u]){var lt=`
`+z[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Gt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==n&&n!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return Dt(t.type,!1);case 11:return Dt(t.type.render,!1);case 1:return Dt(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,qt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,ce=o.unstable_shouldYield,Be=o.unstable_requestPaint,Y=o.unstable_now,Ft=o.unstable_getCurrentPriorityLevel,pt=o.unstable_ImmediatePriority,Mt=o.unstable_UserBlockingPriority,Ht=o.unstable_NormalPriority,Vt=o.unstable_LowPriority,ue=o.unstable_IdlePriority,Qe=o.log,vn=o.unstable_setDisableYieldValue,be=null,je=null;function yn(t){if(typeof Qe=="function"&&vn(t),je&&typeof je.setStrictMode=="function")try{je.setStrictMode(be,t)}catch{}}var In=Math.clz32?Math.clz32:Mo,Ll=Math.log,$i=Math.LN2;function Mo(t){return t>>>=0,t===0?32:31-(Ll(t)/$i|0)|0}var ps=256,ms=262144,ta=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?u=Bi(r):(_&=b,_!==0?u=Bi(_):a||(a=b&~t,a!==0&&(u=Bi(a))))):(b=r&~c,b!==0?u=Bi(b):_!==0?u=Bi(_):a||(a=r&~t,a!==0&&(u=Bi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-In(a),u=1<<r;n|=t[r],a&=~u}return n}function Wc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function To(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function jc(t,n,a,r,u,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,j=t.hiddenUpdates;for(a=_&~a;0<a;){var lt=31-In(a),_t=1<<lt;b[lt]=0,z[lt]=-1;var q=j[lt];if(q!==null)for(j[lt]=null,lt=0;lt<q.length;lt++){var st=q[lt];st!==null&&(st.lane&=-536870913)}a&=~_t}r!==0&&Pl(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function Pl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-In(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-In(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:ct(a),(a&(t.suspendedLanes|n))!==0?0:a}function ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ft(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:mv(t.type))}function Rt(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var Nt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Nt,Pt="__reactProps$"+Nt,te="__reactContainer$"+Nt,re="__reactEvents$"+Nt,$t="__reactListeners$"+Nt,Ae="__reactHandles$"+Nt,we="__reactResources$"+Nt,Ye="__reactMarker$"+Nt,Ve="__reactLoad$"+Nt;function ye(t){delete t[Ut],delete t[Pt],delete t[$t],delete t[Ae]}function Kt(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[te]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Z0(t);t!==null;){if(a=t[Ut])return a;t=Z0(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[Ut]||t[te]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Sn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Ye]=!0}function zn(t){t[Ve]=void 0}var Ca=new Set,Xe={};function on(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},er={};function na(t){return ae.call(er,t)?!0:ae.call(Cn,t)?!1:Rn.test(t)?er[t]=!0:(Cn[t]=!0,!1)}var De=!1;function _m(){var t=De;return De=!1,t}function Il(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function vm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function BS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Zc(t){if(!t._valueTracker){var n=vm(t)?"checked":"value";t._valueTracker=BS(t,n,""+t[n])}}function ym(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=vm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var FS=/[\n"\\]/g;function pi(t){return t.replace(FS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Kc(t,n,a,r,u,c,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Qc(t,ni(t.value)):Qc(t,ni(n)):a!=null?Qc(t,ni(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ni(b):t.removeAttribute("name")}function Sm(t,n,a,r,u,c,_,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Zc(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Zc(t)}function Qc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function nr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function xm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function Mm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Zc(t)}function ir(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var HS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Em(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||HS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Tm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Em(t,u,r),De=!0)}else for(var c in n)n.hasOwnProperty(c)&&Em(t,c,n[c])}function Jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var GS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),VS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return VS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var $c=null;function tf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ar=null,sr=null;function bm(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[Pt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Kc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Pt]||null;if(!u)throw Error(s(90));Kc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&ym(r)}break t;case"textarea":xm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&nr(t,!!a.multiple,n,!1)}}}var ef=!1;function Am(t,n,a){if(ef)return t(n,a);ef=!0;try{var r=t(n);return r}finally{if(ef=!1,(ar!==null||sr!==null)&&(Bu(),ar&&(n=ar,t=sr,sr=ar=null,bm(n),t)))for(n=0;n<t.length;n++)bm(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Pt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nf=!1;if(aa)try{var Ao={};Object.defineProperty(Ao,"passive",{get:function(){nf=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{nf=!1}var wa=null,af=null,Fl=null;function Rm(){if(Fl)return Fl;var t,n=af,a=n.length,r,u="value"in wa?wa.value:wa.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[c-r];r++);return Fl=u.slice(t,1<r?1-r:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function Cm(){return!1}function Gn(t){function n(a,r,u,c,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Gl:Cm,this.isPropagationStopped=Cm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=Gn(Da),Ro=P({},Da,{view:0,detail:0}),XS=Gn(Ro),sf,rf,Co,Xl=P({},Ro,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Co&&(Co&&t.type==="mousemove"?(sf=t.screenX-Co.screenX,rf=t.screenY-Co.screenY):rf=sf=0,Co=t),sf)},movementY:function(t){return"movementY"in t?t.movementY:rf}}),wm=Gn(Xl),kS=P({},Xl,{dataTransfer:0}),YS=Gn(kS),qS=P({},Ro,{relatedTarget:0}),of=Gn(qS),WS=P({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),jS=Gn(WS),ZS=P({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),KS=Gn(ZS),QS=P({},Da,{data:0}),Dm=Gn(QS),JS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$S={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ex(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=tx[t])?!!n[t]:!1}function lf(){return ex}var nx=P({},Ro,{key:function(t){if(t.key){var n=JS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$S[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ix=Gn(nx),ax=P({},Xl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Um=Gn(ax),sx=P({},Da,{submitter:0}),rx=Gn(sx),ox=P({},Ro,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lf}),lx=Gn(ox),ux=P({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),cx=Gn(ux),fx=P({},Xl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),hx=Gn(fx),dx=P({},Da,{newState:0,oldState:0,source:0}),px=Gn(dx),mx=[9,13,27,32],uf=aa&&"CompositionEvent"in window,wo=null;aa&&"documentMode"in document&&(wo=document.documentMode);var gx=aa&&"TextEvent"in window&&!wo,Nm=aa&&(!uf||wo&&8<wo&&11>=wo),Lm=" ",Om=!1;function Pm(t,n){switch(t){case"keyup":return mx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Im(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rr=!1;function _x(t,n){switch(t){case"compositionend":return Im(n);case"keypress":return n.which!==32?null:(Om=!0,Lm);case"textInput":return t=n.data,t===Lm&&Om?null:t;default:return null}}function vx(t,n){if(rr)return t==="compositionend"||!uf&&Pm(t,n)?(t=Rm(),Fl=af=wa=null,rr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Nm&&n.locale!=="ko"?null:n.data;default:return null}}var yx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!yx[t.type]:n==="textarea"}function Bm(t,n,a,r){ar?sr?sr.push(r):sr=[r]:ar=r,n=ku(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Do=null,Uo=null;function Sx(t){b0(t,0)}function kl(t){var n=Me(t);if(ym(n))return t}function Fm(t,n){if(t==="change")return n}var Hm=!1;if(aa){var cf;if(aa){var ff="oninput"in document;if(!ff){var Gm=document.createElement("div");Gm.setAttribute("oninput","return;"),ff=typeof Gm.oninput=="function"}cf=ff}else cf=!1;Hm=cf&&(!document.documentMode||9<document.documentMode)}function Vm(){Do&&(Do.detachEvent("onpropertychange",Xm),Uo=Do=null)}function Xm(t){if(t.propertyName==="value"&&kl(Uo)){var n=[];Bm(n,Uo,t,tf(t)),Am(Sx,n)}}function xx(t,n,a){t==="focusin"?(Vm(),Do=n,Uo=a,Do.attachEvent("onpropertychange",Xm)):t==="focusout"&&Vm()}function Mx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Uo)}function Ex(t,n){if(t==="click")return kl(n)}function Tx(t,n){if(t==="input"||t==="change")return kl(n)}function bx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:bx;function No(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ae.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function hf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function km(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ym(t,n){var a=km(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=km(a)}}function qm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?qm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Wm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=hf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=hf(t.document)}return n}function df(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ax=aa&&"documentMode"in document&&11>=document.documentMode,or=null,pf=null,Lo=null,mf=!1;function jm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;mf||or==null||or!==hf(r)||(r=or,"selectionStart"in r&&df(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Lo&&No(Lo,r)||(Lo=r,r=ku(pf,"onSelect"),0<r.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=or)))}function _s(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var lr={animationend:_s("Animation","AnimationEnd"),animationiteration:_s("Animation","AnimationIteration"),animationstart:_s("Animation","AnimationStart"),transitionrun:_s("Transition","TransitionRun"),transitionstart:_s("Transition","TransitionStart"),transitioncancel:_s("Transition","TransitionCancel"),transitionend:_s("Transition","TransitionEnd")},gf={},Zm={};aa&&(Zm=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function vs(t){if(gf[t])return gf[t];if(!lr[t])return t;var n=lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Zm)return gf[t]=n[a];return t}var Km=vs("animationend"),Qm=vs("animationiteration"),Jm=vs("animationstart"),Rx=vs("transitionrun"),Cx=vs("transitionstart"),wx=vs("transitioncancel"),$m=vs("transitionend"),tg=new Map,_f="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_f.push("scrollEnd");function bi(t,n){tg.set(t,n),on(n,[t])}var Dx=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=Dx++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function eg(t){if(t==null||typeof t=="string")return t;var n=null,a=Cr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ra(t,n){return t=eg(t),n=eg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],ur=0,vf=0;function ql(){for(var t=ur,n=vf=ur=0;n<t;){var a=mi[n];mi[n++]=null;var r=mi[n];mi[n++]=null;var u=mi[n];mi[n++]=null;var c=mi[n];if(mi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}c!==0&&ng(a,u,c)}}function Wl(t,n,a,r){mi[ur++]=t,mi[ur++]=n,mi[ur++]=a,mi[ur++]=r,vf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function yf(t,n,a,r){return Wl(t,n,a,r),jl(t)}function ys(t,n){return Wl(t,null,null,n),jl(t)}function ng(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-In(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function jl(t){if(50<el)throw el=0,zu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var cr={};function Ux(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new Ux(t,n,a,r)}function Sf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function ig(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Zl(t,n,a,r,u,c){var _=0;if(r=t,typeof r=="function")Sf(r)&&(_=1);else if(typeof r=="string")_=sE(t,a,ie.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case ut:return t=Zn(31,a,n,u),t.elementType=ut,t.lanes=c,t;case G:return Ss(a.children,u,c,n);case J:_=8,u|=24;break;case at:return t=Zn(12,a,n,u|2),t.elementType=at,t.lanes=c,t;case it:return t=Zn(13,a,n,u),t.elementType=it,t.lanes=c,t;case Z:return t=Zn(19,a,n,u),t.elementType=Z,t.lanes=c,t;case vt:case T:return t=u|32,t=Zn(30,a,n,t),t.elementType=T,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case dt:_=10;break t;case gt:_=9;break t;case k:_=11;break t;case tt:_=14;break t;case Q:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function Ss(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function xf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function ag(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function Mf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var sg=new WeakMap;function gi(t,n){if(typeof t=="object"&&t!==null){var a=sg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},sg.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var fr=[],hr=0,Kl=null,Oo=0,_i=[],vi=0,Ua=null,Hi=1,Gi="";function la(t,n){fr[hr++]=Oo,fr[hr++]=Kl,Kl=t,Oo=n}function rg(t,n,a){_i[vi++]=Hi,_i[vi++]=Gi,_i[vi++]=Ua,Ua=t;var r=Hi;t=Gi;var u=32-In(r)-1;r&=~(1<<u),a+=1;var c=32-In(n)+u;if(30<c){var _=u-u%5;c=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Hi=1<<32-In(n)+u|a<<u|r,Gi=c+t}else Hi=1<<c|a<<u|r,Gi=t}function Ql(t){t.return!==null&&(la(t,1),rg(t,1,0))}function Ef(t){for(;t===Kl;)Kl=fr[--hr],fr[hr]=null,Oo=fr[--hr],fr[hr]=null;for(;t===Ua;)Ua=_i[--vi],_i[vi]=null,Gi=_i[--vi],_i[vi]=null,Hi=_i[--vi],_i[vi]=null}function og(t,n){_i[vi++]=Hi,_i[vi++]=Gi,_i[vi++]=Ua,Hi=n.id,Gi=n.overflow,Ua=t}var xn=null,qe=null,me=!1,Na=null,yi=!1,Tf=Error(s(519));function La(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Po(gi(n,t)),Tf}function lg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[Pt]=r,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<il.length;a++)xe(il[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),Sm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),Mm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||w0(n.textContent,a)?(r.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),r.onScroll!=null&&xe("scroll",n),r.onScrollEnd!=null&&xe("scrollend",n),r.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||La(t,!0)}function Jl(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:xn=xn.return}}function dr(t){if(t!==xn)return!1;if(!me)return Jl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||td(t.type,t.memoizedProps)),a=!a),a&&qe&&La(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=j0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=j0(t)}else n===27?(n=qe,Za(t.type)?(t=ud,ud=null,qe=t):qe=n):qe=xn?xi(t.stateNode.nextSibling):null;return!0}function xs(){qe=xn=null,me=!1}function bf(){var t=Na;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Na=null),t}function Po(t){Na===null?Na=[t]:Na.push(t)}var Af=se(null),Ms=null,ua=null;function Oa(t,n,a){Tt(Af,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=Af.current,Lt(Af)}function $l(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Rf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var _=u.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=u;for(var z=0;z<n.length;z++)if(b.context===n[z]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),$l(c.return,a,t),r||(_=null);break t}c=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),$l(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),$l(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Es(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=u.type;ii(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===R.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Br):t=[Br])}u=u.return}return t!==null&&Rf(n,t,a,r),n.flags|=262144,t!==null}function tu(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ts(t){Ms=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return ug(Ms,t)}function eu(t,n){return Ms===null&&Ts(t),ug(t,n)}function ug(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var Nx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Lx=o.unstable_scheduleCallback,Ox=o.unstable_NormalPriority,ln={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Cf(){return{controller:new Nx,data:new Map,refCount:0}}function Io(t){t.refCount--,t.refCount===0&&Lx(Ox,function(){t.controller.abort()})}function cg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var zo=null;function Px(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Bo=null,wf=0,bs=0,pr=null;function Ix(t,n){if(Bo===null){var a=Bo=[];wf=0,bs=Yh(),pr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return wf++,n.then(fg,fg),n}function fg(){if(--wf===0&&(zo=null,Bo!==null)){pr!==null&&(pr.status="fulfilled");var t=Bo;Bo=null,bs=0,pr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function zx(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var hg=bt.S;bt.S=function(t,n){if(a0=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ix(t,n),zo!==null)for(var a=Nr;a!==null;)cg(a,zo),a=a.next;if(a=t.types,a!==null){for(var r=Nr;r!==null;)cg(r,a),r=r.next;if(bs!==0){r=zo,r===null&&(r=zo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}hg!==null&&hg(t,n)};var As=se(null);function Df(){var t=As.current;return t!==null?t:ke.pooledCache}function nu(t,n){n===null?Tt(As,As.current):Tt(As,n.pool)}function dg(){var t=Df();return t===null?null:{parent:ln._currentValue,pool:t}}var mr=Error(s(460)),Uf=Error(s(474)),iu=Error(s(542)),au={then:function(){}};function pg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function mg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,_g(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,_g(t),t}throw Cs=n,mr}}function Rs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cs=a,mr):a}}var Cs=null;function gg(){if(Cs===null)throw Error(s(459));var t=Cs;return Cs=null,t}function _g(t){if(t===mr||t===iu)throw Error(s(483))}var gr=null,Fo=0;function su(t){var n=Fo;return Fo+=1,gr===null&&(gr=[]),mg(gr,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ru(t,n){throw n.$$typeof===B?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function vg(t){function n(W,X){if(t){var nt=W.deletions;nt===null?(W.deletions=[X],W.flags|=16):nt.push(X)}}function a(W,X){if(!t)return null;for(;X!==null;)n(W,X),X=X.sibling;return null}function r(W){for(var X=new Map;W!==null;)W.key===null?X.set(W.index,W):X.set(W.key,W),W=W.sibling;return X}function u(W,X){return W=oa(W,X),W.index=0,W.sibling=null,W}function c(W,X,nt){return W.index=nt,t?(nt=W.alternate,nt!==null?(nt=nt.index,nt<X?(W.flags|=2,X):nt):(W.flags|=134217730,X)):(W.flags|=1048576,X)}function _(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function b(W,X,nt,mt){return X===null||X.tag!==6?(X=xf(nt,W.mode,mt),X.return=W,X):(X=u(X,nt),X.return=W,X)}function z(W,X,nt,mt){var Yt=nt.type;return Yt===G?(W=lt(W,X,nt.props.children,mt,nt.key),Pa(W,nt),W):X!==null&&(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===Q&&Rs(Yt)===X.type)?(X=u(X,nt.props),Pa(X,nt),X.return=W,X):(X=Zl(nt.type,nt.key,nt.props,null,W.mode,mt),Pa(X,nt),X.return=W,X)}function j(W,X,nt,mt){return X===null||X.tag!==4||X.stateNode.containerInfo!==nt.containerInfo||X.stateNode.implementation!==nt.implementation?(X=Mf(nt,W.mode,mt),X.return=W,X):(X=u(X,nt.children||[]),X.return=W,X)}function lt(W,X,nt,mt,Yt){return X===null||X.tag!==7?(X=Ss(nt,W.mode,mt,Yt),X.return=W,X):(X=u(X,nt),X.return=W,X)}function _t(W,X,nt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=xf(""+X,W.mode,nt),X.return=W,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case U:return nt=Zl(X.type,X.key,X.props,null,W.mode,nt),Pa(nt,X),nt.return=W,nt;case C:return X=Mf(X,W.mode,nt),X.return=W,X;case Q:return X=Rs(X),_t(W,X,nt)}if(Ct(X)||rt(X))return X=Ss(X,W.mode,nt,null),X.return=W,X;if(typeof X.then=="function")return _t(W,su(X),nt);if(X.$$typeof===dt)return _t(W,eu(W,X),nt);ru(W,X)}return null}function q(W,X,nt,mt){var Yt=X!==null?X.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Yt!==null?null:b(W,X,""+nt,mt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case U:return nt.key===Yt?z(W,X,nt,mt):null;case C:return nt.key===Yt?j(W,X,nt,mt):null;case Q:return nt=Rs(nt),q(W,X,nt,mt)}if(Ct(nt)||rt(nt))return Yt!==null?null:lt(W,X,nt,mt,null);if(typeof nt.then=="function")return q(W,X,su(nt),mt);if(nt.$$typeof===dt)return q(W,X,eu(W,nt),mt);ru(W,nt)}return null}function st(W,X,nt,mt,Yt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return W=W.get(nt)||null,b(X,W,""+mt,Yt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case U:return W=W.get(mt.key===null?nt:mt.key)||null,z(X,W,mt,Yt);case C:return W=W.get(mt.key===null?nt:mt.key)||null,j(X,W,mt,Yt);case Q:return mt=Rs(mt),st(W,X,nt,mt,Yt)}if(Ct(mt)||rt(mt))return W=W.get(nt)||null,lt(X,W,mt,Yt,null);if(typeof mt.then=="function")return st(W,X,nt,su(mt),Yt);if(mt.$$typeof===dt)return st(W,X,nt,eu(X,mt),Yt);ru(X,mt)}return null}function Ot(W,X,nt,mt){for(var Yt=null,Te=null,Qt=X,ne=X=0,fn=null;Qt!==null&&ne<nt.length;ne++){Qt.index>ne?(fn=Qt,Qt=null):fn=Qt.sibling;var Ce=q(W,Qt,nt[ne],mt);if(Ce===null){Qt===null&&(Qt=fn);break}t&&Qt&&Ce.alternate===null&&n(W,Qt),X=c(Ce,X,ne),Te===null?Yt=Ce:Te.sibling=Ce,Te=Ce,Qt=fn}if(ne===nt.length)return a(W,Qt),me&&la(W,ne),Yt;if(Qt===null){for(;ne<nt.length;ne++)Qt=_t(W,nt[ne],mt),Qt!==null&&(X=c(Qt,X,ne),Te===null?Yt=Qt:Te.sibling=Qt,Te=Qt);return me&&la(W,ne),Yt}for(Qt=r(Qt);ne<nt.length;ne++)fn=st(Qt,W,ne,nt[ne],mt),fn!==null&&(t&&(Ce=fn.alternate,Ce!==null&&Qt.delete(Ce.key===null?ne:Ce.key)),X=c(fn,X,ne),Te===null?Yt=fn:Te.sibling=fn,Te=fn);return t&&Qt.forEach(function(ts){return n(W,ts)}),me&&la(W,ne),Yt}function jt(W,X,nt,mt){if(nt==null)throw Error(s(151));for(var Yt=null,Te=null,Qt=X,ne=X=0,fn=null,Ce=nt.next();Qt!==null&&!Ce.done;ne++,Ce=nt.next()){Qt.index>ne?(fn=Qt,Qt=null):fn=Qt.sibling;var ts=q(W,Qt,Ce.value,mt);if(ts===null){Qt===null&&(Qt=fn);break}t&&Qt&&ts.alternate===null&&n(W,Qt),X=c(ts,X,ne),Te===null?Yt=ts:Te.sibling=ts,Te=ts,Qt=fn}if(Ce.done)return a(W,Qt),me&&la(W,ne),Yt;if(Qt===null){for(;!Ce.done;ne++,Ce=nt.next())Ce=_t(W,Ce.value,mt),Ce!==null&&(X=c(Ce,X,ne),Te===null?Yt=Ce:Te.sibling=Ce,Te=Ce);return me&&la(W,ne),Yt}for(Qt=r(Qt);!Ce.done;ne++,Ce=nt.next())Ce=st(Qt,W,ne,Ce.value,mt),Ce!==null&&(t&&(fn=Ce.alternate,fn!==null&&Qt.delete(fn.key===null?ne:fn.key)),X=c(Ce,X,ne),Te===null?Yt=Ce:Te.sibling=Ce,Te=Ce);return t&&Qt.forEach(function(_E){return n(W,_E)}),me&&la(W,ne),Yt}function he(W,X,nt,mt){if(typeof nt=="object"&&nt!==null&&nt.type===G&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case U:t:{for(var Yt=nt.key;X!==null;){if(X.key===Yt){if(Yt=nt.type,Yt===G){if(X.tag===7){a(W,X.sibling),mt=u(X,nt.props.children),Pa(mt,nt),mt.return=W,W=mt;break t}}else if(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===Q&&Rs(Yt)===X.type){a(W,X.sibling),mt=u(X,nt.props),Pa(mt,nt),mt.return=W,W=mt;break t}a(W,X);break}else n(W,X);X=X.sibling}nt.type===G?(mt=Ss(nt.props.children,W.mode,mt,nt.key),Pa(mt,nt),mt.return=W,W=mt):(mt=Zl(nt.type,nt.key,nt.props,null,W.mode,mt),Pa(mt,nt),mt.return=W,W=mt)}return _(W);case C:t:{for(Yt=nt.key;X!==null;){if(X.key===Yt)if(X.tag===4&&X.stateNode.containerInfo===nt.containerInfo&&X.stateNode.implementation===nt.implementation){a(W,X.sibling),mt=u(X,nt.children||[]),mt.return=W,W=mt;break t}else{a(W,X);break}else n(W,X);X=X.sibling}mt=Mf(nt,W.mode,mt),mt.return=W,W=mt}return _(W);case Q:return nt=Rs(nt),he(W,X,nt,mt)}if(Ct(nt))return Ot(W,X,nt,mt);if(rt(nt)){if(Yt=rt(nt),typeof Yt!="function")throw Error(s(150));return nt=Yt.call(nt),jt(W,X,nt,mt)}if(typeof nt.then=="function")return he(W,X,su(nt),mt);if(nt.$$typeof===dt)return he(W,X,eu(W,nt),mt);ru(W,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,X!==null&&X.tag===6?(a(W,X.sibling),mt=u(X,nt),mt.return=W,W=mt):(a(W,X),mt=xf(nt,W.mode,mt),mt.return=W,W=mt),_(W)):a(W,X)}return function(W,X,nt,mt){try{Fo=0;var Yt=he(W,X,nt,mt);return gr=null,Yt}catch(Qt){if(Qt===mr||Qt===iu)throw Qt;var Te=Zn(29,Qt,null,W.mode);return Te.lanes=mt,Te.return=W,Te}finally{}}}var ws=vg(!0),yg=vg(!1),Ia=!1;function Nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=jl(t),ng(t,null,a),n}return Wl(t,r,n,a),jl(t)}function Ho(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function Of(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Pf=!1;function Go(){if(Pf){var t=pr;if(t!==null)throw t}}function Vo(t,n,a,r){Pf=!1;var u=t.updateQueue;Ia=!1;var c=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var z=b,j=z.next;z.next=null,_===null?c=j:_.next=j,_=z;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==_&&(b===null?lt.firstBaseUpdate=j:b.next=j,lt.lastBaseUpdate=z))}if(c!==null){var _t=u.baseState;_=0,lt=j=z=null,b=c;do{var q=b.lane&-536870913,st=q!==b.lane;if(st?(Ee&q)===q:(r&q)===q){q!==0&&q===bs&&(Pf=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ot=t,jt=b;q=n;var he=a;switch(jt.tag){case 1:if(Ot=jt.payload,typeof Ot=="function"){_t=Ot.call(he,_t,q);break t}_t=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=jt.payload,q=typeof Ot=="function"?Ot.call(he,_t,q):Ot,q==null)break t;_t=P({},_t,q);break t;case 2:Ia=!0}}q=b.callback,q!==null&&(t.flags|=64,st&&(t.flags|=8192),st=u.callbacks,st===null?u.callbacks=[q]:st.push(q))}else st={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(j=lt=st,z=_t):lt=lt.next=st,_|=q;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;st=b,b=st.next,st.next=null,u.lastBaseUpdate=st,u.shared.pending=null}}while(!0);lt===null&&(z=_t),u.baseState=z,u.firstBaseUpdate=j,u.lastBaseUpdate=lt,c===null&&(u.shared.lanes=0),Ya|=_,t.lanes=_,t.memoizedState=_t}}function Sg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function xg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Sg(a[t],n)}var Fa=se(null),ou=se(0);function Mg(t,n){t=ma,Tt(ou,t),Tt(Fa,n),ma=t|n.baseLanes}function If(){Tt(ou,ma),Tt(Fa,Fa.current)}function zf(){ma=ou.current,Lt(Fa),Lt(ou)}var Dn=se(null),Bn=null;function Ha(t){var n=t.alternate;Tt(Un,Un.current&1),Tt(Dn,t),Bn===null&&(n===null||Fa.current!==null||n.memoizedState!==null)&&(Bn=t)}function Bf(t){Tt(Un,Un.current),Tt(Dn,t),Bn===null&&(Bn=t)}function Eg(t){t.tag===22?(Tt(Un,Un.current),Tt(Dn,t),Bn===null&&(Bn=t)):Ga()}function Ga(){Tt(Un,Un.current),Tt(Dn,Dn.current)}function ai(t){Lt(Dn),Bn===t&&(Bn=null),Lt(Un)}var Un=se(0);function Xo(t,n){Tt(Dn,Dn.current),Tt(Un,n)}function Ff(t){Lt(Un),Lt(Dn),Bn===t&&(Bn=null)}function lu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||od(a)||ld(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,fe=null,Fe=null,un=null,uu=!1,_r=!1,Ds=!1,cu=0,ko=0,vr=null,Bx=0;function nn(){throw Error(s(321))}function Hf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Gf(t,n,a,r,u,c){return fa=c,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?r_:o_,Ds=!1,c=a(r,u),Ds=!1,_r&&(c=bg(n,a,r,u)),Tg(t),c}function Tg(t){bt.H=_u;var n=Fe!==null&&Fe.next!==null;if(fa=0,un=Fe=fe=null,uu=!1,ko=0,vr=null,n)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&tu(t)&&(cn=!0))}function bg(t,n,a,r){fe=t;var u=0;do{if(_r&&(vr=null),ko=0,_r=!1,25<=u)throw Error(s(301));if(u+=1,un=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}bt.H=qx,c=n(a,r)}while(_r);return c}function Fx(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?Yo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(fe.flags|=1024),n}function Vf(){var t=cu!==0;return cu=0,t}function Xf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function kf(t){if(uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}uu=!1}fa=0,un=Fe=fe=null,_r=!1,ko=cu=0,vr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?fe.memoizedState=un=t:un=un.next=t,un}function rn(){if(Fe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=un===null?fe.memoizedState:un.next;if(n!==null)un=n,Fe=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},un===null?fe.memoizedState=un=t:un=un.next=t}return un}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yo(t){var n=ko;return ko+=1,vr===null&&(vr=[]),t=mg(vr,t,n),n=fe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?r_:o_),t}function hu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yo(t);if(t.$$typeof===F)return;if(t.$$typeof===dt)return wn(t)}throw Error(s(438,String(t)))}function Yf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fu(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=At;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function du(t){var n=rn();return qf(n,Fe,t)}function qf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var _=u.next;u.next=c.next,c.next=_}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var b=_=null,z=null,j=n,lt=!1;do{var _t=j.lane&-536870913;if(_t!==j.lane?(Ee&_t)===_t:(fa&_t)===_t){var q=j.revertLane;if(q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),_t===bs&&(lt=!0);else if((fa&q)===q){j=j.next,q===bs&&(lt=!0);continue}else _t={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},z===null?(b=z=_t,_=c):z=z.next=_t,fe.lanes|=q,Ya|=q;_t=j.action,Ds&&a(c,_t),c=j.hasEagerState?j.eagerState:a(c,_t)}else q={lane:_t,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},z===null?(b=z=q,_=c):z=z.next=q,fe.lanes|=_t,Ya|=_t;j=j.next}while(j!==null&&j!==n);if(z===null?_=c:z.next=b,!ii(c,t.memoizedState)&&(cn=!0,lt&&(a=pr,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=z,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Wf(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do c=t(c,_.action),_=_.next;while(_!==u);ii(c,n.memoizedState)||(cn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Ag(t,n,a){var r=fe,u=rn(),c=me;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((Fe||u).memoizedState,a);if(_&&(u.memoizedState=a,cn=!0),u=u.queue,Kf(wg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||un!==null&&(un.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},Cg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));c||(fa&127)!==0||Rg(r,n,a)}return a}function Rg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=fu(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Cg(t,n,a,r){n.value=a,n.getSnapshot=r,Dg(n)&&Ug(t)}function wg(t,n,a){return a(function(){Dg(n)&&Ug(t)})}function Dg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Ug(t){var n=ys(t,2);n!==null&&$n(n,t,2)}function jf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Ds){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function Ng(t,n,a,r){return t.baseState=a,qf(t,Fe,typeof r=="function"?r:ha)}function Hx(t,n,a,r,u){if(gu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};bt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Lg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Lg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=bt.T,_={};_.types=c!==null?c.types:null,bt.T=_;try{var b=a(u,r),z=bt.S;z!==null&&z(_,b),Og(t,n,b)}catch(j){Zf(t,n,j)}finally{c!==null&&_.types!==null&&(c.types=_.types),bt.T=c}}else try{c=a(u,r),Og(t,n,c)}catch(j){Zf(t,n,j)}}function Og(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Pg(t,n,r)},function(r){return Zf(t,n,r)}):Pg(t,n,a)}function Pg(t,n,a){n.status="fulfilled",n.value=a,Ig(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Lg(t,a)))}function Zf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Ig(n),n=n.next;while(n!==r)}t.action=null}function Ig(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function zg(t,n){return n}function Bg(t,n){if(me){var a=ke.formState;if(a!==null){t:{var r=fe;if(me){if(qe){e:{for(var u=qe,c=yi;u.nodeType!==8;){if(!c){u=null;break e}if(u=xi(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){qe=xi(u.nextSibling),r=u.data==="F!";break t}}La(r)}r=!1}r&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zg,lastRenderedState:n},a.queue=r,a=i_.bind(null,fe,r),r.dispatch=a,r=jf(!1),c=eh.bind(null,fe,!1,r.queue),r=Vn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=Hx.bind(null,fe,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Fg(t){var n=rn();return Hg(n,Fe,t)}function Hg(t,n,a){if(n=qf(t,n,zg)[0],t=du(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Yo(n)}catch(_){throw _===mr?iu:_}else r=n;n=rn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,yr(9,{destroy:void 0},Gx.bind(null,u,a),null)),[r,c,t]}function Gx(t,n){t.action=n}function Gg(t){var n=rn(),a=Fe;if(a!==null)return Hg(n,a,t);rn(),n=n.memoizedState,a=rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function yr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=fu(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Vg(){return rn().memoizedState}function pu(t,n,a,r){var u=Vn();fe.flags|=t,u.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function mu(t,n,a,r){var u=rn();r=r===void 0?null:r;var c=u.memoizedState.inst;Fe!==null&&r!==null&&Hf(r,Fe.memoizedState.deps)?u.memoizedState=yr(n,c,a,r):(fe.flags|=t,u.memoizedState=yr(1|n,c,a,r))}function Xg(t,n){pu(8390656,8,t,n)}function Kf(t,n){mu(2048,8,t,n)}function Vx(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=fu(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function kg(t){var n=rn().memoizedState;return Vx({ref:n,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Yg(t,n){return mu(4,2,t,n)}function qg(t,n){return mu(4,4,t,n)}function Wg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function jg(t,n,a){a=a!=null?a.concat([t]):null,mu(4,4,Wg.bind(null,n,t),a)}function Qf(){}function Zg(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Hf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Kg(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Hf(n,r[1]))return r[0];if(r=t(),Ds){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r}function Jf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=r0(),fe.lanes|=t,Ya|=t,a)}function Qg(t,n,a,r){return ii(a,n)?a:Fa.current!==null?(t=Jf(t,a,r),ii(t,n)||(cn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ee&261930)===0?(cn=!0,t.memoizedState=a):(t=r0(),fe.lanes|=t,Ya|=t,n)}function Jg(t,n,a,r,u){var c=wt.p;wt.p=c!==0&&8>c?c:8;var _=bt.T,b={};b.types=_!==null?_.types:null,bt.T=b,eh(t,!1,n,a);try{var z=u(),j=bt.S;if(j!==null&&j(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var lt=zx(z,r);qo(t,n,lt,li(t))}else qo(t,n,r,li(t))}catch(_t){qo(t,n,{then:function(){},status:"rejected",reason:_t},li())}finally{wt.p=c,_!==null&&b.types!==null&&(_.types=b.types),bt.T=_}}function Xx(){}function $f(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=$g(t).queue;Jg(t,u,n,Jt,a===null?Xx:function(){return t_(t),a(r)})}function $g(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Jt,baseState:Jt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:Jt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function t_(t){var n=$g(t);n.next===null&&(n=t.alternate.memoizedState),qo(t,n.next.queue,{},li())}function th(){return wn(Br)}function e_(){return rn().memoizedState}function n_(){return rn().memoizedState}function kx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=za(a);var r=Ba(n,t,a);r!==null&&($n(r,n,a),Ho(r,n,a)),n={cache:Cf()},t.payload=n;return}n=n.return}}function Yx(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gu(t)?a_(n,a):(a=yf(t,n,a,r),a!==null&&($n(a,t,r),s_(a,n,r)))}function i_(t,n,a){var r=li();qo(t,n,a,r)}function qo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gu(t))a_(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,b=c(_,a);if(u.hasEagerState=!0,u.eagerState=b,ii(b,_))return Wl(t,n,u,0),ke===null&&ql(),!1}catch{}finally{}if(a=yf(t,n,u,r),a!==null)return $n(a,t,r),s_(a,n,r),!0}return!1}function eh(t,n,a,r){if(r={lane:2,revertLane:Yh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(n)throw Error(s(479))}else n=yf(t,a,r,2),n!==null&&$n(n,t,2)}function gu(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function a_(t,n){_r=uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function s_(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var _u={readContext:wn,use:hu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},r_={readContext:wn,use:hu,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:Xg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pu(4194308,4,Wg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pu(4194308,4,t,n)},useInsertionEffect:function(t,n){pu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var r=t();if(Ds){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Vn();if(a!==void 0){var u=a(n);if(Ds){yn(!0);try{a(n)}finally{yn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=Yx.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=jf(t);var n=t.queue,a=i_.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Qf,useDeferredValue:function(t,n){var a=Vn();return Jf(a,t,n)},useTransition:function(){var t=jf(!1);return t=Jg.bind(null,fe,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,u=Vn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(Ee&127)!==0||Rg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Xg(wg.bind(null,r,c,t),[t]),r.flags|=2048,yr(9,{destroy:void 0},Cg.bind(null,r,c,a,n),null),a},useId:function(){var t=Vn(),n=ke.identifierPrefix;if(me){var a=Gi,r=Hi;a=(r&~(1<<32-In(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Bx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:th,useFormState:Bg,useActionState:Bg,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=eh.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Yf,useCacheRefresh:function(){return Vn().memoizedState=kx.bind(null,fe)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Ne&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},o_={readContext:wn,use:hu,useCallback:Zg,useContext:wn,useEffect:Kf,useImperativeHandle:jg,useInsertionEffect:Yg,useLayoutEffect:qg,useMemo:Kg,useReducer:du,useRef:Vg,useState:function(){return du(ha)},useDebugValue:Qf,useDeferredValue:function(t,n){var a=rn();return Qg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=du(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:Ag,useId:e_,useHostTransitionStatus:th,useFormState:Fg,useActionState:Fg,useOptimistic:function(t,n){var a=rn();return Ng(a,Fe,t,n)},useMemoCache:Yf,useCacheRefresh:n_,useEffectEvent:kg},qx={readContext:wn,use:hu,useCallback:Zg,useContext:wn,useEffect:Kf,useImperativeHandle:jg,useInsertionEffect:Yg,useLayoutEffect:qg,useMemo:Kg,useReducer:Wf,useRef:Vg,useState:function(){return Wf(ha)},useDebugValue:Qf,useDeferredValue:function(t,n){var a=rn();return Fe===null?Jf(a,t,n):Qg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Wf(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:Ag,useId:e_,useHostTransitionStatus:th,useFormState:Gg,useActionState:Gg,useOptimistic:function(t,n){var a=rn();return Fe!==null?Ng(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Yf,useCacheRefresh:n_,useEffectEvent:kg};function nh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ih={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),u=za(r);u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,r),n!==null&&($n(n,t,r),Ho(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),u=za(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,r),n!==null&&($n(n,t,r),Ho(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=za(a);r.tag=2,n!=null&&(r.callback=n),n=Ba(t,r,a),n!==null&&($n(n,t,a),Ho(n,t,a))}};function l_(t,n,a,r,u,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,_):n.prototype&&n.prototype.isPureReactComponent?!No(a,r)||!No(u,c):!0}function u_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&ih.enqueueReplaceState(n,n.state,null)}function Us(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function c_(t){Yl(t)}function f_(t){console.error(t)}function h_(t){Yl(t)}function vu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function d_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ah(t,n,a){return a=za(a),a.tag=3,a.payload={element:null},a.callback=function(){vu(t,n)},a}function p_(t){return t=za(t),t.tag=3,t}function m_(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){d_(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){d_(n,a,r),typeof u!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function Wx(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Es(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Fu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Vh(t,r,u)),!1;case 22:return a.flags|=65536,r===au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Vh(t,r,u)),!1}throw Error(s(435,a.tag))}return Vh(t,r,u),Fu(),!1}if(me)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Tf&&(t=Error(s(422),{cause:r}),Po(gi(t,a)))):(r!==Tf&&(n=Error(s(423),{cause:r}),Po(gi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=gi(r,a),u=ah(t.stateNode,r,u),Of(t,u),an!==4&&(an=2)),!1;var c=Error(s(520),{cause:r});if(c=gi(c,a),tl===null?tl=[c]:tl.push(c),an!==4&&(an=2),n===null)return!0;r=gi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ah(a.stateNode,r,t),Of(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(qa===null||!qa.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=p_(u),m_(u,t,a,r),Of(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var sh=Error(s(461)),cn=!1;function pn(t,n,a,r){n.child=t===null?yg(n,null,a,r):ws(n,t.child,a,r)}function g_(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Ts(n),r=Gf(t,n,a,_,c,u),b=Vf(),t!==null&&!cn?(Xf(t,n,u),da(t,n,u)):(me&&b&&Ql(n),n.flags|=1,pn(t,n,r,u),n.child)}function __(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!Sf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,v_(t,n,c,r,u)):(t=Zl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!dh(t,u)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(_,r)&&t.ref===n.ref)return da(t,n,u)}return n.flags|=1,t=oa(c,r),t.ref=n.ref,t.return=n,n.child=t}function v_(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(No(c,r)&&t.ref===n.ref)if(cn=!1,n.pendingProps=r=c,dh(t,u))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,da(t,n,u)}return rh(t,n,a,r,u)}function y_(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return S_(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(n,c!==null?c.cachePool:null),c!==null?Mg(n,c):If(),Eg(n);else return r=n.lanes=536870912,S_(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(nu(n,c.cachePool),Mg(n,c),Ga(),n.memoizedState=null):(t!==null&&nu(n,null),If(),Ga());return pn(t,n,u,a),n.child}function Wo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function S_(t,n,a,r,u){var c=Df();return c=c===null?null:{parent:ln._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&nu(n,null),If(),Eg(n),t!==null&&Es(t,n,r,!0),n.childLanes=u,null}function yu(t,n){return n=Su({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function x_(t,n,a){return ws(n,t.child,null,a),t=yu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function jx(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=yu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Wo(null,t);if(Bf(n),(t=qe)?(t=W0(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=ag(t),a.return=n,n.child=a,xn=n,qe=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return yu(n,r)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(Bf(n),u)if(n.flags&256)n.flags&=-257,n=x_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(cn||Es(t,n,a,!1),u=(a&t.childLanes)!==0,cn||u){if(Fa.current===null){if(r=ke,r!==null&&(_=K(r,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,ys(t,_),$n(r,t,_),sh;Fu()}n=x_(t,n,a)}else t=c.treeContext,qe=xi(_.nextSibling),xn=n,me=!0,Na=null,yi=!1,t!==null&&og(n,t),n=yu(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Sr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function rh(t,n,a,r,u){return Ts(n),a=Gf(t,n,a,r,void 0,u),r=Vf(),t!==null&&!cn?(Xf(t,n,u),da(t,n,u)):(me&&r&&Ql(n),n.flags|=1,pn(t,n,a,u),n.child)}function M_(t,n,a,r,u,c){return Ts(n),n.updateQueue=null,a=bg(n,r,a,u),Tg(t),r=Vf(),t!==null&&!cn?(Xf(t,n,c),da(t,n,c)):(me&&r&&Ql(n),n.flags|=1,pn(t,n,a,c),n.child)}function E_(t,n,a,r,u){if(Ts(n),n.stateNode===null){var c=cr,_=a.contextType;typeof _=="object"&&_!==null&&(c=wn(_)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ih,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Nf(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?wn(_):cr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(nh(n,a,_,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&ih.enqueueReplaceState(c,c.state,null),Vo(n,r,c,u),Go(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,z=Us(a,b);c.props=z;var j=c.context,lt=a.contextType;_=cr,typeof lt=="object"&&lt!==null&&(_=wn(lt));var _t=a.getDerivedStateFromProps;lt=typeof _t=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||j!==_)&&u_(n,c,r,_),Ia=!1;var q=n.memoizedState;c.state=q,Vo(n,r,c,u),Go(),j=n.memoizedState,b||q!==j||Ia?(typeof _t=="function"&&(nh(n,a,_t,r),j=n.memoizedState),(z=Ia||l_(n,a,z,r,q,j,_))?(lt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=j),c.props=r,c.state=j,c.context=_,r=z):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Lf(t,n),_=n.memoizedProps,lt=Us(a,_),c.props=lt,_t=n.pendingProps,q=c.context,j=a.contextType,z=cr,typeof j=="object"&&j!==null&&(z=wn(j)),b=a.getDerivedStateFromProps,(j=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==_t||q!==z)&&u_(n,c,r,z),Ia=!1,q=n.memoizedState,c.state=q,Vo(n,r,c,u),Go();var st=n.memoizedState;_!==_t||q!==st||Ia||t!==null&&t.dependencies!==null&&tu(t.dependencies)?(typeof b=="function"&&(nh(n,a,b,r),st=n.memoizedState),(lt=Ia||l_(n,a,lt,r,q,st,z)||t!==null&&t.dependencies!==null&&tu(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,st,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,st,z)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=st),c.props=r,c.state=st,c.context=z,r=lt):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Sr(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=ws(n,t.child,null,u),n.child=ws(n,null,a,u)):pn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=da(t,n,u),t}function T_(t,n,a,r){return xs(),n.flags|=256,pn(t,n,a,r),n.child}var oh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lh(t){return{baseLanes:t,cachePool:dg()}}function uh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function b_(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(u?Ha(n):Ga(),(t=qe)?(t=W0(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=ag(t),a.return=n,n.child=a,xn=n,qe=null)):t=null,t===null)throw La(n);return ld(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Ga(),u=n.mode,c=Su({mode:"hidden",children:c},u),r=Ss(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=lh(a),r.childLanes=uh(t,_,a),n.memoizedState=oh,Wo(null,r)):(Ha(n),ch(n,c))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return Zx(t,n,c,_,r,z,b,a)}return u?(Ga(),u=r.fallback,c=n.mode,b=t.child,z=b.sibling,r=oa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,z!==null?u=oa(z,u):(u=Ss(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Wo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=lh(a):(c=u.cachePool,c!==null?(b=ln._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=dg(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=uh(t,_,a),n.memoizedState=oh,Wo(t.child,r)):(Ha(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function ch(t,n){return n=Su({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Su(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function xu(t,n,a){return ws(n,t.child,null,a),t=ch(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Zx(t,n,a,r,u,c,_,b){if(a)return n.flags&256?(Ha(n),n.flags&=-257,xu(t,n,b)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,null):(Ga(),c=u.fallback,_=n.mode,u=Su({mode:"visible",children:u.children},_),c=Ss(c,_,b,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,ws(n,t.child,null,b),u=n.child,u.memoizedState=lh(b),u.childLanes=uh(t,r,b),n.memoizedState=oh,Wo(null,u));if(Ha(n),ld(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Po({value:u,source:null,stack:null})),xu(t,n,b)}if(cn||Es(t,n,b,!1),r=(b&t.childLanes)!==0,cn||r){if(Fa.current!==null)return xu(t,n,b);if(r=ke,r!==null&&(u=K(r,b),u!==0&&u!==_.retryLane))throw _.retryLane=u,ys(t,u),$n(r,t,u),sh;return od(c)||Fu(),xu(t,n,b)}return od(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,qe=xi(c.nextSibling),xn=n,me=!0,Na=null,yi=!1,t!==null&&og(n,t),n=ch(n,u.children),n.flags|=134221824,n)}function A_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),$l(t.return,n,a)}function R_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lu(a)===null&&(n=t),t=t.sibling}return n}function Mu(t,n,a,r,u,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=c)}function fh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function hh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var _=Un.current;if(n.flags&128)return Xo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Xo(n,_),u==="backwards"&&t!==null?(fh(t),pn(t,n,r,a),fh(t)):pn(t,n,r,a),r=me?Oo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&A_(t,a,n);else if(t.tag===19)A_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=R_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,fh(n)),Mu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&lu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Mu(n,!0,a,null,c,r);break;case"together":Mu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=R_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Mu(n,!1,u,a,c,r)}return n.child}function C_(t,n,a){var r=n.pendingProps;return Oa(n,n.type,r.value),pn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Es(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function dh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tu(t)))}function Kx(t,n,a){switch(n.tag){case 3:ot(n,n.stateNode.containerInfo),Oa(n,ln,t.memoizedState.cache),xs();break;case 27:case 5:Et(n);break;case 4:ot(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Bf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ha(n),n.flags|=128,null;r=Es(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?b_(t,n,a):(Ha(n),t=da(t,n,a),t!==null?t.sibling:null)}Ha(n);break;case 19:if(n.flags&128)return hh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Es(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return hh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Xo(n,Un.current),r)break;return null;case 22:return n.lanes=0,y_(t,n,a,n.pendingProps);case 24:Oa(n,ln,t.memoizedState.cache)}return da(t,n,a)}function w_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!dh(t,a)&&(n.flags&128)===0)return cn=!1,Kx(t,n,a);cn=(t.flags&131072)!==0}else cn=!1,me&&(n.flags&1048576)!==0&&rg(n,Oo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Rs(n.elementType),n.type=t,typeof t=="function")Sf(t)?(r=Us(t,r),n.tag=1,n=E_(null,n,t,r,a)):(n.tag=0,n=rh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===k){n.tag=11,n=g_(null,n,t,r,a);break t}else if(u===tt){n.tag=14,n=__(null,n,t,r,a);break t}else if(u===dt){n.tag=10,n.type=t,n=C_(null,n,a);break t}}throw n=It(t)||t,Error(s(306,n,""))}}return n;case 0:return rh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Us(r,n.pendingProps),E_(t,n,r,u,a);case 3:t:{if(ot(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Lf(t,n),Vo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Oa(n,ln,r),r!==c.cache&&Rf(n,[ln],a,!0),Go(),r=_.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=T_(t,n,r,a);break t}else if(r!==u){u=gi(Error(s(424)),n),Po(u),n=T_(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=xi(t.firstChild),xn=n,me=!0,Na=null,yi=!0,a=yg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(xs(),r===u){n=da(t,n,a);break t}pn(t,n,r,a)}n=n.child}return n;case 26:return Sr(t,n),t===null?(a=tv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=L0(n.type,n.pendingProps,I.current,n)):n.memoizedState=tv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Et(n),t===null&&me&&(r=n.stateNode=K0(n.type,n.pendingProps,I.current),xn=n,yi=!0,u=qe,Za(n.type)?(ud=u,qe=xi(r.firstChild)):qe=u),pn(t,n,n.pendingProps.children,a),Sr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((u=r=qe)&&(r=kM(r,n.type,n.pendingProps,yi),r!==null?(n.stateNode=r,xn=n,qe=xi(r.firstChild),yi=!1,u=!0):u=!1),u||La(n)),Et(n),u=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,r=c.children,td(u,c)?r=null:_!==null&&td(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Gf(t,n,Fx,null,null,a),Br._currentValue=u),Sr(t,n),pn(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=qe)&&(a=YM(a,n.pendingProps,yi),a!==null?(n.stateNode=a,xn=n,qe=null,t=!0):t=!1),t||La(n)),null;case 13:return b_(t,n,a);case 4:return ot(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=ws(n,null,r,a):pn(t,n,r,a),n.child;case 11:return g_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Sr(t,n),pn(t,n,r,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return C_(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ts(n),u=wn(u),r=r(u),n.flags|=1,pn(t,n,r,a),n.child;case 14:return __(t,n,n.type,n.pendingProps,a);case 15:return v_(t,n,n.type,n.pendingProps,a);case 19:return hh(t,n,a);case 31:return jx(t,n,a);case 22:return y_(t,n,a,n.pendingProps);case 24:return Ts(n),r=wn(ln),t===null?(u=Df(),u===null&&(u=ke,c=Cf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Nf(n),Oa(n,ln,u)):((t.lanes&a)!==0&&(Lf(t,n),Vo(n,null,null,a),Go()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Oa(n,ln,r)):(r=c.cache,Oa(n,ln,r),r!==u.cache&&Rf(n,[ln],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Sr(t,n),pn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function ph(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?av(n,r):av(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(c0())t.flags|=8192;else throw Cs=au,Uf}else t.flags&=-16777217}function D_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!sv(n))if(c0())t.flags|=8192;else throw Cs=au,Uf}function Eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,br|=n)}function jo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Qx(t,n,a){var r=n.pendingProps;switch(Ef(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(ln),xt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(dr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,bf())),We(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(pa(n),c!==null?(We(n),D_(n,c)):(We(n),ph(n,u,null,r,a))):c?c!==t.memoizedState?(pa(n),We(n),D_(n,c)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),We(n),ph(n,u,t,r,a)),null;case 27:if(yt(n),a=I.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}t=ie.current,dr(n)?lg(n):(t=K0(u,r,a),n.stateNode=t,pa(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(yt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}if(c=ie.current,dr(n))lg(n);else{var _=sl(I.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}c[Ut]=n,c[Pt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(Ln(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return We(n),n.subtreeFlags&=-33554433,ph(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=I.current,dr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=xn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||w0(t.nodeValue,a)),t||La(n,!0)}else t=sl(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=dr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=bf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return We(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=dr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ut]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),u=!1}else u=bf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Eu(n,n.updateQueue),We(n),null);case 4:return xt(),t===null&&Zh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return ca(n.type),We(n),null;case 19:if(Ff(n),r=n.memoizedState,r===null)return We(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)jo(r,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=lu(t),c!==null){for(n.flags|=128,jo(r,!1),t=c.updateQueue,n.updateQueue=t,Eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)ig(a,t),a=a.sibling;return Xo(n,Un.current&1|2),me&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Pu&&(n.flags|=128,u=!0,jo(r,!1),n.lanes=4194304)}else{if(!u)if(t=lu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Eu(n,t),jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!me)return We(n),null}else 2*Y()-r.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,u=!0,jo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,c=Un.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Xo(n,c):(a=c,Tt(Dn,n),Tt(Un,a),Bn===null&&(Bn=n)),me&&la(n,r.treeForkCount),t}return We(n),null;case 22:case 23:return ai(n),zf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&Eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Lt(As),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(ln),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(s(156,n.tag))}function Jx(t,n){switch(Ef(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(ln),xt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return yt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ff(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return xt(),null;case 10:return ca(n.type),null;case 22:case 23:return ai(n),zf(),t!==null&&Lt(As),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(ln),null;case 25:return null;default:return null}}function U_(t,n){switch(Ef(n),n.tag){case 3:ca(ln),xt();break;case 26:case 27:case 5:yt(n);break;case 4:xt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Ff(n);break;case 10:ca(n.type);break;case 22:case 23:ai(n),zf(),t!==null&&Lt(As);break;case 24:ca(ln)}}function Zo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,_=a.inst;r=c(),_.destroy=r}a=a.next}while(a!==u)}}catch(b){Ie(n,n.return,b)}}function Va(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var z=a,j=b;try{j()}catch(lt){Ie(u,z,lt)}}}r=r.next}while(r!==c)}}catch(lt){Ie(n,n.return,lt)}}function N_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{xg(n,a)}catch(r){Ie(t,t.return,r)}}}function L_(t,n,a){a.props=Us(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ie(t,n,r)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=H0(c)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);m(t.child,!1,VM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ie(t,n,b)}}function Nn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ie(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ie(t,n,u)}else a.current=null}function Tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)q0(t.stateNode,n[a])}function O_(t){for(var n=t.return;n!==null&&(gh(n)&&q0(t.stateNode,n.stateNode),!mh(n));)n=n.return}function Ko(t){for(var n=t.return;n!==null&&(gh(n)&&XM(t.stateNode,n.stateNode),!mh(n));)n=n.return}function mh(t){return t.tag===5||t.tag===3||t.tag===27}function gh(t){return t&&t.tag===7&&t.stateNode!==null}function _h(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ie(t,t.return,u)}}function vh(t,n,a){try{var r=t.stateNode;TM(r,t.type,a,n),r[Pt]=n}catch(u){Ie(t,t.return,u)}}function P_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function yh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||P_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Sh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),Tu(t,r),De=!0;else if(u!==4&&(u===27&&(Tu(t,r),r=null,Za(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Sh(t,n,a,r),t=t.sibling;t!==null;)Sh(t,n,a,r),t=t.sibling}function bu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Tu(t,r),De=!0;else if(u!==4&&(u===27&&(Tu(t,r),r=null,Za(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bu(t,n,a,r),t=t.sibling;t!==null;)bu(t,n,a,r),t=t.sibling}function I_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,r,a),n[Ut]=t,n[Pt]=a}catch(c){Ie(t,t.return,c)}}var Au=!1,si=null;function z_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var Xi=null;function B_(){var t=Xi;return Xi=null,t}var Kn=0;function xr(t,n,a,r,u){return Kn=0,F_(t.child,n,a,r,u)}function F_(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=id(_);r.push(b),b.view&&(c=!0)}else c||id(_).view&&(c=!0);Au=!0,B0(_,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||F_(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function ki(t,n){for(;t!==null;)t.tag===5?F0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(xr(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function xh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=sa(r,a),c=ra(r.default,a.paired?r.share:r.enter);c!=="none"?xr(t,u,c,null,!1)?(Ru(t),a.paired||n||wr(t,r.onEnter)):ki(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t,n),t=t.sibling;else Ru(t)}function Mh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=ra(a.default,a.share);if(c!=="none"&&(xr(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,wr(t,a.onShare)):ki(t.child,!1)),n.delete(r),n.size===0)break}}}Mh(t)}t=t.sibling}}}function Eh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=si!==null?si.get(a):void 0,u=ra(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(xr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,si.delete(a),wr(t,n.onShare)):wr(t,n.onExit):ki(t.child,!1)),si!==null&&Mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eh(t),t=t.sibling;else si!==null&&Mh(t)}function H_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&xr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&H_(t);t=t.sibling}}function Th(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}Th(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),Th(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else Th(t)}function G_(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&G_(t),t=t.sibling}function bh(t,n,a,r,u,c,_){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(c!==null&&Kn<c.length){var j=c[Kn],lt=id(z);(j.view||lt.view)&&(b=!0);var _t;if(_t=(t.flags&4)===0)if(lt.clip)_t=!0;else{_t=j.rect;var q=lt.rect;_t=_t.y!==q.y||_t.x!==q.x||_t.height!==q.height||_t.width!==q.width}_t&&(t.flags|=4),lt.abs?lt=!j.abs:(j=j.rect,lt=lt.rect,lt=j.height!==lt.height||j.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&B0(z,Kn===0?a:a+"_"+Kn,u),b&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(z,Kn===0?r:r+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:bh(t,n.child,a,r,u,c,_)&&(b=!0));n=n.sibling}return b}function V_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=sa(a,r),c=ra(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Kn=0,u=bh(r,b,u,u,c,_,!1),(t.flags&4)!==0&&u&&wr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&V_(t);t=t.sibling}}var Mn=!1,Le=!1,Yi=!1,Ah=!1,X_=typeof WeakSet=="function"?WeakSet:Set,En=null,qi=!1,Qo=!1,wu=!1,Rh=!1;function $x(t,n,a){if(t=t.containerInfo,Jh=Fr,t=Wm(t),df(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,z=-1,j=-1,lt=0,_t=0,q=t,st=null;e:for(;;){for(var Ot;q!==r||c!==0&&q.nodeType!==3||(z=b+c),q!==_||u!==0&&q.nodeType!==3||(j=b+u),q.nodeType===3&&(b+=q.nodeValue.length),(Ot=q.firstChild)!==null;)st=q,q=Ot;for(;;){if(q===t)break e;if(st===r&&++lt===c&&(z=b),st===_&&++_t===u&&(j=b),(Ot=q.nextSibling)!==null)break;q=st,st=q.parentNode}q=Ot}r=z===-1||j===-1?null:{start:z,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for($h={focusedElem:t,selectionRange:r},Fr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Eh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&z_(t),Du(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Eh(r),Du(a);continue}else if(r!==null&&r.memoizedState!==null){a&&z_(t),Du(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(a&&H_(t),Du(a))}}si=null}function Du(t){for(;En!==null;){var n=En,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var _=Us(n.type,u);a=c.getSnapshotBeforeUpdate(_,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ie(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)rd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":rd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ra(u.default,u.update),u!=="none"&&xr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function k_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),r&4&&Zo(5,a);break;case 1:if(Wi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ie(a,a.return,_)}else{var u=Us(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ie(a,a.return,_)}}r&64&&N_(a),r&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{xg(t,n)}catch(_){Ie(a,a.return,_)}}break;case 27:n===null&&r&4&&I_(a);case 26:case 5:Wi(t,a),n===null&&r&4&&_h(a),r&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),r&4&&j_(t,a);break;case 13:Wi(t,a),r&4&&Z_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=fM.bind(null,a),qM(t,a))));break;case 22:if(r=a.memoizedState!==null||Mn,!r){var c=n!==null&&n.memoizedState!==null||Le;n=Mn,u=Le,Mn=r,(Le=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ci(t,a,r)):Wi(t,a),Mn=n,Le=u}break;case 30:Wi(t,a),r&512&&Vi(a,a.return);break;case 7:r&512&&Vi(a,a.return);default:Wi(t,a)}}function Ch(t,n){for(t=t.child;t!==null;)Y_(t,n),t=t.sibling}function Y_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(z){Ie(t,t.return,z)}wh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(z){Ie(t,t.return,z)}break;case 18:try{var b=t.stateNode;n?z0(b,!0):z0(t.stateNode,!1)}catch(z){Ie(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Ch(t,n);break;default:Ch(t,n)}}function wh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Y_(a,r);break t;case 22:a.memoizedState===null&&wh(a,r);break t;default:wh(a,r)}}t=t.sibling}}function q_(t){var n=t.alternate;n!==null&&(t.alternate=null,q_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ye(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Qn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)W_(t,n,a),a=a.sibling}function W_(t,n,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Le||Nn(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Le&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Le||Nn(a,n),Ko(a);var r=$e,u=Qn;Za(a.type)&&($e=a.stateNode,Qn=!1),Ai(t,n,a),Q0(a.stateNode,a.type,a.memoizedProps),$e=r,Qn=u;break;case 5:Le||Nn(a,n),Ko(a);case 6:if(a.tag===6&&Ko(a),r=$e,u=Qn,$e=null,Ai(t,n,a),$e=r,Qn=u,$e!==null)if(Qn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),De=!0}catch(c){Ie(a,n,c)}else try{$e.removeChild(a.stateNode),De=!0}catch(c){Ie(a,n,c)}break;case 18:$e!==null&&(Qn?(t=$e,I0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Hr(t)):I0($e,a.stateNode));break;case 4:r=$e,u=Qn,$e=a.stateNode.containerInfo,Qn=!0,Ai(t,n,a),$e=r,Qn=u;break;case 0:case 11:case 14:case 15:Va(2,a,n),Le||Va(4,a,n),Ai(t,n,a);break;case 1:Le||(Nn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&L_(a,n,r)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Le=(r=Le)||a.memoizedState!==null,Ai(t,n,a),Le=r;break;case 30:Nn(a,n),Ai(t,n,a);break;case 7:Le||Nn(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function j_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hr(t)}catch(a){Ie(n,n.return,a)}}}function Z_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hr(t)}catch(a){Ie(n,n.return,a)}}function tM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new X_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new X_),n;default:throw Error(s(435,t.tag))}}function Uu(t,n){var a=tM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=hM.bind(null,t,r);r.then(u,u)}})}function Xn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],_=t,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(Za(z.type)){$e=z.stateNode,Qn=!1;break t}break;case 5:$e=z.stateNode,Qn=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,Qn=!0;break t}z=z.return}if($e===null)throw Error(s(160));W_(_,b,c),$e=null,Qn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)K_(n,t,a),n=n.sibling}var Ri=null;function K_(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var _=r[c];_.ref.impl=_.nextImpl}Xn(n,t,a),kn(t),u&4&&(Va(3,t,t.return),Zo(3,t),Va(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),u&512&&(Le||r===null||Nn(r,r.return)),u&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ri,Xn(n,t,a),kn(t),u&512&&(Le||r===null||Nn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=L0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ye]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Ln(r,n,a),r[Ut]=t,Ze(r),n=r;break t;case"link":if(c=iv("link","href",u).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;case"meta":if(c=iv("meta","content",u).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Ze(r),n=r}t.stateNode=n}else Mn||dd(c,t.type,t.stateNode);else t.stateNode=nv(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Le||n.parentNode.removeChild(n)):u.count--,a===null?Mn||dd(c,t.type,t.stateNode):nv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&vh(t,t.memoizedProps,r.memoizedProps);break;case 27:Xn(n,t,a),kn(t),u&512&&(Le||r===null||Nn(r,r.return)),r!==null&&u&4&&vh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Yi,Yi=!1,Xn(n,t,a),Yi=c,kn(t),u&512&&(Le||r===null||Nn(r,r.return)),t.flags&32){n=t.stateNode;try{ir(n,""),De=!0}catch(lt){Ie(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,vh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Ah=!0);break;case 6:if(Xn(n,t,a),kn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(lt){Ie(t,t.return,lt)}}break;case 3:if(De=!1,qu=null,c=Ri,Ri=rl(n.containerInfo),Xn(n,t,a),Ri=c,kn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Hr(n.containerInfo)}catch(lt){Ie(t,t.return,lt)}Ah&&(Ah=!1,Q_(t)),De=!1;break;case 4:u=Yi,Yi=Mn,r=_m(),c=Ri,Ri=rl(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Ri=c,De&&Qo&&(wu=!0),De=r,Yi=u;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Ou=Y()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 22:c=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=Mn,z=Le,j=Yi;Mn=b||c,Yi=j||c,Le=z||_,Xn(n,t,a),Le=z,Yi=j,Mn=b,kn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||_||Mn||Le||(n=_||Le,a=Mn,r=Le,Mn=c||Mn,Le=n,Xa(t,2),Mn=a,Le=r),!c&&Yi||Ch(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Uu(t,a))));break;case 19:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Uu(t,n)));break;case 30:u&512&&(Le||r===null||Nn(r,r.return)),u=_m(),c=Qo,_=(a&335544064)===a,b=t.memoizedProps,Qo=_&&ra(b.default,b.update)!=="none",Xn(n,t,a),kn(t),_&&r!==null&&De&&(t.flags|=4),Qo=c,De=u;break;case 21:break;case 7:u&512&&(Le||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(P_(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(gh(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(mh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,z=yh(t);bu(t,z,b,_);break;case 5:var j=a.stateNode;a.flags&32&&(ir(j,""),a.flags&=-33);var lt=yh(t);bu(t,lt,j,_);break;case 3:case 4:var _t=a.stateNode.containerInfo,q=yh(t);Sh(t,q,_t,_);break;default:throw Error(s(161))}}catch(st){Ie(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Q_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Q_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fr=!0,n.reset(),Fr=!1),t=t.sibling}}function Mr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)J_(n,t),n=n.sibling;else V_(n)}function J_(t,n){var a=t.alternate;if(a===null)xh(t,!1);else switch(t.tag){case 3:if(Rh=qi=!1,B_(),Mr(n,t),!qi&&!wu){if(t=Xi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];F0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rh=!0}Xi=null;break;case 5:Mr(n,t);break;case 4:r=qi,qi=!1,Mr(n,t),qi&&(wu=!0),qi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xh(t,!1):Mr(n,t));break;case 30:r=qi,u=B_(),qi=!1,Mr(n,t),qi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=sa(c,_),_=sa(a.memoizedProps,_);var b=ra(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=bh(t,a,n,_,b,c,!0),Kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(wr(t,t.memoizedProps.onUpdate),Xi=u):u!==null&&(u.push.apply(u,Xi),Xi=u),qi=(t.flags&32)!==0?!0:r;break;default:Mr(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)k_(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Va(4,a,a.return),Xa(a,r);break;case 1:Nn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&L_(a,a.return,u),Xa(a,r);break;case 27:(r&2)!==0&&Q0(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||Ko(a),Xa(a,r);break;case 6:Ko(a);break;case 26:Nn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Le||u.parentNode.removeChild(u),Xa(a,r);break;case 22:a.memoizedState===null&&Xa(a,r);break;case 30:Nn(a,a.return),Xa(a,r);break;case 7:Nn(a,a.return);default:Xa(a,r)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,_=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ci(u,c,a),Zo(4,c);break;case 1:if(Ci(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){Ie(r,r.return,lt)}if(r=c,u=r.updateQueue,u!==null){var z=r.stateNode;try{var j=u.shared.hiddenCallbacks;if(j!==null)for(u.shared.hiddenCallbacks=null,u=0;u<j.length;u++)Sg(j[u],z)}catch(lt){Ie(r,r.return,lt)}}b&&_&64&&N_(c),Vi(c,c.return);break;case 27:(a&2)!==0&&I_(c);case 5:c.tag!==5&&c.tag!==27||O_(c),Ci(u,c,a),b&&r===null&&_&4&&_h(c),Vi(c,c.return);break;case 6:O_(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||Mn||dd(rl(z.ownerDocument),c.type,z),Ci(u,c,a),b&&r===null&&_&4&&_h(c),Vi(c,c.return);break;case 12:Ci(u,c,a);break;case 31:Ci(u,c,a),b&&_&4&&j_(u,c);break;case 13:Ci(u,c,a),b&&_&4&&Z_(u,c);break;case 22:c.memoizedState===null&&Ci(u,c,a),Vi(c,c.return);break;case 30:Ci(u,c,a),Vi(c,c.return);break;case 7:Vi(c,c.return);default:Ci(u,c,a)}n=n.sibling}}function Dh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Io(a))}function Uh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Io(t))}function Si(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)$_(t,n,a,r),n=n.sibling;else u&&G_(n)}function $_(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,r),c&2048&&Zo(9,n);break;case 1:Si(t,n,a,r);break;case 3:Si(t,n,a,r),u&&Rh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Io(c)));break;case 12:if(c&2048){Si(t,n,a,r),c=n.stateNode;try{var _=n.memoizedProps,b=_.id,z=_.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Ie(n,n.return,j)}}else Si(t,n,a,r);break;case 31:Si(t,n,a,r);break;case 13:Si(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Cu(b),_._visibility&2?Si(t,n,a,r):Jo(t,n)):(u&&b!==null&&b.memoizedState!==null&&Cu(n),_._visibility&2?Si(t,n,a,r):(_._visibility|=2,Er(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Dh(b,n);break;case 24:Si(t,n,a,r),c&2048&&Uh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(ki(c.child,!0),ki(n.child,!0))),Si(t,n,a,r);break;default:Si(t,n,a,r)}}function Er(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,b=a,z=r,j=_.flags;switch(_.tag){case 0:case 11:case 15:Er(c,_,b,z,u),Zo(8,_);break;case 23:break;case 22:var lt=_.stateNode;_.memoizedState!==null?lt._visibility&2?Er(c,_,b,z,u):Jo(c,_):(lt._visibility|=2,Er(c,_,b,z,u)),u&&j&2048&&Dh(_.alternate,_);break;case 24:Er(c,_,b,z,u),u&&j&2048&&Uh(_.alternate,_);break;default:Er(c,_,b,z,u)}n=n.sibling}}function Jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Jo(a,r),u&2048&&Dh(r.alternate,r);break;case 24:Jo(a,r),u&2048&&Uh(r.alternate,r);break;default:Jo(a,r)}n=n.sibling}}var Ns=8192;function Ls(t,n,a){if(t.subtreeFlags&Ns)for(t=t.child;t!==null;)t0(t,n,a),t=t.sibling}function t0(t,n,a){switch(t.tag){case 26:Ls(t,n,a),t.flags&Ns&&(t.memoizedState!==null?rE(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&ov(a,t)));break;case 5:Ls(t,n,a),t.flags&Ns&&(t=t.stateNode,(n&335544128)===n&&ov(a,t));break;case 3:case 4:var r=Ri;Ri=rl(t.stateNode.containerInfo),Ls(t,n,a),Ri=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ns,Ns=16777216,Ls(t,n,a),Ns=r):Ls(t,n,a));break;case 30:if((t.flags&Ns)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(r,u)}Ls(t,n,a);break;default:Ls(t,n,a)}}function e0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function $o(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,i0(r,t)}e0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)n0(t),t=t.sibling}function n0(t){switch(t.tag){case 0:case 11:case 15:$o(t),t.flags&2048&&Va(9,t,t.return);break;case 3:$o(t);break;case 12:$o(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Nu(t)):$o(t);break;default:$o(t)}}function Nu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,i0(r,t)}e0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),Nu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Nu(n));break;default:Nu(n)}t=t.sibling}}function i0(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Io(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,En=r;else t:for(a=t;En!==null;){r=En;var u=r.sibling,c=r.return;if(q_(r),r===a){En=null;break t}if(u!==null){u.return=c,En=u;break t}En=c}}}var eM={getCacheForType:function(t){var n=wn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(ln).controller.signal}},nM=typeof WeakMap=="function"?WeakMap:Map,Ne=0,ke=null,Se=null,Ee=0,Pe=0,ri=null,ka=!1,Tr=!1,Nh=!1,ma=0,an=0,Ya=0,Os=0,Lu=0,oi=0,br=0,tl=null,Jn=null,Lh=!1,Ou=0,a0=0,Pu=1/0,Iu=null,qa=null,tn=0,wi=null,Ps=null,ji=0,Oh=0,Ph=null,s0=null,Ar=null,Rr=null,Cr=null,el=0,zu=null;function li(){return(Ne&2)!==0&&Ee!==0?Ee&-Ee:bt.T!==null?Yh():$()}function r0(){if(oi===0)if((Ee&536870912)===0||me){var t=ms;ms<<=1,(ms&3932160)===0&&(ms=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function wr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=H0(sa(t.memoizedProps,a))),Rr===null&&(Rr=[]),Rr.push(n.bind(null,r))}}function $n(t,n,a){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Dr(t,0),Wa(t,Ee,oi,!1)),gs(t,a),((Ne&2)===0||t!==ke)&&(t===ke&&((Ne&2)===0&&(Os|=a),an===4&&Wa(t,Ee,oi,!1)),Zi(t))}function o0(t,n,a){if((Ne&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),u=r?sM(t,n):zh(t,n,!0),c=r;do{if(u===0){Tr&&!r&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!iM(a)){u=zh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=tl;var z=b.current.memoizedState.isDehydrated;if(z&&(Dr(b,_).flags|=256),_=zh(b,_,!1),_!==2&&_!==6){if(Nh&&!z){b.errorRecoveryDisabledLanes|=c,Os|=c,u=4;break t}c=Jn,Jn=u,c!==null&&(Jn===null?Jn=c:Jn.push.apply(Jn,c))}u=_}if(c=!1,u!==2)continue}}if(u===1){Dr(t,0),Wa(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(r,n,oi,!ka);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Ou+300-Y(),10<u)){if(Wa(r,n,oi,!ka),ea(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=nd(l0.bind(null,r,a,Jn,Iu,Lh,n,oi,Os,br,ka,c,"Throttled",-0,0),u);break t}l0(r,a,Jn,Iu,Lh,n,oi,Os,br,ka,c,null,-0,0)}}break}while(!0);Zi(t)}function l0(t,n,a,r,u,c,_,b,z,j,lt,_t,q,st){t.timeoutHandle=-1;var Ot=n.subtreeFlags,jt=(c&335544064)===c;if(_t=null,(jt||Ot&8192||(Ot&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},si=null,t0(n,c,_t),jt&&(Ot=_t,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=ul.bind(Ot),jt.finished.then(Ot,Ot))),Ot=(c&62914560)===c?Ou-Y():(c&4194048)===c?a0-Y():0,Ot=oE(_t,Ot),Ot!==null)){ji=c,t.cancelPendingCommit=Ot(g0.bind(null,t,n,c,a,r,u,_,b,z,j,lt,_t,null,q,st)),Wa(t,c,_,!j);return}g0(t,n,c,a,r,u,_,b,z,j,lt,_t)}function iM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ii(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,r){n=Eo(t,n),n&=~Lu,n&=~Os,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-In(u),_=1<<c;r[c]=-1,u&=~_}a!==0&&Pl(t,a,n)}function Bu(){return(Ne&6)===0?(nl(0),!1):!0}function Ih(){if(Se!==null){if(Pe===0)var t=Se.return;else t=Se,ua=Ms=null,kf(t),gr=null,Fo=0,t=Se;for(;t!==null;)U_(t.alternate,t),t=t.return;Se=null}}function Dr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,RM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Ih(),ke=t,Se=a=oa(t.current,null),Ee=n,Pe=0,ri=null,ka=!1,Tr=Ra(t,n),Nh=!1,br=oi=Lu=Os=Ya=an=0,Jn=tl=null,Lh=!1,ma=Eo(t,n),ql(),a}function u0(t,n){fe=null,bt.H=_u,n===mr||n===iu?(n=gg(),Pe=3):n===Uf?(n=gg(),Pe=4):Pe=n===sh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Se===null&&(an=1,vu(t,gi(n,t.current)))}function c0(){var t=Dn.current;return t===null?!0:(Ee&4194048)===Ee?Bn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Bn:!1}function f0(){var t=bt.H;return bt.H=_u,t===null?_u:t}function h0(){var t=bt.A;return bt.A=eM,t}function Fu(){an=4,ka||(Ee&4194048)!==Ee&&Dn.current!==null||(Tr=!0),(Ya&134217727)===0&&(Os&134217727)===0||ke===null||Wa(ke,Ee,oi,!1)}function zh(t,n,a){var r=Ne;Ne|=2;var u=f0(),c=h0();(ke!==t||Ee!==n)&&(Iu=null,Dr(t,n)),n=!1;var _=an;t:do try{if(Pe!==0&&Se!==null){var b=Se,z=ri;switch(Pe){case 8:Ih(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var j=Pe;if(Pe=0,ri=null,Ur(t,b,z,j),a&&Tr){_=0;break t}break;default:j=Pe,Pe=0,ri=null,Ur(t,b,z,j)}}aM(),_=an;break}catch(lt){u0(t,lt)}while(!0);return n&&t.shellSuspendCounter++,ua=Ms=null,Ne=r,bt.H=u,bt.A=c,Se===null&&(ke=null,Ee=0,ql()),_}function aM(){for(;Se!==null;)d0(Se)}function sM(t,n){var a=Ne;Ne|=2;var r=f0(),u=h0();ke!==t||Ee!==n?(Iu=null,Pu=Y()+500,Dr(t,n)):Tr=Ra(t,n);t:do try{if(Pe!==0&&Se!==null){n=Se;var c=ri;e:switch(Pe){case 1:Pe=0,ri=null,Ur(t,n,c,1);break;case 2:case 9:if(pg(c)){Pe=0,ri=null,p0(n);break}n=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),Zi(t)},c.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:pg(c)?(Pe=0,ri=null,p0(n)):(Pe=0,ri=null,Ur(t,n,c,7));break;case 5:var _=null;switch(Se.tag){case 26:_=Se.memoizedState;case 5:case 27:var b=Se;if(_?sv(_):b.stateNode.complete){Pe=0,ri=null;var z=b.sibling;if(z!==null)Se=z;else{var j=b.return;j!==null?(Se=j,Hu(j)):Se=null}break e}}Pe=0,ri=null,Ur(t,n,c,5);break;case 6:Pe=0,ri=null,Ur(t,n,c,6);break;case 8:Ih(),an=6;break t;default:throw Error(s(462))}}rM();break}catch(lt){u0(t,lt)}while(!0);return ua=Ms=null,bt.H=r,bt.A=u,Ne=a,Se!==null?0:(ke=null,Ee=0,ql(),an)}function rM(){for(;Se!==null&&!ce();)d0(Se)}function d0(t){var n=w_(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Hu(t):Se=n}function p0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=M_(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=M_(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:kf(n);var r=n;r===xn&&(me?(Jl(r),r.tag===5&&r.stateNode!=null&&(qe=r.stateNode)):(Jl(r),me=!0));default:U_(a,n),n=Se=ig(n,ma),n=w_(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Hu(t):Se=n}function Ur(t,n,a,r){ua=Ms=null,kf(n),gr=null,Fo=0;var u=n.return;try{if(Wx(t,u,n,a,Ee)){an=1,vu(t,gi(a,t.current)),Se=null;return}}catch(c){if(u!==null)throw Se=u,c;an=1,vu(t,gi(a,t.current)),Se=null;return}n.flags&32768?(me||r===1?t=!0:Tr||(Ee&536870912)!==0?t=!1:(ka=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),m0(n,t)):Hu(n)}function Hu(t){var n=t;do{if((n.flags&32768)!==0){m0(n,ka);return}t=n.return;var a=Qx(n.alternate,n,ma);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);an===0&&(an=5)}function m0(t,n){do{var a=Jx(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);an=6,Se=null}function g0(t,n,a,r,u,c,_,b,z,j,lt,_t){t.cancelPendingCommit=null;do Gu();while(tn!==0);if((Ne&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ke&&(Se=ke=null,Ee=0),Ps=n,wi=t,ji=a,Ph=u,s0=r,oM(t,n,a,_,b,z,_t)}}function oM(t,n,a,r,u,c,_){var b=n.lanes|n.childLanes;if(Oh=b,b|=vf,jc(t,a,b,r,u,c),Rr=null,(a&335544064)===a?(Cr=Px(t),r=10262):(Cr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,dM(Ht,function(){return Gh(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,u=wt.p,wt.p=2,c=Ne,Ne|=4;try{$x(t,n,a)}finally{Ne=c,wt.p=u,bt.T=r}}tn=1,Au?Ar=LM(_,t.containerInfo,Cr,Bh,Fh,uM,Hh,Gh,lM):(Bh(),Fh(),Hh())}function lM(t){if(tn!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function uM(){tn===3&&(tn=0,J_(Ps,wi),tn=4)}function Bh(){if(tn===1){tn=0;var t=wi,n=Ps,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var u=wt.p;wt.p=2;var c=Ne;Ne|=4;try{Qo=wu=!1,K_(n,t,a),a=$h;var _=Wm(t.containerInfo),b=a.focusedElem,z=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&qm(b.ownerDocument.documentElement,b)){if(z!==null&&df(b)){var j=z.start,lt=z.end;if(lt===void 0&&(lt=j),"selectionStart"in b)b.selectionStart=j,b.selectionEnd=Math.min(lt,b.value.length);else{var _t=b.ownerDocument||document,q=_t&&_t.defaultView||window;if(q.getSelection){var st=q.getSelection(),Ot=b.textContent.length,jt=Math.min(z.start,Ot),he=z.end===void 0?jt:Math.min(z.end,Ot);!st.extend&&jt>he&&(_=he,he=jt,jt=_);var W=Ym(b,jt),X=Ym(b,he);if(W&&X&&(st.rangeCount!==1||st.anchorNode!==W.node||st.anchorOffset!==W.offset||st.focusNode!==X.node||st.focusOffset!==X.offset)){var nt=_t.createRange();nt.setStart(W.node,W.offset),st.removeAllRanges(),jt>he?(st.addRange(nt),st.extend(X.node,X.offset)):(nt.setEnd(X.node,X.offset),st.addRange(nt))}}}}for(_t=[],st=b;st=st.parentNode;)st.nodeType===1&&_t.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<_t.length;b++){var mt=_t[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Fr=!!Jh,$h=Jh=null}finally{Ne=c,wt.p=u,bt.T=r}}t.current=n,tn=2}}function Fh(){if(tn===2){tn=0;var t=wi,n=Ps,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=wt.p;wt.p=2;var u=Ne;Ne|=4;try{k_(t,n.alternate,n)}finally{Ne=u,wt.p=r,bt.T=a}}tn=3}}function Hh(){if(tn===4||tn===3){tn=0;var t=Ar;Ar=null,Be();var n=wi,a=Ps,r=ji,u=s0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?tn=5:(tn=0,Ps=wi=null,_0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(qa=null),ft(r),a=a.stateNode,je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=bt.T,c=wt.p,wt.p=2,bt.T=null;try{for(var _=n.onRecoverableError,b=0;b<u.length;b++){var z=u[b];_(z.value,{componentStack:z.stack})}}finally{bt.T=a,wt.p=c}}if(u=Rr,_=Cr,Cr=null,u!==null&&(Rr=null,_===null&&(_=[]),t!==null))for(z=0;z<u.length;z++)a=(0,u[z])(_),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Gu(),Zi(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===zu?el++:(el=0,zu=n):(el=0,zu=null),nl(0)}}function _0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Io(n)))}function Gu(){return Ar!==null&&(Ar.skipTransition(),Ar=null),Bh(),Fh(),Hh(),Gh()}function Gh(){if(tn!==5)return!1;var t=wi,n=Oh;Oh=0;var a=ft(ji),r=bt.T,u=wt.p;try{wt.p=32>a?32:a,bt.T=null,a=Ph,Ph=null;var c=wi,_=ji;if(tn=0,Ps=wi=null,ji=0,(Ne&6)!==0)throw Error(s(331));var b=Ne;if(Ne|=4,n0(c.current),$_(c,c.current,_,a),Ne=b,nl(0,!1),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(be,c)}catch{}return!0}finally{wt.p=u,bt.T=r,_0(t,n)}}function v0(t,n,a){n=gi(a,n),n=ah(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(gs(t,2),Zi(t))}function Ie(t,n,a){if(t.tag===3)v0(t,t,a);else for(;n!==null;){if(n.tag===3){v0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(qa===null||!qa.has(r))){t=gi(a,t),a=p_(2),r=Ba(n,a,2),r!==null&&(m_(a,r,n,t),gs(r,2),Zi(r));break}}n=n.return}}function Vh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new nM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Nh=!0,u.add(a),t=cM.bind(null,t,n,a),n.then(t,t))}function cM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Ee&a)===a&&((an===4||an===3&&(Ee&62914560)===Ee&&300>Y()-Ou)&&(Ne&2)===0?Dr(t,0):Lu|=a,br===Ee&&(br=0)),Zi(t)}function y0(t,n){n===0&&(n=Ol()),t=ys(t,n),t!==null&&(gs(t,n),Zi(t))}function fM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),y0(t,a)}function hM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),y0(t,a)}function dM(t,n){return qt(t,n)}var Nr=null,Lr=null,Xh=!1,Vu=!1,kh=!1,ja=0;function Zi(t){t!==Lr&&t.next===null&&(Lr===null?Nr=Lr=t:Lr=Lr.next=t),Vu=!0,Xh||(Xh=!0,mM())}function nl(t,n){if(!kh&&Vu){kh=!0;do for(var a=!1,r=Nr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var _=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-In(42|t)+1)-1,c&=u&~(_&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,E0(r,c))}else c=Ee,c=ea(r,r===ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ra(r,c)||(a=!0,E0(r,c));r=r.next}while(a);kh=!1}}function pM(){S0()}function S0(){Vu=Xh=!1;var t=0;ja!==0&&AM()&&(t=ja);for(var n=Y(),a=null,r=Nr;r!==null;){var u=r.next,c=x0(r,n);c===0?(r.next=null,a===null?Nr=u:a.next=u,u===null&&(Lr=a)):(a=r,(t!==0||(c&3)!==0)&&(Vu=!0)),r=u}tn!==0&&tn!==5||nl(t),ja!==0&&(ja=0)}function x0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-In(c),b=1<<_,z=u[_];z===-1?((b&a)===0||(b&r)!==0)&&(u[_]=Wc(b,n)):z<=n&&(t.expiredLanes|=b),c&=~b}if(n=ke,a=Ee,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ge(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ra(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ge(r),ft(a)){case 2:case 8:a=Mt;break;case 32:a=Ht;break;case 268435456:a=ue;break;default:a=Ht}return r=M0.bind(null,t),a=qt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ge(r),t.callbackPriority=2,t.callbackNode=null,2}function M0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gu()&&t.callbackNode!==a)return null;var r=Ee;return r=ea(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(o0(t,r,n),x0(t,Y()),t.callbackNode!=null&&t.callbackNode===a?M0.bind(null,t):null)}function E0(t,n){if(Gu())return null;o0(t,n,!0)}function mM(){CM(function(){(Ne&6)!==0?qt(pt,pM):S0()})}function Yh(){if(ja===0){var t=bs;t===0&&(t=ps,ps<<=1,(ps&261888)===0&&(ps=256)),ja=t}return ja}function T0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(t)}function gM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=T0((u[Pt]||null).action),_=r.submitter;_&&(n=(n=_[Pt]||null)?T0(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var b=new Vl("action","action",null,r,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var z=new FormData(u,_);$f(a,{pending:!0,data:z,method:u.method,action:c},null,z)}}else typeof c=="function"&&(b.preventDefault(),z=new FormData(u,_),$f(a,{pending:!0,data:z,method:u.method,action:c},c,z))},currentTarget:u}]})}}for(var qh=0;qh<_f.length;qh++){var Wh=_f[qh],_M=Wh.toLowerCase(),vM=Wh[0].toUpperCase()+Wh.slice(1);bi(_M,"on"+vM)}bi(Km,"onAnimationEnd"),bi(Qm,"onAnimationIteration"),bi(Jm,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(Rx,"onTransitionRun"),bi(Cx,"onTransitionStart"),bi(wx,"onTransitionCancel"),bi($m,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(il));function b0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],z=b.instance,j=b.currentTarget;if(b=b.listener,z!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=j;try{c(u)}catch(lt){Yl(lt)}u.currentTarget=null,c=z}else for(_=0;_<r.length;_++){if(b=r[_],z=b.instance,j=b.currentTarget,b=b.listener,z!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=j;try{c(u)}catch(lt){Yl(lt)}u.currentTarget=null,c=z}}}}function xe(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var r=t+"__bubble";a.has(r)||(A0(n,t,2,!1),a.add(r))}function jh(t,n,a){var r=0;n&&(r|=4),A0(a,t,r,n)}var Xu="_reactListening"+Math.random().toString(36).slice(2);function Zh(t){if(!t[Xu]){t[Xu]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(yM.has(a)||jh(a,!1,t),jh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Xu]||(n[Xu]=!0,jh("selectionchange",!1,n))}}function A0(t,n,a,r){switch(mv(n)){case 2:var u=fE;break;case 8:u=hE;break;default:u=md}a=u.bind(null,n,a,t),u=void 0,!nf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Kh(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=r.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=Kt(b),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){r=c=_;continue t}b=b.parentNode}}r=r.return}Am(function(){var j=c,lt=tf(a),_t=[];t:{var q=tg.get(t);if(q!==void 0){var st=Vl,Ot=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":st=ix;break;case"focusin":Ot="focus",st=of;break;case"focusout":Ot="blur",st=of;break;case"beforeblur":case"afterblur":st=of;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=wm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=YS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=lx;break;case Km:case Qm:case Jm:st=jS;break;case $m:st=cx;break;case"scroll":case"scrollend":st=XS;break;case"wheel":st=hx;break;case"copy":case"cut":case"paste":st=KS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Um;break;case"submit":st=rx;break;case"toggle":case"beforetoggle":st=px}var jt=(n&4)!==0,he=!jt&&(t==="scroll"||t==="scrollend"),W=jt?q!==null?q+"Capture":null:q;jt=[];for(var X=j,nt;X!==null;){var mt=X;if(nt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||nt===null||W===null||(mt=bo(X,W),mt!=null&&jt.push(al(X,mt,nt))),he)break;X=X.return}0<jt.length&&(q=new st(q,Ot,null,a,lt),_t.push({event:q,listeners:jt}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",st&&a!==$c&&(Ot=a.relatedTarget||a.fromElement)&&(Kt(Ot)||Ot[te]))break t;(q||st)&&(Ot=lt.window===lt?lt:(st=lt.ownerDocument)?st.defaultView||st.parentWindow:window,q?(st=a.relatedTarget||a.toElement,q=j,st=st?Kt(st):null,st!==null&&(he=f(st),jt=st.tag,st!==he||jt!==5&&jt!==27&&jt!==6)&&(st=null)):(q=null,st=j),q!==st&&(jt=wm,mt="onMouseLeave",W="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Um,mt="onPointerLeave",W="onPointerEnter",X="pointer"),he=q==null?Ot:Me(q),nt=st==null?Ot:Me(st),Ot=new jt(mt,X+"leave",q,a,lt),Ot.target=he,Ot.relatedTarget=nt,mt=null,Kt(lt)===j&&(jt=new jt(W,X+"enter",st,a,lt),jt.target=nt,jt.relatedTarget=he,mt=jt),he=mt,jt=q&&st?N(q,st,SM):null,q!==null&&R0(_t,Ot,q,jt,!1),st!==null&&he!==null&&R0(_t,he,st,jt,!0)))}t:{if(q=j?Me(j):window,st=q.nodeName&&q.nodeName.toLowerCase(),st==="select"||st==="input"&&q.type==="file")var Yt=Fm;else if(zm(q))if(Hm)Yt=Tx;else{Yt=Mx;var Te=xx}else st=q.nodeName,!st||st.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?j&&Jc(j.elementType)&&(Yt=Fm):Yt=Ex;if(Yt&&(Yt=Yt(t,j))){Bm(_t,Yt,a,lt);break t}Te&&Te(t,q,j)}switch(Te=j?Me(j):window,t){case"focusin":(zm(Te)||Te.contentEditable==="true")&&(or=Te,pf=j,Lo=null);break;case"focusout":Lo=pf=or=null;break;case"mousedown":mf=!0;break;case"contextmenu":case"mouseup":case"dragend":mf=!1,jm(_t,a,lt);break;case"selectionchange":if(Ax)break;case"keydown":case"keyup":jm(_t,a,lt)}var Qt;if(uf)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else rr?Pm(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(Nm&&a.locale!=="ko"&&(rr||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&rr&&(Qt=Rm()):(wa=lt,af="value"in wa?wa.value:wa.textContent,rr=!0)),Te=ku(j,ne),0<Te.length&&(ne=new Dm(ne,t,null,a,lt),_t.push({event:ne,listeners:Te}),Qt?ne.data=Qt:(Qt=Im(a),Qt!==null&&(ne.data=Qt)))),(Qt=gx?_x(t,a):vx(t,a))&&(ne=ku(j,"onBeforeInput"),0<ne.length&&(Te=new Dm("onBeforeInput","beforeinput",null,a,lt),_t.push({event:Te,listeners:ne}),Te.data=Qt)),gM(_t,t,j,a,lt)}b0(_t,n)})}function al(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ku(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=bo(t,a),u!=null&&r.unshift(al(t,u,c)),u=bo(t,n),u!=null&&r.push(al(t,u,c))),t.tag===3)return r;t=t.return}return[]}function SM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function R0(t,n,a,r,u){for(var c=n._reactName,_=[];a!==null&&a!==r;){var b=a,z=b.alternate,j=b.stateNode;if(b=b.tag,z!==null&&z===r)break;b!==5&&b!==26&&b!==27||j===null||(z=j,u?(j=bo(a,c),j!=null&&_.unshift(al(a,j,z))):u||(j=bo(a,c),j!=null&&_.push(al(a,j,z)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var xM=/\r\n?/g,MM=/\u0000|\uFFFD/g;function C0(t){return(typeof t=="string"?t:""+t).replace(xM,`
`).replace(MM,"")}function w0(t,n){return n=C0(n),C0(t)===n}function ze(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ir(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ir(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":Tm(t,r,c);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&ze(t,n,"name",u.name,u,null),ze(t,n,"formEncType",u.formEncType,u,null),ze(t,n,"formMethod",u.formMethod,u,null),ze(t,n,"formTarget",u.formTarget,u,null)):(ze(t,n,"encType",u.encType,u,null),ze(t,n,"method",u.method,u,null),ze(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Fi);return;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":xe("beforetoggle",t),xe("toggle",t),Il(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Il(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=GS.get(a)||a,Il(t,a,r);else return}De=!0}function Qh(t,n,a,r,u,c){switch(a){case"style":Tm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ir(t,r);else if(typeof r=="number"||typeof r=="bigint")ir(t,""+r);else return;break;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Pt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}De=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Il(t,a,r)}return}De=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ze(t,n,c,_,a,null)}}u&&ze(t,n,"srcSet",a.srcSet,a,null),r&&ze(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var b=c=_=u=null,z=null,j=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":_=lt;break;case"checked":z=lt;break;case"defaultChecked":j=lt;break;case"value":c=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:ze(t,n,r,lt,a,null)}}Sm(t,c,b,z,j,_,u,!1);return;case"select":xe("invalid",t),r=_=c=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":c=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:ze(t,n,u,b,a,null)}n=c,a=_,t.multiple=!!r,n!=null?nr(t,!!r,n,!1):a!=null&&nr(t,!!r,a,!0);return;case"textarea":xe("invalid",t),c=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":u=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ze(t,n,_,b,a,null)}Mm(t,r,u,c);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:ze(t,n,z,r,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(r=0;r<il.length;r++)xe(il[r],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(r=a[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ze(t,n,j,r,a,null)}return;default:if(Jc(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Qh(t,n,lt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&ze(t,n,b,r,a,null))}var EM={};function TM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,_=null,b=null,z=null,j=null,lt=null;for(st in a){var _t=a[st];if(a.hasOwnProperty(st)&&_t!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":z=_t;default:r.hasOwnProperty(st)||ze(t,n,st,null,r,_t)}}for(var q in r){var st=r[q];if(_t=a[q],r.hasOwnProperty(q)&&(st!=null||_t!=null))switch(q){case"type":st!==_t&&(De=!0),c=st;break;case"name":st!==_t&&(De=!0),u=st;break;case"checked":st!==_t&&(De=!0),j=st;break;case"defaultChecked":st!==_t&&(De=!0),lt=st;break;case"value":st!==_t&&(De=!0),_=st;break;case"defaultValue":st!==_t&&(De=!0),b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:st!==_t&&ze(t,n,q,st,r,_t)}}Kc(t,_,b,z,j,lt,c,u);return;case"select":st=_=b=q=null;for(c in a)if(z=a[c],a.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":st=z;default:r.hasOwnProperty(c)||ze(t,n,c,null,r,z)}for(u in r)if(c=r[u],z=a[u],r.hasOwnProperty(u)&&(c!=null||z!=null))switch(u){case"value":c!==z&&(De=!0),q=c;break;case"defaultValue":c!==z&&(De=!0),b=c;break;case"multiple":c!==z&&(De=!0),_=c;default:c!==z&&ze(t,n,u,c,r,z)}n=b,a=_,r=st,q!=null?nr(t,!!a,q,!1):!!r!=!!a&&(n!=null?nr(t,!!a,n,!0):nr(t,!!a,a?[]:"",!1));return;case"textarea":st=q=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ze(t,n,b,null,r,u)}for(_ in r)if(u=r[_],c=a[_],r.hasOwnProperty(_)&&(u!=null||c!=null))switch(_){case"value":u!==c&&(De=!0),q=u;break;case"defaultValue":u!==c&&(De=!0),st=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&ze(t,n,_,u,r,c)}xm(t,q,st);return;case"option":for(var Ot in a)if(q=a[Ot],a.hasOwnProperty(Ot)&&q!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:ze(t,n,Ot,null,r,q)}for(z in r)if(q=r[z],st=a[z],r.hasOwnProperty(z)&&q!==st&&(q!=null||st!=null))switch(z){case"selected":q!==st&&(De=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:ze(t,n,z,q,r,st)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)q=a[jt],a.hasOwnProperty(jt)&&q!=null&&!r.hasOwnProperty(jt)&&ze(t,n,jt,null,r,q);for(j in r)if(q=r[j],st=a[j],r.hasOwnProperty(j)&&q!==st&&(q!=null||st!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:ze(t,n,j,q,r,st)}return;default:if(Jc(n)){for(var he in a)q=a[he],a.hasOwnProperty(he)&&q!==void 0&&!r.hasOwnProperty(he)&&Qh(t,n,he,void 0,r,q);for(lt in r)q=r[lt],st=a[lt],!r.hasOwnProperty(lt)||q===st||q===void 0&&st===void 0||Qh(t,n,lt,q,r,st);return}}for(var W in a)q=a[W],a.hasOwnProperty(W)&&q!=null&&!r.hasOwnProperty(W)&&ze(t,n,W,null,r,q);for(_t in r)q=r[_t],st=a[_t],!r.hasOwnProperty(_t)||q===st||q==null&&st==null||ze(t,n,_t,q,r,st)}function D0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function bM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,_=u.initiatorType,b=u.duration;if(c&&b&&D0(_)){for(_=0,b=u.responseEnd,r+=1;r<a.length;r++){var z=a[r],j=z.startTime;if(j>b)break;var lt=z.transferSize,_t=z.initiatorType;lt&&D0(_t)&&(z=z.responseEnd,_+=lt*(z<b?1:(b-j)/(z-j)))}if(--r,n+=8*(c+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Jh=null,$h=null;function sl(t){return t.nodeType===9?t:t.ownerDocument}function U0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function N0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function L0(t,n,a,r){return a=sl(a).createElement(t),a[Ut]=r,a[Pt]=n,Ln(a,t,n),Ze(a),a}function td(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ed=null;function AM(){var t=window.event;return t&&t.type==="popstate"?t===ed?!1:(ed=t,!0):(ed=null,!1)}var nd=typeof setTimeout=="function"?setTimeout:void 0,RM=typeof clearTimeout=="function"?clearTimeout:void 0,O0=typeof Promise=="function"?Promise:void 0,P0=typeof requestAnimationFrame=="function"?requestAnimationFrame:nd,CM=typeof queueMicrotask=="function"?queueMicrotask:typeof O0<"u"?function(t){return O0.resolve(null).then(t).catch(wM)}:nd;function wM(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function I0(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Hr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")cd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,cd(a);for(var c=a.firstChild;c;){var _=c.nextSibling,b=c.nodeName;c[Ye]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&cd(t.ownerDocument.body);a=u}while(a);Hr(n)}function z0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function B0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function F0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function DM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function id(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return DM(n,a,t)}function UM(t){return t.documentElement.clientHeight}function NM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function LM(t,n,a,r,u,c,_,b,z){var j=n.nodeType===9?n:n.ownerDocument;try{var lt=j.startViewTransition({update:function(){var q=j.defaultView,st=q.navigation&&q.navigation.transition,Ot=j.fonts.status;r();var jt=[];if(Ot==="loaded"&&(UM(j),j.fonts.status==="loading"&&jt.push(j.fonts.ready)),Ot=jt.length,t!==null)for(var he=t.suspenseyImages,W=0,X=0;X<he.length;X++){var nt=he[X];if(!nt.complete){var mt=nt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<q.innerHeight&&mt.left<q.innerWidth){if(W+=rv(nt),W>Wu){jt.length=Ot;break}nt=new Promise(NM.bind(nt)),jt.push(nt)}}}if(0<jt.length)return q=Promise.race([Promise.all(jt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(u,u),(st?Promise.allSettled([st.finished,q]):q).then(c,c);if(u(),st)return st.finished.then(c,c);c()},types:a});j.__reactViewTransition=lt;var _t=[];return lt.ready.then(function(){for(var q=j.documentElement.getAnimations({subtree:!0}),st=0;st<q.length;st++){var Ot=q[st],jt=Ot.effect,he=jt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){_t.push(Ot),Ot=jt.getKeyframes();for(var W=he=void 0,X=!0,nt=0;nt<Ot.length;nt++){var mt=Ot[nt],Yt=mt.width;if(he===void 0)he=Yt;else if(he!==Yt){X=!1;break}if(Yt=mt.height,W===void 0)W=Yt;else if(W!==Yt){X=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}X&&he!==void 0&&W!==void 0&&(jt.setKeyframes(Ot),X=getComputedStyle(jt.target,jt.pseudoElement),X.width!==he||X.height!==W)&&(X=Ot[0],X.width=he,X.height=W,X=Ot[Ot.length-1],X.width=he,X.height=W,jt.setKeyframes(Ot))}}_()},function(q){j.__reactViewTransition===lt&&(j.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&z(q)}finally{r(),u(),_()}}),lt.finished.finally(function(){for(var q=0;q<_t.length;q++)_t[q].cancel();j.__reactViewTransition===lt&&(j.__reactViewTransition=null),b()}),lt}catch{return r(),u(),_(),null}}function Is(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Is.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Is.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},Is.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function H0(t){return{name:t,group:new Is("group",t),imagePair:new Is("image-pair",t),old:new Is("old",t),new:new Is("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(V0(c,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(z){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Or(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),m(this._fragmentFiber.child,!1,OM,t,b,r)}this._eventListeners=c}};function OM(t,n,a,r){return x(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=V0(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Or(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,PM,t,a,u),r.splice(n,1),c!==null&&c()}};function PM(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function Or(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function G0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function V0(t,n,a,r){if(t.length===0)return-1;r=G0(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&G0(c.optionsOrUseCapture)===r)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Or(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Or(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,X0,t,void 0,void 0)};function X0(t,n){return t.tag===6?!1:(t=x(t),WM(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,ad,n,void 0,void 0);for(var a=n.length-1;0<=a&&!X0(n[a],t);a--);};function ad(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=sl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,IM,t,void 0,void 0))};function IM(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,zM,t,void 0,void 0)};function zM(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,BM,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var r=Di[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Di[n++]=r}Di.length=n}};function BM(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Di=[],sd=!1;function FM(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),sd||(sd=!0,jM(function(){sd=!1;var r=Di;Di=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,HM,t,void 0,void 0),t};function HM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,ad,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),u=x(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),z=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||GM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function GM(t,n,a,r,u){var c=Kt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=N(a,c,V),n===null?n=!1:(m(n,!0,O,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=N(r,c,V),n===null?n=!1:(m(n,!0,w,c,r),c=y,L=y=null,n=c!==null)),n):!1}function k0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,ad,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),k0(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=x(u),k0(u,a)):x(u).scrollIntoView(t),r+=a?-1:1}};function VM(t,n){return t=x(t),Y0(t,n),!1}function Y0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function q0(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,b=0;b<Di.length;b++){var z=Di[b];(z.fragmentInstance!==n||z.observer!==c||z.instance!==t)&&(Di[_++]=z)}Di.length=_,c.observe(t)}),Y0(t,n))}function XM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?FM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function rd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":rd(a),ye(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function kM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function YM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function W0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function od(t){return t.data==="$?"||t.data==="$~"}function ld(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function qM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ud=null;function j0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Z0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function WM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function jM(t){P0(function(){P0(function(n){return t(n)})})}function K0(t,n,a){switch(n=sl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Q0(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&ze(t,n,r,null,EM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ye(t)}function cd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ye(t)}var Mi=new Map,J0=new Set;function rl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=wt.d;wt.d={f:ZM,r:KM,D:QM,C:JM,L:$M,m:tE,X:nE,S:eE,M:iE};function ZM(){var t=ga.f(),n=Bu();return t||n}function KM(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?t_(n):ga.r(t)}var Pr=typeof document>"u"?null:document;function $0(t,n,a){var r=Pr;if(r&&typeof n=="string"&&n){var u=pi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),J0.has(u)||(J0.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Ln(n,"link",t),Ze(n),r.head.appendChild(n)))}}function QM(t){ga.D(t),$0("dns-prefetch",t,null)}function JM(t,n){ga.C(t,n),$0("preconnect",t,n)}function $M(t,n,a){ga.L(t,n,a);var r=Pr;if(r&&t&&n){var u='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+pi(a.imageSizes)+'"]')):u+='[href="'+pi(t)+'"]';var c=u;switch(n){case"style":c=Ir(t);break;case"script":c=zr(t)}if(!(Mi.has(c)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(ol(c))||n==="script"&&r.querySelector(ll(c))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){zn(_)}),Ze(_),r.head.appendChild(_)}}}function tE(t,n){ga.m(t,n);var a=Pr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+pi(r)+'"][href="'+pi(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=zr(t)}if(!Mi.has(c)&&(t=P({rel:"modulepreload",href:t},n),Mi.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ll(c)))return}r=a.createElement("link"),Ln(r,"link",t),Ze(r),a.head.appendChild(r)}}}function eE(t,n,a){ga.S(t,n,a);var r=Pr;if(r&&t){var u=Sn(r).hoistableStyles,c=Ir(t);n=n||"default";var _=u.get(c);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(ol(c)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(c))&&fd(t,a);var z=_=r.createElement("link");Ze(z),Ln(z,"link",t),z._p=new Promise(function(j,lt){z.onload=j,z.onerror=lt}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Yu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(c,_)}}}function nE(t,n){ga.X(t,n);var a=Pr;if(a&&t){var r=Sn(a).hoistableScripts,u=zr(t),c=r.get(u);c||(c=a.querySelector(ll(u)),c||(t=P({src:t,async:!0},n),(n=Mi.get(u))&&hd(t,n),c=a.createElement("script"),Ze(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function iE(t,n){ga.M(t,n);var a=Pr;if(a&&t){var r=Sn(a).hoistableScripts,u=zr(t),c=r.get(u);c||(c=a.querySelector(ll(u)),c||(t=P({src:t,async:!0,type:"module"},n),(n=Mi.get(u))&&hd(t,n),c=a.createElement("script"),Ze(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function tv(t,n,a,r){var u=(u=I.current)?rl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ir(a.href),n=Sn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ir(a.href);var c=Sn(u).hoistableStyles,_=c.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=u.querySelector(ol(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Mi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,c)),aE(u,t,c,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=Sn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ir(t){return'href="'+pi(t)+'"'}function ol(t){return'link[rel="stylesheet"]['+t+"]"}function ev(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function aE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=zn.bind(null,n),Ln(n,"link",a),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function zr(t){return'[src="'+pi(t)+'"]'}function ll(t){return"script[async]"+t}function nv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(r)return n.instance=r,Ze(r),r;var u=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),Ln(r,"style",u),Yu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Ir(a.href);var c=t.querySelector(ol(u));if(c)return n.state.loading|=4,n.instance=c,Ze(c),c;r=ev(a),(u=Mi.get(u))&&fd(r,u),c=(t.ownerDocument||t).createElement("link"),Ze(c);var _=c;return _._p=new Promise(function(b,z){_.onload=b,_.onerror=z}),Ln(c,"link",r),n.state.loading|=4,Yu(c,a.precedence,t),n.instance=c;case"script":return c=zr(a.src),(u=t.querySelector(ll(c)))?(n.instance=u,Ze(u),u):(r=a,(u=Mi.get(c))&&(r=P({},a),hd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ze(u),Ln(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yu(r,a.precedence,t));return n.instance}function Yu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)c=b;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function fd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function hd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qu=null;function iv(t,n,a){if(qu===null){var r=new Map,u=qu=new Map;u.set(a,r)}else u=qu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ye]||c[Ut]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(c):r.set(_,[c])}}return r}function dd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function sE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function av(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function sv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function rv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ov(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=rv(n),t.suspenseyImages.push(n)),t=lE.bind(t),n.decode().then(t,t))}function rE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Ir(r.href),c=n.querySelector(ol(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ul.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ze(c);return}c=n.ownerDocument||n,r=ev(r),(u=Mi.get(u))&&fd(r,u),c=c.createElement("link"),Ze(c);var _=c;_._p=new Promise(function(b,z){_.onload=b,_.onerror=z}),Ln(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ul.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wu=0;function oE(t,n){return t.stylesheets&&t.count===0&&Zu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Wu===0&&(Wu=62500*bM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Wu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function lv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Zu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ul(){this.count--,lv(this)}function lE(){this.imgCount--,lv(this)}var ju=null;function Zu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ju=new Map,n.forEach(uE,t),ju=null,ul.call(t))}function uE(t,n){if(!(n.state.loading&4)){var a=ju.get(t);if(a)var r=a.get(null);else{a=new Map,ju.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var _=u[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),c=a.get(_)||r,c===r&&a.set(null,u),a.set(_,u),this.count++,r=ul.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Br={$$typeof:dt,Provider:null,Consumer:null,_currentValue:Jt,_currentValue2:Jt,_threadCount:0};function cE(t,n,a,r,u,c,_,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=To(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=To(0),this.hiddenUpdates=To(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function uv(t,n,a,r,u,c,_,b,z,j,lt,_t){return t=new cE(t,n,a,_,z,j,lt,_t,b),n=1,c===!0&&(n|=24),c=Zn(3,null,null,n),t.current=c,c.stateNode=t,n=Cf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Nf(c),t}function cv(t){return t?(t=cr,t):cr}function fv(t,n,a,r,u,c){u=cv(u),r.context===null?r.context=u:r.pendingContext=u,r=za(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Ba(t,r,n),a!==null&&($n(a,t,n),Ho(a,t,n))}function hv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function pd(t,n){hv(t,n),(t=t.alternate)&&hv(t,n)}function dv(t){if(t.tag===13||t.tag===31){var n=ys(t,67108864);n!==null&&$n(n,t,67108864),pd(t,67108864)}}function pv(t){if(t.tag===13||t.tag===31){var n=li();n=ct(n);var a=ys(t,n);a!==null&&$n(a,t,n),pd(t,n)}}var Fr=!0;function fE(t,n,a,r){var u=bt.T;bt.T=null;var c=wt.p;try{wt.p=2,md(t,n,a,r)}finally{wt.p=c,bt.T=u}}function hE(t,n,a,r){var u=bt.T;bt.T=null;var c=wt.p;try{wt.p=8,md(t,n,a,r)}finally{wt.p=c,bt.T=u}}function md(t,n,a,r){if(Fr){var u=gd(r);if(u===null)Kh(t,n,r,Ku,a),gv(t,r);else if(pE(u,t,n,a,r))r.stopPropagation();else if(gv(t,r),n&4&&-1<dE.indexOf(t)){for(;u!==null;){var c=Je(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=Bi(c.pendingLanes);if(_!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var z=1<<31-In(_);b.entanglements[1]|=z,_&=~z}Zi(c),(Ne&6)===0&&(Pu=Y()+500,nl(0))}}break;case 31:case 13:b=ys(c,2),b!==null&&$n(b,c,2),Bu(),pd(c,2)}if(c=gd(r),c===null&&Kh(t,n,r,Ku,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else Kh(t,n,r,null,a)}}function gd(t){return t=tf(t),_d(t)}var Ku=null;function _d(t){if(Ku=null,t=Kt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ku=t,null}function mv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ft()){case pt:return 2;case Mt:return 8;case Ht:case Vt:return 32;case ue:return 268435456;default:return 32}default:return 32}}var vd=!1,Ka=null,Qa=null,Ja=null,cl=new Map,fl=new Map,$a=[],dE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gv(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":fl.delete(n.pointerId)}}function hl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Je(n),n!==null&&dv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function pE(t,n,a,r,u){switch(n){case"focusin":return Ka=hl(Ka,t,n,a,r,u),!0;case"dragenter":return Qa=hl(Qa,t,n,a,r,u),!0;case"mouseover":return Ja=hl(Ja,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return cl.set(c,hl(cl.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,fl.set(c,hl(fl.get(c)||null,t,n,a,r,u)),!0}return!1}function _v(t){var n=Kt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){pv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){pv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=gd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);$c=r,a.target.dispatchEvent(r),$c=null}else return n=Je(a),n!==null&&dv(n),t.blockedOn=a,!1;n.shift()}return!0}function vv(t,n,a){Qu(t)&&a.delete(n)}function mE(){vd=!1,Ka!==null&&Qu(Ka)&&(Ka=null),Qa!==null&&Qu(Qa)&&(Qa=null),Ja!==null&&Qu(Ja)&&(Ja=null),cl.forEach(vv),fl.forEach(vv)}function Ju(t,n){t.blockedOn===n&&(t.blockedOn=null,vd||(vd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,mE)))}var $u=null;function yv(t){$u!==t&&($u=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$u===t&&($u=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(_d(r||a)===null)continue;break}var c=Je(a);c!==null&&(t.splice(n,3),n-=3,$f(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Hr(t){function n(z){return Ju(z,t)}Ka!==null&&Ju(Ka,t),Qa!==null&&Ju(Qa,t),Ja!==null&&Ju(Ja,t),cl.forEach(n),fl.forEach(n);for(var a=0;a<$a.length;a++){var r=$a[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)_v(a),a.blockedOn===null&&$a.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],_=u[Pt]||null;if(typeof c=="function")_||yv(a);else if(_){var b=null;if(c&&c.hasAttribute("formAction")){if(u=c,_=c[Pt]||null)b=_.formAction;else if(_d(u)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),yv(a)}}}function Sv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function yd(t){this._internalRoot=t}tc.prototype.render=yd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();fv(a,r,t,n,null,null)},tc.prototype.unmount=yd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;fv(t.current,2,null,t,null,null),Bu(),n[te]=null}};function tc(t){this._internalRoot=t}tc.prototype.unstable_scheduleHydration=function(t){if(t){var n=$();t={blockedOn:null,target:t,priority:n};for(var a=0;a<$a.length&&n!==0&&n<$a[a].priority;a++);$a.splice(a,0,t),a===0&&_v(t)}};var xv=e.version;if(xv!=="19.3.1")throw Error(s(527,xv,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var gE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{be=ec.inject(gE),je=ec}catch{}}return pl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=c_,c=f_,_=h_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=uv(t,1,!1,null,null,a,r,null,u,c,_,Sv),t[te]=n.current,Zh(t),new yd(n)},pl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=c_,_=f_,b=h_,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=uv(t,1,!0,n,a??null,r,u,z,c,_,b,Sv),n.context=cv(null),a=n.current,r=li(),r=ct(r),u=za(r),u.callback=null,Ba(a,u,r),a=r,n.current.lanes=a,gs(n,a),Zi(n),t[te]=n.current,Zh(t),new tc(n)},pl.version="19.3.1",pl}var Uv;function AE(){if(Uv)return Md.exports;Uv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Md.exports=bE(),Md.exports}var RE=AE();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kp="174",oo={ROTATE:0,DOLLY:1,PAN:2},no={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},CE=0,Nv=1,wE=2,Jy=1,DE=2,Ma=3,fs=0,ei=1,Oi=2,us=0,lo=1,Lv=2,Ov=3,Pv=4,UE=5,Ys=100,NE=101,LE=102,OE=103,PE=104,IE=200,zE=201,BE=202,FE=203,ap=204,sp=205,HE=206,GE=207,VE=208,XE=209,kE=210,YE=211,qE=212,WE=213,jE=214,rp=0,op=1,lp=2,ho=3,up=4,cp=5,fp=6,hp=7,$y=0,ZE=1,KE=2,cs=0,QE=1,JE=2,$E=3,tS=4,tT=5,eT=6,nT=7,eS=300,po=301,mo=302,dp=303,pp=304,Xc=306,mp=1e3,Ws=1001,gp=1002,zi=1003,iT=1004,nc=1005,Qi=1006,Ad=1007,js=1008,Aa=1009,nS=1010,iS=1011,El=1012,Qp=1013,Ks=1014,Ea=1015,Cl=1016,Jp=1017,$p=1018,go=1020,aS=35902,sS=1021,rS=1022,Ii=1023,oS=1024,lS=1025,uo=1026,_o=1027,uS=1028,tm=1029,cS=1030,em=1031,nm=1033,wc=33776,Dc=33777,Uc=33778,Nc=33779,_p=35840,vp=35841,yp=35842,Sp=35843,xp=36196,Mp=37492,Ep=37496,Tp=37808,bp=37809,Ap=37810,Rp=37811,Cp=37812,wp=37813,Dp=37814,Up=37815,Np=37816,Lp=37817,Op=37818,Pp=37819,Ip=37820,zp=37821,Lc=36492,Bp=36494,Fp=36495,fS=36283,Hp=36284,Gp=36285,Vp=36286,aT=3200,sT=3201,hS=0,rT=1,ls="",hi="srgb",vo="srgb-linear",Pc="linear",He="srgb",Gr=7680,Iv=519,oT=512,lT=513,uT=514,dS=515,cT=516,fT=517,hT=518,dT=519,zv=35044,Bv="300 es",Ta=2e3,Ic=2001;class $s{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fv=1234567;const xl=Math.PI/180,Tl=180/Math.PI;function So(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function _e(o,e,i){return Math.max(e,Math.min(i,o))}function im(o,e){return(o%e+e)%e}function pT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function mT(o,e,i){return o!==e?(i-o)/(e-o):0}function Ml(o,e,i){return(1-i)*o+i*e}function gT(o,e,i,s){return Ml(o,e,1-Math.exp(-i*s))}function _T(o,e=1){return e-Math.abs(im(o,e*2)-e)}function vT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function yT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function ST(o,e){return o+Math.floor(Math.random()*(e-o+1))}function xT(o,e){return o+Math.random()*(e-o)}function MT(o){return o*(.5-Math.random())}function ET(o){o!==void 0&&(Fv=o);let e=Fv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function TT(o){return o*xl}function bT(o){return o*Tl}function AT(o){return(o&o-1)===0&&o!==0}function RT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function CT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function wT(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),g=f((e+s)/2),v=h((e+s)/2),m=f((e-s)/2),S=h((e-s)/2),M=f((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*S,d*g);break;case"YZY":o.set(p*S,d*v,p*m,d*g);break;case"ZXZ":o.set(p*m,p*S,d*v,d*g);break;case"XZX":o.set(d*v,p*E,p*M,d*g);break;case"YXY":o.set(p*M,d*v,p*E,d*g);break;case"ZYZ":o.set(p*E,p*M,d*v,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function eo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const zc={DEG2RAD:xl,RAD2DEG:Tl,generateUUID:So,clamp:_e,euclideanModulo:im,mapLinear:pT,inverseLerp:mT,lerp:Ml,damp:gT,pingpong:_T,smoothstep:vT,smootherstep:yT,randInt:ST,randFloat:xT,randFloatSpread:MT,seededRandom:ET,degToRad:TT,radToDeg:bT,isPowerOfTwo:AT,ceilPowerOfTwo:RT,floorPowerOfTwo:CT,setQuaternionFromProperEuler:wT,normalize:Yn,denormalize:eo};class le{constructor(e=0,i=0){le.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,s,l,f,h,d,p,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g)}set(e,i,s,l,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],g=s[1],v=s[4],m=s[7],S=s[2],M=s[5],E=s[8],A=l[0],x=l[3],y=l[6],L=l[1],O=l[4],w=l[7],V=l[2],N=l[5],P=l[8];return f[0]=h*A+d*L+p*V,f[3]=h*x+d*O+p*N,f[6]=h*y+d*w+p*P,f[1]=g*A+v*L+m*V,f[4]=g*x+v*O+m*N,f[7]=g*y+v*w+m*P,f[2]=S*A+M*L+E*V,f[5]=S*x+M*O+E*N,f[8]=S*y+M*w+E*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-s*f*v+s*d*p+l*f*g-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=v*h-d*g,S=d*p-v*f,M=g*f-h*p,E=i*m+s*S+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=m*A,e[1]=(l*g-v*s)*A,e[2]=(d*s-l*h)*A,e[3]=S*A,e[4]=(v*i-l*p)*A,e[5]=(l*f-d*i)*A,e[6]=M*A,e[7]=(s*p-g*i)*A,e[8]=(h*i-s*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(s*p,s*g,-s*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Rd.makeScale(e,i)),this}rotate(e){return this.premultiply(Rd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Rd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rd=new de;function pS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function DT(){const o=Bc("canvas");return o.style.display="block",o}const Hv={};function Xs(o){o in Hv||(Hv[o]=!0,console.warn(o))}function UT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function NT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function LT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Gv=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function OT(){const o={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(l.r=ba(l.r),l.g=ba(l.g),l.b=ba(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=co(l.r),l.g=co(l.g),l.b=co(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ls?Pc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[vo]:{primaries:e,whitePoint:s,transfer:Pc,toXYZ:Gv,fromXYZ:Vv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:s,transfer:He,toXYZ:Gv,fromXYZ:Vv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),o}const Ue=OT();function ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Vr;class PT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=Bc("canvas")),Vr.width=e.width,Vr.height=e.height;const s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=ba(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ba(i[s]/255)*255):i[s]=ba(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let IT=0;class am{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:IT++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Cd(l[h].image)):f.push(Cd(l[h]))}else f=Cd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Cd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?PT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zT=0;class Wn extends $s{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Ws,l=Ws,f=Qi,h=js,d=Ii,p=Aa,g=Wn.DEFAULT_ANISOTROPY,v=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=So(),this.name="",this.source=new am(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mp:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case gp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mp:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case gp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=eS;Wn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,s=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,g=p[0],v=p[4],m=p[8],S=p[1],M=p[5],E=p[9],A=p[2],x=p[6],y=p[10];if(Math.abs(v-S)<.01&&Math.abs(m-A)<.01&&Math.abs(E-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+A)<.1&&Math.abs(E+x)<.1&&Math.abs(g+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(g+1)/2,w=(M+1)/2,V=(y+1)/2,N=(v+S)/4,P=(m+A)/4,B=(E+x)/4;return O>w&&O>V?O<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(O),l=N/s,f=P/s):w>V?w<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(w),s=N/l,f=B/l):V<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(V),s=P/f,l=B/f),this.set(s,l,f,i),this}let L=Math.sqrt((x-E)*(x-E)+(m-A)*(m-A)+(S-v)*(S-v));return Math.abs(L)<.001&&(L=1),this.x=(x-E)/L,this.y=(m-A)/L,this.z=(S-v)/L,this.w=Math.acos((g+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this.w=_e(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this.w=_e(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class BT extends $s{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new am(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends BT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class mS extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class FT extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],g=s[l+1],v=s[l+2],m=s[l+3];const S=f[h+0],M=f[h+1],E=f[h+2],A=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=E,e[i+3]=A;return}if(m!==A||p!==S||g!==M||v!==E){let x=1-d;const y=p*S+g*M+v*E+m*A,L=y>=0?1:-1,O=1-y*y;if(O>Number.EPSILON){const V=Math.sqrt(O),N=Math.atan2(V,y*L);x=Math.sin(x*N)/V,d=Math.sin(d*N)/V}const w=d*L;if(p=p*x+S*w,g=g*x+M*w,v=v*x+E*w,m=m*x+A*w,x===1-d){const V=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=V,g*=V,v*=V,m*=V}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],g=s[l+2],v=s[l+3],m=f[h],S=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+v*m+p*M-g*S,e[i+1]=p*E+v*S+g*m-d*M,e[i+2]=g*E+v*M+d*S-p*m,e[i+3]=v*E-d*m-p*S-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(s/2),v=d(l/2),m=d(f/2),S=p(s/2),M=p(l/2),E=p(f/2);switch(h){case"XYZ":this._x=S*v*m+g*M*E,this._y=g*M*m-S*v*E,this._z=g*v*E+S*M*m,this._w=g*v*m-S*M*E;break;case"YXZ":this._x=S*v*m+g*M*E,this._y=g*M*m-S*v*E,this._z=g*v*E-S*M*m,this._w=g*v*m+S*M*E;break;case"ZXY":this._x=S*v*m-g*M*E,this._y=g*M*m+S*v*E,this._z=g*v*E+S*M*m,this._w=g*v*m-S*M*E;break;case"ZYX":this._x=S*v*m-g*M*E,this._y=g*M*m+S*v*E,this._z=g*v*E-S*M*m,this._w=g*v*m+S*M*E;break;case"YZX":this._x=S*v*m+g*M*E,this._y=g*M*m+S*v*E,this._z=g*v*E-S*M*m,this._w=g*v*m-S*M*E;break;case"XZY":this._x=S*v*m-g*M*E,this._y=g*M*m-S*v*E,this._z=g*v*E+S*M*m,this._w=g*v*m+S*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],m=i[10],S=s+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_e(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+h*d+l*g-f*p,this._y=l*v+h*p+f*d-s*g,this._z=f*v+h*g+s*p-l*d,this._w=h*v-s*d-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),m=Math.sin((1-i)*v)/g,S=Math.sin(i*v)/g;return this._w=h*m+this._w*S,this._x=s*m+this._x*S,this._y=l*m+this._y*S,this._z=f*m+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class et{constructor(e=0,i=0,s=0){et.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Xv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Xv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*s),v=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*g+h*m-d*v,this.y=s+p*v+d*g-f*m,this.z=l+p*m+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wd=new et,Xv=new Js;class wl{constructor(e=new et(1/0,1/0,1/0),i=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ui.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ui.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ui.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ui):Ui.fromBufferAttribute(f,h),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ic.copy(s.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),ac.subVectors(this.max,ml),Xr.subVectors(e.a,ml),kr.subVectors(e.b,ml),Yr.subVectors(e.c,ml),es.subVectors(kr,Xr),ns.subVectors(Yr,kr),zs.subVectors(Xr,Yr);let i=[0,-es.z,es.y,0,-ns.z,ns.y,0,-zs.z,zs.y,es.z,0,-es.x,ns.z,0,-ns.x,zs.z,0,-zs.x,-es.y,es.x,0,-ns.y,ns.x,0,-zs.y,zs.x,0];return!Dd(i,Xr,kr,Yr,ac)||(i=[1,0,0,0,1,0,0,0,1],!Dd(i,Xr,kr,Yr,ac))?!1:(sc.crossVectors(es,ns),i=[sc.x,sc.y,sc.z],Dd(i,Xr,kr,Yr,ac))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _a=[new et,new et,new et,new et,new et,new et,new et,new et],Ui=new et,ic=new wl,Xr=new et,kr=new et,Yr=new et,es=new et,ns=new et,zs=new et,ml=new et,ac=new et,sc=new et,Bs=new et;function Dd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Bs.fromArray(o,f);const d=l.x*Math.abs(Bs.x)+l.y*Math.abs(Bs.y)+l.z*Math.abs(Bs.z),p=e.dot(Bs),g=i.dot(Bs),v=s.dot(Bs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const HT=new wl,gl=new et,Ud=new et;class Dl{constructor(e=new et,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):HT.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);const i=gl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(gl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Ud)),this.expandByPoint(gl.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new et,Nd=new et,rc=new et,is=new et,Ld=new et,oc=new et,Od=new et;class Ul{constructor(e=new et,i=new et(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Nd.copy(e).add(i).multiplyScalar(.5),rc.copy(i).sub(e).normalize(),is.copy(this.origin).sub(Nd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(rc),d=is.dot(this.direction),p=-is.dot(rc),g=is.lengthSq(),v=Math.abs(1-h*h);let m,S,M,E;if(v>0)if(m=h*p-d,S=h*d-p,E=f*v,m>=0)if(S>=-E)if(S<=E){const A=1/v;m*=A,S*=A,M=m*(m+h*S+2*d)+S*(h*m+S+2*p)+g}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S<=-E?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+g):S<=E?(m=0,S=Math.min(Math.max(-f,-p),f),M=S*(S+2*p)+g):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+g);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Nd).addScaledVector(rc,S),M}intersectSphere(e,i){va.subVectors(e.center,this.origin);const s=va.dot(this.direction),l=va.dot(va)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return g>=0?(s=(e.min.x-S.x)*g,l=(e.max.x-S.x)*g):(s=(e.max.x-S.x)*g,l=(e.min.x-S.x)*g),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,p=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,p=(e.min.z-S.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,s,l,f){Ld.subVectors(i,e),oc.subVectors(s,e),Od.crossVectors(Ld,oc);let h=this.direction.dot(Od),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;is.subVectors(this.origin,e);const p=d*this.direction.dot(oc.crossVectors(is,oc));if(p<0)return null;const g=d*this.direction.dot(Ld.cross(is));if(g<0||p+g>h)return null;const v=-d*is.dot(Od);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,i,s,l,f,h,d,p,g,v,m,S,M,E,A,x){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g,v,m,S,M,E,A,x)}set(e,i,s,l,f,h,d,p,g,v,m,S,M,E,A,x){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=v,y[10]=m,y[14]=S,y[3]=M,y[7]=E,y[11]=A,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/qr.setFromMatrixColumn(e,0).length(),f=1/qr.setFromMatrixColumn(e,1).length(),h=1/qr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=M+E*g,i[5]=S-A*g,i[9]=-d*p,i[2]=A-S*g,i[6]=E+M*g,i[10]=h*p}else if(e.order==="YXZ"){const S=p*v,M=p*m,E=g*v,A=g*m;i[0]=S+A*d,i[4]=E*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=A+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*v,M=p*m,E=g*v,A=g*m;i[0]=S-A*d,i[4]=-h*m,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=A-S*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*v,M=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=E*g-M,i[8]=S*g+A,i[1]=p*m,i[5]=A*g+S,i[9]=M*g-E,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*g,E=d*p,A=d*g;i[0]=p*v,i[4]=A-S*m,i[8]=E*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*m+E,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*p,M=h*g,E=d*p,A=d*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=S*m+A,i[5]=h*v,i[9]=M*m-E,i[2]=E*m-M,i[6]=d*v,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(GT,e,VT)}lookAt(e,i,s){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),as.crossVectors(s,ci),as.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),as.crossVectors(s,ci)),as.normalize(),lc.crossVectors(ci,as),l[0]=as.x,l[4]=lc.x,l[8]=ci.x,l[1]=as.y,l[5]=lc.y,l[9]=ci.y,l[2]=as.z,l[6]=lc.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],g=s[12],v=s[1],m=s[5],S=s[9],M=s[13],E=s[2],A=s[6],x=s[10],y=s[14],L=s[3],O=s[7],w=s[11],V=s[15],N=l[0],P=l[4],B=l[8],U=l[12],C=l[1],G=l[5],J=l[9],at=l[13],gt=l[2],dt=l[6],k=l[10],it=l[14],Z=l[3],tt=l[7],Q=l[11],ut=l[15];return f[0]=h*N+d*C+p*gt+g*Z,f[4]=h*P+d*G+p*dt+g*tt,f[8]=h*B+d*J+p*k+g*Q,f[12]=h*U+d*at+p*it+g*ut,f[1]=v*N+m*C+S*gt+M*Z,f[5]=v*P+m*G+S*dt+M*tt,f[9]=v*B+m*J+S*k+M*Q,f[13]=v*U+m*at+S*it+M*ut,f[2]=E*N+A*C+x*gt+y*Z,f[6]=E*P+A*G+x*dt+y*tt,f[10]=E*B+A*J+x*k+y*Q,f[14]=E*U+A*at+x*it+y*ut,f[3]=L*N+O*C+w*gt+V*Z,f[7]=L*P+O*G+w*dt+V*tt,f[11]=L*B+O*J+w*k+V*Q,f[15]=L*U+O*at+w*it+V*ut,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],m=e[6],S=e[10],M=e[14],E=e[3],A=e[7],x=e[11],y=e[15];return E*(+f*p*m-l*g*m-f*d*S+s*g*S+l*d*M-s*p*M)+A*(+i*p*M-i*g*S+f*h*S-l*h*M+l*g*v-f*p*v)+x*(+i*g*m-i*d*M-f*h*m+s*h*M+f*d*v-s*g*v)+y*(-l*d*v-i*p*m+i*d*S+l*h*m-s*h*S+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=e[9],S=e[10],M=e[11],E=e[12],A=e[13],x=e[14],y=e[15],L=m*x*g-A*S*g+A*p*M-d*x*M-m*p*y+d*S*y,O=E*S*g-v*x*g-E*p*M+h*x*M+v*p*y-h*S*y,w=v*A*g-E*m*g+E*d*M-h*A*M-v*d*y+h*m*y,V=E*m*p-v*A*p-E*d*S+h*A*S+v*d*x-h*m*x,N=i*L+s*O+l*w+f*V;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/N;return e[0]=L*P,e[1]=(A*S*f-m*x*f-A*l*M+s*x*M+m*l*y-s*S*y)*P,e[2]=(d*x*f-A*p*f+A*l*g-s*x*g-d*l*y+s*p*y)*P,e[3]=(m*p*f-d*S*f-m*l*g+s*S*g+d*l*M-s*p*M)*P,e[4]=O*P,e[5]=(v*x*f-E*S*f+E*l*M-i*x*M-v*l*y+i*S*y)*P,e[6]=(E*p*f-h*x*f-E*l*g+i*x*g+h*l*y-i*p*y)*P,e[7]=(h*S*f-v*p*f+v*l*g-i*S*g-h*l*M+i*p*M)*P,e[8]=w*P,e[9]=(E*m*f-v*A*f-E*s*M+i*A*M+v*s*y-i*m*y)*P,e[10]=(h*A*f-E*d*f+E*s*g-i*A*g-h*s*y+i*d*y)*P,e[11]=(v*d*f-h*m*f-v*s*g+i*m*g+h*s*M-i*d*M)*P,e[12]=V*P,e[13]=(v*A*l-E*m*l+E*s*S-i*A*S-v*s*x+i*m*x)*P,e[14]=(E*d*l-h*A*l-E*s*p+i*A*p+h*s*x-i*d*x)*P,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*S+i*d*S)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+s,g*d-l*p,g*p+l*d,0,g*d+l*p,v*d+s,v*p-l*h,0,g*p-l*d,v*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,m=d+d,S=f*g,M=f*v,E=f*m,A=h*v,x=h*m,y=d*m,L=p*g,O=p*v,w=p*m,V=s.x,N=s.y,P=s.z;return l[0]=(1-(A+y))*V,l[1]=(M+w)*V,l[2]=(E-O)*V,l[3]=0,l[4]=(M-w)*N,l[5]=(1-(S+y))*N,l[6]=(x+L)*N,l[7]=0,l[8]=(E+O)*P,l[9]=(x-L)*P,l[10]=(1-(S+A))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=qr.set(l[0],l[1],l[2]).length();const h=qr.set(l[4],l[5],l[6]).length(),d=qr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ni.copy(this);const g=1/f,v=1/h,m=1/d;return Ni.elements[0]*=g,Ni.elements[1]*=g,Ni.elements[2]*=g,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=m,Ni.elements[9]*=m,Ni.elements[10]*=m,i.setFromRotationMatrix(Ni),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Ta){const p=this.elements,g=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),S=(s+l)/(s-l);let M,E;if(d===Ta)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Ic)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Ta){const p=this.elements,g=1/(i-e),v=1/(s-l),m=1/(h-f),S=(i+e)*g,M=(s+l)*v;let E,A;if(d===Ta)E=(h+f)*m,A=-2*m;else if(d===Ic)E=f*m,A=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const qr=new et,Ni=new Ke,GT=new et(0,0,0),VT=new et(1,1,1),as=new et,lc=new et,ci=new et,kv=new Ke,Yv=new Js;class Ji{constructor(e=0,i=0,s=0,l=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],g=l[5],v=l[9],m=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(_e(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return kv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Yv.setFromEuler(this),this.setFromQuaternion(Yv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class sm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let XT=0;const qv=new et,Wr=new Js,ya=new Ke,uc=new et,_l=new et,kT=new et,YT=new Js,Wv=new et(1,0,0),jv=new et(0,1,0),Zv=new et(0,0,1),Kv={type:"added"},qT={type:"removed"},jr={type:"childadded",child:null},Pd={type:"childremoved",child:null};class bn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:XT++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new et,i=new Ji,s=new Js,l=new et(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ke},normalMatrix:{value:new de}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Wv,e)}rotateY(e){return this.rotateOnAxis(jv,e)}rotateZ(e){return this.rotateOnAxis(Zv,e)}translateOnAxis(e,i){return qv.copy(e).applyQuaternion(this.quaternion),this.position.add(qv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Wv,e)}translateY(e){return this.translateOnAxis(jv,e)}translateZ(e){return this.translateOnAxis(Zv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?uc.copy(e):uc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(_l,uc,this.up):ya.lookAt(uc,_l,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),Wr.setFromRotationMatrix(ya),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kv),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(qT),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kv),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,kT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,YT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}bn.DEFAULT_UP=new et(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new et,Sa=new et,Id=new et,xa=new et,Zr=new et,Kr=new et,Qv=new et,zd=new et,Bd=new et,Fd=new et,Hd=new sn,Gd=new sn,Vd=new sn;class Pi{constructor(e=new et,i=new et,s=new et){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Li.subVectors(e,i),l.cross(Li);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Li.subVectors(l,i),Sa.subVectors(s,i),Id.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(Sa),p=Li.dot(Id),g=Sa.dot(Sa),v=Sa.dot(Id),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(g*p-d*v)*S,E=(h*v-d*p)*S;return f.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,xa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,xa.x),p.addScaledVector(h,xa.y),p.addScaledVector(d,xa.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return Hd.setScalar(0),Gd.setScalar(0),Vd.setScalar(0),Hd.fromBufferAttribute(e,i),Gd.fromBufferAttribute(e,s),Vd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Hd,f.x),h.addScaledVector(Gd,f.y),h.addScaledVector(Vd,f.z),h}static isFrontFacing(e,i,s,l){return Li.subVectors(s,i),Sa.subVectors(e,i),Li.cross(Sa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Pi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;Zr.subVectors(l,s),Kr.subVectors(f,s),zd.subVectors(e,s);const p=Zr.dot(zd),g=Kr.dot(zd);if(p<=0&&g<=0)return i.copy(s);Bd.subVectors(e,l);const v=Zr.dot(Bd),m=Kr.dot(Bd);if(v>=0&&m<=v)return i.copy(l);const S=p*m-v*g;if(S<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Zr,h);Fd.subVectors(e,f);const M=Zr.dot(Fd),E=Kr.dot(Fd);if(E>=0&&M<=E)return i.copy(f);const A=M*g-p*E;if(A<=0&&g>=0&&E<=0)return d=g/(g-E),i.copy(s).addScaledVector(Kr,d);const x=v*E-M*m;if(x<=0&&m-v>=0&&M-E>=0)return Qv.subVectors(f,l),d=(m-v)/(m-v+(M-E)),i.copy(l).addScaledVector(Qv,d);const y=1/(x+A+S);return h=A*y,d=S*y,i.copy(s).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Xd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=im(e,1),i=_e(i,0,1),s=_e(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Xd(h,f,e+1/3),this.g=Xd(h,f,e),this.b=Xd(h,f,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=hi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=hi){const s=gS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Ue.fromWorkingColorSpace(Hn.copy(this),e),Math.round(_e(Hn.r*255,0,255))*65536+Math.round(_e(Hn.g*255,0,255))*256+Math.round(_e(Hn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=hi){Ue.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,s=Hn.g,l=Hn.b;return e!==hi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+i,ss.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ss),e.getHSL(cc);const s=Ml(ss.h,cc.h,i),l=Ml(ss.s,cc.s,i),f=Ml(ss.l,cc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Re;Re.NAMES=gS;let WT=0;class tr extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=So(),this.name="",this.type="Material",this.blending=lo,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ap,this.blendDst=sp,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(s.blending=this.blending),this.side!==fs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ap&&(s.blendSrc=this.blendSrc),this.blendDst!==sp&&(s.blendDst=this.blendDst),this.blendEquation!==Ys&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fo extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=$y,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new et,fc=new le;let jT=0;class di{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=zv,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fc.fromBufferAttribute(this,i),fc.applyMatrix3(e),this.setXY(i,fc.x,fc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=eo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=eo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=eo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=eo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=eo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zv&&(e.usage=this.usage),e}}class _S extends di{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class vS extends di{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class An extends di{constructor(e,i,s){super(new Float32Array(e),i,s)}}let ZT=0;const Ei=new Ke,kd=new bn,Qr=new et,fi=new wl,vl=new wl,Tn=new et;class jn extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pS(e)?vS:_S)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,s){return Ei.makeTranslation(e,i,s),this.applyMatrix4(Ei),this}scale(e,i,s){return Ei.makeScale(e,i,s),this.applyMatrix4(Ei),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new An(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];vl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(fi.min,vl.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,vl.max),fi.expandByPoint(Tn)):(fi.expandByPoint(vl.min),fi.expandByPoint(vl.max))}fi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)Tn.fromBufferAttribute(d,g),p&&(Qr.fromBufferAttribute(e,g),Tn.add(Qr)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let B=0;B<s.count;B++)d[B]=new et,p[B]=new et;const g=new et,v=new et,m=new et,S=new le,M=new le,E=new le,A=new et,x=new et;function y(B,U,C){g.fromBufferAttribute(s,B),v.fromBufferAttribute(s,U),m.fromBufferAttribute(s,C),S.fromBufferAttribute(f,B),M.fromBufferAttribute(f,U),E.fromBufferAttribute(f,C),v.sub(g),m.sub(g),M.sub(S),E.sub(S);const G=1/(M.x*E.y-E.x*M.y);isFinite(G)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(m,-M.y).multiplyScalar(G),x.copy(m).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(G),d[B].add(A),d[U].add(A),d[C].add(A),p[B].add(x),p[U].add(x),p[C].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,U=L.length;B<U;++B){const C=L[B],G=C.start,J=C.count;for(let at=G,gt=G+J;at<gt;at+=3)y(e.getX(at+0),e.getX(at+1),e.getX(at+2))}const O=new et,w=new et,V=new et,N=new et;function P(B){V.fromBufferAttribute(l,B),N.copy(V);const U=d[B];O.copy(U),O.sub(V.multiplyScalar(V.dot(U))).normalize(),w.crossVectors(N,U);const G=w.dot(p[B])<0?-1:1;h.setXYZW(B,O.x,O.y,O.z,G)}for(let B=0,U=L.length;B<U;++B){const C=L[B],G=C.start,J=C.count;for(let at=G,gt=G+J;at<gt;at+=3)P(e.getX(at+0)),P(e.getX(at+1)),P(e.getX(at+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new di(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const l=new et,f=new et,h=new et,d=new et,p=new et,g=new et,v=new et,m=new et;if(e)for(let S=0,M=e.count;S<M;S+=3){const E=e.getX(S+0),A=e.getX(S+1),x=e.getX(S+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,x),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,x),d.add(v),p.add(v),g.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(x,g.x,g.y,g.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,m=d.normalized,S=new g.constructor(p.length*v);let M=0,E=0;for(let A=0,x=p.length;A<x;A++){d.isInterleavedBufferAttribute?M=p[A]*d.data.stride+d.offset:M=p[A]*v;for(let y=0;y<v;y++)S[E++]=g[M++]}return new di(S,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new jn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,s);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,m=g.length;v<m;v++){const S=g[v],M=e(S,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,S=g.length;m<S;m++){const M=g[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],m=f[g];for(let S=0,M=m.length;S<M;S++)v.push(m[S].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jv=new Ke,Fs=new Ul,hc=new Dl,$v=new et,dc=new et,pc=new et,mc=new et,Yd=new et,gc=new et,ty=new et,_c=new et;class Pn extends bn{constructor(e=new jn,i=new fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){gc.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],m=f[p];v!==0&&(Yd.fromBufferAttribute(m,e),h?gc.addScaledVector(Yd,v):gc.addScaledVector(Yd.sub(i),v))}i.add(gc)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hc.copy(s.boundingSphere),hc.applyMatrix4(f),Fs.copy(e.ray).recast(e.near),!(hc.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(hc,$v)===null||Fs.origin.distanceToSquared($v)>(e.far-e.near)**2))&&(Jv.copy(f).invert(),Fs.copy(e.ray).applyMatrix4(Jv),!(s.boundingBox!==null&&Fs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Fs)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=S.length;E<A;E++){const x=S[E],y=h[x.materialIndex],L=Math.max(x.start,M.start),O=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let w=L,V=O;w<V;w+=3){const N=d.getX(w),P=d.getX(w+1),B=d.getX(w+2);l=vc(this,y,e,s,g,v,m,N,P,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let x=E,y=A;x<y;x+=3){const L=d.getX(x),O=d.getX(x+1),w=d.getX(x+2);l=vc(this,h,e,s,g,v,m,L,O,w),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,A=S.length;E<A;E++){const x=S[E],y=h[x.materialIndex],L=Math.max(x.start,M.start),O=Math.min(p.count,Math.min(x.start+x.count,M.start+M.count));for(let w=L,V=O;w<V;w+=3){const N=w,P=w+1,B=w+2;l=vc(this,y,e,s,g,v,m,N,P,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let x=E,y=A;x<y;x+=3){const L=x,O=x+1,w=x+2;l=vc(this,h,e,s,g,v,m,L,O,w),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function KT(o,e,i,s,l,f,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===fs,d),p===null)return null;_c.copy(d),_c.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(_c);return g<i.near||g>i.far?null:{distance:g,point:_c.clone(),object:o}}function vc(o,e,i,s,l,f,h,d,p,g){o.getVertexPosition(d,dc),o.getVertexPosition(p,pc),o.getVertexPosition(g,mc);const v=KT(o,e,i,s,dc,pc,mc,ty);if(v){const m=new et;Pi.getBarycoord(ty,dc,pc,mc,m),l&&(v.uv=Pi.getInterpolatedAttribute(l,d,p,g,m,new le)),f&&(v.uv1=Pi.getInterpolatedAttribute(f,d,p,g,m,new le)),h&&(v.normal=Pi.getInterpolatedAttribute(h,d,p,g,m,new et),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:p,c:g,normal:new et,materialIndex:0};Pi.getNormal(dc,pc,mc,S.normal),v.face=S,v.barycoord=m}return v}class Nl extends jn{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],m=[];let S=0,M=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new An(g,3)),this.setAttribute("normal",new An(v,3)),this.setAttribute("uv",new An(m,2));function E(A,x,y,L,O,w,V,N,P,B,U){const C=w/P,G=V/B,J=w/2,at=V/2,gt=N/2,dt=P+1,k=B+1;let it=0,Z=0;const tt=new et;for(let Q=0;Q<k;Q++){const ut=Q*G-at;for(let vt=0;vt<dt;vt++){const At=vt*C-J;tt[A]=At*L,tt[x]=ut*O,tt[y]=gt,g.push(tt.x,tt.y,tt.z),tt[A]=0,tt[x]=0,tt[y]=N>0?1:-1,v.push(tt.x,tt.y,tt.z),m.push(vt/P),m.push(1-Q/B),it+=1}}for(let Q=0;Q<B;Q++)for(let ut=0;ut<P;ut++){const vt=S+ut+dt*Q,At=S+ut+dt*(Q+1),T=S+(ut+1)+dt*(Q+1),F=S+(ut+1)+dt*Q;p.push(vt,At,F),p.push(At,T,F),Z+=6}d.addGroup(M,Z,U),M+=Z,S+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const s=yo(o[i]);for(const l in s)e[l]=s[l]}return e}function QT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function yS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const JT={clone:yo,merge:qn};var $T=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$T,this.fragmentShader=tb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=QT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class SS extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ta}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new et,ey=new le,ny=new le;class Ti extends SS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,i){return this.getViewBounds(e,ey,ny),i.subVectors(ny,ey)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(xl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/g,l*=h.width/p,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Jr=-90,$r=1;class eb extends bn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ti(Jr,$r,e,i);l.layers=this.layers,this.add(l);const f=new Ti(Jr,$r,e,i);f.layers=this.layers,this.add(f);const h=new Ti(Jr,$r,e,i);h.layers=this.layers,this.add(h);const d=new Ti(Jr,$r,e,i);d.layers=this.layers,this.add(d);const p=new Ti(Jr,$r,e,i);p.layers=this.layers,this.add(p);const g=new Ti(Jr,$r,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Ta)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ic)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,S,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class xS extends Wn{constructor(e,i,s,l,f,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:po,super(e,i,s,l,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nb extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new xS(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Qi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Nl(5,5,5),f=new hs({name:"CubemapFromEquirect",uniforms:yo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:us});f.uniforms.tEquirect.value=i;const h=new Pn(l,f),d=i.minFilter;return i.minFilter===js&&(i.minFilter=Qi),new eb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}class io extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ib={type:"move"};class qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const A of e.hand.values()){const x=i.getJointPose(A,s),y=this._getHandJoint(g,A);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],S=v.position.distanceTo(m.position),M=.02,E=.005;g.inputState.pinching&&S>M+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=M-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ib)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new io;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class ab extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Wd=new et,sb=new et,rb=new de;class os{constructor(e=new et(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Wd.subVectors(s,i).cross(sb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Wd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||rb.getNormalMatrix(e),l=this.coplanarPoint(Wd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hs=new Dl,yc=new et;class rm{constructor(e=new os,i=new os,s=new os,l=new os,f=new os,h=new os){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ta){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],g=l[4],v=l[5],m=l[6],S=l[7],M=l[8],E=l[9],A=l[10],x=l[11],y=l[12],L=l[13],O=l[14],w=l[15];if(s[0].setComponents(p-f,S-g,x-M,w-y).normalize(),s[1].setComponents(p+f,S+g,x+M,w+y).normalize(),s[2].setComponents(p+h,S+v,x+E,w+L).normalize(),s[3].setComponents(p-h,S-v,x-E,w-L).normalize(),s[4].setComponents(p-d,S-m,x-A,w-O).normalize(),i===Ta)s[5].setComponents(p+d,S+m,x+A,w+O).normalize();else if(i===Ic)s[5].setComponents(d,m,A,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(yc.x=l.normal.x>0?e.max.x:e.min.x,yc.y=l.normal.y>0?e.max.y:e.min.y,yc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class om extends tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fc=new et,Hc=new et,iy=new Ke,yl=new Ul,Sc=new Dl,jd=new et,ay=new et;class MS extends bn{constructor(e=new jn,i=new om){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Fc.fromBufferAttribute(i,l-1),Hc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Fc.distanceTo(Hc);e.setAttribute("lineDistance",new An(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Sc.copy(s.boundingSphere),Sc.applyMatrix4(l),Sc.radius+=f,e.ray.intersectsSphere(Sc)===!1)return;iy.copy(l).invert(),yl.copy(e.ray).applyMatrix4(iy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,v=s.index,S=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let A=M,x=E-1;A<x;A+=g){const y=v.getX(A),L=v.getX(A+1),O=xc(this,e,yl,p,y,L,A);O&&i.push(O)}if(this.isLineLoop){const A=v.getX(E-1),x=v.getX(M),y=xc(this,e,yl,p,A,x,E-1);y&&i.push(y)}}else{const M=Math.max(0,h.start),E=Math.min(S.count,h.start+h.count);for(let A=M,x=E-1;A<x;A+=g){const y=xc(this,e,yl,p,A,A+1,A);y&&i.push(y)}if(this.isLineLoop){const A=xc(this,e,yl,p,E-1,M,E-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function xc(o,e,i,s,l,f,h){const d=o.geometry.attributes.position;if(Fc.fromBufferAttribute(d,l),Hc.fromBufferAttribute(d,f),i.distanceSqToSegment(Fc,Hc,jd,ay)>s)return;jd.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(jd);if(!(g<e.near||g>e.far))return{distance:g,point:ay.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const sy=new et,ry=new et;class ob extends MS{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)sy.fromBufferAttribute(i,l),ry.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+sy.distanceTo(ry);e.setAttribute("lineDistance",new An(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lb extends MS{constructor(e,i){super(e,i),this.isLineLoop=!0,this.type="LineLoop"}}class ES extends tr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const oy=new Ke,Xp=new Ul,Mc=new Dl,Ec=new et;class ub extends bn{constructor(e=new jn,i=new ES){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Mc.copy(s.boundingSphere),Mc.applyMatrix4(l),Mc.radius+=f,e.ray.intersectsSphere(Mc)===!1)return;oy.copy(l).invert(),Xp.copy(e.ray).applyMatrix4(oy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=s.index,m=s.attributes.position;if(g!==null){const S=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let E=S,A=M;E<A;E++){const x=g.getX(E);Ec.fromBufferAttribute(m,x),ly(Ec,x,p,l,e,i,this)}}else{const S=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let E=S,A=M;E<A;E++)Ec.fromBufferAttribute(m,E),ly(Ec,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function ly(o,e,i,s,l,f,h){const d=Xp.distanceSqToPoint(o);if(d<i){const p=new et;Xp.closestPointToPoint(o,p),p.applyMatrix4(s);const g=l.ray.origin.distanceTo(p);if(g<l.near||g>l.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class cb extends Wn{constructor(e,i,s,l,f,h,d,p,g){super(e,i,s,l,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class TS extends Wn{constructor(e,i,s,l,f,h,d,p,g,v=uo){if(v!==uo&&v!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===uo&&(s=Ks),s===void 0&&v===_o&&(s=go),super(null,l,f,h,d,p,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:zi,this.minFilter=p!==void 0?p:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class kc extends jn{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const f=[],h=[];d(l),g(s),v(),this.setAttribute("position",new An(f,3)),this.setAttribute("normal",new An(f.slice(),3)),this.setAttribute("uv",new An(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const O=new et,w=new et,V=new et;for(let N=0;N<i.length;N+=3)M(i[N+0],O),M(i[N+1],w),M(i[N+2],V),p(O,w,V,L)}function p(L,O,w,V){const N=V+1,P=[];for(let B=0;B<=N;B++){P[B]=[];const U=L.clone().lerp(w,B/N),C=O.clone().lerp(w,B/N),G=N-B;for(let J=0;J<=G;J++)J===0&&B===N?P[B][J]=U:P[B][J]=U.clone().lerp(C,J/G)}for(let B=0;B<N;B++)for(let U=0;U<2*(N-B)-1;U++){const C=Math.floor(U/2);U%2===0?(S(P[B][C+1]),S(P[B+1][C]),S(P[B][C])):(S(P[B][C+1]),S(P[B+1][C+1]),S(P[B+1][C]))}}function g(L){const O=new et;for(let w=0;w<f.length;w+=3)O.x=f[w+0],O.y=f[w+1],O.z=f[w+2],O.normalize().multiplyScalar(L),f[w+0]=O.x,f[w+1]=O.y,f[w+2]=O.z}function v(){const L=new et;for(let O=0;O<f.length;O+=3){L.x=f[O+0],L.y=f[O+1],L.z=f[O+2];const w=x(L)/2/Math.PI+.5,V=y(L)/Math.PI+.5;h.push(w,1-V)}E(),m()}function m(){for(let L=0;L<h.length;L+=6){const O=h[L+0],w=h[L+2],V=h[L+4],N=Math.max(O,w,V),P=Math.min(O,w,V);N>.9&&P<.1&&(O<.2&&(h[L+0]+=1),w<.2&&(h[L+2]+=1),V<.2&&(h[L+4]+=1))}}function S(L){f.push(L.x,L.y,L.z)}function M(L,O){const w=L*3;O.x=e[w+0],O.y=e[w+1],O.z=e[w+2]}function E(){const L=new et,O=new et,w=new et,V=new et,N=new le,P=new le,B=new le;for(let U=0,C=0;U<f.length;U+=9,C+=6){L.set(f[U+0],f[U+1],f[U+2]),O.set(f[U+3],f[U+4],f[U+5]),w.set(f[U+6],f[U+7],f[U+8]),N.set(h[C+0],h[C+1]),P.set(h[C+2],h[C+3]),B.set(h[C+4],h[C+5]),V.copy(L).add(O).add(w).divideScalar(3);const G=x(V);A(N,C+0,L,G),A(P,C+2,O,G),A(B,C+4,w,G)}}function A(L,O,w,V){V<0&&L.x===1&&(h[O]=L.x-1),w.x===0&&w.z===0&&(h[O]=V/2/Math.PI+.5)}function x(L){return Math.atan2(L.z,-L.x)}function y(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.vertices,e.indices,e.radius,e.details)}}class lm extends kc{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new lm(e.radius,e.detail)}}class Yc extends jn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),g=d+1,v=p+1,m=e/d,S=i/p,M=[],E=[],A=[],x=[];for(let y=0;y<v;y++){const L=y*S-h;for(let O=0;O<g;O++){const w=O*m-f;E.push(w,-L,0),A.push(0,0,1),x.push(O/d),x.push(1-y/p)}}for(let y=0;y<p;y++)for(let L=0;L<d;L++){const O=L+g*y,w=L+g*(y+1),V=L+1+g*(y+1),N=L+1+g*y;M.push(O,w,N),M.push(w,V,N)}this.setIndex(M),this.setAttribute("position",new An(E,3)),this.setAttribute("normal",new An(A,3)),this.setAttribute("uv",new An(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.width,e.height,e.widthSegments,e.heightSegments)}}class um extends jn{constructor(e=.5,i=1,s=32,l=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:f,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],g=[],v=[];let m=e;const S=(i-e)/l,M=new et,E=new le;for(let A=0;A<=l;A++){for(let x=0;x<=s;x++){const y=f+x/s*h;M.x=m*Math.cos(y),M.y=m*Math.sin(y),p.push(M.x,M.y,M.z),g.push(0,0,1),E.x=(M.x/i+1)/2,E.y=(M.y/i+1)/2,v.push(E.x,E.y)}m+=S}for(let A=0;A<l;A++){const x=A*(s+1);for(let y=0;y<s;y++){const L=y+x,O=L,w=L+s+1,V=L+s+2,N=L+1;d.push(O,w,N),d.push(w,V,N)}}this.setIndex(d),this.setAttribute("position",new An(p,3)),this.setAttribute("normal",new An(g,3)),this.setAttribute("uv",new An(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bl extends jn{constructor(e=1,i=32,s=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let g=0;const v=[],m=new et,S=new et,M=[],E=[],A=[],x=[];for(let y=0;y<=s;y++){const L=[],O=y/s;let w=0;y===0&&h===0?w=.5/i:y===s&&p===Math.PI&&(w=-.5/i);for(let V=0;V<=i;V++){const N=V/i;m.x=-e*Math.cos(l+N*f)*Math.sin(h+O*d),m.y=e*Math.cos(h+O*d),m.z=e*Math.sin(l+N*f)*Math.sin(h+O*d),E.push(m.x,m.y,m.z),S.copy(m).normalize(),A.push(S.x,S.y,S.z),x.push(N+w,1-O),L.push(g++)}v.push(L)}for(let y=0;y<s;y++)for(let L=0;L<i;L++){const O=v[y][L+1],w=v[y][L],V=v[y+1][L],N=v[y+1][L+1];(y!==0||h>0)&&M.push(O,w,N),(y!==s-1||p<Math.PI)&&M.push(w,V,N)}this.setIndex(M),this.setAttribute("position",new An(E,3)),this.setAttribute("normal",new An(A,3)),this.setAttribute("uv",new An(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cm extends kc{constructor(e=1,i=0){const s=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],l=[2,1,0,0,3,2,1,3,0,2,3,1];super(s,l,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new cm(e.radius,e.detail)}}class kp extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hS,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fb extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=aT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hb extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bS extends bn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Zd=new Ke,uy=new et,cy=new et;class db{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rm,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;uy.setFromMatrixPosition(e.matrixWorld),i.position.copy(uy),cy.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(cy),i.updateMatrixWorld(),Zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Zd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class AS extends SS{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class pb extends db{constructor(){super(new AS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fy extends bS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new pb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mb extends bS{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class gb extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const hy=new Ke;class _b{constructor(e,i,s=0,l=1/0){this.ray=new Ul(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new sm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return hy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hy),this}intersectObject(e,i=!0,s=[]){return Yp(e,this,s,i),s.sort(dy),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)Yp(e[l],this,s,i);return s.sort(dy),s}}function dy(o,e){return o.distance-e.distance}function Yp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Yp(f[h],e,i,!0)}}class py{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(_e(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class vb extends $s{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function my(o,e,i,s){const l=yb(s);switch(i){case sS:return o*e;case oS:return o*e;case lS:return o*e*2;case uS:return o*e/l.components*l.byteLength;case tm:return o*e/l.components*l.byteLength;case cS:return o*e*2/l.components*l.byteLength;case em:return o*e*2/l.components*l.byteLength;case rS:return o*e*3/l.components*l.byteLength;case Ii:return o*e*4/l.components*l.byteLength;case nm:return o*e*4/l.components*l.byteLength;case wc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Nc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:case Sp:return Math.max(o,16)*Math.max(e,8)/4;case _p:case yp:return Math.max(o,8)*Math.max(e,8)/2;case xp:case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case fS:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yb(o){switch(o){case Aa:case nS:return{byteLength:1,components:1};case El:case iS:case Cl:return{byteLength:2,components:1};case Jp:case $p:return{byteLength:2,components:4};case Ks:case Qp:case Ea:return{byteLength:4,components:1};case aS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function RS(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Sb(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,m=g.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,E)=>M.start-E.start);let S=0;for(let M=1;M<m.length;M++){const E=m[S],A=m[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++S,m[S]=A)}m.length=S+1;for(let M=0,E=m.length;M<E;M++){const A=m[M];o.bufferSubData(g,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,p),g.version=d.version}}return{get:l,remove:f,update:h}}var xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mb=`#ifdef USE_ALPHAHASH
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
#endif`,Eb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ab=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rb=`#ifdef USE_AOMAP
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
#endif`,Cb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wb=`#ifdef USE_BATCHING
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
#endif`,Db=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ub=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ob=`#ifdef USE_IRIDESCENCE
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
#endif`,Pb=`#ifdef USE_BUMPMAP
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
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kb=`#define PI 3.141592653589793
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
} // validated`,Yb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qb=`vec3 transformedNormal = objectNormal;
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
#endif`,Wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$b=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,u1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,y1=`struct PhysicalMaterial {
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
}`,S1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sA=`float getShadowMask() {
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
}`,rA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oA=`#ifdef USE_SKINNING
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
#endif`,lA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uA=`#ifdef USE_SKINNING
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
#endif`,cA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pA=`#ifdef USE_TRANSMISSION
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
#endif`,mA=`#ifdef USE_TRANSMISSION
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
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const SA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xA=`uniform sampler2D t2D;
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AA=`#include <common>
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
}`,RA=`#if DEPTH_PACKING == 3200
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
}`,CA=`#define DISTANCE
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
}`,wA=`#define DISTANCE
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
}`,DA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NA=`uniform float scale;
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
}`,LA=`uniform vec3 diffuse;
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
}`,OA=`#include <common>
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
}`,PA=`uniform vec3 diffuse;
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
}`,IA=`#define LAMBERT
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
}`,zA=`#define LAMBERT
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
}`,BA=`#define MATCAP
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
}`,FA=`#define MATCAP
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
}`,HA=`#define NORMAL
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
}`,GA=`#define NORMAL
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
}`,VA=`#define PHONG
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
}`,XA=`#define PHONG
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
}`,kA=`#define STANDARD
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
}`,YA=`#define STANDARD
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
}`,qA=`#define TOON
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
}`,WA=`#define TOON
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
}`,jA=`uniform float size;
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
}`,ZA=`uniform vec3 diffuse;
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
}`,KA=`#include <common>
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
}`,QA=`uniform vec3 color;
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
}`,JA=`uniform float rotation;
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
}`,$A=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:xb,alphahash_pars_fragment:Mb,alphamap_fragment:Eb,alphamap_pars_fragment:Tb,alphatest_fragment:bb,alphatest_pars_fragment:Ab,aomap_fragment:Rb,aomap_pars_fragment:Cb,batching_pars_vertex:wb,batching_vertex:Db,begin_vertex:Ub,beginnormal_vertex:Nb,bsdfs:Lb,iridescence_fragment:Ob,bumpmap_pars_fragment:Pb,clipping_planes_fragment:Ib,clipping_planes_pars_fragment:zb,clipping_planes_pars_vertex:Bb,clipping_planes_vertex:Fb,color_fragment:Hb,color_pars_fragment:Gb,color_pars_vertex:Vb,color_vertex:Xb,common:kb,cube_uv_reflection_fragment:Yb,defaultnormal_vertex:qb,displacementmap_pars_vertex:Wb,displacementmap_vertex:jb,emissivemap_fragment:Zb,emissivemap_pars_fragment:Kb,colorspace_fragment:Qb,colorspace_pars_fragment:Jb,envmap_fragment:$b,envmap_common_pars_fragment:t1,envmap_pars_fragment:e1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:a1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:o1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:u1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:f1,lights_pars_begin:h1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:_1,lights_physical_fragment:v1,lights_physical_pars_fragment:y1,lights_fragment_begin:S1,lights_fragment_maps:x1,lights_fragment_end:M1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:A1,map_fragment:R1,map_pars_fragment:C1,map_particle_fragment:w1,map_particle_pars_fragment:D1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:N1,morphinstance_vertex:L1,morphcolor_vertex:O1,morphnormal_vertex:P1,morphtarget_pars_vertex:I1,morphtarget_vertex:z1,normal_fragment_begin:B1,normal_fragment_maps:F1,normal_pars_fragment:H1,normal_pars_vertex:G1,normal_vertex:V1,normalmap_pars_fragment:X1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:Y1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:W1,opaque_fragment:j1,packing:Z1,premultiplied_alpha_fragment:K1,project_vertex:Q1,dithering_fragment:J1,dithering_pars_fragment:$1,roughnessmap_fragment:tA,roughnessmap_pars_fragment:eA,shadowmap_pars_fragment:nA,shadowmap_pars_vertex:iA,shadowmap_vertex:aA,shadowmask_pars_fragment:sA,skinbase_vertex:rA,skinning_pars_vertex:oA,skinning_vertex:lA,skinnormal_vertex:uA,specularmap_fragment:cA,specularmap_pars_fragment:fA,tonemapping_fragment:hA,tonemapping_pars_fragment:dA,transmission_fragment:pA,transmission_pars_fragment:mA,uv_pars_fragment:gA,uv_pars_vertex:_A,uv_vertex:vA,worldpos_vertex:yA,background_vert:SA,background_frag:xA,backgroundCube_vert:MA,backgroundCube_frag:EA,cube_vert:TA,cube_frag:bA,depth_vert:AA,depth_frag:RA,distanceRGBA_vert:CA,distanceRGBA_frag:wA,equirect_vert:DA,equirect_frag:UA,linedashed_vert:NA,linedashed_frag:LA,meshbasic_vert:OA,meshbasic_frag:PA,meshlambert_vert:IA,meshlambert_frag:zA,meshmatcap_vert:BA,meshmatcap_frag:FA,meshnormal_vert:HA,meshnormal_frag:GA,meshphong_vert:VA,meshphong_frag:XA,meshphysical_vert:kA,meshphysical_frag:YA,meshtoon_vert:qA,meshtoon_frag:WA,points_vert:jA,points_frag:ZA,shadow_vert:KA,shadow_frag:QA,sprite_vert:JA,sprite_frag:$A},zt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:qn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Re(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:qn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:qn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:qn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Re(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:qn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:qn([zt.points,zt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:qn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:qn([zt.common,zt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:qn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:qn([zt.sprite,zt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:qn([zt.common,zt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:qn([zt.lights,zt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Tc={r:0,b:0,g:0},Gs=new Ji,tR=new Ke;function eR(o,e,i,s,l,f,h){const d=new Re(0);let p=f===!0?0:1,g,v,m=null,S=0,M=null;function E(O){let w=O.isScene===!0?O.background:null;return w&&w.isTexture&&(w=(O.backgroundBlurriness>0?i:e).get(w)),w}function A(O){let w=!1;const V=E(O);V===null?y(d,p):V&&V.isColor&&(y(V,1),w=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?s.buffers.color.setClear(0,0,0,1,h):N==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(O,w){const V=E(w);V&&(V.isCubeTexture||V.mapping===Xc)?(v===void 0&&(v=new Pn(new Nl(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:yo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(N,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Gs.copy(w.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(tR.makeRotationFromEuler(Gs)),v.material.toneMapped=Ue.getTransfer(V.colorSpace)!==He,(m!==V||S!==V.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=V,S=V.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(g===void 0&&(g=new Pn(new Yc(2,2),new hs({name:"BackgroundMaterial",uniforms:yo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=V,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(V.colorSpace)!==He,V.matrixAutoUpdate===!0&&V.updateMatrix(),g.material.uniforms.uvTransform.value.copy(V.matrix),(m!==V||S!==V.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=V,S=V.version,M=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null))}function y(O,w){O.getRGB(Tc,yS(o)),s.buffers.color.setClear(Tc.r,Tc.g,Tc.b,w,h)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,w=1){d.set(O),p=w,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,y(d,p)},render:A,addToRenderList:x,dispose:L}}function nR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let f=l,h=!1;function d(C,G,J,at,gt){let dt=!1;const k=m(at,J,G);f!==k&&(f=k,g(f.object)),dt=M(C,at,J,gt),dt&&E(C,at,J,gt),gt!==null&&e.update(gt,o.ELEMENT_ARRAY_BUFFER),(dt||h)&&(h=!1,w(C,G,J,at),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(gt).buffer))}function p(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function m(C,G,J){const at=J.wireframe===!0;let gt=s[C.id];gt===void 0&&(gt={},s[C.id]=gt);let dt=gt[G.id];dt===void 0&&(dt={},gt[G.id]=dt);let k=dt[at];return k===void 0&&(k=S(p()),dt[at]=k),k}function S(C){const G=[],J=[],at=[];for(let gt=0;gt<i;gt++)G[gt]=0,J[gt]=0,at[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:at,object:C,attributes:{},index:null}}function M(C,G,J,at){const gt=f.attributes,dt=G.attributes;let k=0;const it=J.getAttributes();for(const Z in it)if(it[Z].location>=0){const Q=gt[Z];let ut=dt[Z];if(ut===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor)),Q===void 0||Q.attribute!==ut||ut&&Q.data!==ut.data)return!0;k++}return f.attributesNum!==k||f.index!==at}function E(C,G,J,at){const gt={},dt=G.attributes;let k=0;const it=J.getAttributes();for(const Z in it)if(it[Z].location>=0){let Q=dt[Z];Q===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));const ut={};ut.attribute=Q,Q&&Q.data&&(ut.data=Q.data),gt[Z]=ut,k++}f.attributes=gt,f.attributesNum=k,f.index=at}function A(){const C=f.newAttributes;for(let G=0,J=C.length;G<J;G++)C[G]=0}function x(C){y(C,0)}function y(C,G){const J=f.newAttributes,at=f.enabledAttributes,gt=f.attributeDivisors;J[C]=1,at[C]===0&&(o.enableVertexAttribArray(C),at[C]=1),gt[C]!==G&&(o.vertexAttribDivisor(C,G),gt[C]=G)}function L(){const C=f.newAttributes,G=f.enabledAttributes;for(let J=0,at=G.length;J<at;J++)G[J]!==C[J]&&(o.disableVertexAttribArray(J),G[J]=0)}function O(C,G,J,at,gt,dt,k){k===!0?o.vertexAttribIPointer(C,G,J,gt,dt):o.vertexAttribPointer(C,G,J,at,gt,dt)}function w(C,G,J,at){A();const gt=at.attributes,dt=J.getAttributes(),k=G.defaultAttributeValues;for(const it in dt){const Z=dt[it];if(Z.location>=0){let tt=gt[it];if(tt===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){const Q=tt.normalized,ut=tt.itemSize,vt=e.get(tt);if(vt===void 0)continue;const At=vt.buffer,T=vt.type,F=vt.bytesPerElement,ht=T===o.INT||T===o.UNSIGNED_INT||tt.gpuType===Qp;if(tt.isInterleavedBufferAttribute){const rt=tt.data,St=rt.stride,It=tt.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)y(Z.location+Ct,rt.meshPerAttribute);C.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)x(Z.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,At);for(let Ct=0;Ct<Z.locationSize;Ct++)O(Z.location+Ct,ut/Z.locationSize,T,Q,St*F,(It+ut/Z.locationSize*Ct)*F,ht)}else{if(tt.isInstancedBufferAttribute){for(let rt=0;rt<Z.locationSize;rt++)y(Z.location+rt,tt.meshPerAttribute);C.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let rt=0;rt<Z.locationSize;rt++)x(Z.location+rt);o.bindBuffer(o.ARRAY_BUFFER,At);for(let rt=0;rt<Z.locationSize;rt++)O(Z.location+rt,ut/Z.locationSize,T,Q,ut*F,ut/Z.locationSize*rt*F,ht)}}else if(k!==void 0){const Q=k[it];if(Q!==void 0)switch(Q.length){case 2:o.vertexAttrib2fv(Z.location,Q);break;case 3:o.vertexAttrib3fv(Z.location,Q);break;case 4:o.vertexAttrib4fv(Z.location,Q);break;default:o.vertexAttrib1fv(Z.location,Q)}}}}L()}function V(){B();for(const C in s){const G=s[C];for(const J in G){const at=G[J];for(const gt in at)v(at[gt].object),delete at[gt];delete G[J]}delete s[C]}}function N(C){if(s[C.id]===void 0)return;const G=s[C.id];for(const J in G){const at=G[J];for(const gt in at)v(at[gt].object),delete at[gt];delete G[J]}delete s[C.id]}function P(C){for(const G in s){const J=s[G];if(J[C.id]===void 0)continue;const at=J[C.id];for(const gt in at)v(at[gt].object),delete at[gt];delete J[C.id]}}function B(){U(),h=!0,f!==l&&(f=l,g(f.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:B,resetDefaultState:U,dispose:V,releaseStatesOfGeometry:N,releaseStatesOfProgram:P,initAttributes:A,enableAttribute:x,disableUnusedAttributes:L}}function iR(o,e,i){let s;function l(g){s=g}function f(g,v){o.drawArrays(s,g,v),i.update(v,s,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(s,g,v,m),i.update(v,s,m))}function d(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=v[E];i.update(M,s,1)}function p(g,v,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<g.length;E++)h(g[E],v[E],S[E]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,S,0,m);let E=0;for(let A=0;A<m;A++)E+=v[A]*S[A];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function aR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Ii&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const B=P===Cl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Aa&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ea&&!B)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,N=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:L,maxVaryings:O,maxFragmentUniforms:w,vertexTextures:V,maxSamples:N}}function sR(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new os,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||s!==0||l;return l=S,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,M){const E=m.clippingPlanes,A=m.clipIntersection,x=m.clipShadows,y=o.get(m);if(!l||E===null||E.length===0||f&&!x)f?v(null):g();else{const L=f?0:s,O=L*4;let w=y.clippingState||null;p.value=w,w=v(E,S,O,M);for(let V=0;V!==O;++V)w[V]=i[V];y.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=L}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,S,M,E){const A=m!==null?m.length:0;let x=null;if(A!==0){if(x=p.value,E!==!0||x===null){const y=M+A*4,L=S.matrixWorldInverse;d.getNormalMatrix(L),(x===null||x.length<y)&&(x=new Float32Array(y));for(let O=0,w=M;O!==A;++O,w+=4)h.copy(m[O]).applyMatrix4(L,d),h.normal.toArray(x,w),x[w+3]=h.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}function rR(o){let e=new WeakMap;function i(h,d){return d===dp?h.mapping=po:d===pp&&(h.mapping=mo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===dp||d===pp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new nb(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const ao=4,gy=[.125,.215,.35,.446,.526,.582],qs=20,Kd=new AS,_y=new Re;let Qd=null,Jd=0,$d=0,tp=!1;const ks=(1+Math.sqrt(5))/2,to=1/ks,vy=[new et(-ks,to,0),new et(ks,to,0),new et(-to,0,ks),new et(to,0,ks),new et(0,ks,-to),new et(0,ks,to),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],oR=new et;class yy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=oR}=f;Qd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),$d=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=My(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,Jd,$d),this._renderer.xr.enabled=tp,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),$d=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Cl,format:Ii,colorSpace:vo,depthBuffer:!1},l=Sy(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sy(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lR(f)),this._blurMaterial=uR(f,e,i)}return l}_compileMaterial(e){const i=new Pn(this._lodPlanes[0],e);this._renderer.compile(i,Kd)}_sceneToCubeUV(e,i,s,l,f){const p=new Ti(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(_y),m.toneMapping=cs,m.autoClear=!1;const E=new fo({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),A=new Pn(new Nl,E);let x=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,x=!0):(E.color.copy(_y),x=!0);for(let L=0;L<6;L++){const O=L%3;O===0?(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[L],f.y,f.z)):O===1?(p.up.set(0,0,g[L]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[L],f.z)):(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[L]));const w=this._cubeSize;bc(l,O*w,L>2?w:0,w,w),m.setRenderTarget(l),x&&m.render(A,p),m.render(e,p)}A.geometry.dispose(),A.material.dispose(),m.toneMapping=M,m.autoClear=S,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===po||e.mapping===mo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=My()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xy());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new Pn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;bc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Kd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=vy[(l-f-1)%vy.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Pn(this._lodPlanes[l],g),S=g.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qs-1),A=f/E,x=isFinite(f)?1+Math.floor(v*A):qs;x>qs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${qs}`);const y=[];let L=0;for(let P=0;P<qs;++P){const B=P/A,U=Math.exp(-B*B/2);y.push(U),P===0?L+=U:P<x&&(L+=2*U)}for(let P=0;P<y.length;P++)y[P]=y[P]/L;S.envMap.value=e.texture,S.samples.value=x,S.weights.value=y,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:O}=this;S.dTheta.value=E,S.mipInt.value=O-s;const w=this._sizeLods[l],V=3*w*(l>O-ao?l-O+ao:0),N=4*(this._cubeSize-w);bc(i,V,N,3*w,2*w),p.setRenderTarget(i),p.render(m,Kd)}}function lR(o){const e=[],i=[],s=[];let l=o;const f=o-ao+1+gy.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-ao?p=gy[h-o+ao-1]:h===0&&(p=0),s.push(p);const g=1/(d-2),v=-g,m=1+g,S=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,E=6,A=3,x=2,y=1,L=new Float32Array(A*E*M),O=new Float32Array(x*E*M),w=new Float32Array(y*E*M);for(let N=0;N<M;N++){const P=N%3*2/3-1,B=N>2?0:-1,U=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];L.set(U,A*E*N),O.set(S,x*E*N);const C=[N,N,N,N,N,N];w.set(C,y*E*N)}const V=new jn;V.setAttribute("position",new di(L,A)),V.setAttribute("uv",new di(O,x)),V.setAttribute("faceIndex",new di(w,y)),e.push(V),l>ao&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Sy(o,e,i){const s=new Qs(o,e,i);return s.texture.mapping=Xc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function bc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function uR(o,e,i){const s=new Float32Array(qs),l=new et(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:fm(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function xy(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fm(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function My(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function fm(){return`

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
	`}function cR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===dp||p===pp,v=p===po||p===mo;if(g||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new yy(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new yy(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function fR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Xs("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function hR(o,e,i,s){const l={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const E in S.attributes)e.remove(S.attributes[E]);S.removeEventListener("dispose",h),delete l[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function g(m){const S=[],M=m.index,E=m.attributes.position;let A=0;if(M!==null){const L=M.array;A=M.version;for(let O=0,w=L.length;O<w;O+=3){const V=L[O+0],N=L[O+1],P=L[O+2];S.push(V,N,N,P,P,V)}}else if(E!==void 0){const L=E.array;A=E.version;for(let O=0,w=L.length/3-1;O<w;O+=3){const V=O+0,N=O+1,P=O+2;S.push(V,N,N,P,P,V)}}else return;const x=new(pS(S)?vS:_S)(S,1);x.version=A;const y=f.get(m);y&&e.remove(y),f.set(m,x)}function v(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function dR(o,e,i){let s;function l(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(s,M,f,S*h),i.update(M,s,1)}function g(S,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,S*h,E),i.update(M,s,E))}function v(S,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,E);let x=0;for(let y=0;y<E;y++)x+=M[y];i.update(x,s,1)}function m(S,M,E,A){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<S.length;y++)g(S[y]/h,M[y],A[y]);else{x.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,A,0,E);let y=0;for(let L=0;L<E;L++)y+=M[L]*A[L];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function pR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function mR(o,e,i){const s=new WeakMap,l=new sn;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==m){let C=function(){B.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;S!==void 0&&S.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),A===!0&&(w=2),x===!0&&(w=3);let V=d.attributes.position.count*w,N=1;V>e.maxTextureSize&&(N=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const P=new Float32Array(V*N*4*m),B=new mS(P,V,N,m);B.type=Ea,B.needsUpdate=!0;const U=w*4;for(let G=0;G<m;G++){const J=y[G],at=L[G],gt=O[G],dt=V*N*4*G;for(let k=0;k<J.count;k++){const it=k*U;E===!0&&(l.fromBufferAttribute(J,k),P[dt+it+0]=l.x,P[dt+it+1]=l.y,P[dt+it+2]=l.z,P[dt+it+3]=0),A===!0&&(l.fromBufferAttribute(at,k),P[dt+it+4]=l.x,P[dt+it+5]=l.y,P[dt+it+6]=l.z,P[dt+it+7]=0),x===!0&&(l.fromBufferAttribute(gt,k),P[dt+it+8]=l.x,P[dt+it+9]=l.y,P[dt+it+10]=l.z,P[dt+it+11]=gt.itemSize===4?l.w:1)}}S={count:m,texture:B,size:new le(V,N)},s.set(d,S),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let x=0;x<g.length;x++)E+=g[x];const A=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function gR(o,e,i,s){let l=new WeakMap;function f(p){const g=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==g&&(S.update(),l.set(S,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const CS=new Wn,Ey=new TS(1,1),wS=new mS,DS=new FT,US=new xS,Ty=[],by=[],Ay=new Float32Array(16),Ry=new Float32Array(9),Cy=new Float32Array(4);function xo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=Ty[l];if(f===void 0&&(f=new Float32Array(l),Ty[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function qc(o,e){let i=by[e];i===void 0&&(i=new Int32Array(e),by[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function _R(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function vR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function xR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;Cy.set(s),o.uniformMatrix2fv(this.addr,!1,Cy),_n(i,s)}}function MR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;Ry.set(s),o.uniformMatrix3fv(this.addr,!1,Ry),_n(i,s)}}function ER(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;Ay.set(s),o.uniformMatrix4fv(this.addr,!1,Ay),_n(i,s)}}function TR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function AR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function CR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function DR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function UR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function NR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(Ey.compareFunction=dS,f=Ey):f=CS,i.setTexture2D(e||f,l)}function LR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||DS,l)}function OR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||US,l)}function PR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||wS,l)}function IR(o){switch(o){case 5126:return _R;case 35664:return vR;case 35665:return yR;case 35666:return SR;case 35674:return xR;case 35675:return MR;case 35676:return ER;case 5124:case 35670:return TR;case 35667:case 35671:return bR;case 35668:case 35672:return AR;case 35669:case 35673:return RR;case 5125:return CR;case 36294:return wR;case 36295:return DR;case 36296:return UR;case 35678:case 36198:case 36298:case 36306:case 35682:return NR;case 35679:case 36299:case 36307:return LR;case 35680:case 36300:case 36308:case 36293:return OR;case 36289:case 36303:case 36311:case 36292:return PR}}function zR(o,e){o.uniform1fv(this.addr,e)}function BR(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function FR(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function HR(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function GR(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function VR(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function XR(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function kR(o,e){o.uniform1iv(this.addr,e)}function YR(o,e){o.uniform2iv(this.addr,e)}function qR(o,e){o.uniform3iv(this.addr,e)}function WR(o,e){o.uniform4iv(this.addr,e)}function jR(o,e){o.uniform1uiv(this.addr,e)}function ZR(o,e){o.uniform2uiv(this.addr,e)}function KR(o,e){o.uniform3uiv(this.addr,e)}function QR(o,e){o.uniform4uiv(this.addr,e)}function JR(o,e,i){const s=this.cache,l=e.length,f=qc(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||CS,f[h])}function $R(o,e,i){const s=this.cache,l=e.length,f=qc(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||DS,f[h])}function tC(o,e,i){const s=this.cache,l=e.length,f=qc(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||US,f[h])}function eC(o,e,i){const s=this.cache,l=e.length,f=qc(i,l);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||wS,f[h])}function nC(o){switch(o){case 5126:return zR;case 35664:return BR;case 35665:return FR;case 35666:return HR;case 35674:return GR;case 35675:return VR;case 35676:return XR;case 5124:case 35670:return kR;case 35667:case 35671:return YR;case 35668:case 35672:return qR;case 35669:case 35673:return WR;case 5125:return jR;case 36294:return ZR;case 36295:return KR;case 36296:return QR;case 35678:case 36198:case 36298:case 36306:case 35682:return JR;case 35679:case 36299:case 36307:return $R;case 35680:case 36300:case 36308:case 36293:return tC;case 36289:case 36303:case 36311:case 36292:return eC}}class iC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=IR(i.type)}}class aC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=nC(i.type)}}class sC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const ep=/(\w+)(\])?(\[|\.)?/g;function wy(o,e){o.seq.push(e),o.map[e.id]=e}function rC(o,e,i){const s=o.name,l=s.length;for(ep.lastIndex=0;;){const f=ep.exec(s),h=ep.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){wy(i,g===void 0?new iC(d,o,e):new aC(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new sC(d),wy(i,m)),i=m}}}class Oc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);rC(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Dy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const oC=37297;let lC=0;function uC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Uy=new de;function cC(o){Ue._getMatrix(Uy,Ue.workingColorSpace,o);const e=`mat3( ${Uy.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Pc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ny(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+uC(o.getShaderSource(e),h)}else return l}function fC(o,e){const i=cC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function hC(o,e){let i;switch(e){case QE:i="Linear";break;case JE:i="Reinhard";break;case $E:i="Cineon";break;case tS:i="ACESFilmic";break;case eT:i="AgX";break;case nT:i="Neutral";break;case tT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ac=new et;function dC(){Ue.getLuminanceCoefficients(Ac);const o=Ac.x.toFixed(4),e=Ac.y.toFixed(4),i=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function mC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function gC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Sl(o){return o!==""}function Ly(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _C=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(o){return o.replace(_C,yC)}const vC=new Map;function yC(o,e){let i=pe[e];if(i===void 0){const s=vC.get(e);if(s!==void 0)i=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return qp(i)}const SC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Py(o){return o.replace(SC,xC)}function xC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Iy(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function MC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Jy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===DE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function EC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case Xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case mo:e="ENVMAP_MODE_REFRACTION";break}return e}function bC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case $y:e="ENVMAP_BLENDING_MULTIPLY";break;case ZE:e="ENVMAP_BLENDING_MIX";break;case KE:e="ENVMAP_BLENDING_ADD";break}return e}function AC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function RC(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=MC(i),g=EC(i),v=TC(i),m=bC(i),S=AC(i),M=pC(i),E=mC(f),A=l.createProgram();let x,y,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),y.length>0&&(y+=`
`)):(x=[Iy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),y=[Iy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cs?"#define TONE_MAPPING":"",i.toneMapping!==cs?pe.tonemapping_pars_fragment:"",i.toneMapping!==cs?hC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,fC("linearToOutputTexel",i.outputColorSpace),dC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=qp(h),h=Ly(h,i),h=Oy(h,i),d=qp(d),d=Ly(d,i),d=Oy(d,i),h=Py(h),d=Py(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",i.glslVersion===Bv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Bv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const O=L+x+h,w=L+y+d,V=Dy(l,l.VERTEX_SHADER,O),N=Dy(l,l.FRAGMENT_SHADER,w);l.attachShader(A,V),l.attachShader(A,N),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function P(G){if(o.debug.checkShaderErrors){const J=l.getProgramInfoLog(A).trim(),at=l.getShaderInfoLog(V).trim(),gt=l.getShaderInfoLog(N).trim();let dt=!0,k=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(dt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,V,N);else{const it=Ny(l,V,"vertex"),Z=Ny(l,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+J+`
`+it+`
`+Z)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(at===""||gt==="")&&(k=!1);k&&(G.diagnostics={runnable:dt,programLog:J,vertexShader:{log:at,prefix:x},fragmentShader:{log:gt,prefix:y}})}l.deleteShader(V),l.deleteShader(N),B=new Oc(l,A),U=gC(l,A)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let U;this.getAttributes=function(){return U===void 0&&P(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(A,oC)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=lC++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=V,this.fragmentShader=N,this}let CC=0;class wC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new DC(e),i.set(e,s)),s}}class DC{constructor(e){this.id=CC++,this.code=e,this.usedTimes=0}}function UC(o,e,i,s,l,f,h){const d=new sm,p=new wC,g=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return g.add(U),U===0?"uv":`uv${U}`}function x(U,C,G,J,at){const gt=J.fog,dt=at.geometry,k=U.isMeshStandardMaterial?J.environment:null,it=(U.isMeshStandardMaterial?i:e).get(U.envMap||k),Z=it&&it.mapping===Xc?it.image.height:null,tt=E[U.type];U.precision!==null&&(M=l.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const Q=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,ut=Q!==void 0?Q.length:0;let vt=0;dt.morphAttributes.position!==void 0&&(vt=1),dt.morphAttributes.normal!==void 0&&(vt=2),dt.morphAttributes.color!==void 0&&(vt=3);let At,T,F,ht;if(tt){const be=Ki[tt];At=be.vertexShader,T=be.fragmentShader}else At=U.vertexShader,T=U.fragmentShader,p.update(U),F=p.getVertexShaderID(U),ht=p.getFragmentShaderID(U);const rt=o.getRenderTarget(),St=o.state.buffers.depth.getReversed(),It=at.isInstancedMesh===!0,Ct=at.isBatchedMesh===!0,bt=!!U.map,wt=!!U.matcap,Jt=!!it,H=!!U.aoMap,en=!!U.lightMap,se=!!U.bumpMap,Lt=!!U.normalMap,Tt=!!U.displacementMap,ie=!!U.emissiveMap,Xt=!!U.metalnessMap,I=!!U.roughnessMap,R=U.anisotropy>0,ot=U.clearcoat>0,xt=U.dispersion>0,Et=U.iridescence>0,yt=U.sheen>0,Zt=U.transmission>0,Bt=R&&!!U.anisotropyMap,Gt=ot&&!!U.clearcoatMap,ve=ot&&!!U.clearcoatNormalMap,Dt=ot&&!!U.clearcoatRoughnessMap,Wt=Et&&!!U.iridescenceMap,ee=Et&&!!U.iridescenceThicknessMap,ae=yt&&!!U.sheenColorMap,qt=yt&&!!U.sheenRoughnessMap,ge=!!U.specularMap,ce=!!U.specularColorMap,Be=!!U.specularIntensityMap,Y=Zt&&!!U.transmissionMap,Ft=Zt&&!!U.thicknessMap,pt=!!U.gradientMap,Mt=!!U.alphaMap,Ht=U.alphaTest>0,Vt=!!U.alphaHash,ue=!!U.extensions;let Qe=cs;U.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const vn={shaderID:tt,shaderType:U.type,shaderName:U.name,vertexShader:At,fragmentShader:T,defines:U.defines,customVertexShaderID:F,customFragmentShaderID:ht,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:Ct,batchingColor:Ct&&at._colorsTexture!==null,instancing:It,instancingColor:It&&at.instanceColor!==null,instancingMorph:It&&at.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:vo,alphaToCoverage:!!U.alphaToCoverage,map:bt,matcap:wt,envMap:Jt,envMapMode:Jt&&it.mapping,envMapCubeUVHeight:Z,aoMap:H,lightMap:en,bumpMap:se,normalMap:Lt,displacementMap:S&&Tt,emissiveMap:ie,normalMapObjectSpace:Lt&&U.normalMapType===rT,normalMapTangentSpace:Lt&&U.normalMapType===hS,metalnessMap:Xt,roughnessMap:I,anisotropy:R,anisotropyMap:Bt,clearcoat:ot,clearcoatMap:Gt,clearcoatNormalMap:ve,clearcoatRoughnessMap:Dt,dispersion:xt,iridescence:Et,iridescenceMap:Wt,iridescenceThicknessMap:ee,sheen:yt,sheenColorMap:ae,sheenRoughnessMap:qt,specularMap:ge,specularColorMap:ce,specularIntensityMap:Be,transmission:Zt,transmissionMap:Y,thicknessMap:Ft,gradientMap:pt,opaque:U.transparent===!1&&U.blending===lo&&U.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ht,alphaHash:Vt,combine:U.combine,mapUv:bt&&A(U.map.channel),aoMapUv:H&&A(U.aoMap.channel),lightMapUv:en&&A(U.lightMap.channel),bumpMapUv:se&&A(U.bumpMap.channel),normalMapUv:Lt&&A(U.normalMap.channel),displacementMapUv:Tt&&A(U.displacementMap.channel),emissiveMapUv:ie&&A(U.emissiveMap.channel),metalnessMapUv:Xt&&A(U.metalnessMap.channel),roughnessMapUv:I&&A(U.roughnessMap.channel),anisotropyMapUv:Bt&&A(U.anisotropyMap.channel),clearcoatMapUv:Gt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:ve&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:qt&&A(U.sheenRoughnessMap.channel),specularMapUv:ge&&A(U.specularMap.channel),specularColorMapUv:ce&&A(U.specularColorMap.channel),specularIntensityMapUv:Be&&A(U.specularIntensityMap.channel),transmissionMapUv:Y&&A(U.transmissionMap.channel),thicknessMapUv:Ft&&A(U.thicknessMap.channel),alphaMapUv:Mt&&A(U.alphaMap.channel),vertexTangents:!!dt.attributes.tangent&&(Lt||R),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pointsUvs:at.isPoints===!0&&!!dt.attributes.uv&&(bt||Mt),fog:!!gt,useFog:U.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:St,skinning:at.isSkinnedMesh===!0,morphTargets:dt.morphAttributes.position!==void 0,morphNormals:dt.morphAttributes.normal!==void 0,morphColors:dt.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:vt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:bt&&U.map.isVideoTexture===!0&&Ue.getTransfer(U.map.colorSpace)===He,decodeVideoTextureEmissive:ie&&U.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(U.emissiveMap.colorSpace)===He,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Oi,flipSided:U.side===ei,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:ue&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&U.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return vn.vertexUv1s=g.has(1),vn.vertexUv2s=g.has(2),vn.vertexUv3s=g.has(3),g.clear(),vn}function y(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const G in U.defines)C.push(G),C.push(U.defines[G]);return U.isRawShaderMaterial===!1&&(L(C,U),O(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function L(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function O(U,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),U.push(d.mask)}function w(U){const C=E[U.type];let G;if(C){const J=Ki[C];G=JT.clone(J.uniforms)}else G=U.uniforms;return G}function V(U,C){let G;for(let J=0,at=v.length;J<at;J++){const gt=v[J];if(gt.cacheKey===C){G=gt,++G.usedTimes;break}}return G===void 0&&(G=new RC(o,C,U,f),v.push(G)),G}function N(U){if(--U.usedTimes===0){const C=v.indexOf(U);v[C]=v[v.length-1],v.pop(),U.destroy()}}function P(U){p.remove(U)}function B(){p.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:w,acquireProgram:V,releaseProgram:N,releaseShaderCache:P,programs:v,dispose:B}}function NC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function LC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function zy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function By(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,S,M,E,A,x){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:S,material:M,groupOrder:E,renderOrder:m.renderOrder,z:A,group:x},o[e]=y):(y.id=m.id,y.object=m,y.geometry=S,y.material=M,y.groupOrder=E,y.renderOrder=m.renderOrder,y.z=A,y.group=x),e++,y}function d(m,S,M,E,A,x){const y=h(m,S,M,E,A,x);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,S,M,E,A,x){const y=h(m,S,M,E,A,x);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function g(m,S){i.length>1&&i.sort(m||LC),s.length>1&&s.sort(S||zy),l.length>1&&l.sort(S||zy)}function v(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:v,sort:g}}function OC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new By,o.set(s,[h])):l>=f.length?(h=new By,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function PC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new et,color:new Re};break;case"SpotLight":i={position:new et,direction:new et,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new et,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new et,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new et,halfWidth:new et,halfHeight:new et};break}return o[e.id]=i,i}}}function IC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let zC=0;function BC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function FC(o){const e=new PC,i=IC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new et);const l=new et,f=new Ke,h=new Ke;function d(g){let v=0,m=0,S=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let M=0,E=0,A=0,x=0,y=0,L=0,O=0,w=0,V=0,N=0,P=0;g.sort(BC);for(let U=0,C=g.length;U<C;U++){const G=g[U],J=G.color,at=G.intensity,gt=G.distance,dt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=J.r*at,m+=J.g*at,S+=J.b*at;else if(G.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(G.sh.coefficients[k],at);P++}else if(G.isDirectionalLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const it=G.shadow,Z=i.get(G);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.directionalShadow[M]=Z,s.directionalShadowMap[M]=dt,s.directionalShadowMatrix[M]=G.shadow.matrix,L++}s.directional[M]=k,M++}else if(G.isSpotLight){const k=e.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(J).multiplyScalar(at),k.distance=gt,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,s.spot[A]=k;const it=G.shadow;if(G.map&&(s.spotLightMap[V]=G.map,V++,it.updateMatrices(G),G.castShadow&&N++),s.spotLightMatrix[A]=it.matrix,G.castShadow){const Z=i.get(G);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.spotShadow[A]=Z,s.spotShadowMap[A]=dt,w++}A++}else if(G.isRectAreaLight){const k=e.get(G);k.color.copy(J).multiplyScalar(at),k.halfWidth.set(G.width*.5,0,0),k.halfHeight.set(0,G.height*.5,0),s.rectArea[x]=k,x++}else if(G.isPointLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){const it=G.shadow,Z=i.get(G);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,Z.shadowCameraNear=it.camera.near,Z.shadowCameraFar=it.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=dt,s.pointShadowMatrix[E]=G.shadow.matrix,O++}s.point[E]=k,E++}else if(G.isHemisphereLight){const k=e.get(G);k.skyColor.copy(G.color).multiplyScalar(at),k.groundColor.copy(G.groundColor).multiplyScalar(at),s.hemi[y]=k,y++}}x>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=S;const B=s.hash;(B.directionalLength!==M||B.pointLength!==E||B.spotLength!==A||B.rectAreaLength!==x||B.hemiLength!==y||B.numDirectionalShadows!==L||B.numPointShadows!==O||B.numSpotShadows!==w||B.numSpotMaps!==V||B.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=x,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=w+V-N,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=P,B.directionalLength=M,B.pointLength=E,B.spotLength=A,B.rectAreaLength=x,B.hemiLength=y,B.numDirectionalShadows=L,B.numPointShadows=O,B.numSpotShadows=w,B.numSpotMaps=V,B.numLightProbes=P,s.version=zC++)}function p(g,v){let m=0,S=0,M=0,E=0,A=0;const x=v.matrixWorldInverse;for(let y=0,L=g.length;y<L;y++){const O=g[y];if(O.isDirectionalLight){const w=s.directional[m];w.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(x),m++}else if(O.isSpotLight){const w=s.spot[M];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(x),M++}else if(O.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(x),h.identity(),f.copy(O.matrixWorld),f.premultiply(x),h.extractRotation(f),w.halfWidth.set(O.width*.5,0,0),w.halfHeight.set(0,O.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),E++}else if(O.isPointLight){const w=s.point[S];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(x),S++}else if(O.isHemisphereLight){const w=s.hemi[A];w.direction.setFromMatrixPosition(O.matrixWorld),w.direction.transformDirection(x),A++}}}return{setup:d,setupView:p,state:s}}function Fy(o){const e=new FC(o),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function HC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Fy(o),e.set(l,[d])):f>=h.length?(d=new Fy(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const GC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VC=`uniform sampler2D shadow_pass;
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
}`;function XC(o,e,i){let s=new rm;const l=new le,f=new le,h=new sn,d=new fb({depthPacking:sT}),p=new hb,g={},v=i.maxTextureSize,m={[fs]:ei,[ei]:fs,[Oi]:Oi},S=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:GC,fragmentShader:VC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const E=new jn;E.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Pn(E,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jy;let y=this.type;this.render=function(N,P,B){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),J=o.state;J.setBlending(us),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const at=y!==Ma&&this.type===Ma,gt=y===Ma&&this.type!==Ma;for(let dt=0,k=N.length;dt<k;dt++){const it=N[dt],Z=it.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const tt=Z.getFrameExtents();if(l.multiply(tt),f.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/tt.x),l.x=f.x*tt.x,Z.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/tt.y),l.y=f.y*tt.y,Z.mapSize.y=f.y)),Z.map===null||at===!0||gt===!0){const ut=this.type!==Ma?{minFilter:zi,magFilter:zi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Qs(l.x,l.y,ut),Z.map.texture.name=it.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const Q=Z.getViewportCount();for(let ut=0;ut<Q;ut++){const vt=Z.getViewport(ut);h.set(f.x*vt.x,f.y*vt.y,f.x*vt.z,f.y*vt.w),J.viewport(h),Z.updateMatrices(it,ut),s=Z.getFrustum(),w(P,B,Z.camera,it,this.type)}Z.isPointLightShadow!==!0&&this.type===Ma&&L(Z,B),Z.needsUpdate=!1}y=this.type,x.needsUpdate=!1,o.setRenderTarget(U,C,G)};function L(N,P){const B=e.update(A);S.defines.VSM_SAMPLES!==N.blurSamples&&(S.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Qs(l.x,l.y)),S.uniforms.shadow_pass.value=N.map.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(P,null,B,S,A,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value=N.mapSize,M.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(P,null,B,M,A,null)}function O(N,P,B,U){let C=null;const G=B.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(G!==void 0)C=G;else if(C=B.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const J=C.uuid,at=P.uuid;let gt=g[J];gt===void 0&&(gt={},g[J]=gt);let dt=gt[at];dt===void 0&&(dt=C.clone(),gt[at]=dt,P.addEventListener("dispose",V)),C=dt}if(C.visible=P.visible,C.wireframe=P.wireframe,U===Ma?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:m[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,B.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const J=o.properties.get(C);J.light=B}return C}function w(N,P,B,U,C){if(N.visible===!1)return;if(N.layers.test(P.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&C===Ma)&&(!N.frustumCulled||s.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,N.matrixWorld);const at=e.update(N),gt=N.material;if(Array.isArray(gt)){const dt=at.groups;for(let k=0,it=dt.length;k<it;k++){const Z=dt[k],tt=gt[Z.materialIndex];if(tt&&tt.visible){const Q=O(N,tt,U,C);N.onBeforeShadow(o,N,P,B,at,Q,Z),o.renderBufferDirect(B,null,at,Q,N,Z),N.onAfterShadow(o,N,P,B,at,Q,Z)}}}else if(gt.visible){const dt=O(N,gt,U,C);N.onBeforeShadow(o,N,P,B,at,dt,null),o.renderBufferDirect(B,null,at,dt,N,null),N.onAfterShadow(o,N,P,B,at,dt,null)}}const J=N.children;for(let at=0,gt=J.length;at<gt;at++)w(J[at],P,B,U,C)}function V(N){N.target.removeEventListener("dispose",V);for(const B in g){const U=g[B],C=N.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const kC={[rp]:op,[lp]:fp,[up]:hp,[ho]:cp,[op]:rp,[fp]:lp,[hp]:up,[cp]:ho};function YC(o,e){function i(){let Y=!1;const Ft=new sn;let pt=null;const Mt=new sn(0,0,0,0);return{setMask:function(Ht){pt!==Ht&&!Y&&(o.colorMask(Ht,Ht,Ht,Ht),pt=Ht)},setLocked:function(Ht){Y=Ht},setClear:function(Ht,Vt,ue,Qe,vn){vn===!0&&(Ht*=Qe,Vt*=Qe,ue*=Qe),Ft.set(Ht,Vt,ue,Qe),Mt.equals(Ft)===!1&&(o.clearColor(Ht,Vt,ue,Qe),Mt.copy(Ft))},reset:function(){Y=!1,pt=null,Mt.set(-1,0,0,0)}}}function s(){let Y=!1,Ft=!1,pt=null,Mt=null,Ht=null;return{setReversed:function(Vt){if(Ft!==Vt){const ue=e.get("EXT_clip_control");Ft?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Qe=Ht;Ht=null,this.setClear(Qe)}Ft=Vt},getReversed:function(){return Ft},setTest:function(Vt){Vt?rt(o.DEPTH_TEST):St(o.DEPTH_TEST)},setMask:function(Vt){pt!==Vt&&!Y&&(o.depthMask(Vt),pt=Vt)},setFunc:function(Vt){if(Ft&&(Vt=kC[Vt]),Mt!==Vt){switch(Vt){case rp:o.depthFunc(o.NEVER);break;case op:o.depthFunc(o.ALWAYS);break;case lp:o.depthFunc(o.LESS);break;case ho:o.depthFunc(o.LEQUAL);break;case up:o.depthFunc(o.EQUAL);break;case cp:o.depthFunc(o.GEQUAL);break;case fp:o.depthFunc(o.GREATER);break;case hp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Mt=Vt}},setLocked:function(Vt){Y=Vt},setClear:function(Vt){Ht!==Vt&&(Ft&&(Vt=1-Vt),o.clearDepth(Vt),Ht=Vt)},reset:function(){Y=!1,pt=null,Mt=null,Ht=null,Ft=!1}}}function l(){let Y=!1,Ft=null,pt=null,Mt=null,Ht=null,Vt=null,ue=null,Qe=null,vn=null;return{setTest:function(be){Y||(be?rt(o.STENCIL_TEST):St(o.STENCIL_TEST))},setMask:function(be){Ft!==be&&!Y&&(o.stencilMask(be),Ft=be)},setFunc:function(be,je,yn){(pt!==be||Mt!==je||Ht!==yn)&&(o.stencilFunc(be,je,yn),pt=be,Mt=je,Ht=yn)},setOp:function(be,je,yn){(Vt!==be||ue!==je||Qe!==yn)&&(o.stencilOp(be,je,yn),Vt=be,ue=je,Qe=yn)},setLocked:function(be){Y=be},setClear:function(be){vn!==be&&(o.clearStencil(be),vn=be)},reset:function(){Y=!1,Ft=null,pt=null,Mt=null,Ht=null,Vt=null,ue=null,Qe=null,vn=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,g=new WeakMap;let v={},m={},S=new WeakMap,M=[],E=null,A=!1,x=null,y=null,L=null,O=null,w=null,V=null,N=null,P=new Re(0,0,0),B=0,U=!1,C=null,G=null,J=null,at=null,gt=null;const dt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=it>=2);let tt=null,Q={};const ut=o.getParameter(o.SCISSOR_BOX),vt=o.getParameter(o.VIEWPORT),At=new sn().fromArray(ut),T=new sn().fromArray(vt);function F(Y,Ft,pt,Mt){const Ht=new Uint8Array(4),Vt=o.createTexture();o.bindTexture(Y,Vt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ue=0;ue<pt;ue++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(Ft,0,o.RGBA,1,1,Mt,0,o.RGBA,o.UNSIGNED_BYTE,Ht):o.texImage2D(Ft+ue,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ht);return Vt}const ht={};ht[o.TEXTURE_2D]=F(o.TEXTURE_2D,o.TEXTURE_2D,1),ht[o.TEXTURE_CUBE_MAP]=F(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[o.TEXTURE_2D_ARRAY]=F(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ht[o.TEXTURE_3D]=F(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),rt(o.DEPTH_TEST),h.setFunc(ho),se(!1),Lt(Nv),rt(o.CULL_FACE),H(us);function rt(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function St(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function It(Y,Ft){return m[Y]!==Ft?(o.bindFramebuffer(Y,Ft),m[Y]=Ft,Y===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ft),Y===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Ct(Y,Ft){let pt=M,Mt=!1;if(Y){pt=S.get(Ft),pt===void 0&&(pt=[],S.set(Ft,pt));const Ht=Y.textures;if(pt.length!==Ht.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let Vt=0,ue=Ht.length;Vt<ue;Vt++)pt[Vt]=o.COLOR_ATTACHMENT0+Vt;pt.length=Ht.length,Mt=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,Mt=!0);Mt&&o.drawBuffers(pt)}function bt(Y){return E!==Y?(o.useProgram(Y),E=Y,!0):!1}const wt={[Ys]:o.FUNC_ADD,[NE]:o.FUNC_SUBTRACT,[LE]:o.FUNC_REVERSE_SUBTRACT};wt[OE]=o.MIN,wt[PE]=o.MAX;const Jt={[IE]:o.ZERO,[zE]:o.ONE,[BE]:o.SRC_COLOR,[ap]:o.SRC_ALPHA,[kE]:o.SRC_ALPHA_SATURATE,[VE]:o.DST_COLOR,[HE]:o.DST_ALPHA,[FE]:o.ONE_MINUS_SRC_COLOR,[sp]:o.ONE_MINUS_SRC_ALPHA,[XE]:o.ONE_MINUS_DST_COLOR,[GE]:o.ONE_MINUS_DST_ALPHA,[YE]:o.CONSTANT_COLOR,[qE]:o.ONE_MINUS_CONSTANT_COLOR,[WE]:o.CONSTANT_ALPHA,[jE]:o.ONE_MINUS_CONSTANT_ALPHA};function H(Y,Ft,pt,Mt,Ht,Vt,ue,Qe,vn,be){if(Y===us){A===!0&&(St(o.BLEND),A=!1);return}if(A===!1&&(rt(o.BLEND),A=!0),Y!==UE){if(Y!==x||be!==U){if((y!==Ys||w!==Ys)&&(o.blendEquation(o.FUNC_ADD),y=Ys,w=Ys),be)switch(Y){case lo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Lv:o.blendFunc(o.ONE,o.ONE);break;case Ov:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case lo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Lv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Ov:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}L=null,O=null,V=null,N=null,P.set(0,0,0),B=0,x=Y,U=be}return}Ht=Ht||Ft,Vt=Vt||pt,ue=ue||Mt,(Ft!==y||Ht!==w)&&(o.blendEquationSeparate(wt[Ft],wt[Ht]),y=Ft,w=Ht),(pt!==L||Mt!==O||Vt!==V||ue!==N)&&(o.blendFuncSeparate(Jt[pt],Jt[Mt],Jt[Vt],Jt[ue]),L=pt,O=Mt,V=Vt,N=ue),(Qe.equals(P)===!1||vn!==B)&&(o.blendColor(Qe.r,Qe.g,Qe.b,vn),P.copy(Qe),B=vn),x=Y,U=!1}function en(Y,Ft){Y.side===Oi?St(o.CULL_FACE):rt(o.CULL_FACE);let pt=Y.side===ei;Ft&&(pt=!pt),se(pt),Y.blending===lo&&Y.transparent===!1?H(us):H(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),f.setMask(Y.colorWrite);const Mt=Y.stencilWrite;d.setTest(Mt),Mt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ie(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):St(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(Y){C!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),C=Y)}function Lt(Y){Y!==CE?(rt(o.CULL_FACE),Y!==G&&(Y===Nv?o.cullFace(o.BACK):Y===wE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):St(o.CULL_FACE),G=Y}function Tt(Y){Y!==J&&(k&&o.lineWidth(Y),J=Y)}function ie(Y,Ft,pt){Y?(rt(o.POLYGON_OFFSET_FILL),(at!==Ft||gt!==pt)&&(o.polygonOffset(Ft,pt),at=Ft,gt=pt)):St(o.POLYGON_OFFSET_FILL)}function Xt(Y){Y?rt(o.SCISSOR_TEST):St(o.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=o.TEXTURE0+dt-1),tt!==Y&&(o.activeTexture(Y),tt=Y)}function R(Y,Ft,pt){pt===void 0&&(tt===null?pt=o.TEXTURE0+dt-1:pt=tt);let Mt=Q[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Q[pt]=Mt),(Mt.type!==Y||Mt.texture!==Ft)&&(tt!==pt&&(o.activeTexture(pt),tt=pt),o.bindTexture(Y,Ft||ht[Y]),Mt.type=Y,Mt.texture=Ft)}function ot(){const Y=Q[tt];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function xt(){try{o.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(){try{o.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{o.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Zt(){try{o.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Bt(){try{o.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Gt(){try{o.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{o.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{o.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Wt(){try{o.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{o.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(Y){At.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),At.copy(Y))}function qt(Y){T.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),T.copy(Y))}function ge(Y,Ft){let pt=g.get(Ft);pt===void 0&&(pt=new WeakMap,g.set(Ft,pt));let Mt=pt.get(Y);Mt===void 0&&(Mt=o.getUniformBlockIndex(Ft,Y.name),pt.set(Y,Mt))}function ce(Y,Ft){const Mt=g.get(Ft).get(Y);p.get(Ft)!==Mt&&(o.uniformBlockBinding(Ft,Mt,Y.__bindingPointIndex),p.set(Ft,Mt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},tt=null,Q={},m={},S=new WeakMap,M=[],E=null,A=!1,x=null,y=null,L=null,O=null,w=null,V=null,N=null,P=new Re(0,0,0),B=0,U=!1,C=null,G=null,J=null,at=null,gt=null,At.set(0,0,o.canvas.width,o.canvas.height),T.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:rt,disable:St,bindFramebuffer:It,drawBuffers:Ct,useProgram:bt,setBlending:H,setMaterial:en,setFlipSided:se,setCullFace:Lt,setLineWidth:Tt,setPolygonOffset:ie,setScissorTest:Xt,activeTexture:I,bindTexture:R,unbindTexture:ot,compressedTexImage2D:xt,compressedTexImage3D:Et,texImage2D:Wt,texImage3D:ee,updateUBOMapping:ge,uniformBlockBinding:ce,texStorage2D:ve,texStorage3D:Dt,texSubImage2D:yt,texSubImage3D:Zt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Gt,scissor:ae,viewport:qt,reset:Be}}function qC(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new le,v=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,R){return M?new OffscreenCanvas(I,R):Bc("canvas")}function A(I,R,ot){let xt=1;const Et=Xt(I);if((Et.width>ot||Et.height>ot)&&(xt=ot/Math.max(Et.width,Et.height)),xt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const yt=Math.floor(xt*Et.width),Zt=Math.floor(xt*Et.height);m===void 0&&(m=E(yt,Zt));const Bt=R?E(yt,Zt):m;return Bt.width=yt,Bt.height=Zt,Bt.getContext("2d").drawImage(I,0,0,yt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+yt+"x"+Zt+")."),Bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),I;return I}function x(I){return I.generateMipmaps}function y(I){o.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(I,R,ot,xt,Et=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let yt=R;if(R===o.RED&&(ot===o.FLOAT&&(yt=o.R32F),ot===o.HALF_FLOAT&&(yt=o.R16F),ot===o.UNSIGNED_BYTE&&(yt=o.R8)),R===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.R8UI),ot===o.UNSIGNED_SHORT&&(yt=o.R16UI),ot===o.UNSIGNED_INT&&(yt=o.R32UI),ot===o.BYTE&&(yt=o.R8I),ot===o.SHORT&&(yt=o.R16I),ot===o.INT&&(yt=o.R32I)),R===o.RG&&(ot===o.FLOAT&&(yt=o.RG32F),ot===o.HALF_FLOAT&&(yt=o.RG16F),ot===o.UNSIGNED_BYTE&&(yt=o.RG8)),R===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RG16UI),ot===o.UNSIGNED_INT&&(yt=o.RG32UI),ot===o.BYTE&&(yt=o.RG8I),ot===o.SHORT&&(yt=o.RG16I),ot===o.INT&&(yt=o.RG32I)),R===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RGB16UI),ot===o.UNSIGNED_INT&&(yt=o.RGB32UI),ot===o.BYTE&&(yt=o.RGB8I),ot===o.SHORT&&(yt=o.RGB16I),ot===o.INT&&(yt=o.RGB32I)),R===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(yt=o.RGBA32UI),ot===o.BYTE&&(yt=o.RGBA8I),ot===o.SHORT&&(yt=o.RGBA16I),ot===o.INT&&(yt=o.RGBA32I)),R===o.RGB&&ot===o.UNSIGNED_INT_5_9_9_9_REV&&(yt=o.RGB9_E5),R===o.RGBA){const Zt=Et?Pc:Ue.getTransfer(xt);ot===o.FLOAT&&(yt=o.RGBA32F),ot===o.HALF_FLOAT&&(yt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(yt=Zt===He?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(yt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(yt=o.RGB5_A1)}return(yt===o.R16F||yt===o.R32F||yt===o.RG16F||yt===o.RG32F||yt===o.RGBA16F||yt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),yt}function w(I,R){let ot;return I?R===null||R===Ks||R===go?ot=o.DEPTH24_STENCIL8:R===Ea?ot=o.DEPTH32F_STENCIL8:R===El&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ks||R===go?ot=o.DEPTH_COMPONENT24:R===Ea?ot=o.DEPTH_COMPONENT32F:R===El&&(ot=o.DEPTH_COMPONENT16),ot}function V(I,R){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==zi&&I.minFilter!==Qi?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function N(I){const R=I.target;R.removeEventListener("dispose",N),B(R),R.isVideoTexture&&v.delete(R)}function P(I){const R=I.target;R.removeEventListener("dispose",P),C(R)}function B(I){const R=s.get(I);if(R.__webglInit===void 0)return;const ot=I.source,xt=S.get(ot);if(xt){const Et=xt[R.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&U(I),Object.keys(xt).length===0&&S.delete(ot)}s.remove(I)}function U(I){const R=s.get(I);o.deleteTexture(R.__webglTexture);const ot=I.source,xt=S.get(ot);delete xt[R.__cacheKey],h.memory.textures--}function C(I){const R=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(R.__webglFramebuffer[xt]))for(let Et=0;Et<R.__webglFramebuffer[xt].length;Et++)o.deleteFramebuffer(R.__webglFramebuffer[xt][Et]);else o.deleteFramebuffer(R.__webglFramebuffer[xt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[xt])}else{if(Array.isArray(R.__webglFramebuffer))for(let xt=0;xt<R.__webglFramebuffer.length;xt++)o.deleteFramebuffer(R.__webglFramebuffer[xt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let xt=0;xt<R.__webglColorRenderbuffer.length;xt++)R.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[xt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=I.textures;for(let xt=0,Et=ot.length;xt<Et;xt++){const yt=s.get(ot[xt]);yt.__webglTexture&&(o.deleteTexture(yt.__webglTexture),h.memory.textures--),s.remove(ot[xt])}s.remove(I)}let G=0;function J(){G=0}function at(){const I=G;return I>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+l.maxTextures),G+=1,I}function gt(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function dt(I,R){const ot=s.get(I);if(I.isVideoTexture&&Tt(I),I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){const xt=I.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T(ot,I,R);return}}i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+R)}function k(I,R){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){T(ot,I,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+R)}function it(I,R){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){T(ot,I,R);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+R)}function Z(I,R){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){F(ot,I,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+R)}const tt={[mp]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[gp]:o.MIRRORED_REPEAT},Q={[zi]:o.NEAREST,[iT]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[Qi]:o.LINEAR,[Ad]:o.LINEAR_MIPMAP_NEAREST,[js]:o.LINEAR_MIPMAP_LINEAR},ut={[oT]:o.NEVER,[dT]:o.ALWAYS,[lT]:o.LESS,[dS]:o.LEQUAL,[uT]:o.EQUAL,[hT]:o.GEQUAL,[cT]:o.GREATER,[fT]:o.NOTEQUAL};function vt(I,R){if(R.type===Ea&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Qi||R.magFilter===Ad||R.magFilter===nc||R.magFilter===js||R.minFilter===Qi||R.minFilter===Ad||R.minFilter===nc||R.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,tt[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,tt[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,tt[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,Q[R.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,Q[R.minFilter]),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,ut[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===zi||R.minFilter!==nc&&R.minFilter!==js||R.type===Ea&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function At(I,R){let ot=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",N));const xt=R.source;let Et=S.get(xt);Et===void 0&&(Et={},S.set(xt,Et));const yt=gt(R);if(yt!==I.__cacheKey){Et[yt]===void 0&&(Et[yt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Et[yt].usedTimes++;const Zt=Et[I.__cacheKey];Zt!==void 0&&(Et[I.__cacheKey].usedTimes--,Zt.usedTimes===0&&U(R)),I.__cacheKey=yt,I.__webglTexture=Et[yt].texture}return ot}function T(I,R,ot){let xt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xt=o.TEXTURE_3D);const Et=At(I,R),yt=R.source;i.bindTexture(xt,I.__webglTexture,o.TEXTURE0+ot);const Zt=s.get(yt);if(yt.version!==Zt.__version||Et===!0){i.activeTexture(o.TEXTURE0+ot);const Bt=Ue.getPrimaries(Ue.workingColorSpace),Gt=R.colorSpace===ls?null:Ue.getPrimaries(R.colorSpace),ve=R.colorSpace===ls||Bt===Gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Dt=A(R.image,!1,l.maxTextureSize);Dt=ie(R,Dt);const Wt=f.convert(R.format,R.colorSpace),ee=f.convert(R.type);let ae=O(R.internalFormat,Wt,ee,R.colorSpace,R.isVideoTexture);vt(xt,R);let qt;const ge=R.mipmaps,ce=R.isVideoTexture!==!0,Be=Zt.__version===void 0||Et===!0,Y=yt.dataReady,Ft=V(R,Dt);if(R.isDepthTexture)ae=w(R.format===_o,R.type),Be&&(ce?i.texStorage2D(o.TEXTURE_2D,1,ae,Dt.width,Dt.height):i.texImage2D(o.TEXTURE_2D,0,ae,Dt.width,Dt.height,0,Wt,ee,null));else if(R.isDataTexture)if(ge.length>0){ce&&Be&&i.texStorage2D(o.TEXTURE_2D,Ft,ae,ge[0].width,ge[0].height);for(let pt=0,Mt=ge.length;pt<Mt;pt++)qt=ge[pt],ce?Y&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,qt.width,qt.height,Wt,ee,qt.data):i.texImage2D(o.TEXTURE_2D,pt,ae,qt.width,qt.height,0,Wt,ee,qt.data);R.generateMipmaps=!1}else ce?(Be&&i.texStorage2D(o.TEXTURE_2D,Ft,ae,Dt.width,Dt.height),Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt.width,Dt.height,Wt,ee,Dt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,Dt.width,Dt.height,0,Wt,ee,Dt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ce&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ft,ae,ge[0].width,ge[0].height,Dt.depth);for(let pt=0,Mt=ge.length;pt<Mt;pt++)if(qt=ge[pt],R.format!==Ii)if(Wt!==null)if(ce){if(Y)if(R.layerUpdates.size>0){const Ht=my(qt.width,qt.height,R.format,R.type);for(const Vt of R.layerUpdates){const ue=qt.data.subarray(Vt*Ht/qt.data.BYTES_PER_ELEMENT,(Vt+1)*Ht/qt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,Vt,qt.width,qt.height,1,Wt,ue)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,qt.width,qt.height,Dt.depth,Wt,qt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,pt,ae,qt.width,qt.height,Dt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Y&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,qt.width,qt.height,Dt.depth,Wt,ee,qt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,pt,ae,qt.width,qt.height,Dt.depth,0,Wt,ee,qt.data)}else{ce&&Be&&i.texStorage2D(o.TEXTURE_2D,Ft,ae,ge[0].width,ge[0].height);for(let pt=0,Mt=ge.length;pt<Mt;pt++)qt=ge[pt],R.format!==Ii?Wt!==null?ce?Y&&i.compressedTexSubImage2D(o.TEXTURE_2D,pt,0,0,qt.width,qt.height,Wt,qt.data):i.compressedTexImage2D(o.TEXTURE_2D,pt,ae,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Y&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,qt.width,qt.height,Wt,ee,qt.data):i.texImage2D(o.TEXTURE_2D,pt,ae,qt.width,qt.height,0,Wt,ee,qt.data)}else if(R.isDataArrayTexture)if(ce){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ft,ae,Dt.width,Dt.height,Dt.depth),Y)if(R.layerUpdates.size>0){const pt=my(Dt.width,Dt.height,R.format,R.type);for(const Mt of R.layerUpdates){const Ht=Dt.data.subarray(Mt*pt/Dt.data.BYTES_PER_ELEMENT,(Mt+1)*pt/Dt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Mt,Dt.width,Dt.height,1,Wt,ee,Ht)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Dt.width,Dt.height,Dt.depth,Wt,ee,Dt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,Dt.width,Dt.height,Dt.depth,0,Wt,ee,Dt.data);else if(R.isData3DTexture)ce?(Be&&i.texStorage3D(o.TEXTURE_3D,Ft,ae,Dt.width,Dt.height,Dt.depth),Y&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Dt.width,Dt.height,Dt.depth,Wt,ee,Dt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,Dt.width,Dt.height,Dt.depth,0,Wt,ee,Dt.data);else if(R.isFramebufferTexture){if(Be)if(ce)i.texStorage2D(o.TEXTURE_2D,Ft,ae,Dt.width,Dt.height);else{let pt=Dt.width,Mt=Dt.height;for(let Ht=0;Ht<Ft;Ht++)i.texImage2D(o.TEXTURE_2D,Ht,ae,pt,Mt,0,Wt,ee,null),pt>>=1,Mt>>=1}}else if(ge.length>0){if(ce&&Be){const pt=Xt(ge[0]);i.texStorage2D(o.TEXTURE_2D,Ft,ae,pt.width,pt.height)}for(let pt=0,Mt=ge.length;pt<Mt;pt++)qt=ge[pt],ce?Y&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,Wt,ee,qt):i.texImage2D(o.TEXTURE_2D,pt,ae,Wt,ee,qt);R.generateMipmaps=!1}else if(ce){if(Be){const pt=Xt(Dt);i.texStorage2D(o.TEXTURE_2D,Ft,ae,pt.width,pt.height)}Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Wt,ee,Dt)}else i.texImage2D(o.TEXTURE_2D,0,ae,Wt,ee,Dt);x(R)&&y(xt),Zt.__version=yt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function F(I,R,ot){if(R.image.length!==6)return;const xt=At(I,R),Et=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+ot);const yt=s.get(Et);if(Et.version!==yt.__version||xt===!0){i.activeTexture(o.TEXTURE0+ot);const Zt=Ue.getPrimaries(Ue.workingColorSpace),Bt=R.colorSpace===ls?null:Ue.getPrimaries(R.colorSpace),Gt=R.colorSpace===ls||Zt===Bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const ve=R.isCompressedTexture||R.image[0].isCompressedTexture,Dt=R.image[0]&&R.image[0].isDataTexture,Wt=[];for(let Mt=0;Mt<6;Mt++)!ve&&!Dt?Wt[Mt]=A(R.image[Mt],!0,l.maxCubemapSize):Wt[Mt]=Dt?R.image[Mt].image:R.image[Mt],Wt[Mt]=ie(R,Wt[Mt]);const ee=Wt[0],ae=f.convert(R.format,R.colorSpace),qt=f.convert(R.type),ge=O(R.internalFormat,ae,qt,R.colorSpace),ce=R.isVideoTexture!==!0,Be=yt.__version===void 0||xt===!0,Y=Et.dataReady;let Ft=V(R,ee);vt(o.TEXTURE_CUBE_MAP,R);let pt;if(ve){ce&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ft,ge,ee.width,ee.height);for(let Mt=0;Mt<6;Mt++){pt=Wt[Mt].mipmaps;for(let Ht=0;Ht<pt.length;Ht++){const Vt=pt[Ht];R.format!==Ii?ae!==null?ce?Y&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht,0,0,Vt.width,Vt.height,ae,Vt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht,ge,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht,0,0,Vt.width,Vt.height,ae,qt,Vt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht,ge,Vt.width,Vt.height,0,ae,qt,Vt.data)}}}else{if(pt=R.mipmaps,ce&&Be){pt.length>0&&Ft++;const Mt=Xt(Wt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ft,ge,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Dt){ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Wt[Mt].width,Wt[Mt].height,ae,qt,Wt[Mt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ge,Wt[Mt].width,Wt[Mt].height,0,ae,qt,Wt[Mt].data);for(let Ht=0;Ht<pt.length;Ht++){const ue=pt[Ht].image[Mt].image;ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht+1,0,0,ue.width,ue.height,ae,qt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht+1,ge,ue.width,ue.height,0,ae,qt,ue.data)}}else{ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ae,qt,Wt[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ge,ae,qt,Wt[Mt]);for(let Ht=0;Ht<pt.length;Ht++){const Vt=pt[Ht];ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht+1,0,0,ae,qt,Vt.image[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ht+1,ge,ae,qt,Vt.image[Mt])}}}x(R)&&y(o.TEXTURE_CUBE_MAP),yt.__version=Et.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ht(I,R,ot,xt,Et,yt){const Zt=f.convert(ot.format,ot.colorSpace),Bt=f.convert(ot.type),Gt=O(ot.internalFormat,Zt,Bt,ot.colorSpace),ve=s.get(R),Dt=s.get(ot);if(Dt.__renderTarget=R,!ve.__hasExternalTextures){const Wt=Math.max(1,R.width>>yt),ee=Math.max(1,R.height>>yt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,yt,Gt,Wt,ee,R.depth,0,Zt,Bt,null):i.texImage2D(Et,yt,Gt,Wt,ee,0,Zt,Bt,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Lt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,Et,Dt.__webglTexture,0,se(R)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,Et,Dt.__webglTexture,yt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function rt(I,R,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer){const xt=R.depthTexture,Et=xt&&xt.isDepthTexture?xt.type:null,yt=w(R.stencilBuffer,Et),Zt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=se(R);Lt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Bt,yt,R.width,R.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Bt,yt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,yt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,I)}else{const xt=R.textures;for(let Et=0;Et<xt.length;Et++){const yt=xt[Et],Zt=f.convert(yt.format,yt.colorSpace),Bt=f.convert(yt.type),Gt=O(yt.internalFormat,Zt,Bt,yt.colorSpace),ve=se(R);ot&&Lt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,Gt,R.width,R.height):Lt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,Gt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Gt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function St(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=s.get(R.depthTexture);xt.__renderTarget=R,(!xt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),dt(R.depthTexture,0);const Et=xt.__webglTexture,yt=se(R);if(R.depthTexture.format===uo)Lt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(R.depthTexture.format===_o)Lt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function It(I){const R=s.get(I),ot=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const xt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xt){const Et=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xt.removeEventListener("dispose",Et)};xt.addEventListener("dispose",Et),R.__depthDisposeCallback=Et}R.__boundDepthTexture=xt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");St(R.__webglFramebuffer,I)}else if(ot){R.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[xt]),R.__webglDepthbuffer[xt]===void 0)R.__webglDepthbuffer[xt]=o.createRenderbuffer(),rt(R.__webglDepthbuffer[xt],I,!1);else{const Et=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=R.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,yt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),rt(R.__webglDepthbuffer,I,!1);else{const xt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Et)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(I,R,ot){const xt=s.get(I);R!==void 0&&ht(xt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&It(I)}function bt(I){const R=I.texture,ot=s.get(I),xt=s.get(R);I.addEventListener("dispose",P);const Et=I.textures,yt=I.isWebGLCubeRenderTarget===!0,Zt=Et.length>1;if(Zt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=R.version,h.memory.textures++),yt){ot.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[Bt]=[];for(let Gt=0;Gt<R.mipmaps.length;Gt++)ot.__webglFramebuffer[Bt][Gt]=o.createFramebuffer()}else ot.__webglFramebuffer[Bt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Bt=0;Bt<R.mipmaps.length;Bt++)ot.__webglFramebuffer[Bt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let Bt=0,Gt=Et.length;Bt<Gt;Bt++){const ve=s.get(Et[Bt]);ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture(),h.memory.textures++)}if(I.samples>0&&Lt(I)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Bt=0;Bt<Et.length;Bt++){const Gt=Et[Bt];ot.__webglColorRenderbuffer[Bt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[Bt]);const ve=f.convert(Gt.format,Gt.colorSpace),Dt=f.convert(Gt.type),Wt=O(Gt.internalFormat,ve,Dt,Gt.colorSpace,I.isXRRenderTarget===!0),ee=se(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Wt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[Bt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),rt(ot.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(yt){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),vt(o.TEXTURE_CUBE_MAP,R);for(let Bt=0;Bt<6;Bt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Gt=0;Gt<R.mipmaps.length;Gt++)ht(ot.__webglFramebuffer[Bt][Gt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Gt);else ht(ot.__webglFramebuffer[Bt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);x(R)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let Bt=0,Gt=Et.length;Bt<Gt;Bt++){const ve=Et[Bt],Dt=s.get(ve);i.bindTexture(o.TEXTURE_2D,Dt.__webglTexture),vt(o.TEXTURE_2D,ve),ht(ot.__webglFramebuffer,I,ve,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,0),x(ve)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Bt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Bt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Bt,xt.__webglTexture),vt(Bt,R),R.mipmaps&&R.mipmaps.length>0)for(let Gt=0;Gt<R.mipmaps.length;Gt++)ht(ot.__webglFramebuffer[Gt],I,R,o.COLOR_ATTACHMENT0,Bt,Gt);else ht(ot.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,Bt,0);x(R)&&y(Bt),i.unbindTexture()}I.depthBuffer&&It(I)}function wt(I){const R=I.textures;for(let ot=0,xt=R.length;ot<xt;ot++){const Et=R[ot];if(x(Et)){const yt=L(I),Zt=s.get(Et).__webglTexture;i.bindTexture(yt,Zt),y(yt),i.unbindTexture()}}}const Jt=[],H=[];function en(I){if(I.samples>0){if(Lt(I)===!1){const R=I.textures,ot=I.width,xt=I.height;let Et=o.COLOR_BUFFER_BIT;const yt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=s.get(I),Bt=R.length>1;if(Bt)for(let Gt=0;Gt<R.length;Gt++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Gt=0;Gt<R.length;Gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Bt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Gt]);const ve=s.get(R[Gt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,ot,xt,0,0,ot,xt,Et,o.NEAREST),p===!0&&(Jt.length=0,H.length=0,Jt.push(o.COLOR_ATTACHMENT0+Gt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Jt.push(yt),H.push(yt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,H)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Jt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Bt)for(let Gt=0;Gt<R.length;Gt++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Gt]);const ve=s.get(R[Gt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,ve,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&p){const R=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function se(I){return Math.min(l.maxSamples,I.samples)}function Lt(I){const R=s.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Tt(I){const R=h.render.frame;v.get(I)!==R&&(v.set(I,R),I.update())}function ie(I,R){const ot=I.colorSpace,xt=I.format,Et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ot!==vo&&ot!==ls&&(Ue.getTransfer(ot)===He?(xt!==Ii||Et!==Aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),R}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(g.width=I.naturalWidth||I.width,g.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(g.width=I.displayWidth,g.height=I.displayHeight):(g.width=I.width,g.height=I.height),g}this.allocateTextureUnit=at,this.resetTextureUnits=J,this.setTexture2D=dt,this.setTexture2DArray=k,this.setTexture3D=it,this.setTextureCube=Z,this.rebindTextures=Ct,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Lt}function WC(o,e){function i(s,l=ls){let f;const h=Ue.getTransfer(l);if(s===Aa)return o.UNSIGNED_BYTE;if(s===Jp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===$p)return o.UNSIGNED_SHORT_5_5_5_1;if(s===aS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===nS)return o.BYTE;if(s===iS)return o.SHORT;if(s===El)return o.UNSIGNED_SHORT;if(s===Qp)return o.INT;if(s===Ks)return o.UNSIGNED_INT;if(s===Ea)return o.FLOAT;if(s===Cl)return o.HALF_FLOAT;if(s===sS)return o.ALPHA;if(s===rS)return o.RGB;if(s===Ii)return o.RGBA;if(s===oS)return o.LUMINANCE;if(s===lS)return o.LUMINANCE_ALPHA;if(s===uo)return o.DEPTH_COMPONENT;if(s===_o)return o.DEPTH_STENCIL;if(s===uS)return o.RED;if(s===tm)return o.RED_INTEGER;if(s===cS)return o.RG;if(s===em)return o.RG_INTEGER;if(s===nm)return o.RGBA_INTEGER;if(s===wc||s===Dc||s===Uc||s===Nc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===wc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===wc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Dc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===_p||s===vp||s===yp||s===Sp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===_p)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===vp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===yp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Sp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===xp||s===Mp||s===Ep)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===xp||s===Mp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Ep)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===Pp||s===Ip||s===zp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Tp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===wp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Np)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ip)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Lc||s===Bp||s===Fp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Lc)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Fp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===fS||s===Hp||s===Gp||s===Vp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Lc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Gp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Vp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===go?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const jC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZC=`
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

}`;class KC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Wn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new hs({vertexShader:jC,fragmentShader:ZC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Pn(new Yc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class QC extends $s{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,m=null,S=null,M=null,E=null;const A=new KC,x=i.getContextAttributes();let y=null,L=null;const O=[],w=[],V=new le;let N=null;const P=new Ti;P.viewport=new sn;const B=new Ti;B.viewport=new sn;const U=[P,B],C=new gb;let G=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let F=O[T];return F===void 0&&(F=new qd,O[T]=F),F.getTargetRaySpace()},this.getControllerGrip=function(T){let F=O[T];return F===void 0&&(F=new qd,O[T]=F),F.getGripSpace()},this.getHand=function(T){let F=O[T];return F===void 0&&(F=new qd,O[T]=F),F.getHandSpace()};function at(T){const F=w.indexOf(T.inputSource);if(F===-1)return;const ht=O[F];ht!==void 0&&(ht.update(T.inputSource,T.frame,g||h),ht.dispatchEvent({type:T.type,data:T.inputSource}))}function gt(){l.removeEventListener("select",at),l.removeEventListener("selectstart",at),l.removeEventListener("selectend",at),l.removeEventListener("squeeze",at),l.removeEventListener("squeezestart",at),l.removeEventListener("squeezeend",at),l.removeEventListener("end",gt),l.removeEventListener("inputsourceschange",dt);for(let T=0;T<O.length;T++){const F=w[T];F!==null&&(w[T]=null,O[T].disconnect(F))}G=null,J=null,A.reset(),e.setRenderTarget(y),M=null,S=null,m=null,l=null,L=null,At.stop(),s.isPresenting=!1,e.setPixelRatio(N),e.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){f=T,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){d=T,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(T){g=T},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(T){if(l=T,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",at),l.addEventListener("selectstart",at),l.addEventListener("selectend",at),l.addEventListener("squeeze",at),l.addEventListener("squeezestart",at),l.addEventListener("squeezeend",at),l.addEventListener("end",gt),l.addEventListener("inputsourceschange",dt),x.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(V),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,rt=null,St=null;x.depth&&(St=x.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ht=x.stencil?_o:uo,rt=x.stencil?go:Ks);const It={colorFormat:i.RGBA8,depthFormat:St,scaleFactor:f};m=new XRWebGLBinding(l,i),S=m.createProjectionLayer(It),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),L=new Qs(S.textureWidth,S.textureHeight,{format:Ii,type:Aa,depthTexture:new TS(S.textureWidth,S.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,ht),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Qs(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),At.setContext(l),At.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function dt(T){for(let F=0;F<T.removed.length;F++){const ht=T.removed[F],rt=w.indexOf(ht);rt>=0&&(w[rt]=null,O[rt].disconnect(ht))}for(let F=0;F<T.added.length;F++){const ht=T.added[F];let rt=w.indexOf(ht);if(rt===-1){for(let It=0;It<O.length;It++)if(It>=w.length){w.push(ht),rt=It;break}else if(w[It]===null){w[It]=ht,rt=It;break}if(rt===-1)break}const St=O[rt];St&&St.connect(ht)}}const k=new et,it=new et;function Z(T,F,ht){k.setFromMatrixPosition(F.matrixWorld),it.setFromMatrixPosition(ht.matrixWorld);const rt=k.distanceTo(it),St=F.projectionMatrix.elements,It=ht.projectionMatrix.elements,Ct=St[14]/(St[10]-1),bt=St[14]/(St[10]+1),wt=(St[9]+1)/St[5],Jt=(St[9]-1)/St[5],H=(St[8]-1)/St[0],en=(It[8]+1)/It[0],se=Ct*H,Lt=Ct*en,Tt=rt/(-H+en),ie=Tt*-H;if(F.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ie),T.translateZ(Tt),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),St[10]===-1)T.projectionMatrix.copy(F.projectionMatrix),T.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const Xt=Ct+Tt,I=bt+Tt,R=se-ie,ot=Lt+(rt-ie),xt=wt*bt/I*Xt,Et=Jt*bt/I*Xt;T.projectionMatrix.makePerspective(R,ot,xt,Et,Xt,I),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function tt(T,F){F===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(F.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(l===null)return;let F=T.near,ht=T.far;A.texture!==null&&(A.depthNear>0&&(F=A.depthNear),A.depthFar>0&&(ht=A.depthFar)),C.near=B.near=P.near=F,C.far=B.far=P.far=ht,(G!==C.near||J!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),G=C.near,J=C.far),P.layers.mask=T.layers.mask|2,B.layers.mask=T.layers.mask|4,C.layers.mask=P.layers.mask|B.layers.mask;const rt=T.parent,St=C.cameras;tt(C,rt);for(let It=0;It<St.length;It++)tt(St[It],rt);St.length===2?Z(C,P,B):C.projectionMatrix.copy(P.projectionMatrix),Q(T,C,rt)};function Q(T,F,ht){ht===null?T.matrix.copy(F.matrixWorld):(T.matrix.copy(ht.matrixWorld),T.matrix.invert(),T.matrix.multiply(F.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(F.projectionMatrix),T.projectionMatrixInverse.copy(F.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Tl*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(T){p=T,S!==null&&(S.fixedFoveation=T),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=T)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)};let ut=null;function vt(T,F){if(v=F.getViewerPose(g||h),E=F,v!==null){const ht=v.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let rt=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,rt=!0);for(let Ct=0;Ct<ht.length;Ct++){const bt=ht[Ct];let wt=null;if(M!==null)wt=M.getViewport(bt);else{const H=m.getViewSubImage(S,bt);wt=H.viewport,Ct===0&&(e.setRenderTargetTextures(L,H.colorTexture,S.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(L))}let Jt=U[Ct];Jt===void 0&&(Jt=new Ti,Jt.layers.enable(Ct),Jt.viewport=new sn,U[Ct]=Jt),Jt.matrix.fromArray(bt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(bt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(wt.x,wt.y,wt.width,wt.height),Ct===0&&(C.matrix.copy(Jt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),rt===!0&&C.cameras.push(Jt)}const St=l.enabledFeatures;if(St&&St.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Ct=m.getDepthInformation(ht[0]);Ct&&Ct.isValid&&Ct.texture&&A.init(e,Ct,l.renderState)}}for(let ht=0;ht<O.length;ht++){const rt=w[ht],St=O[ht];rt!==null&&St!==void 0&&St.update(rt,F,g||h)}ut&&ut(T,F),F.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:F}),E=null}const At=new RS;At.setAnimationLoop(vt),this.setAnimationLoop=function(T){ut=T},this.dispose=function(){}}}const Vs=new Ji,JC=new Ke;function $C(o,e){function i(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function s(x,y){y.color.getRGB(x.fogColor.value,yS(o)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function l(x,y,L,O,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(x,y):y.isMeshToonMaterial?(f(x,y),m(x,y)):y.isMeshPhongMaterial?(f(x,y),v(x,y)):y.isMeshStandardMaterial?(f(x,y),S(x,y),y.isMeshPhysicalMaterial&&M(x,y,w)):y.isMeshMatcapMaterial?(f(x,y),E(x,y)):y.isMeshDepthMaterial?f(x,y):y.isMeshDistanceMaterial?(f(x,y),A(x,y)):y.isMeshNormalMaterial?f(x,y):y.isLineBasicMaterial?(h(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?p(x,y,L,O):y.isSpriteMaterial?g(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,i(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===ei&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,i(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===ei&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,i(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,i(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const L=e.get(y),O=L.envMap,w=L.envMapRotation;O&&(x.envMap.value=O,Vs.copy(w),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),x.envMapRotation.value.setFromMatrix4(JC.makeRotationFromEuler(Vs)),x.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,x.aoMapTransform))}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function p(x,y,L,O){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*L,x.scale.value=O*.5,y.map&&(x.map.value=y.map,i(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function g(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function S(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,L){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function A(x,y){const L=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function t2(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,O){const w=O.program;s.uniformBlockBinding(L,w)}function g(L,O){let w=l[L.id];w===void 0&&(E(L),w=v(L),l[L.id]=w,L.addEventListener("dispose",x));const V=O.program;s.updateUBOMapping(L,V);const N=e.render.frame;f[L.id]!==N&&(S(L),f[L.id]=N)}function v(L){const O=m();L.__bindingPointIndex=O;const w=o.createBuffer(),V=L.__size,N=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,V,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,w),w}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(L){const O=l[L.id],w=L.uniforms,V=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let N=0,P=w.length;N<P;N++){const B=Array.isArray(w[N])?w[N]:[w[N]];for(let U=0,C=B.length;U<C;U++){const G=B[U];if(M(G,N,U,V)===!0){const J=G.__offset,at=Array.isArray(G.value)?G.value:[G.value];let gt=0;for(let dt=0;dt<at.length;dt++){const k=at[dt],it=A(k);typeof k=="number"||typeof k=="boolean"?(G.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,J+gt,G.__data)):k.isMatrix3?(G.__data[0]=k.elements[0],G.__data[1]=k.elements[1],G.__data[2]=k.elements[2],G.__data[3]=0,G.__data[4]=k.elements[3],G.__data[5]=k.elements[4],G.__data[6]=k.elements[5],G.__data[7]=0,G.__data[8]=k.elements[6],G.__data[9]=k.elements[7],G.__data[10]=k.elements[8],G.__data[11]=0):(k.toArray(G.__data,gt),gt+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,J,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,O,w,V){const N=L.value,P=O+"_"+w;if(V[P]===void 0)return typeof N=="number"||typeof N=="boolean"?V[P]=N:V[P]=N.clone(),!0;{const B=V[P];if(typeof N=="number"||typeof N=="boolean"){if(B!==N)return V[P]=N,!0}else if(B.equals(N)===!1)return B.copy(N),!0}return!1}function E(L){const O=L.uniforms;let w=0;const V=16;for(let P=0,B=O.length;P<B;P++){const U=Array.isArray(O[P])?O[P]:[O[P]];for(let C=0,G=U.length;C<G;C++){const J=U[C],at=Array.isArray(J.value)?J.value:[J.value];for(let gt=0,dt=at.length;gt<dt;gt++){const k=at[gt],it=A(k),Z=w%V,tt=Z%it.boundary,Q=Z+tt;w+=tt,Q!==0&&V-Q<it.storage&&(w+=V-Q),J.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=w,w+=it.storage}}}const N=w%V;return N>0&&(w+=V-N),L.__size=w,L.__cache={},this}function A(L){const O={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(O.boundary=4,O.storage=4):L.isVector2?(O.boundary=8,O.storage=8):L.isVector3||L.isColor?(O.boundary=16,O.storage=12):L.isVector4?(O.boundary=16,O.storage=16):L.isMatrix3?(O.boundary=48,O.storage=48):L.isMatrix4?(O.boundary=64,O.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),O}function x(L){const O=L.target;O.removeEventListener("dispose",x);const w=h.indexOf(O.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function y(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},f={}}return{bind:p,update:g,dispose:y}}class e2{constructor(e={}){const{canvas:i=DT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),A=new Int32Array(4);let x=null,y=null;const L=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=cs,this.toneMappingExposure=1;const w=this;let V=!1,N=0,P=0,B=null,U=-1,C=null;const G=new sn,J=new sn;let at=null;const gt=new Re(0);let dt=0,k=i.width,it=i.height,Z=1,tt=null,Q=null;const ut=new sn(0,0,k,it),vt=new sn(0,0,k,it);let At=!1;const T=new rm;let F=!1,ht=!1;this.transmissionResolutionScale=1;const rt=new Ke,St=new Ke,It=new et,Ct=new sn,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Jt(){return B===null?Z:1}let H=s;function en(D,K){return i.getContext(D,K)}try{const D={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kp}`),i.addEventListener("webglcontextlost",Mt,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),H===null){const K="webgl2";if(H=en(K,D),H===null)throw en(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let se,Lt,Tt,ie,Xt,I,R,ot,xt,Et,yt,Zt,Bt,Gt,ve,Dt,Wt,ee,ae,qt,ge,ce,Be,Y;function Ft(){se=new fR(H),se.init(),ce=new WC(H,se),Lt=new aR(H,se,e,ce),Tt=new YC(H,se),Lt.reverseDepthBuffer&&S&&Tt.buffers.depth.setReversed(!0),ie=new pR(H),Xt=new NC,I=new qC(H,se,Tt,Xt,Lt,ce,ie),R=new rR(w),ot=new cR(w),xt=new Sb(H),Be=new nR(H,xt),Et=new hR(H,xt,ie,Be),yt=new gR(H,Et,xt,ie),ae=new mR(H,Lt,I),Dt=new sR(Xt),Zt=new UC(w,R,ot,se,Lt,Be,Dt),Bt=new $C(w,Xt),Gt=new OC,ve=new HC(se),ee=new eR(w,R,ot,Tt,yt,M,p),Wt=new XC(w,yt,Lt),Y=new t2(H,ie,Lt,Tt),qt=new iR(H,se,ie),ge=new dR(H,se,ie),ie.programs=Zt.programs,w.capabilities=Lt,w.extensions=se,w.properties=Xt,w.renderLists=Gt,w.shadowMap=Wt,w.state=Tt,w.info=ie}Ft();const pt=new QC(w,H);this.xr=pt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const D=se.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=se.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(k,it,!1))},this.getSize=function(D){return D.set(k,it)},this.setSize=function(D,K,ct=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,it=K,i.width=Math.floor(D*Z),i.height=Math.floor(K*Z),ct===!0&&(i.style.width=D+"px",i.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(k*Z,it*Z).floor()},this.setDrawingBufferSize=function(D,K,ct){k=D,it=K,Z=ct,i.width=Math.floor(D*ct),i.height=Math.floor(K*ct),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(ut)},this.setViewport=function(D,K,ct,ft){D.isVector4?ut.set(D.x,D.y,D.z,D.w):ut.set(D,K,ct,ft),Tt.viewport(G.copy(ut).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(vt)},this.setScissor=function(D,K,ct,ft){D.isVector4?vt.set(D.x,D.y,D.z,D.w):vt.set(D,K,ct,ft),Tt.scissor(J.copy(vt).multiplyScalar(Z).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(D){Tt.setScissorTest(At=D)},this.setOpaqueSort=function(D){tt=D},this.setTransparentSort=function(D){Q=D},this.getClearColor=function(D){return D.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,ct=!0){let ft=0;if(D){let $=!1;if(B!==null){const Rt=B.texture.format;$=Rt===nm||Rt===em||Rt===tm}if($){const Rt=B.texture.type,Nt=Rt===Aa||Rt===Ks||Rt===El||Rt===go||Rt===Jp||Rt===$p,Ut=ee.getClearColor(),Pt=ee.getClearAlpha(),te=Ut.r,re=Ut.g,$t=Ut.b;Nt?(E[0]=te,E[1]=re,E[2]=$t,E[3]=Pt,H.clearBufferuiv(H.COLOR,0,E)):(A[0]=te,A[1]=re,A[2]=$t,A[3]=Pt,H.clearBufferiv(H.COLOR,0,A))}else ft|=H.COLOR_BUFFER_BIT}K&&(ft|=H.DEPTH_BUFFER_BIT),ct&&(ft|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Mt,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),ee.dispose(),Gt.dispose(),ve.dispose(),Xt.dispose(),R.dispose(),ot.dispose(),yt.dispose(),Be.dispose(),Y.dispose(),Zt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",In),pt.removeEventListener("sessionend",Ll),$i.stop()};function Mt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const D=ie.autoReset,K=Wt.enabled,ct=Wt.autoUpdate,ft=Wt.needsUpdate,$=Wt.type;Ft(),ie.autoReset=D,Wt.enabled=K,Wt.autoUpdate=ct,Wt.needsUpdate=ft,Wt.type=$}function Vt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ue(D){const K=D.target;K.removeEventListener("dispose",ue),Qe(K)}function Qe(D){vn(D),Xt.remove(D)}function vn(D){const K=Xt.get(D).programs;K!==void 0&&(K.forEach(function(ct){Zt.releaseProgram(ct)}),D.isShaderMaterial&&Zt.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,ct,ft,$,Rt){K===null&&(K=bt);const Nt=$.isMesh&&$.matrixWorld.determinant()<0,Ut=Wc(D,K,ct,ft,$);Tt.setMaterial(ft,Nt);let Pt=ct.index,te=1;if(ft.wireframe===!0){if(Pt=Et.getWireframeAttribute(ct),Pt===void 0)return;te=2}const re=ct.drawRange,$t=ct.attributes.position;let Ae=re.start*te,we=(re.start+re.count)*te;Rt!==null&&(Ae=Math.max(Ae,Rt.start*te),we=Math.min(we,(Rt.start+Rt.count)*te)),Pt!==null?(Ae=Math.max(Ae,0),we=Math.min(we,Pt.count)):$t!=null&&(Ae=Math.max(Ae,0),we=Math.min(we,$t.count));const Ye=we-Ae;if(Ye<0||Ye===1/0)return;Be.setup($,ft,Ut,ct,Pt);let Ve,ye=qt;if(Pt!==null&&(Ve=xt.get(Pt),ye=ge,ye.setIndex(Ve)),$.isMesh)ft.wireframe===!0?(Tt.setLineWidth(ft.wireframeLinewidth*Jt()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if($.isLine){let Kt=ft.linewidth;Kt===void 0&&(Kt=1),Tt.setLineWidth(Kt*Jt()),$.isLineSegments?ye.setMode(H.LINES):$.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else $.isPoints?ye.setMode(H.POINTS):$.isSprite&&ye.setMode(H.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ye.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Kt=$._multiDrawStarts,Je=$._multiDrawCounts,Me=$._multiDrawCount,Sn=Pt?xt.get(Pt).bytesPerElement:1,Ze=Xt.get(ft).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)Ze.setValue(H,"_gl_DrawID",zn),ye.render(Kt[zn]/Sn,Je[zn])}else if($.isInstancedMesh)ye.renderInstances(Ae,Ye,$.count);else if(ct.isInstancedBufferGeometry){const Kt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Je=Math.min(ct.instanceCount,Kt);ye.renderInstances(Ae,Ye,Je)}else ye.render(Ae,Ye)};function be(D,K,ct){D.transparent===!0&&D.side===Oi&&D.forceSinglePass===!1?(D.side=ei,D.needsUpdate=!0,ea(D,K,ct),D.side=fs,D.needsUpdate=!0,ea(D,K,ct),D.side=Oi):ea(D,K,ct)}this.compile=function(D,K,ct=null){ct===null&&(ct=D),y=ve.get(ct),y.init(K),O.push(y),ct.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),D!==ct&&D.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ft=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Nt=0;Nt<Rt.length;Nt++){const Ut=Rt[Nt];be(Ut,ct,$),ft.add(Ut)}else be(Rt,ct,$),ft.add(Rt)}),y=O.pop(),ft},this.compileAsync=function(D,K,ct=null){const ft=this.compile(D,K,ct);return new Promise($=>{function Rt(){if(ft.forEach(function(Nt){Xt.get(Nt).currentProgram.isReady()&&ft.delete(Nt)}),ft.size===0){$(D);return}setTimeout(Rt,10)}se.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let je=null;function yn(D){je&&je(D)}function In(){$i.stop()}function Ll(){$i.start()}const $i=new RS;$i.setAnimationLoop(yn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(D){je=D,pt.setAnimationLoop(D),D===null?$i.stop():$i.start()},pt.addEventListener("sessionstart",In),pt.addEventListener("sessionend",Ll),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(K),K=pt.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,K,B),y=ve.get(D,O.length),y.init(K),O.push(y),St.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),T.setFromProjectionMatrix(St),ht=this.localClippingEnabled,F=Dt.init(this.clippingPlanes,ht),x=Gt.get(D,L.length),x.init(),L.push(x),pt.enabled===!0&&pt.isPresenting===!0){const Rt=w.xr.getDepthSensingMesh();Rt!==null&&Mo(Rt,K,-1/0,w.sortObjects)}Mo(D,K,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(tt,Q),wt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,wt&&ee.addToRenderList(x,D),this.info.render.frame++,F===!0&&Dt.beginShadows();const ct=y.state.shadowsArray;Wt.render(ct,D,K),F===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=x.opaque,$=x.transmissive;if(y.setupLights(),K.isArrayCamera){const Rt=K.cameras;if($.length>0)for(let Nt=0,Ut=Rt.length;Nt<Ut;Nt++){const Pt=Rt[Nt];ms(ft,$,D,Pt)}wt&&ee.render(D);for(let Nt=0,Ut=Rt.length;Nt<Ut;Nt++){const Pt=Rt[Nt];ps(x,D,Pt,Pt.viewport)}}else $.length>0&&ms(ft,$,D,K),wt&&ee.render(D),ps(x,D,K);B!==null&&P===0&&(I.updateMultisampleRenderTarget(B),I.updateRenderTargetMipmap(B)),D.isScene===!0&&D.onAfterRender(w,D,K),Be.resetDefaultState(),U=-1,C=null,O.pop(),O.length>0?(y=O[O.length-1],F===!0&&Dt.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function Mo(D,K,ct,ft){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||T.intersectsSprite(D)){ft&&Ct.setFromMatrixPosition(D.matrixWorld).applyMatrix4(St);const Nt=yt.update(D),Ut=D.material;Ut.visible&&x.push(D,Nt,Ut,ct,Ct.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||T.intersectsObject(D))){const Nt=yt.update(D),Ut=D.material;if(ft&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ct.copy(D.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ct.copy(Nt.boundingSphere.center)),Ct.applyMatrix4(D.matrixWorld).applyMatrix4(St)),Array.isArray(Ut)){const Pt=Nt.groups;for(let te=0,re=Pt.length;te<re;te++){const $t=Pt[te],Ae=Ut[$t.materialIndex];Ae&&Ae.visible&&x.push(D,Nt,Ae,ct,Ct.z,$t)}}else Ut.visible&&x.push(D,Nt,Ut,ct,Ct.z,null)}}const Rt=D.children;for(let Nt=0,Ut=Rt.length;Nt<Ut;Nt++)Mo(Rt[Nt],K,ct,ft)}function ps(D,K,ct,ft){const $=D.opaque,Rt=D.transmissive,Nt=D.transparent;y.setupLightsView(ct),F===!0&&Dt.setGlobalState(w.clippingPlanes,ct),ft&&Tt.viewport(G.copy(ft)),$.length>0&&ta($,K,ct),Rt.length>0&&ta(Rt,K,ct),Nt.length>0&&ta(Nt,K,ct),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ms(D,K,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ft.id]===void 0&&(y.state.transmissionRenderTarget[ft.id]=new Qs(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Cl:Aa,minFilter:js,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Rt=y.state.transmissionRenderTarget[ft.id],Nt=ft.viewport||G;Rt.setSize(Nt.z*w.transmissionResolutionScale,Nt.w*w.transmissionResolutionScale);const Ut=w.getRenderTarget();w.setRenderTarget(Rt),w.getClearColor(gt),dt=w.getClearAlpha(),dt<1&&w.setClearColor(16777215,.5),w.clear(),wt&&ee.render(ct);const Pt=w.toneMapping;w.toneMapping=cs;const te=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),y.setupLightsView(ft),F===!0&&Dt.setGlobalState(w.clippingPlanes,ft),ta(D,ct,ft),I.updateMultisampleRenderTarget(Rt),I.updateRenderTargetMipmap(Rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let $t=0,Ae=K.length;$t<Ae;$t++){const we=K[$t],Ye=we.object,Ve=we.geometry,ye=we.material,Kt=we.group;if(ye.side===Oi&&Ye.layers.test(ft.layers)){const Je=ye.side;ye.side=ei,ye.needsUpdate=!0,Bi(Ye,ct,ft,Ve,ye,Kt),ye.side=Je,ye.needsUpdate=!0,re=!0}}re===!0&&(I.updateMultisampleRenderTarget(Rt),I.updateRenderTargetMipmap(Rt))}w.setRenderTarget(Ut),w.setClearColor(gt,dt),te!==void 0&&(ft.viewport=te),w.toneMapping=Pt}function ta(D,K,ct){const ft=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Rt=D.length;$<Rt;$++){const Nt=D[$],Ut=Nt.object,Pt=Nt.geometry,te=ft===null?Nt.material:ft,re=Nt.group;Ut.layers.test(ct.layers)&&Bi(Ut,K,ct,Pt,te,re)}}function Bi(D,K,ct,ft,$,Rt){D.onBeforeRender(w,K,ct,ft,$,Rt),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(w,K,ct,ft,D,Rt),$.transparent===!0&&$.side===Oi&&$.forceSinglePass===!1?($.side=ei,$.needsUpdate=!0,w.renderBufferDirect(ct,K,ft,$,D,Rt),$.side=fs,$.needsUpdate=!0,w.renderBufferDirect(ct,K,ft,$,D,Rt),$.side=Oi):w.renderBufferDirect(ct,K,ft,$,D,Rt),D.onAfterRender(w,K,ct,ft,$,Rt)}function ea(D,K,ct){K.isScene!==!0&&(K=bt);const ft=Xt.get(D),$=y.state.lights,Rt=y.state.shadowsArray,Nt=$.state.version,Ut=Zt.getParameters(D,$.state,Rt,K,ct),Pt=Zt.getProgramCacheKey(Ut);let te=ft.programs;ft.environment=D.isMeshStandardMaterial?K.environment:null,ft.fog=K.fog,ft.envMap=(D.isMeshStandardMaterial?ot:R).get(D.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",ue),te=new Map,ft.programs=te);let re=te.get(Pt);if(re!==void 0){if(ft.currentProgram===re&&ft.lightsStateVersion===Nt)return Eo(D,Ut),re}else Ut.uniforms=Zt.getUniforms(D),D.onBeforeCompile(Ut,w),re=Zt.acquireProgram(Ut,Pt),te.set(Pt,re),ft.uniforms=Ut.uniforms;const $t=ft.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($t.clippingPlanes=Dt.uniform),Eo(D,Ut),ft.needsLights=To(D),ft.lightsStateVersion=Nt,ft.needsLights&&($t.ambientLightColor.value=$.state.ambient,$t.lightProbe.value=$.state.probe,$t.directionalLights.value=$.state.directional,$t.directionalLightShadows.value=$.state.directionalShadow,$t.spotLights.value=$.state.spot,$t.spotLightShadows.value=$.state.spotShadow,$t.rectAreaLights.value=$.state.rectArea,$t.ltc_1.value=$.state.rectAreaLTC1,$t.ltc_2.value=$.state.rectAreaLTC2,$t.pointLights.value=$.state.point,$t.pointLightShadows.value=$.state.pointShadow,$t.hemisphereLights.value=$.state.hemi,$t.directionalShadowMap.value=$.state.directionalShadowMap,$t.directionalShadowMatrix.value=$.state.directionalShadowMatrix,$t.spotShadowMap.value=$.state.spotShadowMap,$t.spotLightMatrix.value=$.state.spotLightMatrix,$t.spotLightMap.value=$.state.spotLightMap,$t.pointShadowMap.value=$.state.pointShadowMap,$t.pointShadowMatrix.value=$.state.pointShadowMatrix),ft.currentProgram=re,ft.uniformsList=null,re}function Ra(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=Oc.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function Eo(D,K){const ct=Xt.get(D);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function Wc(D,K,ct,ft,$){K.isScene!==!0&&(K=bt),I.resetTextureUnits();const Rt=K.fog,Nt=ft.isMeshStandardMaterial?K.environment:null,Ut=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:vo,Pt=(ft.isMeshStandardMaterial?ot:R).get(ft.envMap||Nt),te=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,re=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),$t=!!ct.morphAttributes.position,Ae=!!ct.morphAttributes.normal,we=!!ct.morphAttributes.color;let Ye=cs;ft.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ye=w.toneMapping);const Ve=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ye=Ve!==void 0?Ve.length:0,Kt=Xt.get(ft),Je=y.state.lights;if(F===!0&&(ht===!0||D!==C)){const Rn=D===C&&ft.id===U;Dt.setState(ft,D,Rn)}let Me=!1;ft.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Je.state.version||Kt.outputColorSpace!==Ut||$.isBatchedMesh&&Kt.batching===!1||!$.isBatchedMesh&&Kt.batching===!0||$.isBatchedMesh&&Kt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Kt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Kt.instancing===!1||!$.isInstancedMesh&&Kt.instancing===!0||$.isSkinnedMesh&&Kt.skinning===!1||!$.isSkinnedMesh&&Kt.skinning===!0||$.isInstancedMesh&&Kt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Kt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Kt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Kt.instancingMorph===!1&&$.morphTexture!==null||Kt.envMap!==Pt||ft.fog===!0&&Kt.fog!==Rt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Dt.numPlanes||Kt.numIntersection!==Dt.numIntersection)||Kt.vertexAlphas!==te||Kt.vertexTangents!==re||Kt.morphTargets!==$t||Kt.morphNormals!==Ae||Kt.morphColors!==we||Kt.toneMapping!==Ye||Kt.morphTargetsCount!==ye)&&(Me=!0):(Me=!0,Kt.__version=ft.version);let Sn=Kt.currentProgram;Me===!0&&(Sn=ea(ft,K,$));let Ze=!1,zn=!1,Ca=!1;const Xe=Sn.getUniforms(),on=Kt.uniforms;if(Tt.useProgram(Sn.program)&&(Ze=!0,zn=!0,Ca=!0),ft.id!==U&&(U=ft.id,zn=!0),Ze||C!==D){Tt.buffers.depth.getReversed()?(rt.copy(D.projectionMatrix),NT(rt),LT(rt),Xe.setValue(H,"projectionMatrix",rt)):Xe.setValue(H,"projectionMatrix",D.projectionMatrix),Xe.setValue(H,"viewMatrix",D.matrixWorldInverse);const Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,It.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&Xe.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Xe.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,zn=!0,Ca=!0)}if($.isSkinnedMesh){Xe.setOptional(H,$,"bindMatrix"),Xe.setOptional(H,$,"bindMatrixInverse");const Rn=$.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Xe.setValue(H,"boneTexture",Rn.boneTexture,I))}$.isBatchedMesh&&(Xe.setOptional(H,$,"batchingTexture"),Xe.setValue(H,"batchingTexture",$._matricesTexture,I),Xe.setOptional(H,$,"batchingIdTexture"),Xe.setValue(H,"batchingIdTexture",$._indirectTexture,I),Xe.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Xe.setValue(H,"batchingColorTexture",$._colorsTexture,I));const dn=ct.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ae.update($,ct,Sn),(zn||Kt.receiveShadow!==$.receiveShadow)&&(Kt.receiveShadow=$.receiveShadow,Xe.setValue(H,"receiveShadow",$.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(on.envMap.value=Pt,on.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&K.environment!==null&&(on.envMapIntensity.value=K.environmentIntensity),zn&&(Xe.setValue(H,"toneMappingExposure",w.toneMappingExposure),Kt.needsLights&&Ol(on,Ca),Rt&&ft.fog===!0&&Bt.refreshFogUniforms(on,Rt),Bt.refreshMaterialUniforms(on,ft,Z,it,y.state.transmissionRenderTarget[D.id]),Oc.upload(H,Ra(Kt),on,I)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Oc.upload(H,Ra(Kt),on,I),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Xe.setValue(H,"center",$.center),Xe.setValue(H,"modelViewMatrix",$.modelViewMatrix),Xe.setValue(H,"normalMatrix",$.normalMatrix),Xe.setValue(H,"modelMatrix",$.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const Rn=ft.uniformsGroups;for(let Cn=0,er=Rn.length;Cn<er;Cn++){const na=Rn[Cn];Y.update(na,Sn),Y.bind(na,Sn)}}return Sn}function Ol(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function To(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,K,ct){Xt.get(D.texture).__webglTexture=K,Xt.get(D.depthTexture).__webglTexture=ct;const ft=Xt.get(D);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ct===void 0,ft.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,K){const ct=Xt.get(D);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0};const gs=H.createFramebuffer();this.setRenderTarget=function(D,K=0,ct=0){B=D,N=K,P=ct;let ft=!0,$=null,Rt=!1,Nt=!1;if(D){const Pt=Xt.get(D);if(Pt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(H.FRAMEBUFFER,null),ft=!1;else if(Pt.__webglFramebuffer===void 0)I.setupRenderTarget(D);else if(Pt.__hasExternalTextures)I.rebindTextures(D,Xt.get(D.texture).__webglTexture,Xt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $t=D.depthTexture;if(Pt.__boundDepthTexture!==$t){if($t!==null&&Xt.has($t)&&(D.width!==$t.image.width||D.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(D)}}const te=D.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Nt=!0);const re=Xt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(re[K])?$=re[K][ct]:$=re[K],Rt=!0):D.samples>0&&I.useMultisampledRTT(D)===!1?$=Xt.get(D).__webglMultisampledFramebuffer:Array.isArray(re)?$=re[ct]:$=re,G.copy(D.viewport),J.copy(D.scissor),at=D.scissorTest}else G.copy(ut).multiplyScalar(Z).floor(),J.copy(vt).multiplyScalar(Z).floor(),at=At;if(ct!==0&&($=gs),Tt.bindFramebuffer(H.FRAMEBUFFER,$)&&ft&&Tt.drawBuffers(D,$),Tt.viewport(G),Tt.scissor(J),Tt.setScissorTest(at),Rt){const Pt=Xt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt.__webglTexture,ct)}else if(Nt){const Pt=Xt.get(D.texture),te=K;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.__webglTexture,ct,te)}else if(D!==null&&ct!==0){const Pt=Xt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pt.__webglTexture,ct)}U=-1},this.readRenderTargetPixels=function(D,K,ct,ft,$,Rt,Nt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Xt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){Tt.bindFramebuffer(H.FRAMEBUFFER,Ut);try{const Pt=D.texture,te=Pt.format,re=Pt.type;if(!Lt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ft&&ct>=0&&ct<=D.height-$&&H.readPixels(K,ct,ft,$,ce.convert(te),ce.convert(re),Rt)}finally{const Pt=B!==null?Xt.get(B).__webglFramebuffer:null;Tt.bindFramebuffer(H.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(D,K,ct,ft,$,Rt,Nt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Xt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){const Pt=D.texture,te=Pt.format,re=Pt.type;if(!Lt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=D.width-ft&&ct>=0&&ct<=D.height-$){Tt.bindFramebuffer(H.FRAMEBUFFER,Ut);const $t=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,$t),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),H.readPixels(K,ct,ft,$,ce.convert(te),ce.convert(re),0);const Ae=B!==null?Xt.get(B).__webglFramebuffer:null;Tt.bindFramebuffer(H.FRAMEBUFFER,Ae);const we=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await UT(H,we,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,$t),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.deleteBuffer($t),H.deleteSync(we),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,K=null,ct=0){D.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,D=arguments[1]);const ft=Math.pow(2,-ct),$=Math.floor(D.image.width*ft),Rt=Math.floor(D.image.height*ft),Nt=K!==null?K.x:0,Ut=K!==null?K.y:0;I.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,ct,0,0,Nt,Ut,$,Rt),Tt.unbindTexture()};const jc=H.createFramebuffer(),Pl=H.createFramebuffer();this.copyTextureToTexture=function(D,K,ct=null,ft=null,$=0,Rt=null){D.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,D=arguments[1],K=arguments[2],Rt=arguments[3]||0,ct=null),Rt===null&&($!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=$,$=0):Rt=0);let Nt,Ut,Pt,te,re,$t,Ae,we,Ye;const Ve=D.isCompressedTexture?D.mipmaps[Rt]:D.image;if(ct!==null)Nt=ct.max.x-ct.min.x,Ut=ct.max.y-ct.min.y,Pt=ct.isBox3?ct.max.z-ct.min.z:1,te=ct.min.x,re=ct.min.y,$t=ct.isBox3?ct.min.z:0;else{const dn=Math.pow(2,-$);Nt=Math.floor(Ve.width*dn),Ut=Math.floor(Ve.height*dn),D.isDataArrayTexture?Pt=Ve.depth:D.isData3DTexture?Pt=Math.floor(Ve.depth*dn):Pt=1,te=0,re=0,$t=0}ft!==null?(Ae=ft.x,we=ft.y,Ye=ft.z):(Ae=0,we=0,Ye=0);const ye=ce.convert(K.format),Kt=ce.convert(K.type);let Je;K.isData3DTexture?(I.setTexture3D(K,0),Je=H.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(I.setTexture2DArray(K,0),Je=H.TEXTURE_2D_ARRAY):(I.setTexture2D(K,0),Je=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,K.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,K.unpackAlignment);const Me=H.getParameter(H.UNPACK_ROW_LENGTH),Sn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ze=H.getParameter(H.UNPACK_SKIP_PIXELS),zn=H.getParameter(H.UNPACK_SKIP_ROWS),Ca=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ve.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ve.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,te),H.pixelStorei(H.UNPACK_SKIP_ROWS,re),H.pixelStorei(H.UNPACK_SKIP_IMAGES,$t);const Xe=D.isDataArrayTexture||D.isData3DTexture,on=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const dn=Xt.get(D),Rn=Xt.get(K),Cn=Xt.get(dn.__renderTarget),er=Xt.get(Rn.__renderTarget);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,er.__webglFramebuffer);for(let na=0;na<Pt;na++)Xe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(D).__webglTexture,$,$t+na),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(K).__webglTexture,Rt,Ye+na)),H.blitFramebuffer(te,re,Nt,Ut,Ae,we,Nt,Ut,H.DEPTH_BUFFER_BIT,H.NEAREST);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||Xt.has(D)){const dn=Xt.get(D),Rn=Xt.get(K);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,jc),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pl);for(let Cn=0;Cn<Pt;Cn++)Xe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,$,$t+Cn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,$),on?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rn.__webglTexture,Rt,Ye+Cn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rn.__webglTexture,Rt),$!==0?H.blitFramebuffer(te,re,Nt,Ut,Ae,we,Nt,Ut,H.COLOR_BUFFER_BIT,H.NEAREST):on?H.copyTexSubImage3D(Je,Rt,Ae,we,Ye+Cn,te,re,Nt,Ut):H.copyTexSubImage2D(Je,Rt,Ae,we,te,re,Nt,Ut);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Je,Rt,Ae,we,Ye,Nt,Ut,Pt,ye,Kt,Ve.data):K.isCompressedArrayTexture?H.compressedTexSubImage3D(Je,Rt,Ae,we,Ye,Nt,Ut,Pt,ye,Ve.data):H.texSubImage3D(Je,Rt,Ae,we,Ye,Nt,Ut,Pt,ye,Kt,Ve):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,Ae,we,Nt,Ut,ye,Kt,Ve.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,Ae,we,Ve.width,Ve.height,ye,Ve.data):H.texSubImage2D(H.TEXTURE_2D,Rt,Ae,we,Nt,Ut,ye,Kt,Ve);H.pixelStorei(H.UNPACK_ROW_LENGTH,Me),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Sn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ze),H.pixelStorei(H.UNPACK_SKIP_ROWS,zn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ca),Rt===0&&K.generateMipmaps&&H.generateMipmap(Je),Tt.unbindTexture()},this.copyTextureToTexture3D=function(D,K,ct=null,ft=null,$=0){return D.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ft=arguments[1]||null,D=arguments[2],K=arguments[3],$=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,K,ct,ft,$)},this.initRenderTarget=function(D){Xt.get(D).__webglFramebuffer===void 0&&I.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),Tt.unbindTexture()},this.resetState=function(){N=0,P=0,B=null,Tt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const Hy={type:"change"},hm={type:"start"},NS={type:"end"},Rc=new Ul,Gy=new os,n2=Math.cos(70*zc.DEG2RAD),mn=new et,ti=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},np=1e-6;class i2 extends vb{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new et,this.cursor=new et,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oo.ROTATE,MIDDLE:oo.DOLLY,RIGHT:oo.PAN},this.touches={ONE:no.ROTATE,TWO:no.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new et,this._lastQuaternion=new Js,this._lastTargetPosition=new et,this._quat=new Js().setFromUnitVectors(e.up,new et(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new py,this._sphericalDelta=new py,this._scale=1,this._panOffset=new et,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new et,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s2.bind(this),this._onPointerDown=a2.bind(this),this._onPointerUp=r2.bind(this),this._onContextMenu=d2.bind(this),this._onMouseWheel=u2.bind(this),this._onKeyDown=c2.bind(this),this._onTouchStart=f2.bind(this),this._onTouchMove=h2.bind(this),this._onMouseDown=o2.bind(this),this._onMouseMove=l2.bind(this),this._interceptControlDown=p2.bind(this),this._interceptControlUp=m2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hy),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new et(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new et(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Rc.origin.copy(this.object.position),Rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rc.direction))<n2?this.object.lookAt(this.target):(Gy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rc.intersectPlane(Gy,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>np||8*(1-this._lastQuaternion.dot(this.object.quaternion))>np||this._lastTargetPosition.distanceToSquared(this.target)>np?(this.dispatchEvent(Hy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;mn.copy(l).sub(this.target);let f=mn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new le,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function a2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function s2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function r2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(NS),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function o2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case oo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case oo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(hm)}function l2(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function u2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(hm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(NS))}function c2(o){this.enabled!==!1&&this._handleKeyDown(o)}function f2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case no.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case no.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case no.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case no.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(hm)}function h2(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function d2(o){this.enabled!==!1&&o.preventDefault()}function p2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function m2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const g2=[[[-168,65],[-162,70],[-140,70],[-125,71],[-110,69],[-95,69],[-82,65],[-78,53],[-64,60],[-55,52],[-66,44],[-70,42],[-75,35],[-81,25],[-84,30],[-90,29],[-97,26],[-96,19],[-88,21],[-83,10],[-78,8],[-82,9],[-88,13],[-95,16],[-105,20],[-112,29],[-117,32],[-124,40],[-125,49],[-135,58],[-150,60],[-165,55]],[[-52,60],[-42,60],[-20,70],[-18,78],[-32,83],[-56,82],[-70,76],[-56,68]],[[-78,9],[-68,11],[-60,8],[-50,1],[-35,-6],[-38,-14],[-42,-23],[-53,-34],[-65,-43],[-68,-55],[-74,-52],[-73,-40],[-71,-18],[-81,-5],[-79,2]],[[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[5,61],[12,66],[20,70],[30,70],[40,67],[58,69],[60,55],[45,47],[40,42],[29,41],[23,37],[18,40],[12,44],[6,43],[0,38],[-5,36]],[[-6,50],[2,51],[1,55],[-2,58],[-6,57],[-5,54],[-9,52]],[[-17,15],[-16,21],[-10,31],[-5,35],[10,37],[12,33],[25,32],[33,31],[43,12],[51,12],[49,4],[41,-4],[40,-15],[35,-24],[28,-33],[18,-34],[15,-24],[12,-12],[9,4],[2,6],[-8,5],[-14,10]],[[44,-25],[47,-25],[50,-13],[48,-13],[44,-20]],[[26,41],[38,41],[45,47],[60,55],[58,69],[72,72],[102,76],[130,72],[158,70],[178,66],[164,58],[142,55],[136,44],[129,36],[124,40],[120,38],[122,31],[116,23],[108,21],[109,12],[104,10],[100,14],[102,2],[104,2],[98,16],[90,22],[85,19],[77,8],[72,19],[68,24],[57,26],[51,29],[48,29],[59,22],[52,15],[43,13],[35,30],[36,36],[28,36]],[[130,31],[133,34],[139,35],[142,39],[145,44],[141,44],[138,38],[132,34]],[[96,5],[105,-6],[115,-8],[114,-7],[104,-4],[95,5]],[[109,1],[118,5],[118,-3],[110,-3]],[[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[146,-18],[153,-27],[150,-37],[140,-38],[130,-32],[115,-34],[113,-26]],[[167,-46],[172,-42],[178,-37],[175,-36],[170,-43]],[[-180,-72],[-150,-74],[-120,-73],[-90,-72],[-60,-65],[-40,-72],[0,-70],[45,-69],[90,-67],[135,-67],[170,-72],[180,-72],[180,-90],[-180,-90]]];function ip(o,e,i,s){return[(o+180)/360*i,(90-e)/180*s]}function _2(){const i=document.createElement("canvas");i.width=1024,i.height=512;const s=i.getContext("2d");s.fillStyle="#0c131d",s.fillRect(0,0,1024,512),s.strokeStyle="rgba(130, 160, 195, 0.12)",s.lineWidth=1;for(let f=-150;f<=180;f+=30){const[h]=ip(f,0,1024,512);s.beginPath(),s.moveTo(h,0),s.lineTo(h,512),s.stroke()}for(let f=-60;f<=60;f+=30){const[,h]=ip(0,f,1024,512);s.strokeStyle=f===0?"rgba(130, 160, 195, 0.24)":"rgba(130, 160, 195, 0.12)",s.beginPath(),s.moveTo(0,h),s.lineTo(1024,h),s.stroke()}s.fillStyle="#182433",s.strokeStyle="#364d68",s.lineWidth=1.25,s.lineJoin="round";for(const f of g2)s.beginPath(),f.forEach(([h,d],p)=>{const[g,v]=ip(h,d,1024,512);p===0?s.moveTo(g,v):s.lineTo(g,v)}),s.closePath(),s.fill(),s.stroke();const l=new cb(i);return l.colorSpace=hi,l.anisotropy=4,l.needsUpdate=!0,l}const Wp=1.5,dm=.25,pm=30,LS=.25,Vy=18,v2=.08,so=Math.PI/180,OS=[{name:"Plane A",inclinationDeg:52,raanDeg:0,radius:2.15,speed:.16},{name:"Plane B",inclinationDeg:52,raanDeg:120,radius:2.28,speed:.145},{name:"Plane C",inclinationDeg:80,raanDeg:240,radius:2.41,speed:.13}],y2=["Relay","Earth Obs","Nav Sync","Comms","Earth Obs","Relay","Comms","Nav Sync","Weather","Relay","Earth Obs","Comms"],S2=[90,86,96,84,28,86,79,88,85,89,82,87],x2=[84,88,94,82,26,80,76,85,82,86,83,79],Al=OS.flatMap((o,e)=>Array.from({length:4},(i,s)=>{const l=e*4+s+1,f=`SAT-${String(l).padStart(2,"0")}`,h=s/4*Math.PI*2+e*.45;return{id:f,kind:"satellite",planeIndex:e,planeName:o.name,inclinationDeg:o.inclinationDeg,raanDeg:o.raanDeg,radius:o.radius,speed:o.speed,initialPhase:h,mission:y2[l-1],baseFuel:S2[l-1],baseBattery:x2[l-1]}}));function mm(o,e,i,s){const l=o*Math.cos(e),f=o*Math.sin(e),h=-f*Math.sin(i),d=f*Math.cos(i),p=Math.cos(s),g=Math.sin(s);return{x:l*p+d*g,y:h,z:-l*g+d*p}}function M2(o,e,i,s,l){const f=-o*Math.sin(e)*i,h=o*Math.cos(e)*i,d=-h*Math.sin(s),p=h*Math.cos(s),g=Math.cos(l),v=Math.sin(l);return{x:f*g+p*v,y:d,z:-f*v+p*g}}function E2(){const o=Al.find(x=>x.id==="SAT-07"),e=o.initialPhase+o.speed*Vy,i=mm(o.radius,e,o.inclinationDeg*so,o.raanDeg*so),s=1/Math.hypot(i.x,i.y,i.z),l=i.x*s,f=i.y*s,h=i.z*s,d=88,p=d*so,g=Math.asin(-f/Math.sin(p)),v=Math.cos(g),m=Math.sin(g)*Math.cos(p),M=Math.atan2(l*m-h*v,l*v+h*m)/so,E=-.24,A=g-E*Vy;return{id:"DEB-01",kind:"debris",inclinationDeg:d,raanDeg:M,radius:o.radius+v2,speed:E,initialPhase:A,scriptedTarget:"SAT-07"}}const Rl=[E2(),{id:"DEB-02",kind:"debris",inclinationDeg:38,raanDeg:45,radius:2.85,speed:-.12,initialPhase:.4},{id:"DEB-03",kind:"debris",inclinationDeg:66,raanDeg:165,radius:2.98,speed:.11,initialPhase:1.9},{id:"DEB-04",kind:"debris",inclinationDeg:28,raanDeg:280,radius:3.12,speed:-.1,initialPhase:3.1},{id:"DEB-05",kind:"debris",inclinationDeg:86,raanDeg:95,radius:3.25,speed:.095,initialPhase:4.5},{id:"DEB-06",kind:"debris",inclinationDeg:44,raanDeg:210,radius:2.74,speed:-.135,initialPhase:5.4}];function jp(o,e){return Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z)}function Zs(o,e){const i=o.initialPhase+e*o.speed,s=o.inclinationDeg*so,l=o.raanDeg*so;return{position:mm(o.radius,i,s,l),velocity:M2(o.radius,i,o.speed,s,l)}}function Xy(o){return Math.max(0,Math.min(100,Math.round(o)))}function PS(o,e){return e?{...o,radius:o.radius+(e.radiusDelta??0),initialPhase:o.initialPhase+(e.phaseDelta??0),speed:o.speed+(e.speedDelta??0),inclinationDeg:o.inclinationDeg+(e.inclinationDeltaDeg??0),raanDeg:o.raanDeg+(e.raanDeltaDeg??0)}:o}function gm(o=null){return o?Al.map(e=>{const i=o instanceof Map?o.get(e.id):o[e.id];return i?PS(e,i):e}):Al}function T2(o,e){return o?o instanceof Map?o.get(e)??0:o[e]??0:0}function IS(o,e={}){const i=e.threshold??dm,s=e.lookAheadSeconds??pm,l=e.stepSeconds??LS,f=gm(e.orbitOverrides),h=[];for(const d of f)for(const p of Rl){let g=1/0,v=0;for(let m=0;m<=s+1e-9;m+=l){const S=o+m,M=Zs(d,S).position,E=Zs(p,S).position,A=jp(M,E);A<g&&(g=A,v=m)}g<=i&&h.push({satelliteId:d.id,debrisId:p.id,distance:g,timeToClosestApproach:v,tcaTime:o+v,threshold:i})}return h.sort((d,p)=>d.distance-p.distance),h}function ro(o,e={}){const i=IS(o,e),s=new Set(i.map(p=>p.satelliteId)),l=new Set(i.map(p=>p.debrisId)),h=gm(e.orbitOverrides).map(p=>{const{position:g,velocity:v}=Zs(p,o),m=Xy(p.baseBattery+Math.sin(o*.12+p.initialPhase)*6),S=Xy(p.baseFuel-T2(e.fuelDeductions,p.id));return{id:p.id,planeIndex:p.planeIndex,planeName:p.planeName,inclinationDeg:p.inclinationDeg,raanDeg:p.raanDeg,radius:p.radius,speed:p.speed,position:g,velocity:v,fuel:S,battery:m,mission:p.mission,status:s.has(p.id)?"Alert":"Nominal"}}),d=Rl.map(p=>{const{position:g,velocity:v}=Zs(p,o);return{id:p.id,inclinationDeg:p.inclinationDeg,raanDeg:p.raanDeg,radius:p.radius,speed:p.speed,position:g,velocity:v,threatened:l.has(p.id)}});return{simTime:o,threshold:e.threshold??dm,lookAheadSeconds:e.lookAheadSeconds??pm,satellites:h,debris:d,alerts:i}}const b2=new Set(["SAT-01","SAT-02","SAT-03","SAT-04","SAT-05","SAT-06"]),A2=new Set(["SAT-07","SAT-08","SAT-09","SAT-10","SAT-11","SAT-12"]);function ds(o){return b2.has(o)?"A":A2.has(o)?"B":null}function R2(){let o=!1;const e=[];function i(p){o=!!p}function s(){return o}function l(p,g){return p===g||p==="VALIDATOR"||g==="VALIDATOR"||!o?!0:ds(p)===ds(g)}function f(p,g,v){const m=[],S=[],M=p.to==="ALL"?g.filter(E=>E!==p.from):[p.to];for(const E of M)l(p.from,E)?(m.push(E),v(E,p)):S.push(E);return S.length>0&&e.push({time:p.time,type:p.type,from:p.from,blocked:S.slice()}),{delivered:m,blocked:S}}function h(){return e.slice()}function d(){o=!1,e.length=0}return{setPartitioned:i,isPartitioned:s,canCommunicate:l,send:f,getBlockedLog:h,reset:d}}function C2(o,e){const i=[],s=o.filter(h=>ds(h)==="A").sort(),l=o.filter(h=>ds(h)==="B").sort(),f=(h,d)=>{for(let p=0;p<h.length;p++)i.push({from:h[p],to:h[(p+1)%h.length],group:d})};return e?(f(s,"A"),f(l,"B")):(f(s,"ALL"),f(l,"ALL"),s.length>0&&l.length>0&&(i.push({from:s[0],to:l[0],group:"BRIDGE"}),i.push({from:s[2],to:l[2],group:"BRIDGE"}),i.push({from:s[4],to:l[4],group:"BRIDGE"}))),i}const ky=3887465,Yy=8171744,qy=14258237,Wy=13884904,w2=16777215,D2=14258237,Cc=9082275,U2=14718528,N2=4549521,L2=6067399,O2=11043413;function jy(o,e,i,s,l){const f=zc.degToRad(e),h=zc.degToRad(i),d=128,p=[];for(let m=0;m<d;m++){const S=m/d*Math.PI*2,M=mm(o,S,f,h);p.push(new et(M.x,M.y,M.z))}const g=new jn().setFromPoints(p),v=new om({color:s,transparent:!0,opacity:l});return new lb(g,v)}function P2(){const o=new io,e=[],i=[],s=[],l=new Map,f=new Map,h=new lm(.052,0),d=new cm(.038,0),p=new bl(.18,12,12),g=new fo({transparent:!0,opacity:0,depthWrite:!1}),v=new um(.095,.115,24),m=new fo({color:Yy,side:Oi,transparent:!0,opacity:.9}),S=new Pn(v,m);S.visible=!1,o.add(S);const M=new fo({color:qy,side:Oi,transparent:!0,opacity:.9}),E=new Pn(v,M);E.visible=!1,o.add(E);const A=new Pn(v,M);A.scale.setScalar(.85),A.visible=!1,o.add(A),OS.forEach(J=>{const at=jy(J.radius,J.inclinationDeg,J.raanDeg,ky,.6);o.add(at),e.push(at)}),Rl.forEach(J=>{const at=jy(J.radius,J.inclinationDeg,J.raanDeg,Cc,.16);o.add(at),i.push({id:J.id,line:at})}),Al.forEach(J=>{const at=new io,gt=new kp({color:Wy,roughness:.35,metalness:.45}),dt=new Pn(h,gt);at.add(dt);const k=new Pn(p,g);k.userData.satelliteId=J.id,at.add(k),o.add(at),s.push(k),l.set(J.id,{config:J,anchor:at,marker:dt,material:gt})}),Rl.forEach(J=>{const at=new kp({color:Cc,roughness:.55,metalness:.25}),gt=new Pn(d,at);o.add(gt),f.set(J.id,{marker:gt,material:at})});const x=Al.map(J=>J.id),y=24,L=new Float32Array(y*6),O=new Float32Array(y*6),w=new jn;w.setAttribute("position",new di(L,3)),w.setAttribute("color",new di(O,3));const V=new om({vertexColors:!0,transparent:!0,opacity:.38}),N=new ob(w,V);o.add(N);const P=new Re;let B=null;function U(J){B=J,S.visible=B!==null}function C(J,at,gt=!1){let dt=-1,k=null,it=null;for(const vt of J.satellites){const At=l.get(vt.id);if(!At)continue;const T=vt.id===B,F=vt.status==="Alert";T&&(dt=vt.planeIndex),F&&!k&&(k=vt),At.anchor.position.set(vt.position.x,vt.position.y,vt.position.z),At.marker.rotation.y=J.simTime*.4,At.marker.scale.setScalar(T?1.45:F?1.25:1),T?(At.material.color.setHex(w2),S.position.copy(At.anchor.position),S.quaternion.copy(at.quaternion)):F?At.material.color.setHex(D2):At.material.color.setHex(Wy)}e.forEach((vt,At)=>{const T=At===dt;vt.material.color.setHex(T?Yy:ky),vt.material.opacity=T?.92:dt===-1?.6:.35});for(const vt of J.debris){const At=f.get(vt.id);At&&(vt.threatened&&!it&&(it=vt),At.marker.position.set(vt.position.x,vt.position.y,vt.position.z),At.marker.rotation.x=J.simTime*.65,At.marker.rotation.y=J.simTime*.45,At.marker.scale.setScalar(vt.threatened?1.45:1),At.material.color.setHex(vt.threatened?U2:Cc))}i.forEach(({id:vt,line:At})=>{const T=J.debris.find(ht=>ht.id===vt),F=!!(T!=null&&T.threatened);At.material.color.setHex(F?qy:Cc),At.material.opacity=F?.55:.14}),k?(E.visible=!0,E.position.set(k.position.x,k.position.y,k.position.z),E.quaternion.copy(at.quaternion)):E.visible=!1,it?(A.visible=!0,A.position.set(it.position.x,it.position.y,it.position.z),A.quaternion.copy(at.quaternion)):A.visible=!1;const Z=C2(x,gt),tt=w.getAttribute("position"),Q=w.getAttribute("color"),ut=Math.min(Z.length,y);for(let vt=0;vt<ut;vt++){const At=Z[vt],T=l.get(At.from),F=l.get(At.to);if(!T||!F)continue;tt.setXYZ(vt*2,T.anchor.position.x,T.anchor.position.y,T.anchor.position.z),tt.setXYZ(vt*2+1,F.anchor.position.x,F.anchor.position.y,F.anchor.position.z);const ht=gt?At.group==="A"?L2:O2:N2;P.setHex(ht),Q.setXYZ(vt*2,P.r,P.g,P.b),Q.setXYZ(vt*2+1,P.r,P.g,P.b)}w.setDrawRange(0,ut*2),tt.needsUpdate=!0,Q.needsUpdate=!0}function G(){h.dispose(),d.dispose(),p.dispose(),g.dispose(),v.dispose(),m.dispose(),M.dispose(),w.dispose(),V.dispose(),e.forEach(J=>{J.geometry.dispose(),J.material.dispose()}),i.forEach(({line:J})=>{J.geometry.dispose(),J.material.dispose()}),l.forEach(J=>J.material.dispose()),f.forEach(J=>J.material.dispose())}return{group:o,hitTargets:s,setSelected:U,applySnapshot:C,dispose:G}}function I2({selectedId:o,isPlaying:e,resetToken:i,simOverrides:s,partitioned:l,onSelect:f,onSnapshot:h}){const d=Oe.useRef(null),p=Oe.useRef(null),g=Oe.useRef(e),v=Oe.useRef(s),m=Oe.useRef(!!l),S=Oe.useRef(0),M=Oe.useRef(-1/0),E=Oe.useRef(f),A=Oe.useRef(h);return Oe.useEffect(()=>{E.current=f},[f]),Oe.useEffect(()=>{A.current=h},[h]),Oe.useEffect(()=>{g.current=e},[e]),Oe.useEffect(()=>{v.current=s},[s]),Oe.useEffect(()=>{m.current=!!l},[l]),Oe.useEffect(()=>{var x;(x=p.current)==null||x.setSelected(o)},[o]),Oe.useEffect(()=>{var x;S.current=0,M.current=-1/0,(x=A.current)==null||x.call(A,ro(0))},[i]),Oe.useEffect(()=>{const x=d.current;if(!x)return;const y=new ab;y.background=new Re(461327);const L=x.clientWidth||window.innerWidth,O=x.clientHeight||window.innerHeight,w=new Ti(42,L/O,.1,100),V=L<O;w.position.set(V?5.8:4.6,V?3.3:2.7,V?6.4:5);const N=new e2({antialias:!0,powerPreference:"high-performance"});N.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),N.setSize(L,O),N.toneMapping=tS,N.toneMappingExposure=1.05,x.appendChild(N.domElement);const P=new i2(w,N.domElement);P.enableDamping=!0,P.dampingFactor=.06,P.enablePan=!1,P.rotateSpeed=.6,P.zoomSpeed=.85,P.minDistance=2.6,P.maxDistance=12;const B=new mb(9413822,.85);y.add(B);const U=new fy(15791352,1.85);U.position.set(6,4,5),y.add(U);const C=new fy(6258590,.65);C.position.set(-5,-2,-5),y.add(C);const G=260,J=new Float32Array(G*3);for(let Lt=0;Lt<G;Lt++){const Tt=24+Math.random()*18,ie=Math.random()*Math.PI*2,Xt=Math.acos(2*Math.random()-1);J[Lt*3]=Tt*Math.sin(Xt)*Math.cos(ie),J[Lt*3+1]=Tt*Math.cos(Xt),J[Lt*3+2]=Tt*Math.sin(Xt)*Math.sin(ie)}const at=new jn;at.setAttribute("position",new di(J,3));const gt=new ES({color:8097443,size:.06,sizeAttenuation:!0,transparent:!0,opacity:.5}),dt=new ub(at,gt);y.add(dt);const k=_2(),it=new bl(Wp,64,48),Z=new kp({map:k,roughness:.9,metalness:.05}),tt=new Pn(it,Z);tt.rotation.z=zc.degToRad(23.4),y.add(tt);const Q=new bl(Wp*1.004,48,32),ut=new fo({color:4547458,wireframe:!1,transparent:!0,opacity:.06,depthWrite:!1}),vt=new Pn(Q,ut);tt.add(vt);const At=P2();p.current=At,y.add(At.group);const T=new _b,F=new le;let ht=0,rt=0;function St(Lt){const Tt=N.domElement.getBoundingClientRect();F.x=(Lt.clientX-Tt.left)/Tt.width*2-1,F.y=-((Lt.clientY-Tt.top)/Tt.height)*2+1}function It(Lt){St(Lt),T.setFromCamera(F,w);const Tt=T.intersectObjects(At.hitTargets,!1);return Tt.length>0?Tt[0].object.userData.satelliteId:null}function Ct(Lt){ht=Lt.clientX,rt=Lt.clientY}function bt(Lt){var ie;Math.hypot(Lt.clientX-ht,Lt.clientY-rt)>6||(ie=E.current)==null||ie.call(E,It(Lt))}function wt(Lt){if(Lt.pointerType==="touch")return;const Tt=It(Lt);N.domElement.style.cursor=Tt?"pointer":"grab"}N.domElement.style.cursor="grab",N.domElement.addEventListener("pointerdown",Ct),N.domElement.addEventListener("pointerup",bt),N.domElement.addEventListener("pointermove",wt);const Jt=new ResizeObserver(Lt=>{const Tt=Lt[0];if(!Tt)return;const ie=Tt.contentRect.width,Xt=Tt.contentRect.height;ie===0||Xt===0||(w.aspect=ie/Xt,w.updateProjectionMatrix(),N.setSize(ie,Xt))});Jt.observe(x);let H=0,en=performance.now();function se(Lt){var I;H=requestAnimationFrame(se);const Tt=Math.min((Lt-en)/1e3,.1);en=Lt,g.current&&(S.current+=Tt);const ie=S.current,Xt=ro(ie,v.current);tt.rotation.y=ie*.035,At.applySnapshot(Xt,w,m.current),Lt-M.current>=100&&(M.current=Lt,(I=A.current)==null||I.call(A,Xt)),P.update(),N.render(y,w)}return H=requestAnimationFrame(se),()=>{cancelAnimationFrame(H),Jt.disconnect(),N.domElement.removeEventListener("pointerdown",Ct),N.domElement.removeEventListener("pointerup",bt),N.domElement.removeEventListener("pointermove",wt),P.dispose(),At.dispose(),at.dispose(),gt.dispose(),it.dispose(),Z.dispose(),k.dispose(),Q.dispose(),ut.dispose(),N.dispose(),N.domElement.parentNode===x&&x.removeChild(N.domElement),p.current=null}},[]),kt.jsx("div",{ref:d,className:"scene-container","aria-label":"Interactive 3D Earth and simulated satellite constellation"})}const z2=20,B2=Wp+.25,F2=.08,H2=6;function G2(o){return[{id:"MN-01",satelliteId:o,label:"Altitude raise (+0.12 u)",delta:{radiusDelta:.12},fuelCost:6},{id:"MN-02",satelliteId:o,label:"Altitude lower (-0.28 u)",delta:{radiusDelta:-.28},fuelCost:10},{id:"MN-03",satelliteId:o,label:"Altitude raise (+0.34 u)",delta:{radiusDelta:.34},fuelCost:14}]}function V2(o,e,i,s={}){const l=s.threshold??dm,f=!!s.partitioned,h=f?s.extraSafetyMargin??F2:0,d=l+h,p=s.lookAheadSeconds??pm,g=s.stepSeconds??LS,v=s.minFuelReserve??z2,m=s.minOrbitRadius??B2,S=s.maxPeerDataAge??H2,M=s.peerKnowledge??null,E=gm(s.orbitOverrides),A=E.find(N=>N.id===o);if(!A)return{approved:!1,manoeuvreId:e.id,reason:`Unknown satellite ${o}`,minDistance:0,closestObjectId:null,fuelAfter:0};if(f&&M)for(const N of E){if(N.id===o)continue;const P=M instanceof Map?M.get(N.id):M[N.id];if(!P)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: missing peer data for ${N.id} during partition`,minDistance:null,closestObjectId:N.id,fuelAfter:null,stale:!0};const B=i-P.timestamp;if(B>S)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: stale peer data for ${N.id} (age ${B.toFixed(1)}s > ${S.toFixed(1)}s limit)`,minDistance:null,closestObjectId:N.id,fuelAfter:null,stale:!0}}const x=typeof s.currentFuel=="number"?s.currentFuel:A.baseFuel,y=Math.round(x-e.fuelCost);if(y<v)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: fuel after burn ${y}% < ${v}% reserve`,minDistance:null,closestObjectId:null,fuelAfter:y};const L=PS(A,e.delta);if(L.radius<m)return{approved:!1,manoeuvreId:e.id,reason:`Rejected: orbit radius ${L.radius.toFixed(2)} u < ${m.toFixed(2)} u floor`,minDistance:null,closestObjectId:null,fuelAfter:y};let O=1/0,w=null,V=0;for(let N=0;N<=p+1e-9;N+=g){const P=i+N,B=Zs(L,P).position;for(const U of Rl){const C=jp(B,Zs(U,P).position);C<O&&(O=C,w=U.id,V=N)}for(const U of E){if(U.id===o)continue;const C=jp(B,Zs(U,P).position);C<O&&(O=C,w=U.id,V=N)}}return O<=d?{approved:!1,manoeuvreId:e.id,reason:`Rejected: ${O.toFixed(3)} u ≤ ${d.toFixed(2)} u vs ${w} at T+${(i+V).toFixed(1)}s`,minDistance:O,closestObjectId:w,tcaOffset:V,fuelAfter:y}:{approved:!0,manoeuvreId:e.id,reason:`Approved: min ${O.toFixed(3)} u > ${d.toFixed(2)} u vs ${w}; fuel after ${y}% ≥ ${v}%`,minDistance:O,closestObjectId:w,tcaOffset:V,fuelAfter:y}}const X2=4,k2=1,zS=4,Gc=40,Vc=35,Y2=35,q2=[{id:"OBS-01",name:"Coastal Flood Watch",priority:"High",ownerId:"SAT-07",preferredInclinationDeg:52},{id:"OBS-02",name:"Polar Ice Survey",priority:"Medium",ownerId:"SAT-02",preferredInclinationDeg:52},{id:"OBS-03",name:"Thermal Grid Check",priority:"Low",ownerId:"SAT-11",preferredInclinationDeg:80}];function W2(o,e){let i=null;const s=[],l=new Set(e),f=new Map;return{id:o,group:ds(o),updateState(h){i=h?{id:h.id,planeName:h.planeName,inclinationDeg:h.inclinationDeg,fuel:h.fuel,battery:h.battery,status:h.status}:null},getOwnState(){return i},recordPeerState(h,d,p){f.set(h,{state:{...d},timestamp:p})},getPeerKnowledge(){return new Map(f)},getAssignedMissions(){return Array.from(l)},receiveMessage(h){s.push(h)},getInbox(){return s.slice()},evaluateAnnouncement(h){if(!i)return{type:"REJECT",reason:"Own state unavailable"};if(i.status==="Alert")return{type:"REJECT",reason:"Satellite currently threatened"};const d=i.fuel<Gc,p=i.battery<Vc;if(d||p){const E=[];return d&&E.push(`fuel ${i.fuel}% < ${Gc}%`),p&&E.push(`battery ${i.battery}% < ${Vc}%`),{type:"REJECT",reason:`Low resources (${E.join(", ")})`}}const g=Math.abs(i.inclinationDeg-h.preferredInclinationDeg);if(g>Y2)return{type:"REJECT",reason:`Inclination ${i.inclinationDeg}° cannot cover target (${h.preferredInclinationDeg}°)`};const v=l.size,m=Math.max(0,1-g/45),S=.35*(i.fuel/100)+.35*(i.battery/100)+.2*m-.25*v,M=Number(S.toFixed(4));return{type:"BID",score:M,fuel:i.fuel,battery:i.battery,workload:v,coverage:Number(m.toFixed(2)),reason:`Score ${M.toFixed(2)} (fuel ${i.fuel}%, bat ${i.battery}%, load ${v}, cov ${Math.round(m*100)}%)`}},acceptAward(h){l.add(h)},releaseTask(h){l.delete(h)},reset(h){i=null,s.length=0,f.clear(),l.clear(),h.forEach(d=>l.add(d))}}}function Zy(o){return o.map(e=>({...e,version:1,leaseExpiresAt:zS,provisionalClaims:[]}))}function j2(o={}){const e=o.timeoutSeconds??X2,i=o.replyIntervalSeconds??.1,s=o.leaseDurationSeconds??zS,l=o.heartbeatIntervalSeconds??k2,f=o.missions??q2,h=o.proposeManoeuvres??G2,d=R2();let p=Zy(f);const g=new Map,v=[],m=new Set,S=[];let M={},E={},A=null,x=null,y=null,L=-1/0,O=0,w=0;function V(){for(const tt of p)for(const Q of g.values())Q.id===tt.ownerId?Q.acceptAward(tt.id):Q.releaseTask(tt.id)}function N(tt){if(!(g.size>0))for(const Q of tt){const ut=p.filter(vt=>vt.ownerId===Q.id).map(vt=>vt.id);g.set(Q.id,W2(Q.id,ut))}}function P(tt){const Q={id:++w,...tt};v.push(Q);const ut=Array.from(g.keys());return d.send(Q,ut,(vt,At)=>{var T;(T=g.get(vt))==null||T.receiveMessage(At)}),Q}function B(tt){if(tt-L<l-1e-9)return;L=tt;const Q=Array.from(g.keys());for(const ut of g.values()){const vt=ut.getOwnState();if(!vt)continue;const At={time:tt,type:"HEARTBEAT",from:ut.id,to:"ALL",state:vt};d.send(At,Q,(T,F)=>{var ht;(ht=g.get(T))==null||ht.recordPeerState(F.from,F.state,tt)}),ut.recordPeerState(ut.id,vt,tt);for(const T of p)T.ownerId===ut.id&&!d.isPartitioned()&&(T.leaseExpiresAt=tt+s)}}function U(tt){if(d.isPartitioned())for(const Q of p){if(tt<Q.leaseExpiresAt-1e-9)continue;const ut=ds(Q.ownerId),vt=ut==="A"?"B":"A";if(Q.provisionalClaims.some(rt=>rt.group===vt))continue;const At=Array.from(g.values()).filter(rt=>{if(ds(rt.id)!==vt)return!1;const St=rt.getOwnState();return St&&St.status!=="Alert"&&St.fuel>=Gc&&St.battery>=Vc}).sort((rt,St)=>rt.id.localeCompare(St.id));if(At.length===0)continue;const T=At[0],F=Q.version+1,ht=`Owner ${Q.ownerId} (Group ${ut}) unreachable past lease T+${Q.leaseExpiresAt.toFixed(1)}s; Group ${vt} provisional claim (v${F})`;Q.provisionalClaims.push({ownerId:T.id,group:vt,version:F,claimedAt:tt,reason:ht}),T.acceptAward(Q.id),P({time:tt,type:"PROVISIONAL_CLAIM",from:T.id,to:"ALL",taskId:Q.id,version:F,reason:ht}),P({time:tt,type:"CONFLICT",from:T.id,to:"ALL",taskId:Q.id,reason:`Dual ownership on ${Q.id}: ${Q.ownerId} (v${Q.version}) and ${T.id} (v${F})`})}}function C(tt){for(const Q of p){if(Q.provisionalClaims.length===0)continue;const ut=g.get(Q.ownerId),vt=ut==null?void 0:ut.getOwnState(),At=vt&&vt.status==="Nominal"&&vt.fuel>=Gc&&vt.battery>=Vc,T=[{ownerId:Q.ownerId,version:Q.version,isOriginal:!0},...Q.provisionalClaims.map(St=>({ownerId:St.ownerId,version:St.version,isOriginal:!1}))];let F,ht;At?(F=T[0],ht=`original healthy owner ${F.ownerId} kept ${Q.id}`):(T.sort((St,It)=>It.version!==St.version?It.version-St.version:St.ownerId.localeCompare(It.ownerId)),F=T[0],ht=`highest version v${F.version}, tie-break lowest ID → ${F.ownerId}`);const rt=Math.max(...T.map(St=>St.version));Q.previousOwnerId=Q.ownerId!==F.ownerId?Q.ownerId:Q.previousOwnerId,Q.ownerId=F.ownerId,Q.version=rt+1,Q.leaseExpiresAt=tt+s,Q.provisionalClaims=[],V(),P({time:tt,type:"RECONCILED",from:F.ownerId,to:"ALL",taskId:Q.id,version:Q.version,reason:`Resolved ${Q.id} (${ht}; now v${Q.version})`})}}function G(tt=O){if(d.isPartitioned())return it();d.setPartitioned(!0);for(const Q of p)Q.leaseExpiresAt=tt+s;return P({time:tt,type:"PARTITION",from:"BUS",to:"ALL",reason:"Communication link lost — split into Group A (SAT-01–06) and Group B (SAT-07–12)"}),it()}function J(tt=O){return d.isPartitioned()&&(d.setPartitioned(!1),P({time:tt,type:"RECONNECT",from:"BUS",to:"ALL",reason:"Communication link restored — reconciling mission ownership"}),C(tt),L=-1/0,B(tt)),it()}function at(tt,Q,ut,vt){const At=vt.satellites.find(wt=>wt.id===tt),T=At?At.fuel:void 0,F=h(tt),ht=[];for(const wt of F){P({time:ut,incidentId:Q,type:"PROPOSE",from:tt,to:"VALIDATOR",manoeuvreId:wt.id,reason:`${wt.id} ${wt.label} (fuel cost ${wt.fuelCost}%, simplified simulated)`});const Jt=g.get(tt),H=V2(tt,wt,ut,{orbitOverrides:M,currentFuel:T,partitioned:d.isPartitioned(),peerKnowledge:Jt?Jt.getPeerKnowledge():null});ht.push({candidate:wt,verdict:H}),P({time:ut,incidentId:Q,type:H.approved?"APPROVED":"REJECTED",from:"VALIDATOR",to:tt,manoeuvreId:wt.id,reason:`${wt.id} ${H.reason}`})}const rt=ht.filter(wt=>wt.verdict.approved).sort((wt,Jt)=>wt.candidate.fuelCost-Jt.candidate.fuelCost);if(rt.length===0){A={incidentId:Q,satelliteId:tt,status:"NO_SAFE_MANOEUVRE",selected:null,fuelDeducted:0,threatCleared:!1,evaluations:ht,reason:"No safe manoeuvre — orbit unchanged"},P({time:ut,incidentId:Q,type:"NO_SAFE_MANOEUVRE",from:"VALIDATOR",to:"ALL",reason:A.reason});return}const{candidate:St,verdict:It}=rt[0];M={...M,[tt]:St.delta},E={...E,[tt]:(E[tt]??0)+St.fuelCost},P({time:ut,incidentId:Q,type:"APPLIED",from:tt,to:"ALL",manoeuvreId:St.id,reason:`Applied ${St.id} ${St.label}; fuel deducted ${St.fuelCost}% (simplified simulated)`});const bt=!IS(ut,{orbitOverrides:M}).some(wt=>wt.satelliteId===tt);A={incidentId:Q,satelliteId:tt,status:"APPLIED",selected:St,verdict:It,fuelDeducted:St.fuelCost,threatCleared:bt,evaluations:ht,reason:bt?`Threat cleared after ${St.id} (min ${It.minDistance.toFixed(3)} u)`:`Threat remains after ${St.id}`},P({time:ut,incidentId:Q,type:bt?"THREAT_CLEARED":"NO_SAFE_MANOEUVRE",from:"VALIDATOR",to:"ALL",manoeuvreId:St.id,reason:A.reason})}function gt(tt,Q){if(!x)return;const ut=x,vt=g.get(ut.initiatorId),At=ut.bids.slice().sort((T,F)=>F.score!==T.score?F.score-T.score:T.from.localeCompare(F.from));if(At.length===0)ut.status="NO_BIDDER",ut.closedAt=tt,ut.reason="No eligible bids received before timeout",P({time:tt,incidentId:ut.incidentId,type:"NO_BIDDER",from:ut.initiatorId,to:"ALL",taskId:ut.taskId,reason:ut.reason});else{const T=At[0];ut.status="AWARDED",ut.winnerId=T.from,ut.winningScore=T.score,ut.closedAt=tt,ut.reason=`Highest bid ${T.score.toFixed(2)} (${T.reason})`,P({time:tt,incidentId:ut.incidentId,type:"AWARD",from:ut.initiatorId,to:T.from,taskId:ut.taskId,score:T.score,reason:`Awarded ${ut.taskId} to ${T.from} (score ${T.score.toFixed(2)})`});const F=g.get(T.from);F&&F.acceptAward(ut.taskId),vt&&vt.releaseTask(ut.taskId);const ht=p.find(rt=>rt.id===ut.taskId);ht&&(ht.ownerId=T.from,ht.previousOwnerId=ut.initiatorId,ht.version+=1,ht.leaseExpiresAt=tt+s),V(),P({time:tt,incidentId:ut.incidentId,type:"CONFIRM",from:T.from,to:ut.initiatorId,taskId:ut.taskId,reason:`Accepted ${ut.taskId} (${ut.taskName}, ${ut.priority} priority)`}),Q&&at(ut.initiatorId,ut.incidentId,tt,Q)}y={...ut,bids:ut.bids.slice(),rejections:ut.rejections.slice()},x=null}function dt(tt){N(tt.satellites);for(const ut of tt.satellites){const vt=g.get(ut.id);vt&&vt.updateState(ut)}const Q=tt.simTime;if(O=Q,B(Q),U(Q),!x)for(const ut of tt.alerts){if(ut.satelliteId!=="SAT-07")continue;const vt=`${ut.satelliteId}:${ut.debrisId}:${Math.round(ut.tcaTime)}`;if(m.has(vt))continue;const At=g.get(ut.satelliteId),T=At?At.getAssignedMissions():[];if(T.length===0)continue;const F={High:3,Medium:2,Low:1},rt=T.map(Ct=>p.find(bt=>bt.id===Ct)).filter(Boolean).sort((Ct,bt)=>(F[bt.priority]??0)-(F[Ct.priority]??0))[0];if(!rt)continue;m.add(vt);const St=P({time:Q,incidentId:vt,type:"ANNOUNCE",from:ut.satelliteId,to:"ALL",taskId:rt.id,taskName:rt.name,priority:rt.priority,preferredInclinationDeg:rt.preferredInclinationDeg,reason:`Threat ${ut.debrisId} (min ${ut.distance.toFixed(3)} u, TCA ${ut.timeToClosestApproach.toFixed(1)}s); requesting handover`}),It=Array.from(g.values()).filter(Ct=>Ct.id!==ut.satelliteId).sort((Ct,bt)=>Ct.id.localeCompare(bt.id));x={incidentId:vt,initiatorId:ut.satelliteId,taskId:rt.id,taskName:rt.name,priority:rt.priority,startedAt:Q,deadline:Q+e,expectedReplies:It.length,receivedReplies:0,bids:[],rejections:[],status:"OPEN",winnerId:null,reason:"Awaiting peer bids"},It.forEach((Ct,bt)=>{const wt=Ct.evaluateAnnouncement(St),Jt=Q+(bt+1)*i;S.push({incidentId:vt,deliverAt:Jt,from:Ct.id,to:ut.satelliteId,taskId:rt.id,decision:wt})});break}if(x){for(let At=S.length-1;At>=0;At--){const T=S[At];if(T.incidentId===x.incidentId&&!(T.deliverAt>Q+1e-9))if(S.splice(At,1),x.receivedReplies+=1,T.decision.type==="BID"){const F=P({time:Q,incidentId:T.incidentId,type:"BID",from:T.from,to:T.to,taskId:T.taskId,score:T.decision.score,reason:T.decision.reason});x.bids.push(F)}else{const F=P({time:Q,incidentId:T.incidentId,type:"REJECT",from:T.from,to:T.to,taskId:T.taskId,reason:T.decision.reason});x.rejections.push(F)}}const ut=Q>=x.deadline-1e-9;if(x.receivedReplies>=x.expectedReplies||ut){for(let At=S.length-1;At>=0;At--)S[At].incidentId===x.incidentId&&S.splice(At,1);gt(Q,tt)}}return it()}function k(){return{orbitOverrides:{...M},fuelDeductions:{...E}}}function it(){return{partitioned:d.isPartitioned(),missions:p.map(tt=>({...tt,provisionalClaims:tt.provisionalClaims.map(Q=>({...Q}))})),messages:v.slice(),manoeuvre:A?{...A}:null,simOverrides:k(),negotiation:x?{...x,bids:x.bids.slice(),rejections:x.rejections.slice()}:y?{...y,bids:y.bids.slice(),rejections:y.rejections.slice()}:null}}function Z(){d.reset(),p=Zy(f),v.length=0,m.clear(),S.length=0,M={},E={},A=null,x=null,y=null,L=-1/0,O=0,w=0;for(const[tt,Q]of g.entries()){const ut=p.filter(vt=>vt.ownerId===tt).map(vt=>vt.id);Q.reset(ut)}return it()}return{step:dt,getState:it,getSimOverrides:k,disconnect:G,reconnect:J,isPartitioned:()=>d.isPartitioned(),reset:Z,agents:g,messageBus:d}}function Ky(o){return`${o.x.toFixed(2)}, ${o.y.toFixed(2)}, ${o.z.toFixed(2)}`}function Qy(o){return`T+${o.toFixed(1).padStart(5,"0")}s`}function Z2(){var V;const[o,e]=Oe.useState(null),[i,s]=Oe.useState(!0),[l,f]=Oe.useState(0),[h,d]=Oe.useState(()=>typeof window<"u"?window.innerWidth>640:!0),p=Oe.useRef(null);p.current||(p.current=j2());const[g,v]=Oe.useState(()=>ro(0)),[m,S]=Oe.useState(()=>p.current.step(ro(0))),M=Oe.useCallback(N=>{const P=p.current.step(N),B=P.simOverrides,U=Object.keys(B.orbitOverrides).length>0||Object.keys(B.fuelDeductions).length>0?ro(N.simTime,B):N;v(U),S(P)},[]),E=Oe.useCallback(()=>{const N=ro(0);p.current.reset(),v(N),S(p.current.step(N)),f(P=>P+1)},[]),A=Oe.useCallback(()=>{const N=p.current.isPartitioned()?p.current.reconnect(g.simTime):p.current.disconnect(g.simTime);S(N)},[g.simTime]),x=Oe.useMemo(()=>g.satellites.find(N=>N.id===o)??null,[g.satellites,o]),y=Oe.useMemo(()=>x?m.missions.filter(N=>N.ownerId===x.id):[],[m.missions,x]),L=g.alerts[0]??null,O=m.negotiation,w=m.manoeuvre;return kt.jsxs("div",{className:"app",children:[kt.jsx(I2,{selectedId:o,isPlaying:i,resetToken:l,simOverrides:m.simOverrides,partitioned:m.partitioned,onSelect:e,onSnapshot:M}),kt.jsxs("header",{className:"hud-top",children:[kt.jsxs("div",{className:"brand-group",children:[kt.jsxs("div",{className:"brand",children:[kt.jsx("h1",{className:"brand-title",children:"ORBITAL"}),kt.jsx("span",{className:"sim-label",children:"Simulated data"})]}),kt.jsxs("p",{className:"hud-meta",children:["12 satellites · 6 debris · ",m.partitioned?"Partition A | B":"Links connected"]})]}),kt.jsxs("div",{className:"sim-controls",role:"group","aria-label":"Simulation controls",children:[kt.jsx("span",{className:"sim-clock","aria-label":"Simulation clock",children:Qy(g.simTime)}),kt.jsx("button",{type:"button",className:"ctrl-btn",onClick:()=>s(N=>!N),children:i?"Pause":"Play"}),kt.jsx("button",{type:"button",className:`ctrl-btn ${m.partitioned?"ctrl-btn-alert":""}`,onClick:A,children:m.partitioned?"Reconnect":"Disconnect"}),kt.jsx("button",{type:"button",className:"ctrl-btn",onClick:E,children:"Reset"})]})]}),L&&kt.jsxs("button",{type:"button",className:"alert-banner",onClick:()=>e(L.satelliteId),"aria-live":"polite",children:[kt.jsx("span",{className:"alert-tag",children:"Distance threshold"}),kt.jsxs("span",{className:"alert-text",children:[L.satelliteId," / ",L.debrisId," · min"," ",L.distance.toFixed(3)," u (≤ ",L.threshold.toFixed(2)," u) · TCA"," ",L.timeToClosestApproach.toFixed(1),"s"]})]}),kt.jsxs("aside",{className:`agent-panel ${h?"is-open":"is-collapsed"}`,"aria-label":"Agent negotiation log",children:[kt.jsxs("div",{className:"agent-panel-header",children:[kt.jsx("span",{className:"agent-panel-title",children:"Agent log"}),O&&kt.jsx("span",{className:`neg-status neg-${O.status.toLowerCase()}`,children:O.status==="AWARDED"?`${O.taskId} → ${O.winnerId}`:O.status==="NO_BIDDER"?"No bidder":"Open"}),kt.jsx("button",{type:"button",className:"ctrl-btn panel-toggle",onClick:()=>d(N=>!N),children:h?"Hide":"Log"})]}),h&&kt.jsxs(kt.Fragment,{children:[kt.jsx("ul",{className:"mission-list","aria-label":"Observation missions",children:m.missions.map(N=>{var U,C;const P=((U=N.provisionalClaims)==null?void 0:U.length)>0,B=((C=N.provisionalClaims)==null?void 0:C.map(G=>G.ownerId))??[];return kt.jsxs("li",{className:"mission-item",children:[kt.jsx("span",{className:"mission-id",children:N.id}),kt.jsxs("span",{className:"mission-prio",children:["v",N.version]}),kt.jsx("span",{className:`mission-owner ${P?"owner-conflict":""}`,children:P?`${N.ownerId} + ${B.join(", ")}`:N.previousOwnerId?`${N.previousOwnerId} → ${N.ownerId}`:N.ownerId})]},N.id)})}),kt.jsx("ol",{className:"message-log","aria-live":"polite",children:m.messages.length===0?kt.jsx("li",{className:"log-empty",children:"No negotiation messages yet"}):m.messages.map(N=>kt.jsxs("li",{className:"log-item",children:[kt.jsxs("div",{className:"log-meta",children:[kt.jsx("span",{className:"log-time",children:Qy(N.time)}),kt.jsx("span",{className:`log-type type-${N.type.toLowerCase()}`,children:N.type}),kt.jsxs("span",{className:"log-route",children:[N.from," → ",N.to]})]}),kt.jsx("p",{className:"log-reason",children:N.reason})]},N.id))}),kt.jsxs("p",{className:"agent-sub",children:["Contract Net · Simplified simulated manoeuvres",w?` · ${w.status==="NO_SAFE_MANOEUVRE"?"No safe manoeuvre":`${(V=w.selected)==null?void 0:V.id} ${w.threatCleared?"cleared threat":"applied"}`}`:""]})]})]}),kt.jsx("footer",{className:"hud-bottom",children:x?kt.jsxs("section",{className:"sat-readout","aria-live":"polite","aria-label":"Selected satellite state",children:[kt.jsxs("div",{className:"sat-readout-row",children:[kt.jsx("span",{className:"sat-id",children:x.id}),kt.jsx("span",{className:`status-badge ${x.status==="Alert"?"status-alert":"status-nominal"}`,children:x.status}),kt.jsx("button",{type:"button",className:"sat-close",onClick:()=>e(null),"aria-label":"Clear selection",children:"×"})]}),kt.jsxs("dl",{className:"sat-grid",children:[kt.jsxs("div",{children:[kt.jsx("dt",{children:"Mission"}),kt.jsx("dd",{children:x.mission})]}),kt.jsxs("div",{children:[kt.jsx("dt",{children:"Plane"}),kt.jsxs("dd",{children:[x.planeName," · Grp ",ds(x.id)]})]}),kt.jsxs("div",{children:[kt.jsx("dt",{children:"Fuel"}),kt.jsxs("dd",{children:[x.fuel,"%"]})]}),kt.jsxs("div",{children:[kt.jsx("dt",{children:"Battery"}),kt.jsxs("dd",{children:[x.battery,"%"]})]}),y.length>0&&kt.jsxs("div",{className:"sat-grid-wide",children:[kt.jsx("dt",{children:"Obs Tasks"}),kt.jsx("dd",{children:y.map(N=>`${N.id} (${N.priority})`).join(", ")})]}),kt.jsxs("div",{className:"sat-grid-wide",children:[kt.jsx("dt",{children:"Position (u)"}),kt.jsx("dd",{children:Ky(x.position)})]}),kt.jsxs("div",{className:"sat-grid-wide",children:[kt.jsx("dt",{children:"Velocity (u/s)"}),kt.jsx("dd",{children:Ky(x.velocity)})]})]}),kt.jsx("p",{className:"sat-sub",children:"Simulated state · circular orbit"})]}):kt.jsx("p",{className:"hud-hint",children:"Drag to rotate · Scroll or pinch to zoom · Tap a satellite"})})]})}RE.createRoot(document.getElementById("root")).render(kt.jsx(Oe.StrictMode,{children:kt.jsx(Z2,{})}));
