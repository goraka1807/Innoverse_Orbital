(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var _d={exports:{}},cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dv;function lE(){if(dv)return cl;dv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:f}}return cl.Fragment=e,cl.jsx=i,cl.jsxs=i,cl}var pv;function uE(){return pv||(pv=1,_d.exports=lE()),_d.exports}var Ht=uE(),vd={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mv;function cE(){if(mv)return se;mv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(L){return L===null||typeof L!="object"?null:(L=M&&L[M]||L["@@iterator"],typeof L=="function"?L:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,y={};function U(L,j,pt){this.props=L,this.context=j,this.refs=y,this.updater=pt||C}U.prototype.isReactComponent={},U.prototype.setState=function(L,j){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,j,"setState")},U.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function b(){}b.prototype=U.prototype;function T(L,j,pt){this.props=L,this.context=j,this.refs=y,this.updater=pt||C}var F=T.prototype=new b;F.constructor=T,x(F,U.prototype),F.isPureReactComponent=!0;var z=Array.isArray;function O(){}var B={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function R(L,j,pt){var lt=pt.ref;return{$$typeof:o,type:L,key:j,ref:lt!==void 0?lt:null,props:pt}}function G(L,j){return R(L.type,j,L.props)}function rt(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function et(L){var j={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(pt){return j[pt]})}var dt=/\/+/g;function ct(L,j){return typeof L=="object"&&L!==null&&L.key!=null?et(""+L.key):j.toString(36)}function Y(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(O,O):(L.status="pending",L.then(function(j){L.status==="pending"&&(L.status="fulfilled",L.value=j)},function(j){L.status==="pending"&&(L.status="rejected",L.reason=j)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function st(L,j,pt,lt,Et){var Vt=typeof L;(Vt==="undefined"||Vt==="boolean")&&(L=null);var At=!1;if(L===null)At=!0;else switch(Vt){case"bigint":case"string":case"number":At=!0;break;case"object":switch(L.$$typeof){case o:case e:At=!0;break;case v:return At=L._init,st(At(L._payload),j,pt,lt,Et)}}if(At)return Et=Et(L),At=lt===""?"."+ct(L,0):lt,z(Et)?(pt="",At!=null&&(pt=At.replace(dt,"$&/")+"/"),st(Et,j,pt,"",function(It){return It})):Et!=null&&(rt(Et)&&(Et=G(Et,pt+(Et.key==null||L&&L.key===Et.key?"":(""+Et.key).replace(dt,"$&/")+"/")+At)),j.push(Et)),1;At=0;var Tt=lt===""?".":lt+":";if(z(L))for(var Pt=0;Pt<L.length;Pt++)lt=L[Pt],Vt=Tt+ct(lt,Pt),At+=st(lt,j,pt,Vt,Et);else if(Pt=A(L),typeof Pt=="function")for(L=Pt.call(L),Pt=0;!(lt=L.next()).done;)lt=lt.value,Vt=Tt+ct(lt,Pt++),At+=st(lt,j,pt,Vt,Et);else if(Vt==="object"){if(typeof L.then=="function")return st(Y(L),j,pt,lt,Et);throw j=String(L),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return At}function Q(L,j,pt){if(L==null)return L;var lt=[],Et=0;return st(L,lt,"","",function(Vt){return j.call(pt,Vt,Et++)}),lt}function vt(L){if(L._status===-1){var j=L._result,pt=j();pt.then(function(lt){(L._status===0||L._status===-1)&&(L._status=1,L._result=lt,pt.status===void 0&&(pt.status="fulfilled",pt.value=lt))},function(lt){(L._status===0||L._status===-1)&&(L._status=2,L._result=lt,pt.status===void 0&&(pt.status="rejected",pt.reason=lt))}),L._status===-1&&(L._status=0,L._result=pt)}if(L._status===1)return L._result.default;throw L._result}var St=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function Ft(L){var j=B.T,pt={};pt.types=j!==null?j.types:null,B.T=pt;try{var lt=L(),Et=B.S;Et!==null&&Et(pt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(O,St)}catch(Vt){St(Vt)}finally{j!==null&&pt.types!==null&&(j.types=pt.types),B.T=j}}function te(L){var j=B.T;if(j!==null){var pt=j.types;pt===null?j.types=[L]:pt.indexOf(L)===-1&&pt.push(L)}else Ft(te.bind(null,L))}var pe={map:Q,forEach:function(L,j,pt){Q(L,function(){j.apply(this,arguments)},pt)},count:function(L){var j=0;return Q(L,function(){j++}),j},toArray:function(L){return Q(L,function(j){return j})||[]},only:function(L){if(!rt(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return se.Activity=m,se.Children=pe,se.Component=U,se.Fragment=i,se.Profiler=l,se.PureComponent=T,se.StrictMode=r,se.Suspense=p,se.ViewTransition=S,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,se.__COMPILER_RUNTIME={__proto__:null,c:function(L){return B.H.useMemoCache(L)}},se.addTransitionType=te,se.cache=function(L){return function(){return L.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(L,j,pt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var lt=x({},L.props),Et=L.key;if(j!=null)for(Vt in j.key!==void 0&&(Et=""+j.key),j)!N.call(j,Vt)||Vt==="key"||Vt==="__self"||Vt==="__source"||Vt==="ref"&&j.ref===void 0||(lt[Vt]=j[Vt]);var Vt=arguments.length-2;if(Vt===1)lt.children=pt;else if(1<Vt){for(var At=Array(Vt),Tt=0;Tt<Vt;Tt++)At[Tt]=arguments[Tt+2];lt.children=At}return R(L.type,Et,lt)},se.createContext=function(L){return L={$$typeof:h,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:f,_context:L},L},se.createElement=function(L,j,pt){var lt,Et={},Vt=null;if(j!=null)for(lt in j.key!==void 0&&(Vt=""+j.key),j)N.call(j,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Et[lt]=j[lt]);var At=arguments.length-2;if(At===1)Et.children=pt;else if(1<At){for(var Tt=Array(At),Pt=0;Pt<At;Pt++)Tt[Pt]=arguments[Pt+2];Et.children=Tt}if(L&&L.defaultProps)for(lt in At=L.defaultProps,At)Et[lt]===void 0&&(Et[lt]=At[lt]);return R(L,Vt,Et)},se.createRef=function(){return{current:null}},se.forwardRef=function(L){return{$$typeof:d,render:L}},se.isValidElement=rt,se.lazy=function(L){return{$$typeof:v,_payload:{_status:-1,_result:L},_init:vt}},se.memo=function(L,j){return{$$typeof:g,type:L,compare:j===void 0?null:j}},se.startTransition=Ft,se.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},se.use=function(L){return B.H.use(L)},se.useActionState=function(L,j,pt){return B.H.useActionState(L,j,pt)},se.useCallback=function(L,j){return B.H.useCallback(L,j)},se.useContext=function(L){return B.H.useContext(L)},se.useDebugValue=function(){},se.useDeferredValue=function(L,j){return B.H.useDeferredValue(L,j)},se.useEffect=function(L,j){return B.H.useEffect(L,j)},se.useEffectEvent=function(L){return B.H.useEffectEvent(L)},se.useId=function(){return B.H.useId()},se.useImperativeHandle=function(L,j,pt){return B.H.useImperativeHandle(L,j,pt)},se.useInsertionEffect=function(L,j){return B.H.useInsertionEffect(L,j)},se.useLayoutEffect=function(L,j){return B.H.useLayoutEffect(L,j)},se.useMemo=function(L,j){return B.H.useMemo(L,j)},se.useOptimistic=function(L,j){return B.H.useOptimistic(L,j)},se.useReducer=function(L,j,pt){return B.H.useReducer(L,j,pt)},se.useRef=function(L){return B.H.useRef(L)},se.useState=function(L){return B.H.useState(L)},se.useSyncExternalStore=function(L,j,pt){return B.H.useSyncExternalStore(L,j,pt)},se.useTransition=function(){return B.H.useTransition()},se.version="19.3.1",se}var gv;function kp(){return gv||(gv=1,vd.exports=cE()),vd.exports}var Ke=kp(),yd={exports:{}},fl={},Sd={exports:{}},xd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _v;function fE(){return _v||(_v=1,(function(o){function e(Y,st){var Q=Y.length;Y.push(st);t:for(;0<Q;){var vt=Q-1>>>1,St=Y[vt];if(0<l(St,st))Y[vt]=st,Y[Q]=St,Q=vt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var st=Y[0],Q=Y.pop();if(Q!==st){Y[0]=Q;t:for(var vt=0,St=Y.length,Ft=St>>>1;vt<Ft;){var te=2*(vt+1)-1,pe=Y[te],L=te+1,j=Y[L];if(0>l(pe,Q))L<St&&0>l(j,pe)?(Y[vt]=j,Y[L]=Q,vt=L):(Y[vt]=pe,Y[te]=Q,vt=te);else if(L<St&&0>l(j,Q))Y[vt]=j,Y[L]=Q,vt=L;else break t}}return st}function l(Y,st){var Q=Y.sortIndex-st.sortIndex;return Q!==0?Q:Y.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,m=null,S=3,M=!1,A=!1,C=!1,x=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;function T(Y){for(var st=i(g);st!==null;){if(st.callback===null)r(g);else if(st.startTime<=Y)r(g),st.sortIndex=st.expirationTime,e(p,st);else break;st=i(g)}}function F(Y){if(C=!1,T(Y),!A)if(i(p)!==null)A=!0,z||(z=!0,rt());else{var st=i(g);st!==null&&ct(F,st.startTime-Y)}}var z=!1,O=-1,B=5,N=-1;function R(){return x?!0:!(o.unstable_now()-N<B)}function G(){if(x=!1,z){var Y=o.unstable_now();N=Y;var st=!0;try{t:{A=!1,C&&(C=!1,U(O),O=-1),M=!0;var Q=S;try{e:{for(T(Y),m=i(p);m!==null&&!(m.expirationTime>Y&&R());){var vt=m.callback;if(typeof vt=="function"){m.callback=null,S=m.priorityLevel;var St=vt(m.expirationTime<=Y);if(Y=o.unstable_now(),typeof St=="function"){m.callback=St,T(Y),st=!0;break e}m===i(p)&&r(p),T(Y)}else r(p);m=i(p)}if(m!==null)st=!0;else{var Ft=i(g);Ft!==null&&ct(F,Ft.startTime-Y),st=!1}}break t}finally{m=null,S=Q,M=!1}st=void 0}}finally{st?rt():z=!1}}}var rt;if(typeof b=="function")rt=function(){b(G)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,dt=et.port2;et.port1.onmessage=G,rt=function(){dt.postMessage(null)}}else rt=function(){y(G,0)};function ct(Y,st){O=y(function(){Y(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(Y){switch(S){case 1:case 2:case 3:var st=3;break;default:st=S}var Q=S;S=st;try{return Y()}finally{S=Q}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(Y,st){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var Q=S;S=Y;try{return st()}finally{S=Q}},o.unstable_scheduleCallback=function(Y,st,Q){var vt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?vt+Q:vt):Q=vt,Y){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,Y={id:v++,callback:st,priorityLevel:Y,startTime:Q,expirationTime:St,sortIndex:-1},Q>vt?(Y.sortIndex=Q,e(g,Y),i(p)===null&&Y===i(g)&&(C?(U(O),O=-1):C=!0,ct(F,Q-vt))):(Y.sortIndex=St,e(p,Y),A||M||(A=!0,z||(z=!0,rt()))),Y},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(Y){var st=S;return function(){var Q=S;S=st;try{return Y.apply(this,arguments)}finally{S=Q}}}})(xd)),xd}var vv;function hE(){return vv||(vv=1,Sd.exports=fE()),Sd.exports}var Md={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yv;function dE(){if(yv)return Ln;yv=1;var o=kp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Ln.browser=function(v){return{$$typeof:f,_reason:v}},Ln.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},Ln.flushSync=function(v){var m=p.T,S=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=m,r.p=S,r.d.f()}},Ln.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},Ln.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Ln.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin),A=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:C}):S==="script"&&r.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Ln.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=g(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},Ln.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=g(S,m.crossOrigin);r.d.L(v,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Ln.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=g(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},Ln.requestFormReset=function(v){r.d.r(v)},Ln.unstable_batchedUpdates=function(v,m){return v(m)},Ln.useFormState=function(v,m,S){return p.H.useFormState(v,m,S)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var Sv;function pE(){if(Sv)return Md.exports;Sv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Md.exports=dE(),Md.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xv;function mE(){if(xv)return fl;xv=1;var o=hE(),e=kp(),i=pE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===s)return p(u),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=c;else{for(var _=!1,E=u.child;E;){if(E===a){_=!0,a=u,s=c;break}if(E===s){_=!0,s=u,a=c;break}E=E.sibling}if(!_){for(E=c.child;E;){if(E===a){_=!0,a=c,s=u;break}if(E===s){_=!0,s=c,a=u;break}E=E.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,u,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function A(t){var n=[null,null],a=S(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,s))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,U=null;function b(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function T(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var c=n;c;c=a(c))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,B=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),rt=Symbol.for("react.strict_mode"),et=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),pe=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),pt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Vt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case et:return"Profiler";case rt:return"StrictMode";case st:return"Suspense";case Q:return"SuspenseList";case Ft:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ct:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Vt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Vt(t(n))}catch{}}return null}var At=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It={pending:!1,data:null,method:null,action:null},H=[],De=-1;function Kt(t){return{current:t}}function Qt(t){0>De||(t.current=H[De],H[De]=null,De--)}function Ct(t,n){De++,H[De]=t.current,t.current=n}var xe=Kt(null),qt=Kt(null),P=Kt(null),w=Kt(null);function nt(t,n){switch(Ct(P,n),Ct(qt,t),Ct(xe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?M0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=M0(n),t=E0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(xe),Ct(xe,t)}function gt(){Qt(xe),Qt(qt),Qt(P)}function yt(t){var n=t.memoizedState;n!==null&&(zr._currentValue=n.memoizedState,Ct(w,t)),n=xe.current;var a=E0(n,t.type);n!==a&&(Ct(qt,t),Ct(xe,a))}function mt(t){qt.current===t&&(Qt(xe),Qt(qt)),w.current===t&&(Qt(w),zr._currentValue=It)}var Wt,Nt;function zt(t){if(Wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",Nt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+t+Nt}var _e=!1;function Mt(t,n){if(!t||_e)return"";_e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var ht=function(){throw Error()};if(Object.defineProperty(ht.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ht,[])}catch(wt){var k=wt}Reflect.construct(t,[],ht)}else{try{ht.call()}catch(wt){k=wt}ht=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ht=!0,new t}finally{ht&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){k=wt}(ht=t())&&typeof ht.catch=="function"&&ht.catch(function(){})}}catch(wt){if(wt&&k&&typeof wt.stack=="string")return[wt.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),_=c[0],E=c[1];if(_&&E){var I=_.split(`
`),W=E.split(`
`);for(u=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;u<W.length&&!W[u].includes("DetermineComponentFrameRoot");)u++;if(s===I.length||u===W.length)for(s=I.length-1,u=W.length-1;1<=s&&0<=u&&I[s]!==W[u];)u--;for(;1<=s&&0<=u;s--,u--)if(I[s]!==W[u]){if(s!==1||u!==1)do if(s--,u--,0>u||I[s]!==W[u]){var it=`
`+I[s].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=s&&0<=u);break}}}finally{_e=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?zt(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==n&&n!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ie=Object.prototype.hasOwnProperty,Xt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,le=o.unstable_shouldYield,Be=o.unstable_requestPaint,X=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,_t=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,Bt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,Je=o.log,vn=o.unstable_setDisableYieldValue,be=null,je=null;function yn(t){if(typeof Je=="function"&&vn(t),je&&typeof je.setStrictMode=="function")try{je.setStrictMode(be,t)}catch{}}var zn=Math.clz32?Math.clz32:yo,wl=Math.log,$i=Math.LN2;function yo(t){return t>>>=0,t===0?32:31-(wl(t)/$i|0)|0}var ds=256,ps=262144,ta=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?u=Bi(s):(_&=E,_!==0?u=Bi(_):a||(a=E&~t,a!==0&&(u=Bi(a))))):(E=s&~c,E!==0?u=Bi(E):_!==0?u=Bi(_):a||(a=s&~t,a!==0&&(u=Bi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function So(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-zn(a),u=1<<s;n|=t[s],a&=~u}return n}function kc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dl(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function xo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ms(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Yc(t,n,a,s,u,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,W=t.hiddenUpdates;for(a=_&~a;0<a;){var it=31-zn(a),ht=1<<it;E[it]=0,I[it]=-1;var k=W[it];if(k!==null)for(W[it]=null,it=0;it<k.length;it++){var tt=k[it];tt!==null&&(tt.lane&=-536870913)}a&=~ht}s!==0&&Ul(t,s,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function Ul(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-zn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-zn(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function Z(t,n){var a=n&-n;return a=(a&42)!==0?1:at(a),(a&(t.suspendedLanes|n))!==0?0:a}function at(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ot(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Pt.p;return t!==0?t:(t=window.event,t===void 0?32:rv(t.type))}function xt(t,n){var a=Pt.p;try{return Pt.p=t,n()}finally{Pt.p=a}}var Rt=Math.random().toString(36).slice(2),bt="__reactFiber$"+Rt,Dt="__reactProps$"+Rt,$t="__reactContainer$"+Rt,ae="__reactEvents$"+Rt,Jt="__reactListeners$"+Rt,Ae="__reactHandles$"+Rt,we="__reactResources$"+Rt,Ye="__reactMarker$"+Rt,Ve="__reactLoad$"+Rt;function ve(t){delete t[bt],delete t[Dt],delete t[Jt],delete t[Ae]}function jt(t){var n;if(n=t[bt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[bt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=H0(t);t!==null;){if(a=t[bt])return a;t=H0(t)}return n}t=a,a=t.parentNode}return null}function $e(t){if(t=t[bt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Sn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Ye]=!0}function In(t){t[Ve]=void 0}var Ca=new Set,Xe={};function on(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var An=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},$s={};function na(t){return ie.call($s,t)?!0:ie.call(Rn,t)?!1:An.test(t)?$s[t]=!0:(Rn[t]=!0,!1)}var Ue=!1;function lm(){var t=Ue;return Ue=!1,t}function Nl(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ll(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function um(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function CS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function qc(t){if(!t._valueTracker){var n=um(t)?"checked":"value";t._valueTracker=CS(t,n,""+t[n])}}function cm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=um(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var wS=/[\n"\\]/g;function di(t){return t.replace(wS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wc(t,n,a,s,u,c,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?jc(t,ni(t.value)):jc(t,ni(n)):a!=null?jc(t,ni(a)):s!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function fm(t,n,a,s,u,c,_,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){qc(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),qc(t)}function jc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function tr(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function hm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function dm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(At(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),qc(t)}function er(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var DS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||DS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function mm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ue=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(pm(t,u,s),Ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&pm(t,c,n[c])}function Zc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var US=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),NS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ol(t){return NS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Kc=null;function Qc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var nr=null,ir=null;function gm(t){var n=$e(t);if(n&&(t=n.stateNode)){var a=t[Dt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Wc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Dt]||null;if(!u)throw Error(r(90));Wc(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&cm(s)}break t;case"textarea":hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&tr(t,!!a.multiple,n,!1)}}}var Jc=!1;function _m(t,n,a){if(Jc)return t(n,a);Jc=!0;try{var s=t(n);return s}finally{if(Jc=!1,(nr!==null||ir!==null)&&(Ou(),nr&&(n=nr,t=ir,ir=nr=null,gm(n),t)))for(n=0;n<t.length;n++)gm(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Dt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$c=!1;if(aa)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){$c=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{$c=!1}var wa=null,tf=null,Pl=null;function vm(){if(Pl)return Pl;var t,n=tf,a=n.length,s,u="value"in wa?wa.value:wa.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[c-s];s++);return Pl=u.slice(t,1<s?1-s:void 0)}function zl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Il(){return!0}function ym(){return!1}function Gn(t){function n(a,s,u,c,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Il:ym,this.isPropagationStopped=ym,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Il)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Il)},persist:function(){},isPersistent:Il}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bl=Gn(Da),To=O({},Da,{view:0,detail:0}),LS=Gn(To),ef,nf,bo,Fl=O({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(ef=t.screenX-bo.screenX,nf=t.screenY-bo.screenY):nf=ef=0,bo=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:nf}}),Sm=Gn(Fl),OS=O({},Fl,{dataTransfer:0}),PS=Gn(OS),zS=O({},To,{relatedTarget:0}),af=Gn(zS),IS=O({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),BS=Gn(IS),FS=O({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),HS=Gn(FS),GS=O({},Da,{data:0}),xm=Gn(GS),VS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},XS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function YS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=kS[t])?!!n[t]:!1}function sf(){return YS}var qS=O({},To,{key:function(t){if(t.key){var n=VS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?XS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),WS=Gn(qS),jS=O({},Fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mm=Gn(jS),ZS=O({},Da,{submitter:0}),KS=Gn(ZS),QS=O({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),JS=Gn(QS),$S=O({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),tx=Gn($S),ex=O({},Fl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),nx=Gn(ex),ix=O({},Da,{newState:0,oldState:0,source:0}),ax=Gn(ix),sx=[9,13,27,32],rf=aa&&"CompositionEvent"in window,Ao=null;aa&&"documentMode"in document&&(Ao=document.documentMode);var rx=aa&&"TextEvent"in window&&!Ao,Em=aa&&(!rf||Ao&&8<Ao&&11>=Ao),Tm=" ",bm=!1;function Am(t,n){switch(t){case"keyup":return sx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ar=!1;function ox(t,n){switch(t){case"compositionend":return Rm(n);case"keypress":return n.which!==32?null:(bm=!0,Tm);case"textInput":return t=n.data,t===Tm&&bm?null:t;default:return null}}function lx(t,n){if(ar)return t==="compositionend"||!rf&&Am(t,n)?(t=vm(),Pl=tf=wa=null,ar=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Em&&n.locale!=="ko"?null:n.data;default:return null}}var ux={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ux[t.type]:n==="textarea"}function wm(t,n,a,s){nr?ir?ir.push(s):ir=[s]:nr=s,n=Hu(n,"onChange"),0<n.length&&(a=new Bl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Ro=null,Co=null;function cx(t){g0(t,0)}function Hl(t){var n=Me(t);if(cm(n))return t}function Dm(t,n){if(t==="change")return n}var Um=!1;if(aa){var of;if(aa){var lf="oninput"in document;if(!lf){var Nm=document.createElement("div");Nm.setAttribute("oninput","return;"),lf=typeof Nm.oninput=="function"}of=lf}else of=!1;Um=of&&(!document.documentMode||9<document.documentMode)}function Lm(){Ro&&(Ro.detachEvent("onpropertychange",Om),Co=Ro=null)}function Om(t){if(t.propertyName==="value"&&Hl(Co)){var n=[];wm(n,Co,t,Qc(t)),_m(cx,n)}}function fx(t,n,a){t==="focusin"?(Lm(),Ro=n,Co=a,Ro.attachEvent("onpropertychange",Om)):t==="focusout"&&Lm()}function hx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Hl(Co)}function dx(t,n){if(t==="click")return Hl(n)}function px(t,n){if(t==="input"||t==="change")return Hl(n)}function mx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:mx;function wo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!ie.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function uf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function zm(t,n){var a=Pm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Pm(a)}}function Im(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Im(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=uf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=uf(t.document)}return n}function cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var gx=aa&&"documentMode"in document&&11>=document.documentMode,sr=null,ff=null,Do=null,hf=!1;function Fm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||sr==null||sr!==uf(s)||(s=sr,"selectionStart"in s&&cf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Do&&wo(Do,s)||(Do=s,s=Hu(ff,"onSelect"),0<s.length&&(n=new Bl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=sr)))}function gs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var rr={animationend:gs("Animation","AnimationEnd"),animationiteration:gs("Animation","AnimationIteration"),animationstart:gs("Animation","AnimationStart"),transitionrun:gs("Transition","TransitionRun"),transitionstart:gs("Transition","TransitionStart"),transitioncancel:gs("Transition","TransitionCancel"),transitionend:gs("Transition","TransitionEnd")},df={},Hm={};aa&&(Hm=document.createElement("div").style,"AnimationEvent"in window||(delete rr.animationend.animation,delete rr.animationiteration.animation,delete rr.animationstart.animation),"TransitionEvent"in window||delete rr.transitionend.transition);function _s(t){if(df[t])return df[t];if(!rr[t])return t;var n=rr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Hm)return df[t]=n[a];return t}var Gm=_s("animationend"),Vm=_s("animationiteration"),Xm=_s("animationstart"),_x=_s("transitionrun"),vx=_s("transitionstart"),yx=_s("transitioncancel"),km=_s("transitionend"),Ym=new Map,pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pf.push("scrollEnd");function Ti(t,n){Ym.set(t,n),on(n,[t])}var Sx=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ci.identifierPrefix;var a=Sx++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function qm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ar;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ra(t,n){return t=qm(t),n=qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Gl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],or=0,mf=0;function Vl(){for(var t=or,n=mf=or=0;n<t;){var a=pi[n];pi[n++]=null;var s=pi[n];pi[n++]=null;var u=pi[n];pi[n++]=null;var c=pi[n];if(pi[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}c!==0&&Wm(a,u,c)}}function Xl(t,n,a,s){pi[or++]=t,pi[or++]=n,pi[or++]=a,pi[or++]=s,mf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function gf(t,n,a,s){return Xl(t,n,a,s),kl(t)}function vs(t,n){return Xl(t,null,null,n),kl(t)}function Wm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-zn(a),t=c.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),c):null}function kl(t){if(50<Jo)throw Jo=0,Lu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var lr={};function xx(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,s){return new xx(t,n,a,s)}function _f(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function jm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Yl(t,n,a,s,u,c){var _=0;if(s=t,typeof s=="function")_f(s)&&(_=1);else if(typeof s=="string")_=ZM(t,a,xe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Ft:return t=jn(31,a,n,u),t.elementType=Ft,t.lanes=c,t;case G:return ys(a.children,u,c,n);case rt:_=8,u|=24;break;case et:return t=jn(12,a,n,u|2),t.elementType=et,t.lanes=c,t;case st:return t=jn(13,a,n,u),t.elementType=st,t.lanes=c,t;case Q:return t=jn(19,a,n,u),t.elementType=Q,t.lanes=c,t;case te:case L:return t=u|32,t=jn(30,a,n,t),t.elementType=L,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ct:_=10;break t;case dt:_=9;break t;case Y:_=11;break t;case vt:_=14;break t;case St:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=jn(_,a,n,u),n.elementType=t,n.type=s,n.lanes=c,n}function ys(t,n,a,s){return t=jn(7,t,s,n),t.lanes=a,t}function vf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function Zm(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function yf(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Km=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=Km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},Km.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var ur=[],cr=0,ql=null,Uo=0,gi=[],_i=0,Ua=null,Hi=1,Gi="";function la(t,n){ur[cr++]=Uo,ur[cr++]=ql,ql=t,Uo=n}function Qm(t,n,a){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Ua,Ua=t;var s=Hi;t=Gi;var u=32-zn(s)-1;s&=~(1<<u),a+=1;var c=32-zn(n)+u;if(30<c){var _=u-u%5;c=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Hi=1<<32-zn(n)+u|a<<u|s,Gi=c+t}else Hi=1<<c|a<<u|s,Gi=t}function Wl(t){t.return!==null&&(la(t,1),Qm(t,1,0))}function Sf(t){for(;t===ql;)ql=ur[--cr],ur[cr]=null,Uo=ur[--cr],ur[cr]=null;for(;t===Ua;)Ua=gi[--_i],gi[_i]=null,Gi=gi[--_i],gi[_i]=null,Hi=gi[--_i],gi[_i]=null}function Jm(t,n){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Ua,Hi=n.id,Gi=n.overflow,Ua=t}var xn=null,qe=null,de=!1,Na=null,vi=!1,xf=Error(r(519));function La(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(mi(n,t)),xf}function $m(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[bt]=t,n[Dt]=s,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)Se(tl[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),fm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),dm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||S0(n.textContent,a)?(s.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),s.onScroll!=null&&Se("scroll",n),s.onScrollEnd!=null&&Se("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||La(t,!0)}function jl(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:xn=xn.return}}function fr(t){if(t!==xn)return!1;if(!de)return jl(t),de=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Qh(t.type,t.memoizedProps)),a=!a),a&&qe&&La(t),jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=F0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=F0(t)}else n===27?(n=qe,Za(t.type)?(t=rd,rd=null,qe=t):qe=n):qe=xn?Si(t.stateNode.nextSibling):null;return!0}function Ss(){qe=xn=null,de=!1}function Mf(){var t=Na;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),Na=null),t}function No(t){Na===null?Na=[t]:Na.push(t)}var Ef=Kt(null),xs=null,ua=null;function Oa(t,n,a){Ct(Ef,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=Ef.current,Qt(Ef)}function Zl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var _=u.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=u;for(var I=0;I<n.length;I++)if(E.context===n[I]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),Zl(c.return,a,t),s||(_=null);break t}c=E.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),Zl(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),Zl(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ms(t,n,a,s){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var E=u.type;ii(u.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(u===w.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(zr):t=[zr])}u=u.return}return t!==null&&Tf(n,t,a,s),n.flags|=262144,t!==null}function Kl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Es(t){xs=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return tg(xs,t)}function Ql(t,n){return xs===null&&Es(t),tg(t,n)}function tg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(r(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var Mx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Ex=o.unstable_scheduleCallback,Tx=o.unstable_NormalPriority,ln={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new Mx,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&Ex(Tx,function(){t.controller.abort()})}function eg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Oo=null;function bx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Po=null,Af=0,Ts=0,hr=null;function Ax(t,n){if(Po===null){var a=Po=[];Af=0,Ts=Vh(),hr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Af++,n.then(ng,ng),n}function ng(){if(--Af===0&&(Oo=null,Po!==null)){hr!==null&&(hr.status="fulfilled");var t=Po;Po=null,Ts=0,hr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Rx(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var ig=Tt.S;Tt.S=function(t,n){if(Z_=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ax(t,n),Oo!==null)for(var a=Dr;a!==null;)eg(a,Oo),a=a.next;if(a=t.types,a!==null){for(var s=Dr;s!==null;)eg(s,a),s=s.next;if(Ts!==0){s=Oo,s===null&&(s=Oo=[]);for(var u=0;u<a.length;u++){var c=a[u];s.indexOf(c)===-1&&s.push(c)}}}ig!==null&&ig(t,n)};var bs=Kt(null);function Rf(){var t=bs.current;return t!==null?t:ke.pooledCache}function Jl(t,n){n===null?Ct(bs,bs.current):Ct(bs,n.pool)}function ag(){var t=Rf();return t===null?null:{parent:ln._currentValue,pool:t}}var dr=Error(r(460)),Cf=Error(r(474)),$l=Error(r(542)),tu={then:function(){}};function sg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function rg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t}throw Rs=n,dr}}function As(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Rs=a,dr):a}}var Rs=null;function og(){if(Rs===null)throw Error(r(459));var t=Rs;return Rs=null,t}function lg(t){if(t===dr||t===$l)throw Error(r(483))}var pr=null,zo=0;function eu(t){var n=zo;return zo+=1,pr===null&&(pr=[]),rg(pr,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function nu(t,n){throw n.$$typeof===B?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function ug(t){function n(q,V){if(t){var $=q.deletions;$===null?(q.deletions=[V],q.flags|=16):$.push(V)}}function a(q,V){if(!t)return null;for(;V!==null;)n(q,V),V=V.sibling;return null}function s(q){for(var V=new Map;q!==null;)q.key===null?V.set(q.index,q):V.set(q.key,q),q=q.sibling;return V}function u(q,V){return q=oa(q,V),q.index=0,q.sibling=null,q}function c(q,V,$){return q.index=$,t?($=q.alternate,$!==null?($=$.index,$<V?(q.flags|=2,V):$):(q.flags|=134217730,V)):(q.flags|=1048576,V)}function _(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function E(q,V,$,ft){return V===null||V.tag!==6?(V=vf($,q.mode,ft),V.return=q,V):(V=u(V,$),V.return=q,V)}function I(q,V,$,ft){var Gt=$.type;return Gt===G?(q=it(q,V,$.props.children,ft,$.key),Pa(q,$),q):V!==null&&(V.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&As(Gt)===V.type)?(V=u(V,$.props),Pa(V,$),V.return=q,V):(V=Yl($.type,$.key,$.props,null,q.mode,ft),Pa(V,$),V.return=q,V)}function W(q,V,$,ft){return V===null||V.tag!==4||V.stateNode.containerInfo!==$.containerInfo||V.stateNode.implementation!==$.implementation?(V=yf($,q.mode,ft),V.return=q,V):(V=u(V,$.children||[]),V.return=q,V)}function it(q,V,$,ft,Gt){return V===null||V.tag!==7?(V=ys($,q.mode,ft,Gt),V.return=q,V):(V=u(V,$),V.return=q,V)}function ht(q,V,$){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=vf(""+V,q.mode,$),V.return=q,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case N:return $=Yl(V.type,V.key,V.props,null,q.mode,$),Pa($,V),$.return=q,$;case R:return V=yf(V,q.mode,$),V.return=q,V;case St:return V=As(V),ht(q,V,$)}if(At(V)||lt(V))return V=ys(V,q.mode,$,null),V.return=q,V;if(typeof V.then=="function")return ht(q,eu(V),$);if(V.$$typeof===ct)return ht(q,Ql(q,V),$);nu(q,V)}return null}function k(q,V,$,ft){var Gt=V!==null?V.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Gt!==null?null:E(q,V,""+$,ft);if(typeof $=="object"&&$!==null){switch($.$$typeof){case N:return $.key===Gt?I(q,V,$,ft):null;case R:return $.key===Gt?W(q,V,$,ft):null;case St:return $=As($),k(q,V,$,ft)}if(At($)||lt($))return Gt!==null?null:it(q,V,$,ft,null);if(typeof $.then=="function")return k(q,V,eu($),ft);if($.$$typeof===ct)return k(q,V,Ql(q,$),ft);nu(q,$)}return null}function tt(q,V,$,ft,Gt){if(typeof ft=="string"&&ft!==""||typeof ft=="number"||typeof ft=="bigint")return q=q.get($)||null,E(V,q,""+ft,Gt);if(typeof ft=="object"&&ft!==null){switch(ft.$$typeof){case N:return q=q.get(ft.key===null?$:ft.key)||null,I(V,q,ft,Gt);case R:return q=q.get(ft.key===null?$:ft.key)||null,W(V,q,ft,Gt);case St:return ft=As(ft),tt(q,V,$,ft,Gt)}if(At(ft)||lt(ft))return q=q.get($)||null,it(V,q,ft,Gt,null);if(typeof ft.then=="function")return tt(q,V,$,eu(ft),Gt);if(ft.$$typeof===ct)return tt(q,V,$,Ql(V,ft),Gt);nu(V,ft)}return null}function wt(q,V,$,ft){for(var Gt=null,Te=null,Zt=V,ne=V=0,fn=null;Zt!==null&&ne<$.length;ne++){Zt.index>ne?(fn=Zt,Zt=null):fn=Zt.sibling;var Re=k(q,Zt,$[ne],ft);if(Re===null){Zt===null&&(Zt=fn);break}t&&Zt&&Re.alternate===null&&n(q,Zt),V=c(Re,V,ne),Te===null?Gt=Re:Te.sibling=Re,Te=Re,Zt=fn}if(ne===$.length)return a(q,Zt),de&&la(q,ne),Gt;if(Zt===null){for(;ne<$.length;ne++)Zt=ht(q,$[ne],ft),Zt!==null&&(V=c(Zt,V,ne),Te===null?Gt=Zt:Te.sibling=Zt,Te=Zt);return de&&la(q,ne),Gt}for(Zt=s(Zt);ne<$.length;ne++)fn=tt(Zt,q,ne,$[ne],ft),fn!==null&&(t&&(Re=fn.alternate,Re!==null&&Zt.delete(Re.key===null?ne:Re.key)),V=c(fn,V,ne),Te===null?Gt=fn:Te.sibling=fn,Te=fn);return t&&Zt.forEach(function(ts){return n(q,ts)}),de&&la(q,ne),Gt}function Yt(q,V,$,ft){if($==null)throw Error(r(151));for(var Gt=null,Te=null,Zt=V,ne=V=0,fn=null,Re=$.next();Zt!==null&&!Re.done;ne++,Re=$.next()){Zt.index>ne?(fn=Zt,Zt=null):fn=Zt.sibling;var ts=k(q,Zt,Re.value,ft);if(ts===null){Zt===null&&(Zt=fn);break}t&&Zt&&ts.alternate===null&&n(q,Zt),V=c(ts,V,ne),Te===null?Gt=ts:Te.sibling=ts,Te=ts,Zt=fn}if(Re.done)return a(q,Zt),de&&la(q,ne),Gt;if(Zt===null){for(;!Re.done;ne++,Re=$.next())Re=ht(q,Re.value,ft),Re!==null&&(V=c(Re,V,ne),Te===null?Gt=Re:Te.sibling=Re,Te=Re);return de&&la(q,ne),Gt}for(Zt=s(Zt);!Re.done;ne++,Re=$.next())Re=tt(Zt,q,ne,Re.value,ft),Re!==null&&(t&&(fn=Re.alternate,fn!==null&&Zt.delete(fn.key===null?ne:fn.key)),V=c(Re,V,ne),Te===null?Gt=Re:Te.sibling=Re,Te=Re);return t&&Zt.forEach(function(oE){return n(q,oE)}),de&&la(q,ne),Gt}function ce(q,V,$,ft){if(typeof $=="object"&&$!==null&&$.type===G&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case N:t:{for(var Gt=$.key;V!==null;){if(V.key===Gt){if(Gt=$.type,Gt===G){if(V.tag===7){a(q,V.sibling),ft=u(V,$.props.children),Pa(ft,$),ft.return=q,q=ft;break t}}else if(V.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&As(Gt)===V.type){a(q,V.sibling),ft=u(V,$.props),Pa(ft,$),ft.return=q,q=ft;break t}a(q,V);break}else n(q,V);V=V.sibling}$.type===G?(ft=ys($.props.children,q.mode,ft,$.key),Pa(ft,$),ft.return=q,q=ft):(ft=Yl($.type,$.key,$.props,null,q.mode,ft),Pa(ft,$),ft.return=q,q=ft)}return _(q);case R:t:{for(Gt=$.key;V!==null;){if(V.key===Gt)if(V.tag===4&&V.stateNode.containerInfo===$.containerInfo&&V.stateNode.implementation===$.implementation){a(q,V.sibling),ft=u(V,$.children||[]),ft.return=q,q=ft;break t}else{a(q,V);break}else n(q,V);V=V.sibling}ft=yf($,q.mode,ft),ft.return=q,q=ft}return _(q);case St:return $=As($),ce(q,V,$,ft)}if(At($))return wt(q,V,$,ft);if(lt($)){if(Gt=lt($),typeof Gt!="function")throw Error(r(150));return $=Gt.call($),Yt(q,V,$,ft)}if(typeof $.then=="function")return ce(q,V,eu($),ft);if($.$$typeof===ct)return ce(q,V,Ql(q,$),ft);nu(q,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,V!==null&&V.tag===6?(a(q,V.sibling),ft=u(V,$),ft.return=q,q=ft):(a(q,V),ft=vf($,q.mode,ft),ft.return=q,q=ft),_(q)):a(q,V)}return function(q,V,$,ft){try{zo=0;var Gt=ce(q,V,$,ft);return pr=null,Gt}catch(Zt){if(Zt===dr||Zt===$l)throw Zt;var Te=jn(29,Zt,null,q.mode);return Te.lanes=ft,Te.return=q,Te}finally{}}}var Cs=ug(!0),cg=ug(!1),za=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=kl(t),Wm(t,null,a),n}return Xl(t,s,n,a),kl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,D(t,a)}}function Uf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Nf=!1;function Bo(){if(Nf){var t=hr;if(t!==null)throw t}}function Fo(t,n,a,s){Nf=!1;var u=t.updateQueue;za=!1;var c=u.firstBaseUpdate,_=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var I=E,W=I.next;I.next=null,_===null?c=W:_.next=W,_=I;var it=t.alternate;it!==null&&(it=it.updateQueue,E=it.lastBaseUpdate,E!==_&&(E===null?it.firstBaseUpdate=W:E.next=W,it.lastBaseUpdate=I))}if(c!==null){var ht=u.baseState;_=0,it=W=I=null,E=c;do{var k=E.lane&-536870913,tt=k!==E.lane;if(tt?(Ee&k)===k:(s&k)===k){k!==0&&k===Ts&&(Nf=!0),it!==null&&(it=it.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var wt=t,Yt=E;k=n;var ce=a;switch(Yt.tag){case 1:if(wt=Yt.payload,typeof wt=="function"){ht=wt.call(ce,ht,k);break t}ht=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=Yt.payload,k=typeof wt=="function"?wt.call(ce,ht,k):wt,k==null)break t;ht=O({},ht,k);break t;case 2:za=!0}}k=E.callback,k!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=u.callbacks,tt===null?u.callbacks=[k]:tt.push(k))}else tt={lane:k,tag:E.tag,payload:E.payload,callback:E.callback,next:null},it===null?(W=it=tt,I=ht):it=it.next=tt,_|=k;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;tt=E,E=tt.next,tt.next=null,u.lastBaseUpdate=tt,u.shared.pending=null}}while(!0);it===null&&(I=ht),u.baseState=I,u.firstBaseUpdate=W,u.lastBaseUpdate=it,c===null&&(u.shared.lanes=0),Ya|=_,t.lanes=_,t.memoizedState=ht}}function fg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function hg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)fg(a[t],n)}var Fa=Kt(null),iu=Kt(0);function dg(t,n){t=ma,Ct(iu,t),Ct(Fa,n),ma=t|n.baseLanes}function Lf(){Ct(iu,ma),Ct(Fa,Fa.current)}function Of(){ma=iu.current,Qt(Fa),Qt(iu)}var wn=Kt(null),Bn=null;function Ha(t){var n=t.alternate;Ct(Dn,Dn.current&1),Ct(wn,t),Bn===null&&(n===null||Fa.current!==null||n.memoizedState!==null)&&(Bn=t)}function Pf(t){Ct(Dn,Dn.current),Ct(wn,t),Bn===null&&(Bn=t)}function pg(t){t.tag===22?(Ct(Dn,Dn.current),Ct(wn,t),Bn===null&&(Bn=t)):Ga()}function Ga(){Ct(Dn,Dn.current),Ct(wn,wn.current)}function ai(t){Qt(wn),Bn===t&&(Bn=null),Qt(Dn)}var Dn=Kt(0);function Ho(t,n){Ct(wn,wn.current),Ct(Dn,n)}function zf(t){Qt(Dn),Qt(wn),Bn===t&&(Bn=null)}function au(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ad(a)||sd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,ue=null,Fe=null,un=null,su=!1,mr=!1,ws=!1,ru=0,Go=0,gr=null,Cx=0;function nn(){throw Error(r(321))}function If(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Bf(t,n,a,s,u,c){return fa=c,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?Qg:Jg,ws=!1,c=a(s,u),ws=!1,mr&&(c=gg(n,a,s,u)),mg(t),c}function mg(t){Tt.H=du;var n=Fe!==null&&Fe.next!==null;if(fa=0,un=Fe=ue=null,su=!1,Go=0,gr=null,n)throw Error(r(300));t===null||cn||(t=t.dependencies,t!==null&&Kl(t)&&(cn=!0))}function gg(t,n,a,s){ue=t;var u=0;do{if(mr&&(gr=null),Go=0,mr=!1,25<=u)throw Error(r(301));if(u+=1,un=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Tt.H=zx,c=n(a,s)}while(mr);return c}function wx(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(ue.flags|=1024),n}function Ff(){var t=ru!==0;return ru=0,t}function Hf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gf(t){if(su){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}su=!1}fa=0,un=Fe=ue=null,mr=!1,Go=ru=0,gr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?ue.memoizedState=un=t:un=un.next=t,un}function rn(){if(Fe===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=un===null?ue.memoizedState:un.next;if(n!==null)un=n,Fe=t;else{if(t===null)throw ue.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},un===null?ue.memoizedState=un=t:un=un.next=t}return un}function ou(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,gr===null&&(gr=[]),t=rg(gr,t,n),n=ue,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?Qg:Jg),t}function lu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===j)return;if(t.$$typeof===ct)return Cn(t)}throw Error(r(438,String(t)))}function Vf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ue.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ou(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=pe;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function uu(t){var n=rn();return Xf(n,Fe,t)}function Xf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,c=s.pending;if(c!==null){if(u!==null){var _=u.next;u.next=c.next,c.next=_}n.baseQueue=u=c,s.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var E=_=null,I=null,W=n,it=!1;do{var ht=W.lane&-536870913;if(ht!==W.lane?(Ee&ht)===ht:(fa&ht)===ht){var k=W.revertLane;if(k===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),ht===Ts&&(it=!0);else if((fa&k)===k){W=W.next,k===Ts&&(it=!0);continue}else ht={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(E=I=ht,_=c):I=I.next=ht,ue.lanes|=k,Ya|=k;ht=W.action,ws&&a(c,ht),c=W.hasEagerState?W.eagerState:a(c,ht)}else k={lane:ht,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(E=I=k,_=c):I=I.next=k,ue.lanes|=ht,Ya|=ht;W=W.next}while(W!==null&&W!==n);if(I===null?_=c:I.next=E,!ii(c,t.memoizedState)&&(cn=!0,it&&(a=hr,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=I,s.lastRenderedState=c}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function kf(t){var n=rn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do c=t(c,_.action),_=_.next;while(_!==u);ii(c,n.memoizedState)||(cn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function _g(t,n,a){var s=ue,u=rn(),c=de;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ii((Fe||u).memoizedState,a);if(_&&(u.memoizedState=a,cn=!0),u=u.queue,Wf(Sg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||_||un!==null&&(un.memoizedState.tag&1)!==0,_r(t?9:8,{destroy:void 0},yg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,ke===null)throw Error(r(349));c||(fa&127)!==0||vg(s,n,a)}return a}function vg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=ou(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function yg(t,n,a,s){n.value=a,n.getSnapshot=s,xg(n)&&Mg(t)}function Sg(t,n,a){return a(function(){xg(n)&&Mg(t)})}function xg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Mg(t){var n=vs(t,2);n!==null&&Jn(n,t,2)}function Yf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),ws){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function Eg(t,n,a,s){return t.baseState=a,Xf(t,Fe,typeof s=="function"?s:ha)}function Dx(t,n,a,s,u){if(hu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Tt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,Tg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Tg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var c=Tt.T,_={};_.types=c!==null?c.types:null,Tt.T=_;try{var E=a(u,s),I=Tt.S;I!==null&&I(_,E),bg(t,n,E)}catch(W){qf(t,n,W)}finally{c!==null&&_.types!==null&&(c.types=_.types),Tt.T=c}}else try{c=a(u,s),bg(t,n,c)}catch(W){qf(t,n,W)}}function bg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Ag(t,n,s)},function(s){return qf(t,n,s)}):Ag(t,n,a)}function Ag(t,n,a){n.status="fulfilled",n.value=a,Rg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Tg(t,a)))}function qf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Rg(n),n=n.next;while(n!==s)}t.action=null}function Rg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Cg(t,n){return n}function wg(t,n){if(de){var a=ke.formState;if(a!==null){t:{var s=ue;if(de){if(qe){e:{for(var u=qe,c=vi;u.nodeType!==8;){if(!c){u=null;break e}if(u=Si(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){qe=Si(u.nextSibling),s=u.data==="F!";break t}}La(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cg,lastRenderedState:n},a.queue=s,a=jg.bind(null,ue,s),s.dispatch=a,s=Yf(!1),c=Jf.bind(null,ue,!1,s.queue),s=Vn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=Dx.bind(null,ue,u,c,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Dg(t){var n=rn();return Ug(n,Fe,t)}function Ug(t,n,a){if(n=Xf(t,n,Cg)[0],t=uu(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Vo(n)}catch(_){throw _===dr?$l:_}else s=n;n=rn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,_r(9,{destroy:void 0},Ux.bind(null,u,a),null)),[s,c,t]}function Ux(t,n){t.action=n}function Ng(t){var n=rn(),a=Fe;if(a!==null)return Ug(n,a,t);rn(),n=n.memoizedState,a=rn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function _r(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ue.updateQueue,n===null&&(n=ou(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Lg(){return rn().memoizedState}function cu(t,n,a,s){var u=Vn();ue.flags|=t,u.memoizedState=_r(1|n,{destroy:void 0},a,s===void 0?null:s)}function fu(t,n,a,s){var u=rn();s=s===void 0?null:s;var c=u.memoizedState.inst;Fe!==null&&s!==null&&If(s,Fe.memoizedState.deps)?u.memoizedState=_r(n,c,a,s):(ue.flags|=t,u.memoizedState=_r(1|n,c,a,s))}function Og(t,n){cu(8390656,8,t,n)}function Wf(t,n){fu(2048,8,t,n)}function Nx(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=ou(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Pg(t){var n=rn().memoizedState;return Nx({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function zg(t,n){return fu(4,2,t,n)}function Ig(t,n){return fu(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Fg(t,n,a){a=a!=null?a.concat([t]):null,fu(4,4,Bg.bind(null,n,t),a)}function jf(){}function Hg(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&If(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Gg(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&If(n,s[1]))return s[0];if(s=t(),ws){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s}function Zf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Q_(),ue.lanes|=t,Ya|=t,a)}function Vg(t,n,a,s){return ii(a,n)?a:Fa.current!==null?(t=Zf(t,a,s),ii(t,n)||(cn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ee&261930)===0?(cn=!0,t.memoizedState=a):(t=Q_(),ue.lanes|=t,Ya|=t,n)}function Xg(t,n,a,s,u){var c=Pt.p;Pt.p=c!==0&&8>c?c:8;var _=Tt.T,E={};E.types=_!==null?_.types:null,Tt.T=E,Jf(t,!1,n,a);try{var I=u(),W=Tt.S;if(W!==null&&W(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var it=Rx(I,s);Xo(t,n,it,li(t))}else Xo(t,n,s,li(t))}catch(ht){Xo(t,n,{then:function(){},status:"rejected",reason:ht},li())}finally{Pt.p=c,_!==null&&E.types!==null&&(_.types=E.types),Tt.T=_}}function Lx(){}function Kf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=kg(t).queue;Xg(t,u,n,It,a===null?Lx:function(){return Yg(t),a(s)})}function kg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:It,baseState:It,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:It},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Yg(t){var n=kg(t);n.next===null&&(n=t.alternate.memoizedState),Xo(t,n.next.queue,{},li())}function Qf(){return Cn(zr)}function qg(){return rn().memoizedState}function Wg(){return rn().memoizedState}function Ox(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ia(a);var s=Ba(n,t,a);s!==null&&(Jn(s,n,a),Io(s,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function Px(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},hu(t)?Zg(n,a):(a=gf(t,n,a,s),a!==null&&(Jn(a,t,s),Kg(a,n,s)))}function jg(t,n,a){var s=li();Xo(t,n,a,s)}function Xo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(hu(t))Zg(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,E=c(_,a);if(u.hasEagerState=!0,u.eagerState=E,ii(E,_))return Xl(t,n,u,0),ke===null&&Vl(),!1}catch{}finally{}if(a=gf(t,n,u,s),a!==null)return Jn(a,t,s),Kg(a,n,s),!0}return!1}function Jf(t,n,a,s){if(s={lane:2,revertLane:Vh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},hu(t)){if(n)throw Error(r(479))}else n=gf(t,a,s,2),n!==null&&Jn(n,t,2)}function hu(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function Zg(t,n){mr=su=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Kg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,D(t,a)}}var du={readContext:Cn,use:lu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},Qg={readContext:Cn,use:lu,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:Og,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,cu(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return cu(4194308,4,t,n)},useInsertionEffect:function(t,n){cu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(ws){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var u=a(n);if(ws){yn(!0);try{a(n)}finally{yn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=Px.bind(null,ue,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Yf(t);var n=t.queue,a=jg.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:jf,useDeferredValue:function(t,n){var a=Vn();return Zf(a,t,n)},useTransition:function(){var t=Yf(!1);return t=Xg.bind(null,ue,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ue,u=Vn();if(de){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),ke===null)throw Error(r(349));(Ee&127)!==0||vg(s,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Og(Sg.bind(null,s,c,t),[t]),s.flags|=2048,_r(9,{destroy:void 0},yg.bind(null,s,c,a,n),null),a},useId:function(){var t=Vn(),n=ke.identifierPrefix;if(de){var a=Gi,s=Hi;a=(s&~(1<<32-zn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ru++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Cx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Qf,useFormState:wg,useActionState:wg,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Jf.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vf,useCacheRefresh:function(){return Vn().memoizedState=Ox.bind(null,ue)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Jg={readContext:Cn,use:lu,useCallback:Hg,useContext:Cn,useEffect:Wf,useImperativeHandle:Fg,useInsertionEffect:zg,useLayoutEffect:Ig,useMemo:Gg,useReducer:uu,useRef:Lg,useState:function(){return uu(ha)},useDebugValue:jf,useDeferredValue:function(t,n){var a=rn();return Vg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=uu(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:_g,useId:qg,useHostTransitionStatus:Qf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var a=rn();return Eg(a,Fe,t,n)},useMemoCache:Vf,useCacheRefresh:Wg,useEffectEvent:Pg},zx={readContext:Cn,use:lu,useCallback:Hg,useContext:Cn,useEffect:Wf,useImperativeHandle:Fg,useInsertionEffect:zg,useLayoutEffect:Ig,useMemo:Gg,useReducer:kf,useRef:Lg,useState:function(){return kf(ha)},useDebugValue:jf,useDeferredValue:function(t,n){var a=rn();return Fe===null?Zf(a,t,n):Vg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=kf(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:_g,useId:qg,useHostTransitionStatus:Qf,useFormState:Ng,useActionState:Ng,useOptimistic:function(t,n){var a=rn();return Fe!==null?Eg(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:Wg,useEffectEvent:Pg};function $f(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var th={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),u=Ia(s);u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,s),n!==null&&(Jn(n,t,s),Io(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),u=Ia(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,s),n!==null&&(Jn(n,t,s),Io(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=Ia(a);s.tag=2,n!=null&&(s.callback=n),n=Ba(t,s,a),n!==null&&(Jn(n,t,a),Io(n,t,a))}};function $g(t,n,a,s,u,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,_):n.prototype&&n.prototype.isPureReactComponent?!wo(a,s)||!wo(u,c):!0}function t_(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&th.enqueueReplaceState(n,n.state,null)}function Ds(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function e_(t){Gl(t)}function n_(t){console.error(t)}function i_(t){Gl(t)}function pu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function a_(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function eh(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){pu(t,n)},a}function s_(t){return t=Ia(t),t.tag=3,t}function r_(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=s.value;t.payload=function(){return u(c)},t.callback=function(){a_(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){a_(n,a,s),typeof u!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function Ix(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ms(n,a,u,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Pu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===tu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Fh(t,s,u)),!1;case 22:return a.flags|=65536,s===tu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Fh(t,s,u)),!1}throw Error(r(435,a.tag))}return Fh(t,s,u),Pu(),!1}if(de)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==xf&&(t=Error(r(422),{cause:s}),No(mi(t,a)))):(s!==xf&&(n=Error(r(423),{cause:s}),No(mi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=mi(s,a),u=eh(t.stateNode,s,u),Uf(t,u),an!==4&&(an=2)),!1;var c=Error(r(520),{cause:s});if(c=mi(c,a),Qo===null?Qo=[c]:Qo.push(c),an!==4&&(an=2),n===null)return!0;s=mi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=eh(a.stateNode,s,t),Uf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(qa===null||!qa.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=s_(u),r_(u,t,a,s),Uf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var nh=Error(r(461)),cn=!1;function pn(t,n,a,s){n.child=t===null?cg(n,null,a,s):Cs(n,t.child,a,s)}function o_(t,n,a,s,u){a=a.render;var c=n.ref;if("ref"in s){var _={};for(var E in s)E!=="ref"&&(_[E]=s[E])}else _=s;return Es(n),s=Bf(t,n,a,_,c,u),E=Ff(),t!==null&&!cn?(Hf(t,n,u),da(t,n,u)):(de&&E&&Wl(n),n.flags|=1,pn(t,n,s,u),n.child)}function l_(t,n,a,s,u){if(t===null){var c=a.type;return typeof c=="function"&&!_f(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,u_(t,n,c,s,u)):(t=Yl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!ch(t,u)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(_,s)&&t.ref===n.ref)return da(t,n,u)}return n.flags|=1,t=oa(c,s),t.ref=n.ref,t.return=n,n.child=t}function u_(t,n,a,s,u){if(t!==null){var c=t.memoizedProps;if(wo(c,s)&&t.ref===n.ref)if(cn=!1,n.pendingProps=s=c,ch(t,u))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,da(t,n,u)}return ih(t,n,a,s,u)}function c_(t,n,a,s){var u=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~c}else s=0,n.child=null;return f_(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Jl(n,c!==null?c.cachePool:null),c!==null?dg(n,c):Lf(),pg(n);else return s=n.lanes=536870912,f_(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(Jl(n,c.cachePool),dg(n,c),Ga(),n.memoizedState=null):(t!==null&&Jl(n,null),Lf(),Ga());return pn(t,n,u,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function f_(t,n,a,s,u){var c=Rf();return c=c===null?null:{parent:ln._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Jl(n,null),Lf(),pg(n),t!==null&&Ms(t,n,s,!0),n.childLanes=u,null}function mu(t,n){return n=gu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function h_(t,n,a){return Cs(n,t.child,null,a),t=mu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function Bx(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(de){if(s.mode==="hidden")return t=mu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(Pf(n),(t=qe)?(t=B0(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,xn=n,qe=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return mu(n,s)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(Pf(n),u)if(n.flags&256)n.flags&=-257,n=h_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(cn||Ms(t,n,a,!1),u=(a&t.childLanes)!==0,cn||u){if(Fa.current===null){if(s=ke,s!==null&&(_=Z(s,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,vs(t,_),Jn(s,t,_),nh;Pu()}n=h_(t,n,a)}else t=c.treeContext,qe=Si(_.nextSibling),xn=n,de=!0,Na=null,vi=!1,t!==null&&Jm(n,t),n=mu(n,s),n.flags|=134221824;return n}return t=oa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function vr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ih(t,n,a,s,u){return Es(n),a=Bf(t,n,a,s,void 0,u),s=Ff(),t!==null&&!cn?(Hf(t,n,u),da(t,n,u)):(de&&s&&Wl(n),n.flags|=1,pn(t,n,a,u),n.child)}function d_(t,n,a,s,u,c){return Es(n),n.updateQueue=null,a=gg(n,s,a,u),mg(t),s=Ff(),t!==null&&!cn?(Hf(t,n,c),da(t,n,c)):(de&&s&&Wl(n),n.flags|=1,pn(t,n,a,c),n.child)}function p_(t,n,a,s,u){if(Es(n),n.stateNode===null){var c=lr,_=a.contextType;typeof _=="object"&&_!==null&&(c=Cn(_)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=th,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},wf(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?Cn(_):lr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&($f(n,a,_,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&th.enqueueReplaceState(c,c.state,null),Fo(n,s,c,u),Bo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,I=Ds(a,E);c.props=I;var W=c.context,it=a.contextType;_=lr,typeof it=="object"&&it!==null&&(_=Cn(it));var ht=a.getDerivedStateFromProps;it=typeof ht=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||W!==_)&&t_(n,c,s,_),za=!1;var k=n.memoizedState;c.state=k,Fo(n,s,c,u),Bo(),W=n.memoizedState,E||k!==W||za?(typeof ht=="function"&&($f(n,a,ht,s),W=n.memoizedState),(I=za||$g(n,a,I,s,k,W,_))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=W),c.props=s,c.state=W,c.context=_,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Df(t,n),_=n.memoizedProps,it=Ds(a,_),c.props=it,ht=n.pendingProps,k=c.context,W=a.contextType,I=lr,typeof W=="object"&&W!==null&&(I=Cn(W)),E=a.getDerivedStateFromProps,(W=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==ht||k!==I)&&t_(n,c,s,I),za=!1,k=n.memoizedState,c.state=k,Fo(n,s,c,u),Bo();var tt=n.memoizedState;_!==ht||k!==tt||za||t!==null&&t.dependencies!==null&&Kl(t.dependencies)?(typeof E=="function"&&($f(n,a,E,s),tt=n.memoizedState),(it=za||$g(n,a,it,s,k,tt,I)||t!==null&&t.dependencies!==null&&Kl(t.dependencies))?(W||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,tt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,tt,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=tt),c.props=s,c.state=tt,c.context=I,s=it):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,vr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Cs(n,t.child,null,u),n.child=Cs(n,null,a,u)):pn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=da(t,n,u),t}function m_(t,n,a,s){return Ss(),n.flags|=256,pn(t,n,a,s),n.child}var ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sh(t){return{baseLanes:t,cachePool:ag()}}function rh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function g_(t,n,a){var s=n.pendingProps,u=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(de){if(u?Ha(n):Ga(),(t=qe)?(t=B0(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,xn=n,qe=null)):t=null,t===null)throw La(n);return sd(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,u?(Ga(),u=n.mode,c=gu({mode:"hidden",children:c},u),s=ys(s,u,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=sh(a),s.childLanes=rh(t,_,a),n.memoizedState=ah,ko(null,s)):(Ha(n),oh(n,c))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return Fx(t,n,c,_,s,I,E,a)}return u?(Ga(),u=s.fallback,c=n.mode,E=t.child,I=E.sibling,s=oa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,I!==null?u=oa(I,u):(u=ys(u,c,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,ko(null,s),s=n.child,u=t.child.memoizedState,u===null?u=sh(a):(c=u.cachePool,c!==null?(E=ln._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=ag(),u={baseLanes:u.baseLanes|a,cachePool:c}),s.memoizedState=u,s.childLanes=rh(t,_,a),n.memoizedState=ah,ko(t.child,s)):(Ha(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function oh(t,n){return n=gu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function gu(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function _u(t,n,a){return Cs(n,t.child,null,a),t=oh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Fx(t,n,a,s,u,c,_,E){if(a)return n.flags&256?(Ha(n),n.flags&=-257,_u(t,n,E)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,null):(Ga(),c=u.fallback,_=n.mode,u=gu({mode:"visible",children:u.children},_),c=ys(c,_,E,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Cs(n,t.child,null,E),u=n.child,u.memoizedState=sh(E),u.childLanes=rh(t,s,E),n.memoizedState=ah,ko(null,u));if(Ha(n),sd(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,No({value:u,source:null,stack:null})),_u(t,n,E)}if(cn||Ms(t,n,E,!1),s=(E&t.childLanes)!==0,cn||s){if(Fa.current!==null)return _u(t,n,E);if(s=ke,s!==null&&(u=Z(s,E),u!==0&&u!==_.retryLane))throw _.retryLane=u,vs(t,u),Jn(s,t,u),nh;return ad(c)||Pu(),_u(t,n,E)}return ad(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,qe=Si(c.nextSibling),xn=n,de=!0,Na=null,vi=!1,t!==null&&Jm(n,t),n=oh(n,u.children),n.flags|=134221824,n)}function __(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Zl(t.return,n,a)}function v_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&au(a)===null&&(n=t),t=t.sibling}return n}function vu(t,n,a,s,u,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=c)}function lh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function uh(t,n,a){var s=n.pendingProps,u=s.revealOrder,c=s.tail;s=s.children;var _=Dn.current;if(n.flags&128)return Ho(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,Ho(n,_),u==="backwards"&&t!==null?(lh(t),pn(t,n,s,a),lh(t)):pn(t,n,s,a),s=de?Uo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&__(t,a,n);else if(t.tag===19)__(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=v_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,lh(n)),vu(n,!0,u,null,c,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&au(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}vu(n,!0,a,null,c,s);break;case"together":vu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=v_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),vu(n,!1,u,a,c,s)}return n.child}function y_(t,n,a){var s=n.pendingProps;return Oa(n,n.type,s.value),pn(t,n,s.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ms(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ch(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Kl(t)))}function Hx(t,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Oa(n,ln,t.memoizedState.cache),Ss();break;case 27:case 5:yt(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ha(n),n.flags|=128,null;s=Ms(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?g_(t,n,a):(Ha(n),t=da(t,n,a),t!==null?t.sibling:null)}Ha(n);break;case 19:if(n.flags&128)return uh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ms(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return uh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ho(n,Dn.current),s)break;return null;case 22:return n.lanes=0,c_(t,n,a,n.pendingProps);case 24:Oa(n,ln,t.memoizedState.cache)}return da(t,n,a)}function S_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!ch(t,a)&&(n.flags&128)===0)return cn=!1,Hx(t,n,a);cn=(t.flags&131072)!==0}else cn=!1,de&&(n.flags&1048576)!==0&&Qm(n,Uo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=As(n.elementType),n.type=t,typeof t=="function")_f(t)?(s=Ds(t,s),n.tag=1,n=p_(null,n,t,s,a)):(n.tag=0,n=ih(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===Y){n.tag=11,n=o_(null,n,t,s,a);break t}else if(u===vt){n.tag=14,n=l_(null,n,t,s,a);break t}else if(u===ct){n.tag=10,n.type=t,n=y_(null,n,a);break t}}throw n=Vt(t)||t,Error(r(306,n,""))}}return n;case 0:return ih(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Ds(s,n.pendingProps),p_(t,n,s,u,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;u=c.element,Df(t,n),Fo(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Oa(n,ln,s),s!==c.cache&&Tf(n,[ln],a,!0),Bo(),s=_.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=m_(t,n,s,a);break t}else if(s!==u){u=mi(Error(r(424)),n),No(u),n=m_(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=Si(t.firstChild),xn=n,de=!0,Na=null,vi=!0,a=cg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ss(),s===u){n=da(t,n,a);break t}pn(t,n,s,a)}n=n.child}return n;case 26:return vr(t,n),t===null?(a=Y0(n.type,null,n.pendingProps,null))?n.memoizedState=a:de||(n.stateNode=T0(n.type,n.pendingProps,P.current,n)):n.memoizedState=Y0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&de&&(s=n.stateNode=G0(n.type,n.pendingProps,P.current),xn=n,vi=!0,u=qe,Za(n.type)?(rd=u,qe=Si(s.firstChild)):qe=u),pn(t,n,n.pendingProps.children,a),vr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&de&&((u=s=qe)&&(s=OM(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,xn=n,qe=Si(s.firstChild),vi=!1,u=!0):u=!1),u||La(n)),yt(n),u=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,s=c.children,Qh(u,c)?s=null:_!==null&&Qh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Bf(t,n,wx,null,null,a),zr._currentValue=u),vr(t,n),pn(t,n,s,a),n.child;case 6:return t===null&&de&&((t=a=qe)&&(a=PM(a,n.pendingProps,vi),a!==null?(n.stateNode=a,xn=n,qe=null,t=!0):t=!1),t||La(n)),null;case 13:return g_(t,n,a);case 4:return nt(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Cs(n,null,s,a):pn(t,n,s,a),n.child;case 11:return o_(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,vr(t,n),pn(t,n,s,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return y_(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Es(n),u=Cn(u),s=s(u),n.flags|=1,pn(t,n,s,a),n.child;case 14:return l_(t,n,n.type,n.pendingProps,a);case 15:return u_(t,n,n.type,n.pendingProps,a);case 19:return uh(t,n,a);case 31:return Bx(t,n,a);case 22:return c_(t,n,a,n.pendingProps);case 24:return Es(n),s=Cn(ln),t===null?(u=Rf(),u===null&&(u=ke,c=bf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:s,cache:u},wf(n),Oa(n,ln,u)):((t.lanes&a)!==0&&(Df(t,n),Fo(n,null,null,a),Bo()),u=t.memoizedState,c=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Oa(n,ln,s)):(s=c.cache,Oa(n,ln,s),s!==u.cache&&Tf(n,[ln],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:de&&Wl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:vr(t,n),pn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function pa(t){t.flags|=4}function fh(t,n,a,s,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Z0(n,s):Z0(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(e0())t.flags|=8192;else throw Rs=tu,Cf}else t.flags&=-16777217}function x_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!K0(n))if(e0())t.flags|=8192;else throw Rs=tu,Cf}function yu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Dl():536870912,t.lanes|=n,Er|=n)}function Yo(t,n){if(!de)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Gx(t,n,a){var s=n.pendingProps;switch(Sf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ca(ln),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(fr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mf())),We(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(pa(n),c!==null?(We(n),x_(n,c)):(We(n),fh(n,u,null,s,a))):c?c!==t.memoizedState?(pa(n),We(n),x_(n,c)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&pa(n),We(n),fh(n,u,t,s,a)),null;case 27:if(mt(n),a=P.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return We(n),n.subtreeFlags&=-33554433,null}t=xe.current,fr(n)?$m(n):(t=G0(u,s,a),n.stateNode=t,pa(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return We(n),n.subtreeFlags&=-33554433,null}if(c=xe.current,fr(n))$m(n);else{var _=nl(P.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}c[bt]=n,c[Dt]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(Nn(c,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&pa(n)}}return We(n),n.subtreeFlags&=-33554433,fh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=P.current,fr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=xn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[bt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||S0(t.nodeValue,a)),t||La(n,!0)}else t=nl(t).createTextNode(s),t[bt]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=fr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[bt]=n}else Ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return We(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=fr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[bt]=n}else Ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),u=!1}else u=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yu(n,n.updateQueue),We(n),null);case 4:return gt(),t===null&&qh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return ca(n.type),We(n),null;case 19:if(zf(n),s=n.memoizedState,s===null)return We(n),null;if(u=(n.flags&128)!==0,c=s.rendering,c===null)if(u)Yo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=au(t),c!==null){for(n.flags|=128,Yo(s,!1),t=c.updateQueue,n.updateQueue=t,yu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)jm(a,t),a=a.sibling;return Ho(n,Dn.current&1|2),de&&la(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>Uu&&(n.flags|=128,u=!0,Yo(s,!1),n.lanes=4194304)}else{if(!u)if(t=au(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,yu(n,t),Yo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!de)return We(n),null}else 2*X()-s.renderingStartTime>Uu&&a!==536870912&&(n.flags|=128,u=!0,Yo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,c=Dn.current,c=u?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||de?Ho(n,c):(a=c,Ct(wn,n),Ct(Dn,a),Bn===null&&(Bn=n)),de&&la(n,s.treeForkCount),t}return We(n),null;case 22:case 23:return ai(n),Of(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&yu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Qt(bs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(ln),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(r(156,n.tag))}function Vx(t,n){switch(Sf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(ln),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Ss()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ss()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return ca(n.type),null;case 22:case 23:return ai(n),Of(),t!==null&&Qt(bs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(ln),null;case 25:return null;default:return null}}function M_(t,n){switch(Sf(n),n.tag){case 3:ca(ln),gt();break;case 26:case 27:case 5:mt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:zf(n);break;case 10:ca(n.type);break;case 22:case 23:ai(n),Of(),t!==null&&Qt(bs);break;case 24:ca(ln)}}function qo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var c=a.create,_=a.inst;s=c(),_.destroy=s}a=a.next}while(a!==u)}}catch(E){ze(n,n.return,E)}}function Va(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var c=u.next;s=c;do{if((s.tag&t)===t){var _=s.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,u=n;var I=a,W=E;try{W()}catch(it){ze(u,I,it)}}}s=s.next}while(s!==c)}}catch(it){ze(n,n.return,it)}}function E_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{hg(n,a)}catch(s){ze(t,t.return,s)}}}function T_(t,n,a){a.props=Ds(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ze(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,c=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=U0(c)),s=u.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);m(t.child,!1,NM,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){ze(t,n,E)}}function Un(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){ze(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(t,n,u)}else a.current=null}function Su(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)I0(t.stateNode,n[a])}function b_(t){for(var n=t.return;n!==null&&(dh(n)&&I0(t.stateNode,n.stateNode),!hh(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(dh(n)&&LM(t.stateNode,n.stateNode),!hh(n));)n=n.return}function hh(t){return t.tag===5||t.tag===3||t.tag===27}function dh(t){return t&&t.tag===7&&t.stateNode!==null}function ph(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){ze(t,t.return,u)}}function mh(t,n,a){try{var s=t.stateNode;pM(s,t.type,a,n),s[Dt]=n}catch(u){ze(t,t.return,u)}}function A_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function gh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||A_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _h(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),Su(t,s),Ue=!0;else if(u!==4&&(u===27&&(Su(t,s),s=null,Za(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(_h(t,n,a,s),t=t.sibling;t!==null;)_h(t,n,a,s),t=t.sibling}function xu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Su(t,s),Ue=!0;else if(u!==4&&(u===27&&(Su(t,s),s=null,Za(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(xu(t,n,a,s),t=t.sibling;t!==null;)xu(t,n,a,s),t=t.sibling}function R_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Nn(n,s,a),n[bt]=t,n[Dt]=a}catch(c){ze(t,t.return,c)}}var Mu=!1,si=null;function C_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Mu=!0)}var Xi=null;function w_(){var t=Xi;return Xi=null,t}var Zn=0;function yr(t,n,a,s,u){return Zn=0,D_(t.child,n,a,s,u)}function D_(t,n,a,s,u){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var E=td(_);s.push(E),E.view&&(c=!0)}else c||td(_).view&&(c=!0);Mu=!0,w0(_,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||D_(t.child,n,a,s,u)&&(c=!0));t=t.sibling}return c}function ki(t,n){for(;t!==null;)t.tag===5?D0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Eu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Eu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(yr(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function vh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=sa(s,a),c=ra(s.default,a.paired?s.share:s.enter);c!=="none"?yr(t,u,c,null,!1)?(Eu(t),a.paired||n||Rr(t,s.onEnter)):ki(t.child,!1):Eu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vh(t,n),t=t.sibling;else Eu(t)}function yh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var c=ra(a.default,a.share);if(c!=="none"&&(yr(t,s,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Rr(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}yh(t)}t=t.sibling}}}function Sh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),s=si!==null?si.get(a):void 0,u=ra(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(yr(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,si.delete(a),Rr(t,n.onShare)):Rr(t,n.onExit):ki(t.child,!1)),si!==null&&yh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sh(t),t=t.sibling;else si!==null&&yh(t)}function U_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&yr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U_(t);t=t.sibling}}function xh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}xh(t)}t=t.sibling}}function Tu(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),xh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Tu(t),t=t.sibling;else xh(t)}function N_(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&N_(t),t=t.sibling}function Mh(t,n,a,s,u,c,_){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&Zn<c.length){var W=c[Zn],it=td(I);(W.view||it.view)&&(E=!0);var ht;if(ht=(t.flags&4)===0)if(it.clip)ht=!0;else{ht=W.rect;var k=it.rect;ht=ht.y!==k.y||ht.x!==k.x||ht.height!==k.height||ht.width!==k.width}ht&&(t.flags|=4),it.abs?it=!W.abs:(W=W.rect,it=it.rect,it=W.height!==it.height||W.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&w0(I,Zn===0?a:a+"_"+Zn,u),E&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(I,Zn===0?s:s+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Mh(t,n.child,a,s,u,c,_)&&(E=!0));n=n.sibling}return E}function L_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=sa(a,s),c=ra(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Zn=0,u=Mh(s,E,u,u,c,_,!1),(t.flags&4)!==0&&u&&Rr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&L_(t);t=t.sibling}}var Mn=!1,Oe=!1,Yi=!1,Eh=!1,O_=typeof WeakSet=="function"?WeakSet:Set,En=null,qi=!1,jo=!1,bu=!1,Th=!1;function Xx(t,n,a){if(t=t.containerInfo,Zh=Ir,t=Bm(t),cf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var c=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var E=0,I=-1,W=-1,it=0,ht=0,k=t,tt=null;e:for(;;){for(var wt;k!==s||c!==0&&k.nodeType!==3||(I=E+c),k!==_||u!==0&&k.nodeType!==3||(W=E+u),k.nodeType===3&&(E+=k.nodeValue.length),(wt=k.firstChild)!==null;)tt=k,k=wt;for(;;){if(k===t)break e;if(tt===s&&++it===c&&(I=E),tt===_&&++ht===u&&(W=E),(wt=k.nextSibling)!==null)break;k=tt,tt=k.parentNode}k=wt}s=I===-1||W===-1?null:{start:I,end:W}}else s=null}s=s||{start:0,end:0}}else s=null;for(Kh={focusedElem:t,selectionRange:s},Ir=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&Sh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&C_(t),Au(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Sh(s),Au(a);continue}else if(s!==null&&s.memoizedState!==null){a&&C_(t),Au(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&U_(t),Au(a))}}si=null}function Au(t){for(;En!==null;){var n=En,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var _=Ds(n.type,u);a=c.getSnapshotBeforeUpdate(_,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){ze(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)id(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":id(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=sa(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=ra(u.default,u.update),u!=="none"&&yr(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function P_(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),s&4&&qo(5,a);break;case 1:if(Wi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){ze(a,a.return,_)}else{var u=Ds(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ze(a,a.return,_)}}s&64&&E_(a),s&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{hg(t,n)}catch(_){ze(a,a.return,_)}}break;case 27:n===null&&s&4&&R_(a);case 26:case 5:Wi(t,a),n===null&&s&4&&ph(a),s&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),s&4&&F_(t,a);break;case 13:Wi(t,a),s&4&&H_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=eM.bind(null,a),zM(t,a))));break;case 22:if(s=a.memoizedState!==null||Mn,!s){var c=n!==null&&n.memoizedState!==null||Oe;n=Mn,u=Oe,Mn=s,(Oe=c)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ri(t,a,s)):Wi(t,a),Mn=n,Oe=u}break;case 30:Wi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:Wi(t,a)}}function bh(t,n){for(t=t.child;t!==null;)z_(t,n),t=t.sibling}function z_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){ze(t,t.return,I)}Ah(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(I){ze(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?C0(E,!0):C0(t.stateNode,!1)}catch(I){ze(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&bh(t,n);break;default:bh(t,n)}}function Ah(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:z_(a,s);break t;case 22:a.memoizedState===null&&Ah(a,s);break t;default:Ah(a,s)}}t=t.sibling}}function I_(t){var n=t.alternate;n!==null&&(t.alternate=null,I_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ve(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Kn=!1;function bi(t,n,a){for(a=a.child;a!==null;)B_(t,n,a),a=a.sibling}function B_(t,n,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Oe||Un(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Un(a,n),Wo(a);var s=tn,u=Kn;Za(a.type)&&(tn=a.stateNode,Kn=!1),bi(t,n,a),V0(a.stateNode,a.type,a.memoizedProps),tn=s,Kn=u;break;case 5:Oe||Un(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),s=tn,u=Kn,tn=null,bi(t,n,a),tn=s,Kn=u,tn!==null)if(Kn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Ue=!0}catch(c){ze(a,n,c)}else try{tn.removeChild(a.stateNode),Ue=!0}catch(c){ze(a,n,c)}break;case 18:tn!==null&&(Kn?(t=tn,R0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Br(t)):R0(tn,a.stateNode));break;case 4:s=tn,u=Kn,tn=a.stateNode.containerInfo,Kn=!0,bi(t,n,a),tn=s,Kn=u;break;case 0:case 11:case 14:case 15:Va(2,a,n),Oe||Va(4,a,n),bi(t,n,a);break;case 1:Oe||(Un(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&T_(a,n,s)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:Oe=(s=Oe)||a.memoizedState!==null,bi(t,n,a),Oe=s;break;case 30:Un(a,n),bi(t,n,a);break;case 7:Oe||Un(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function F_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Br(t)}catch(a){ze(n,n.return,a)}}}function H_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Br(t)}catch(a){ze(n,n.return,a)}}function kx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new O_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new O_),n;default:throw Error(r(435,t.tag))}}function Ru(t,n){var a=kx(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=nM.bind(null,t,s);s.then(u,u)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var c=s[u],_=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(Za(I.type)){tn=I.stateNode,Kn=!1;break t}break;case 5:tn=I.stateNode,Kn=!1;break t;case 3:case 4:tn=I.stateNode.containerInfo,Kn=!0;break t}I=I.return}if(tn===null)throw Error(r(160));B_(_,E,c),tn=null,Kn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)G_(n,t,a),n=n.sibling}var Ai=null;function G_(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var _=s[c];_.ref.impl=_.nextImpl}Xn(n,t,a),kn(t),u&4&&(Va(3,t,t.return),qo(3,t),Va(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),u&512&&(Oe||s===null||Un(s,s.return)),u&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ai,Xn(n,t,a),kn(t),u&512&&(Oe||s===null||Un(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=T0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ye]||s[bt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Nn(s,n,a),s[bt]=t,Ze(s),n=s;break t;case"link":if(c=j0("link","href",u).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}s=u.createElement(n),Nn(s,n,a),u.head.appendChild(s);break;case"meta":if(c=j0("meta","content",u).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}s=u.createElement(n),Nn(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[bt]=t,Ze(s),n=s}t.stateNode=n}else Mn||cd(c,t.type,t.stateNode);else t.stateNode=W0(c,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Oe||n.parentNode.removeChild(n)):u.count--,a===null?Mn||cd(c,t.type,t.stateNode):W0(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&mh(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),kn(t),u&512&&(Oe||s===null||Un(s,s.return)),s!==null&&u&4&&mh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Yi,Yi=!1,Xn(n,t,a),Yi=c,kn(t),u&512&&(Oe||s===null||Un(s,s.return)),t.flags&32){n=t.stateNode;try{er(n,""),Ue=!0}catch(it){ze(t,t.return,it)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,mh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Eh=!0);break;case 6:if(Xn(n,t,a),kn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(it){ze(t,t.return,it)}}break;case 3:if(Ue=!1,Vu=null,c=Ai,Ai=il(n.containerInfo),Xn(n,t,a),Ai=c,kn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Br(n.containerInfo)}catch(it){ze(t,t.return,it)}Eh&&(Eh=!1,V_(t)),Ue=!1;break;case 4:u=Yi,Yi=Mn,s=lm(),c=Ai,Ai=il(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Ai=c,Ue&&jo&&(bu=!0),Ue=s,Yi=u;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ru(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Du=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ru(t,n)));break;case 22:c=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var E=Mn,I=Oe,W=Yi;Mn=E||c,Yi=W||c,Oe=I||_,Xn(n,t,a),Oe=I,Yi=W,Mn=E,kn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||_||Mn||Oe||(n=_||Oe,a=Mn,s=Oe,Mn=c||Mn,Oe=n,Xa(t,2),Mn=a,Oe=s),!c&&Yi||bh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ru(t,a))));break;case 19:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ru(t,n)));break;case 30:u&512&&(Oe||s===null||Un(s,s.return)),u=lm(),c=jo,_=(a&335544064)===a,E=t.memoizedProps,jo=_&&ra(E.default,E.update)!=="none",Xn(n,t,a),kn(t),_&&s!==null&&Ue&&(t.flags|=4),jo=c,Ue=u;break;case 21:break;case 7:u&512&&(Oe||s===null||Un(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(A_(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(dh(u)){var c=u.stateNode;s===null?s=[c]:s.push(c)}if(hh(u))break;u=u.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,I=gh(t);xu(t,I,E,_);break;case 5:var W=a.stateNode;a.flags&32&&(er(W,""),a.flags&=-33);var it=gh(t);xu(t,it,W,_);break;case 3:case 4:var ht=a.stateNode.containerInfo,k=gh(t);_h(t,k,ht,_);break;default:throw Error(r(161))}}catch(tt){ze(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function V_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;V_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ir=!0,n.reset(),Ir=!1),t=t.sibling}}function Sr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)X_(n,t),n=n.sibling;else L_(n)}function X_(t,n){var a=t.alternate;if(a===null)vh(t,!1);else switch(t.tag){case 3:if(Th=qi=!1,w_(),Sr(n,t),!qi&&!bu){if(t=Xi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];D0(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Th=!0}Xi=null;break;case 5:Sr(n,t);break;case 4:s=qi,qi=!1,Sr(n,t),qi&&(bu=!0),qi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?vh(t,!1):Sr(n,t));break;case 30:s=qi,u=w_(),qi=!1,Sr(n,t),qi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=sa(c,_),_=sa(a.memoizedProps,_);var E=ra(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=Mh(t,a,n,_,E,c,!0),Zn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rr(t,t.memoizedProps.onUpdate),Xi=u):u!==null&&(u.push.apply(u,Xi),Xi=u),qi=(t.flags&32)!==0?!0:s;break;default:Sr(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)P_(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Va(4,a,a.return),Xa(a,s);break;case 1:Un(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&T_(a,a.return,u),Xa(a,s);break;case 27:(s&2)!==0&&V0(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),Xa(a,s);break;case 6:Wo(a);break;case 26:Un(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Oe||u.parentNode.removeChild(u),Xa(a,s);break;case 22:a.memoizedState===null&&Xa(a,s);break;case 30:Un(a,a.return),Xa(a,s);break;case 7:Un(a,a.return);default:Xa(a,s)}t=t.sibling}}function Ri(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,c=n,_=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ri(u,c,a),qo(4,c);break;case 1:if(Ri(u,c,a),s=c,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){ze(s,s.return,it)}if(s=c,u=s.updateQueue,u!==null){var I=s.stateNode;try{var W=u.shared.hiddenCallbacks;if(W!==null)for(u.shared.hiddenCallbacks=null,u=0;u<W.length;u++)fg(W[u],I)}catch(it){ze(s,s.return,it)}}E&&_&64&&E_(c),Vi(c,c.return);break;case 27:(a&2)!==0&&R_(c);case 5:c.tag!==5&&c.tag!==27||b_(c),Ri(u,c,a),E&&s===null&&_&4&&ph(c),Vi(c,c.return);break;case 6:b_(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||Mn||cd(il(I.ownerDocument),c.type,I),Ri(u,c,a),E&&s===null&&_&4&&ph(c),Vi(c,c.return);break;case 12:Ri(u,c,a);break;case 31:Ri(u,c,a),E&&_&4&&F_(u,c);break;case 13:Ri(u,c,a),E&&_&4&&H_(u,c);break;case 22:c.memoizedState===null&&Ri(u,c,a),Vi(c,c.return);break;case 30:Ri(u,c,a),Vi(c,c.return);break;case 7:Vi(c,c.return);default:Ri(u,c,a)}n=n.sibling}}function Rh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function Ch(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function yi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)k_(t,n,a,s),n=n.sibling;else u&&N_(n)}function k_(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Tu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,s),c&2048&&qo(9,n);break;case 1:yi(t,n,a,s);break;case 3:yi(t,n,a,s),u&&Th&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Lo(c)));break;case 12:if(c&2048){yi(t,n,a,s),c=n.stateNode;try{var _=n.memoizedProps,E=_.id,I=_.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(W){ze(n,n.return,W)}}else yi(t,n,a,s);break;case 31:yi(t,n,a,s);break;case 13:yi(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Tu(E),_._visibility&2?yi(t,n,a,s):Zo(t,n)):(u&&E!==null&&E.memoizedState!==null&&Tu(n),_._visibility&2?yi(t,n,a,s):(_._visibility|=2,xr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Rh(E,n);break;case 24:yi(t,n,a,s),c&2048&&Ch(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(ki(c.child,!0),ki(n.child,!0))),yi(t,n,a,s);break;default:yi(t,n,a,s)}}function xr(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,E=a,I=s,W=_.flags;switch(_.tag){case 0:case 11:case 15:xr(c,_,E,I,u),qo(8,_);break;case 23:break;case 22:var it=_.stateNode;_.memoizedState!==null?it._visibility&2?xr(c,_,E,I,u):Zo(c,_):(it._visibility|=2,xr(c,_,E,I,u)),u&&W&2048&&Rh(_.alternate,_);break;case 24:xr(c,_,E,I,u),u&&W&2048&&Ch(_.alternate,_);break;default:xr(c,_,E,I,u)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:Zo(a,s),u&2048&&Rh(s.alternate,s);break;case 24:Zo(a,s),u&2048&&Ch(s.alternate,s);break;default:Zo(a,s)}n=n.sibling}}var Us=8192;function Ns(t,n,a){if(t.subtreeFlags&Us)for(t=t.child;t!==null;)Y_(t,n,a),t=t.sibling}function Y_(t,n,a){switch(t.tag){case 26:Ns(t,n,a),t.flags&Us&&(t.memoizedState!==null?KM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&J0(a,t)));break;case 5:Ns(t,n,a),t.flags&Us&&(t=t.stateNode,(n&335544128)===n&&J0(a,t));break;case 3:case 4:var s=Ai;Ai=il(t.stateNode.containerInfo),Ns(t,n,a),Ai=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Us,Us=16777216,Ns(t,n,a),Us=s):Ns(t,n,a));break;case 30:if((t.flags&Us)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(s,u)}Ns(t,n,a);break;default:Ns(t,n,a)}}function q_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,j_(s,t)}q_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)W_(t),t=t.sibling}function W_(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&Va(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Cu(t)):Ko(t);break;default:Ko(t)}}function Cu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,j_(s,t)}q_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),Cu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Cu(n));break;default:Cu(n)}t=t.sibling}}function j_(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var u=s.sibling,c=s.return;if(I_(s),s===a){En=null;break t}if(u!==null){u.return=c,En=u;break t}En=c}}}var Yx={getCacheForType:function(t){var n=Cn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(ln).controller.signal}},qx=typeof WeakMap=="function"?WeakMap:Map,Le=0,ke=null,ye=null,Ee=0,Pe=0,ri=null,ka=!1,Mr=!1,wh=!1,ma=0,an=0,Ya=0,Ls=0,wu=0,oi=0,Er=0,Qo=null,Qn=null,Dh=!1,Du=0,Z_=0,Uu=1/0,Nu=null,qa=null,en=0,Ci=null,Os=null,ji=0,Uh=0,Nh=null,K_=null,Tr=null,br=null,Ar=null,Jo=0,Lu=null;function li(){return(Le&2)!==0&&Ee!==0?Ee&-Ee:Tt.T!==null?Vh():K()}function Q_(){if(oi===0)if((Ee&536870912)===0||de){var t=ps;ps<<=1,(ps&3932160)===0&&(ps=262144),oi=t}else oi=536870912;return t=wn.current,t!==null&&(t.flags|=32),oi}function Rr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=U0(sa(t.memoizedProps,a))),br===null&&(br=[]),br.push(n.bind(null,s))}}function Jn(t,n,a){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Cr(t,0),Wa(t,Ee,oi,!1)),ms(t,a),((Le&2)===0||t!==ke)&&(t===ke&&((Le&2)===0&&(Ls|=a),an===4&&Wa(t,Ee,oi,!1)),Zi(t))}function J_(t,n,a){if((Le&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),u=s?Zx(t,n):Oh(t,n,!0),c=s;do{if(u===0){Mr&&!s&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Wx(a)){u=Oh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;u=Qo;var I=E.current.memoizedState.isDehydrated;if(I&&(Cr(E,_).flags|=256),_=Oh(E,_,!1),_!==2&&_!==6){if(wh&&!I){E.errorRecoveryDisabledLanes|=c,Ls|=c,u=4;break t}c=Qn,Qn=u,c!==null&&(Qn===null?Qn=c:Qn.push.apply(Qn,c))}u=_}if(c=!1,u!==2)continue}}if(u===1){Cr(t,0),Wa(t,n,0,!0);break}t:{switch(s=t,c=u,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(s,n,oi,!ka);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Du+300-X(),10<u)){if(Wa(s,n,oi,!ka),ea(s,0,!0)!==0)break t;ji=n,s.timeoutHandle=$h($_.bind(null,s,a,Qn,Nu,Dh,n,oi,Ls,Er,ka,c,"Throttled",-0,0),u);break t}$_(s,a,Qn,Nu,Dh,n,oi,Ls,Er,ka,c,null,-0,0)}}break}while(!0);Zi(t)}function $_(t,n,a,s,u,c,_,E,I,W,it,ht,k,tt){t.timeoutHandle=-1;var wt=n.subtreeFlags,Yt=(c&335544064)===c;if(ht=null,(Yt||wt&8192||(wt&16785408)===16785408)&&(ht={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},si=null,Y_(n,c,ht),Yt&&(wt=ht,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=rl.bind(wt),Yt.finished.then(wt,wt))),wt=(c&62914560)===c?Du-X():(c&4194048)===c?Z_-X():0,wt=QM(ht,wt),wt!==null)){ji=c,t.cancelPendingCommit=wt(o0.bind(null,t,n,c,a,s,u,_,E,I,W,it,ht,null,k,tt)),Wa(t,c,_,!W);return}o0(t,n,c,a,s,u,_,E,I,W,it,ht)}function Wx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],c=u.getSnapshot;u=u.value;try{if(!ii(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,s){n=So(t,n),n&=~wu,n&=~Ls,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var c=31-zn(u),_=1<<c;s[c]=-1,u&=~_}a!==0&&Ul(t,a,n)}function Ou(){return(Le&6)===0?($o(0),!1):!0}function Lh(){if(ye!==null){if(Pe===0)var t=ye.return;else t=ye,ua=xs=null,Gf(t),pr=null,zo=0,t=ye;for(;t!==null;)M_(t.alternate,t),t=t.return;ye=null}}function Cr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,_M(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Lh(),ke=t,ye=a=oa(t.current,null),Ee=n,Pe=0,ri=null,ka=!1,Mr=Ra(t,n),wh=!1,Er=oi=wu=Ls=Ya=an=0,Qn=Qo=null,Dh=!1,ma=So(t,n),Vl(),a}function t0(t,n){ue=null,Tt.H=du,n===dr||n===$l?(n=og(),Pe=3):n===Cf?(n=og(),Pe=4):Pe=n===nh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,ye===null&&(an=1,pu(t,mi(n,t.current)))}function e0(){var t=wn.current;return t===null?!0:(Ee&4194048)===Ee?Bn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Bn:!1}function n0(){var t=Tt.H;return Tt.H=du,t===null?du:t}function i0(){var t=Tt.A;return Tt.A=Yx,t}function Pu(){an=4,ka||(Ee&4194048)!==Ee&&wn.current!==null||(Mr=!0),(Ya&134217727)===0&&(Ls&134217727)===0||ke===null||Wa(ke,Ee,oi,!1)}function Oh(t,n,a){var s=Le;Le|=2;var u=n0(),c=i0();(ke!==t||Ee!==n)&&(Nu=null,Cr(t,n)),n=!1;var _=an;t:do try{if(Pe!==0&&ye!==null){var E=ye,I=ri;switch(Pe){case 8:Lh(),_=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var W=Pe;if(Pe=0,ri=null,wr(t,E,I,W),a&&Mr){_=0;break t}break;default:W=Pe,Pe=0,ri=null,wr(t,E,I,W)}}jx(),_=an;break}catch(it){t0(t,it)}while(!0);return n&&t.shellSuspendCounter++,ua=xs=null,Le=s,Tt.H=u,Tt.A=c,ye===null&&(ke=null,Ee=0,Vl()),_}function jx(){for(;ye!==null;)a0(ye)}function Zx(t,n){var a=Le;Le|=2;var s=n0(),u=i0();ke!==t||Ee!==n?(Nu=null,Uu=X()+500,Cr(t,n)):Mr=Ra(t,n);t:do try{if(Pe!==0&&ye!==null){n=ye;var c=ri;e:switch(Pe){case 1:Pe=0,ri=null,wr(t,n,c,1);break;case 2:case 9:if(sg(c)){Pe=0,ri=null,s0(n);break}n=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),Zi(t)},c.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:sg(c)?(Pe=0,ri=null,s0(n)):(Pe=0,ri=null,wr(t,n,c,7));break;case 5:var _=null;switch(ye.tag){case 26:_=ye.memoizedState;case 5:case 27:var E=ye;if(_?K0(_):E.stateNode.complete){Pe=0,ri=null;var I=E.sibling;if(I!==null)ye=I;else{var W=E.return;W!==null?(ye=W,zu(W)):ye=null}break e}}Pe=0,ri=null,wr(t,n,c,5);break;case 6:Pe=0,ri=null,wr(t,n,c,6);break;case 8:Lh(),an=6;break t;default:throw Error(r(462))}}Kx();break}catch(it){t0(t,it)}while(!0);return ua=xs=null,Tt.H=s,Tt.A=u,Le=a,ye!==null?0:(ke=null,Ee=0,Vl(),an)}function Kx(){for(;ye!==null&&!le();)a0(ye)}function a0(t){var n=S_(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?zu(t):ye=n}function s0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=d_(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=d_(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Gf(n);var s=n;s===xn&&(de?(jl(s),s.tag===5&&s.stateNode!=null&&(qe=s.stateNode)):(jl(s),de=!0));default:M_(a,n),n=ye=jm(n,ma),n=S_(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?zu(t):ye=n}function wr(t,n,a,s){ua=xs=null,Gf(n),pr=null,zo=0;var u=n.return;try{if(Ix(t,u,n,a,Ee)){an=1,pu(t,mi(a,t.current)),ye=null;return}}catch(c){if(u!==null)throw ye=u,c;an=1,pu(t,mi(a,t.current)),ye=null;return}n.flags&32768?(de||s===1?t=!0:Mr||(Ee&536870912)!==0?t=!1:(ka=t=!0,(s===2||s===9||s===3||s===6)&&(s=wn.current,s!==null&&s.tag===13&&(s.flags|=16384))),r0(n,t)):zu(n)}function zu(t){var n=t;do{if((n.flags&32768)!==0){r0(n,ka);return}t=n.return;var a=Gx(n.alternate,n,ma);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);an===0&&(an=5)}function r0(t,n){do{var a=Vx(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);an=6,ye=null}function o0(t,n,a,s,u,c,_,E,I,W,it,ht){t.cancelPendingCommit=null;do Iu();while(en!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===ke&&(ye=ke=null,Ee=0),Os=n,Ci=t,ji=a,Nh=u,K_=s,Qx(t,n,a,_,E,I,ht)}}function Qx(t,n,a,s,u,c,_){var E=n.lanes|n.childLanes;if(Uh=E,E|=mf,Yc(t,a,E,s,u,c),br=null,(a&335544064)===a?(Ar=bx(t),s=10262):(Ar=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,iM(Ot,function(){return Bh(),null})):(t.callbackNode=null,t.callbackPriority=0),Mu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null,u=Pt.p,Pt.p=2,c=Le,Le|=4;try{Xx(t,n,a)}finally{Le=c,Pt.p=u,Tt.T=s}}en=1,Mu?Tr=EM(_,t.containerInfo,Ar,Ph,zh,$x,Ih,Bh,Jx):(Ph(),zh(),Ih())}function Jx(t){if(en!==0){var n=Ci.onRecoverableError;n(t,{componentStack:null})}}function $x(){en===3&&(en=0,X_(Os,Ci),en=4)}function Ph(){if(en===1){en=0;var t=Ci,n=Os,a=ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null;var u=Pt.p;Pt.p=2;var c=Le;Le|=4;try{jo=bu=!1,G_(n,t,a),a=Kh;var _=Bm(t.containerInfo),E=a.focusedElem,I=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&Im(E.ownerDocument.documentElement,E)){if(I!==null&&cf(E)){var W=I.start,it=I.end;if(it===void 0&&(it=W),"selectionStart"in E)E.selectionStart=W,E.selectionEnd=Math.min(it,E.value.length);else{var ht=E.ownerDocument||document,k=ht&&ht.defaultView||window;if(k.getSelection){var tt=k.getSelection(),wt=E.textContent.length,Yt=Math.min(I.start,wt),ce=I.end===void 0?Yt:Math.min(I.end,wt);!tt.extend&&Yt>ce&&(_=ce,ce=Yt,Yt=_);var q=zm(E,Yt),V=zm(E,ce);if(q&&V&&(tt.rangeCount!==1||tt.anchorNode!==q.node||tt.anchorOffset!==q.offset||tt.focusNode!==V.node||tt.focusOffset!==V.offset)){var $=ht.createRange();$.setStart(q.node,q.offset),tt.removeAllRanges(),Yt>ce?(tt.addRange($),tt.extend(V.node,V.offset)):($.setEnd(V.node,V.offset),tt.addRange($))}}}}for(ht=[],tt=E;tt=tt.parentNode;)tt.nodeType===1&&ht.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<ht.length;E++){var ft=ht[E];ft.element.scrollLeft=ft.left,ft.element.scrollTop=ft.top}}Ir=!!Zh,Kh=Zh=null}finally{Le=c,Pt.p=u,Tt.T=s}}t.current=n,en=2}}function zh(){if(en===2){en=0;var t=Ci,n=Os,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var s=Pt.p;Pt.p=2;var u=Le;Le|=4;try{P_(t,n.alternate,n)}finally{Le=u,Pt.p=s,Tt.T=a}}en=3}}function Ih(){if(en===4||en===3){en=0;var t=Tr;Tr=null,Be();var n=Ci,a=Os,s=ji,u=K_,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Os=Ci=null,l0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(qa=null),ot(s),a=a.stateNode,je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Tt.T,c=Pt.p,Pt.p=2,Tt.T=null;try{for(var _=n.onRecoverableError,E=0;E<u.length;E++){var I=u[E];_(I.value,{componentStack:I.stack})}}finally{Tt.T=a,Pt.p=c}}if(u=br,_=Ar,Ar=null,u!==null&&(br=null,_===null&&(_=[]),t!==null))for(I=0;I<u.length;I++)a=(0,u[I])(_),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Iu(),Zi(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Lu?Jo++:(Jo=0,Lu=n):(Jo=0,Lu=null),$o(0)}}function l0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Iu(){return Tr!==null&&(Tr.skipTransition(),Tr=null),Ph(),zh(),Ih(),Bh()}function Bh(){if(en!==5)return!1;var t=Ci,n=Uh;Uh=0;var a=ot(ji),s=Tt.T,u=Pt.p;try{Pt.p=32>a?32:a,Tt.T=null,a=Nh,Nh=null;var c=Ci,_=ji;if(en=0,Os=Ci=null,ji=0,(Le&6)!==0)throw Error(r(331));var E=Le;if(Le|=4,W_(c.current),k_(c,c.current,_,a),Le=E,$o(0,!1),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(be,c)}catch{}return!0}finally{Pt.p=u,Tt.T=s,l0(t,n)}}function u0(t,n,a){n=mi(a,n),n=eh(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(ms(t,2),Zi(t))}function ze(t,n,a){if(t.tag===3)u0(t,t,a);else for(;n!==null;){if(n.tag===3){u0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(qa===null||!qa.has(s))){t=mi(a,t),a=s_(2),s=Ba(n,a,2),s!==null&&(r_(a,s,n,t),ms(s,2),Zi(s));break}}n=n.return}}function Fh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new qx;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(wh=!0,u.add(a),t=tM.bind(null,t,n,a),n.then(t,t))}function tM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Ee&a)===a&&((an===4||an===3&&(Ee&62914560)===Ee&&300>X()-Du)&&(Le&2)===0?Cr(t,0):wu|=a,Er===Ee&&(Er=0)),Zi(t)}function c0(t,n){n===0&&(n=Dl()),t=vs(t,n),t!==null&&(ms(t,n),Zi(t))}function eM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),c0(t,a)}function nM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),c0(t,a)}function iM(t,n){return Xt(t,n)}var Dr=null,Ur=null,Hh=!1,Bu=!1,Gh=!1,ja=0;function Zi(t){t!==Ur&&t.next===null&&(Ur===null?Dr=Ur=t:Ur=Ur.next=t),Bu=!0,Hh||(Hh=!0,sM())}function $o(t,n){if(!Gh&&Bu){Gh=!0;do for(var a=!1,s=Dr;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var c=0;else{var _=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-zn(42|t)+1)-1,c&=u&~(_&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,p0(s,c))}else c=Ee,c=ea(s,s===ke?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Ra(s,c)||(a=!0,p0(s,c));s=s.next}while(a);Gh=!1}}function aM(){f0()}function f0(){Bu=Hh=!1;var t=0;ja!==0&&gM()&&(t=ja);for(var n=X(),a=null,s=Dr;s!==null;){var u=s.next,c=h0(s,n);c===0?(s.next=null,a===null?Dr=u:a.next=u,u===null&&(Ur=a)):(a=s,(t!==0||(c&3)!==0)&&(Bu=!0)),s=u}en!==0&&en!==5||$o(t),ja!==0&&(ja=0)}function h0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-zn(c),E=1<<_,I=u[_];I===-1?((E&a)===0||(E&s)!==0)&&(u[_]=kc(E,n)):I<=n&&(t.expiredLanes|=E),c&=~E}if(n=ke,a=Ee,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&me(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ra(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&me(s),ot(a)){case 2:case 8:a=_t;break;case 32:a=Ot;break;case 268435456:a=oe;break;default:a=Ot}return s=d0.bind(null,t),a=Xt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&me(s),t.callbackPriority=2,t.callbackNode=null,2}function d0(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Iu()&&t.callbackNode!==a)return null;var s=Ee;return s=ea(t,t===ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(J_(t,s,n),h0(t,X()),t.callbackNode!=null&&t.callbackNode===a?d0.bind(null,t):null)}function p0(t,n){if(Iu())return null;J_(t,n,!0)}function sM(){vM(function(){(Le&6)!==0?Xt(ut,aM):f0()})}function Vh(){if(ja===0){var t=Ts;t===0&&(t=ds,ds<<=1,(ds&261888)===0&&(ds=256)),ja=t}return ja}function m0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ol(t)}function rM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var c=m0((u[Dt]||null).action),_=s.submitter;_&&(n=(n=_[Dt]||null)?m0(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var E=new Bl("action","action",null,s,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ja!==0){var I=new FormData(u,_);Kf(a,{pending:!0,data:I,method:u.method,action:c},null,I)}}else typeof c=="function"&&(E.preventDefault(),I=new FormData(u,_),Kf(a,{pending:!0,data:I,method:u.method,action:c},c,I))},currentTarget:u}]})}}for(var Xh=0;Xh<pf.length;Xh++){var kh=pf[Xh],oM=kh.toLowerCase(),lM=kh[0].toUpperCase()+kh.slice(1);Ti(oM,"on"+lM)}Ti(Gm,"onAnimationEnd"),Ti(Vm,"onAnimationIteration"),Ti(Xm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(_x,"onTransitionRun"),Ti(vx,"onTransitionStart"),Ti(yx,"onTransitionCancel"),Ti(km,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function g0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var _=s.length-1;0<=_;_--){var E=s[_],I=E.instance,W=E.currentTarget;if(E=E.listener,I!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=W;try{c(u)}catch(it){Gl(it)}u.currentTarget=null,c=I}else for(_=0;_<s.length;_++){if(E=s[_],I=E.instance,W=E.currentTarget,E=E.listener,I!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=W;try{c(u)}catch(it){Gl(it)}u.currentTarget=null,c=I}}}}function Se(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(_0(n,t,2,!1),a.add(s))}function Yh(t,n,a){var s=0;n&&(s|=4),_0(a,t,s,n)}var Fu="_reactListening"+Math.random().toString(36).slice(2);function qh(t){if(!t[Fu]){t[Fu]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(uM.has(a)||Yh(a,!1,t),Yh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Fu]||(n[Fu]=!0,Yh("selectionchange",!1,n))}}function _0(t,n,a,s){switch(rv(n)){case 2:var u=eE;break;case 8:u=nE;break;default:u=hd}a=u.bind(null,n,a,t),u=void 0,!$c||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Wh(t,n,a,s,u){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var E=s.stateNode.containerInfo;if(E===u)break;if(_===4)for(_=s.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;E!==null;){if(_=jt(E),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){s=c=_;continue t}E=E.parentNode}}s=s.return}_m(function(){var W=c,it=Qc(a),ht=[];t:{var k=Ym.get(t);if(k!==void 0){var tt=Bl,wt=t;switch(t){case"keypress":if(zl(a)===0)break t;case"keydown":case"keyup":tt=WS;break;case"focusin":wt="focus",tt=af;break;case"focusout":wt="blur",tt=af;break;case"beforeblur":case"afterblur":tt=af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=Sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=PS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=JS;break;case Gm:case Vm:case Xm:tt=BS;break;case km:tt=tx;break;case"scroll":case"scrollend":tt=LS;break;case"wheel":tt=nx;break;case"copy":case"cut":case"paste":tt=HS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=Mm;break;case"submit":tt=KS;break;case"toggle":case"beforetoggle":tt=ax}var Yt=(n&4)!==0,ce=!Yt&&(t==="scroll"||t==="scrollend"),q=Yt?k!==null?k+"Capture":null:k;Yt=[];for(var V=W,$;V!==null;){var ft=V;if($=ft.stateNode,ft=ft.tag,ft!==5&&ft!==26&&ft!==27||$===null||q===null||(ft=Mo(V,q),ft!=null&&Yt.push(el(V,ft,$))),ce)break;V=V.return}0<Yt.length&&(k=new tt(k,wt,null,a,it),ht.push({event:k,listeners:Yt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",tt&&a!==Kc&&(wt=a.relatedTarget||a.fromElement)&&(jt(wt)||wt[$t]))break t;(k||tt)&&(wt=it.window===it?it:(tt=it.ownerDocument)?tt.defaultView||tt.parentWindow:window,k?(tt=a.relatedTarget||a.toElement,k=W,tt=tt?jt(tt):null,tt!==null&&(ce=f(tt),Yt=tt.tag,tt!==ce||Yt!==5&&Yt!==27&&Yt!==6)&&(tt=null)):(k=null,tt=W),k!==tt&&(Yt=Sm,ft="onMouseLeave",q="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=Mm,ft="onPointerLeave",q="onPointerEnter",V="pointer"),ce=k==null?wt:Me(k),$=tt==null?wt:Me(tt),wt=new Yt(ft,V+"leave",k,a,it),wt.target=ce,wt.relatedTarget=$,ft=null,jt(it)===W&&(Yt=new Yt(q,V+"enter",tt,a,it),Yt.target=$,Yt.relatedTarget=ce,ft=Yt),ce=ft,Yt=k&&tt?z(k,tt,cM):null,k!==null&&v0(ht,wt,k,Yt,!1),tt!==null&&ce!==null&&v0(ht,ce,tt,Yt,!0)))}t:{if(k=W?Me(W):window,tt=k.nodeName&&k.nodeName.toLowerCase(),tt==="select"||tt==="input"&&k.type==="file")var Gt=Dm;else if(Cm(k))if(Um)Gt=px;else{Gt=hx;var Te=fx}else tt=k.nodeName,!tt||tt.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Zc(W.elementType)&&(Gt=Dm):Gt=dx;if(Gt&&(Gt=Gt(t,W))){wm(ht,Gt,a,it);break t}Te&&Te(t,k,W)}switch(Te=W?Me(W):window,t){case"focusin":(Cm(Te)||Te.contentEditable==="true")&&(sr=Te,ff=W,Do=null);break;case"focusout":Do=ff=sr=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Fm(ht,a,it);break;case"selectionchange":if(gx)break;case"keydown":case"keyup":Fm(ht,a,it)}var Zt;if(rf)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else ar?Am(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(Em&&a.locale!=="ko"&&(ar||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&ar&&(Zt=vm()):(wa=it,tf="value"in wa?wa.value:wa.textContent,ar=!0)),Te=Hu(W,ne),0<Te.length&&(ne=new xm(ne,t,null,a,it),ht.push({event:ne,listeners:Te}),Zt?ne.data=Zt:(Zt=Rm(a),Zt!==null&&(ne.data=Zt)))),(Zt=rx?ox(t,a):lx(t,a))&&(ne=Hu(W,"onBeforeInput"),0<ne.length&&(Te=new xm("onBeforeInput","beforeinput",null,a,it),ht.push({event:Te,listeners:ne}),Te.data=Zt)),rM(ht,t,W,a,it)}g0(ht,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Hu(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Mo(t,a),u!=null&&s.unshift(el(t,u,c)),u=Mo(t,n),u!=null&&s.push(el(t,u,c))),t.tag===3)return s;t=t.return}return[]}function cM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function v0(t,n,a,s,u){for(var c=n._reactName,_=[];a!==null&&a!==s;){var E=a,I=E.alternate,W=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||W===null||(I=W,u?(W=Mo(a,c),W!=null&&_.unshift(el(a,W,I))):u||(W=Mo(a,c),W!=null&&_.push(el(a,W,I)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var fM=/\r\n?/g,hM=/\u0000|\uFFFD/g;function y0(t){return(typeof t=="string"?t:""+t).replace(fM,`
`).replace(hM,"")}function S0(t,n){return n=y0(n),y0(t)===n}function Ie(t,n,a,s,u,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||er(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&er(t,""+s);else return;break;case"className":Ll(t,"class",s);break;case"tabIndex":Ll(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Ll(t,a,s);break;case"style":mm(t,s,c);return;case"data":if(n!=="object"){Ll(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ol(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",u.name,u,null),Ie(t,n,"formEncType",u.formEncType,u,null),Ie(t,n,"formMethod",u.formMethod,u,null),Ie(t,n,"formTarget",u.formTarget,u,null)):(Ie(t,n,"encType",u.encType,u,null),Ie(t,n,"method",u.method,u,null),Ie(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ol(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ol(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Se("beforetoggle",t),Se("toggle",t),Nl(t,"popover",s);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Nl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=US.get(a)||a,Nl(t,a,s);else return}Ue=!0}function jh(t,n,a,s,u,c){switch(a){case"style":mm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")er(t,s);else if(typeof s=="number"||typeof s=="bigint")er(t,""+s);else return;break;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Dt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,u);break t}Ue=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Nl(t,a,s)}return}Ue=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var s=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,c,_,a,null)}}u&&Ie(t,n,"srcSet",a.srcSet,a,null),s&&Ie(t,n,"src",a.src,a,null);return;case"input":Se("invalid",t);var E=c=_=u=null,I=null,W=null;for(s in a)if(a.hasOwnProperty(s)){var it=a[s];if(it!=null)switch(s){case"name":u=it;break;case"type":_=it;break;case"checked":I=it;break;case"defaultChecked":W=it;break;case"value":c=it;break;case"defaultValue":E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Ie(t,n,s,it,a,null)}}fm(t,c,E,I,W,_,u,!1);return;case"select":Se("invalid",t),s=_=c=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":c=E;break;case"defaultValue":_=E;break;case"multiple":s=E;default:Ie(t,n,u,E,a,null)}n=c,a=_,t.multiple=!!s,n!=null?tr(t,!!s,n,!1):a!=null&&tr(t,!!s,a,!0);return;case"textarea":Se("invalid",t),c=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":s=E;break;case"defaultValue":u=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ie(t,n,_,E,a,null)}dm(t,s,u,c);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(s=a[I],s!=null))switch(I){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ie(t,n,I,s,a,null)}return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(s=0;s<tl.length;s++)Se(tl[s],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(s=a[W],s!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,W,s,a,null)}return;default:if(Zc(n)){for(it in a)a.hasOwnProperty(it)&&(s=a[it],s!==void 0&&jh(t,n,it,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Ie(t,n,E,s,a,null))}var dM={};function pM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,_=null,E=null,I=null,W=null,it=null;for(tt in a){var ht=a[tt];if(a.hasOwnProperty(tt)&&ht!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":I=ht;default:s.hasOwnProperty(tt)||Ie(t,n,tt,null,s,ht)}}for(var k in s){var tt=s[k];if(ht=a[k],s.hasOwnProperty(k)&&(tt!=null||ht!=null))switch(k){case"type":tt!==ht&&(Ue=!0),c=tt;break;case"name":tt!==ht&&(Ue=!0),u=tt;break;case"checked":tt!==ht&&(Ue=!0),W=tt;break;case"defaultChecked":tt!==ht&&(Ue=!0),it=tt;break;case"value":tt!==ht&&(Ue=!0),_=tt;break;case"defaultValue":tt!==ht&&(Ue=!0),E=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(r(137,n));break;default:tt!==ht&&Ie(t,n,k,tt,s,ht)}}Wc(t,_,E,I,W,it,c,u);return;case"select":tt=_=E=k=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":tt=I;default:s.hasOwnProperty(c)||Ie(t,n,c,null,s,I)}for(u in s)if(c=s[u],I=a[u],s.hasOwnProperty(u)&&(c!=null||I!=null))switch(u){case"value":c!==I&&(Ue=!0),k=c;break;case"defaultValue":c!==I&&(Ue=!0),E=c;break;case"multiple":c!==I&&(Ue=!0),_=c;default:c!==I&&Ie(t,n,u,c,s,I)}n=E,a=_,s=tt,k!=null?tr(t,!!a,k,!1):!!s!=!!a&&(n!=null?tr(t,!!a,n,!0):tr(t,!!a,a?[]:"",!1));return;case"textarea":tt=k=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,n,E,null,s,u)}for(_ in s)if(u=s[_],c=a[_],s.hasOwnProperty(_)&&(u!=null||c!=null))switch(_){case"value":u!==c&&(Ue=!0),k=u;break;case"defaultValue":u!==c&&(Ue=!0),tt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==c&&Ie(t,n,_,u,s,c)}hm(t,k,tt);return;case"option":for(var wt in a)if(k=a[wt],a.hasOwnProperty(wt)&&k!=null&&!s.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Ie(t,n,wt,null,s,k)}for(I in s)if(k=s[I],tt=a[I],s.hasOwnProperty(I)&&k!==tt&&(k!=null||tt!=null))switch(I){case"selected":k!==tt&&(Ue=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:Ie(t,n,I,k,s,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)k=a[Yt],a.hasOwnProperty(Yt)&&k!=null&&!s.hasOwnProperty(Yt)&&Ie(t,n,Yt,null,s,k);for(W in s)if(k=s[W],tt=a[W],s.hasOwnProperty(W)&&k!==tt&&(k!=null||tt!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Ie(t,n,W,k,s,tt)}return;default:if(Zc(n)){for(var ce in a)k=a[ce],a.hasOwnProperty(ce)&&k!==void 0&&!s.hasOwnProperty(ce)&&jh(t,n,ce,void 0,s,k);for(it in s)k=s[it],tt=a[it],!s.hasOwnProperty(it)||k===tt||k===void 0&&tt===void 0||jh(t,n,it,k,s,tt);return}}for(var q in a)k=a[q],a.hasOwnProperty(q)&&k!=null&&!s.hasOwnProperty(q)&&Ie(t,n,q,null,s,k);for(ht in s)k=s[ht],tt=a[ht],!s.hasOwnProperty(ht)||k===tt||k==null&&tt==null||Ie(t,n,ht,k,s,tt)}function x0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],c=u.transferSize,_=u.initiatorType,E=u.duration;if(c&&E&&x0(_)){for(_=0,E=u.responseEnd,s+=1;s<a.length;s++){var I=a[s],W=I.startTime;if(W>E)break;var it=I.transferSize,ht=I.initiatorType;it&&x0(ht)&&(I=I.responseEnd,_+=it*(I<E?1:(E-W)/(I-W)))}if(--s,n+=8*(c+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Zh=null,Kh=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function M0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function E0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function T0(t,n,a,s){return a=nl(a).createElement(t),a[bt]=s,a[Dt]=n,Nn(a,t,n),Ze(a),a}function Qh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jh=null;function gM(){var t=window.event;return t&&t.type==="popstate"?t===Jh?!1:(Jh=t,!0):(Jh=null,!1)}var $h=typeof setTimeout=="function"?setTimeout:void 0,_M=typeof clearTimeout=="function"?clearTimeout:void 0,b0=typeof Promise=="function"?Promise:void 0,A0=typeof requestAnimationFrame=="function"?requestAnimationFrame:$h,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof b0<"u"?function(t){return b0.resolve(null).then(t).catch(yM)}:$h;function yM(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function R0(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Br(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")od(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,od(a);for(var c=a.firstChild;c;){var _=c.nextSibling,E=c.nodeName;c[Ye]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&od(t.ownerDocument.body);a=u}while(a);Br(n)}function C0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function w0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function D0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function SM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function td(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return SM(n,a,t)}function xM(t){return t.documentElement.clientHeight}function MM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function EM(t,n,a,s,u,c,_,E,I){var W=n.nodeType===9?n:n.ownerDocument;try{var it=W.startViewTransition({update:function(){var k=W.defaultView,tt=k.navigation&&k.navigation.transition,wt=W.fonts.status;s();var Yt=[];if(wt==="loaded"&&(xM(W),W.fonts.status==="loading"&&Yt.push(W.fonts.ready)),wt=Yt.length,t!==null)for(var ce=t.suspenseyImages,q=0,V=0;V<ce.length;V++){var $=ce[V];if(!$.complete){var ft=$.getBoundingClientRect();if(0<ft.bottom&&0<ft.right&&ft.top<k.innerHeight&&ft.left<k.innerWidth){if(q+=Q0($),q>Xu){Yt.length=wt;break}$=new Promise(MM.bind($)),Yt.push($)}}}if(0<Yt.length)return k=Promise.race([Promise.all(Yt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(u,u),(tt?Promise.allSettled([tt.finished,k]):k).then(c,c);if(u(),tt)return tt.finished.then(c,c);c()},types:a});W.__reactViewTransition=it;var ht=[];return it.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),tt=0;tt<k.length;tt++){var wt=k[tt],Yt=wt.effect,ce=Yt.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){ht.push(wt),wt=Yt.getKeyframes();for(var q=ce=void 0,V=!0,$=0;$<wt.length;$++){var ft=wt[$],Gt=ft.width;if(ce===void 0)ce=Gt;else if(ce!==Gt){V=!1;break}if(Gt=ft.height,q===void 0)q=Gt;else if(q!==Gt){V=!1;break}delete ft.width,delete ft.height,ft.transform==="none"&&delete ft.transform}V&&ce!==void 0&&q!==void 0&&(Yt.setKeyframes(wt),V=getComputedStyle(Yt.target,Yt.pseudoElement),V.width!==ce||V.height!==q)&&(V=wt[0],V.width=ce,V.height=q,V=wt[wt.length-1],V.width=ce,V.height=q,Yt.setKeyframes(wt))}}_()},function(k){W.__reactViewTransition===it&&(W.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&I(k)}finally{s(),u(),_()}}),it.finished.finally(function(){for(var k=0;k<ht.length;k++)ht[k].cancel();W.__reactViewTransition===it&&(W.__reactViewTransition=null),E()}),it}catch{return s(),u(),_(),null}}function Ps(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ps.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ps.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[u])}return s},Ps.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function U0(t){return{name:t,group:new Ps("group",t),imagePair:new Ps("image-pair",t),old:new Ps("old",t),new:new Ps("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(L0(c,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(I){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(u=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Nr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,TM,t,E,s)}this._eventListeners=c}};function TM(t,n,a,s){return x(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=L0(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var c=u.cleanup;u=Nr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,bM,t,a,u),s.splice(n,1),c!==null&&c()}};function bM(t,n,a,s){return x(t).removeEventListener(n,a,s),!1}function Nr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function N0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function L0(t,n,a,s){if(t.length===0)return-1;s=N0(s);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&N0(c.optionsOrUseCapture)===s)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];s.addEventListener(c.type,c.attachedListener,Nr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],s.removeEventListener(c.type,c.attachedListener,Nr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,O0,t,void 0,void 0)};function O0(t,n){return t.tag===6?!1:(t=x(t),IM(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,ed,n,void 0,void 0);for(var a=n.length-1;0<=a&&!O0(n[a],t);a--);};function ed(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=nl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,AM,t,void 0,void 0))};function AM(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,RM,t,void 0,void 0)};function RM(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,CM,t,void 0,void 0);for(var a=n=0;a<wi.length;a++){var s=wi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):wi[n++]=s}wi.length=n}};function CM(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var wi=[],nd=!1;function wM(t,n,a){wi.push({fragmentInstance:t,observer:n,instance:a}),nd||(nd=!0,BM(function(){nd=!1;var s=wi;wi=[];for(var u=0;u<s.length;u++){var c=s[u];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,DM,t,void 0,void 0),t};function DM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,ed,a,void 0,void 0);var s=x(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=A(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),u=x(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&u===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||UM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function UM(t,n,a,s,u){var c=jt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=z(a,c,F),n===null?n=!1:(m(n,!0,b,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=z(s,c,F),n===null?n=!1:(m(n,!0,T,c,s),c=y,U=y=null,n=c!==null)),n):!1}function P0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,ed,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=A(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=x(s),P0(t,a);return}if(s=x(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=x(u),P0(u,a)):x(u).scrollIntoView(t),s+=a?-1:1}};function NM(t,n){return t=x(t),z0(t,n),!1}function z0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function I0(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Nr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,E=0;E<wi.length;E++){var I=wi[E];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(wi[_++]=I)}wi.length=_,c.observe(t)}),z0(t,n))}function LM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Nr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?wM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function id(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":id(a),ve(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function OM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function PM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function B0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function ad(t){return t.data==="$?"||t.data==="$~"}function sd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function zM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var rd=null;function F0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function H0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function IM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function BM(t){A0(function(){A0(function(n){return t(n)})})}function G0(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function V0(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Ie(t,n,s,null,dM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ve(t)}function od(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ve(t)}var xi=new Map,X0=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=Pt.d;Pt.d={f:FM,r:HM,D:GM,C:VM,L:XM,m:kM,X:qM,S:YM,M:WM};function FM(){var t=ga.f(),n=Ou();return t||n}function HM(t){var n=$e(t);n!==null&&n.tag===5&&n.type==="form"?Yg(n):ga.r(t)}var Lr=typeof document>"u"?null:document;function k0(t,n,a){var s=Lr;if(s&&typeof n=="string"&&n){var u=di(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),X0.has(u)||(X0.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Nn(n,"link",t),Ze(n),s.head.appendChild(n)))}}function GM(t){ga.D(t),k0("dns-prefetch",t,null)}function VM(t,n){ga.C(t,n),k0("preconnect",t,n)}function XM(t,n,a){ga.L(t,n,a);var s=Lr;if(s&&t&&n){var u='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+di(a.imageSizes)+'"]')):u+='[href="'+di(t)+'"]';var c=u;switch(n){case"style":c=Or(t);break;case"script":c=Pr(t)}if(!(xi.has(c)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),xi.set(c,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(al(c))||n==="script"&&s.querySelector(sl(c))))){var _=s.createElement("link");Nn(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){In(_)}),Ze(_),s.head.appendChild(_)}}}function kM(t,n){ga.m(t,n);var a=Lr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+di(s)+'"][href="'+di(t)+'"]',c=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Pr(t)}if(!xi.has(c)&&(t=O({rel:"modulepreload",href:t},n),xi.set(c,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(sl(c)))return}s=a.createElement("link"),Nn(s,"link",t),Ze(s),a.head.appendChild(s)}}}function YM(t,n,a){ga.S(t,n,a);var s=Lr;if(s&&t){var u=Sn(s).hoistableStyles,c=Or(t);n=n||"default";var _=u.get(c);if(!_){var E={loading:0,preload:null};if(_=s.querySelector(al(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=xi.get(c))&&ld(t,a);var I=_=s.createElement("link");Ze(I),Nn(I,"link",t),I._p=new Promise(function(W,it){I.onload=W,I.onerror=it}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Gu(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:E},u.set(c,_)}}}function qM(t,n){ga.X(t,n);var a=Lr;if(a&&t){var s=Sn(a).hoistableScripts,u=Pr(t),c=s.get(u);c||(c=a.querySelector(sl(u)),c||(t=O({src:t,async:!0},n),(n=xi.get(u))&&ud(t,n),c=a.createElement("script"),Ze(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function WM(t,n){ga.M(t,n);var a=Lr;if(a&&t){var s=Sn(a).hoistableScripts,u=Pr(t),c=s.get(u);c||(c=a.querySelector(sl(u)),c||(t=O({src:t,async:!0,type:"module"},n),(n=xi.get(u))&&ud(t,n),c=a.createElement("script"),Ze(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function Y0(t,n,a,s){var u=(u=P.current)?il(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Or(a.href),n=Sn(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Or(a.href);var c=Sn(u).hoistableStyles,_=c.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=u.querySelector(al(t)))?c._p||(_.instance=c,_.state.loading=5):(c=xi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},xi.set(t,c)),jM(u,t,c,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Pr(a),n=Sn(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Or(t){return'href="'+di(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function q0(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function jM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=In.bind(null,n),Nn(n,"link",a),Ze(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Pr(t){return'[src="'+di(t)+'"]'}function sl(t){return"script[async]"+t}function W0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(s)return n.instance=s,Ze(s),s;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ze(s),Nn(s,"style",u),Gu(s,a.precedence,t),n.instance=s;case"stylesheet":u=Or(a.href);var c=t.querySelector(al(u));if(c)return n.state.loading|=4,n.instance=c,Ze(c),c;s=q0(a),(u=xi.get(u))&&ld(s,u),c=(t.ownerDocument||t).createElement("link"),Ze(c);var _=c;return _._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),Nn(c,"link",s),n.state.loading|=4,Gu(c,a.precedence,t),n.instance=c;case"script":return c=Pr(a.src),(u=t.querySelector(sl(c)))?(n.instance=u,Ze(u),u):(s=a,(u=xi.get(c))&&(s=O({},a),ud(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ze(u),Nn(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Gu(s,a.precedence,t));return n.instance}function Gu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,c=u,_=0;_<s.length;_++){var E=s[_];if(E.dataset.precedence===n)c=E;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ld(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ud(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Vu=null;function j0(t,n,a){if(Vu===null){var s=new Map,u=Vu=new Map;u.set(a,s)}else u=Vu,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ye]||c[bt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var E=s.get(_);E?E.push(c):s.set(_,[c])}}return s}function cd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function ZM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Z0(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function K0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Q0(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function J0(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Q0(n),t.suspenseyImages.push(n)),t=JM.bind(t),n.decode().then(t,t))}function KM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Or(s.href),c=n.querySelector(al(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ze(c);return}c=n.ownerDocument||n,s=q0(s),(u=xi.get(u))&&ld(s,u),c=c.createElement("link"),Ze(c);var _=c;_._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),Nn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Xu=0;function QM(t,n){return t.stylesheets&&t.count===0&&Yu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Yu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Xu===0&&(Xu=62500*mM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Yu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Xu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function $0(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Yu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function rl(){this.count--,$0(this)}function JM(){this.imgCount--,$0(this)}var ku=null;function Yu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ku=new Map,n.forEach($M,t),ku=null,rl.call(t))}function $M(t,n){if(!(n.state.loading&4)){var a=ku.get(t);if(a)var s=a.get(null);else{a=new Map,ku.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var _=u[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),c=a.get(_)||s,c===s&&a.set(null,u),a.set(_,u),this.count++,s=rl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var zr={$$typeof:ct,Provider:null,Consumer:null,_currentValue:It,_currentValue2:It,_threadCount:0};function tE(t,n,a,s,u,c,_,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xo(0),this.hiddenUpdates=xo(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function tv(t,n,a,s,u,c,_,E,I,W,it,ht){return t=new tE(t,n,a,_,I,W,it,ht,E),n=1,c===!0&&(n|=24),c=jn(3,null,null,n),t.current=c,c.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},wf(c),t}function ev(t){return t?(t=lr,t):lr}function nv(t,n,a,s,u,c){u=ev(u),s.context===null?s.context=u:s.pendingContext=u,s=Ia(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ba(t,s,n),a!==null&&(Jn(a,t,n),Io(a,t,n))}function iv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fd(t,n){iv(t,n),(t=t.alternate)&&iv(t,n)}function av(t){if(t.tag===13||t.tag===31){var n=vs(t,67108864);n!==null&&Jn(n,t,67108864),fd(t,67108864)}}function sv(t){if(t.tag===13||t.tag===31){var n=li();n=at(n);var a=vs(t,n);a!==null&&Jn(a,t,n),fd(t,n)}}var Ir=!0;function eE(t,n,a,s){var u=Tt.T;Tt.T=null;var c=Pt.p;try{Pt.p=2,hd(t,n,a,s)}finally{Pt.p=c,Tt.T=u}}function nE(t,n,a,s){var u=Tt.T;Tt.T=null;var c=Pt.p;try{Pt.p=8,hd(t,n,a,s)}finally{Pt.p=c,Tt.T=u}}function hd(t,n,a,s){if(Ir){var u=dd(s);if(u===null)Wh(t,n,s,qu,a),ov(t,s);else if(aE(u,t,n,a,s))s.stopPropagation();else if(ov(t,s),n&4&&-1<iE.indexOf(t)){for(;u!==null;){var c=$e(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=Bi(c.pendingLanes);if(_!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var I=1<<31-zn(_);E.entanglements[1]|=I,_&=~I}Zi(c),(Le&6)===0&&(Uu=X()+500,$o(0))}}break;case 31:case 13:E=vs(c,2),E!==null&&Jn(E,c,2),Ou(),fd(c,2)}if(c=dd(s),c===null&&Wh(t,n,s,qu,a),c===u)break;u=c}u!==null&&s.stopPropagation()}else Wh(t,n,s,null,a)}}function dd(t){return t=Qc(t),pd(t)}var qu=null;function pd(t){if(qu=null,t=jt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return qu=t,null}function rv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case ut:return 2;case _t:return 8;case Ot:case Bt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var md=!1,Ka=null,Qa=null,Ja=null,ol=new Map,ll=new Map,$a=[],iE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ov(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function ul(t,n,a,s,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[u]},n!==null&&(n=$e(n),n!==null&&av(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function aE(t,n,a,s,u){switch(n){case"focusin":return Ka=ul(Ka,t,n,a,s,u),!0;case"dragenter":return Qa=ul(Qa,t,n,a,s,u),!0;case"mouseover":return Ja=ul(Ja,t,n,a,s,u),!0;case"pointerover":var c=u.pointerId;return ol.set(c,ul(ol.get(c)||null,t,n,a,s,u)),!0;case"gotpointercapture":return c=u.pointerId,ll.set(c,ul(ll.get(c)||null,t,n,a,s,u)),!0}return!1}function lv(t){var n=jt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,xt(t.priority,function(){sv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,xt(t.priority,function(){sv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Wu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=dd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Kc=s,a.target.dispatchEvent(s),Kc=null}else return n=$e(a),n!==null&&av(n),t.blockedOn=a,!1;n.shift()}return!0}function uv(t,n,a){Wu(t)&&a.delete(n)}function sE(){md=!1,Ka!==null&&Wu(Ka)&&(Ka=null),Qa!==null&&Wu(Qa)&&(Qa=null),Ja!==null&&Wu(Ja)&&(Ja=null),ol.forEach(uv),ll.forEach(uv)}function ju(t,n){t.blockedOn===n&&(t.blockedOn=null,md||(md=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,sE)))}var Zu=null;function cv(t){Zu!==t&&(Zu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Zu===t&&(Zu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(pd(s||a)===null)continue;break}var c=$e(a);c!==null&&(t.splice(n,3),n-=3,Kf(c,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Br(t){function n(I){return ju(I,t)}Ka!==null&&ju(Ka,t),Qa!==null&&ju(Qa,t),Ja!==null&&ju(Ja,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<$a.length;a++){var s=$a[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)lv(a),a.blockedOn===null&&$a.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],c=a[s+1],_=u[Dt]||null;if(typeof c=="function")_||cv(a);else if(_){var E=null;if(c&&c.hasAttribute("formAction")){if(u=c,_=c[Dt]||null)E=_.formAction;else if(pd(u)!==null)continue}else E=_.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),cv(a)}}}function fv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function gd(t){this._internalRoot=t}Ku.prototype.render=gd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();nv(a,s,t,n,null,null)},Ku.prototype.unmount=gd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;nv(t.current,2,null,t,null,null),Ou(),n[$t]=null}};function Ku(t){this._internalRoot=t}Ku.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<$a.length&&n!==0&&n<$a[a].priority;a++);$a.splice(a,0,t),a===0&&lv(t)}};var hv=e.version;if(hv!=="19.3.1")throw Error(r(527,hv,"19.3.1"));Pt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var rE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qu.isDisabled&&Qu.supportsFiber)try{be=Qu.inject(rE),je=Qu}catch{}}return fl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=e_,c=n_,_=i_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=tv(t,1,!1,null,null,a,s,null,u,c,_,fv),t[$t]=n.current,qh(t),new gd(n)},fl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",c=e_,_=n_,E=i_,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=tv(t,1,!0,n,a??null,s,u,I,c,_,E,fv),n.context=ev(null),a=n.current,s=li(),s=at(s),u=Ia(s),u.callback=null,Ba(a,u,s),a=s,n.current.lanes=a,ms(n,a),Zi(n),t[$t]=n.current,qh(t),new Ku(n)},fl.version="19.3.1",fl}var Mv;function gE(){if(Mv)return yd.exports;Mv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),yd.exports=mE(),yd.exports}var _E=gE();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="174",ao={ROTATE:0,DOLLY:1,PAN:2},to={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vE=0,Ev=1,yE=2,ky=1,SE=2,Ma=3,fs=0,ti=1,Li=2,us=0,so=1,Tv=2,bv=3,Av=4,xE=5,ks=100,ME=101,EE=102,TE=103,bE=104,AE=200,RE=201,CE=202,wE=203,ep=204,np=205,DE=206,UE=207,NE=208,LE=209,OE=210,PE=211,zE=212,IE=213,BE=214,ip=0,ap=1,sp=2,uo=3,rp=4,op=5,lp=6,up=7,Yy=0,FE=1,HE=2,cs=0,GE=1,VE=2,XE=3,qy=4,kE=5,YE=6,qE=7,Wy=300,co=301,fo=302,cp=303,fp=304,Fc=306,hp=1e3,qs=1001,dp=1002,zi=1003,WE=1004,Ju=1005,Qi=1006,Ed=1007,Ws=1008,Aa=1009,jy=1010,Zy=1011,xl=1012,qp=1013,js=1014,Ea=1015,Tl=1016,Wp=1017,jp=1018,ho=1020,Ky=35902,Qy=1021,Jy=1022,Pi=1023,$y=1024,tS=1025,ro=1026,po=1027,eS=1028,Zp=1029,nS=1030,Kp=1031,Qp=1033,bc=33776,Ac=33777,Rc=33778,Cc=33779,pp=35840,mp=35841,gp=35842,_p=35843,vp=36196,yp=37492,Sp=37496,xp=37808,Mp=37809,Ep=37810,Tp=37811,bp=37812,Ap=37813,Rp=37814,Cp=37815,wp=37816,Dp=37817,Up=37818,Np=37819,Lp=37820,Op=37821,wc=36492,Pp=36494,zp=36495,iS=36283,Ip=36284,Bp=36285,Fp=36286,jE=3200,ZE=3201,aS=0,KE=1,ls="",hi="srgb",mo="srgb-linear",Uc="linear",He="srgb",Fr=7680,Rv=519,QE=512,JE=513,$E=514,sS=515,tT=516,eT=517,nT=518,iT=519,Cv=35044,wv="300 es",Ta=2e3,Nc=2001;class Qs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dv=1234567;const vl=Math.PI/180,Ml=180/Math.PI;function _o(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function ge(o,e,i){return Math.max(e,Math.min(i,o))}function Jp(o,e){return(o%e+e)%e}function aT(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function sT(o,e,i){return o!==e?(i-o)/(e-o):0}function yl(o,e,i){return(1-i)*o+i*e}function rT(o,e,i,r){return yl(o,e,1-Math.exp(-i*r))}function oT(o,e=1){return e-Math.abs(Jp(o,e*2)-e)}function lT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function uT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function cT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function fT(o,e){return o+Math.random()*(e-o)}function hT(o){return o*(.5-Math.random())}function dT(o){o!==void 0&&(Dv=o);let e=Dv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pT(o){return o*vl}function mT(o){return o*Ml}function gT(o){return(o&o-1)===0&&o!==0}function _T(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function vT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function yT(o,e,i,r,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),g=f((e+r)/2),v=h((e+r)/2),m=f((e-r)/2),S=h((e-r)/2),M=f((r-e)/2),A=h((r-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*S,d*g);break;case"YZY":o.set(p*S,d*v,p*m,d*g);break;case"ZXZ":o.set(p*m,p*S,d*v,d*g);break;case"XZX":o.set(d*v,p*A,p*M,d*g);break;case"YXY":o.set(p*M,d*v,p*A,d*g);break;case"ZYZ":o.set(p*A,p*M,d*v,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function $r(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Lc={DEG2RAD:vl,RAD2DEG:Ml,generateUUID:_o,clamp:ge,euclideanModulo:Jp,mapLinear:aT,inverseLerp:sT,lerp:yl,damp:rT,pingpong:oT,smoothstep:lT,smootherstep:uT,randInt:cT,randFloat:fT,randFloatSpread:hT,seededRandom:dT,degToRad:pT,radToDeg:mT,isPowerOfTwo:gT,ceilPowerOfTwo:_T,floorPowerOfTwo:vT,setQuaternionFromProperEuler:yT,normalize:Yn,denormalize:$r};class re{constructor(e=0,i=0){re.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ge(this.x,e.x,i.x),this.y=ge(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ge(this.x,e,i),this.y=ge(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ge(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ge(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*l+e.x,this.y=f*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,r,l,f,h,d,p,g){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,p,g)}set(e,i,r,l,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],v=r[4],m=r[7],S=r[2],M=r[5],A=r[8],C=l[0],x=l[3],y=l[6],U=l[1],b=l[4],T=l[7],F=l[2],z=l[5],O=l[8];return f[0]=h*C+d*U+p*F,f[3]=h*x+d*b+p*z,f[6]=h*y+d*T+p*O,f[1]=g*C+v*U+m*F,f[4]=g*x+v*b+m*z,f[7]=g*y+v*T+m*O,f[2]=S*C+M*U+A*F,f[5]=S*x+M*b+A*z,f[8]=S*y+M*T+A*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-r*f*v+r*d*p+l*f*g-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=v*h-d*g,S=d*p-v*f,M=g*f-h*p,A=i*m+r*S+l*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=m*C,e[1]=(l*g-v*r)*C,e[2]=(d*r-l*h)*C,e[3]=S*C,e[4]=(v*i-l*p)*C,e[5]=(l*f-d*i)*C,e[6]=M*C,e[7]=(r*p-g*i)*C,e[8]=(h*i-r*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Td.makeScale(e,i)),this}rotate(e){return this.premultiply(Td.makeRotation(-e)),this}translate(e,i){return this.premultiply(Td.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Td=new fe;function rS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Oc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ST(){const o=Oc("canvas");return o.style.display="block",o}const Uv={};function Vs(o){o in Uv||(Uv[o]=!0,console.warn(o))}function xT(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function MT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ET(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Nv=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lv=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function TT(){const o={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(l.r=ba(l.r),l.g=ba(l.g),l.b=ba(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ls?Uc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[mo]:{primaries:e,whitePoint:r,transfer:Uc,toXYZ:Nv,fromXYZ:Lv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:r,transfer:He,toXYZ:Nv,fromXYZ:Lv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),o}const Ne=TT();function ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hr;class bT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=Oc("canvas")),Hr.width=e.width,Hr.height=e.height;const r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Oc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=ba(f[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ba(i[r]/255)*255):i[r]=ba(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let AT=0;class $p{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=_o(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(bd(l[h].image)):f.push(bd(l[h]))}else f=bd(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?bT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let RT=0;class Wn extends Qs{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,r=qs,l=qs,f=Qi,h=Ws,d=Pi,p=Aa,g=Wn.DEFAULT_ANISOTROPY,v=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=_o(),this.name="",this.source=new $p(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hp:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hp:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Wy;Wn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const p=e.elements,g=p[0],v=p[4],m=p[8],S=p[1],M=p[5],A=p[9],C=p[2],x=p[6],y=p[10];if(Math.abs(v-S)<.01&&Math.abs(m-C)<.01&&Math.abs(A-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+C)<.1&&Math.abs(A+x)<.1&&Math.abs(g+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const b=(g+1)/2,T=(M+1)/2,F=(y+1)/2,z=(v+S)/4,O=(m+C)/4,B=(A+x)/4;return b>T&&b>F?b<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(b),l=z/r,f=O/r):T>F?T<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(T),r=z/l,f=B/l):F<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(F),r=O/f,l=B/f),this.set(r,l,f,i),this}let U=Math.sqrt((x-A)*(x-A)+(m-C)*(m-C)+(S-v)*(S-v));return Math.abs(U)<.001&&(U=1),this.x=(x-A)/U,this.y=(m-C)/U,this.z=(S-v)/U,this.w=Math.acos((g+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ge(this.x,e.x,i.x),this.y=ge(this.y,e.y,i.y),this.z=ge(this.z,e.z,i.z),this.w=ge(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ge(this.x,e,i),this.y=ge(this.y,e,i),this.z=ge(this.z,e,i),this.w=ge(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ge(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CT extends Qs{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Wn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new $p(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zs extends CT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class oS extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wT extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ks{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,h,d){let p=r[l+0],g=r[l+1],v=r[l+2],m=r[l+3];const S=f[h+0],M=f[h+1],A=f[h+2],C=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=A,e[i+3]=C;return}if(m!==C||p!==S||g!==M||v!==A){let x=1-d;const y=p*S+g*M+v*A+m*C,U=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){const F=Math.sqrt(b),z=Math.atan2(F,y*U);x=Math.sin(x*z)/F,d=Math.sin(d*z)/F}const T=d*U;if(p=p*x+S*T,g=g*x+M*T,v=v*x+A*T,m=m*x+C*T,x===1-d){const F=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=F,g*=F,v*=F,m*=F}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,f,h){const d=r[l],p=r[l+1],g=r[l+2],v=r[l+3],m=f[h],S=f[h+1],M=f[h+2],A=f[h+3];return e[i]=d*A+v*m+p*M-g*S,e[i+1]=p*A+v*S+g*m-d*M,e[i+2]=g*A+v*M+d*S-p*m,e[i+3]=v*A-d*m-p*S-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),v=d(l/2),m=d(f/2),S=p(r/2),M=p(l/2),A=p(f/2);switch(h){case"XYZ":this._x=S*v*m+g*M*A,this._y=g*M*m-S*v*A,this._z=g*v*A+S*M*m,this._w=g*v*m-S*M*A;break;case"YXZ":this._x=S*v*m+g*M*A,this._y=g*M*m-S*v*A,this._z=g*v*A-S*M*m,this._w=g*v*m+S*M*A;break;case"ZXY":this._x=S*v*m-g*M*A,this._y=g*M*m+S*v*A,this._z=g*v*A+S*M*m,this._w=g*v*m-S*M*A;break;case"ZYX":this._x=S*v*m-g*M*A,this._y=g*M*m+S*v*A,this._z=g*v*A-S*M*m,this._w=g*v*m+S*M*A;break;case"YZX":this._x=S*v*m+g*M*A,this._y=g*M*m+S*v*A,this._z=g*v*A-S*M*m,this._w=g*v*m-S*M*A;break;case"XZY":this._x=S*v*m-g*M*A,this._y=g*M*m-S*v*A,this._z=g*v*A+S*M*m,this._w=g*v*m+S*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],m=i[10],S=r+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(h-l)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-l)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ge(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=r*v+h*d+l*g-f*p,this._y=l*v+h*p+f*d-r*g,this._z=f*v+h*g+r*p-l*d,this._w=h*v-r*d-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),m=Math.sin((1-i)*v)/g,S=Math.sin(i*v)/g;return this._w=h*m+this._w*S,this._x=r*m+this._x*S,this._y=l*m+this._y*S,this._z=f*m+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,i=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Ov.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Ov.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*r),v=2*(d*i-f*l),m=2*(f*r-h*i);return this.x=i+p*g+h*m-d*v,this.y=r+p*v+d*g-f*m,this.z=l+p*m+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ge(this.x,e.x,i.x),this.y=ge(this.y,e.y,i.y),this.z=ge(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ge(this.x,e,i),this.y=ge(this.y,e,i),this.z=ge(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ge(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ge(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new J,Ov=new Ks;class bl{constructor(e=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(f,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$u.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),$u.copy(r.boundingBox)),$u.applyMatrix4(e.matrixWorld),this.union($u)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),tc.subVectors(this.max,hl),Gr.subVectors(e.a,hl),Vr.subVectors(e.b,hl),Xr.subVectors(e.c,hl),es.subVectors(Vr,Gr),ns.subVectors(Xr,Vr),zs.subVectors(Gr,Xr);let i=[0,-es.z,es.y,0,-ns.z,ns.y,0,-zs.z,zs.y,es.z,0,-es.x,ns.z,0,-ns.x,zs.z,0,-zs.x,-es.y,es.x,0,-ns.y,ns.x,0,-zs.y,zs.x,0];return!Rd(i,Gr,Vr,Xr,tc)||(i=[1,0,0,0,1,0,0,0,1],!Rd(i,Gr,Vr,Xr,tc))?!1:(ec.crossVectors(es,ns),i=[ec.x,ec.y,ec.z],Rd(i,Gr,Vr,Xr,tc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _a=[new J,new J,new J,new J,new J,new J,new J,new J],Di=new J,$u=new bl,Gr=new J,Vr=new J,Xr=new J,es=new J,ns=new J,zs=new J,hl=new J,tc=new J,ec=new J,Is=new J;function Rd(o,e,i,r,l){for(let f=0,h=o.length-3;f<=h;f+=3){Is.fromArray(o,f);const d=l.x*Math.abs(Is.x)+l.y*Math.abs(Is.y)+l.z*Math.abs(Is.z),p=e.dot(Is),g=i.dot(Is),v=r.dot(Is);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const DT=new bl,dl=new J,Cd=new J;class Al{constructor(e=new J,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):DT.setFromPoints(e).getCenter(r);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const i=dl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(dl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(Cd)),this.expandByPoint(dl.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new J,wd=new J,nc=new J,is=new J,Dd=new J,ic=new J,Ud=new J;class Rl{constructor(e=new J,i=new J(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){wd.copy(e).add(i).multiplyScalar(.5),nc.copy(i).sub(e).normalize(),is.copy(this.origin).sub(wd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(nc),d=is.dot(this.direction),p=-is.dot(nc),g=is.lengthSq(),v=Math.abs(1-h*h);let m,S,M,A;if(v>0)if(m=h*p-d,S=h*d-p,A=f*v,m>=0)if(S>=-A)if(S<=A){const C=1/v;m*=C,S*=C,M=m*(m+h*S+2*d)+S*(h*m+S+2*p)+g}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;else S<=-A?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+g):S<=A?(m=0,S=Math.min(Math.max(-f,-p),f),M=S*(S+2*p)+g):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+g);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(wd).addScaledVector(nc,S),M}intersectSphere(e,i){va.subVectors(e.center,this.origin);const r=va.dot(this.direction),l=va.dot(va)-r*r,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return g>=0?(r=(e.min.x-S.x)*g,l=(e.max.x-S.x)*g):(r=(e.max.x-S.x)*g,l=(e.min.x-S.x)*g),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>l||((f>r||isNaN(r))&&(r=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,p=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,p=(e.min.z-S.z)*m),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,r,l,f){Dd.subVectors(i,e),ic.subVectors(r,e),Ud.crossVectors(Dd,ic);let h=this.direction.dot(Ud),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;is.subVectors(this.origin,e);const p=d*this.direction.dot(ic.crossVectors(is,ic));if(p<0)return null;const g=d*this.direction.dot(Dd.cross(is));if(g<0||p+g>h)return null;const v=-d*is.dot(Ud);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,i,r,l,f,h,d,p,g,v,m,S,M,A,C,x){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,p,g,v,m,S,M,A,C,x)}set(e,i,r,l,f,h,d,p,g,v,m,S,M,A,C,x){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=v,y[10]=m,y[14]=S,y[3]=M,y[7]=A,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/kr.setFromMatrixColumn(e,0).length(),f=1/kr.setFromMatrixColumn(e,1).length(),h=1/kr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),g=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*m,A=d*v,C=d*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=M+A*g,i[5]=S-C*g,i[9]=-d*p,i[2]=C-S*g,i[6]=A+M*g,i[10]=h*p}else if(e.order==="YXZ"){const S=p*v,M=p*m,A=g*v,C=g*m;i[0]=S+C*d,i[4]=A*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-A,i[6]=C+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*v,M=p*m,A=g*v,C=g*m;i[0]=S-C*d,i[4]=-h*m,i[8]=A+M*d,i[1]=M+A*d,i[5]=h*v,i[9]=C-S*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*v,M=h*m,A=d*v,C=d*m;i[0]=p*v,i[4]=A*g-M,i[8]=S*g+C,i[1]=p*m,i[5]=C*g+S,i[9]=M*g-A,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*g,A=d*p,C=d*g;i[0]=p*v,i[4]=C-S*m,i[8]=A*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*m+A,i[10]=S-C*m}else if(e.order==="XZY"){const S=h*p,M=h*g,A=d*p,C=d*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=S*m+C,i[5]=h*v,i[9]=M*m-A,i[2]=A*m-M,i[6]=d*v,i[10]=C*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UT,e,NT)}lookAt(e,i,r){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),as.crossVectors(r,ci),as.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),as.crossVectors(r,ci)),as.normalize(),ac.crossVectors(ci,as),l[0]=as.x,l[4]=ac.x,l[8]=ci.x,l[1]=as.y,l[5]=ac.y,l[9]=ci.y,l[2]=as.z,l[6]=ac.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],v=r[1],m=r[5],S=r[9],M=r[13],A=r[2],C=r[6],x=r[10],y=r[14],U=r[3],b=r[7],T=r[11],F=r[15],z=l[0],O=l[4],B=l[8],N=l[12],R=l[1],G=l[5],rt=l[9],et=l[13],dt=l[2],ct=l[6],Y=l[10],st=l[14],Q=l[3],vt=l[7],St=l[11],Ft=l[15];return f[0]=h*z+d*R+p*dt+g*Q,f[4]=h*O+d*G+p*ct+g*vt,f[8]=h*B+d*rt+p*Y+g*St,f[12]=h*N+d*et+p*st+g*Ft,f[1]=v*z+m*R+S*dt+M*Q,f[5]=v*O+m*G+S*ct+M*vt,f[9]=v*B+m*rt+S*Y+M*St,f[13]=v*N+m*et+S*st+M*Ft,f[2]=A*z+C*R+x*dt+y*Q,f[6]=A*O+C*G+x*ct+y*vt,f[10]=A*B+C*rt+x*Y+y*St,f[14]=A*N+C*et+x*st+y*Ft,f[3]=U*z+b*R+T*dt+F*Q,f[7]=U*O+b*G+T*ct+F*vt,f[11]=U*B+b*rt+T*Y+F*St,f[15]=U*N+b*et+T*st+F*Ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],m=e[6],S=e[10],M=e[14],A=e[3],C=e[7],x=e[11],y=e[15];return A*(+f*p*m-l*g*m-f*d*S+r*g*S+l*d*M-r*p*M)+C*(+i*p*M-i*g*S+f*h*S-l*h*M+l*g*v-f*p*v)+x*(+i*g*m-i*d*M-f*h*m+r*h*M+f*d*v-r*g*v)+y*(-l*d*v-i*p*m+i*d*S+l*h*m-r*h*S+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=e[9],S=e[10],M=e[11],A=e[12],C=e[13],x=e[14],y=e[15],U=m*x*g-C*S*g+C*p*M-d*x*M-m*p*y+d*S*y,b=A*S*g-v*x*g-A*p*M+h*x*M+v*p*y-h*S*y,T=v*C*g-A*m*g+A*d*M-h*C*M-v*d*y+h*m*y,F=A*m*p-v*C*p-A*d*S+h*C*S+v*d*x-h*m*x,z=i*U+r*b+l*T+f*F;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/z;return e[0]=U*O,e[1]=(C*S*f-m*x*f-C*l*M+r*x*M+m*l*y-r*S*y)*O,e[2]=(d*x*f-C*p*f+C*l*g-r*x*g-d*l*y+r*p*y)*O,e[3]=(m*p*f-d*S*f-m*l*g+r*S*g+d*l*M-r*p*M)*O,e[4]=b*O,e[5]=(v*x*f-A*S*f+A*l*M-i*x*M-v*l*y+i*S*y)*O,e[6]=(A*p*f-h*x*f-A*l*g+i*x*g+h*l*y-i*p*y)*O,e[7]=(h*S*f-v*p*f+v*l*g-i*S*g-h*l*M+i*p*M)*O,e[8]=T*O,e[9]=(A*m*f-v*C*f-A*r*M+i*C*M+v*r*y-i*m*y)*O,e[10]=(h*C*f-A*d*f+A*r*g-i*C*g-h*r*y+i*d*y)*O,e[11]=(v*d*f-h*m*f-v*r*g+i*m*g+h*r*M-i*d*M)*O,e[12]=F*O,e[13]=(v*C*l-A*m*l+A*r*S-i*C*S-v*r*x+i*m*x)*O,e[14]=(A*d*l-h*C*l-A*r*p+i*C*p+h*r*x-i*d*x)*O,e[15]=(h*m*l-v*d*l+v*r*p-i*m*p-h*r*S+i*d*S)*O,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+r,g*d-l*p,g*p+l*d,0,g*d+l*p,v*d+r,v*p-l*h,0,g*p-l*d,v*p+l*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,h){return this.set(1,r,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,m=d+d,S=f*g,M=f*v,A=f*m,C=h*v,x=h*m,y=d*m,U=p*g,b=p*v,T=p*m,F=r.x,z=r.y,O=r.z;return l[0]=(1-(C+y))*F,l[1]=(M+T)*F,l[2]=(A-b)*F,l[3]=0,l[4]=(M-T)*z,l[5]=(1-(S+y))*z,l[6]=(x+U)*z,l[7]=0,l[8]=(A+b)*O,l[9]=(x-U)*O,l[10]=(1-(S+C))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=kr.set(l[0],l[1],l[2]).length();const h=kr.set(l[4],l[5],l[6]).length(),d=kr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const g=1/f,v=1/h,m=1/d;return Ui.elements[0]*=g,Ui.elements[1]*=g,Ui.elements[2]*=g,Ui.elements[4]*=v,Ui.elements[5]*=v,Ui.elements[6]*=v,Ui.elements[8]*=m,Ui.elements[9]*=m,Ui.elements[10]*=m,i.setFromRotationMatrix(Ui),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,l,f,h,d=Ta){const p=this.elements,g=2*f/(i-e),v=2*f/(r-l),m=(i+e)/(i-e),S=(r+l)/(r-l);let M,A;if(d===Ta)M=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Nc)M=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,h,d=Ta){const p=this.elements,g=1/(i-e),v=1/(r-l),m=1/(h-f),S=(i+e)*g,M=(r+l)*v;let A,C;if(d===Ta)A=(h+f)*m,C=-2*m;else if(d===Nc)A=f*m,C=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=C,p[14]=-A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const kr=new J,Ui=new Qe,UT=new J(0,0,0),NT=new J(1,1,1),as=new J,ac=new J,ci=new J,Pv=new Qe,zv=new Ks;class Ji{constructor(e=0,i=0,r=0,l=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],g=l[5],v=l[9],m=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(ge(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-ge(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(ge(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Pv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return zv.setFromEuler(this),this.setFromQuaternion(zv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class tm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let LT=0;const Iv=new J,Yr=new Ks,ya=new Qe,sc=new J,pl=new J,OT=new J,PT=new Ks,Bv=new J(1,0,0),Fv=new J(0,1,0),Hv=new J(0,0,1),Gv={type:"added"},zT={type:"removed"},qr={type:"childadded",child:null},Nd={type:"childremoved",child:null};class bn extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new J,i=new Ji,r=new Ks,l=new J(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Qe},normalMatrix:{value:new fe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Yr.setFromAxisAngle(e,i),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,i){return Yr.setFromAxisAngle(e,i),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(Bv,e)}rotateY(e){return this.rotateOnAxis(Fv,e)}rotateZ(e){return this.rotateOnAxis(Hv,e)}translateOnAxis(e,i){return Iv.copy(e).applyQuaternion(this.quaternion),this.position.add(Iv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Bv,e)}translateY(e){return this.translateOnAxis(Fv,e)}translateZ(e){return this.translateOnAxis(Hv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?sc.copy(e):sc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(pl,sc,this.up):ya.lookAt(sc,pl,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),Yr.setFromRotationMatrix(ya),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gv),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(zT),Nd.child=e,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gv),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,OT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,PT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),A=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=l,r;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}bn.DEFAULT_UP=new J(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new J,Sa=new J,Ld=new J,xa=new J,Wr=new J,jr=new J,Vv=new J,Od=new J,Pd=new J,zd=new J,Id=new sn,Bd=new sn,Fd=new sn;class Oi{constructor(e=new J,i=new J,r=new J){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ni.subVectors(e,i),l.cross(Ni);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Ni.subVectors(l,i),Sa.subVectors(r,i),Ld.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(Sa),p=Ni.dot(Ld),g=Sa.dot(Sa),v=Sa.dot(Ld),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(g*p-d*v)*S,A=(h*v-d*p)*S;return f.set(1-M-A,A,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(e,i,r,l,f,h,d,p){return this.getBarycoord(e,i,r,l,xa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,xa.x),p.addScaledVector(h,xa.y),p.addScaledVector(d,xa.z),p)}static getInterpolatedAttribute(e,i,r,l,f,h){return Id.setScalar(0),Bd.setScalar(0),Fd.setScalar(0),Id.fromBufferAttribute(e,i),Bd.fromBufferAttribute(e,r),Fd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Id,f.x),h.addScaledVector(Bd,f.y),h.addScaledVector(Fd,f.z),h}static isFrontFacing(e,i,r,l){return Ni.subVectors(r,i),Sa.subVectors(e,i),Ni.cross(Sa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Ni.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Oi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Oi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let h,d;Wr.subVectors(l,r),jr.subVectors(f,r),Od.subVectors(e,r);const p=Wr.dot(Od),g=jr.dot(Od);if(p<=0&&g<=0)return i.copy(r);Pd.subVectors(e,l);const v=Wr.dot(Pd),m=jr.dot(Pd);if(v>=0&&m<=v)return i.copy(l);const S=p*m-v*g;if(S<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(Wr,h);zd.subVectors(e,f);const M=Wr.dot(zd),A=jr.dot(zd);if(A>=0&&M<=A)return i.copy(f);const C=M*g-p*A;if(C<=0&&g>=0&&A<=0)return d=g/(g-A),i.copy(r).addScaledVector(jr,d);const x=v*A-M*m;if(x<=0&&m-v>=0&&M-A>=0)return Vv.subVectors(f,l),d=(m-v)/(m-v+(M-A)),i.copy(l).addScaledVector(Vv,d);const y=1/(x+C+S);return h=C*y,d=S*y,i.copy(r).addScaledVector(Wr,h).addScaledVector(jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Hd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ne.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Ne.workingColorSpace){if(e=Jp(e,1),i=ge(i,0,1),r=ge(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Hd(h,f,e+1/3),this.g=Hd(h,f,e),this.b=Hd(h,f,e-1/3)}return Ne.toWorkingColorSpace(this,l),this}setStyle(e,i=hi){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=hi){const r=lS[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Ne.fromWorkingColorSpace(Hn.copy(this),e),Math.round(ge(Hn.r*255,0,255))*65536+Math.round(ge(Hn.g*255,0,255))*256+Math.round(ge(Hn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Hn.copy(this),i);const r=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(r,l,f),d=Math.min(r,l,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case r:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-r)/m+2;break;case f:p=(r-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=hi){Ne.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,l=Hn.b;return e!==hi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+i,ss.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ss),e.getHSL(rc);const r=yl(ss.h,rc.h,i),l=yl(ss.s,rc.s,i),f=yl(ss.l,rc.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Ce;Ce.NAMES=lS;let IT=0;class Js extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IT++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=so,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ep,this.blendDst=np,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(r.blending=this.blending),this.side!==fs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ep&&(r.blendSrc=this.blendSrc),this.blendDst!==np&&(r.blendDst=this.blendDst),this.blendEquation!==ks&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class lo extends Js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Yy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new J,oc=new re;let BT=0;class Ii{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:BT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=Cv,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)oc.fromBufferAttribute(this,i),oc.applyMatrix3(e),this.setXY(i,oc.x,oc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=$r(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Yn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=$r(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=$r(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=$r(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=$r(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),r=Yn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),r=Yn(r,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),r=Yn(r,this.array),l=Yn(l,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cv&&(e.usage=this.usage),e}}class uS extends Ii{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class cS extends Ii{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Pn extends Ii{constructor(e,i,r){super(new Float32Array(e),i,r)}}let FT=0;const Mi=new Qe,Gd=new bn,Zr=new J,fi=new bl,ml=new bl,Tn=new J;class ei extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FT++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rS(e)?cS:uS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new fe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,r){return Mi.makeTranslation(e,i,r),this.applyMatrix4(Mi),this}scale(e,i,r){return Mi.makeScale(e,i,r),this.applyMatrix4(Mi),this}lookAt(e){return Gd.lookAt(e),Gd.updateMatrix(),this.applyMatrix4(Gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Pn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];ml.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(fi.min,ml.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,ml.max),fi.expandByPoint(Tn)):(fi.expandByPoint(ml.min),fi.expandByPoint(ml.max))}fi.getCenter(r);let l=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)Tn.fromBufferAttribute(d,g),p&&(Zr.fromBufferAttribute(e,g),Tn.add(Zr)),l=Math.max(l,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ii(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let B=0;B<r.count;B++)d[B]=new J,p[B]=new J;const g=new J,v=new J,m=new J,S=new re,M=new re,A=new re,C=new J,x=new J;function y(B,N,R){g.fromBufferAttribute(r,B),v.fromBufferAttribute(r,N),m.fromBufferAttribute(r,R),S.fromBufferAttribute(f,B),M.fromBufferAttribute(f,N),A.fromBufferAttribute(f,R),v.sub(g),m.sub(g),M.sub(S),A.sub(S);const G=1/(M.x*A.y-A.x*M.y);isFinite(G)&&(C.copy(v).multiplyScalar(A.y).addScaledVector(m,-M.y).multiplyScalar(G),x.copy(m).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(G),d[B].add(C),d[N].add(C),d[R].add(C),p[B].add(x),p[N].add(x),p[R].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let B=0,N=U.length;B<N;++B){const R=U[B],G=R.start,rt=R.count;for(let et=G,dt=G+rt;et<dt;et+=3)y(e.getX(et+0),e.getX(et+1),e.getX(et+2))}const b=new J,T=new J,F=new J,z=new J;function O(B){F.fromBufferAttribute(l,B),z.copy(F);const N=d[B];b.copy(N),b.sub(F.multiplyScalar(F.dot(N))).normalize(),T.crossVectors(z,N);const G=T.dot(p[B])<0?-1:1;h.setXYZW(B,b.x,b.y,b.z,G)}for(let B=0,N=U.length;B<N;++B){const R=U[B],G=R.start,rt=R.count;for(let et=G,dt=G+rt;et<dt;et+=3)O(e.getX(et+0)),O(e.getX(et+1)),O(e.getX(et+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ii(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const l=new J,f=new J,h=new J,d=new J,p=new J,g=new J,v=new J,m=new J;if(e)for(let S=0,M=e.count;S<M;S+=3){const A=e.getX(S+0),C=e.getX(S+1),x=e.getX(S+2);l.fromBufferAttribute(i,A),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,x),d.add(v),p.add(v),g.add(v),r.setXYZ(A,d.x,d.y,d.z),r.setXYZ(C,p.x,p.y,p.z),r.setXYZ(x,g.x,g.y,g.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,m=d.normalized,S=new g.constructor(p.length*v);let M=0,A=0;for(let C=0,x=p.length;C<x;C++){d.isInterleavedBufferAttribute?M=p[C]*d.data.stride+d.offset:M=p[C]*v;for(let y=0;y<v;y++)S[A++]=g[M++]}return new Ii(S,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ei,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,r);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,m=g.length;v<m;v++){const S=g[v],M=e(S,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,S=g.length;m<S;m++){const M=g[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],m=f[g];for(let S=0,M=m.length;S<M;S++)v.push(m[S].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xv=new Qe,Bs=new Rl,lc=new Al,kv=new J,uc=new J,cc=new J,fc=new J,Vd=new J,hc=new J,Yv=new J,dc=new J;class On extends bn{constructor(e=new ei,i=new lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){hc.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],m=f[p];v!==0&&(Vd.fromBufferAttribute(m,e),h?hc.addScaledVector(Vd,v):hc.addScaledVector(Vd.sub(i),v))}i.add(hc)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),lc.copy(r.boundingSphere),lc.applyMatrix4(f),Bs.copy(e.ray).recast(e.near),!(lc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(lc,kv)===null||Bs.origin.distanceToSquared(kv)>(e.far-e.near)**2))&&(Xv.copy(f).invert(),Bs.copy(e.ray).applyMatrix4(Xv),!(r.boundingBox!==null&&Bs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Bs)))}_computeIntersections(e,i,r){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,C=S.length;A<C;A++){const x=S[A],y=h[x.materialIndex],U=Math.max(x.start,M.start),b=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let T=U,F=b;T<F;T+=3){const z=d.getX(T),O=d.getX(T+1),B=d.getX(T+2);l=pc(this,y,e,r,g,v,m,z,O,B),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let x=A,y=C;x<y;x+=3){const U=d.getX(x),b=d.getX(x+1),T=d.getX(x+2);l=pc(this,h,e,r,g,v,m,U,b,T),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let A=0,C=S.length;A<C;A++){const x=S[A],y=h[x.materialIndex],U=Math.max(x.start,M.start),b=Math.min(p.count,Math.min(x.start+x.count,M.start+M.count));for(let T=U,F=b;T<F;T+=3){const z=T,O=T+1,B=T+2;l=pc(this,y,e,r,g,v,m,z,O,B),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let x=A,y=C;x<y;x+=3){const U=x,b=x+1,T=x+2;l=pc(this,h,e,r,g,v,m,U,b,T),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function HT(o,e,i,r,l,f,h,d){let p;if(e.side===ti?p=r.intersectTriangle(h,f,l,!0,d):p=r.intersectTriangle(l,f,h,e.side===fs,d),p===null)return null;dc.copy(d),dc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(dc);return g<i.near||g>i.far?null:{distance:g,point:dc.clone(),object:o}}function pc(o,e,i,r,l,f,h,d,p,g){o.getVertexPosition(d,uc),o.getVertexPosition(p,cc),o.getVertexPosition(g,fc);const v=HT(o,e,i,r,uc,cc,fc,Yv);if(v){const m=new J;Oi.getBarycoord(Yv,uc,cc,fc,m),l&&(v.uv=Oi.getInterpolatedAttribute(l,d,p,g,m,new re)),f&&(v.uv1=Oi.getInterpolatedAttribute(f,d,p,g,m,new re)),h&&(v.normal=Oi.getInterpolatedAttribute(h,d,p,g,m,new J),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:p,c:g,normal:new J,materialIndex:0};Oi.getNormal(uc,cc,fc,S.normal),v.face=S,v.barycoord=m}return v}class Cl extends ei{constructor(e=1,i=1,r=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],m=[];let S=0,M=0;A("z","y","x",-1,-1,r,i,e,h,f,0),A("z","y","x",1,-1,r,i,-e,h,f,1),A("x","z","y",1,1,e,r,i,l,h,2),A("x","z","y",1,-1,e,r,-i,l,h,3),A("x","y","z",1,-1,e,i,r,l,f,4),A("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(p),this.setAttribute("position",new Pn(g,3)),this.setAttribute("normal",new Pn(v,3)),this.setAttribute("uv",new Pn(m,2));function A(C,x,y,U,b,T,F,z,O,B,N){const R=T/O,G=F/B,rt=T/2,et=F/2,dt=z/2,ct=O+1,Y=B+1;let st=0,Q=0;const vt=new J;for(let St=0;St<Y;St++){const Ft=St*G-et;for(let te=0;te<ct;te++){const pe=te*R-rt;vt[C]=pe*U,vt[x]=Ft*b,vt[y]=dt,g.push(vt.x,vt.y,vt.z),vt[C]=0,vt[x]=0,vt[y]=z>0?1:-1,v.push(vt.x,vt.y,vt.z),m.push(te/O),m.push(1-St/B),st+=1}}for(let St=0;St<B;St++)for(let Ft=0;Ft<O;Ft++){const te=S+Ft+ct*St,pe=S+Ft+ct*(St+1),L=S+(Ft+1)+ct*(St+1),j=S+(Ft+1)+ct*St;p.push(te,pe,j),p.push(pe,L,j),Q+=6}d.addGroup(M,Q,N),M+=Q,S+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const r=go(o[i]);for(const l in r)e[l]=r[l]}return e}function GT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function fS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const VT={clone:go,merge:qn};var XT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends Js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XT,this.fragmentShader=kT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=GT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class hS extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ta}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new J,qv=new re,Wv=new re;class Ei extends hS{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ml*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,i){return this.getViewBounds(e,qv,Wv),i.subVectors(Wv,qv)}setViewOffset(e,i,r,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(vl*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*r/g,l*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Kr=-90,Qr=1;class YT extends bn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ei(Kr,Qr,e,i);l.layers=this.layers,this.add(l);const f=new Ei(Kr,Qr,e,i);f.layers=this.layers,this.add(f);const h=new Ei(Kr,Qr,e,i);h.layers=this.layers,this.add(h);const d=new Ei(Kr,Qr,e,i);d.layers=this.layers,this.add(d);const p=new Ei(Kr,Qr,e,i);p.layers=this.layers,this.add(p);const g=new Ei(Kr,Qr,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Ta)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,S,M),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class dS extends Wn{constructor(e,i,r,l,f,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:co,super(e,i,r,l,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qT extends Zs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new dS(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Qi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Cl(5,5,5),f=new hs({name:"CubemapFromEquirect",uniforms:go(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:us});f.uniforms.tEquirect.value=i;const h=new On(l,f),d=i.minFilter;return i.minFilter===Ws&&(i.minFilter=Qi),new YT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(f)}}class eo extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WT={type:"move"};class Xd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const C of e.hand.values()){const x=i.getJointPose(C,r),y=this._getHandJoint(g,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],S=v.position.distanceTo(m.position),M=.02,A=.005;g.inputState.pinching&&S>M+A?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=M-A&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(WT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new eo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class jT extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const kd=new J,ZT=new J,KT=new fe;class os{constructor(e=new J(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=kd.subVectors(r,i).cross(ZT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(kd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||KT.getNormalMatrix(e),l=this.coplanarPoint(kd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new Al,mc=new J;class em{constructor(e=new os,i=new os,r=new os,l=new os,f=new os,h=new os){this.planes=[e,i,r,l,f,h]}set(e,i,r,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ta){const r=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],g=l[4],v=l[5],m=l[6],S=l[7],M=l[8],A=l[9],C=l[10],x=l[11],y=l[12],U=l[13],b=l[14],T=l[15];if(r[0].setComponents(p-f,S-g,x-M,T-y).normalize(),r[1].setComponents(p+f,S+g,x+M,T+y).normalize(),r[2].setComponents(p+h,S+v,x+A,T+U).normalize(),r[3].setComponents(p-h,S-v,x-A,T-U).normalize(),r[4].setComponents(p-d,S-m,x-C,T-b).normalize(),i===Ta)r[5].setComponents(p+d,S+m,x+C,T+b).normalize();else if(i===Nc)r[5].setComponents(d,m,C,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(mc.x=l.normal.x>0?e.max.x:e.min.x,mc.y=l.normal.y>0?e.max.y:e.min.y,mc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pS extends Js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pc=new J,zc=new J,jv=new Qe,gl=new Rl,gc=new Al,Yd=new J,Zv=new J;class QT extends bn{constructor(e=new ei,i=new pS){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Pc.fromBufferAttribute(i,l-1),zc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Pc.distanceTo(zc);e.setAttribute("lineDistance",new Pn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),gc.copy(r.boundingSphere),gc.applyMatrix4(l),gc.radius+=f,e.ray.intersectsSphere(gc)===!1)return;jv.copy(l).invert(),gl.copy(e.ray).applyMatrix4(jv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,v=r.index,S=r.attributes.position;if(v!==null){const M=Math.max(0,h.start),A=Math.min(v.count,h.start+h.count);for(let C=M,x=A-1;C<x;C+=g){const y=v.getX(C),U=v.getX(C+1),b=_c(this,e,gl,p,y,U,C);b&&i.push(b)}if(this.isLineLoop){const C=v.getX(A-1),x=v.getX(M),y=_c(this,e,gl,p,C,x,A-1);y&&i.push(y)}}else{const M=Math.max(0,h.start),A=Math.min(S.count,h.start+h.count);for(let C=M,x=A-1;C<x;C+=g){const y=_c(this,e,gl,p,C,C+1,C);y&&i.push(y)}if(this.isLineLoop){const C=_c(this,e,gl,p,A-1,M,A-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function _c(o,e,i,r,l,f,h){const d=o.geometry.attributes.position;if(Pc.fromBufferAttribute(d,l),zc.fromBufferAttribute(d,f),i.distanceSqToSegment(Pc,zc,Yd,Zv)>r)return;Yd.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Yd);if(!(g<e.near||g>e.far))return{distance:g,point:Zv.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}class JT extends QT{constructor(e,i){super(e,i),this.isLineLoop=!0,this.type="LineLoop"}}class mS extends Js{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kv=new Qe,Hp=new Rl,vc=new Al,yc=new J;class $T extends bn{constructor(e=new ei,i=new mS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vc.copy(r.boundingSphere),vc.applyMatrix4(l),vc.radius+=f,e.ray.intersectsSphere(vc)===!1)return;Kv.copy(l).invert(),Hp.copy(e.ray).applyMatrix4(Kv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=r.index,m=r.attributes.position;if(g!==null){const S=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let A=S,C=M;A<C;A++){const x=g.getX(A);yc.fromBufferAttribute(m,x),Qv(yc,x,p,l,e,i,this)}}else{const S=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let A=S,C=M;A<C;A++)yc.fromBufferAttribute(m,A),Qv(yc,A,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Qv(o,e,i,r,l,f,h){const d=Hp.distanceSqToPoint(o);if(d<i){const p=new J;Hp.closestPointToPoint(o,p),p.applyMatrix4(r);const g=l.ray.origin.distanceTo(p);if(g<l.near||g>l.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class tb extends Wn{constructor(e,i,r,l,f,h,d,p,g){super(e,i,r,l,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gS extends Wn{constructor(e,i,r,l,f,h,d,p,g,v=ro){if(v!==ro&&v!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===ro&&(r=js),r===void 0&&v===po&&(r=ho),super(null,l,f,h,d,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:zi,this.minFilter=p!==void 0?p:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Hc extends ei{constructor(e=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:l};const f=[],h=[];d(l),g(r),v(),this.setAttribute("position",new Pn(f,3)),this.setAttribute("normal",new Pn(f.slice(),3)),this.setAttribute("uv",new Pn(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const b=new J,T=new J,F=new J;for(let z=0;z<i.length;z+=3)M(i[z+0],b),M(i[z+1],T),M(i[z+2],F),p(b,T,F,U)}function p(U,b,T,F){const z=F+1,O=[];for(let B=0;B<=z;B++){O[B]=[];const N=U.clone().lerp(T,B/z),R=b.clone().lerp(T,B/z),G=z-B;for(let rt=0;rt<=G;rt++)rt===0&&B===z?O[B][rt]=N:O[B][rt]=N.clone().lerp(R,rt/G)}for(let B=0;B<z;B++)for(let N=0;N<2*(z-B)-1;N++){const R=Math.floor(N/2);N%2===0?(S(O[B][R+1]),S(O[B+1][R]),S(O[B][R])):(S(O[B][R+1]),S(O[B+1][R+1]),S(O[B+1][R]))}}function g(U){const b=new J;for(let T=0;T<f.length;T+=3)b.x=f[T+0],b.y=f[T+1],b.z=f[T+2],b.normalize().multiplyScalar(U),f[T+0]=b.x,f[T+1]=b.y,f[T+2]=b.z}function v(){const U=new J;for(let b=0;b<f.length;b+=3){U.x=f[b+0],U.y=f[b+1],U.z=f[b+2];const T=x(U)/2/Math.PI+.5,F=y(U)/Math.PI+.5;h.push(T,1-F)}A(),m()}function m(){for(let U=0;U<h.length;U+=6){const b=h[U+0],T=h[U+2],F=h[U+4],z=Math.max(b,T,F),O=Math.min(b,T,F);z>.9&&O<.1&&(b<.2&&(h[U+0]+=1),T<.2&&(h[U+2]+=1),F<.2&&(h[U+4]+=1))}}function S(U){f.push(U.x,U.y,U.z)}function M(U,b){const T=U*3;b.x=e[T+0],b.y=e[T+1],b.z=e[T+2]}function A(){const U=new J,b=new J,T=new J,F=new J,z=new re,O=new re,B=new re;for(let N=0,R=0;N<f.length;N+=9,R+=6){U.set(f[N+0],f[N+1],f[N+2]),b.set(f[N+3],f[N+4],f[N+5]),T.set(f[N+6],f[N+7],f[N+8]),z.set(h[R+0],h[R+1]),O.set(h[R+2],h[R+3]),B.set(h[R+4],h[R+5]),F.copy(U).add(b).add(T).divideScalar(3);const G=x(F);C(z,R+0,U,G),C(O,R+2,b,G),C(B,R+4,T,G)}}function C(U,b,T,F){F<0&&U.x===1&&(h[b]=U.x-1),T.x===0&&T.z===0&&(h[b]=F/2/Math.PI+.5)}function x(U){return Math.atan2(U.z,-U.x)}function y(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.vertices,e.indices,e.radius,e.details)}}class nm extends Hc{constructor(e=1,i=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new nm(e.radius,e.detail)}}class Gc extends ei{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),g=d+1,v=p+1,m=e/d,S=i/p,M=[],A=[],C=[],x=[];for(let y=0;y<v;y++){const U=y*S-h;for(let b=0;b<g;b++){const T=b*m-f;A.push(T,-U,0),C.push(0,0,1),x.push(b/d),x.push(1-y/p)}}for(let y=0;y<p;y++)for(let U=0;U<d;U++){const b=U+g*y,T=U+g*(y+1),F=U+1+g*(y+1),z=U+1+g*y;M.push(b,T,z),M.push(T,F,z)}this.setIndex(M),this.setAttribute("position",new Pn(A,3)),this.setAttribute("normal",new Pn(C,3)),this.setAttribute("uv",new Pn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gc(e.width,e.height,e.widthSegments,e.heightSegments)}}class im extends ei{constructor(e=.5,i=1,r=32,l=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:l,thetaStart:f,thetaLength:h},r=Math.max(3,r),l=Math.max(1,l);const d=[],p=[],g=[],v=[];let m=e;const S=(i-e)/l,M=new J,A=new re;for(let C=0;C<=l;C++){for(let x=0;x<=r;x++){const y=f+x/r*h;M.x=m*Math.cos(y),M.y=m*Math.sin(y),p.push(M.x,M.y,M.z),g.push(0,0,1),A.x=(M.x/i+1)/2,A.y=(M.y/i+1)/2,v.push(A.x,A.y)}m+=S}for(let C=0;C<l;C++){const x=C*(r+1);for(let y=0;y<r;y++){const U=y+x,b=U,T=U+r+1,F=U+r+2,z=U+1;d.push(b,T,z),d.push(T,F,z)}}this.setIndex(d),this.setAttribute("position",new Pn(p,3)),this.setAttribute("normal",new Pn(g,3)),this.setAttribute("uv",new Pn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new im(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class El extends ei{constructor(e=1,i=32,r=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let g=0;const v=[],m=new J,S=new J,M=[],A=[],C=[],x=[];for(let y=0;y<=r;y++){const U=[],b=y/r;let T=0;y===0&&h===0?T=.5/i:y===r&&p===Math.PI&&(T=-.5/i);for(let F=0;F<=i;F++){const z=F/i;m.x=-e*Math.cos(l+z*f)*Math.sin(h+b*d),m.y=e*Math.cos(h+b*d),m.z=e*Math.sin(l+z*f)*Math.sin(h+b*d),A.push(m.x,m.y,m.z),S.copy(m).normalize(),C.push(S.x,S.y,S.z),x.push(z+T,1-b),U.push(g++)}v.push(U)}for(let y=0;y<r;y++)for(let U=0;U<i;U++){const b=v[y][U+1],T=v[y][U],F=v[y+1][U],z=v[y+1][U+1];(y!==0||h>0)&&M.push(b,T,z),(y!==r-1||p<Math.PI)&&M.push(T,F,z)}this.setIndex(M),this.setAttribute("position",new Pn(A,3)),this.setAttribute("normal",new Pn(C,3)),this.setAttribute("uv",new Pn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class am extends Hc{constructor(e=1,i=0){const r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],l=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,l,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new am(e.radius,e.detail)}}class Gp extends Js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aS,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eb extends Js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nb extends Js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _S extends bn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const qd=new Qe,Jv=new J,$v=new J;class ib{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new em,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Jv.setFromMatrixPosition(e.matrixWorld),i.position.copy(Jv),$v.setFromMatrixPosition(e.target.matrixWorld),i.lookAt($v),i.updateMatrixWorld(),qd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class vS extends hS{constructor(e=-1,i=1,r=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ab extends ib{constructor(){super(new vS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ty extends _S{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new ab}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sb extends _S{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class rb extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const ey=new Qe;class ob{constructor(e,i,r=0,l=1/0){this.ray=new Rl(e,i),this.near=r,this.far=l,this.camera=null,this.layers=new tm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ey.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ey),this}intersectObject(e,i=!0,r=[]){return Vp(e,this,r,i),r.sort(ny),r}intersectObjects(e,i=!0,r=[]){for(let l=0,f=e.length;l<f;l++)Vp(e[l],this,r,i);return r.sort(ny),r}}function ny(o,e){return o.distance-e.distance}function Vp(o,e,i,r){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Vp(f[h],e,i,!0)}}class iy{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(ge(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class lb extends Qs{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function ay(o,e,i,r){const l=ub(r);switch(i){case Qy:return o*e;case $y:return o*e;case tS:return o*e*2;case eS:return o*e/l.components*l.byteLength;case Zp:return o*e/l.components*l.byteLength;case nS:return o*e*2/l.components*l.byteLength;case Kp:return o*e*2/l.components*l.byteLength;case Jy:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case Qp:return o*e*4/l.components*l.byteLength;case bc:case Ac:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Cc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:case _p:return Math.max(o,16)*Math.max(e,8)/4;case pp:case gp:return Math.max(o,8)*Math.max(e,8)/2;case vp:case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case wc:case Pp:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case iS:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ub(o){switch(o){case Aa:case jy:return{byteLength:1,components:1};case xl:case Zy:case Tl:return{byteLength:2,components:1};case Wp:case jp:return{byteLength:2,components:4};case js:case qp:case Ea:return{byteLength:4,components:1};case Ky:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yS(){let o=null,e=!1,i=null,r=null;function l(f,h){i(f,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function cb(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,m=g.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,A)=>M.start-A.start);let S=0;for(let M=1;M<m.length;M++){const A=m[S],C=m[M];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++S,m[S]=C)}m.length=S+1;for(let M=0,A=m.length;M<A;M++){const C=m[M];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:l,remove:f,update:h}}var fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hb=`#ifdef USE_ALPHAHASH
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
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_b=`#ifdef USE_AOMAP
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
#endif`,vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yb=`#ifdef USE_BATCHING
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
#endif`,Sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tb=`#ifdef USE_IRIDESCENCE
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
#endif`,bb=`#ifdef USE_BUMPMAP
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ob=`#define PI 3.141592653589793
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
} // validated`,Pb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ib=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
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
}`,$b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,u1=`struct PhysicalMaterial {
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
}`,c1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,tA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aA=`#ifdef USE_TRANSMISSION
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
#endif`,sA=`#ifdef USE_TRANSMISSION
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
#endif`,rA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fA=`uniform sampler2D t2D;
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gA=`#include <common>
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
}`,_A=`#if DEPTH_PACKING == 3200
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
}`,vA=`#define DISTANCE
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
}`,yA=`#define DISTANCE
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
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MA=`uniform float scale;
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
}`,EA=`uniform vec3 diffuse;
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
}`,TA=`#include <common>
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
}`,bA=`uniform vec3 diffuse;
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
}`,AA=`#define LAMBERT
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
}`,RA=`#define LAMBERT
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
}`,CA=`#define MATCAP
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
}`,wA=`#define MATCAP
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
}`,DA=`#define NORMAL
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
}`,UA=`#define NORMAL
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
}`,NA=`#define PHONG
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
}`,LA=`#define PHONG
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
}`,OA=`#define STANDARD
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
}`,PA=`#define STANDARD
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
}`,zA=`#define TOON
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
}`,IA=`#define TOON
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
}`,BA=`uniform float size;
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
}`,FA=`uniform vec3 diffuse;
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
}`,HA=`#include <common>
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
}`,GA=`uniform vec3 color;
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
}`,VA=`uniform float rotation;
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
}`,XA=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:fb,alphahash_pars_fragment:hb,alphamap_fragment:db,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:_b,aomap_pars_fragment:vb,batching_pars_vertex:yb,batching_vertex:Sb,begin_vertex:xb,beginnormal_vertex:Mb,bsdfs:Eb,iridescence_fragment:Tb,bumpmap_pars_fragment:bb,clipping_planes_fragment:Ab,clipping_planes_pars_fragment:Rb,clipping_planes_pars_vertex:Cb,clipping_planes_vertex:wb,color_fragment:Db,color_pars_fragment:Ub,color_pars_vertex:Nb,color_vertex:Lb,common:Ob,cube_uv_reflection_fragment:Pb,defaultnormal_vertex:zb,displacementmap_pars_vertex:Ib,displacementmap_vertex:Bb,emissivemap_fragment:Fb,emissivemap_pars_fragment:Hb,colorspace_fragment:Gb,colorspace_pars_fragment:Vb,envmap_fragment:Xb,envmap_common_pars_fragment:kb,envmap_pars_fragment:Yb,envmap_pars_vertex:qb,envmap_physical_pars_fragment:i1,envmap_vertex:Wb,fog_vertex:jb,fog_pars_vertex:Zb,fog_fragment:Kb,fog_pars_fragment:Qb,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:$b,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:a1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:u1,lights_fragment_begin:c1,lights_fragment_maps:f1,lights_fragment_end:h1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:_1,map_pars_fragment:v1,map_particle_fragment:y1,map_particle_pars_fragment:S1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:M1,morphinstance_vertex:E1,morphcolor_vertex:T1,morphnormal_vertex:b1,morphtarget_pars_vertex:A1,morphtarget_vertex:R1,normal_fragment_begin:C1,normal_fragment_maps:w1,normal_pars_fragment:D1,normal_pars_vertex:U1,normal_vertex:N1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:I1,opaque_fragment:B1,packing:F1,premultiplied_alpha_fragment:H1,project_vertex:G1,dithering_fragment:V1,dithering_pars_fragment:X1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:W1,shadowmap_vertex:j1,shadowmask_pars_fragment:Z1,skinbase_vertex:K1,skinning_pars_vertex:Q1,skinning_vertex:J1,skinnormal_vertex:$1,specularmap_fragment:tA,specularmap_pars_fragment:eA,tonemapping_fragment:nA,tonemapping_pars_fragment:iA,transmission_fragment:aA,transmission_pars_fragment:sA,uv_pars_fragment:rA,uv_pars_vertex:oA,uv_vertex:lA,worldpos_vertex:uA,background_vert:cA,background_frag:fA,backgroundCube_vert:hA,backgroundCube_frag:dA,cube_vert:pA,cube_frag:mA,depth_vert:gA,depth_frag:_A,distanceRGBA_vert:vA,distanceRGBA_frag:yA,equirect_vert:SA,equirect_frag:xA,linedashed_vert:MA,linedashed_frag:EA,meshbasic_vert:TA,meshbasic_frag:bA,meshlambert_vert:AA,meshlambert_frag:RA,meshmatcap_vert:CA,meshmatcap_frag:wA,meshnormal_vert:DA,meshnormal_frag:UA,meshphong_vert:NA,meshphong_frag:LA,meshphysical_vert:OA,meshphysical_frag:PA,meshtoon_vert:zA,meshtoon_frag:IA,points_vert:BA,points_frag:FA,shadow_vert:HA,shadow_frag:GA,sprite_vert:VA,sprite_frag:XA},Ut={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ce(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:qn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:qn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ce(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:qn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:qn([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:qn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:qn([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:qn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:qn([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:qn([Ut.common,Ut.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:qn([Ut.lights,Ut.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Sc={r:0,b:0,g:0},Hs=new Ji,kA=new Qe;function YA(o,e,i,r,l,f,h){const d=new Ce(0);let p=f===!0?0:1,g,v,m=null,S=0,M=null;function A(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?i:e).get(T)),T}function C(b){let T=!1;const F=A(b);F===null?y(d,p):F&&F.isColor&&(y(F,1),T=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(b,T){const F=A(T);F&&(F.isCubeTexture||F.mapping===Fc)?(v===void 0&&(v=new On(new Cl(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:go(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,O,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Hs.copy(T.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),v.material.uniforms.envMap.value=F,v.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(kA.makeRotationFromEuler(Hs)),v.material.toneMapped=Ne.getTransfer(F.colorSpace)!==He,(m!==F||S!==F.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=F,S=F.version,M=o.toneMapping),v.layers.enableAll(),b.unshift(v,v.geometry,v.material,0,0,null)):F&&F.isTexture&&(g===void 0&&(g=new On(new Gc(2,2),new hs({name:"BackgroundMaterial",uniforms:go(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=F,g.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,g.material.toneMapped=Ne.getTransfer(F.colorSpace)!==He,F.matrixAutoUpdate===!0&&F.updateMatrix(),g.material.uniforms.uvTransform.value.copy(F.matrix),(m!==F||S!==F.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=F,S=F.version,M=o.toneMapping),g.layers.enableAll(),b.unshift(g,g.geometry,g.material,0,0,null))}function y(b,T){b.getRGB(Sc,fS(o)),r.buffers.color.setClear(Sc.r,Sc.g,Sc.b,T,h)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(b,T=1){d.set(b),p=T,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(b){p=b,y(d,p)},render:C,addToRenderList:x,dispose:U}}function qA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=S(null);let f=l,h=!1;function d(R,G,rt,et,dt){let ct=!1;const Y=m(et,rt,G);f!==Y&&(f=Y,g(f.object)),ct=M(R,et,rt,dt),ct&&A(R,et,rt,dt),dt!==null&&e.update(dt,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,T(R,G,rt,et),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function p(){return o.createVertexArray()}function g(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,G,rt){const et=rt.wireframe===!0;let dt=r[R.id];dt===void 0&&(dt={},r[R.id]=dt);let ct=dt[G.id];ct===void 0&&(ct={},dt[G.id]=ct);let Y=ct[et];return Y===void 0&&(Y=S(p()),ct[et]=Y),Y}function S(R){const G=[],rt=[],et=[];for(let dt=0;dt<i;dt++)G[dt]=0,rt[dt]=0,et[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:rt,attributeDivisors:et,object:R,attributes:{},index:null}}function M(R,G,rt,et){const dt=f.attributes,ct=G.attributes;let Y=0;const st=rt.getAttributes();for(const Q in st)if(st[Q].location>=0){const St=dt[Q];let Ft=ct[Q];if(Ft===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(Ft=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(Ft=R.instanceColor)),St===void 0||St.attribute!==Ft||Ft&&St.data!==Ft.data)return!0;Y++}return f.attributesNum!==Y||f.index!==et}function A(R,G,rt,et){const dt={},ct=G.attributes;let Y=0;const st=rt.getAttributes();for(const Q in st)if(st[Q].location>=0){let St=ct[Q];St===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(St=R.instanceColor));const Ft={};Ft.attribute=St,St&&St.data&&(Ft.data=St.data),dt[Q]=Ft,Y++}f.attributes=dt,f.attributesNum=Y,f.index=et}function C(){const R=f.newAttributes;for(let G=0,rt=R.length;G<rt;G++)R[G]=0}function x(R){y(R,0)}function y(R,G){const rt=f.newAttributes,et=f.enabledAttributes,dt=f.attributeDivisors;rt[R]=1,et[R]===0&&(o.enableVertexAttribArray(R),et[R]=1),dt[R]!==G&&(o.vertexAttribDivisor(R,G),dt[R]=G)}function U(){const R=f.newAttributes,G=f.enabledAttributes;for(let rt=0,et=G.length;rt<et;rt++)G[rt]!==R[rt]&&(o.disableVertexAttribArray(rt),G[rt]=0)}function b(R,G,rt,et,dt,ct,Y){Y===!0?o.vertexAttribIPointer(R,G,rt,dt,ct):o.vertexAttribPointer(R,G,rt,et,dt,ct)}function T(R,G,rt,et){C();const dt=et.attributes,ct=rt.getAttributes(),Y=G.defaultAttributeValues;for(const st in ct){const Q=ct[st];if(Q.location>=0){let vt=dt[st];if(vt===void 0&&(st==="instanceMatrix"&&R.instanceMatrix&&(vt=R.instanceMatrix),st==="instanceColor"&&R.instanceColor&&(vt=R.instanceColor)),vt!==void 0){const St=vt.normalized,Ft=vt.itemSize,te=e.get(vt);if(te===void 0)continue;const pe=te.buffer,L=te.type,j=te.bytesPerElement,pt=L===o.INT||L===o.UNSIGNED_INT||vt.gpuType===qp;if(vt.isInterleavedBufferAttribute){const lt=vt.data,Et=lt.stride,Vt=vt.offset;if(lt.isInstancedInterleavedBuffer){for(let At=0;At<Q.locationSize;At++)y(Q.location+At,lt.meshPerAttribute);R.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let At=0;At<Q.locationSize;At++)x(Q.location+At);o.bindBuffer(o.ARRAY_BUFFER,pe);for(let At=0;At<Q.locationSize;At++)b(Q.location+At,Ft/Q.locationSize,L,St,Et*j,(Vt+Ft/Q.locationSize*At)*j,pt)}else{if(vt.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)y(Q.location+lt,vt.meshPerAttribute);R.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let lt=0;lt<Q.locationSize;lt++)x(Q.location+lt);o.bindBuffer(o.ARRAY_BUFFER,pe);for(let lt=0;lt<Q.locationSize;lt++)b(Q.location+lt,Ft/Q.locationSize,L,St,Ft*j,Ft/Q.locationSize*lt*j,pt)}}else if(Y!==void 0){const St=Y[st];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Q.location,St);break;case 3:o.vertexAttrib3fv(Q.location,St);break;case 4:o.vertexAttrib4fv(Q.location,St);break;default:o.vertexAttrib1fv(Q.location,St)}}}}U()}function F(){B();for(const R in r){const G=r[R];for(const rt in G){const et=G[rt];for(const dt in et)v(et[dt].object),delete et[dt];delete G[rt]}delete r[R]}}function z(R){if(r[R.id]===void 0)return;const G=r[R.id];for(const rt in G){const et=G[rt];for(const dt in et)v(et[dt].object),delete et[dt];delete G[rt]}delete r[R.id]}function O(R){for(const G in r){const rt=r[G];if(rt[R.id]===void 0)continue;const et=rt[R.id];for(const dt in et)v(et[dt].object),delete et[dt];delete rt[R.id]}}function B(){N(),h=!0,f!==l&&(f=l,g(f.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:B,resetDefaultState:N,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfProgram:O,initAttributes:C,enableAttribute:x,disableUnusedAttributes:U}}function WA(o,e,i){let r;function l(g){r=g}function f(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(r,g,v,m),i.update(v,r,m))}function d(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,m);let M=0;for(let A=0;A<m;A++)M+=v[A];i.update(M,r,1)}function p(g,v,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<g.length;A++)h(g[A],v[A],S[A]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,v,0,S,0,m);let A=0;for(let C=0;C<m;C++)A+=v[C]*S[C];i.update(A,r,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function jA(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Pi&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const B=O===Tl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Aa&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ea&&!B)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),b=o.getParameter(o.MAX_VARYING_VECTORS),T=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=A>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:U,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:F,maxSamples:z}}function ZA(o){const e=this;let i=null,r=0,l=!1,f=!1;const h=new os,d=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||r!==0||l;return l=S,r=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,M){const A=m.clippingPlanes,C=m.clipIntersection,x=m.clipShadows,y=o.get(m);if(!l||A===null||A.length===0||f&&!x)f?v(null):g();else{const U=f?0:r,b=U*4;let T=y.clippingState||null;p.value=T,T=v(A,S,b,M);for(let F=0;F!==b;++F)T[F]=i[F];y.clippingState=T,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,S,M,A){const C=m!==null?m.length:0;let x=null;if(C!==0){if(x=p.value,A!==!0||x===null){const y=M+C*4,U=S.matrixWorldInverse;d.getNormalMatrix(U),(x===null||x.length<y)&&(x=new Float32Array(y));for(let b=0,T=M;b!==C;++b,T+=4)h.copy(m[b]).applyMatrix4(U,d),h.normal.toArray(x,T),x[T+3]=h.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}function KA(o){let e=new WeakMap;function i(h,d){return d===cp?h.mapping=co:d===fp&&(h.mapping=fo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===cp||d===fp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new qT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const no=4,sy=[.125,.215,.35,.446,.526,.582],Ys=20,Wd=new vS,ry=new Ce;let jd=null,Zd=0,Kd=0,Qd=!1;const Xs=(1+Math.sqrt(5))/2,Jr=1/Xs,oy=[new J(-Xs,Jr,0),new J(Xs,Jr,0),new J(-Jr,0,Xs),new J(Jr,0,Xs),new J(0,Xs,-Jr),new J(0,Xs,Jr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],QA=new J;class ly{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,f={}){const{size:h=256,position:d=QA}=f;jd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jd,Zd,Kd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Tl,format:Pi,colorSpace:mo,depthBuffer:!1},l=uy(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uy(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=JA(f)),this._blurMaterial=$A(f,e,i)}return l}_compileMaterial(e){const i=new On(this._lodPlanes[0],e);this._renderer.compile(i,Wd)}_sceneToCubeUV(e,i,r,l,f){const p=new Ei(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(ry),m.toneMapping=cs,m.autoClear=!1;const A=new lo({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),C=new On(new Cl,A);let x=!1;const y=e.background;y?y.isColor&&(A.color.copy(y),e.background=null,x=!0):(A.color.copy(ry),x=!0);for(let U=0;U<6;U++){const b=U%3;b===0?(p.up.set(0,g[U],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[U],f.y,f.z)):b===1?(p.up.set(0,0,g[U]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[U],f.z)):(p.up.set(0,g[U],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[U]));const T=this._cubeSize;xc(l,b*T,U>2?T:0,T,T),m.setRenderTarget(l),x&&m.render(C,p),m.render(e,p)}C.geometry.dispose(),C.material.dispose(),m.toneMapping=M,m.autoClear=S,e.background=y}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===co||e.mapping===fo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=fy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cy());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new On(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;xc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Wd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=oy[(l-f-1)%oy.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",f),this._halfBlur(h,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new On(this._lodPlanes[l],g),S=g.uniforms,M=this._sizeLods[r]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ys-1),C=f/A,x=isFinite(f)?1+Math.floor(v*C):Ys;x>Ys&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ys}`);const y=[];let U=0;for(let O=0;O<Ys;++O){const B=O/C,N=Math.exp(-B*B/2);y.push(N),O===0?U+=N:O<x&&(U+=2*N)}for(let O=0;O<y.length;O++)y[O]=y[O]/U;S.envMap.value=e.texture,S.samples.value=x,S.weights.value=y,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:b}=this;S.dTheta.value=A,S.mipInt.value=b-r;const T=this._sizeLods[l],F=3*T*(l>b-no?l-b+no:0),z=4*(this._cubeSize-T);xc(i,F,z,3*T,2*T),p.setRenderTarget(i),p.render(m,Wd)}}function JA(o){const e=[],i=[],r=[];let l=o;const f=o-no+1+sy.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-no?p=sy[h-o+no-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),v=-g,m=1+g,S=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,A=6,C=3,x=2,y=1,U=new Float32Array(C*A*M),b=new Float32Array(x*A*M),T=new Float32Array(y*A*M);for(let z=0;z<M;z++){const O=z%3*2/3-1,B=z>2?0:-1,N=[O,B,0,O+2/3,B,0,O+2/3,B+1,0,O,B,0,O+2/3,B+1,0,O,B+1,0];U.set(N,C*A*z),b.set(S,x*A*z);const R=[z,z,z,z,z,z];T.set(R,y*A*z)}const F=new ei;F.setAttribute("position",new Ii(U,C)),F.setAttribute("uv",new Ii(b,x)),F.setAttribute("faceIndex",new Ii(T,y)),e.push(F),l>no&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function uy(o,e,i){const r=new Zs(o,e,i);return r.texture.mapping=Fc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function xc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function $A(o,e,i){const r=new Float32Array(Ys),l=new J(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:sm(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function cy(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sm(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function fy(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function sm(){return`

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
	`}function tR(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===cp||p===fp,v=p===co||p===fo;if(g||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new ly(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new ly(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function eR(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Vs("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function nR(o,e,i,r){const l={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const A in S.attributes)e.remove(S.attributes[A]);S.removeEventListener("dispose",h),delete l[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function g(m){const S=[],M=m.index,A=m.attributes.position;let C=0;if(M!==null){const U=M.array;C=M.version;for(let b=0,T=U.length;b<T;b+=3){const F=U[b+0],z=U[b+1],O=U[b+2];S.push(F,z,z,O,O,F)}}else if(A!==void 0){const U=A.array;C=A.version;for(let b=0,T=U.length/3-1;b<T;b+=3){const F=b+0,z=b+1,O=b+2;S.push(F,z,z,O,O,F)}}else return;const x=new(rS(S)?cS:uS)(S,1);x.version=C;const y=f.get(m);y&&e.remove(y),f.set(m,x)}function v(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function iR(o,e,i){let r;function l(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function g(S,M,A){A!==0&&(o.drawElementsInstanced(r,M,f,S*h,A),i.update(M,r,A))}function v(S,M,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,A);let x=0;for(let y=0;y<A;y++)x+=M[y];i.update(x,r,1)}function m(S,M,A,C){if(A===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<S.length;y++)g(S[y]/h,M[y],C[y]);else{x.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,C,0,A);let y=0;for(let U=0;U<A;U++)y+=M[U]*C[U];i.update(y,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function aR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function sR(o,e,i){const r=new WeakMap,l=new sn;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==m){let R=function(){B.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var M=R;S!==void 0&&S.texture.dispose();const A=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],b=d.morphAttributes.color||[];let T=0;A===!0&&(T=1),C===!0&&(T=2),x===!0&&(T=3);let F=d.attributes.position.count*T,z=1;F>e.maxTextureSize&&(z=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const O=new Float32Array(F*z*4*m),B=new oS(O,F,z,m);B.type=Ea,B.needsUpdate=!0;const N=T*4;for(let G=0;G<m;G++){const rt=y[G],et=U[G],dt=b[G],ct=F*z*4*G;for(let Y=0;Y<rt.count;Y++){const st=Y*N;A===!0&&(l.fromBufferAttribute(rt,Y),O[ct+st+0]=l.x,O[ct+st+1]=l.y,O[ct+st+2]=l.z,O[ct+st+3]=0),C===!0&&(l.fromBufferAttribute(et,Y),O[ct+st+4]=l.x,O[ct+st+5]=l.y,O[ct+st+6]=l.z,O[ct+st+7]=0),x===!0&&(l.fromBufferAttribute(dt,Y),O[ct+st+8]=l.x,O[ct+st+9]=l.y,O[ct+st+10]=l.z,O[ct+st+11]=dt.itemSize===4?l.w:1)}}S={count:m,texture:B,size:new re(F,z)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let A=0;for(let x=0;x<g.length;x++)A+=g[x];const C=d.morphTargetsRelative?1:1-A;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function rR(o,e,i,r){let l=new WeakMap;function f(p){const g=r.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==g&&(S.update(),l.set(S,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const SS=new Wn,hy=new gS(1,1),xS=new oS,MS=new wT,ES=new dS,dy=[],py=[],my=new Float32Array(16),gy=new Float32Array(9),_y=new Float32Array(4);function vo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=dy[l];if(f===void 0&&(f=new Float32Array(l),dy[l]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Vc(o,e){let i=py[e];i===void 0&&(i=new Int32Array(e),py[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function oR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function lR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function cR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function fR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,r))return;_y.set(r),o.uniformMatrix2fv(this.addr,!1,_y),_n(i,r)}}function hR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,r))return;gy.set(r),o.uniformMatrix3fv(this.addr,!1,gy),_n(i,r)}}function dR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,r))return;my.set(r),o.uniformMatrix4fv(this.addr,!1,my),_n(i,r)}}function pR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function mR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function gR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function _R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function vR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function xR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function MR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(hy.compareFunction=sS,f=hy):f=SS,i.setTexture2D(e||f,l)}function ER(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||MS,l)}function TR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||ES,l)}function bR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||xS,l)}function AR(o){switch(o){case 5126:return oR;case 35664:return lR;case 35665:return uR;case 35666:return cR;case 35674:return fR;case 35675:return hR;case 35676:return dR;case 5124:case 35670:return pR;case 35667:case 35671:return mR;case 35668:case 35672:return gR;case 35669:case 35673:return _R;case 5125:return vR;case 36294:return yR;case 36295:return SR;case 36296:return xR;case 35678:case 36198:case 36298:case 36306:case 35682:return MR;case 35679:case 36299:case 36307:return ER;case 35680:case 36300:case 36308:case 36293:return TR;case 36289:case 36303:case 36311:case 36292:return bR}}function RR(o,e){o.uniform1fv(this.addr,e)}function CR(o,e){const i=vo(e,this.size,2);o.uniform2fv(this.addr,i)}function wR(o,e){const i=vo(e,this.size,3);o.uniform3fv(this.addr,i)}function DR(o,e){const i=vo(e,this.size,4);o.uniform4fv(this.addr,i)}function UR(o,e){const i=vo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function NR(o,e){const i=vo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function LR(o,e){const i=vo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function OR(o,e){o.uniform1iv(this.addr,e)}function PR(o,e){o.uniform2iv(this.addr,e)}function zR(o,e){o.uniform3iv(this.addr,e)}function IR(o,e){o.uniform4iv(this.addr,e)}function BR(o,e){o.uniform1uiv(this.addr,e)}function FR(o,e){o.uniform2uiv(this.addr,e)}function HR(o,e){o.uniform3uiv(this.addr,e)}function GR(o,e){o.uniform4uiv(this.addr,e)}function VR(o,e,i){const r=this.cache,l=e.length,f=Vc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||SS,f[h])}function XR(o,e,i){const r=this.cache,l=e.length,f=Vc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||MS,f[h])}function kR(o,e,i){const r=this.cache,l=e.length,f=Vc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||ES,f[h])}function YR(o,e,i){const r=this.cache,l=e.length,f=Vc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||xS,f[h])}function qR(o){switch(o){case 5126:return RR;case 35664:return CR;case 35665:return wR;case 35666:return DR;case 35674:return UR;case 35675:return NR;case 35676:return LR;case 5124:case 35670:return OR;case 35667:case 35671:return PR;case 35668:case 35672:return zR;case 35669:case 35673:return IR;case 5125:return BR;case 36294:return FR;case 36295:return HR;case 36296:return GR;case 35678:case 36198:case 36298:case 36306:case 35682:return VR;case 35679:case 36299:case 36307:return XR;case 35680:case 36300:case 36308:case 36293:return kR;case 36289:case 36303:case 36311:case 36292:return YR}}class WR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=AR(i.type)}}class jR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=qR(i.type)}}class ZR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],r)}}}const Jd=/(\w+)(\])?(\[|\.)?/g;function vy(o,e){o.seq.push(e),o.map[e.id]=e}function KR(o,e,i){const r=o.name,l=r.length;for(Jd.lastIndex=0;;){const f=Jd.exec(r),h=Jd.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){vy(i,g===void 0?new WR(d,o,e):new jR(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new ZR(d),vy(i,m)),i=m}}}class Dc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);KR(f,h,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function yy(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const QR=37297;let JR=0;function $R(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Sy=new fe;function tC(o){Ne._getMatrix(Sy,Ne.workingColorSpace,o);const e=`mat3( ${Sy.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case Uc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function xy(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+$R(o.getShaderSource(e),h)}else return l}function eC(o,e){const i=tC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function nC(o,e){let i;switch(e){case GE:i="Linear";break;case VE:i="Reinhard";break;case XE:i="Cineon";break;case qy:i="ACESFilmic";break;case YE:i="AgX";break;case qE:i="Neutral";break;case kE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Mc=new J;function iC(){Ne.getLuminanceCoefficients(Mc);const o=Mc.x.toFixed(4),e=Mc.y.toFixed(4),i=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function sC(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function rC(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function _l(o){return o!==""}function My(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ey(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(o){return o.replace(oC,uC)}const lC=new Map;function uC(o,e){let i=he[e];if(i===void 0){const r=lC.get(e);if(r!==void 0)i=he[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Xp(i)}const cC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ty(o){return o.replace(cC,fC)}function fC(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function by(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function hC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ky?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===SE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function dC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case fo:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case fo:e="ENVMAP_MODE_REFRACTION";break}return e}function mC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Yy:e="ENVMAP_BLENDING_MULTIPLY";break;case FE:e="ENVMAP_BLENDING_MIX";break;case HE:e="ENVMAP_BLENDING_ADD";break}return e}function gC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function _C(o,e,i,r){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=hC(i),g=dC(i),v=pC(i),m=mC(i),S=gC(i),M=aC(i),A=sC(f),C=l.createProgram();let x,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(_l).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(_l).join(`
`),y.length>0&&(y+=`
`)):(x=[by(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),y=[by(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cs?"#define TONE_MAPPING":"",i.toneMapping!==cs?he.tonemapping_pars_fragment:"",i.toneMapping!==cs?nC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,eC("linearToOutputTexel",i.outputColorSpace),iC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_l).join(`
`)),h=Xp(h),h=My(h,i),h=Ey(h,i),d=Xp(d),d=My(d,i),d=Ey(d,i),h=Ty(h),d=Ty(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",i.glslVersion===wv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===wv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const b=U+x+h,T=U+y+d,F=yy(l,l.VERTEX_SHADER,b),z=yy(l,l.FRAGMENT_SHADER,T);l.attachShader(C,F),l.attachShader(C,z),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function O(G){if(o.debug.checkShaderErrors){const rt=l.getProgramInfoLog(C).trim(),et=l.getShaderInfoLog(F).trim(),dt=l.getShaderInfoLog(z).trim();let ct=!0,Y=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,F,z);else{const st=xy(l,F,"vertex"),Q=xy(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+rt+`
`+st+`
`+Q)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(et===""||dt==="")&&(Y=!1);Y&&(G.diagnostics={runnable:ct,programLog:rt,vertexShader:{log:et,prefix:x},fragmentShader:{log:dt,prefix:y}})}l.deleteShader(F),l.deleteShader(z),B=new Dc(l,C),N=rC(l,C)}let B;this.getUniforms=function(){return B===void 0&&O(this),B};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(C,QR)),R},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=JR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=F,this.fragmentShader=z,this}let vC=0;class yC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new SC(e),i.set(e,r)),r}}class SC{constructor(e){this.id=vC++,this.code=e,this.usedTimes=0}}function xC(o,e,i,r,l,f,h){const d=new tm,p=new yC,g=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(N){return g.add(N),N===0?"uv":`uv${N}`}function x(N,R,G,rt,et){const dt=rt.fog,ct=et.geometry,Y=N.isMeshStandardMaterial?rt.environment:null,st=(N.isMeshStandardMaterial?i:e).get(N.envMap||Y),Q=st&&st.mapping===Fc?st.image.height:null,vt=A[N.type];N.precision!==null&&(M=l.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const St=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ft=St!==void 0?St.length:0;let te=0;ct.morphAttributes.position!==void 0&&(te=1),ct.morphAttributes.normal!==void 0&&(te=2),ct.morphAttributes.color!==void 0&&(te=3);let pe,L,j,pt;if(vt){const be=Ki[vt];pe=be.vertexShader,L=be.fragmentShader}else pe=N.vertexShader,L=N.fragmentShader,p.update(N),j=p.getVertexShaderID(N),pt=p.getFragmentShaderID(N);const lt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Vt=et.isInstancedMesh===!0,At=et.isBatchedMesh===!0,Tt=!!N.map,Pt=!!N.matcap,It=!!st,H=!!N.aoMap,De=!!N.lightMap,Kt=!!N.bumpMap,Qt=!!N.normalMap,Ct=!!N.displacementMap,xe=!!N.emissiveMap,qt=!!N.metalnessMap,P=!!N.roughnessMap,w=N.anisotropy>0,nt=N.clearcoat>0,gt=N.dispersion>0,yt=N.iridescence>0,mt=N.sheen>0,Wt=N.transmission>0,Nt=w&&!!N.anisotropyMap,zt=nt&&!!N.clearcoatMap,_e=nt&&!!N.clearcoatNormalMap,Mt=nt&&!!N.clearcoatRoughnessMap,kt=yt&&!!N.iridescenceMap,ee=yt&&!!N.iridescenceThicknessMap,ie=mt&&!!N.sheenColorMap,Xt=mt&&!!N.sheenRoughnessMap,me=!!N.specularMap,le=!!N.specularColorMap,Be=!!N.specularIntensityMap,X=Wt&&!!N.transmissionMap,Lt=Wt&&!!N.thicknessMap,ut=!!N.gradientMap,_t=!!N.alphaMap,Ot=N.alphaTest>0,Bt=!!N.alphaHash,oe=!!N.extensions;let Je=cs;N.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Je=o.toneMapping);const vn={shaderID:vt,shaderType:N.type,shaderName:N.name,vertexShader:pe,fragmentShader:L,defines:N.defines,customVertexShaderID:j,customFragmentShaderID:pt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:At,batchingColor:At&&et._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&et.instanceColor!==null,instancingMorph:Vt&&et.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:mo,alphaToCoverage:!!N.alphaToCoverage,map:Tt,matcap:Pt,envMap:It,envMapMode:It&&st.mapping,envMapCubeUVHeight:Q,aoMap:H,lightMap:De,bumpMap:Kt,normalMap:Qt,displacementMap:S&&Ct,emissiveMap:xe,normalMapObjectSpace:Qt&&N.normalMapType===KE,normalMapTangentSpace:Qt&&N.normalMapType===aS,metalnessMap:qt,roughnessMap:P,anisotropy:w,anisotropyMap:Nt,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:_e,clearcoatRoughnessMap:Mt,dispersion:gt,iridescence:yt,iridescenceMap:kt,iridescenceThicknessMap:ee,sheen:mt,sheenColorMap:ie,sheenRoughnessMap:Xt,specularMap:me,specularColorMap:le,specularIntensityMap:Be,transmission:Wt,transmissionMap:X,thicknessMap:Lt,gradientMap:ut,opaque:N.transparent===!1&&N.blending===so&&N.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ot,alphaHash:Bt,combine:N.combine,mapUv:Tt&&C(N.map.channel),aoMapUv:H&&C(N.aoMap.channel),lightMapUv:De&&C(N.lightMap.channel),bumpMapUv:Kt&&C(N.bumpMap.channel),normalMapUv:Qt&&C(N.normalMap.channel),displacementMapUv:Ct&&C(N.displacementMap.channel),emissiveMapUv:xe&&C(N.emissiveMap.channel),metalnessMapUv:qt&&C(N.metalnessMap.channel),roughnessMapUv:P&&C(N.roughnessMap.channel),anisotropyMapUv:Nt&&C(N.anisotropyMap.channel),clearcoatMapUv:zt&&C(N.clearcoatMap.channel),clearcoatNormalMapUv:_e&&C(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&C(N.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&C(N.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&C(N.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&C(N.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&C(N.sheenRoughnessMap.channel),specularMapUv:me&&C(N.specularMap.channel),specularColorMapUv:le&&C(N.specularColorMap.channel),specularIntensityMapUv:Be&&C(N.specularIntensityMap.channel),transmissionMapUv:X&&C(N.transmissionMap.channel),thicknessMapUv:Lt&&C(N.thicknessMap.channel),alphaMapUv:_t&&C(N.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Qt||w),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ct.attributes.uv&&(Tt||_t),fog:!!dt,useFog:N.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Et,skinning:et.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:te,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:Je,decodeVideoTexture:Tt&&N.map.isVideoTexture===!0&&Ne.getTransfer(N.map.colorSpace)===He,decodeVideoTextureEmissive:xe&&N.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(N.emissiveMap.colorSpace)===He,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Li,flipSided:N.side===ti,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:oe&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&N.extensions.multiDraw===!0||At)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return vn.vertexUv1s=g.has(1),vn.vertexUv2s=g.has(2),vn.vertexUv3s=g.has(3),g.clear(),vn}function y(N){const R=[];if(N.shaderID?R.push(N.shaderID):(R.push(N.customVertexShaderID),R.push(N.customFragmentShaderID)),N.defines!==void 0)for(const G in N.defines)R.push(G),R.push(N.defines[G]);return N.isRawShaderMaterial===!1&&(U(R,N),b(R,N),R.push(o.outputColorSpace)),R.push(N.customProgramCacheKey),R.join()}function U(N,R){N.push(R.precision),N.push(R.outputColorSpace),N.push(R.envMapMode),N.push(R.envMapCubeUVHeight),N.push(R.mapUv),N.push(R.alphaMapUv),N.push(R.lightMapUv),N.push(R.aoMapUv),N.push(R.bumpMapUv),N.push(R.normalMapUv),N.push(R.displacementMapUv),N.push(R.emissiveMapUv),N.push(R.metalnessMapUv),N.push(R.roughnessMapUv),N.push(R.anisotropyMapUv),N.push(R.clearcoatMapUv),N.push(R.clearcoatNormalMapUv),N.push(R.clearcoatRoughnessMapUv),N.push(R.iridescenceMapUv),N.push(R.iridescenceThicknessMapUv),N.push(R.sheenColorMapUv),N.push(R.sheenRoughnessMapUv),N.push(R.specularMapUv),N.push(R.specularColorMapUv),N.push(R.specularIntensityMapUv),N.push(R.transmissionMapUv),N.push(R.thicknessMapUv),N.push(R.combine),N.push(R.fogExp2),N.push(R.sizeAttenuation),N.push(R.morphTargetsCount),N.push(R.morphAttributeCount),N.push(R.numDirLights),N.push(R.numPointLights),N.push(R.numSpotLights),N.push(R.numSpotLightMaps),N.push(R.numHemiLights),N.push(R.numRectAreaLights),N.push(R.numDirLightShadows),N.push(R.numPointLightShadows),N.push(R.numSpotLightShadows),N.push(R.numSpotLightShadowsWithMaps),N.push(R.numLightProbes),N.push(R.shadowMapType),N.push(R.toneMapping),N.push(R.numClippingPlanes),N.push(R.numClipIntersection),N.push(R.depthPacking)}function b(N,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),N.push(d.mask)}function T(N){const R=A[N.type];let G;if(R){const rt=Ki[R];G=VT.clone(rt.uniforms)}else G=N.uniforms;return G}function F(N,R){let G;for(let rt=0,et=v.length;rt<et;rt++){const dt=v[rt];if(dt.cacheKey===R){G=dt,++G.usedTimes;break}}return G===void 0&&(G=new _C(o,R,N,f),v.push(G)),G}function z(N){if(--N.usedTimes===0){const R=v.indexOf(N);v[R]=v[v.length-1],v.pop(),N.destroy()}}function O(N){p.remove(N)}function B(){p.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:T,acquireProgram:F,releaseProgram:z,releaseShaderCache:O,programs:v,dispose:B}}function MC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function EC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Ay(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ry(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function h(m,S,M,A,C,x){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:S,material:M,groupOrder:A,renderOrder:m.renderOrder,z:C,group:x},o[e]=y):(y.id=m.id,y.object=m,y.geometry=S,y.material=M,y.groupOrder=A,y.renderOrder=m.renderOrder,y.z=C,y.group=x),e++,y}function d(m,S,M,A,C,x){const y=h(m,S,M,A,C,x);M.transmission>0?r.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,S,M,A,C,x){const y=h(m,S,M,A,C,x);M.transmission>0?r.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function g(m,S){i.length>1&&i.sort(m||EC),r.length>1&&r.sort(S||Ay),l.length>1&&l.sort(S||Ay)}function v(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:d,unshift:p,finish:v,sort:g}}function TC(){let o=new WeakMap;function e(r,l){const f=o.get(r);let h;return f===void 0?(h=new Ry,o.set(r,[h])):l>=f.length?(h=new Ry,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function bC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new J,color:new Ce};break;case"SpotLight":i={position:new J,direction:new J,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new J,halfWidth:new J,halfHeight:new J};break}return o[e.id]=i,i}}}function AC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let RC=0;function CC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function wC(o){const e=new bC,i=AC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new J);const l=new J,f=new Qe,h=new Qe;function d(g){let v=0,m=0,S=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let M=0,A=0,C=0,x=0,y=0,U=0,b=0,T=0,F=0,z=0,O=0;g.sort(CC);for(let N=0,R=g.length;N<R;N++){const G=g[N],rt=G.color,et=G.intensity,dt=G.distance,ct=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=rt.r*et,m+=rt.g*et,S+=rt.b*et;else if(G.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(G.sh.coefficients[Y],et);O++}else if(G.isDirectionalLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const st=G.shadow,Q=i.get(G);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=ct,r.directionalShadowMatrix[M]=G.shadow.matrix,U++}r.directional[M]=Y,M++}else if(G.isSpotLight){const Y=e.get(G);Y.position.setFromMatrixPosition(G.matrixWorld),Y.color.copy(rt).multiplyScalar(et),Y.distance=dt,Y.coneCos=Math.cos(G.angle),Y.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Y.decay=G.decay,r.spot[C]=Y;const st=G.shadow;if(G.map&&(r.spotLightMap[F]=G.map,F++,st.updateMatrices(G),G.castShadow&&z++),r.spotLightMatrix[C]=st.matrix,G.castShadow){const Q=i.get(G);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.spotShadow[C]=Q,r.spotShadowMap[C]=ct,T++}C++}else if(G.isRectAreaLight){const Y=e.get(G);Y.color.copy(rt).multiplyScalar(et),Y.halfWidth.set(G.width*.5,0,0),Y.halfHeight.set(0,G.height*.5,0),r.rectArea[x]=Y,x++}else if(G.isPointLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),Y.distance=G.distance,Y.decay=G.decay,G.castShadow){const st=G.shadow,Q=i.get(G);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,Q.shadowCameraNear=st.camera.near,Q.shadowCameraFar=st.camera.far,r.pointShadow[A]=Q,r.pointShadowMap[A]=ct,r.pointShadowMatrix[A]=G.shadow.matrix,b++}r.point[A]=Y,A++}else if(G.isHemisphereLight){const Y=e.get(G);Y.skyColor.copy(G.color).multiplyScalar(et),Y.groundColor.copy(G.groundColor).multiplyScalar(et),r.hemi[y]=Y,y++}}x>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ut.LTC_FLOAT_1,r.rectAreaLTC2=Ut.LTC_FLOAT_2):(r.rectAreaLTC1=Ut.LTC_HALF_1,r.rectAreaLTC2=Ut.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=S;const B=r.hash;(B.directionalLength!==M||B.pointLength!==A||B.spotLength!==C||B.rectAreaLength!==x||B.hemiLength!==y||B.numDirectionalShadows!==U||B.numPointShadows!==b||B.numSpotShadows!==T||B.numSpotMaps!==F||B.numLightProbes!==O)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=x,r.point.length=A,r.hemi.length=y,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=b,r.pointShadowMap.length=b,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=b,r.spotLightMatrix.length=T+F-z,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=O,B.directionalLength=M,B.pointLength=A,B.spotLength=C,B.rectAreaLength=x,B.hemiLength=y,B.numDirectionalShadows=U,B.numPointShadows=b,B.numSpotShadows=T,B.numSpotMaps=F,B.numLightProbes=O,r.version=RC++)}function p(g,v){let m=0,S=0,M=0,A=0,C=0;const x=v.matrixWorldInverse;for(let y=0,U=g.length;y<U;y++){const b=g[y];if(b.isDirectionalLight){const T=r.directional[m];T.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(x),m++}else if(b.isSpotLight){const T=r.spot[M];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(x),M++}else if(b.isRectAreaLight){const T=r.rectArea[A];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),h.identity(),f.copy(b.matrixWorld),f.premultiply(x),h.extractRotation(f),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(h),T.halfHeight.applyMatrix4(h),A++}else if(b.isPointLight){const T=r.point[S];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),S++}else if(b.isHemisphereLight){const T=r.hemi[C];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),C++}}}return{setup:d,setupView:p,state:r}}function Cy(o){const e=new wC(o),i=[],r=[];function l(v){g.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function DC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Cy(o),e.set(l,[d])):f>=h.length?(d=new Cy(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const UC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NC=`uniform sampler2D shadow_pass;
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
}`;function LC(o,e,i){let r=new em;const l=new re,f=new re,h=new sn,d=new eb({depthPacking:ZE}),p=new nb,g={},v=i.maxTextureSize,m={[fs]:ti,[ti]:fs,[Li]:Li},S=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:UC,fragmentShader:NC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const A=new ei;A.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new On(A,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ky;let y=this.type;this.render=function(z,O,B){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||z.length===0)return;const N=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(us),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const et=y!==Ma&&this.type===Ma,dt=y===Ma&&this.type!==Ma;for(let ct=0,Y=z.length;ct<Y;ct++){const st=z[ct],Q=st.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const vt=Q.getFrameExtents();if(l.multiply(vt),f.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/vt.x),l.x=f.x*vt.x,Q.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/vt.y),l.y=f.y*vt.y,Q.mapSize.y=f.y)),Q.map===null||et===!0||dt===!0){const Ft=this.type!==Ma?{minFilter:zi,magFilter:zi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Zs(l.x,l.y,Ft),Q.map.texture.name=st.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const St=Q.getViewportCount();for(let Ft=0;Ft<St;Ft++){const te=Q.getViewport(Ft);h.set(f.x*te.x,f.y*te.y,f.x*te.z,f.y*te.w),rt.viewport(h),Q.updateMatrices(st,Ft),r=Q.getFrustum(),T(O,B,Q.camera,st,this.type)}Q.isPointLightShadow!==!0&&this.type===Ma&&U(Q,B),Q.needsUpdate=!1}y=this.type,x.needsUpdate=!1,o.setRenderTarget(N,R,G)};function U(z,O){const B=e.update(C);S.defines.VSM_SAMPLES!==z.blurSamples&&(S.defines.VSM_SAMPLES=z.blurSamples,M.defines.VSM_SAMPLES=z.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Zs(l.x,l.y)),S.uniforms.shadow_pass.value=z.map.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(O,null,B,S,C,null),M.uniforms.shadow_pass.value=z.mapPass.texture,M.uniforms.resolution.value=z.mapSize,M.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(O,null,B,M,C,null)}function b(z,O,B,N){let R=null;const G=B.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(G!==void 0)R=G;else if(R=B.isPointLight===!0?p:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const rt=R.uuid,et=O.uuid;let dt=g[rt];dt===void 0&&(dt={},g[rt]=dt);let ct=dt[et];ct===void 0&&(ct=R.clone(),dt[et]=ct,O.addEventListener("dispose",F)),R=ct}if(R.visible=O.visible,R.wireframe=O.wireframe,N===Ma?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:m[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,B.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const rt=o.properties.get(R);rt.light=B}return R}function T(z,O,B,N,R){if(z.visible===!1)return;if(z.layers.test(O.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&R===Ma)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,z.matrixWorld);const et=e.update(z),dt=z.material;if(Array.isArray(dt)){const ct=et.groups;for(let Y=0,st=ct.length;Y<st;Y++){const Q=ct[Y],vt=dt[Q.materialIndex];if(vt&&vt.visible){const St=b(z,vt,N,R);z.onBeforeShadow(o,z,O,B,et,St,Q),o.renderBufferDirect(B,null,et,St,z,Q),z.onAfterShadow(o,z,O,B,et,St,Q)}}}else if(dt.visible){const ct=b(z,dt,N,R);z.onBeforeShadow(o,z,O,B,et,ct,null),o.renderBufferDirect(B,null,et,ct,z,null),z.onAfterShadow(o,z,O,B,et,ct,null)}}const rt=z.children;for(let et=0,dt=rt.length;et<dt;et++)T(rt[et],O,B,N,R)}function F(z){z.target.removeEventListener("dispose",F);for(const B in g){const N=g[B],R=z.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}const OC={[ip]:ap,[sp]:lp,[rp]:up,[uo]:op,[ap]:ip,[lp]:sp,[up]:rp,[op]:uo};function PC(o,e){function i(){let X=!1;const Lt=new sn;let ut=null;const _t=new sn(0,0,0,0);return{setMask:function(Ot){ut!==Ot&&!X&&(o.colorMask(Ot,Ot,Ot,Ot),ut=Ot)},setLocked:function(Ot){X=Ot},setClear:function(Ot,Bt,oe,Je,vn){vn===!0&&(Ot*=Je,Bt*=Je,oe*=Je),Lt.set(Ot,Bt,oe,Je),_t.equals(Lt)===!1&&(o.clearColor(Ot,Bt,oe,Je),_t.copy(Lt))},reset:function(){X=!1,ut=null,_t.set(-1,0,0,0)}}}function r(){let X=!1,Lt=!1,ut=null,_t=null,Ot=null;return{setReversed:function(Bt){if(Lt!==Bt){const oe=e.get("EXT_clip_control");Lt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const Je=Ot;Ot=null,this.setClear(Je)}Lt=Bt},getReversed:function(){return Lt},setTest:function(Bt){Bt?lt(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(Bt){ut!==Bt&&!X&&(o.depthMask(Bt),ut=Bt)},setFunc:function(Bt){if(Lt&&(Bt=OC[Bt]),_t!==Bt){switch(Bt){case ip:o.depthFunc(o.NEVER);break;case ap:o.depthFunc(o.ALWAYS);break;case sp:o.depthFunc(o.LESS);break;case uo:o.depthFunc(o.LEQUAL);break;case rp:o.depthFunc(o.EQUAL);break;case op:o.depthFunc(o.GEQUAL);break;case lp:o.depthFunc(o.GREATER);break;case up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Bt}},setLocked:function(Bt){X=Bt},setClear:function(Bt){Ot!==Bt&&(Lt&&(Bt=1-Bt),o.clearDepth(Bt),Ot=Bt)},reset:function(){X=!1,ut=null,_t=null,Ot=null,Lt=!1}}}function l(){let X=!1,Lt=null,ut=null,_t=null,Ot=null,Bt=null,oe=null,Je=null,vn=null;return{setTest:function(be){X||(be?lt(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(be){Lt!==be&&!X&&(o.stencilMask(be),Lt=be)},setFunc:function(be,je,yn){(ut!==be||_t!==je||Ot!==yn)&&(o.stencilFunc(be,je,yn),ut=be,_t=je,Ot=yn)},setOp:function(be,je,yn){(Bt!==be||oe!==je||Je!==yn)&&(o.stencilOp(be,je,yn),Bt=be,oe=je,Je=yn)},setLocked:function(be){X=be},setClear:function(be){vn!==be&&(o.clearStencil(be),vn=be)},reset:function(){X=!1,Lt=null,ut=null,_t=null,Ot=null,Bt=null,oe=null,Je=null,vn=null}}}const f=new i,h=new r,d=new l,p=new WeakMap,g=new WeakMap;let v={},m={},S=new WeakMap,M=[],A=null,C=!1,x=null,y=null,U=null,b=null,T=null,F=null,z=null,O=new Ce(0,0,0),B=0,N=!1,R=null,G=null,rt=null,et=null,dt=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,st=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=st>=1):Q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=st>=2);let vt=null,St={};const Ft=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),pe=new sn().fromArray(Ft),L=new sn().fromArray(te);function j(X,Lt,ut,_t){const Ot=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(X,Bt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ut;oe++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Lt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return Bt}const pt={};pt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),lt(o.DEPTH_TEST),h.setFunc(uo),Kt(!1),Qt(Ev),lt(o.CULL_FACE),H(us);function lt(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function Et(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function Vt(X,Lt){return m[X]!==Lt?(o.bindFramebuffer(X,Lt),m[X]=Lt,X===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Lt),X===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function At(X,Lt){let ut=M,_t=!1;if(X){ut=S.get(Lt),ut===void 0&&(ut=[],S.set(Lt,ut));const Ot=X.textures;if(ut.length!==Ot.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,oe=Ot.length;Bt<oe;Bt++)ut[Bt]=o.COLOR_ATTACHMENT0+Bt;ut.length=Ot.length,_t=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ut)}function Tt(X){return A!==X?(o.useProgram(X),A=X,!0):!1}const Pt={[ks]:o.FUNC_ADD,[ME]:o.FUNC_SUBTRACT,[EE]:o.FUNC_REVERSE_SUBTRACT};Pt[TE]=o.MIN,Pt[bE]=o.MAX;const It={[AE]:o.ZERO,[RE]:o.ONE,[CE]:o.SRC_COLOR,[ep]:o.SRC_ALPHA,[OE]:o.SRC_ALPHA_SATURATE,[NE]:o.DST_COLOR,[DE]:o.DST_ALPHA,[wE]:o.ONE_MINUS_SRC_COLOR,[np]:o.ONE_MINUS_SRC_ALPHA,[LE]:o.ONE_MINUS_DST_COLOR,[UE]:o.ONE_MINUS_DST_ALPHA,[PE]:o.CONSTANT_COLOR,[zE]:o.ONE_MINUS_CONSTANT_COLOR,[IE]:o.CONSTANT_ALPHA,[BE]:o.ONE_MINUS_CONSTANT_ALPHA};function H(X,Lt,ut,_t,Ot,Bt,oe,Je,vn,be){if(X===us){C===!0&&(Et(o.BLEND),C=!1);return}if(C===!1&&(lt(o.BLEND),C=!0),X!==xE){if(X!==x||be!==N){if((y!==ks||T!==ks)&&(o.blendEquation(o.FUNC_ADD),y=ks,T=ks),be)switch(X){case so:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Tv:o.blendFunc(o.ONE,o.ONE);break;case bv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Av:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case so:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Tv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case bv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Av:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,b=null,F=null,z=null,O.set(0,0,0),B=0,x=X,N=be}return}Ot=Ot||Lt,Bt=Bt||ut,oe=oe||_t,(Lt!==y||Ot!==T)&&(o.blendEquationSeparate(Pt[Lt],Pt[Ot]),y=Lt,T=Ot),(ut!==U||_t!==b||Bt!==F||oe!==z)&&(o.blendFuncSeparate(It[ut],It[_t],It[Bt],It[oe]),U=ut,b=_t,F=Bt,z=oe),(Je.equals(O)===!1||vn!==B)&&(o.blendColor(Je.r,Je.g,Je.b,vn),O.copy(Je),B=vn),x=X,N=!1}function De(X,Lt){X.side===Li?Et(o.CULL_FACE):lt(o.CULL_FACE);let ut=X.side===ti;Lt&&(ut=!ut),Kt(ut),X.blending===so&&X.transparent===!1?H(us):H(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),f.setMask(X.colorWrite);const _t=X.stencilWrite;d.setTest(_t),_t&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),xe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(X){R!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),R=X)}function Qt(X){X!==vE?(lt(o.CULL_FACE),X!==G&&(X===Ev?o.cullFace(o.BACK):X===yE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),G=X}function Ct(X){X!==rt&&(Y&&o.lineWidth(X),rt=X)}function xe(X,Lt,ut){X?(lt(o.POLYGON_OFFSET_FILL),(et!==Lt||dt!==ut)&&(o.polygonOffset(Lt,ut),et=Lt,dt=ut)):Et(o.POLYGON_OFFSET_FILL)}function qt(X){X?lt(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function P(X){X===void 0&&(X=o.TEXTURE0+ct-1),vt!==X&&(o.activeTexture(X),vt=X)}function w(X,Lt,ut){ut===void 0&&(vt===null?ut=o.TEXTURE0+ct-1:ut=vt);let _t=St[ut];_t===void 0&&(_t={type:void 0,texture:void 0},St[ut]=_t),(_t.type!==X||_t.texture!==Lt)&&(vt!==ut&&(o.activeTexture(ut),vt=ut),o.bindTexture(X,Lt||pt[X]),_t.type=X,_t.texture=Lt)}function nt(){const X=St[vt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(X){pe.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),pe.copy(X))}function Xt(X){L.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),L.copy(X))}function me(X,Lt){let ut=g.get(Lt);ut===void 0&&(ut=new WeakMap,g.set(Lt,ut));let _t=ut.get(X);_t===void 0&&(_t=o.getUniformBlockIndex(Lt,X.name),ut.set(X,_t))}function le(X,Lt){const _t=g.get(Lt).get(X);p.get(Lt)!==_t&&(o.uniformBlockBinding(Lt,_t,X.__bindingPointIndex),p.set(Lt,_t))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},vt=null,St={},m={},S=new WeakMap,M=[],A=null,C=!1,x=null,y=null,U=null,b=null,T=null,F=null,z=null,O=new Ce(0,0,0),B=0,N=!1,R=null,G=null,rt=null,et=null,dt=null,pe.set(0,0,o.canvas.width,o.canvas.height),L.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:lt,disable:Et,bindFramebuffer:Vt,drawBuffers:At,useProgram:Tt,setBlending:H,setMaterial:De,setFlipSided:Kt,setCullFace:Qt,setLineWidth:Ct,setPolygonOffset:xe,setScissorTest:qt,activeTexture:P,bindTexture:w,unbindTexture:nt,compressedTexImage2D:gt,compressedTexImage3D:yt,texImage2D:kt,texImage3D:ee,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:_e,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:Wt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:zt,scissor:ie,viewport:Xt,reset:Be}}function zC(o,e,i,r,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new re,v=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(P,w){return M?new OffscreenCanvas(P,w):Oc("canvas")}function C(P,w,nt){let gt=1;const yt=qt(P);if((yt.width>nt||yt.height>nt)&&(gt=nt/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const mt=Math.floor(gt*yt.width),Wt=Math.floor(gt*yt.height);m===void 0&&(m=A(mt,Wt));const Nt=w?A(mt,Wt):m;return Nt.width=mt,Nt.height=Wt,Nt.getContext("2d").drawImage(P,0,0,mt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+Wt+")."),Nt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function b(P,w,nt,gt,yt=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let mt=w;if(w===o.RED&&(nt===o.FLOAT&&(mt=o.R32F),nt===o.HALF_FLOAT&&(mt=o.R16F),nt===o.UNSIGNED_BYTE&&(mt=o.R8)),w===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.R8UI),nt===o.UNSIGNED_SHORT&&(mt=o.R16UI),nt===o.UNSIGNED_INT&&(mt=o.R32UI),nt===o.BYTE&&(mt=o.R8I),nt===o.SHORT&&(mt=o.R16I),nt===o.INT&&(mt=o.R32I)),w===o.RG&&(nt===o.FLOAT&&(mt=o.RG32F),nt===o.HALF_FLOAT&&(mt=o.RG16F),nt===o.UNSIGNED_BYTE&&(mt=o.RG8)),w===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RG16UI),nt===o.UNSIGNED_INT&&(mt=o.RG32UI),nt===o.BYTE&&(mt=o.RG8I),nt===o.SHORT&&(mt=o.RG16I),nt===o.INT&&(mt=o.RG32I)),w===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),nt===o.UNSIGNED_INT&&(mt=o.RGB32UI),nt===o.BYTE&&(mt=o.RGB8I),nt===o.SHORT&&(mt=o.RGB16I),nt===o.INT&&(mt=o.RGB32I)),w===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(mt=o.RGBA32UI),nt===o.BYTE&&(mt=o.RGBA8I),nt===o.SHORT&&(mt=o.RGBA16I),nt===o.INT&&(mt=o.RGBA32I)),w===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),w===o.RGBA){const Wt=yt?Uc:Ne.getTransfer(gt);nt===o.FLOAT&&(mt=o.RGBA32F),nt===o.HALF_FLOAT&&(mt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(mt=Wt===He?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function T(P,w){let nt;return P?w===null||w===js||w===ho?nt=o.DEPTH24_STENCIL8:w===Ea?nt=o.DEPTH32F_STENCIL8:w===xl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===js||w===ho?nt=o.DEPTH_COMPONENT24:w===Ea?nt=o.DEPTH_COMPONENT32F:w===xl&&(nt=o.DEPTH_COMPONENT16),nt}function F(P,w){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==zi&&P.minFilter!==Qi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function z(P){const w=P.target;w.removeEventListener("dispose",z),B(w),w.isVideoTexture&&v.delete(w)}function O(P){const w=P.target;w.removeEventListener("dispose",O),R(w)}function B(P){const w=r.get(P);if(w.__webglInit===void 0)return;const nt=P.source,gt=S.get(nt);if(gt){const yt=gt[w.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&N(P),Object.keys(gt).length===0&&S.delete(nt)}r.remove(P)}function N(P){const w=r.get(P);o.deleteTexture(w.__webglTexture);const nt=P.source,gt=S.get(nt);delete gt[w.__cacheKey],h.memory.textures--}function R(P){const w=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(w.__webglFramebuffer[gt]))for(let yt=0;yt<w.__webglFramebuffer[gt].length;yt++)o.deleteFramebuffer(w.__webglFramebuffer[gt][yt]);else o.deleteFramebuffer(w.__webglFramebuffer[gt]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[gt])}else{if(Array.isArray(w.__webglFramebuffer))for(let gt=0;gt<w.__webglFramebuffer.length;gt++)o.deleteFramebuffer(w.__webglFramebuffer[gt]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let gt=0;gt<w.__webglColorRenderbuffer.length;gt++)w.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[gt]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const nt=P.textures;for(let gt=0,yt=nt.length;gt<yt;gt++){const mt=r.get(nt[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),r.remove(nt[gt])}r.remove(P)}let G=0;function rt(){G=0}function et(){const P=G;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),G+=1,P}function dt(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ct(P,w){const nt=r.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){const gt=P.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(nt,P,w);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+w)}function Y(P,w){const nt=r.get(P);if(P.version>0&&nt.__version!==P.version){L(nt,P,w);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+w)}function st(P,w){const nt=r.get(P);if(P.version>0&&nt.__version!==P.version){L(nt,P,w);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+w)}function Q(P,w){const nt=r.get(P);if(P.version>0&&nt.__version!==P.version){j(nt,P,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+w)}const vt={[hp]:o.REPEAT,[qs]:o.CLAMP_TO_EDGE,[dp]:o.MIRRORED_REPEAT},St={[zi]:o.NEAREST,[WE]:o.NEAREST_MIPMAP_NEAREST,[Ju]:o.NEAREST_MIPMAP_LINEAR,[Qi]:o.LINEAR,[Ed]:o.LINEAR_MIPMAP_NEAREST,[Ws]:o.LINEAR_MIPMAP_LINEAR},Ft={[QE]:o.NEVER,[iT]:o.ALWAYS,[JE]:o.LESS,[sS]:o.LEQUAL,[$E]:o.EQUAL,[nT]:o.GEQUAL,[tT]:o.GREATER,[eT]:o.NOTEQUAL};function te(P,w){if(w.type===Ea&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Qi||w.magFilter===Ed||w.magFilter===Ju||w.magFilter===Ws||w.minFilter===Qi||w.minFilter===Ed||w.minFilter===Ju||w.minFilter===Ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,vt[w.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,vt[w.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,vt[w.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,St[w.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,St[w.minFilter]),w.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Ft[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zi||w.minFilter!==Ju&&w.minFilter!==Ws||w.type===Ea&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function pe(P,w){let nt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",z));const gt=w.source;let yt=S.get(gt);yt===void 0&&(yt={},S.set(gt,yt));const mt=dt(w);if(mt!==P.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),yt[mt].usedTimes++;const Wt=yt[P.__cacheKey];Wt!==void 0&&(yt[P.__cacheKey].usedTimes--,Wt.usedTimes===0&&N(w)),P.__cacheKey=mt,P.__webglTexture=yt[mt].texture}return nt}function L(P,w,nt){let gt=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(gt=o.TEXTURE_3D);const yt=pe(P,w),mt=w.source;i.bindTexture(gt,P.__webglTexture,o.TEXTURE0+nt);const Wt=r.get(mt);if(mt.version!==Wt.__version||yt===!0){i.activeTexture(o.TEXTURE0+nt);const Nt=Ne.getPrimaries(Ne.workingColorSpace),zt=w.colorSpace===ls?null:Ne.getPrimaries(w.colorSpace),_e=w.colorSpace===ls||Nt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Mt=C(w.image,!1,l.maxTextureSize);Mt=xe(w,Mt);const kt=f.convert(w.format,w.colorSpace),ee=f.convert(w.type);let ie=b(w.internalFormat,kt,ee,w.colorSpace,w.isVideoTexture);te(gt,w);let Xt;const me=w.mipmaps,le=w.isVideoTexture!==!0,Be=Wt.__version===void 0||yt===!0,X=mt.dataReady,Lt=F(w,Mt);if(w.isDepthTexture)ie=T(w.format===po,w.type),Be&&(le?i.texStorage2D(o.TEXTURE_2D,1,ie,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,kt,ee,null));else if(w.isDataTexture)if(me.length>0){le&&Be&&i.texStorage2D(o.TEXTURE_2D,Lt,ie,me[0].width,me[0].height);for(let ut=0,_t=me.length;ut<_t;ut++)Xt=me[ut],le?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,kt,ee,Xt.data):i.texImage2D(o.TEXTURE_2D,ut,ie,Xt.width,Xt.height,0,kt,ee,Xt.data);w.generateMipmaps=!1}else le?(Be&&i.texStorage2D(o.TEXTURE_2D,Lt,ie,Mt.width,Mt.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,kt,ee,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,kt,ee,Mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ie,me[0].width,me[0].height,Mt.depth);for(let ut=0,_t=me.length;ut<_t;ut++)if(Xt=me[ut],w.format!==Pi)if(kt!==null)if(le){if(X)if(w.layerUpdates.size>0){const Ot=ay(Xt.width,Xt.height,w.format,w.type);for(const Bt of w.layerUpdates){const oe=Xt.data.subarray(Bt*Ot/Xt.data.BYTES_PER_ELEMENT,(Bt+1)*Ot/Xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,Bt,Xt.width,Xt.height,1,kt,oe)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Xt.width,Xt.height,Mt.depth,kt,Xt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,ie,Xt.width,Xt.height,Mt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Xt.width,Xt.height,Mt.depth,kt,ee,Xt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,ie,Xt.width,Xt.height,Mt.depth,0,kt,ee,Xt.data)}else{le&&Be&&i.texStorage2D(o.TEXTURE_2D,Lt,ie,me[0].width,me[0].height);for(let ut=0,_t=me.length;ut<_t;ut++)Xt=me[ut],w.format!==Pi?kt!==null?le?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,kt,Xt.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,ie,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,kt,ee,Xt.data):i.texImage2D(o.TEXTURE_2D,ut,ie,Xt.width,Xt.height,0,kt,ee,Xt.data)}else if(w.isDataArrayTexture)if(le){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ie,Mt.width,Mt.height,Mt.depth),X)if(w.layerUpdates.size>0){const ut=ay(Mt.width,Mt.height,w.format,w.type);for(const _t of w.layerUpdates){const Ot=Mt.data.subarray(_t*ut/Mt.data.BYTES_PER_ELEMENT,(_t+1)*ut/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,Mt.width,Mt.height,1,kt,ee,Ot)}w.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,kt,ee,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,Mt.width,Mt.height,Mt.depth,0,kt,ee,Mt.data);else if(w.isData3DTexture)le?(Be&&i.texStorage3D(o.TEXTURE_3D,Lt,ie,Mt.width,Mt.height,Mt.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,kt,ee,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ie,Mt.width,Mt.height,Mt.depth,0,kt,ee,Mt.data);else if(w.isFramebufferTexture){if(Be)if(le)i.texStorage2D(o.TEXTURE_2D,Lt,ie,Mt.width,Mt.height);else{let ut=Mt.width,_t=Mt.height;for(let Ot=0;Ot<Lt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,ie,ut,_t,0,kt,ee,null),ut>>=1,_t>>=1}}else if(me.length>0){if(le&&Be){const ut=qt(me[0]);i.texStorage2D(o.TEXTURE_2D,Lt,ie,ut.width,ut.height)}for(let ut=0,_t=me.length;ut<_t;ut++)Xt=me[ut],le?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,kt,ee,Xt):i.texImage2D(o.TEXTURE_2D,ut,ie,kt,ee,Xt);w.generateMipmaps=!1}else if(le){if(Be){const ut=qt(Mt);i.texStorage2D(o.TEXTURE_2D,Lt,ie,ut.width,ut.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,ee,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ie,kt,ee,Mt);x(w)&&y(gt),Wt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function j(P,w,nt){if(w.image.length!==6)return;const gt=pe(P,w),yt=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+nt);const mt=r.get(yt);if(yt.version!==mt.__version||gt===!0){i.activeTexture(o.TEXTURE0+nt);const Wt=Ne.getPrimaries(Ne.workingColorSpace),Nt=w.colorSpace===ls?null:Ne.getPrimaries(w.colorSpace),zt=w.colorSpace===ls||Wt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const _e=w.isCompressedTexture||w.image[0].isCompressedTexture,Mt=w.image[0]&&w.image[0].isDataTexture,kt=[];for(let _t=0;_t<6;_t++)!_e&&!Mt?kt[_t]=C(w.image[_t],!0,l.maxCubemapSize):kt[_t]=Mt?w.image[_t].image:w.image[_t],kt[_t]=xe(w,kt[_t]);const ee=kt[0],ie=f.convert(w.format,w.colorSpace),Xt=f.convert(w.type),me=b(w.internalFormat,ie,Xt,w.colorSpace),le=w.isVideoTexture!==!0,Be=mt.__version===void 0||gt===!0,X=yt.dataReady;let Lt=F(w,ee);te(o.TEXTURE_CUBE_MAP,w);let ut;if(_e){le&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,me,ee.width,ee.height);for(let _t=0;_t<6;_t++){ut=kt[_t].mipmaps;for(let Ot=0;Ot<ut.length;Ot++){const Bt=ut[Ot];w.format!==Pi?ie!==null?le?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,Bt.width,Bt.height,ie,Bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,me,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,Bt.width,Bt.height,ie,Xt,Bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,me,Bt.width,Bt.height,0,ie,Xt,Bt.data)}}}else{if(ut=w.mipmaps,le&&Be){ut.length>0&&Lt++;const _t=qt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,me,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Mt){le?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,kt[_t].width,kt[_t].height,ie,Xt,kt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,me,kt[_t].width,kt[_t].height,0,ie,Xt,kt[_t].data);for(let Ot=0;Ot<ut.length;Ot++){const oe=ut[Ot].image[_t].image;le?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,oe.width,oe.height,ie,Xt,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,me,oe.width,oe.height,0,ie,Xt,oe.data)}}else{le?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ie,Xt,kt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,me,ie,Xt,kt[_t]);for(let Ot=0;Ot<ut.length;Ot++){const Bt=ut[Ot];le?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,ie,Xt,Bt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,me,ie,Xt,Bt.image[_t])}}}x(w)&&y(o.TEXTURE_CUBE_MAP),mt.__version=yt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function pt(P,w,nt,gt,yt,mt){const Wt=f.convert(nt.format,nt.colorSpace),Nt=f.convert(nt.type),zt=b(nt.internalFormat,Wt,Nt,nt.colorSpace),_e=r.get(w),Mt=r.get(nt);if(Mt.__renderTarget=w,!_e.__hasExternalTextures){const kt=Math.max(1,w.width>>mt),ee=Math.max(1,w.height>>mt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,mt,zt,kt,ee,w.depth,0,Wt,Nt,null):i.texImage2D(yt,mt,zt,kt,ee,0,Wt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Qt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,yt,Mt.__webglTexture,0,Kt(w)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,yt,Mt.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(P,w,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,P),w.depthBuffer){const gt=w.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,mt=T(w.stencilBuffer,yt),Wt=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=Kt(w);Qt(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,mt,w.width,w.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,mt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,mt,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Wt,o.RENDERBUFFER,P)}else{const gt=w.textures;for(let yt=0;yt<gt.length;yt++){const mt=gt[yt],Wt=f.convert(mt.format,mt.colorSpace),Nt=f.convert(mt.type),zt=b(mt.internalFormat,Wt,Nt,mt.colorSpace),_e=Kt(w);nt&&Qt(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,zt,w.width,w.height):Qt(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,zt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,zt,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Et(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=r.get(w.depthTexture);gt.__renderTarget=w,(!gt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ct(w.depthTexture,0);const yt=gt.__webglTexture,mt=Kt(w);if(w.depthTexture.format===ro)Qt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(w.depthTexture.format===po)Qt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Vt(P){const w=r.get(P),nt=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const gt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),gt){const yt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),w.__depthDisposeCallback=yt}w.__boundDepthTexture=gt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Et(w.__webglFramebuffer,P)}else if(nt){w.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[gt]),w.__webglDepthbuffer[gt]===void 0)w.__webglDepthbuffer[gt]=o.createRenderbuffer(),lt(w.__webglDepthbuffer[gt],P,!1);else{const yt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),lt(w.__webglDepthbuffer,P,!1);else{const gt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,yt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function At(P,w,nt){const gt=r.get(P);w!==void 0&&pt(gt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Vt(P)}function Tt(P){const w=P.texture,nt=r.get(P),gt=r.get(w);P.addEventListener("dispose",O);const yt=P.textures,mt=P.isWebGLCubeRenderTarget===!0,Wt=yt.length>1;if(Wt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=w.version,h.memory.textures++),mt){nt.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer[Nt]=[];for(let zt=0;zt<w.mipmaps.length;zt++)nt.__webglFramebuffer[Nt][zt]=o.createFramebuffer()}else nt.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)nt.__webglFramebuffer[Nt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Wt)for(let Nt=0,zt=yt.length;Nt<zt;Nt++){const _e=r.get(yt[Nt]);_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Qt(P)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Nt=0;Nt<yt.length;Nt++){const zt=yt[Nt];nt.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Nt]);const _e=f.convert(zt.format,zt.colorSpace),Mt=f.convert(zt.type),kt=b(zt.internalFormat,_e,Mt,zt.colorSpace,P.isXRRenderTarget===!0),ee=Kt(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,kt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(nt.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),te(o.TEXTURE_CUBE_MAP,w);for(let Nt=0;Nt<6;Nt++)if(w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)pt(nt.__webglFramebuffer[Nt][zt],P,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt);else pt(nt.__webglFramebuffer[Nt],P,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);x(w)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Wt){for(let Nt=0,zt=yt.length;Nt<zt;Nt++){const _e=yt[Nt],Mt=r.get(_e);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),te(o.TEXTURE_2D,_e),pt(nt.__webglFramebuffer,P,_e,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),x(_e)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Nt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,gt.__webglTexture),te(Nt,w),w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)pt(nt.__webglFramebuffer[zt],P,w,o.COLOR_ATTACHMENT0,Nt,zt);else pt(nt.__webglFramebuffer,P,w,o.COLOR_ATTACHMENT0,Nt,0);x(w)&&y(Nt),i.unbindTexture()}P.depthBuffer&&Vt(P)}function Pt(P){const w=P.textures;for(let nt=0,gt=w.length;nt<gt;nt++){const yt=w[nt];if(x(yt)){const mt=U(P),Wt=r.get(yt).__webglTexture;i.bindTexture(mt,Wt),y(mt),i.unbindTexture()}}}const It=[],H=[];function De(P){if(P.samples>0){if(Qt(P)===!1){const w=P.textures,nt=P.width,gt=P.height;let yt=o.COLOR_BUFFER_BIT;const mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Wt=r.get(P),Nt=w.length>1;if(Nt)for(let zt=0;zt<w.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let zt=0;zt<w.length;zt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);const _e=r.get(w[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,nt,gt,0,0,nt,gt,yt,o.NEAREST),p===!0&&(It.length=0,H.length=0,It.push(o.COLOR_ATTACHMENT0+zt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(It.push(mt),H.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,H)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,It))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let zt=0;zt<w.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);const _e=r.get(w[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,_e,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const w=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function Kt(P){return Math.min(l.maxSamples,P.samples)}function Qt(P){const w=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ct(P){const w=h.render.frame;v.get(P)!==w&&(v.set(P,w),P.update())}function xe(P,w){const nt=P.colorSpace,gt=P.format,yt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||nt!==mo&&nt!==ls&&(Ne.getTransfer(nt)===He?(gt!==Pi||yt!==Aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),w}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(g.width=P.naturalWidth||P.width,g.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(g.width=P.displayWidth,g.height=P.displayHeight):(g.width=P.width,g.height=P.height),g}this.allocateTextureUnit=et,this.resetTextureUnits=rt,this.setTexture2D=ct,this.setTexture2DArray=Y,this.setTexture3D=st,this.setTextureCube=Q,this.rebindTextures=At,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Qt}function IC(o,e){function i(r,l=ls){let f;const h=Ne.getTransfer(l);if(r===Aa)return o.UNSIGNED_BYTE;if(r===Wp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Ky)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===jy)return o.BYTE;if(r===Zy)return o.SHORT;if(r===xl)return o.UNSIGNED_SHORT;if(r===qp)return o.INT;if(r===js)return o.UNSIGNED_INT;if(r===Ea)return o.FLOAT;if(r===Tl)return o.HALF_FLOAT;if(r===Qy)return o.ALPHA;if(r===Jy)return o.RGB;if(r===Pi)return o.RGBA;if(r===$y)return o.LUMINANCE;if(r===tS)return o.LUMINANCE_ALPHA;if(r===ro)return o.DEPTH_COMPONENT;if(r===po)return o.DEPTH_STENCIL;if(r===eS)return o.RED;if(r===Zp)return o.RED_INTEGER;if(r===nS)return o.RG;if(r===Kp)return o.RG_INTEGER;if(r===Qp)return o.RGBA_INTEGER;if(r===bc||r===Ac||r===Rc||r===Cc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===bc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ac)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===bc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ac)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pp||r===mp||r===gp||r===_p)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===pp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_p)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===vp||r===yp||r===Sp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===vp||r===yp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===Sp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp||r===Up||r===Np||r===Lp||r===Op)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===xp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ep)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Tp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===wp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Np)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wc||r===Pp||r===zp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===wc)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Pp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===iS||r===Ip||r===Bp||r===Fp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===wc)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Bp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ho?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const BC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FC=`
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

}`;class HC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Wn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new hs({vertexShader:BC,fragmentShader:FC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new On(new Gc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GC extends Qs{constructor(e,i){super();const r=this;let l=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,m=null,S=null,M=null,A=null;const C=new HC,x=i.getContextAttributes();let y=null,U=null;const b=[],T=[],F=new re;let z=null;const O=new Ei;O.viewport=new sn;const B=new Ei;B.viewport=new sn;const N=[O,B],R=new rb;let G=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let j=b[L];return j===void 0&&(j=new Xd,b[L]=j),j.getTargetRaySpace()},this.getControllerGrip=function(L){let j=b[L];return j===void 0&&(j=new Xd,b[L]=j),j.getGripSpace()},this.getHand=function(L){let j=b[L];return j===void 0&&(j=new Xd,b[L]=j),j.getHandSpace()};function et(L){const j=T.indexOf(L.inputSource);if(j===-1)return;const pt=b[j];pt!==void 0&&(pt.update(L.inputSource,L.frame,g||h),pt.dispatchEvent({type:L.type,data:L.inputSource}))}function dt(){l.removeEventListener("select",et),l.removeEventListener("selectstart",et),l.removeEventListener("selectend",et),l.removeEventListener("squeeze",et),l.removeEventListener("squeezestart",et),l.removeEventListener("squeezeend",et),l.removeEventListener("end",dt),l.removeEventListener("inputsourceschange",ct);for(let L=0;L<b.length;L++){const j=T[L];j!==null&&(T[L]=null,b[L].disconnect(j))}G=null,rt=null,C.reset(),e.setRenderTarget(y),M=null,S=null,m=null,l=null,U=null,pe.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(F.width,F.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){f=L,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){d=L,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(L){g=L},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",et),l.addEventListener("selectstart",et),l.addEventListener("selectend",et),l.addEventListener("squeeze",et),l.addEventListener("squeezestart",et),l.addEventListener("squeezeend",et),l.addEventListener("end",dt),l.addEventListener("inputsourceschange",ct),x.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,lt=null,Et=null;x.depth&&(Et=x.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=x.stencil?po:ro,lt=x.stencil?ho:js);const Vt={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:f};m=new XRWebGLBinding(l,i),S=m.createProjectionLayer(Vt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),U=new Zs(S.textureWidth,S.textureHeight,{format:Pi,type:Aa,depthTexture:new gS(S.textureWidth,S.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Zs(M.framebufferWidth,M.framebufferHeight,{format:Pi,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),pe.setContext(l),pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function ct(L){for(let j=0;j<L.removed.length;j++){const pt=L.removed[j],lt=T.indexOf(pt);lt>=0&&(T[lt]=null,b[lt].disconnect(pt))}for(let j=0;j<L.added.length;j++){const pt=L.added[j];let lt=T.indexOf(pt);if(lt===-1){for(let Vt=0;Vt<b.length;Vt++)if(Vt>=T.length){T.push(pt),lt=Vt;break}else if(T[Vt]===null){T[Vt]=pt,lt=Vt;break}if(lt===-1)break}const Et=b[lt];Et&&Et.connect(pt)}}const Y=new J,st=new J;function Q(L,j,pt){Y.setFromMatrixPosition(j.matrixWorld),st.setFromMatrixPosition(pt.matrixWorld);const lt=Y.distanceTo(st),Et=j.projectionMatrix.elements,Vt=pt.projectionMatrix.elements,At=Et[14]/(Et[10]-1),Tt=Et[14]/(Et[10]+1),Pt=(Et[9]+1)/Et[5],It=(Et[9]-1)/Et[5],H=(Et[8]-1)/Et[0],De=(Vt[8]+1)/Vt[0],Kt=At*H,Qt=At*De,Ct=lt/(-H+De),xe=Ct*-H;if(j.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(xe),L.translateZ(Ct),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),Et[10]===-1)L.projectionMatrix.copy(j.projectionMatrix),L.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const qt=At+Ct,P=Tt+Ct,w=Kt-xe,nt=Qt+(lt-xe),gt=Pt*Tt/P*qt,yt=It*Tt/P*qt;L.projectionMatrix.makePerspective(w,nt,gt,yt,qt,P),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function vt(L,j){j===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(j.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let j=L.near,pt=L.far;C.texture!==null&&(C.depthNear>0&&(j=C.depthNear),C.depthFar>0&&(pt=C.depthFar)),R.near=B.near=O.near=j,R.far=B.far=O.far=pt,(G!==R.near||rt!==R.far)&&(l.updateRenderState({depthNear:R.near,depthFar:R.far}),G=R.near,rt=R.far),O.layers.mask=L.layers.mask|2,B.layers.mask=L.layers.mask|4,R.layers.mask=O.layers.mask|B.layers.mask;const lt=L.parent,Et=R.cameras;vt(R,lt);for(let Vt=0;Vt<Et.length;Vt++)vt(Et[Vt],lt);Et.length===2?Q(R,O,B):R.projectionMatrix.copy(O.projectionMatrix),St(L,R,lt)};function St(L,j,pt){pt===null?L.matrix.copy(j.matrixWorld):(L.matrix.copy(pt.matrixWorld),L.matrix.invert(),L.matrix.multiply(j.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(j.projectionMatrix),L.projectionMatrixInverse.copy(j.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Ml*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(L){p=L,S!==null&&(S.fixedFoveation=L),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=L)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(R)};let Ft=null;function te(L,j){if(v=j.getViewerPose(g||h),A=j,v!==null){const pt=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let lt=!1;pt.length!==R.cameras.length&&(R.cameras.length=0,lt=!0);for(let At=0;At<pt.length;At++){const Tt=pt[At];let Pt=null;if(M!==null)Pt=M.getViewport(Tt);else{const H=m.getViewSubImage(S,Tt);Pt=H.viewport,At===0&&(e.setRenderTargetTextures(U,H.colorTexture,S.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(U))}let It=N[At];It===void 0&&(It=new Ei,It.layers.enable(At),It.viewport=new sn,N[At]=It),It.matrix.fromArray(Tt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Tt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),At===0&&(R.matrix.copy(It.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),lt===!0&&R.cameras.push(It)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const At=m.getDepthInformation(pt[0]);At&&At.isValid&&At.texture&&C.init(e,At,l.renderState)}}for(let pt=0;pt<b.length;pt++){const lt=T[pt],Et=b[pt];lt!==null&&Et!==void 0&&Et.update(lt,j,g||h)}Ft&&Ft(L,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),A=null}const pe=new yS;pe.setAnimationLoop(te),this.setAnimationLoop=function(L){Ft=L},this.dispose=function(){}}}const Gs=new Ji,VC=new Qe;function XC(o,e){function i(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,fS(o)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function l(x,y,U,b,T){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(x,y):y.isMeshToonMaterial?(f(x,y),m(x,y)):y.isMeshPhongMaterial?(f(x,y),v(x,y)):y.isMeshStandardMaterial?(f(x,y),S(x,y),y.isMeshPhysicalMaterial&&M(x,y,T)):y.isMeshMatcapMaterial?(f(x,y),A(x,y)):y.isMeshDepthMaterial?f(x,y):y.isMeshDistanceMaterial?(f(x,y),C(x,y)):y.isMeshNormalMaterial?f(x,y):y.isLineBasicMaterial?(h(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?p(x,y,U,b):y.isSpriteMaterial?g(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,i(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===ti&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,i(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===ti&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,i(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,i(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const U=e.get(y),b=U.envMap,T=U.envMapRotation;b&&(x.envMap.value=b,Gs.copy(T),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),x.envMapRotation.value.setFromMatrix4(VC.makeRotationFromEuler(Gs)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,x.aoMapTransform))}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function p(x,y,U,b){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*U,x.scale.value=b*.5,y.map&&(x.map.value=y.map,i(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function g(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function S(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,U){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ti&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,x.specularIntensityMapTransform))}function A(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){const U=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function kC(o,e,i,r){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,b){const T=b.program;r.uniformBlockBinding(U,T)}function g(U,b){let T=l[U.id];T===void 0&&(A(U),T=v(U),l[U.id]=T,U.addEventListener("dispose",x));const F=b.program;r.updateUBOMapping(U,F);const z=e.render.frame;f[U.id]!==z&&(S(U),f[U.id]=z)}function v(U){const b=m();U.__bindingPointIndex=b;const T=o.createBuffer(),F=U.__size,z=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,F,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,b,T),T}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(U){const b=l[U.id],T=U.uniforms,F=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,b);for(let z=0,O=T.length;z<O;z++){const B=Array.isArray(T[z])?T[z]:[T[z]];for(let N=0,R=B.length;N<R;N++){const G=B[N];if(M(G,z,N,F)===!0){const rt=G.__offset,et=Array.isArray(G.value)?G.value:[G.value];let dt=0;for(let ct=0;ct<et.length;ct++){const Y=et[ct],st=C(Y);typeof Y=="number"||typeof Y=="boolean"?(G.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,rt+dt,G.__data)):Y.isMatrix3?(G.__data[0]=Y.elements[0],G.__data[1]=Y.elements[1],G.__data[2]=Y.elements[2],G.__data[3]=0,G.__data[4]=Y.elements[3],G.__data[5]=Y.elements[4],G.__data[6]=Y.elements[5],G.__data[7]=0,G.__data[8]=Y.elements[6],G.__data[9]=Y.elements[7],G.__data[10]=Y.elements[8],G.__data[11]=0):(Y.toArray(G.__data,dt),dt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,rt,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,b,T,F){const z=U.value,O=b+"_"+T;if(F[O]===void 0)return typeof z=="number"||typeof z=="boolean"?F[O]=z:F[O]=z.clone(),!0;{const B=F[O];if(typeof z=="number"||typeof z=="boolean"){if(B!==z)return F[O]=z,!0}else if(B.equals(z)===!1)return B.copy(z),!0}return!1}function A(U){const b=U.uniforms;let T=0;const F=16;for(let O=0,B=b.length;O<B;O++){const N=Array.isArray(b[O])?b[O]:[b[O]];for(let R=0,G=N.length;R<G;R++){const rt=N[R],et=Array.isArray(rt.value)?rt.value:[rt.value];for(let dt=0,ct=et.length;dt<ct;dt++){const Y=et[dt],st=C(Y),Q=T%F,vt=Q%st.boundary,St=Q+vt;T+=vt,St!==0&&F-St<st.storage&&(T+=F-St),rt.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=T,T+=st.storage}}}const z=T%F;return z>0&&(T+=F-z),U.__size=T,U.__cache={},this}function C(U){const b={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(b.boundary=4,b.storage=4):U.isVector2?(b.boundary=8,b.storage=8):U.isVector3||U.isColor?(b.boundary=16,b.storage=12):U.isVector4?(b.boundary=16,b.storage=16):U.isMatrix3?(b.boundary=48,b.storage=48):U.isMatrix4?(b.boundary=64,b.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),b}function x(U){const b=U.target;b.removeEventListener("dispose",x);const T=h.indexOf(b.__bindingPointIndex);h.splice(T,1),o.deleteBuffer(l[b.id]),delete l[b.id],delete f[b.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},f={}}return{bind:p,update:g,dispose:y}}class YC{constructor(e={}){const{canvas:i=ST(),context:r=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const A=new Uint32Array(4),C=new Int32Array(4);let x=null,y=null;const U=[],b=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=cs,this.toneMappingExposure=1;const T=this;let F=!1,z=0,O=0,B=null,N=-1,R=null;const G=new sn,rt=new sn;let et=null;const dt=new Ce(0);let ct=0,Y=i.width,st=i.height,Q=1,vt=null,St=null;const Ft=new sn(0,0,Y,st),te=new sn(0,0,Y,st);let pe=!1;const L=new em;let j=!1,pt=!1;this.transmissionResolutionScale=1;const lt=new Qe,Et=new Qe,Vt=new J,At=new sn,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function It(){return B===null?Q:1}let H=r;function De(D,Z){return i.getContext(D,Z)}try{const D={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),H===null){const Z="webgl2";if(H=De(Z,D),H===null)throw De(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Kt,Qt,Ct,xe,qt,P,w,nt,gt,yt,mt,Wt,Nt,zt,_e,Mt,kt,ee,ie,Xt,me,le,Be,X;function Lt(){Kt=new eR(H),Kt.init(),le=new IC(H,Kt),Qt=new jA(H,Kt,e,le),Ct=new PC(H,Kt),Qt.reverseDepthBuffer&&S&&Ct.buffers.depth.setReversed(!0),xe=new aR(H),qt=new MC,P=new zC(H,Kt,Ct,qt,Qt,le,xe),w=new KA(T),nt=new tR(T),gt=new cb(H),Be=new qA(H,gt),yt=new nR(H,gt,xe,Be),mt=new rR(H,yt,gt,xe),ie=new sR(H,Qt,P),Mt=new ZA(qt),Wt=new xC(T,w,nt,Kt,Qt,Be,Mt),Nt=new XC(T,qt),zt=new TC,_e=new DC(Kt),ee=new YA(T,w,nt,Ct,mt,M,p),kt=new LC(T,mt,Qt),X=new kC(H,xe,Qt,Ct),Xt=new WA(H,Kt,xe),me=new iR(H,Kt,xe),xe.programs=Wt.programs,T.capabilities=Qt,T.extensions=Kt,T.properties=qt,T.renderLists=zt,T.shadowMap=kt,T.state=Ct,T.info=xe}Lt();const ut=new GC(T,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const D=Kt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Kt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(D){D!==void 0&&(Q=D,this.setSize(Y,st,!1))},this.getSize=function(D){return D.set(Y,st)},this.setSize=function(D,Z,at=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=D,st=Z,i.width=Math.floor(D*Q),i.height=Math.floor(Z*Q),at===!0&&(i.style.width=D+"px",i.style.height=Z+"px"),this.setViewport(0,0,D,Z)},this.getDrawingBufferSize=function(D){return D.set(Y*Q,st*Q).floor()},this.setDrawingBufferSize=function(D,Z,at){Y=D,st=Z,Q=at,i.width=Math.floor(D*at),i.height=Math.floor(Z*at),this.setViewport(0,0,D,Z)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(Ft)},this.setViewport=function(D,Z,at,ot){D.isVector4?Ft.set(D.x,D.y,D.z,D.w):Ft.set(D,Z,at,ot),Ct.viewport(G.copy(Ft).multiplyScalar(Q).round())},this.getScissor=function(D){return D.copy(te)},this.setScissor=function(D,Z,at,ot){D.isVector4?te.set(D.x,D.y,D.z,D.w):te.set(D,Z,at,ot),Ct.scissor(rt.copy(te).multiplyScalar(Q).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(D){Ct.setScissorTest(pe=D)},this.setOpaqueSort=function(D){vt=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(D=!0,Z=!0,at=!0){let ot=0;if(D){let K=!1;if(B!==null){const xt=B.texture.format;K=xt===Qp||xt===Kp||xt===Zp}if(K){const xt=B.texture.type,Rt=xt===Aa||xt===js||xt===xl||xt===ho||xt===Wp||xt===jp,bt=ee.getClearColor(),Dt=ee.getClearAlpha(),$t=bt.r,ae=bt.g,Jt=bt.b;Rt?(A[0]=$t,A[1]=ae,A[2]=Jt,A[3]=Dt,H.clearBufferuiv(H.COLOR,0,A)):(C[0]=$t,C[1]=ae,C[2]=Jt,C[3]=Dt,H.clearBufferiv(H.COLOR,0,C))}else ot|=H.COLOR_BUFFER_BIT}Z&&(ot|=H.DEPTH_BUFFER_BIT),at&&(ot|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),ee.dispose(),zt.dispose(),_e.dispose(),qt.dispose(),w.dispose(),nt.dispose(),mt.dispose(),Be.dispose(),X.dispose(),Wt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",zn),ut.removeEventListener("sessionend",wl),$i.stop()};function _t(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=xe.autoReset,Z=kt.enabled,at=kt.autoUpdate,ot=kt.needsUpdate,K=kt.type;Lt(),xe.autoReset=D,kt.enabled=Z,kt.autoUpdate=at,kt.needsUpdate=ot,kt.type=K}function Bt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function oe(D){const Z=D.target;Z.removeEventListener("dispose",oe),Je(Z)}function Je(D){vn(D),qt.remove(D)}function vn(D){const Z=qt.get(D).programs;Z!==void 0&&(Z.forEach(function(at){Wt.releaseProgram(at)}),D.isShaderMaterial&&Wt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Z,at,ot,K,xt){Z===null&&(Z=Tt);const Rt=K.isMesh&&K.matrixWorld.determinant()<0,bt=kc(D,Z,at,ot,K);Ct.setMaterial(ot,Rt);let Dt=at.index,$t=1;if(ot.wireframe===!0){if(Dt=yt.getWireframeAttribute(at),Dt===void 0)return;$t=2}const ae=at.drawRange,Jt=at.attributes.position;let Ae=ae.start*$t,we=(ae.start+ae.count)*$t;xt!==null&&(Ae=Math.max(Ae,xt.start*$t),we=Math.min(we,(xt.start+xt.count)*$t)),Dt!==null?(Ae=Math.max(Ae,0),we=Math.min(we,Dt.count)):Jt!=null&&(Ae=Math.max(Ae,0),we=Math.min(we,Jt.count));const Ye=we-Ae;if(Ye<0||Ye===1/0)return;Be.setup(K,ot,bt,at,Dt);let Ve,ve=Xt;if(Dt!==null&&(Ve=gt.get(Dt),ve=me,ve.setIndex(Ve)),K.isMesh)ot.wireframe===!0?(Ct.setLineWidth(ot.wireframeLinewidth*It()),ve.setMode(H.LINES)):ve.setMode(H.TRIANGLES);else if(K.isLine){let jt=ot.linewidth;jt===void 0&&(jt=1),Ct.setLineWidth(jt*It()),K.isLineSegments?ve.setMode(H.LINES):K.isLineLoop?ve.setMode(H.LINE_LOOP):ve.setMode(H.LINE_STRIP)}else K.isPoints?ve.setMode(H.POINTS):K.isSprite&&ve.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,$e=K._multiDrawCounts,Me=K._multiDrawCount,Sn=Dt?gt.get(Dt).bytesPerElement:1,Ze=qt.get(ot).currentProgram.getUniforms();for(let In=0;In<Me;In++)Ze.setValue(H,"_gl_DrawID",In),ve.render(jt[In]/Sn,$e[In])}else if(K.isInstancedMesh)ve.renderInstances(Ae,Ye,K.count);else if(at.isInstancedBufferGeometry){const jt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,$e=Math.min(at.instanceCount,jt);ve.renderInstances(Ae,Ye,$e)}else ve.render(Ae,Ye)};function be(D,Z,at){D.transparent===!0&&D.side===Li&&D.forceSinglePass===!1?(D.side=ti,D.needsUpdate=!0,ea(D,Z,at),D.side=fs,D.needsUpdate=!0,ea(D,Z,at),D.side=Li):ea(D,Z,at)}this.compile=function(D,Z,at=null){at===null&&(at=D),y=_e.get(at),y.init(Z),b.push(y),at.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),D!==at&&D.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights();const ot=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xt=K.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){const bt=xt[Rt];be(bt,at,K),ot.add(bt)}else be(xt,at,K),ot.add(xt)}),y=b.pop(),ot},this.compileAsync=function(D,Z,at=null){const ot=this.compile(D,Z,at);return new Promise(K=>{function xt(){if(ot.forEach(function(Rt){qt.get(Rt).currentProgram.isReady()&&ot.delete(Rt)}),ot.size===0){K(D);return}setTimeout(xt,10)}Kt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let je=null;function yn(D){je&&je(D)}function zn(){$i.stop()}function wl(){$i.start()}const $i=new yS;$i.setAnimationLoop(yn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(D){je=D,ut.setAnimationLoop(D),D===null?$i.stop():$i.start()},ut.addEventListener("sessionstart",zn),ut.addEventListener("sessionend",wl),this.render=function(D,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,Z,B),y=_e.get(D,b.length),y.init(Z),b.push(y),Et.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),L.setFromProjectionMatrix(Et),pt=this.localClippingEnabled,j=Mt.init(this.clippingPlanes,pt),x=zt.get(D,U.length),x.init(),U.push(x),ut.enabled===!0&&ut.isPresenting===!0){const xt=T.xr.getDepthSensingMesh();xt!==null&&yo(xt,Z,-1/0,T.sortObjects)}yo(D,Z,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(vt,St),Pt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Pt&&ee.addToRenderList(x,D),this.info.render.frame++,j===!0&&Mt.beginShadows();const at=y.state.shadowsArray;kt.render(at,D,Z),j===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=x.opaque,K=x.transmissive;if(y.setupLights(),Z.isArrayCamera){const xt=Z.cameras;if(K.length>0)for(let Rt=0,bt=xt.length;Rt<bt;Rt++){const Dt=xt[Rt];ps(ot,K,D,Dt)}Pt&&ee.render(D);for(let Rt=0,bt=xt.length;Rt<bt;Rt++){const Dt=xt[Rt];ds(x,D,Dt,Dt.viewport)}}else K.length>0&&ps(ot,K,D,Z),Pt&&ee.render(D),ds(x,D,Z);B!==null&&O===0&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),D.isScene===!0&&D.onAfterRender(T,D,Z),Be.resetDefaultState(),N=-1,R=null,b.pop(),b.length>0?(y=b[b.length-1],j===!0&&Mt.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?x=U[U.length-1]:x=null};function yo(D,Z,at,ot){if(D.visible===!1)return;if(D.layers.test(Z.layers)){if(D.isGroup)at=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Z);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||L.intersectsSprite(D)){ot&&At.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Et);const Rt=mt.update(D),bt=D.material;bt.visible&&x.push(D,Rt,bt,at,At.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||L.intersectsObject(D))){const Rt=mt.update(D),bt=D.material;if(ot&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),At.copy(D.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),At.copy(Rt.boundingSphere.center)),At.applyMatrix4(D.matrixWorld).applyMatrix4(Et)),Array.isArray(bt)){const Dt=Rt.groups;for(let $t=0,ae=Dt.length;$t<ae;$t++){const Jt=Dt[$t],Ae=bt[Jt.materialIndex];Ae&&Ae.visible&&x.push(D,Rt,Ae,at,At.z,Jt)}}else bt.visible&&x.push(D,Rt,bt,at,At.z,null)}}const xt=D.children;for(let Rt=0,bt=xt.length;Rt<bt;Rt++)yo(xt[Rt],Z,at,ot)}function ds(D,Z,at,ot){const K=D.opaque,xt=D.transmissive,Rt=D.transparent;y.setupLightsView(at),j===!0&&Mt.setGlobalState(T.clippingPlanes,at),ot&&Ct.viewport(G.copy(ot)),K.length>0&&ta(K,Z,at),xt.length>0&&ta(xt,Z,at),Rt.length>0&&ta(Rt,Z,at),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ps(D,Z,at,ot){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ot.id]===void 0&&(y.state.transmissionRenderTarget[ot.id]=new Zs(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Tl:Aa,minFilter:Ws,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const xt=y.state.transmissionRenderTarget[ot.id],Rt=ot.viewport||G;xt.setSize(Rt.z*T.transmissionResolutionScale,Rt.w*T.transmissionResolutionScale);const bt=T.getRenderTarget();T.setRenderTarget(xt),T.getClearColor(dt),ct=T.getClearAlpha(),ct<1&&T.setClearColor(16777215,.5),T.clear(),Pt&&ee.render(at);const Dt=T.toneMapping;T.toneMapping=cs;const $t=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),y.setupLightsView(ot),j===!0&&Mt.setGlobalState(T.clippingPlanes,ot),ta(D,at,ot),P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Jt=0,Ae=Z.length;Jt<Ae;Jt++){const we=Z[Jt],Ye=we.object,Ve=we.geometry,ve=we.material,jt=we.group;if(ve.side===Li&&Ye.layers.test(ot.layers)){const $e=ve.side;ve.side=ti,ve.needsUpdate=!0,Bi(Ye,at,ot,Ve,ve,jt),ve.side=$e,ve.needsUpdate=!0,ae=!0}}ae===!0&&(P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt))}T.setRenderTarget(bt),T.setClearColor(dt,ct),$t!==void 0&&(ot.viewport=$t),T.toneMapping=Dt}function ta(D,Z,at){const ot=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,xt=D.length;K<xt;K++){const Rt=D[K],bt=Rt.object,Dt=Rt.geometry,$t=ot===null?Rt.material:ot,ae=Rt.group;bt.layers.test(at.layers)&&Bi(bt,Z,at,Dt,$t,ae)}}function Bi(D,Z,at,ot,K,xt){D.onBeforeRender(T,Z,at,ot,K,xt),D.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(T,Z,at,ot,D,xt),K.transparent===!0&&K.side===Li&&K.forceSinglePass===!1?(K.side=ti,K.needsUpdate=!0,T.renderBufferDirect(at,Z,ot,K,D,xt),K.side=fs,K.needsUpdate=!0,T.renderBufferDirect(at,Z,ot,K,D,xt),K.side=Li):T.renderBufferDirect(at,Z,ot,K,D,xt),D.onAfterRender(T,Z,at,ot,K,xt)}function ea(D,Z,at){Z.isScene!==!0&&(Z=Tt);const ot=qt.get(D),K=y.state.lights,xt=y.state.shadowsArray,Rt=K.state.version,bt=Wt.getParameters(D,K.state,xt,Z,at),Dt=Wt.getProgramCacheKey(bt);let $t=ot.programs;ot.environment=D.isMeshStandardMaterial?Z.environment:null,ot.fog=Z.fog,ot.envMap=(D.isMeshStandardMaterial?nt:w).get(D.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&D.envMap===null?Z.environmentRotation:D.envMapRotation,$t===void 0&&(D.addEventListener("dispose",oe),$t=new Map,ot.programs=$t);let ae=$t.get(Dt);if(ae!==void 0){if(ot.currentProgram===ae&&ot.lightsStateVersion===Rt)return So(D,bt),ae}else bt.uniforms=Wt.getUniforms(D),D.onBeforeCompile(bt,T),ae=Wt.acquireProgram(bt,Dt),$t.set(Dt,ae),ot.uniforms=bt.uniforms;const Jt=ot.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Jt.clippingPlanes=Mt.uniform),So(D,bt),ot.needsLights=xo(D),ot.lightsStateVersion=Rt,ot.needsLights&&(Jt.ambientLightColor.value=K.state.ambient,Jt.lightProbe.value=K.state.probe,Jt.directionalLights.value=K.state.directional,Jt.directionalLightShadows.value=K.state.directionalShadow,Jt.spotLights.value=K.state.spot,Jt.spotLightShadows.value=K.state.spotShadow,Jt.rectAreaLights.value=K.state.rectArea,Jt.ltc_1.value=K.state.rectAreaLTC1,Jt.ltc_2.value=K.state.rectAreaLTC2,Jt.pointLights.value=K.state.point,Jt.pointLightShadows.value=K.state.pointShadow,Jt.hemisphereLights.value=K.state.hemi,Jt.directionalShadowMap.value=K.state.directionalShadowMap,Jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Jt.spotShadowMap.value=K.state.spotShadowMap,Jt.spotLightMatrix.value=K.state.spotLightMatrix,Jt.spotLightMap.value=K.state.spotLightMap,Jt.pointShadowMap.value=K.state.pointShadowMap,Jt.pointShadowMatrix.value=K.state.pointShadowMatrix),ot.currentProgram=ae,ot.uniformsList=null,ae}function Ra(D){if(D.uniformsList===null){const Z=D.currentProgram.getUniforms();D.uniformsList=Dc.seqWithValue(Z.seq,D.uniforms)}return D.uniformsList}function So(D,Z){const at=qt.get(D);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function kc(D,Z,at,ot,K){Z.isScene!==!0&&(Z=Tt),P.resetTextureUnits();const xt=Z.fog,Rt=ot.isMeshStandardMaterial?Z.environment:null,bt=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:mo,Dt=(ot.isMeshStandardMaterial?nt:w).get(ot.envMap||Rt),$t=ot.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ae=!!at.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Jt=!!at.morphAttributes.position,Ae=!!at.morphAttributes.normal,we=!!at.morphAttributes.color;let Ye=cs;ot.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ye=T.toneMapping);const Ve=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ve=Ve!==void 0?Ve.length:0,jt=qt.get(ot),$e=y.state.lights;if(j===!0&&(pt===!0||D!==R)){const An=D===R&&ot.id===N;Mt.setState(ot,D,An)}let Me=!1;ot.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==$e.state.version||jt.outputColorSpace!==bt||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==Dt||ot.fog===!0&&jt.fog!==xt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Mt.numPlanes||jt.numIntersection!==Mt.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==ae||jt.morphTargets!==Jt||jt.morphNormals!==Ae||jt.morphColors!==we||jt.toneMapping!==Ye||jt.morphTargetsCount!==ve)&&(Me=!0):(Me=!0,jt.__version=ot.version);let Sn=jt.currentProgram;Me===!0&&(Sn=ea(ot,Z,K));let Ze=!1,In=!1,Ca=!1;const Xe=Sn.getUniforms(),on=jt.uniforms;if(Ct.useProgram(Sn.program)&&(Ze=!0,In=!0,Ca=!0),ot.id!==N&&(N=ot.id,In=!0),Ze||R!==D){Ct.buffers.depth.getReversed()?(lt.copy(D.projectionMatrix),MT(lt),ET(lt),Xe.setValue(H,"projectionMatrix",lt)):Xe.setValue(H,"projectionMatrix",D.projectionMatrix),Xe.setValue(H,"viewMatrix",D.matrixWorldInverse);const Rn=Xe.map.cameraPosition;Rn!==void 0&&Rn.setValue(H,Vt.setFromMatrixPosition(D.matrixWorld)),Qt.logarithmicDepthBuffer&&Xe.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Xe.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),R!==D&&(R=D,In=!0,Ca=!0)}if(K.isSkinnedMesh){Xe.setOptional(H,K,"bindMatrix"),Xe.setOptional(H,K,"bindMatrixInverse");const An=K.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Xe.setValue(H,"boneTexture",An.boneTexture,P))}K.isBatchedMesh&&(Xe.setOptional(H,K,"batchingTexture"),Xe.setValue(H,"batchingTexture",K._matricesTexture,P),Xe.setOptional(H,K,"batchingIdTexture"),Xe.setValue(H,"batchingIdTexture",K._indirectTexture,P),Xe.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Xe.setValue(H,"batchingColorTexture",K._colorsTexture,P));const dn=at.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ie.update(K,at,Sn),(In||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,Xe.setValue(H,"receiveShadow",K.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(on.envMap.value=Dt,on.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Z.environment!==null&&(on.envMapIntensity.value=Z.environmentIntensity),In&&(Xe.setValue(H,"toneMappingExposure",T.toneMappingExposure),jt.needsLights&&Dl(on,Ca),xt&&ot.fog===!0&&Nt.refreshFogUniforms(on,xt),Nt.refreshMaterialUniforms(on,ot,Q,st,y.state.transmissionRenderTarget[D.id]),Dc.upload(H,Ra(jt),on,P)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Dc.upload(H,Ra(jt),on,P),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Xe.setValue(H,"center",K.center),Xe.setValue(H,"modelViewMatrix",K.modelViewMatrix),Xe.setValue(H,"normalMatrix",K.normalMatrix),Xe.setValue(H,"modelMatrix",K.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const An=ot.uniformsGroups;for(let Rn=0,$s=An.length;Rn<$s;Rn++){const na=An[Rn];X.update(na,Sn),X.bind(na,Sn)}}return Sn}function Dl(D,Z){D.ambientLightColor.needsUpdate=Z,D.lightProbe.needsUpdate=Z,D.directionalLights.needsUpdate=Z,D.directionalLightShadows.needsUpdate=Z,D.pointLights.needsUpdate=Z,D.pointLightShadows.needsUpdate=Z,D.spotLights.needsUpdate=Z,D.spotLightShadows.needsUpdate=Z,D.rectAreaLights.needsUpdate=Z,D.hemisphereLights.needsUpdate=Z}function xo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,Z,at){qt.get(D.texture).__webglTexture=Z,qt.get(D.depthTexture).__webglTexture=at;const ot=qt.get(D);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=at===void 0,ot.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Z){const at=qt.get(D);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0};const ms=H.createFramebuffer();this.setRenderTarget=function(D,Z=0,at=0){B=D,z=Z,O=at;let ot=!0,K=null,xt=!1,Rt=!1;if(D){const Dt=qt.get(D);if(Dt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(H.FRAMEBUFFER,null),ot=!1;else if(Dt.__webglFramebuffer===void 0)P.setupRenderTarget(D);else if(Dt.__hasExternalTextures)P.rebindTextures(D,qt.get(D.texture).__webglTexture,qt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Jt=D.depthTexture;if(Dt.__boundDepthTexture!==Jt){if(Jt!==null&&qt.has(Jt)&&(D.width!==Jt.image.width||D.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(D)}}const $t=D.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);const ae=qt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ae[Z])?K=ae[Z][at]:K=ae[Z],xt=!0):D.samples>0&&P.useMultisampledRTT(D)===!1?K=qt.get(D).__webglMultisampledFramebuffer:Array.isArray(ae)?K=ae[at]:K=ae,G.copy(D.viewport),rt.copy(D.scissor),et=D.scissorTest}else G.copy(Ft).multiplyScalar(Q).floor(),rt.copy(te).multiplyScalar(Q).floor(),et=pe;if(at!==0&&(K=ms),Ct.bindFramebuffer(H.FRAMEBUFFER,K)&&ot&&Ct.drawBuffers(D,K),Ct.viewport(G),Ct.scissor(rt),Ct.setScissorTest(et),xt){const Dt=qt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,at)}else if(Rt){const Dt=qt.get(D.texture),$t=Z;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.__webglTexture,at,$t)}else if(D!==null&&at!==0){const Dt=qt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,at)}N=-1},this.readRenderTargetPixels=function(D,Z,at,ot,K,xt,Rt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){Ct.bindFramebuffer(H.FRAMEBUFFER,bt);try{const Dt=D.texture,$t=Dt.format,ae=Dt.type;if(!Qt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=D.width-ot&&at>=0&&at<=D.height-K&&H.readPixels(Z,at,ot,K,le.convert($t),le.convert(ae),xt)}finally{const Dt=B!==null?qt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(D,Z,at,ot,K,xt,Rt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){const Dt=D.texture,$t=Dt.format,ae=Dt.type;if(!Qt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=D.width-ot&&at>=0&&at<=D.height-K){Ct.bindFramebuffer(H.FRAMEBUFFER,bt);const Jt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Jt),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels(Z,at,ot,K,le.convert($t),le.convert(ae),0);const Ae=B!==null?qt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,Ae);const we=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await xT(H,we,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Jt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.deleteBuffer(Jt),H.deleteSync(we),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Z=null,at=0){D.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,D=arguments[1]);const ot=Math.pow(2,-at),K=Math.floor(D.image.width*ot),xt=Math.floor(D.image.height*ot),Rt=Z!==null?Z.x:0,bt=Z!==null?Z.y:0;P.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,at,0,0,Rt,bt,K,xt),Ct.unbindTexture()};const Yc=H.createFramebuffer(),Ul=H.createFramebuffer();this.copyTextureToTexture=function(D,Z,at=null,ot=null,K=0,xt=null){D.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,D=arguments[1],Z=arguments[2],xt=arguments[3]||0,at=null),xt===null&&(K!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=K,K=0):xt=0);let Rt,bt,Dt,$t,ae,Jt,Ae,we,Ye;const Ve=D.isCompressedTexture?D.mipmaps[xt]:D.image;if(at!==null)Rt=at.max.x-at.min.x,bt=at.max.y-at.min.y,Dt=at.isBox3?at.max.z-at.min.z:1,$t=at.min.x,ae=at.min.y,Jt=at.isBox3?at.min.z:0;else{const dn=Math.pow(2,-K);Rt=Math.floor(Ve.width*dn),bt=Math.floor(Ve.height*dn),D.isDataArrayTexture?Dt=Ve.depth:D.isData3DTexture?Dt=Math.floor(Ve.depth*dn):Dt=1,$t=0,ae=0,Jt=0}ot!==null?(Ae=ot.x,we=ot.y,Ye=ot.z):(Ae=0,we=0,Ye=0);const ve=le.convert(Z.format),jt=le.convert(Z.type);let $e;Z.isData3DTexture?(P.setTexture3D(Z,0),$e=H.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(P.setTexture2DArray(Z,0),$e=H.TEXTURE_2D_ARRAY):(P.setTexture2D(Z,0),$e=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Z.unpackAlignment);const Me=H.getParameter(H.UNPACK_ROW_LENGTH),Sn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ze=H.getParameter(H.UNPACK_SKIP_PIXELS),In=H.getParameter(H.UNPACK_SKIP_ROWS),Ca=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ve.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ve.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,$t),H.pixelStorei(H.UNPACK_SKIP_ROWS,ae),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);const Xe=D.isDataArrayTexture||D.isData3DTexture,on=Z.isDataArrayTexture||Z.isData3DTexture;if(D.isDepthTexture){const dn=qt.get(D),An=qt.get(Z),Rn=qt.get(dn.__renderTarget),$s=qt.get(An.__renderTarget);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let na=0;na<Dt;na++)Xe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(D).__webglTexture,K,Jt+na),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(Z).__webglTexture,xt,Ye+na)),H.blitFramebuffer($t,ae,Rt,bt,Ae,we,Rt,bt,H.DEPTH_BUFFER_BIT,H.NEAREST);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||D.isRenderTargetTexture||qt.has(D)){const dn=qt.get(D),An=qt.get(Z);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Yc),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ul);for(let Rn=0;Rn<Dt;Rn++)Xe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,K,Jt+Rn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,K),on?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,An.__webglTexture,xt,Ye+Rn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,An.__webglTexture,xt),K!==0?H.blitFramebuffer($t,ae,Rt,bt,Ae,we,Rt,bt,H.COLOR_BUFFER_BIT,H.NEAREST):on?H.copyTexSubImage3D($e,xt,Ae,we,Ye+Rn,$t,ae,Rt,bt):H.copyTexSubImage2D($e,xt,Ae,we,$t,ae,Rt,bt);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?H.texSubImage3D($e,xt,Ae,we,Ye,Rt,bt,Dt,ve,jt,Ve.data):Z.isCompressedArrayTexture?H.compressedTexSubImage3D($e,xt,Ae,we,Ye,Rt,bt,Dt,ve,Ve.data):H.texSubImage3D($e,xt,Ae,we,Ye,Rt,bt,Dt,ve,jt,Ve):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,xt,Ae,we,Rt,bt,ve,jt,Ve.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,xt,Ae,we,Ve.width,Ve.height,ve,Ve.data):H.texSubImage2D(H.TEXTURE_2D,xt,Ae,we,Rt,bt,ve,jt,Ve);H.pixelStorei(H.UNPACK_ROW_LENGTH,Me),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Sn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ze),H.pixelStorei(H.UNPACK_SKIP_ROWS,In),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ca),xt===0&&Z.generateMipmaps&&H.generateMipmap($e),Ct.unbindTexture()},this.copyTextureToTexture3D=function(D,Z,at=null,ot=null,K=0){return D.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ot=arguments[1]||null,D=arguments[2],Z=arguments[3],K=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Z,at,ot,K)},this.initRenderTarget=function(D){qt.get(D).__webglFramebuffer===void 0&&P.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?P.setTextureCube(D,0):D.isData3DTexture?P.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?P.setTexture2DArray(D,0):P.setTexture2D(D,0),Ct.unbindTexture()},this.resetState=function(){z=0,O=0,B=null,Ct.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}const wy={type:"change"},rm={type:"start"},TS={type:"end"},Ec=new Rl,Dy=new os,qC=Math.cos(70*Lc.DEG2RAD),mn=new J,$n=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$d=1e-6;class WC extends lb{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ao.ROTATE,MIDDLE:ao.DOLLY,RIGHT:ao.PAN},this.touches={ONE:to.ROTATE,TWO:to.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Ks,this._lastTargetPosition=new J,this._quat=new Ks().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new iy,this._sphericalDelta=new iy,this._scale=1,this._panOffset=new J,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new J,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZC.bind(this),this._onPointerDown=jC.bind(this),this._onPointerUp=KC.bind(this),this._onContextMenu=i2.bind(this),this._onMouseWheel=$C.bind(this),this._onKeyDown=t2.bind(this),this._onTouchStart=e2.bind(this),this._onTouchMove=n2.bind(this),this._onMouseDown=QC.bind(this),this._onMouseMove=JC.bind(this),this._interceptControlDown=a2.bind(this),this._interceptControlUp=s2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wy),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),l<-Math.PI?l+=$n:l>Math.PI&&(l-=$n),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new J(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Ec.origin.copy(this.object.position),Ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ec.direction))<qC?this.object.lookAt(this.target):(Dy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ec.intersectPlane(Dy,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>$d||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$d||this._lastTargetPosition.distanceToSquared(this.target)>$d?(this.dispatchEvent(wy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;mn.copy(l).sub(this.target);let f=mn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new re,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function jC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function ZC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function KC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(TS),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function QC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ao.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case ao.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case ao.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(rm)}function JC(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function $C(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(rm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(TS))}function t2(o){this.enabled!==!1&&this._handleKeyDown(o)}function e2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case to.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case to.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case to.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case to.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(rm)}function n2(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function i2(o){this.enabled!==!1&&o.preventDefault()}function a2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function s2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const r2=[[[-168,65],[-162,70],[-140,70],[-125,71],[-110,69],[-95,69],[-82,65],[-78,53],[-64,60],[-55,52],[-66,44],[-70,42],[-75,35],[-81,25],[-84,30],[-90,29],[-97,26],[-96,19],[-88,21],[-83,10],[-78,8],[-82,9],[-88,13],[-95,16],[-105,20],[-112,29],[-117,32],[-124,40],[-125,49],[-135,58],[-150,60],[-165,55]],[[-52,60],[-42,60],[-20,70],[-18,78],[-32,83],[-56,82],[-70,76],[-56,68]],[[-78,9],[-68,11],[-60,8],[-50,1],[-35,-6],[-38,-14],[-42,-23],[-53,-34],[-65,-43],[-68,-55],[-74,-52],[-73,-40],[-71,-18],[-81,-5],[-79,2]],[[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[5,61],[12,66],[20,70],[30,70],[40,67],[58,69],[60,55],[45,47],[40,42],[29,41],[23,37],[18,40],[12,44],[6,43],[0,38],[-5,36]],[[-6,50],[2,51],[1,55],[-2,58],[-6,57],[-5,54],[-9,52]],[[-17,15],[-16,21],[-10,31],[-5,35],[10,37],[12,33],[25,32],[33,31],[43,12],[51,12],[49,4],[41,-4],[40,-15],[35,-24],[28,-33],[18,-34],[15,-24],[12,-12],[9,4],[2,6],[-8,5],[-14,10]],[[44,-25],[47,-25],[50,-13],[48,-13],[44,-20]],[[26,41],[38,41],[45,47],[60,55],[58,69],[72,72],[102,76],[130,72],[158,70],[178,66],[164,58],[142,55],[136,44],[129,36],[124,40],[120,38],[122,31],[116,23],[108,21],[109,12],[104,10],[100,14],[102,2],[104,2],[98,16],[90,22],[85,19],[77,8],[72,19],[68,24],[57,26],[51,29],[48,29],[59,22],[52,15],[43,13],[35,30],[36,36],[28,36]],[[130,31],[133,34],[139,35],[142,39],[145,44],[141,44],[138,38],[132,34]],[[96,5],[105,-6],[115,-8],[114,-7],[104,-4],[95,5]],[[109,1],[118,5],[118,-3],[110,-3]],[[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[146,-18],[153,-27],[150,-37],[140,-38],[130,-32],[115,-34],[113,-26]],[[167,-46],[172,-42],[178,-37],[175,-36],[170,-43]],[[-180,-72],[-150,-74],[-120,-73],[-90,-72],[-60,-65],[-40,-72],[0,-70],[45,-69],[90,-67],[135,-67],[170,-72],[180,-72],[180,-90],[-180,-90]]];function tp(o,e,i,r){return[(o+180)/360*i,(90-e)/180*r]}function o2(){const i=document.createElement("canvas");i.width=1024,i.height=512;const r=i.getContext("2d");r.fillStyle="#0c131d",r.fillRect(0,0,1024,512),r.strokeStyle="rgba(130, 160, 195, 0.12)",r.lineWidth=1;for(let f=-150;f<=180;f+=30){const[h]=tp(f,0,1024,512);r.beginPath(),r.moveTo(h,0),r.lineTo(h,512),r.stroke()}for(let f=-60;f<=60;f+=30){const[,h]=tp(0,f,1024,512);r.strokeStyle=f===0?"rgba(130, 160, 195, 0.24)":"rgba(130, 160, 195, 0.12)",r.beginPath(),r.moveTo(0,h),r.lineTo(1024,h),r.stroke()}r.fillStyle="#182433",r.strokeStyle="#364d68",r.lineWidth=1.25,r.lineJoin="round";for(const f of r2)r.beginPath(),f.forEach(([h,d],p)=>{const[g,v]=tp(h,d,1024,512);p===0?r.moveTo(g,v):r.lineTo(g,v)}),r.closePath(),r.fill(),r.stroke();const l=new tb(i);return l.colorSpace=hi,l.anisotropy=4,l.needsUpdate=!0,l}const Uy=1.5,bS=.25,AS=30,l2=.25,Ny=18,u2=.08,io=Math.PI/180,RS=[{name:"Plane A",inclinationDeg:52,raanDeg:0,radius:2.15,speed:.16},{name:"Plane B",inclinationDeg:52,raanDeg:120,radius:2.28,speed:.145},{name:"Plane C",inclinationDeg:80,raanDeg:240,radius:2.41,speed:.13}],c2=["Relay","Earth Obs","Nav Sync","Comms","Earth Obs","Relay","Comms","Nav Sync","Weather","Relay","Earth Obs","Comms"],f2=[90,86,96,84,28,86,79,88,85,89,82,87],h2=[84,88,94,82,26,80,76,85,82,86,83,79],Xc=RS.flatMap((o,e)=>Array.from({length:4},(i,r)=>{const l=e*4+r+1,f=`SAT-${String(l).padStart(2,"0")}`,h=r/4*Math.PI*2+e*.45;return{id:f,kind:"satellite",planeIndex:e,planeName:o.name,inclinationDeg:o.inclinationDeg,raanDeg:o.raanDeg,radius:o.radius,speed:o.speed,initialPhase:h,mission:c2[l-1],baseFuel:f2[l-1],baseBattery:h2[l-1]}}));function om(o,e,i,r){const l=o*Math.cos(e),f=o*Math.sin(e),h=-f*Math.sin(i),d=f*Math.cos(i),p=Math.cos(r),g=Math.sin(r);return{x:l*p+d*g,y:h,z:-l*g+d*p}}function d2(o,e,i,r,l){const f=-o*Math.sin(e)*i,h=o*Math.cos(e)*i,d=-h*Math.sin(r),p=h*Math.cos(r),g=Math.cos(l),v=Math.sin(l);return{x:f*g+p*v,y:d,z:-f*v+p*g}}function p2(){const o=Xc.find(x=>x.id==="SAT-07"),e=o.initialPhase+o.speed*Ny,i=om(o.radius,e,o.inclinationDeg*io,o.raanDeg*io),r=1/Math.hypot(i.x,i.y,i.z),l=i.x*r,f=i.y*r,h=i.z*r,d=88,p=d*io,g=Math.asin(-f/Math.sin(p)),v=Math.cos(g),m=Math.sin(g)*Math.cos(p),M=Math.atan2(l*m-h*v,l*v+h*m)/io,A=-.24,C=g-A*Ny;return{id:"DEB-01",kind:"debris",inclinationDeg:d,raanDeg:M,radius:o.radius+u2,speed:A,initialPhase:C,scriptedTarget:"SAT-07"}}const Ic=[p2(),{id:"DEB-02",kind:"debris",inclinationDeg:38,raanDeg:45,radius:2.85,speed:-.12,initialPhase:.4},{id:"DEB-03",kind:"debris",inclinationDeg:66,raanDeg:165,radius:2.98,speed:.11,initialPhase:1.9},{id:"DEB-04",kind:"debris",inclinationDeg:28,raanDeg:280,radius:3.12,speed:-.1,initialPhase:3.1},{id:"DEB-05",kind:"debris",inclinationDeg:86,raanDeg:95,radius:3.25,speed:.095,initialPhase:4.5},{id:"DEB-06",kind:"debris",inclinationDeg:44,raanDeg:210,radius:2.74,speed:-.135,initialPhase:5.4}];function m2(o,e){return Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z)}function Bc(o,e){const i=o.initialPhase+e*o.speed,r=o.inclinationDeg*io,l=o.raanDeg*io;return{position:om(o.radius,i,r,l),velocity:d2(o.radius,i,o.speed,r,l)}}function Ly(o){return Math.max(0,Math.min(100,Math.round(o)))}function g2(o,e={}){const i=e.threshold??bS,r=e.lookAheadSeconds??AS,l=e.stepSeconds??l2,f=[];for(const h of Xc)for(const d of Ic){let p=1/0,g=0;for(let v=0;v<=r+1e-9;v+=l){const m=o+v,S=Bc(h,m).position,M=Bc(d,m).position,A=m2(S,M);A<p&&(p=A,g=v)}p<=i&&f.push({satelliteId:h.id,debrisId:d.id,distance:p,timeToClosestApproach:g,tcaTime:o+g,threshold:i})}return f.sort((h,d)=>h.distance-d.distance),f}function Sl(o,e={}){const i=g2(o,e),r=new Set(i.map(d=>d.satelliteId)),l=new Set(i.map(d=>d.debrisId)),f=Xc.map(d=>{const{position:p,velocity:g}=Bc(d,o),v=Ly(d.baseBattery+Math.sin(o*.12+d.initialPhase)*6),m=Ly(d.baseFuel);return{id:d.id,planeIndex:d.planeIndex,planeName:d.planeName,inclinationDeg:d.inclinationDeg,raanDeg:d.raanDeg,radius:d.radius,speed:d.speed,position:p,velocity:g,fuel:m,battery:v,mission:d.mission,status:r.has(d.id)?"Alert":"Nominal"}}),h=Ic.map(d=>{const{position:p,velocity:g}=Bc(d,o);return{id:d.id,inclinationDeg:d.inclinationDeg,raanDeg:d.raanDeg,radius:d.radius,speed:d.speed,position:p,velocity:g,threatened:l.has(d.id)}});return{simTime:o,threshold:e.threshold??bS,lookAheadSeconds:e.lookAheadSeconds??AS,satellites:f,debris:h,alerts:i}}const Oy=3887465,Py=8171744,zy=14258237,Iy=13884904,_2=16777215,v2=14258237,Tc=9082275,y2=14718528;function By(o,e,i,r,l){const f=Lc.degToRad(e),h=Lc.degToRad(i),d=128,p=[];for(let m=0;m<d;m++){const S=m/d*Math.PI*2,M=om(o,S,f,h);p.push(new J(M.x,M.y,M.z))}const g=new ei().setFromPoints(p),v=new pS({color:r,transparent:!0,opacity:l});return new JT(g,v)}function S2(){const o=new eo,e=[],i=[],r=[],l=new Map,f=new Map,h=new nm(.052,0),d=new am(.038,0),p=new El(.18,12,12),g=new lo({transparent:!0,opacity:0,depthWrite:!1}),v=new im(.095,.115,24),m=new lo({color:Py,side:Li,transparent:!0,opacity:.9}),S=new On(v,m);S.visible=!1,o.add(S);const M=new lo({color:zy,side:Li,transparent:!0,opacity:.9}),A=new On(v,M);A.visible=!1,o.add(A);const C=new On(v,M);C.scale.setScalar(.85),C.visible=!1,o.add(C),RS.forEach(T=>{const F=By(T.radius,T.inclinationDeg,T.raanDeg,Oy,.6);o.add(F),e.push(F)}),Ic.forEach(T=>{const F=By(T.radius,T.inclinationDeg,T.raanDeg,Tc,.16);o.add(F),i.push({id:T.id,line:F})}),Xc.forEach(T=>{const F=new eo,z=new Gp({color:Iy,roughness:.35,metalness:.45}),O=new On(h,z);F.add(O);const B=new On(p,g);B.userData.satelliteId=T.id,F.add(B),o.add(F),r.push(B),l.set(T.id,{config:T,anchor:F,marker:O,material:z})}),Ic.forEach(T=>{const F=new Gp({color:Tc,roughness:.55,metalness:.25}),z=new On(d,F);o.add(z),f.set(T.id,{marker:z,material:F})});let x=null;function y(T){x=T,S.visible=x!==null}function U(T,F){let z=-1,O=null,B=null;for(const N of T.satellites){const R=l.get(N.id);if(!R)continue;const G=N.id===x,rt=N.status==="Alert";G&&(z=N.planeIndex),rt&&!O&&(O=N),R.anchor.position.set(N.position.x,N.position.y,N.position.z),R.marker.rotation.y=T.simTime*.4,R.marker.scale.setScalar(G?1.45:rt?1.25:1),G?(R.material.color.setHex(_2),S.position.copy(R.anchor.position),S.quaternion.copy(F.quaternion)):rt?R.material.color.setHex(v2):R.material.color.setHex(Iy)}e.forEach((N,R)=>{const G=R===z;N.material.color.setHex(G?Py:Oy),N.material.opacity=G?.92:z===-1?.6:.35});for(const N of T.debris){const R=f.get(N.id);R&&(N.threatened&&!B&&(B=N),R.marker.position.set(N.position.x,N.position.y,N.position.z),R.marker.rotation.x=T.simTime*.65,R.marker.rotation.y=T.simTime*.45,R.marker.scale.setScalar(N.threatened?1.45:1),R.material.color.setHex(N.threatened?y2:Tc))}i.forEach(({id:N,line:R})=>{const G=T.debris.find(et=>et.id===N),rt=!!(G!=null&&G.threatened);R.material.color.setHex(rt?zy:Tc),R.material.opacity=rt?.55:.14}),O?(A.visible=!0,A.position.set(O.position.x,O.position.y,O.position.z),A.quaternion.copy(F.quaternion)):A.visible=!1,B?(C.visible=!0,C.position.set(B.position.x,B.position.y,B.position.z),C.quaternion.copy(F.quaternion)):C.visible=!1}function b(){h.dispose(),d.dispose(),p.dispose(),g.dispose(),v.dispose(),m.dispose(),M.dispose(),e.forEach(T=>{T.geometry.dispose(),T.material.dispose()}),i.forEach(({line:T})=>{T.geometry.dispose(),T.material.dispose()}),l.forEach(T=>T.material.dispose()),f.forEach(T=>T.material.dispose())}return{group:o,hitTargets:r,setSelected:y,applySnapshot:U,dispose:b}}function x2({selectedId:o,isPlaying:e,resetToken:i,onSelect:r,onSnapshot:l}){const f=Ke.useRef(null),h=Ke.useRef(null),d=Ke.useRef(e),p=Ke.useRef(0),g=Ke.useRef(-1/0),v=Ke.useRef(r),m=Ke.useRef(l);return Ke.useEffect(()=>{v.current=r},[r]),Ke.useEffect(()=>{m.current=l},[l]),Ke.useEffect(()=>{d.current=e},[e]),Ke.useEffect(()=>{var S;(S=h.current)==null||S.setSelected(o)},[o]),Ke.useEffect(()=>{var S;p.current=0,g.current=-1/0,(S=m.current)==null||S.call(m,Sl(0))},[i]),Ke.useEffect(()=>{const S=f.current;if(!S)return;const M=new jT;M.background=new Ce(461327);const A=S.clientWidth||window.innerWidth,C=S.clientHeight||window.innerHeight,x=new Ei(42,A/C,.1,100),y=A<C;x.position.set(y?5.8:4.6,y?3.3:2.7,y?6.4:5);const U=new YC({antialias:!0,powerPreference:"high-performance"});U.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),U.setSize(A,C),U.toneMapping=qy,U.toneMappingExposure=1.05,S.appendChild(U.domElement);const b=new WC(x,U.domElement);b.enableDamping=!0,b.dampingFactor=.06,b.enablePan=!1,b.rotateSpeed=.6,b.zoomSpeed=.85,b.minDistance=2.6,b.maxDistance=12;const T=new sb(9413822,.85);M.add(T);const F=new ty(15791352,1.85);F.position.set(6,4,5),M.add(F);const z=new ty(6258590,.65);z.position.set(-5,-2,-5),M.add(z);const O=260,B=new Float32Array(O*3);for(let It=0;It<O;It++){const H=24+Math.random()*18,De=Math.random()*Math.PI*2,Kt=Math.acos(2*Math.random()-1);B[It*3]=H*Math.sin(Kt)*Math.cos(De),B[It*3+1]=H*Math.cos(Kt),B[It*3+2]=H*Math.sin(Kt)*Math.sin(De)}const N=new ei;N.setAttribute("position",new Ii(B,3));const R=new mS({color:8097443,size:.06,sizeAttenuation:!0,transparent:!0,opacity:.5}),G=new $T(N,R);M.add(G);const rt=o2(),et=new El(Uy,64,48),dt=new Gp({map:rt,roughness:.9,metalness:.05}),ct=new On(et,dt);ct.rotation.z=Lc.degToRad(23.4),M.add(ct);const Y=new El(Uy*1.004,48,32),st=new lo({color:4547458,wireframe:!1,transparent:!0,opacity:.06,depthWrite:!1}),Q=new On(Y,st);ct.add(Q);const vt=S2();h.current=vt,M.add(vt.group);const St=new ob,Ft=new re;let te=0,pe=0;function L(It){const H=U.domElement.getBoundingClientRect();Ft.x=(It.clientX-H.left)/H.width*2-1,Ft.y=-((It.clientY-H.top)/H.height)*2+1}function j(It){L(It),St.setFromCamera(Ft,x);const H=St.intersectObjects(vt.hitTargets,!1);return H.length>0?H[0].object.userData.satelliteId:null}function pt(It){te=It.clientX,pe=It.clientY}function lt(It){var De;Math.hypot(It.clientX-te,It.clientY-pe)>6||(De=v.current)==null||De.call(v,j(It))}function Et(It){if(It.pointerType==="touch")return;const H=j(It);U.domElement.style.cursor=H?"pointer":"grab"}U.domElement.style.cursor="grab",U.domElement.addEventListener("pointerdown",pt),U.domElement.addEventListener("pointerup",lt),U.domElement.addEventListener("pointermove",Et);const Vt=new ResizeObserver(It=>{const H=It[0];if(!H)return;const De=H.contentRect.width,Kt=H.contentRect.height;De===0||Kt===0||(x.aspect=De/Kt,x.updateProjectionMatrix(),U.setSize(De,Kt))});Vt.observe(S);let At=0,Tt=performance.now();function Pt(It){var Qt;At=requestAnimationFrame(Pt);const H=Math.min((It-Tt)/1e3,.1);Tt=It,d.current&&(p.current+=H);const De=p.current,Kt=Sl(De);ct.rotation.y=De*.035,vt.applySnapshot(Kt,x),It-g.current>=100&&(g.current=It,(Qt=m.current)==null||Qt.call(m,Kt)),b.update(),U.render(M,x)}return At=requestAnimationFrame(Pt),()=>{cancelAnimationFrame(At),Vt.disconnect(),U.domElement.removeEventListener("pointerdown",pt),U.domElement.removeEventListener("pointerup",lt),U.domElement.removeEventListener("pointermove",Et),b.dispose(),vt.dispose(),N.dispose(),R.dispose(),et.dispose(),dt.dispose(),rt.dispose(),Y.dispose(),st.dispose(),U.dispose(),U.domElement.parentNode===S&&S.removeChild(U.domElement),h.current=null}},[]),Ht.jsx("div",{ref:f,className:"scene-container","aria-label":"Interactive 3D Earth and simulated satellite constellation"})}const M2=4,Fy=40,Hy=35,E2=35,T2=[{id:"OBS-01",name:"Coastal Flood Watch",priority:"High",ownerId:"SAT-07",preferredInclinationDeg:52},{id:"OBS-02",name:"Polar Ice Survey",priority:"Medium",ownerId:"SAT-02",preferredInclinationDeg:52},{id:"OBS-03",name:"Thermal Grid Check",priority:"Low",ownerId:"SAT-11",preferredInclinationDeg:80}];function b2(o,e){let i=null;const r=[],l=new Set(e);return{id:o,updateState(f){i=f?{id:f.id,planeName:f.planeName,inclinationDeg:f.inclinationDeg,fuel:f.fuel,battery:f.battery,status:f.status}:null},getOwnState(){return i},getAssignedMissions(){return Array.from(l)},receiveMessage(f){r.push(f)},getInbox(){return r.slice()},evaluateAnnouncement(f){if(!i)return{type:"REJECT",reason:"Own state unavailable"};if(i.status==="Alert")return{type:"REJECT",reason:"Satellite currently threatened"};const h=i.fuel<Fy,d=i.battery<Hy;if(h||d){const M=[];return h&&M.push(`fuel ${i.fuel}% < ${Fy}%`),d&&M.push(`battery ${i.battery}% < ${Hy}%`),{type:"REJECT",reason:`Low resources (${M.join(", ")})`}}const p=Math.abs(i.inclinationDeg-f.preferredInclinationDeg);if(p>E2)return{type:"REJECT",reason:`Inclination ${i.inclinationDeg}° cannot cover target (${f.preferredInclinationDeg}°)`};const g=l.size,v=Math.max(0,1-p/45),m=.35*(i.fuel/100)+.35*(i.battery/100)+.2*v-.25*g,S=Number(m.toFixed(4));return{type:"BID",score:S,fuel:i.fuel,battery:i.battery,workload:g,coverage:Number(v.toFixed(2)),reason:`Score ${S.toFixed(2)} (fuel ${i.fuel}%, bat ${i.battery}%, load ${g}, cov ${Math.round(v*100)}%)`}},acceptAward(f){l.add(f)},releaseTask(f){l.delete(f)},reset(f){i=null,r.length=0,l.clear(),f.forEach(h=>l.add(h))}}}function Gy(o){return o.map(e=>({...e}))}function A2(o={}){const e=o.timeoutSeconds??M2,i=o.replyIntervalSeconds??.1,r=o.missions??T2;let l=Gy(r);const f=new Map,h=[],d=new Set,p=[];let g=null,v=null,m=0;function S(U){if(!(f.size>0))for(const b of U){const T=l.filter(F=>F.ownerId===b.id).map(F=>F.id);f.set(b.id,b2(b.id,T))}}function M(U){const b={id:++m,...U};if(h.push(b),b.to==="ALL")for(const T of f.values())T.id!==b.from&&T.receiveMessage(b);else f.has(b.to)&&f.get(b.to).receiveMessage(b);return b}function A(U){if(!g)return;const b=g,T=f.get(b.initiatorId),F=b.bids.slice().sort((z,O)=>O.score!==z.score?O.score-z.score:z.from.localeCompare(O.from));if(F.length===0)b.status="NO_BIDDER",b.closedAt=U,b.reason="No eligible bids received before timeout",M({time:U,incidentId:b.incidentId,type:"NO_BIDDER",from:b.initiatorId,to:"ALL",taskId:b.taskId,reason:b.reason});else{const z=F[0];b.status="AWARDED",b.winnerId=z.from,b.winningScore=z.score,b.closedAt=U,b.reason=`Highest bid ${z.score.toFixed(2)} (${z.reason})`,M({time:U,incidentId:b.incidentId,type:"AWARD",from:b.initiatorId,to:z.from,taskId:b.taskId,score:z.score,reason:`Awarded ${b.taskId} to ${z.from} (score ${z.score.toFixed(2)})`});const O=f.get(z.from);O&&O.acceptAward(b.taskId),T&&T.releaseTask(b.taskId);const B=l.find(N=>N.id===b.taskId);B&&(B.ownerId=z.from,B.previousOwnerId=b.initiatorId),M({time:U,incidentId:b.incidentId,type:"CONFIRM",from:z.from,to:b.initiatorId,taskId:b.taskId,reason:`Accepted ${b.taskId} (${b.taskName}, ${b.priority} priority)`})}v={...b,bids:b.bids.slice(),rejections:b.rejections.slice()},g=null}function C(U){S(U.satellites);for(const T of U.satellites){const F=f.get(T.id);F&&F.updateState(T)}const b=U.simTime;if(!g)for(const T of U.alerts){if(T.satelliteId!=="SAT-07")continue;const F=`${T.satelliteId}:${T.debrisId}:${Math.round(T.tcaTime)}`;if(d.has(F))continue;const z=f.get(T.satelliteId),O=z?z.getAssignedMissions():[];if(O.length===0)continue;const B={High:3,Medium:2,Low:1},R=O.map(et=>l.find(dt=>dt.id===et)).filter(Boolean).sort((et,dt)=>(B[dt.priority]??0)-(B[et.priority]??0))[0];if(!R)continue;d.add(F);const G=M({time:b,incidentId:F,type:"ANNOUNCE",from:T.satelliteId,to:"ALL",taskId:R.id,taskName:R.name,priority:R.priority,preferredInclinationDeg:R.preferredInclinationDeg,reason:`Threat ${T.debrisId} (min ${T.distance.toFixed(3)} u, TCA ${T.timeToClosestApproach.toFixed(1)}s); requesting handover`}),rt=Array.from(f.values()).filter(et=>et.id!==T.satelliteId).sort((et,dt)=>et.id.localeCompare(dt.id));g={incidentId:F,initiatorId:T.satelliteId,taskId:R.id,taskName:R.name,priority:R.priority,startedAt:b,deadline:b+e,expectedReplies:rt.length,receivedReplies:0,bids:[],rejections:[],status:"OPEN",winnerId:null,reason:"Awaiting peer bids"},rt.forEach((et,dt)=>{const ct=et.evaluateAnnouncement(G),Y=b+(dt+1)*i;p.push({incidentId:F,deliverAt:Y,from:et.id,to:T.satelliteId,taskId:R.id,decision:ct})});break}if(g){for(let z=p.length-1;z>=0;z--){const O=p[z];if(O.incidentId===g.incidentId&&!(O.deliverAt>b+1e-9))if(p.splice(z,1),g.receivedReplies+=1,O.decision.type==="BID"){const B=M({time:b,incidentId:O.incidentId,type:"BID",from:O.from,to:O.to,taskId:O.taskId,score:O.decision.score,reason:O.decision.reason});g.bids.push(B)}else{const B=M({time:b,incidentId:O.incidentId,type:"REJECT",from:O.from,to:O.to,taskId:O.taskId,reason:O.decision.reason});g.rejections.push(B)}}const T=b>=g.deadline-1e-9;if(g.receivedReplies>=g.expectedReplies||T){for(let z=p.length-1;z>=0;z--)p[z].incidentId===g.incidentId&&p.splice(z,1);A(b)}}return x()}function x(){return{missions:l.map(U=>({...U})),messages:h.slice(),negotiation:g?{...g,bids:g.bids.slice(),rejections:g.rejections.slice()}:v?{...v,bids:v.bids.slice(),rejections:v.rejections.slice()}:null}}function y(){l=Gy(r),h.length=0,d.clear(),p.length=0,g=null,v=null,m=0;for(const[U,b]of f.entries()){const T=l.filter(F=>F.ownerId===U).map(F=>F.id);b.reset(T)}return x()}return{step:C,getState:x,reset:y,agents:f}}function Vy(o){return`${o.x.toFixed(2)}, ${o.y.toFixed(2)}, ${o.z.toFixed(2)}`}function Xy(o){return`T+${o.toFixed(1).padStart(5,"0")}s`}function R2(){const[o,e]=Ke.useState(null),[i,r]=Ke.useState(!0),[l,f]=Ke.useState(0),[h,d]=Ke.useState(()=>typeof window<"u"?window.innerWidth>640:!0),p=Ke.useRef(null);p.current||(p.current=A2());const[g,v]=Ke.useState(()=>Sl(0)),[m,S]=Ke.useState(()=>p.current.step(Sl(0))),M=Ke.useCallback(b=>{v(b);const T=p.current.step(b);S(T)},[]),A=Ke.useCallback(()=>{const b=Sl(0);p.current.reset(),v(b),S(p.current.step(b)),f(T=>T+1)},[]),C=Ke.useMemo(()=>g.satellites.find(b=>b.id===o)??null,[g.satellites,o]),x=Ke.useMemo(()=>C?m.missions.filter(b=>b.ownerId===C.id):[],[m.missions,C]),y=g.alerts[0]??null,U=m.negotiation;return Ht.jsxs("div",{className:"app",children:[Ht.jsx(x2,{selectedId:o,isPlaying:i,resetToken:l,onSelect:e,onSnapshot:M}),Ht.jsxs("header",{className:"hud-top",children:[Ht.jsxs("div",{className:"brand-group",children:[Ht.jsxs("div",{className:"brand",children:[Ht.jsx("h1",{className:"brand-title",children:"ORBITAL"}),Ht.jsx("span",{className:"sim-label",children:"Simulated data"})]}),Ht.jsx("p",{className:"hud-meta",children:"12 satellites · 6 debris · 3 planes"})]}),Ht.jsxs("div",{className:"sim-controls",role:"group","aria-label":"Simulation clock controls",children:[Ht.jsx("span",{className:"sim-clock","aria-label":"Simulation clock",children:Xy(g.simTime)}),Ht.jsx("button",{type:"button",className:"ctrl-btn",onClick:()=>r(b=>!b),children:i?"Pause":"Play"}),Ht.jsx("button",{type:"button",className:"ctrl-btn",onClick:A,children:"Reset"})]})]}),y&&Ht.jsxs("button",{type:"button",className:"alert-banner",onClick:()=>e(y.satelliteId),"aria-live":"polite",children:[Ht.jsx("span",{className:"alert-tag",children:"Distance threshold"}),Ht.jsxs("span",{className:"alert-text",children:[y.satelliteId," / ",y.debrisId," · min"," ",y.distance.toFixed(3)," u (≤ ",y.threshold.toFixed(2)," u) · TCA"," ",y.timeToClosestApproach.toFixed(1),"s"]})]}),Ht.jsxs("aside",{className:`agent-panel ${h?"is-open":"is-collapsed"}`,"aria-label":"Agent negotiation log",children:[Ht.jsxs("div",{className:"agent-panel-header",children:[Ht.jsx("span",{className:"agent-panel-title",children:"Agent log"}),U&&Ht.jsx("span",{className:`neg-status neg-${U.status.toLowerCase()}`,children:U.status==="AWARDED"?`${U.taskId} → ${U.winnerId}`:U.status==="NO_BIDDER"?"No bidder":"Open"}),Ht.jsx("button",{type:"button",className:"ctrl-btn panel-toggle",onClick:()=>d(b=>!b),children:h?"Hide":"Log"})]}),h&&Ht.jsxs(Ht.Fragment,{children:[Ht.jsx("ul",{className:"mission-list","aria-label":"Observation missions",children:m.missions.map(b=>Ht.jsxs("li",{className:"mission-item",children:[Ht.jsx("span",{className:"mission-id",children:b.id}),Ht.jsx("span",{className:"mission-prio",children:b.priority}),Ht.jsx("span",{className:"mission-owner",children:b.previousOwnerId?`${b.previousOwnerId} → ${b.ownerId}`:b.ownerId})]},b.id))}),Ht.jsx("ol",{className:"message-log","aria-live":"polite",children:m.messages.length===0?Ht.jsx("li",{className:"log-empty",children:"No negotiation messages yet"}):m.messages.map(b=>Ht.jsxs("li",{className:"log-item",children:[Ht.jsxs("div",{className:"log-meta",children:[Ht.jsx("span",{className:"log-time",children:Xy(b.time)}),Ht.jsx("span",{className:`log-type type-${b.type.toLowerCase()}`,children:b.type}),Ht.jsxs("span",{className:"log-route",children:[b.from," → ",b.to]})]}),Ht.jsx("p",{className:"log-reason",children:b.reason})]},b.id))}),Ht.jsx("p",{className:"agent-sub",children:"Contract Net · Simulated negotiation"})]})]}),Ht.jsx("footer",{className:"hud-bottom",children:C?Ht.jsxs("section",{className:"sat-readout","aria-live":"polite","aria-label":"Selected satellite state",children:[Ht.jsxs("div",{className:"sat-readout-row",children:[Ht.jsx("span",{className:"sat-id",children:C.id}),Ht.jsx("span",{className:`status-badge ${C.status==="Alert"?"status-alert":"status-nominal"}`,children:C.status}),Ht.jsx("button",{type:"button",className:"sat-close",onClick:()=>e(null),"aria-label":"Clear selection",children:"×"})]}),Ht.jsxs("dl",{className:"sat-grid",children:[Ht.jsxs("div",{children:[Ht.jsx("dt",{children:"Mission"}),Ht.jsx("dd",{children:C.mission})]}),Ht.jsxs("div",{children:[Ht.jsx("dt",{children:"Plane"}),Ht.jsx("dd",{children:C.planeName})]}),Ht.jsxs("div",{children:[Ht.jsx("dt",{children:"Fuel"}),Ht.jsxs("dd",{children:[C.fuel,"%"]})]}),Ht.jsxs("div",{children:[Ht.jsx("dt",{children:"Battery"}),Ht.jsxs("dd",{children:[C.battery,"%"]})]}),x.length>0&&Ht.jsxs("div",{className:"sat-grid-wide",children:[Ht.jsx("dt",{children:"Obs Tasks"}),Ht.jsx("dd",{children:x.map(b=>`${b.id} (${b.priority})`).join(", ")})]}),Ht.jsxs("div",{className:"sat-grid-wide",children:[Ht.jsx("dt",{children:"Position (u)"}),Ht.jsx("dd",{children:Vy(C.position)})]}),Ht.jsxs("div",{className:"sat-grid-wide",children:[Ht.jsx("dt",{children:"Velocity (u/s)"}),Ht.jsx("dd",{children:Vy(C.velocity)})]})]}),Ht.jsx("p",{className:"sat-sub",children:"Simulated state · circular orbit"})]}):Ht.jsx("p",{className:"hud-hint",children:"Drag to rotate · Scroll or pinch to zoom · Tap a satellite"})})]})}_E.createRoot(document.getElementById("root")).render(Ht.jsx(Ke.StrictMode,{children:Ht.jsx(R2,{})}));
