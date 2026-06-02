(function(){const U=document.createElement("link").relList;if(U&&U.supports&&U.supports("modulepreload"))return;for(const B of document.querySelectorAll('link[rel="modulepreload"]'))Ce(B);new MutationObserver(B=>{for(const Q of B)if(Q.type==="childList")for(const de of Q.addedNodes)de.tagName==="LINK"&&de.rel==="modulepreload"&&Ce(de)}).observe(document,{childList:!0,subtree:!0});function v(B){const Q={};return B.integrity&&(Q.integrity=B.integrity),B.referrerPolicy&&(Q.referrerPolicy=B.referrerPolicy),B.crossOrigin==="use-credentials"?Q.credentials="include":B.crossOrigin==="anonymous"?Q.credentials="omit":Q.credentials="same-origin",Q}function Ce(B){if(B.ep)return;B.ep=!0;const Q=v(B);fetch(B.href,Q)}})();var bl={exports:{}},gr={},wl={exports:{}},P={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Su;function Nc(){if(Su)return P;Su=1;var L=Symbol.for("react.element"),U=Symbol.for("react.portal"),v=Symbol.for("react.fragment"),Ce=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),Q=Symbol.for("react.provider"),de=Symbol.for("react.context"),ce=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),we=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),ee=Symbol.iterator;function J(d){return d===null||typeof d!="object"?null:(d=ee&&d[ee]||d["@@iterator"],typeof d=="function"?d:null)}var Ue={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ve=Object.assign,Z={};function H(d,g,I){this.props=d,this.context=g,this.refs=Z,this.updater=I||Ue}H.prototype.isReactComponent={},H.prototype.setState=function(d,g){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,g,"setState")},H.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function gn(){}gn.prototype=H.prototype;function sn(d,g,I){this.props=d,this.context=g,this.refs=Z,this.updater=I||Ue}var Ze=sn.prototype=new gn;Ze.constructor=sn,Ve(Ze,H.prototype),Ze.isPureReactComponent=!0;var ye=Array.isArray,Ye=Object.prototype.hasOwnProperty,je={current:null},Ne={key:!0,ref:!0,__self:!0,__source:!0};function He(d,g,I){var _,M={},q=null,W=null;if(g!=null)for(_ in g.ref!==void 0&&(W=g.ref),g.key!==void 0&&(q=""+g.key),g)Ye.call(g,_)&&!Ne.hasOwnProperty(_)&&(M[_]=g[_]);var D=arguments.length-2;if(D===1)M.children=I;else if(1<D){for(var Y=Array(D),qe=0;qe<D;qe++)Y[qe]=arguments[qe+2];M.children=Y}if(d&&d.defaultProps)for(_ in D=d.defaultProps,D)M[_]===void 0&&(M[_]=D[_]);return{$$typeof:L,type:d,key:q,ref:W,props:M,_owner:je.current}}function En(d,g){return{$$typeof:L,type:d.type,key:g,ref:d.ref,props:d.props,_owner:d._owner}}function hn(d){return typeof d=="object"&&d!==null&&d.$$typeof===L}function $n(d){var g={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(I){return g[I]})}var un=/\/+/g;function Me(d,g){return typeof d=="object"&&d!==null&&d.key!=null?$n(""+d.key):g.toString(36)}function Xe(d,g,I,_,M){var q=typeof d;(q==="undefined"||q==="boolean")&&(d=null);var W=!1;if(d===null)W=!0;else switch(q){case"string":case"number":W=!0;break;case"object":switch(d.$$typeof){case L:case U:W=!0}}if(W)return W=d,M=M(W),d=_===""?"."+Me(W,0):_,ye(M)?(I="",d!=null&&(I=d.replace(un,"$&/")+"/"),Xe(M,g,I,"",function(qe){return qe})):M!=null&&(hn(M)&&(M=En(M,I+(!M.key||W&&W.key===M.key?"":(""+M.key).replace(un,"$&/")+"/")+d)),g.push(M)),1;if(W=0,_=_===""?".":_+":",ye(d))for(var D=0;D<d.length;D++){q=d[D];var Y=_+Me(q,D);W+=Xe(q,g,I,Y,M)}else if(Y=J(d),typeof Y=="function")for(d=Y.call(d),D=0;!(q=d.next()).done;)q=q.value,Y=_+Me(q,D++),W+=Xe(q,g,I,Y,M);else if(q==="object")throw g=String(d),Error("Objects are not valid as a React child (found: "+(g==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":g)+"). If you meant to render a collection of children, use an array instead.");return W}function dn(d,g,I){if(d==null)return d;var _=[],M=0;return Xe(d,_,"","",function(q){return g.call(I,q,M++)}),_}function Re(d){if(d._status===-1){var g=d._result;g=g(),g.then(function(I){(d._status===0||d._status===-1)&&(d._status=1,d._result=I)},function(I){(d._status===0||d._status===-1)&&(d._status=2,d._result=I)}),d._status===-1&&(d._status=0,d._result=g)}if(d._status===1)return d._result.default;throw d._result}var re={current:null},x={transition:null},R={ReactCurrentDispatcher:re,ReactCurrentBatchConfig:x,ReactCurrentOwner:je};function w(){throw Error("act(...) is not supported in production builds of React.")}return P.Children={map:dn,forEach:function(d,g,I){dn(d,function(){g.apply(this,arguments)},I)},count:function(d){var g=0;return dn(d,function(){g++}),g},toArray:function(d){return dn(d,function(g){return g})||[]},only:function(d){if(!hn(d))throw Error("React.Children.only expected to receive a single React element child.");return d}},P.Component=H,P.Fragment=v,P.Profiler=B,P.PureComponent=sn,P.StrictMode=Ce,P.Suspense=V,P.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=R,P.act=w,P.cloneElement=function(d,g,I){if(d==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+d+".");var _=Ve({},d.props),M=d.key,q=d.ref,W=d._owner;if(g!=null){if(g.ref!==void 0&&(q=g.ref,W=je.current),g.key!==void 0&&(M=""+g.key),d.type&&d.type.defaultProps)var D=d.type.defaultProps;for(Y in g)Ye.call(g,Y)&&!Ne.hasOwnProperty(Y)&&(_[Y]=g[Y]===void 0&&D!==void 0?D[Y]:g[Y])}var Y=arguments.length-2;if(Y===1)_.children=I;else if(1<Y){D=Array(Y);for(var qe=0;qe<Y;qe++)D[qe]=arguments[qe+2];_.children=D}return{$$typeof:L,type:d.type,key:M,ref:q,props:_,_owner:W}},P.createContext=function(d){return d={$$typeof:de,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},d.Provider={$$typeof:Q,_context:d},d.Consumer=d},P.createElement=He,P.createFactory=function(d){var g=He.bind(null,d);return g.type=d,g},P.createRef=function(){return{current:null}},P.forwardRef=function(d){return{$$typeof:ce,render:d}},P.isValidElement=hn,P.lazy=function(d){return{$$typeof:he,_payload:{_status:-1,_result:d},_init:Re}},P.memo=function(d,g){return{$$typeof:we,type:d,compare:g===void 0?null:g}},P.startTransition=function(d){var g=x.transition;x.transition={};try{d()}finally{x.transition=g}},P.unstable_act=w,P.useCallback=function(d,g){return re.current.useCallback(d,g)},P.useContext=function(d){return re.current.useContext(d)},P.useDebugValue=function(){},P.useDeferredValue=function(d){return re.current.useDeferredValue(d)},P.useEffect=function(d,g){return re.current.useEffect(d,g)},P.useId=function(){return re.current.useId()},P.useImperativeHandle=function(d,g,I){return re.current.useImperativeHandle(d,g,I)},P.useInsertionEffect=function(d,g){return re.current.useInsertionEffect(d,g)},P.useLayoutEffect=function(d,g){return re.current.useLayoutEffect(d,g)},P.useMemo=function(d,g){return re.current.useMemo(d,g)},P.useReducer=function(d,g,I){return re.current.useReducer(d,g,I)},P.useRef=function(d){return re.current.useRef(d)},P.useState=function(d){return re.current.useState(d)},P.useSyncExternalStore=function(d,g,I){return re.current.useSyncExternalStore(d,g,I)},P.useTransition=function(){return re.current.useTransition()},P.version="18.3.1",P}var bu;function Tu(){return bu||(bu=1,wl.exports=Nc()),wl.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wu;function Rc(){if(wu)return gr;wu=1;var L=Tu(),U=Symbol.for("react.element"),v=Symbol.for("react.fragment"),Ce=Object.prototype.hasOwnProperty,B=L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Q={key:!0,ref:!0,__self:!0,__source:!0};function de(ce,V,we){var he,ee={},J=null,Ue=null;we!==void 0&&(J=""+we),V.key!==void 0&&(J=""+V.key),V.ref!==void 0&&(Ue=V.ref);for(he in V)Ce.call(V,he)&&!Q.hasOwnProperty(he)&&(ee[he]=V[he]);if(ce&&ce.defaultProps)for(he in V=ce.defaultProps,V)ee[he]===void 0&&(ee[he]=V[he]);return{$$typeof:U,type:ce,key:J,ref:Ue,props:ee,_owner:B.current}}return gr.Fragment=v,gr.jsx=de,gr.jsxs=de,gr}var ju;function Tc(){return ju||(ju=1,bl.exports=Rc()),bl.exports}var Lu=Tc(),Ci={},jl={exports:{}},Oe={},zl={exports:{}},El={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zu;function Lc(){return zu||(zu=1,(function(L){function U(x,R){var w=x.length;x.push(R);e:for(;0<w;){var d=w-1>>>1,g=x[d];if(0<B(g,R))x[d]=R,x[w]=g,w=d;else break e}}function v(x){return x.length===0?null:x[0]}function Ce(x){if(x.length===0)return null;var R=x[0],w=x.pop();if(w!==R){x[0]=w;e:for(var d=0,g=x.length,I=g>>>1;d<I;){var _=2*(d+1)-1,M=x[_],q=_+1,W=x[q];if(0>B(M,w))q<g&&0>B(W,M)?(x[d]=W,x[q]=w,d=q):(x[d]=M,x[_]=w,d=_);else if(q<g&&0>B(W,w))x[d]=W,x[q]=w,d=q;else break e}}return R}function B(x,R){var w=x.sortIndex-R.sortIndex;return w!==0?w:x.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var Q=performance;L.unstable_now=function(){return Q.now()}}else{var de=Date,ce=de.now();L.unstable_now=function(){return de.now()-ce}}var V=[],we=[],he=1,ee=null,J=3,Ue=!1,Ve=!1,Z=!1,H=typeof setTimeout=="function"?setTimeout:null,gn=typeof clearTimeout=="function"?clearTimeout:null,sn=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ze(x){for(var R=v(we);R!==null;){if(R.callback===null)Ce(we);else if(R.startTime<=x)Ce(we),R.sortIndex=R.expirationTime,U(V,R);else break;R=v(we)}}function ye(x){if(Z=!1,Ze(x),!Ve)if(v(V)!==null)Ve=!0,Re(Ye);else{var R=v(we);R!==null&&re(ye,R.startTime-x)}}function Ye(x,R){Ve=!1,Z&&(Z=!1,gn(He),He=-1),Ue=!0;var w=J;try{for(Ze(R),ee=v(V);ee!==null&&(!(ee.expirationTime>R)||x&&!$n());){var d=ee.callback;if(typeof d=="function"){ee.callback=null,J=ee.priorityLevel;var g=d(ee.expirationTime<=R);R=L.unstable_now(),typeof g=="function"?ee.callback=g:ee===v(V)&&Ce(V),Ze(R)}else Ce(V);ee=v(V)}if(ee!==null)var I=!0;else{var _=v(we);_!==null&&re(ye,_.startTime-R),I=!1}return I}finally{ee=null,J=w,Ue=!1}}var je=!1,Ne=null,He=-1,En=5,hn=-1;function $n(){return!(L.unstable_now()-hn<En)}function un(){if(Ne!==null){var x=L.unstable_now();hn=x;var R=!0;try{R=Ne(!0,x)}finally{R?Me():(je=!1,Ne=null)}}else je=!1}var Me;if(typeof sn=="function")Me=function(){sn(un)};else if(typeof MessageChannel<"u"){var Xe=new MessageChannel,dn=Xe.port2;Xe.port1.onmessage=un,Me=function(){dn.postMessage(null)}}else Me=function(){H(un,0)};function Re(x){Ne=x,je||(je=!0,Me())}function re(x,R){He=H(function(){x(L.unstable_now())},R)}L.unstable_IdlePriority=5,L.unstable_ImmediatePriority=1,L.unstable_LowPriority=4,L.unstable_NormalPriority=3,L.unstable_Profiling=null,L.unstable_UserBlockingPriority=2,L.unstable_cancelCallback=function(x){x.callback=null},L.unstable_continueExecution=function(){Ve||Ue||(Ve=!0,Re(Ye))},L.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):En=0<x?Math.floor(1e3/x):5},L.unstable_getCurrentPriorityLevel=function(){return J},L.unstable_getFirstCallbackNode=function(){return v(V)},L.unstable_next=function(x){switch(J){case 1:case 2:case 3:var R=3;break;default:R=J}var w=J;J=R;try{return x()}finally{J=w}},L.unstable_pauseExecution=function(){},L.unstable_requestPaint=function(){},L.unstable_runWithPriority=function(x,R){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var w=J;J=x;try{return R()}finally{J=w}},L.unstable_scheduleCallback=function(x,R,w){var d=L.unstable_now();switch(typeof w=="object"&&w!==null?(w=w.delay,w=typeof w=="number"&&0<w?d+w:d):w=d,x){case 1:var g=-1;break;case 2:g=250;break;case 5:g=1073741823;break;case 4:g=1e4;break;default:g=5e3}return g=w+g,x={id:he++,callback:R,priorityLevel:x,startTime:w,expirationTime:g,sortIndex:-1},w>d?(x.sortIndex=w,U(we,x),v(V)===null&&x===v(we)&&(Z?(gn(He),He=-1):Z=!0,re(ye,w-d))):(x.sortIndex=g,U(V,x),Ve||Ue||(Ve=!0,Re(Ye))),x},L.unstable_shouldYield=$n,L.unstable_wrapCallback=function(x){var R=J;return function(){var w=J;J=R;try{return x.apply(this,arguments)}finally{J=w}}}})(El)),El}var Eu;function Ic(){return Eu||(Eu=1,zl.exports=Lc()),zl.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cu;function Pc(){if(Cu)return Oe;Cu=1;var L=Tu(),U=Ic();function v(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ce=new Set,B={};function Q(e,n){de(e,n),de(e+"Capture",n)}function de(e,n){for(B[e]=n,e=0;e<n.length;e++)Ce.add(n[e])}var ce=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),V=Object.prototype.hasOwnProperty,we=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,he={},ee={};function J(e){return V.call(ee,e)?!0:V.call(he,e)?!1:we.test(e)?ee[e]=!0:(he[e]=!0,!1)}function Ue(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ve(e,n,t,r){if(n===null||typeof n>"u"||Ue(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Z(e,n,t,r,i,o,l){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=o,this.removeEmptyString=l}var H={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){H[e]=new Z(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];H[n]=new Z(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){H[e]=new Z(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){H[e]=new Z(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){H[e]=new Z(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){H[e]=new Z(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){H[e]=new Z(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){H[e]=new Z(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){H[e]=new Z(e,5,!1,e.toLowerCase(),null,!1,!1)});var gn=/[\-:]([a-z])/g;function sn(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(gn,sn);H[n]=new Z(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(gn,sn);H[n]=new Z(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(gn,sn);H[n]=new Z(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){H[e]=new Z(e,1,!1,e.toLowerCase(),null,!1,!1)}),H.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){H[e]=new Z(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ze(e,n,t,r){var i=H.hasOwnProperty(n)?H[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Ve(n,t,i,r)&&(t=null),r||i===null?J(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var ye=L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ye=Symbol.for("react.element"),je=Symbol.for("react.portal"),Ne=Symbol.for("react.fragment"),He=Symbol.for("react.strict_mode"),En=Symbol.for("react.profiler"),hn=Symbol.for("react.provider"),$n=Symbol.for("react.context"),un=Symbol.for("react.forward_ref"),Me=Symbol.for("react.suspense"),Xe=Symbol.for("react.suspense_list"),dn=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),re=Symbol.for("react.offscreen"),x=Symbol.iterator;function R(e){return e===null||typeof e!="object"?null:(e=x&&e[x]||e["@@iterator"],typeof e=="function"?e:null)}var w=Object.assign,d;function g(e){if(d===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);d=n&&n[1]||""}return`
`+d+e}var I=!1;function _(e,n){if(!e||I)return"";I=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(f){var r=f}Reflect.construct(e,[],n)}else{try{n.call()}catch(f){r=f}e.call(n.prototype)}else{try{throw Error()}catch(f){r=f}e()}}catch(f){if(f&&r&&typeof f.stack=="string"){for(var i=f.stack.split(`
`),o=r.stack.split(`
`),l=i.length-1,a=o.length-1;1<=l&&0<=a&&i[l]!==o[a];)a--;for(;1<=l&&0<=a;l--,a--)if(i[l]!==o[a]){if(l!==1||a!==1)do if(l--,a--,0>a||i[l]!==o[a]){var s=`
`+i[l].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=l&&0<=a);break}}}finally{I=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?g(e):""}function M(e){switch(e.tag){case 5:return g(e.type);case 16:return g("Lazy");case 13:return g("Suspense");case 19:return g("SuspenseList");case 0:case 2:case 15:return e=_(e.type,!1),e;case 11:return e=_(e.type.render,!1),e;case 1:return e=_(e.type,!0),e;default:return""}}function q(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ne:return"Fragment";case je:return"Portal";case En:return"Profiler";case He:return"StrictMode";case Me:return"Suspense";case Xe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case $n:return(e.displayName||"Context")+".Consumer";case hn:return(e._context.displayName||"Context")+".Provider";case un:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case dn:return n=e.displayName||null,n!==null?n:q(e.type)||"Memo";case Re:n=e._payload,e=e._init;try{return q(e(n))}catch{}}return null}function W(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return q(n);case 8:return n===He?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function D(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Y(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function qe(e){var n=Y(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,o=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(l){r=""+l,o.call(this,l)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function hr(e){e._valueTracker||(e._valueTracker=qe(e))}function Cl(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Y(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function yr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ni(e,n){var t=n.checked;return w({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Nl(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=D(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Rl(e,n){n=n.checked,n!=null&&Ze(e,"checked",n,!1)}function Ri(e,n){Rl(e,n);var t=D(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Ti(e,n.type,t):n.hasOwnProperty("defaultValue")&&Ti(e,n.type,D(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Tl(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Ti(e,n,t){(n!=="number"||yr(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Lt=Array.isArray;function lt(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+D(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function Li(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(v(91));return w({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ll(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(v(92));if(Lt(t)){if(1<t.length)throw Error(v(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:D(t)}}function Il(e,n){var t=D(n.value),r=D(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Pl(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function _l(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ii(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?_l(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var kr,Ol=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(kr=kr||document.createElement("div"),kr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=kr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function It(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Pt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Iu=["Webkit","ms","Moz","O"];Object.keys(Pt).forEach(function(e){Iu.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Pt[n]=Pt[e]})});function Ml(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Pt.hasOwnProperty(e)&&Pt[e]?(""+n).trim():n+"px"}function ql(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=Ml(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var Pu=w({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Pi(e,n){if(n){if(Pu[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(v(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(v(61))}if(n.style!=null&&typeof n.style!="object")throw Error(v(62))}}function _i(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Oi=null;function Mi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qi=null,at=null,st=null;function Al(e){if(e=nr(e)){if(typeof qi!="function")throw Error(v(280));var n=e.stateNode;n&&(n=Ur(n),qi(e.stateNode,e.type,n))}}function Bl(e){at?st?st.push(e):st=[e]:at=e}function Dl(){if(at){var e=at,n=st;if(st=at=null,Al(e),n)for(e=0;e<n.length;e++)Al(n[e])}}function Fl(e,n){return e(n)}function Ul(){}var Ai=!1;function Vl(e,n,t){if(Ai)return e(n,t);Ai=!0;try{return Fl(e,n,t)}finally{Ai=!1,(at!==null||st!==null)&&(Ul(),Dl())}}function _t(e,n){var t=e.stateNode;if(t===null)return null;var r=Ur(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(v(231,n,typeof t));return t}var Bi=!1;if(ce)try{var Ot={};Object.defineProperty(Ot,"passive",{get:function(){Bi=!0}}),window.addEventListener("test",Ot,Ot),window.removeEventListener("test",Ot,Ot)}catch{Bi=!1}function _u(e,n,t,r,i,o,l,a,s){var f=Array.prototype.slice.call(arguments,3);try{n.apply(t,f)}catch(h){this.onError(h)}}var Mt=!1,xr=null,Sr=!1,Di=null,Ou={onError:function(e){Mt=!0,xr=e}};function Mu(e,n,t,r,i,o,l,a,s){Mt=!1,xr=null,_u.apply(Ou,arguments)}function qu(e,n,t,r,i,o,l,a,s){if(Mu.apply(this,arguments),Mt){if(Mt){var f=xr;Mt=!1,xr=null}else throw Error(v(198));Sr||(Sr=!0,Di=f)}}function Qn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function Hl(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Wl(e){if(Qn(e)!==e)throw Error(v(188))}function Au(e){var n=e.alternate;if(!n){if(n=Qn(e),n===null)throw Error(v(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===t)return Wl(i),e;if(o===r)return Wl(i),n;o=o.sibling}throw Error(v(188))}if(t.return!==r.return)t=i,r=o;else{for(var l=!1,a=i.child;a;){if(a===t){l=!0,t=i,r=o;break}if(a===r){l=!0,r=i,t=o;break}a=a.sibling}if(!l){for(a=o.child;a;){if(a===t){l=!0,t=o,r=i;break}if(a===r){l=!0,r=o,t=i;break}a=a.sibling}if(!l)throw Error(v(189))}}if(t.alternate!==r)throw Error(v(190))}if(t.tag!==3)throw Error(v(188));return t.stateNode.current===t?e:n}function $l(e){return e=Au(e),e!==null?Ql(e):null}function Ql(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ql(e);if(n!==null)return n;e=e.sibling}return null}var Kl=U.unstable_scheduleCallback,Gl=U.unstable_cancelCallback,Bu=U.unstable_shouldYield,Du=U.unstable_requestPaint,oe=U.unstable_now,Fu=U.unstable_getCurrentPriorityLevel,Fi=U.unstable_ImmediatePriority,Jl=U.unstable_UserBlockingPriority,br=U.unstable_NormalPriority,Uu=U.unstable_LowPriority,Zl=U.unstable_IdlePriority,wr=null,cn=null;function Vu(e){if(cn&&typeof cn.onCommitFiberRoot=="function")try{cn.onCommitFiberRoot(wr,e,void 0,(e.current.flags&128)===128)}catch{}}var en=Math.clz32?Math.clz32:$u,Hu=Math.log,Wu=Math.LN2;function $u(e){return e>>>=0,e===0?32:31-(Hu(e)/Wu|0)|0}var jr=64,zr=4194304;function qt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Er(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,l=t&268435455;if(l!==0){var a=l&~i;a!==0?r=qt(a):(o&=l,o!==0&&(r=qt(o)))}else l=t&~i,l!==0?r=qt(l):o!==0&&(r=qt(o));if(r===0)return 0;if(n!==0&&n!==r&&(n&i)===0&&(i=r&-r,o=n&-n,i>=o||i===16&&(o&4194240)!==0))return n;if((r&4)!==0&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-en(n),i=1<<t,r|=e[t],n&=~i;return r}function Qu(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ku(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var l=31-en(o),a=1<<l,s=i[l];s===-1?((a&t)===0||(a&r)!==0)&&(i[l]=Qu(a,n)):s<=n&&(e.expiredLanes|=a),o&=~a}}function Ui(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Yl(){var e=jr;return jr<<=1,(jr&4194240)===0&&(jr=64),e}function Vi(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function At(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-en(n),e[n]=t}function Gu(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-en(t),o=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~o}}function Hi(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-en(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var F=0;function Xl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ea,Wi,na,ta,ra,$i=!1,Cr=[],Cn=null,Nn=null,Rn=null,Bt=new Map,Dt=new Map,Tn=[],Ju="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ia(e,n){switch(e){case"focusin":case"focusout":Cn=null;break;case"dragenter":case"dragleave":Nn=null;break;case"mouseover":case"mouseout":Rn=null;break;case"pointerover":case"pointerout":Bt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dt.delete(n.pointerId)}}function Ft(e,n,t,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},n!==null&&(n=nr(n),n!==null&&Wi(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function Zu(e,n,t,r,i){switch(n){case"focusin":return Cn=Ft(Cn,e,n,t,r,i),!0;case"dragenter":return Nn=Ft(Nn,e,n,t,r,i),!0;case"mouseover":return Rn=Ft(Rn,e,n,t,r,i),!0;case"pointerover":var o=i.pointerId;return Bt.set(o,Ft(Bt.get(o)||null,e,n,t,r,i)),!0;case"gotpointercapture":return o=i.pointerId,Dt.set(o,Ft(Dt.get(o)||null,e,n,t,r,i)),!0}return!1}function oa(e){var n=Kn(e.target);if(n!==null){var t=Qn(n);if(t!==null){if(n=t.tag,n===13){if(n=Hl(t),n!==null){e.blockedOn=n,ra(e.priority,function(){na(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Nr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Ki(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Oi=r,t.target.dispatchEvent(r),Oi=null}else return n=nr(t),n!==null&&Wi(n),e.blockedOn=t,!1;n.shift()}return!0}function la(e,n,t){Nr(e)&&t.delete(n)}function Yu(){$i=!1,Cn!==null&&Nr(Cn)&&(Cn=null),Nn!==null&&Nr(Nn)&&(Nn=null),Rn!==null&&Nr(Rn)&&(Rn=null),Bt.forEach(la),Dt.forEach(la)}function Ut(e,n){e.blockedOn===n&&(e.blockedOn=null,$i||($i=!0,U.unstable_scheduleCallback(U.unstable_NormalPriority,Yu)))}function Vt(e){function n(i){return Ut(i,e)}if(0<Cr.length){Ut(Cr[0],e);for(var t=1;t<Cr.length;t++){var r=Cr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Cn!==null&&Ut(Cn,e),Nn!==null&&Ut(Nn,e),Rn!==null&&Ut(Rn,e),Bt.forEach(n),Dt.forEach(n),t=0;t<Tn.length;t++)r=Tn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Tn.length&&(t=Tn[0],t.blockedOn===null);)oa(t),t.blockedOn===null&&Tn.shift()}var ut=ye.ReactCurrentBatchConfig,Rr=!0;function Xu(e,n,t,r){var i=F,o=ut.transition;ut.transition=null;try{F=1,Qi(e,n,t,r)}finally{F=i,ut.transition=o}}function ed(e,n,t,r){var i=F,o=ut.transition;ut.transition=null;try{F=4,Qi(e,n,t,r)}finally{F=i,ut.transition=o}}function Qi(e,n,t,r){if(Rr){var i=Ki(e,n,t,r);if(i===null)po(e,n,r,Tr,t),ia(e,r);else if(Zu(i,e,n,t,r))r.stopPropagation();else if(ia(e,r),n&4&&-1<Ju.indexOf(e)){for(;i!==null;){var o=nr(i);if(o!==null&&ea(o),o=Ki(e,n,t,r),o===null&&po(e,n,r,Tr,t),o===i)break;i=o}i!==null&&r.stopPropagation()}else po(e,n,r,null,t)}}var Tr=null;function Ki(e,n,t,r){if(Tr=null,e=Mi(r),e=Kn(e),e!==null)if(n=Qn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Hl(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Tr=e,null}function aa(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Fu()){case Fi:return 1;case Jl:return 4;case br:case Uu:return 16;case Zl:return 536870912;default:return 16}default:return 16}}var Ln=null,Gi=null,Lr=null;function sa(){if(Lr)return Lr;var e,n=Gi,t=n.length,r,i="value"in Ln?Ln.value:Ln.textContent,o=i.length;for(e=0;e<t&&n[e]===i[e];e++);var l=t-e;for(r=1;r<=l&&n[t-r]===i[o-r];r++);return Lr=i.slice(e,1<r?1-r:void 0)}function Ir(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Pr(){return!0}function ua(){return!1}function Ae(e){function n(t,r,i,o,l){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(t=e[a],this[a]=t?t(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Pr:ua,this.isPropagationStopped=ua,this}return w(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Pr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Pr)},persist:function(){},isPersistent:Pr}),n}var dt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ji=Ae(dt),Ht=w({},dt,{view:0,detail:0}),nd=Ae(Ht),Zi,Yi,Wt,_r=w({},Ht,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:eo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Wt&&(Wt&&e.type==="mousemove"?(Zi=e.screenX-Wt.screenX,Yi=e.screenY-Wt.screenY):Yi=Zi=0,Wt=e),Zi)},movementY:function(e){return"movementY"in e?e.movementY:Yi}}),da=Ae(_r),td=w({},_r,{dataTransfer:0}),rd=Ae(td),id=w({},Ht,{relatedTarget:0}),Xi=Ae(id),od=w({},dt,{animationName:0,elapsedTime:0,pseudoElement:0}),ld=Ae(od),ad=w({},dt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sd=Ae(ad),ud=w({},dt,{data:0}),ca=Ae(ud),dd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fd(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=pd[e])?!!n[e]:!1}function eo(){return fd}var vd=w({},Ht,{key:function(e){if(e.key){var n=dd[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ir(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:eo,charCode:function(e){return e.type==="keypress"?Ir(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ir(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),md=Ae(vd),gd=w({},_r,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pa=Ae(gd),hd=w({},Ht,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:eo}),yd=Ae(hd),kd=w({},dt,{propertyName:0,elapsedTime:0,pseudoElement:0}),xd=Ae(kd),Sd=w({},_r,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),bd=Ae(Sd),wd=[9,13,27,32],no=ce&&"CompositionEvent"in window,$t=null;ce&&"documentMode"in document&&($t=document.documentMode);var jd=ce&&"TextEvent"in window&&!$t,fa=ce&&(!no||$t&&8<$t&&11>=$t),va=" ",ma=!1;function ga(e,n){switch(e){case"keyup":return wd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ha(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ct=!1;function zd(e,n){switch(e){case"compositionend":return ha(n);case"keypress":return n.which!==32?null:(ma=!0,va);case"textInput":return e=n.data,e===va&&ma?null:e;default:return null}}function Ed(e,n){if(ct)return e==="compositionend"||!no&&ga(e,n)?(e=sa(),Lr=Gi=Ln=null,ct=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return fa&&n.locale!=="ko"?null:n.data;default:return null}}var Cd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ya(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Cd[e.type]:n==="textarea"}function ka(e,n,t,r){Bl(r),n=Br(n,"onChange"),0<n.length&&(t=new Ji("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Qt=null,Kt=null;function Nd(e){qa(e,0)}function Or(e){var n=gt(e);if(Cl(n))return e}function Rd(e,n){if(e==="change")return n}var xa=!1;if(ce){var to;if(ce){var ro="oninput"in document;if(!ro){var Sa=document.createElement("div");Sa.setAttribute("oninput","return;"),ro=typeof Sa.oninput=="function"}to=ro}else to=!1;xa=to&&(!document.documentMode||9<document.documentMode)}function ba(){Qt&&(Qt.detachEvent("onpropertychange",wa),Kt=Qt=null)}function wa(e){if(e.propertyName==="value"&&Or(Kt)){var n=[];ka(n,Kt,e,Mi(e)),Vl(Nd,n)}}function Td(e,n,t){e==="focusin"?(ba(),Qt=n,Kt=t,Qt.attachEvent("onpropertychange",wa)):e==="focusout"&&ba()}function Ld(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Or(Kt)}function Id(e,n){if(e==="click")return Or(n)}function Pd(e,n){if(e==="input"||e==="change")return Or(n)}function _d(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var nn=typeof Object.is=="function"?Object.is:_d;function Gt(e,n){if(nn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!V.call(n,i)||!nn(e[i],n[i]))return!1}return!0}function ja(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function za(e,n){var t=ja(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ja(t)}}function Ea(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Ea(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ca(){for(var e=window,n=yr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=yr(e.document)}return n}function io(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Od(e){var n=Ca(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Ea(t.ownerDocument.documentElement,t)){if(r!==null&&io(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=za(t,o);var l=za(t,r);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(n),e.extend(l.node,l.offset)):(n.setEnd(l.node,l.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Md=ce&&"documentMode"in document&&11>=document.documentMode,pt=null,oo=null,Jt=null,lo=!1;function Na(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;lo||pt==null||pt!==yr(r)||(r=pt,"selectionStart"in r&&io(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Jt&&Gt(Jt,r)||(Jt=r,r=Br(oo,"onSelect"),0<r.length&&(n=new Ji("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=pt)))}function Mr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var ft={animationend:Mr("Animation","AnimationEnd"),animationiteration:Mr("Animation","AnimationIteration"),animationstart:Mr("Animation","AnimationStart"),transitionend:Mr("Transition","TransitionEnd")},ao={},Ra={};ce&&(Ra=document.createElement("div").style,"AnimationEvent"in window||(delete ft.animationend.animation,delete ft.animationiteration.animation,delete ft.animationstart.animation),"TransitionEvent"in window||delete ft.transitionend.transition);function qr(e){if(ao[e])return ao[e];if(!ft[e])return e;var n=ft[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ra)return ao[e]=n[t];return e}var Ta=qr("animationend"),La=qr("animationiteration"),Ia=qr("animationstart"),Pa=qr("transitionend"),_a=new Map,Oa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function In(e,n){_a.set(e,n),Q(n,[e])}for(var so=0;so<Oa.length;so++){var uo=Oa[so],qd=uo.toLowerCase(),Ad=uo[0].toUpperCase()+uo.slice(1);In(qd,"on"+Ad)}In(Ta,"onAnimationEnd"),In(La,"onAnimationIteration"),In(Ia,"onAnimationStart"),In("dblclick","onDoubleClick"),In("focusin","onFocus"),In("focusout","onBlur"),In(Pa,"onTransitionEnd"),de("onMouseEnter",["mouseout","mouseover"]),de("onMouseLeave",["mouseout","mouseover"]),de("onPointerEnter",["pointerout","pointerover"]),de("onPointerLeave",["pointerout","pointerover"]),Q("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Q("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Q("onBeforeInput",["compositionend","keypress","textInput","paste"]),Q("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Q("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Q("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bd=new Set("cancel close invalid load scroll toggle".split(" ").concat(Zt));function Ma(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,qu(r,n,void 0,e),e.currentTarget=null}function qa(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var o=void 0;if(n)for(var l=r.length-1;0<=l;l--){var a=r[l],s=a.instance,f=a.currentTarget;if(a=a.listener,s!==o&&i.isPropagationStopped())break e;Ma(i,a,f),o=s}else for(l=0;l<r.length;l++){if(a=r[l],s=a.instance,f=a.currentTarget,a=a.listener,s!==o&&i.isPropagationStopped())break e;Ma(i,a,f),o=s}}}if(Sr)throw e=Di,Sr=!1,Di=null,e}function K(e,n){var t=n[yo];t===void 0&&(t=n[yo]=new Set);var r=e+"__bubble";t.has(r)||(Aa(n,e,2,!1),t.add(r))}function co(e,n,t){var r=0;n&&(r|=4),Aa(t,e,r,n)}var Ar="_reactListening"+Math.random().toString(36).slice(2);function Yt(e){if(!e[Ar]){e[Ar]=!0,Ce.forEach(function(t){t!=="selectionchange"&&(Bd.has(t)||co(t,!1,e),co(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ar]||(n[Ar]=!0,co("selectionchange",!1,n))}}function Aa(e,n,t,r){switch(aa(n)){case 1:var i=Xu;break;case 4:i=ed;break;default:i=Qi}t=i.bind(null,n,t,e),i=void 0,!Bi||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function po(e,n,t,r,i){var o=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(l===4)for(l=r.return;l!==null;){var s=l.tag;if((s===3||s===4)&&(s=l.stateNode.containerInfo,s===i||s.nodeType===8&&s.parentNode===i))return;l=l.return}for(;a!==null;){if(l=Kn(a),l===null)return;if(s=l.tag,s===5||s===6){r=o=l;continue e}a=a.parentNode}}r=r.return}Vl(function(){var f=o,h=Mi(t),y=[];e:{var m=_a.get(e);if(m!==void 0){var S=Ji,j=e;switch(e){case"keypress":if(Ir(t)===0)break e;case"keydown":case"keyup":S=md;break;case"focusin":j="focus",S=Xi;break;case"focusout":j="blur",S=Xi;break;case"beforeblur":case"afterblur":S=Xi;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=da;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=rd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=yd;break;case Ta:case La:case Ia:S=ld;break;case Pa:S=xd;break;case"scroll":S=nd;break;case"wheel":S=bd;break;case"copy":case"cut":case"paste":S=sd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=pa}var z=(n&4)!==0,le=!z&&e==="scroll",c=z?m!==null?m+"Capture":null:m;z=[];for(var u=f,p;u!==null;){p=u;var k=p.stateNode;if(p.tag===5&&k!==null&&(p=k,c!==null&&(k=_t(u,c),k!=null&&z.push(Xt(u,k,p)))),le)break;u=u.return}0<z.length&&(m=new S(m,j,null,t,h),y.push({event:m,listeners:z}))}}if((n&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",m&&t!==Oi&&(j=t.relatedTarget||t.fromElement)&&(Kn(j)||j[yn]))break e;if((S||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,S?(j=t.relatedTarget||t.toElement,S=f,j=j?Kn(j):null,j!==null&&(le=Qn(j),j!==le||j.tag!==5&&j.tag!==6)&&(j=null)):(S=null,j=f),S!==j)){if(z=da,k="onMouseLeave",c="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(z=pa,k="onPointerLeave",c="onPointerEnter",u="pointer"),le=S==null?m:gt(S),p=j==null?m:gt(j),m=new z(k,u+"leave",S,t,h),m.target=le,m.relatedTarget=p,k=null,Kn(h)===f&&(z=new z(c,u+"enter",j,t,h),z.target=p,z.relatedTarget=le,k=z),le=k,S&&j)n:{for(z=S,c=j,u=0,p=z;p;p=vt(p))u++;for(p=0,k=c;k;k=vt(k))p++;for(;0<u-p;)z=vt(z),u--;for(;0<p-u;)c=vt(c),p--;for(;u--;){if(z===c||c!==null&&z===c.alternate)break n;z=vt(z),c=vt(c)}z=null}else z=null;S!==null&&Ba(y,m,S,z,!1),j!==null&&le!==null&&Ba(y,le,j,z,!0)}}e:{if(m=f?gt(f):window,S=m.nodeName&&m.nodeName.toLowerCase(),S==="select"||S==="input"&&m.type==="file")var E=Rd;else if(ya(m))if(xa)E=Pd;else{E=Ld;var C=Td}else(S=m.nodeName)&&S.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(E=Id);if(E&&(E=E(e,f))){ka(y,E,t,h);break e}C&&C(e,m,f),e==="focusout"&&(C=m._wrapperState)&&C.controlled&&m.type==="number"&&Ti(m,"number",m.value)}switch(C=f?gt(f):window,e){case"focusin":(ya(C)||C.contentEditable==="true")&&(pt=C,oo=f,Jt=null);break;case"focusout":Jt=oo=pt=null;break;case"mousedown":lo=!0;break;case"contextmenu":case"mouseup":case"dragend":lo=!1,Na(y,t,h);break;case"selectionchange":if(Md)break;case"keydown":case"keyup":Na(y,t,h)}var N;if(no)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else ct?ga(e,t)&&(T="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(T="onCompositionStart");T&&(fa&&t.locale!=="ko"&&(ct||T!=="onCompositionStart"?T==="onCompositionEnd"&&ct&&(N=sa()):(Ln=h,Gi="value"in Ln?Ln.value:Ln.textContent,ct=!0)),C=Br(f,T),0<C.length&&(T=new ca(T,e,null,t,h),y.push({event:T,listeners:C}),N?T.data=N:(N=ha(t),N!==null&&(T.data=N)))),(N=jd?zd(e,t):Ed(e,t))&&(f=Br(f,"onBeforeInput"),0<f.length&&(h=new ca("onBeforeInput","beforeinput",null,t,h),y.push({event:h,listeners:f}),h.data=N))}qa(y,n)})}function Xt(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Br(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=_t(e,t),o!=null&&r.unshift(Xt(e,o,i)),o=_t(e,n),o!=null&&r.push(Xt(e,o,i))),e=e.return}return r}function vt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ba(e,n,t,r,i){for(var o=n._reactName,l=[];t!==null&&t!==r;){var a=t,s=a.alternate,f=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&f!==null&&(a=f,i?(s=_t(t,o),s!=null&&l.unshift(Xt(t,s,a))):i||(s=_t(t,o),s!=null&&l.push(Xt(t,s,a)))),t=t.return}l.length!==0&&e.push({event:n,listeners:l})}var Dd=/\r\n?/g,Fd=/\u0000|\uFFFD/g;function Da(e){return(typeof e=="string"?e:""+e).replace(Dd,`
`).replace(Fd,"")}function Dr(e,n,t){if(n=Da(n),Da(e)!==n&&t)throw Error(v(425))}function Fr(){}var fo=null,vo=null;function mo(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var go=typeof setTimeout=="function"?setTimeout:void 0,Ud=typeof clearTimeout=="function"?clearTimeout:void 0,Fa=typeof Promise=="function"?Promise:void 0,Vd=typeof queueMicrotask=="function"?queueMicrotask:typeof Fa<"u"?function(e){return Fa.resolve(null).then(e).catch(Hd)}:go;function Hd(e){setTimeout(function(){throw e})}function ho(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),Vt(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);Vt(n)}function Pn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Ua(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var mt=Math.random().toString(36).slice(2),pn="__reactFiber$"+mt,er="__reactProps$"+mt,yn="__reactContainer$"+mt,yo="__reactEvents$"+mt,Wd="__reactListeners$"+mt,$d="__reactHandles$"+mt;function Kn(e){var n=e[pn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[yn]||t[pn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Ua(e);e!==null;){if(t=e[pn])return t;e=Ua(e)}return n}e=t,t=e.parentNode}return null}function nr(e){return e=e[pn]||e[yn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function gt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function Ur(e){return e[er]||null}var ko=[],ht=-1;function _n(e){return{current:e}}function G(e){0>ht||(e.current=ko[ht],ko[ht]=null,ht--)}function $(e,n){ht++,ko[ht]=e.current,e.current=n}var On={},ke=_n(On),Te=_n(!1),Gn=On;function yt(e,n){var t=e.type.contextTypes;if(!t)return On;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in t)i[o]=n[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function Le(e){return e=e.childContextTypes,e!=null}function Vr(){G(Te),G(ke)}function Va(e,n,t){if(ke.current!==On)throw Error(v(168));$(ke,n),$(Te,t)}function Ha(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(v(108,W(e)||"Unknown",i));return w({},t,r)}function Hr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||On,Gn=ke.current,$(ke,e),$(Te,Te.current),!0}function Wa(e,n,t){var r=e.stateNode;if(!r)throw Error(v(169));t?(e=Ha(e,n,Gn),r.__reactInternalMemoizedMergedChildContext=e,G(Te),G(ke),$(ke,e)):G(Te),$(Te,t)}var kn=null,Wr=!1,xo=!1;function $a(e){kn===null?kn=[e]:kn.push(e)}function Qd(e){Wr=!0,$a(e)}function Mn(){if(!xo&&kn!==null){xo=!0;var e=0,n=F;try{var t=kn;for(F=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}kn=null,Wr=!1}catch(i){throw kn!==null&&(kn=kn.slice(e+1)),Kl(Fi,Mn),i}finally{F=n,xo=!1}}return null}var kt=[],xt=0,$r=null,Qr=0,We=[],$e=0,Jn=null,xn=1,Sn="";function Zn(e,n){kt[xt++]=Qr,kt[xt++]=$r,$r=e,Qr=n}function Qa(e,n,t){We[$e++]=xn,We[$e++]=Sn,We[$e++]=Jn,Jn=e;var r=xn;e=Sn;var i=32-en(r)-1;r&=~(1<<i),t+=1;var o=32-en(n)+i;if(30<o){var l=i-i%5;o=(r&(1<<l)-1).toString(32),r>>=l,i-=l,xn=1<<32-en(n)+i|t<<i|r,Sn=o+e}else xn=1<<o|t<<i|r,Sn=e}function So(e){e.return!==null&&(Zn(e,1),Qa(e,1,0))}function bo(e){for(;e===$r;)$r=kt[--xt],kt[xt]=null,Qr=kt[--xt],kt[xt]=null;for(;e===Jn;)Jn=We[--$e],We[$e]=null,Sn=We[--$e],We[$e]=null,xn=We[--$e],We[$e]=null}var Be=null,De=null,X=!1,tn=null;function Ka(e,n){var t=Je(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Ga(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Be=e,De=Pn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Be=e,De=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Jn!==null?{id:xn,overflow:Sn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Je(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Be=e,De=null,!0):!1;default:return!1}}function wo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function jo(e){if(X){var n=De;if(n){var t=n;if(!Ga(e,n)){if(wo(e))throw Error(v(418));n=Pn(t.nextSibling);var r=Be;n&&Ga(e,n)?Ka(r,t):(e.flags=e.flags&-4097|2,X=!1,Be=e)}}else{if(wo(e))throw Error(v(418));e.flags=e.flags&-4097|2,X=!1,Be=e}}}function Ja(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Be=e}function Kr(e){if(e!==Be)return!1;if(!X)return Ja(e),X=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!mo(e.type,e.memoizedProps)),n&&(n=De)){if(wo(e))throw Za(),Error(v(418));for(;n;)Ka(e,n),n=Pn(n.nextSibling)}if(Ja(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){De=Pn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}De=null}}else De=Be?Pn(e.stateNode.nextSibling):null;return!0}function Za(){for(var e=De;e;)e=Pn(e.nextSibling)}function St(){De=Be=null,X=!1}function zo(e){tn===null?tn=[e]:tn.push(e)}var Kd=ye.ReactCurrentBatchConfig;function tr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(v(309));var r=t.stateNode}if(!r)throw Error(v(147,e));var i=r,o=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===o?n.ref:(n=function(l){var a=i.refs;l===null?delete a[o]:a[o]=l},n._stringRef=o,n)}if(typeof e!="string")throw Error(v(284));if(!t._owner)throw Error(v(290,e))}return e}function Gr(e,n){throw e=Object.prototype.toString.call(n),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Ya(e){var n=e._init;return n(e._payload)}function Xa(e){function n(c,u){if(e){var p=c.deletions;p===null?(c.deletions=[u],c.flags|=16):p.push(u)}}function t(c,u){if(!e)return null;for(;u!==null;)n(c,u),u=u.sibling;return null}function r(c,u){for(c=new Map;u!==null;)u.key!==null?c.set(u.key,u):c.set(u.index,u),u=u.sibling;return c}function i(c,u){return c=Hn(c,u),c.index=0,c.sibling=null,c}function o(c,u,p){return c.index=p,e?(p=c.alternate,p!==null?(p=p.index,p<u?(c.flags|=2,u):p):(c.flags|=2,u)):(c.flags|=1048576,u)}function l(c){return e&&c.alternate===null&&(c.flags|=2),c}function a(c,u,p,k){return u===null||u.tag!==6?(u=gl(p,c.mode,k),u.return=c,u):(u=i(u,p),u.return=c,u)}function s(c,u,p,k){var E=p.type;return E===Ne?h(c,u,p.props.children,k,p.key):u!==null&&(u.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Re&&Ya(E)===u.type)?(k=i(u,p.props),k.ref=tr(c,u,p),k.return=c,k):(k=ki(p.type,p.key,p.props,null,c.mode,k),k.ref=tr(c,u,p),k.return=c,k)}function f(c,u,p,k){return u===null||u.tag!==4||u.stateNode.containerInfo!==p.containerInfo||u.stateNode.implementation!==p.implementation?(u=hl(p,c.mode,k),u.return=c,u):(u=i(u,p.children||[]),u.return=c,u)}function h(c,u,p,k,E){return u===null||u.tag!==7?(u=ot(p,c.mode,k,E),u.return=c,u):(u=i(u,p),u.return=c,u)}function y(c,u,p){if(typeof u=="string"&&u!==""||typeof u=="number")return u=gl(""+u,c.mode,p),u.return=c,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case Ye:return p=ki(u.type,u.key,u.props,null,c.mode,p),p.ref=tr(c,null,u),p.return=c,p;case je:return u=hl(u,c.mode,p),u.return=c,u;case Re:var k=u._init;return y(c,k(u._payload),p)}if(Lt(u)||R(u))return u=ot(u,c.mode,p,null),u.return=c,u;Gr(c,u)}return null}function m(c,u,p,k){var E=u!==null?u.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return E!==null?null:a(c,u,""+p,k);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ye:return p.key===E?s(c,u,p,k):null;case je:return p.key===E?f(c,u,p,k):null;case Re:return E=p._init,m(c,u,E(p._payload),k)}if(Lt(p)||R(p))return E!==null?null:h(c,u,p,k,null);Gr(c,p)}return null}function S(c,u,p,k,E){if(typeof k=="string"&&k!==""||typeof k=="number")return c=c.get(p)||null,a(u,c,""+k,E);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Ye:return c=c.get(k.key===null?p:k.key)||null,s(u,c,k,E);case je:return c=c.get(k.key===null?p:k.key)||null,f(u,c,k,E);case Re:var C=k._init;return S(c,u,p,C(k._payload),E)}if(Lt(k)||R(k))return c=c.get(p)||null,h(u,c,k,E,null);Gr(u,k)}return null}function j(c,u,p,k){for(var E=null,C=null,N=u,T=u=0,ve=null;N!==null&&T<p.length;T++){N.index>T?(ve=N,N=null):ve=N.sibling;var A=m(c,N,p[T],k);if(A===null){N===null&&(N=ve);break}e&&N&&A.alternate===null&&n(c,N),u=o(A,u,T),C===null?E=A:C.sibling=A,C=A,N=ve}if(T===p.length)return t(c,N),X&&Zn(c,T),E;if(N===null){for(;T<p.length;T++)N=y(c,p[T],k),N!==null&&(u=o(N,u,T),C===null?E=N:C.sibling=N,C=N);return X&&Zn(c,T),E}for(N=r(c,N);T<p.length;T++)ve=S(N,c,T,p[T],k),ve!==null&&(e&&ve.alternate!==null&&N.delete(ve.key===null?T:ve.key),u=o(ve,u,T),C===null?E=ve:C.sibling=ve,C=ve);return e&&N.forEach(function(Wn){return n(c,Wn)}),X&&Zn(c,T),E}function z(c,u,p,k){var E=R(p);if(typeof E!="function")throw Error(v(150));if(p=E.call(p),p==null)throw Error(v(151));for(var C=E=null,N=u,T=u=0,ve=null,A=p.next();N!==null&&!A.done;T++,A=p.next()){N.index>T?(ve=N,N=null):ve=N.sibling;var Wn=m(c,N,A.value,k);if(Wn===null){N===null&&(N=ve);break}e&&N&&Wn.alternate===null&&n(c,N),u=o(Wn,u,T),C===null?E=Wn:C.sibling=Wn,C=Wn,N=ve}if(A.done)return t(c,N),X&&Zn(c,T),E;if(N===null){for(;!A.done;T++,A=p.next())A=y(c,A.value,k),A!==null&&(u=o(A,u,T),C===null?E=A:C.sibling=A,C=A);return X&&Zn(c,T),E}for(N=r(c,N);!A.done;T++,A=p.next())A=S(N,c,T,A.value,k),A!==null&&(e&&A.alternate!==null&&N.delete(A.key===null?T:A.key),u=o(A,u,T),C===null?E=A:C.sibling=A,C=A);return e&&N.forEach(function(Cc){return n(c,Cc)}),X&&Zn(c,T),E}function le(c,u,p,k){if(typeof p=="object"&&p!==null&&p.type===Ne&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Ye:e:{for(var E=p.key,C=u;C!==null;){if(C.key===E){if(E=p.type,E===Ne){if(C.tag===7){t(c,C.sibling),u=i(C,p.props.children),u.return=c,c=u;break e}}else if(C.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Re&&Ya(E)===C.type){t(c,C.sibling),u=i(C,p.props),u.ref=tr(c,C,p),u.return=c,c=u;break e}t(c,C);break}else n(c,C);C=C.sibling}p.type===Ne?(u=ot(p.props.children,c.mode,k,p.key),u.return=c,c=u):(k=ki(p.type,p.key,p.props,null,c.mode,k),k.ref=tr(c,u,p),k.return=c,c=k)}return l(c);case je:e:{for(C=p.key;u!==null;){if(u.key===C)if(u.tag===4&&u.stateNode.containerInfo===p.containerInfo&&u.stateNode.implementation===p.implementation){t(c,u.sibling),u=i(u,p.children||[]),u.return=c,c=u;break e}else{t(c,u);break}else n(c,u);u=u.sibling}u=hl(p,c.mode,k),u.return=c,c=u}return l(c);case Re:return C=p._init,le(c,u,C(p._payload),k)}if(Lt(p))return j(c,u,p,k);if(R(p))return z(c,u,p,k);Gr(c,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,u!==null&&u.tag===6?(t(c,u.sibling),u=i(u,p),u.return=c,c=u):(t(c,u),u=gl(p,c.mode,k),u.return=c,c=u),l(c)):t(c,u)}return le}var bt=Xa(!0),es=Xa(!1),Jr=_n(null),Zr=null,wt=null,Eo=null;function Co(){Eo=wt=Zr=null}function No(e){var n=Jr.current;G(Jr),e._currentValue=n}function Ro(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function jt(e,n){Zr=e,Eo=wt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Ie=!0),e.firstContext=null)}function Qe(e){var n=e._currentValue;if(Eo!==e)if(e={context:e,memoizedValue:n,next:null},wt===null){if(Zr===null)throw Error(v(308));wt=e,Zr.dependencies={lanes:0,firstContext:e}}else wt=wt.next=e;return n}var Yn=null;function To(e){Yn===null?Yn=[e]:Yn.push(e)}function ns(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,To(n)):(t.next=i.next,i.next=t),n.interleaved=t,bn(e,r)}function bn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var qn=!1;function Lo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ts(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function wn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function An(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(O&2)!==0){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,bn(e,t)}return i=r.interleaved,i===null?(n.next=n,To(r)):(n.next=i.next,i.next=n),r.interleaved=n,bn(e,t)}function Yr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Hi(e,t)}}function rs(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var l={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?i=o=l:o=o.next=l,t=t.next}while(t!==null);o===null?i=o=n:o=o.next=n}else i=o=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Xr(e,n,t,r){var i=e.updateQueue;qn=!1;var o=i.firstBaseUpdate,l=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var s=a,f=s.next;s.next=null,l===null?o=f:l.next=f,l=s;var h=e.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==l&&(a===null?h.firstBaseUpdate=f:a.next=f,h.lastBaseUpdate=s))}if(o!==null){var y=i.baseState;l=0,h=f=s=null,a=o;do{var m=a.lane,S=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:S,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var j=e,z=a;switch(m=n,S=t,z.tag){case 1:if(j=z.payload,typeof j=="function"){y=j.call(S,y,m);break e}y=j;break e;case 3:j.flags=j.flags&-65537|128;case 0:if(j=z.payload,m=typeof j=="function"?j.call(S,y,m):j,m==null)break e;y=w({},y,m);break e;case 2:qn=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,m=i.effects,m===null?i.effects=[a]:m.push(a))}else S={eventTime:S,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(f=h=S,s=y):h=h.next=S,l|=m;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;m=a,a=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(!0);if(h===null&&(s=y),i.baseState=s,i.firstBaseUpdate=f,i.lastBaseUpdate=h,n=i.shared.interleaved,n!==null){i=n;do l|=i.lane,i=i.next;while(i!==n)}else o===null&&(i.shared.lanes=0);nt|=l,e.lanes=l,e.memoizedState=y}}function is(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(v(191,i));i.call(r)}}}var rr={},fn=_n(rr),ir=_n(rr),or=_n(rr);function Xn(e){if(e===rr)throw Error(v(174));return e}function Io(e,n){switch($(or,n),$(ir,e),$(fn,rr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Ii(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Ii(n,e)}G(fn),$(fn,n)}function zt(){G(fn),G(ir),G(or)}function os(e){Xn(or.current);var n=Xn(fn.current),t=Ii(n,e.type);n!==t&&($(ir,e),$(fn,t))}function Po(e){ir.current===e&&(G(fn),G(ir))}var ne=_n(0);function ei(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var _o=[];function Oo(){for(var e=0;e<_o.length;e++)_o[e]._workInProgressVersionPrimary=null;_o.length=0}var ni=ye.ReactCurrentDispatcher,Mo=ye.ReactCurrentBatchConfig,et=0,te=null,se=null,pe=null,ti=!1,lr=!1,ar=0,Gd=0;function xe(){throw Error(v(321))}function qo(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!nn(e[t],n[t]))return!1;return!0}function Ao(e,n,t,r,i,o){if(et=o,te=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ni.current=e===null||e.memoizedState===null?Xd:ec,e=t(r,i),lr){o=0;do{if(lr=!1,ar=0,25<=o)throw Error(v(301));o+=1,pe=se=null,n.updateQueue=null,ni.current=nc,e=t(r,i)}while(lr)}if(ni.current=oi,n=se!==null&&se.next!==null,et=0,pe=se=te=null,ti=!1,n)throw Error(v(300));return e}function Bo(){var e=ar!==0;return ar=0,e}function vn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pe===null?te.memoizedState=pe=e:pe=pe.next=e,pe}function Ke(){if(se===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=se.next;var n=pe===null?te.memoizedState:pe.next;if(n!==null)pe=n,se=e;else{if(e===null)throw Error(v(310));se=e,e={memoizedState:se.memoizedState,baseState:se.baseState,baseQueue:se.baseQueue,queue:se.queue,next:null},pe===null?te.memoizedState=pe=e:pe=pe.next=e}return pe}function sr(e,n){return typeof n=="function"?n(e):n}function Do(e){var n=Ke(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=se,i=r.baseQueue,o=t.pending;if(o!==null){if(i!==null){var l=i.next;i.next=o.next,o.next=l}r.baseQueue=i=o,t.pending=null}if(i!==null){o=i.next,r=r.baseState;var a=l=null,s=null,f=o;do{var h=f.lane;if((et&h)===h)s!==null&&(s=s.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),r=f.hasEagerState?f.eagerState:e(r,f.action);else{var y={lane:h,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};s===null?(a=s=y,l=r):s=s.next=y,te.lanes|=h,nt|=h}f=f.next}while(f!==null&&f!==o);s===null?l=r:s.next=a,nn(r,n.memoizedState)||(Ie=!0),n.memoizedState=r,n.baseState=l,n.baseQueue=s,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do o=i.lane,te.lanes|=o,nt|=o,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Fo(e){var n=Ke(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,o=n.memoizedState;if(i!==null){t.pending=null;var l=i=i.next;do o=e(o,l.action),l=l.next;while(l!==i);nn(o,n.memoizedState)||(Ie=!0),n.memoizedState=o,n.baseQueue===null&&(n.baseState=o),t.lastRenderedState=o}return[o,r]}function ls(){}function as(e,n){var t=te,r=Ke(),i=n(),o=!nn(r.memoizedState,i);if(o&&(r.memoizedState=i,Ie=!0),r=r.queue,Uo(ds.bind(null,t,r,e),[e]),r.getSnapshot!==n||o||pe!==null&&pe.memoizedState.tag&1){if(t.flags|=2048,ur(9,us.bind(null,t,r,i,n),void 0,null),fe===null)throw Error(v(349));(et&30)!==0||ss(t,n,i)}return i}function ss(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=te.updateQueue,n===null?(n={lastEffect:null,stores:null},te.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function us(e,n,t,r){n.value=t,n.getSnapshot=r,cs(n)&&ps(e)}function ds(e,n,t){return t(function(){cs(n)&&ps(e)})}function cs(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!nn(e,t)}catch{return!0}}function ps(e){var n=bn(e,1);n!==null&&an(n,e,1,-1)}function fs(e){var n=vn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:sr,lastRenderedState:e},n.queue=e,e=e.dispatch=Yd.bind(null,te,e),[n.memoizedState,e]}function ur(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=te.updateQueue,n===null?(n={lastEffect:null,stores:null},te.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function vs(){return Ke().memoizedState}function ri(e,n,t,r){var i=vn();te.flags|=e,i.memoizedState=ur(1|n,t,void 0,r===void 0?null:r)}function ii(e,n,t,r){var i=Ke();r=r===void 0?null:r;var o=void 0;if(se!==null){var l=se.memoizedState;if(o=l.destroy,r!==null&&qo(r,l.deps)){i.memoizedState=ur(n,t,o,r);return}}te.flags|=e,i.memoizedState=ur(1|n,t,o,r)}function ms(e,n){return ri(8390656,8,e,n)}function Uo(e,n){return ii(2048,8,e,n)}function gs(e,n){return ii(4,2,e,n)}function hs(e,n){return ii(4,4,e,n)}function ys(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function ks(e,n,t){return t=t!=null?t.concat([e]):null,ii(4,4,ys.bind(null,n,e),t)}function Vo(){}function xs(e,n){var t=Ke();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&qo(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Ss(e,n){var t=Ke();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&qo(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function bs(e,n,t){return(et&21)===0?(e.baseState&&(e.baseState=!1,Ie=!0),e.memoizedState=t):(nn(t,n)||(t=Yl(),te.lanes|=t,nt|=t,e.baseState=!0),n)}function Jd(e,n){var t=F;F=t!==0&&4>t?t:4,e(!0);var r=Mo.transition;Mo.transition={};try{e(!1),n()}finally{F=t,Mo.transition=r}}function ws(){return Ke().memoizedState}function Zd(e,n,t){var r=Un(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},js(e))zs(n,t);else if(t=ns(e,n,t,r),t!==null){var i=Ee();an(t,e,r,i),Es(t,n,r)}}function Yd(e,n,t){var r=Un(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(js(e))zs(n,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=n.lastRenderedReducer,o!==null))try{var l=n.lastRenderedState,a=o(l,t);if(i.hasEagerState=!0,i.eagerState=a,nn(a,l)){var s=n.interleaved;s===null?(i.next=i,To(n)):(i.next=s.next,s.next=i),n.interleaved=i;return}}catch{}finally{}t=ns(e,n,i,r),t!==null&&(i=Ee(),an(t,e,r,i),Es(t,n,r))}}function js(e){var n=e.alternate;return e===te||n!==null&&n===te}function zs(e,n){lr=ti=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Es(e,n,t){if((t&4194240)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Hi(e,t)}}var oi={readContext:Qe,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useInsertionEffect:xe,useLayoutEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useMutableSource:xe,useSyncExternalStore:xe,useId:xe,unstable_isNewReconciler:!1},Xd={readContext:Qe,useCallback:function(e,n){return vn().memoizedState=[e,n===void 0?null:n],e},useContext:Qe,useEffect:ms,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,ri(4194308,4,ys.bind(null,n,e),t)},useLayoutEffect:function(e,n){return ri(4194308,4,e,n)},useInsertionEffect:function(e,n){return ri(4,2,e,n)},useMemo:function(e,n){var t=vn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=vn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Zd.bind(null,te,e),[r.memoizedState,e]},useRef:function(e){var n=vn();return e={current:e},n.memoizedState=e},useState:fs,useDebugValue:Vo,useDeferredValue:function(e){return vn().memoizedState=e},useTransition:function(){var e=fs(!1),n=e[0];return e=Jd.bind(null,e[1]),vn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=te,i=vn();if(X){if(t===void 0)throw Error(v(407));t=t()}else{if(t=n(),fe===null)throw Error(v(349));(et&30)!==0||ss(r,n,t)}i.memoizedState=t;var o={value:t,getSnapshot:n};return i.queue=o,ms(ds.bind(null,r,o,e),[e]),r.flags|=2048,ur(9,us.bind(null,r,o,t,n),void 0,null),t},useId:function(){var e=vn(),n=fe.identifierPrefix;if(X){var t=Sn,r=xn;t=(r&~(1<<32-en(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=ar++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Gd++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},ec={readContext:Qe,useCallback:xs,useContext:Qe,useEffect:Uo,useImperativeHandle:ks,useInsertionEffect:gs,useLayoutEffect:hs,useMemo:Ss,useReducer:Do,useRef:vs,useState:function(){return Do(sr)},useDebugValue:Vo,useDeferredValue:function(e){var n=Ke();return bs(n,se.memoizedState,e)},useTransition:function(){var e=Do(sr)[0],n=Ke().memoizedState;return[e,n]},useMutableSource:ls,useSyncExternalStore:as,useId:ws,unstable_isNewReconciler:!1},nc={readContext:Qe,useCallback:xs,useContext:Qe,useEffect:Uo,useImperativeHandle:ks,useInsertionEffect:gs,useLayoutEffect:hs,useMemo:Ss,useReducer:Fo,useRef:vs,useState:function(){return Fo(sr)},useDebugValue:Vo,useDeferredValue:function(e){var n=Ke();return se===null?n.memoizedState=e:bs(n,se.memoizedState,e)},useTransition:function(){var e=Fo(sr)[0],n=Ke().memoizedState;return[e,n]},useMutableSource:ls,useSyncExternalStore:as,useId:ws,unstable_isNewReconciler:!1};function rn(e,n){if(e&&e.defaultProps){n=w({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Ho(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:w({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var li={isMounted:function(e){return(e=e._reactInternals)?Qn(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=Ee(),i=Un(e),o=wn(r,i);o.payload=n,t!=null&&(o.callback=t),n=An(e,o,i),n!==null&&(an(n,e,i,r),Yr(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=Ee(),i=Un(e),o=wn(r,i);o.tag=1,o.payload=n,t!=null&&(o.callback=t),n=An(e,o,i),n!==null&&(an(n,e,i,r),Yr(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Ee(),r=Un(e),i=wn(t,r);i.tag=2,n!=null&&(i.callback=n),n=An(e,i,r),n!==null&&(an(n,e,r,t),Yr(n,e,r))}};function Cs(e,n,t,r,i,o,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,l):n.prototype&&n.prototype.isPureReactComponent?!Gt(t,r)||!Gt(i,o):!0}function Ns(e,n,t){var r=!1,i=On,o=n.contextType;return typeof o=="object"&&o!==null?o=Qe(o):(i=Le(n)?Gn:ke.current,r=n.contextTypes,o=(r=r!=null)?yt(e,i):On),n=new n(t,o),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=li,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),n}function Rs(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&li.enqueueReplaceState(n,n.state,null)}function Wo(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs={},Lo(e);var o=n.contextType;typeof o=="object"&&o!==null?i.context=Qe(o):(o=Le(n)?Gn:ke.current,i.context=yt(e,o)),i.state=e.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(Ho(e,n,o,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&li.enqueueReplaceState(i,i.state,null),Xr(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Et(e,n){try{var t="",r=n;do t+=M(r),r=r.return;while(r);var i=t}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:n,stack:i,digest:null}}function $o(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Qo(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var tc=typeof WeakMap=="function"?WeakMap:Map;function Ts(e,n,t){t=wn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){fi||(fi=!0,sl=r),Qo(e,n)},t}function Ls(e,n,t){t=wn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){Qo(e,n)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){Qo(e,n),typeof r!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var l=n.stack;this.componentDidCatch(n.value,{componentStack:l!==null?l:""})}),t}function Is(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new tc;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=gc.bind(null,e,n,t),n.then(e,e))}function Ps(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function _s(e,n,t,r,i){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=wn(-1,1),n.tag=2,An(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var rc=ye.ReactCurrentOwner,Ie=!1;function ze(e,n,t,r){n.child=e===null?es(n,null,t,r):bt(n,e.child,t,r)}function Os(e,n,t,r,i){t=t.render;var o=n.ref;return jt(n,i),r=Ao(e,n,t,r,o,i),t=Bo(),e!==null&&!Ie?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,jn(e,n,i)):(X&&t&&So(n),n.flags|=1,ze(e,n,r,i),n.child)}function Ms(e,n,t,r,i){if(e===null){var o=t.type;return typeof o=="function"&&!ml(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=o,qs(e,n,o,r,i)):(e=ki(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(o=e.child,(e.lanes&i)===0){var l=o.memoizedProps;if(t=t.compare,t=t!==null?t:Gt,t(l,r)&&e.ref===n.ref)return jn(e,n,i)}return n.flags|=1,e=Hn(o,r),e.ref=n.ref,e.return=n,n.child=e}function qs(e,n,t,r,i){if(e!==null){var o=e.memoizedProps;if(Gt(o,r)&&e.ref===n.ref)if(Ie=!1,n.pendingProps=r=o,(e.lanes&i)!==0)(e.flags&131072)!==0&&(Ie=!0);else return n.lanes=e.lanes,jn(e,n,i)}return Ko(e,n,t,r,i)}function As(e,n,t){var r=n.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},$(Nt,Fe),Fe|=t;else{if((t&1073741824)===0)return e=o!==null?o.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,$(Nt,Fe),Fe|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:t,$(Nt,Fe),Fe|=r}else o!==null?(r=o.baseLanes|t,n.memoizedState=null):r=t,$(Nt,Fe),Fe|=r;return ze(e,n,i,t),n.child}function Bs(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Ko(e,n,t,r,i){var o=Le(t)?Gn:ke.current;return o=yt(n,o),jt(n,i),t=Ao(e,n,t,r,o,i),r=Bo(),e!==null&&!Ie?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,jn(e,n,i)):(X&&r&&So(n),n.flags|=1,ze(e,n,t,i),n.child)}function Ds(e,n,t,r,i){if(Le(t)){var o=!0;Hr(n)}else o=!1;if(jt(n,i),n.stateNode===null)si(e,n),Ns(n,t,r),Wo(n,t,r,i),r=!0;else if(e===null){var l=n.stateNode,a=n.memoizedProps;l.props=a;var s=l.context,f=t.contextType;typeof f=="object"&&f!==null?f=Qe(f):(f=Le(t)?Gn:ke.current,f=yt(n,f));var h=t.getDerivedStateFromProps,y=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function";y||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==r||s!==f)&&Rs(n,l,r,f),qn=!1;var m=n.memoizedState;l.state=m,Xr(n,r,l,i),s=n.memoizedState,a!==r||m!==s||Te.current||qn?(typeof h=="function"&&(Ho(n,t,h,r),s=n.memoizedState),(a=qn||Cs(n,t,a,r,m,s,f))?(y||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(n.flags|=4194308)):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=s),l.props=r,l.state=s,l.context=f,r=a):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{l=n.stateNode,ts(e,n),a=n.memoizedProps,f=n.type===n.elementType?a:rn(n.type,a),l.props=f,y=n.pendingProps,m=l.context,s=t.contextType,typeof s=="object"&&s!==null?s=Qe(s):(s=Le(t)?Gn:ke.current,s=yt(n,s));var S=t.getDerivedStateFromProps;(h=typeof S=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==y||m!==s)&&Rs(n,l,r,s),qn=!1,m=n.memoizedState,l.state=m,Xr(n,r,l,i);var j=n.memoizedState;a!==y||m!==j||Te.current||qn?(typeof S=="function"&&(Ho(n,t,S,r),j=n.memoizedState),(f=qn||Cs(n,t,f,r,m,j,s)||!1)?(h||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,j,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,j,s)),typeof l.componentDidUpdate=="function"&&(n.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=j),l.props=r,l.state=j,l.context=s,r=f):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),r=!1)}return Go(e,n,t,r,o,i)}function Go(e,n,t,r,i,o){Bs(e,n);var l=(n.flags&128)!==0;if(!r&&!l)return i&&Wa(n,t,!1),jn(e,n,o);r=n.stateNode,rc.current=n;var a=l&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&l?(n.child=bt(n,e.child,null,o),n.child=bt(n,null,a,o)):ze(e,n,a,o),n.memoizedState=r.state,i&&Wa(n,t,!0),n.child}function Fs(e){var n=e.stateNode;n.pendingContext?Va(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Va(e,n.context,!1),Io(e,n.containerInfo)}function Us(e,n,t,r,i){return St(),zo(i),n.flags|=256,ze(e,n,t,r),n.child}var Jo={dehydrated:null,treeContext:null,retryLane:0};function Zo(e){return{baseLanes:e,cachePool:null,transitions:null}}function Vs(e,n,t){var r=n.pendingProps,i=ne.current,o=!1,l=(n.flags&128)!==0,a;if((a=l)||(a=e!==null&&e.memoizedState===null?!1:(i&2)!==0),a?(o=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),$(ne,i&1),e===null)return jo(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(l=r.children,e=r.fallback,o?(r=n.mode,o=n.child,l={mode:"hidden",children:l},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=l):o=xi(l,r,0,null),e=ot(e,r,t,null),o.return=n,e.return=n,o.sibling=e,n.child=o,n.child.memoizedState=Zo(t),n.memoizedState=Jo,e):Yo(n,l));if(i=e.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return ic(e,n,l,r,a,i,t);if(o){o=r.fallback,l=n.mode,i=e.child,a=i.sibling;var s={mode:"hidden",children:r.children};return(l&1)===0&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=s,n.deletions=null):(r=Hn(i,s),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?o=Hn(a,o):(o=ot(o,l,t,null),o.flags|=2),o.return=n,r.return=n,r.sibling=o,n.child=r,r=o,o=n.child,l=e.child.memoizedState,l=l===null?Zo(t):{baseLanes:l.baseLanes|t,cachePool:null,transitions:l.transitions},o.memoizedState=l,o.childLanes=e.childLanes&~t,n.memoizedState=Jo,r}return o=e.child,e=o.sibling,r=Hn(o,{mode:"visible",children:r.children}),(n.mode&1)===0&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Yo(e,n){return n=xi({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function ai(e,n,t,r){return r!==null&&zo(r),bt(n,e.child,null,t),e=Yo(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function ic(e,n,t,r,i,o,l){if(t)return n.flags&256?(n.flags&=-257,r=$o(Error(v(422))),ai(e,n,l,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(o=r.fallback,i=n.mode,r=xi({mode:"visible",children:r.children},i,0,null),o=ot(o,i,l,null),o.flags|=2,r.return=n,o.return=n,r.sibling=o,n.child=r,(n.mode&1)!==0&&bt(n,e.child,null,l),n.child.memoizedState=Zo(l),n.memoizedState=Jo,o);if((n.mode&1)===0)return ai(e,n,l,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(v(419)),r=$o(o,r,void 0),ai(e,n,l,r)}if(a=(l&e.childLanes)!==0,Ie||a){if(r=fe,r!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(r.suspendedLanes|l))!==0?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,bn(e,i),an(r,e,i,-1))}return vl(),r=$o(Error(v(421))),ai(e,n,l,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=hc.bind(null,e),i._reactRetry=n,null):(e=o.treeContext,De=Pn(i.nextSibling),Be=n,X=!0,tn=null,e!==null&&(We[$e++]=xn,We[$e++]=Sn,We[$e++]=Jn,xn=e.id,Sn=e.overflow,Jn=n),n=Yo(n,r.children),n.flags|=4096,n)}function Hs(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ro(e.return,n,t)}function Xo(e,n,t,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=t,o.tailMode=i)}function Ws(e,n,t){var r=n.pendingProps,i=r.revealOrder,o=r.tail;if(ze(e,n,r.children,t),r=ne.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Hs(e,t,n);else if(e.tag===19)Hs(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if($(ne,r),(n.mode&1)===0)n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&ei(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),Xo(n,!1,i,t,o);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&ei(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}Xo(n,!0,t,null,o);break;case"together":Xo(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function si(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function jn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),nt|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(v(153));if(n.child!==null){for(e=n.child,t=Hn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Hn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function oc(e,n,t){switch(n.tag){case 3:Fs(n),St();break;case 5:os(n);break;case 1:Le(n.type)&&Hr(n);break;case 4:Io(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;$(Jr,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?($(ne,ne.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?Vs(e,n,t):($(ne,ne.current&1),e=jn(e,n,t),e!==null?e.sibling:null);$(ne,ne.current&1);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return Ws(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),$(ne,ne.current),r)break;return null;case 22:case 23:return n.lanes=0,As(e,n,t)}return jn(e,n,t)}var $s,el,Qs,Ks;$s=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},el=function(){},Qs=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,Xn(fn.current);var o=null;switch(t){case"input":i=Ni(e,i),r=Ni(e,r),o=[];break;case"select":i=w({},i,{value:void 0}),r=w({},r,{value:void 0}),o=[];break;case"textarea":i=Li(e,i),r=Li(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Fr)}Pi(t,r);var l;t=null;for(f in i)if(!r.hasOwnProperty(f)&&i.hasOwnProperty(f)&&i[f]!=null)if(f==="style"){var a=i[f];for(l in a)a.hasOwnProperty(l)&&(t||(t={}),t[l]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(B.hasOwnProperty(f)?o||(o=[]):(o=o||[]).push(f,null));for(f in r){var s=r[f];if(a=i!=null?i[f]:void 0,r.hasOwnProperty(f)&&s!==a&&(s!=null||a!=null))if(f==="style")if(a){for(l in a)!a.hasOwnProperty(l)||s&&s.hasOwnProperty(l)||(t||(t={}),t[l]="");for(l in s)s.hasOwnProperty(l)&&a[l]!==s[l]&&(t||(t={}),t[l]=s[l])}else t||(o||(o=[]),o.push(f,t)),t=s;else f==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(o=o||[]).push(f,s)):f==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(f,""+s):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(B.hasOwnProperty(f)?(s!=null&&f==="onScroll"&&K("scroll",e),o||a===s||(o=[])):(o=o||[]).push(f,s))}t&&(o=o||[]).push("style",t);var f=o;(n.updateQueue=f)&&(n.flags|=4)}},Ks=function(e,n,t,r){t!==r&&(n.flags|=4)};function dr(e,n){if(!X)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Se(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function lc(e,n,t){var r=n.pendingProps;switch(bo(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Se(n),null;case 1:return Le(n.type)&&Vr(),Se(n),null;case 3:return r=n.stateNode,zt(),G(Te),G(ke),Oo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Kr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,tn!==null&&(cl(tn),tn=null))),el(e,n),Se(n),null;case 5:Po(n);var i=Xn(or.current);if(t=n.type,e!==null&&n.stateNode!=null)Qs(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(v(166));return Se(n),null}if(e=Xn(fn.current),Kr(n)){r=n.stateNode,t=n.type;var o=n.memoizedProps;switch(r[pn]=n,r[er]=o,e=(n.mode&1)!==0,t){case"dialog":K("cancel",r),K("close",r);break;case"iframe":case"object":case"embed":K("load",r);break;case"video":case"audio":for(i=0;i<Zt.length;i++)K(Zt[i],r);break;case"source":K("error",r);break;case"img":case"image":case"link":K("error",r),K("load",r);break;case"details":K("toggle",r);break;case"input":Nl(r,o),K("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},K("invalid",r);break;case"textarea":Ll(r,o),K("invalid",r)}Pi(t,o),i=null;for(var l in o)if(o.hasOwnProperty(l)){var a=o[l];l==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&Dr(r.textContent,a,e),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&Dr(r.textContent,a,e),i=["children",""+a]):B.hasOwnProperty(l)&&a!=null&&l==="onScroll"&&K("scroll",r)}switch(t){case"input":hr(r),Tl(r,o,!0);break;case"textarea":hr(r),Pl(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Fr)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=_l(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(t,{is:r.is}):(e=l.createElement(t),t==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,t),e[pn]=n,e[er]=r,$s(e,n,!1,!1),n.stateNode=e;e:{switch(l=_i(t,r),t){case"dialog":K("cancel",e),K("close",e),i=r;break;case"iframe":case"object":case"embed":K("load",e),i=r;break;case"video":case"audio":for(i=0;i<Zt.length;i++)K(Zt[i],e);i=r;break;case"source":K("error",e),i=r;break;case"img":case"image":case"link":K("error",e),K("load",e),i=r;break;case"details":K("toggle",e),i=r;break;case"input":Nl(e,r),i=Ni(e,r),K("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=w({},r,{value:void 0}),K("invalid",e);break;case"textarea":Ll(e,r),i=Li(e,r),K("invalid",e);break;default:i=r}Pi(t,i),a=i;for(o in a)if(a.hasOwnProperty(o)){var s=a[o];o==="style"?ql(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Ol(e,s)):o==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&It(e,s):typeof s=="number"&&It(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(B.hasOwnProperty(o)?s!=null&&o==="onScroll"&&K("scroll",e):s!=null&&Ze(e,o,s,l))}switch(t){case"input":hr(e),Tl(e,r,!1);break;case"textarea":hr(e),Pl(e);break;case"option":r.value!=null&&e.setAttribute("value",""+D(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?lt(e,!!r.multiple,o,!1):r.defaultValue!=null&&lt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Fr)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Se(n),null;case 6:if(e&&n.stateNode!=null)Ks(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(v(166));if(t=Xn(or.current),Xn(fn.current),Kr(n)){if(r=n.stateNode,t=n.memoizedProps,r[pn]=n,(o=r.nodeValue!==t)&&(e=Be,e!==null))switch(e.tag){case 3:Dr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Dr(r.nodeValue,t,(e.mode&1)!==0)}o&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[pn]=n,n.stateNode=r}return Se(n),null;case 13:if(G(ne),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(X&&De!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Za(),St(),n.flags|=98560,o=!1;else if(o=Kr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(v(318));if(o=n.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(v(317));o[pn]=n}else St(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Se(n),o=!1}else tn!==null&&(cl(tn),tn=null),o=!0;if(!o)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(ne.current&1)!==0?ue===0&&(ue=3):vl())),n.updateQueue!==null&&(n.flags|=4),Se(n),null);case 4:return zt(),el(e,n),e===null&&Yt(n.stateNode.containerInfo),Se(n),null;case 10:return No(n.type._context),Se(n),null;case 17:return Le(n.type)&&Vr(),Se(n),null;case 19:if(G(ne),o=n.memoizedState,o===null)return Se(n),null;if(r=(n.flags&128)!==0,l=o.rendering,l===null)if(r)dr(o,!1);else{if(ue!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(l=ei(e),l!==null){for(n.flags|=128,dr(o,!1),r=l.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)o=t,e=r,o.flags&=14680066,l=o.alternate,l===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return $(ne,ne.current&1|2),n.child}e=e.sibling}o.tail!==null&&oe()>Rt&&(n.flags|=128,r=!0,dr(o,!1),n.lanes=4194304)}else{if(!r)if(e=ei(l),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),dr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!X)return Se(n),null}else 2*oe()-o.renderingStartTime>Rt&&t!==1073741824&&(n.flags|=128,r=!0,dr(o,!1),n.lanes=4194304);o.isBackwards?(l.sibling=n.child,n.child=l):(t=o.last,t!==null?t.sibling=l:n.child=l,o.last=l)}return o.tail!==null?(n=o.tail,o.rendering=n,o.tail=n.sibling,o.renderingStartTime=oe(),n.sibling=null,t=ne.current,$(ne,r?t&1|2:t&1),n):(Se(n),null);case 22:case 23:return fl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&(n.mode&1)!==0?(Fe&1073741824)!==0&&(Se(n),n.subtreeFlags&6&&(n.flags|=8192)):Se(n),null;case 24:return null;case 25:return null}throw Error(v(156,n.tag))}function ac(e,n){switch(bo(n),n.tag){case 1:return Le(n.type)&&Vr(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return zt(),G(Te),G(ke),Oo(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Po(n),null;case 13:if(G(ne),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(v(340));St()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return G(ne),null;case 4:return zt(),null;case 10:return No(n.type._context),null;case 22:case 23:return fl(),null;case 24:return null;default:return null}}var ui=!1,be=!1,sc=typeof WeakSet=="function"?WeakSet:Set,b=null;function Ct(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ie(e,n,r)}else t.current=null}function nl(e,n,t){try{t()}catch(r){ie(e,n,r)}}var Gs=!1;function uc(e,n){if(fo=Rr,e=Ca(),io(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var l=0,a=-1,s=-1,f=0,h=0,y=e,m=null;n:for(;;){for(var S;y!==t||i!==0&&y.nodeType!==3||(a=l+i),y!==o||r!==0&&y.nodeType!==3||(s=l+r),y.nodeType===3&&(l+=y.nodeValue.length),(S=y.firstChild)!==null;)m=y,y=S;for(;;){if(y===e)break n;if(m===t&&++f===i&&(a=l),m===o&&++h===r&&(s=l),(S=y.nextSibling)!==null)break;y=m,m=y.parentNode}y=S}t=a===-1||s===-1?null:{start:a,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(vo={focusedElem:e,selectionRange:t},Rr=!1,b=n;b!==null;)if(n=b,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,b=e;else for(;b!==null;){n=b;try{var j=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(j!==null){var z=j.memoizedProps,le=j.memoizedState,c=n.stateNode,u=c.getSnapshotBeforeUpdate(n.elementType===n.type?z:rn(n.type,z),le);c.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var p=n.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(k){ie(n,n.return,k)}if(e=n.sibling,e!==null){e.return=n.return,b=e;break}b=n.return}return j=Gs,Gs=!1,j}function cr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&nl(n,t,o)}i=i.next}while(i!==r)}}function di(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function tl(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Js(e){var n=e.alternate;n!==null&&(e.alternate=null,Js(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[pn],delete n[er],delete n[yo],delete n[Wd],delete n[$d])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Zs(e){return e.tag===5||e.tag===3||e.tag===4}function Ys(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Zs(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function rl(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Fr));else if(r!==4&&(e=e.child,e!==null))for(rl(e,n,t),e=e.sibling;e!==null;)rl(e,n,t),e=e.sibling}function il(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(il(e,n,t),e=e.sibling;e!==null;)il(e,n,t),e=e.sibling}var me=null,on=!1;function Bn(e,n,t){for(t=t.child;t!==null;)Xs(e,n,t),t=t.sibling}function Xs(e,n,t){if(cn&&typeof cn.onCommitFiberUnmount=="function")try{cn.onCommitFiberUnmount(wr,t)}catch{}switch(t.tag){case 5:be||Ct(t,n);case 6:var r=me,i=on;me=null,Bn(e,n,t),me=r,on=i,me!==null&&(on?(e=me,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):me.removeChild(t.stateNode));break;case 18:me!==null&&(on?(e=me,t=t.stateNode,e.nodeType===8?ho(e.parentNode,t):e.nodeType===1&&ho(e,t),Vt(e)):ho(me,t.stateNode));break;case 4:r=me,i=on,me=t.stateNode.containerInfo,on=!0,Bn(e,n,t),me=r,on=i;break;case 0:case 11:case 14:case 15:if(!be&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,l=o.destroy;o=o.tag,l!==void 0&&((o&2)!==0||(o&4)!==0)&&nl(t,n,l),i=i.next}while(i!==r)}Bn(e,n,t);break;case 1:if(!be&&(Ct(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){ie(t,n,a)}Bn(e,n,t);break;case 21:Bn(e,n,t);break;case 22:t.mode&1?(be=(r=be)||t.memoizedState!==null,Bn(e,n,t),be=r):Bn(e,n,t);break;default:Bn(e,n,t)}}function eu(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new sc),n.forEach(function(r){var i=yc.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function ln(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var o=e,l=n,a=l;e:for(;a!==null;){switch(a.tag){case 5:me=a.stateNode,on=!1;break e;case 3:me=a.stateNode.containerInfo,on=!0;break e;case 4:me=a.stateNode.containerInfo,on=!0;break e}a=a.return}if(me===null)throw Error(v(160));Xs(o,l,i),me=null,on=!1;var s=i.alternate;s!==null&&(s.return=null),i.return=null}catch(f){ie(i,n,f)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)nu(n,e),n=n.sibling}function nu(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ln(n,e),mn(e),r&4){try{cr(3,e,e.return),di(3,e)}catch(z){ie(e,e.return,z)}try{cr(5,e,e.return)}catch(z){ie(e,e.return,z)}}break;case 1:ln(n,e),mn(e),r&512&&t!==null&&Ct(t,t.return);break;case 5:if(ln(n,e),mn(e),r&512&&t!==null&&Ct(t,t.return),e.flags&32){var i=e.stateNode;try{It(i,"")}catch(z){ie(e,e.return,z)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,l=t!==null?t.memoizedProps:o,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&Rl(i,o),_i(a,l);var f=_i(a,o);for(l=0;l<s.length;l+=2){var h=s[l],y=s[l+1];h==="style"?ql(i,y):h==="dangerouslySetInnerHTML"?Ol(i,y):h==="children"?It(i,y):Ze(i,h,y,f)}switch(a){case"input":Ri(i,o);break;case"textarea":Il(i,o);break;case"select":var m=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var S=o.value;S!=null?lt(i,!!o.multiple,S,!1):m!==!!o.multiple&&(o.defaultValue!=null?lt(i,!!o.multiple,o.defaultValue,!0):lt(i,!!o.multiple,o.multiple?[]:"",!1))}i[er]=o}catch(z){ie(e,e.return,z)}}break;case 6:if(ln(n,e),mn(e),r&4){if(e.stateNode===null)throw Error(v(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(z){ie(e,e.return,z)}}break;case 3:if(ln(n,e),mn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Vt(n.containerInfo)}catch(z){ie(e,e.return,z)}break;case 4:ln(n,e),mn(e);break;case 13:ln(n,e),mn(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(al=oe())),r&4&&eu(e);break;case 22:if(h=t!==null&&t.memoizedState!==null,e.mode&1?(be=(f=be)||h,ln(n,e),be=f):ln(n,e),mn(e),r&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!h&&(e.mode&1)!==0)for(b=e,h=e.child;h!==null;){for(y=b=h;b!==null;){switch(m=b,S=m.child,m.tag){case 0:case 11:case 14:case 15:cr(4,m,m.return);break;case 1:Ct(m,m.return);var j=m.stateNode;if(typeof j.componentWillUnmount=="function"){r=m,t=m.return;try{n=r,j.props=n.memoizedProps,j.state=n.memoizedState,j.componentWillUnmount()}catch(z){ie(r,t,z)}}break;case 5:Ct(m,m.return);break;case 22:if(m.memoizedState!==null){iu(y);continue}}S!==null?(S.return=m,b=S):iu(y)}h=h.sibling}e:for(h=null,y=e;;){if(y.tag===5){if(h===null){h=y;try{i=y.stateNode,f?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=y.stateNode,s=y.memoizedProps.style,l=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=Ml("display",l))}catch(z){ie(e,e.return,z)}}}else if(y.tag===6){if(h===null)try{y.stateNode.nodeValue=f?"":y.memoizedProps}catch(z){ie(e,e.return,z)}}else if((y.tag!==22&&y.tag!==23||y.memoizedState===null||y===e)&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===e)break e;for(;y.sibling===null;){if(y.return===null||y.return===e)break e;h===y&&(h=null),y=y.return}h===y&&(h=null),y.sibling.return=y.return,y=y.sibling}}break;case 19:ln(n,e),mn(e),r&4&&eu(e);break;case 21:break;default:ln(n,e),mn(e)}}function mn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Zs(t)){var r=t;break e}t=t.return}throw Error(v(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(It(i,""),r.flags&=-33);var o=Ys(e);il(e,o,i);break;case 3:case 4:var l=r.stateNode.containerInfo,a=Ys(e);rl(e,a,l);break;default:throw Error(v(161))}}catch(s){ie(e,e.return,s)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function dc(e,n,t){b=e,tu(e)}function tu(e,n,t){for(var r=(e.mode&1)!==0;b!==null;){var i=b,o=i.child;if(i.tag===22&&r){var l=i.memoizedState!==null||ui;if(!l){var a=i.alternate,s=a!==null&&a.memoizedState!==null||be;a=ui;var f=be;if(ui=l,(be=s)&&!f)for(b=i;b!==null;)l=b,s=l.child,l.tag===22&&l.memoizedState!==null?ou(i):s!==null?(s.return=l,b=s):ou(i);for(;o!==null;)b=o,tu(o),o=o.sibling;b=i,ui=a,be=f}ru(e)}else(i.subtreeFlags&8772)!==0&&o!==null?(o.return=i,b=o):ru(e)}}function ru(e){for(;b!==null;){var n=b;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:be||di(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!be)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:rn(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=n.updateQueue;o!==null&&is(n,o,r);break;case 3:var l=n.updateQueue;if(l!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}is(n,l,t)}break;case 5:var a=n.stateNode;if(t===null&&n.flags&4){t=a;var s=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var f=n.alternate;if(f!==null){var h=f.memoizedState;if(h!==null){var y=h.dehydrated;y!==null&&Vt(y)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}be||n.flags&512&&tl(n)}catch(m){ie(n,n.return,m)}}if(n===e){b=null;break}if(t=n.sibling,t!==null){t.return=n.return,b=t;break}b=n.return}}function iu(e){for(;b!==null;){var n=b;if(n===e){b=null;break}var t=n.sibling;if(t!==null){t.return=n.return,b=t;break}b=n.return}}function ou(e){for(;b!==null;){var n=b;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{di(4,n)}catch(s){ie(n,t,s)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(s){ie(n,i,s)}}var o=n.return;try{tl(n)}catch(s){ie(n,o,s)}break;case 5:var l=n.return;try{tl(n)}catch(s){ie(n,l,s)}}}catch(s){ie(n,n.return,s)}if(n===e){b=null;break}var a=n.sibling;if(a!==null){a.return=n.return,b=a;break}b=n.return}}var cc=Math.ceil,ci=ye.ReactCurrentDispatcher,ol=ye.ReactCurrentOwner,Ge=ye.ReactCurrentBatchConfig,O=0,fe=null,ae=null,ge=0,Fe=0,Nt=_n(0),ue=0,pr=null,nt=0,pi=0,ll=0,fr=null,Pe=null,al=0,Rt=1/0,zn=null,fi=!1,sl=null,Dn=null,vi=!1,Fn=null,mi=0,vr=0,ul=null,gi=-1,hi=0;function Ee(){return(O&6)!==0?oe():gi!==-1?gi:gi=oe()}function Un(e){return(e.mode&1)===0?1:(O&2)!==0&&ge!==0?ge&-ge:Kd.transition!==null?(hi===0&&(hi=Yl()),hi):(e=F,e!==0||(e=window.event,e=e===void 0?16:aa(e.type)),e)}function an(e,n,t,r){if(50<vr)throw vr=0,ul=null,Error(v(185));At(e,t,r),((O&2)===0||e!==fe)&&(e===fe&&((O&2)===0&&(pi|=t),ue===4&&Vn(e,ge)),_e(e,r),t===1&&O===0&&(n.mode&1)===0&&(Rt=oe()+500,Wr&&Mn()))}function _e(e,n){var t=e.callbackNode;Ku(e,n);var r=Er(e,e===fe?ge:0);if(r===0)t!==null&&Gl(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Gl(t),n===1)e.tag===0?Qd(au.bind(null,e)):$a(au.bind(null,e)),Vd(function(){(O&6)===0&&Mn()}),t=null;else{switch(Xl(r)){case 1:t=Fi;break;case 4:t=Jl;break;case 16:t=br;break;case 536870912:t=Zl;break;default:t=br}t=mu(t,lu.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function lu(e,n){if(gi=-1,hi=0,(O&6)!==0)throw Error(v(327));var t=e.callbackNode;if(Tt()&&e.callbackNode!==t)return null;var r=Er(e,e===fe?ge:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||n)n=yi(e,r);else{n=r;var i=O;O|=2;var o=uu();(fe!==e||ge!==n)&&(zn=null,Rt=oe()+500,rt(e,n));do try{vc();break}catch(a){su(e,a)}while(!0);Co(),ci.current=o,O=i,ae!==null?n=0:(fe=null,ge=0,n=ue)}if(n!==0){if(n===2&&(i=Ui(e),i!==0&&(r=i,n=dl(e,i))),n===1)throw t=pr,rt(e,0),Vn(e,r),_e(e,oe()),t;if(n===6)Vn(e,r);else{if(i=e.current.alternate,(r&30)===0&&!pc(i)&&(n=yi(e,r),n===2&&(o=Ui(e),o!==0&&(r=o,n=dl(e,o))),n===1))throw t=pr,rt(e,0),Vn(e,r),_e(e,oe()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(v(345));case 2:it(e,Pe,zn);break;case 3:if(Vn(e,r),(r&130023424)===r&&(n=al+500-oe(),10<n)){if(Er(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){Ee(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=go(it.bind(null,e,Pe,zn),n);break}it(e,Pe,zn);break;case 4:if(Vn(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var l=31-en(r);o=1<<l,l=n[l],l>i&&(i=l),r&=~o}if(r=i,r=oe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*cc(r/1960))-r,10<r){e.timeoutHandle=go(it.bind(null,e,Pe,zn),r);break}it(e,Pe,zn);break;case 5:it(e,Pe,zn);break;default:throw Error(v(329))}}}return _e(e,oe()),e.callbackNode===t?lu.bind(null,e):null}function dl(e,n){var t=fr;return e.current.memoizedState.isDehydrated&&(rt(e,n).flags|=256),e=yi(e,n),e!==2&&(n=Pe,Pe=t,n!==null&&cl(n)),e}function cl(e){Pe===null?Pe=e:Pe.push.apply(Pe,e)}function pc(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],o=i.getSnapshot;i=i.value;try{if(!nn(o(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Vn(e,n){for(n&=~ll,n&=~pi,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-en(n),r=1<<t;e[t]=-1,n&=~r}}function au(e){if((O&6)!==0)throw Error(v(327));Tt();var n=Er(e,0);if((n&1)===0)return _e(e,oe()),null;var t=yi(e,n);if(e.tag!==0&&t===2){var r=Ui(e);r!==0&&(n=r,t=dl(e,r))}if(t===1)throw t=pr,rt(e,0),Vn(e,n),_e(e,oe()),t;if(t===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,it(e,Pe,zn),_e(e,oe()),null}function pl(e,n){var t=O;O|=1;try{return e(n)}finally{O=t,O===0&&(Rt=oe()+500,Wr&&Mn())}}function tt(e){Fn!==null&&Fn.tag===0&&(O&6)===0&&Tt();var n=O;O|=1;var t=Ge.transition,r=F;try{if(Ge.transition=null,F=1,e)return e()}finally{F=r,Ge.transition=t,O=n,(O&6)===0&&Mn()}}function fl(){Fe=Nt.current,G(Nt)}function rt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Ud(t)),ae!==null)for(t=ae.return;t!==null;){var r=t;switch(bo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Vr();break;case 3:zt(),G(Te),G(ke),Oo();break;case 5:Po(r);break;case 4:zt();break;case 13:G(ne);break;case 19:G(ne);break;case 10:No(r.type._context);break;case 22:case 23:fl()}t=t.return}if(fe=e,ae=e=Hn(e.current,null),ge=Fe=n,ue=0,pr=null,ll=pi=nt=0,Pe=fr=null,Yn!==null){for(n=0;n<Yn.length;n++)if(t=Yn[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,o=t.pending;if(o!==null){var l=o.next;o.next=i,r.next=l}t.pending=r}Yn=null}return e}function su(e,n){do{var t=ae;try{if(Co(),ni.current=oi,ti){for(var r=te.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}ti=!1}if(et=0,pe=se=te=null,lr=!1,ar=0,ol.current=null,t===null||t.return===null){ue=1,pr=n,ae=null;break}e:{var o=e,l=t.return,a=t,s=n;if(n=ge,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var f=s,h=a,y=h.tag;if((h.mode&1)===0&&(y===0||y===11||y===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var S=Ps(l);if(S!==null){S.flags&=-257,_s(S,l,a,o,n),S.mode&1&&Is(o,f,n),n=S,s=f;var j=n.updateQueue;if(j===null){var z=new Set;z.add(s),n.updateQueue=z}else j.add(s);break e}else{if((n&1)===0){Is(o,f,n),vl();break e}s=Error(v(426))}}else if(X&&a.mode&1){var le=Ps(l);if(le!==null){(le.flags&65536)===0&&(le.flags|=256),_s(le,l,a,o,n),zo(Et(s,a));break e}}o=s=Et(s,a),ue!==4&&(ue=2),fr===null?fr=[o]:fr.push(o),o=l;do{switch(o.tag){case 3:o.flags|=65536,n&=-n,o.lanes|=n;var c=Ts(o,s,n);rs(o,c);break e;case 1:a=s;var u=o.type,p=o.stateNode;if((o.flags&128)===0&&(typeof u.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Dn===null||!Dn.has(p)))){o.flags|=65536,n&=-n,o.lanes|=n;var k=Ls(o,a,n);rs(o,k);break e}}o=o.return}while(o!==null)}cu(t)}catch(E){n=E,ae===t&&t!==null&&(ae=t=t.return);continue}break}while(!0)}function uu(){var e=ci.current;return ci.current=oi,e===null?oi:e}function vl(){(ue===0||ue===3||ue===2)&&(ue=4),fe===null||(nt&268435455)===0&&(pi&268435455)===0||Vn(fe,ge)}function yi(e,n){var t=O;O|=2;var r=uu();(fe!==e||ge!==n)&&(zn=null,rt(e,n));do try{fc();break}catch(i){su(e,i)}while(!0);if(Co(),O=t,ci.current=r,ae!==null)throw Error(v(261));return fe=null,ge=0,ue}function fc(){for(;ae!==null;)du(ae)}function vc(){for(;ae!==null&&!Bu();)du(ae)}function du(e){var n=vu(e.alternate,e,Fe);e.memoizedProps=e.pendingProps,n===null?cu(e):ae=n,ol.current=null}function cu(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=lc(t,n,Fe),t!==null){ae=t;return}}else{if(t=ac(t,n),t!==null){t.flags&=32767,ae=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ue=6,ae=null;return}}if(n=n.sibling,n!==null){ae=n;return}ae=n=e}while(n!==null);ue===0&&(ue=5)}function it(e,n,t){var r=F,i=Ge.transition;try{Ge.transition=null,F=1,mc(e,n,t,r)}finally{Ge.transition=i,F=r}return null}function mc(e,n,t,r){do Tt();while(Fn!==null);if((O&6)!==0)throw Error(v(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(Gu(e,o),e===fe&&(ae=fe=null,ge=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||vi||(vi=!0,mu(br,function(){return Tt(),null})),o=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||o){o=Ge.transition,Ge.transition=null;var l=F;F=1;var a=O;O|=4,ol.current=null,uc(e,t),nu(t,e),Od(vo),Rr=!!fo,vo=fo=null,e.current=t,dc(t),Du(),O=a,F=l,Ge.transition=o}else e.current=t;if(vi&&(vi=!1,Fn=e,mi=i),o=e.pendingLanes,o===0&&(Dn=null),Vu(t.stateNode),_e(e,oe()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(fi)throw fi=!1,e=sl,sl=null,e;return(mi&1)!==0&&e.tag!==0&&Tt(),o=e.pendingLanes,(o&1)!==0?e===ul?vr++:(vr=0,ul=e):vr=0,Mn(),null}function Tt(){if(Fn!==null){var e=Xl(mi),n=Ge.transition,t=F;try{if(Ge.transition=null,F=16>e?16:e,Fn===null)var r=!1;else{if(e=Fn,Fn=null,mi=0,(O&6)!==0)throw Error(v(331));var i=O;for(O|=4,b=e.current;b!==null;){var o=b,l=o.child;if((b.flags&16)!==0){var a=o.deletions;if(a!==null){for(var s=0;s<a.length;s++){var f=a[s];for(b=f;b!==null;){var h=b;switch(h.tag){case 0:case 11:case 15:cr(8,h,o)}var y=h.child;if(y!==null)y.return=h,b=y;else for(;b!==null;){h=b;var m=h.sibling,S=h.return;if(Js(h),h===f){b=null;break}if(m!==null){m.return=S,b=m;break}b=S}}}var j=o.alternate;if(j!==null){var z=j.child;if(z!==null){j.child=null;do{var le=z.sibling;z.sibling=null,z=le}while(z!==null)}}b=o}}if((o.subtreeFlags&2064)!==0&&l!==null)l.return=o,b=l;else e:for(;b!==null;){if(o=b,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:cr(9,o,o.return)}var c=o.sibling;if(c!==null){c.return=o.return,b=c;break e}b=o.return}}var u=e.current;for(b=u;b!==null;){l=b;var p=l.child;if((l.subtreeFlags&2064)!==0&&p!==null)p.return=l,b=p;else e:for(l=u;b!==null;){if(a=b,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:di(9,a)}}catch(E){ie(a,a.return,E)}if(a===l){b=null;break e}var k=a.sibling;if(k!==null){k.return=a.return,b=k;break e}b=a.return}}if(O=i,Mn(),cn&&typeof cn.onPostCommitFiberRoot=="function")try{cn.onPostCommitFiberRoot(wr,e)}catch{}r=!0}return r}finally{F=t,Ge.transition=n}}return!1}function pu(e,n,t){n=Et(t,n),n=Ts(e,n,1),e=An(e,n,1),n=Ee(),e!==null&&(At(e,1,n),_e(e,n))}function ie(e,n,t){if(e.tag===3)pu(e,e,t);else for(;n!==null;){if(n.tag===3){pu(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Dn===null||!Dn.has(r))){e=Et(t,e),e=Ls(n,e,1),n=An(n,e,1),e=Ee(),n!==null&&(At(n,1,e),_e(n,e));break}}n=n.return}}function gc(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=Ee(),e.pingedLanes|=e.suspendedLanes&t,fe===e&&(ge&t)===t&&(ue===4||ue===3&&(ge&130023424)===ge&&500>oe()-al?rt(e,0):ll|=t),_e(e,n)}function fu(e,n){n===0&&((e.mode&1)===0?n=1:(n=zr,zr<<=1,(zr&130023424)===0&&(zr=4194304)));var t=Ee();e=bn(e,n),e!==null&&(At(e,n,t),_e(e,t))}function hc(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),fu(e,t)}function yc(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(v(314))}r!==null&&r.delete(n),fu(e,t)}var vu;vu=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Te.current)Ie=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return Ie=!1,oc(e,n,t);Ie=(e.flags&131072)!==0}else Ie=!1,X&&(n.flags&1048576)!==0&&Qa(n,Qr,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;si(e,n),e=n.pendingProps;var i=yt(n,ke.current);jt(n,t),i=Ao(null,n,r,e,i,t);var o=Bo();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Le(r)?(o=!0,Hr(n)):o=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Lo(n),i.updater=li,n.stateNode=i,i._reactInternals=n,Wo(n,r,e,t),n=Go(null,n,r,!0,o,t)):(n.tag=0,X&&o&&So(n),ze(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(si(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=xc(r),e=rn(r,e),i){case 0:n=Ko(null,n,r,e,t);break e;case 1:n=Ds(null,n,r,e,t);break e;case 11:n=Os(null,n,r,e,t);break e;case 14:n=Ms(null,n,r,rn(r.type,e),t);break e}throw Error(v(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:rn(r,i),Ko(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:rn(r,i),Ds(e,n,r,i,t);case 3:e:{if(Fs(n),e===null)throw Error(v(387));r=n.pendingProps,o=n.memoizedState,i=o.element,ts(e,n),Xr(n,r,null,t);var l=n.memoizedState;if(r=l.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},n.updateQueue.baseState=o,n.memoizedState=o,n.flags&256){i=Et(Error(v(423)),n),n=Us(e,n,r,t,i);break e}else if(r!==i){i=Et(Error(v(424)),n),n=Us(e,n,r,t,i);break e}else for(De=Pn(n.stateNode.containerInfo.firstChild),Be=n,X=!0,tn=null,t=es(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(St(),r===i){n=jn(e,n,t);break e}ze(e,n,r,t)}n=n.child}return n;case 5:return os(n),e===null&&jo(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,l=i.children,mo(r,i)?l=null:o!==null&&mo(r,o)&&(n.flags|=32),Bs(e,n),ze(e,n,l,t),n.child;case 6:return e===null&&jo(n),null;case 13:return Vs(e,n,t);case 4:return Io(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=bt(n,null,r,t):ze(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:rn(r,i),Os(e,n,r,i,t);case 7:return ze(e,n,n.pendingProps,t),n.child;case 8:return ze(e,n,n.pendingProps.children,t),n.child;case 12:return ze(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,o=n.memoizedProps,l=i.value,$(Jr,r._currentValue),r._currentValue=l,o!==null)if(nn(o.value,l)){if(o.children===i.children&&!Te.current){n=jn(e,n,t);break e}}else for(o=n.child,o!==null&&(o.return=n);o!==null;){var a=o.dependencies;if(a!==null){l=o.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=wn(-1,t&-t),s.tag=2;var f=o.updateQueue;if(f!==null){f=f.shared;var h=f.pending;h===null?s.next=s:(s.next=h.next,h.next=s),f.pending=s}}o.lanes|=t,s=o.alternate,s!==null&&(s.lanes|=t),Ro(o.return,t,n),a.lanes|=t;break}s=s.next}}else if(o.tag===10)l=o.type===n.type?null:o.child;else if(o.tag===18){if(l=o.return,l===null)throw Error(v(341));l.lanes|=t,a=l.alternate,a!==null&&(a.lanes|=t),Ro(l,t,n),l=o.sibling}else l=o.child;if(l!==null)l.return=o;else for(l=o;l!==null;){if(l===n){l=null;break}if(o=l.sibling,o!==null){o.return=l.return,l=o;break}l=l.return}o=l}ze(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,jt(n,t),i=Qe(i),r=r(i),n.flags|=1,ze(e,n,r,t),n.child;case 14:return r=n.type,i=rn(r,n.pendingProps),i=rn(r.type,i),Ms(e,n,r,i,t);case 15:return qs(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:rn(r,i),si(e,n),n.tag=1,Le(r)?(e=!0,Hr(n)):e=!1,jt(n,t),Ns(n,r,i),Wo(n,r,i,t),Go(null,n,r,!0,e,t);case 19:return Ws(e,n,t);case 22:return As(e,n,t)}throw Error(v(156,n.tag))};function mu(e,n){return Kl(e,n)}function kc(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Je(e,n,t,r){return new kc(e,n,t,r)}function ml(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xc(e){if(typeof e=="function")return ml(e)?1:0;if(e!=null){if(e=e.$$typeof,e===un)return 11;if(e===dn)return 14}return 2}function Hn(e,n){var t=e.alternate;return t===null?(t=Je(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function ki(e,n,t,r,i,o){var l=2;if(r=e,typeof e=="function")ml(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Ne:return ot(t.children,i,o,n);case He:l=8,i|=8;break;case En:return e=Je(12,t,n,i|2),e.elementType=En,e.lanes=o,e;case Me:return e=Je(13,t,n,i),e.elementType=Me,e.lanes=o,e;case Xe:return e=Je(19,t,n,i),e.elementType=Xe,e.lanes=o,e;case re:return xi(t,i,o,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case hn:l=10;break e;case $n:l=9;break e;case un:l=11;break e;case dn:l=14;break e;case Re:l=16,r=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return n=Je(l,t,n,i),n.elementType=e,n.type=r,n.lanes=o,n}function ot(e,n,t,r){return e=Je(7,e,r,n),e.lanes=t,e}function xi(e,n,t,r){return e=Je(22,e,r,n),e.elementType=re,e.lanes=t,e.stateNode={isHidden:!1},e}function gl(e,n,t){return e=Je(6,e,null,n),e.lanes=t,e}function hl(e,n,t){return n=Je(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Sc(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vi(0),this.expirationTimes=Vi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vi(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function yl(e,n,t,r,i,o,l,a,s){return e=new Sc(e,n,t,a,s),n===1?(n=1,o===!0&&(n|=8)):n=0,o=Je(3,null,null,n),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lo(o),e}function bc(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:je,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function gu(e){if(!e)return On;e=e._reactInternals;e:{if(Qn(e)!==e||e.tag!==1)throw Error(v(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Le(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(v(171))}if(e.tag===1){var t=e.type;if(Le(t))return Ha(e,t,n)}return n}function hu(e,n,t,r,i,o,l,a,s){return e=yl(t,r,!0,e,i,o,l,a,s),e.context=gu(null),t=e.current,r=Ee(),i=Un(t),o=wn(r,i),o.callback=n??null,An(t,o,i),e.current.lanes=i,At(e,i,r),_e(e,r),e}function Si(e,n,t,r){var i=n.current,o=Ee(),l=Un(i);return t=gu(t),n.context===null?n.context=t:n.pendingContext=t,n=wn(o,l),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=An(i,n,l),e!==null&&(an(e,i,l,o),Yr(e,i,l)),l}function bi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function yu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function kl(e,n){yu(e,n),(e=e.alternate)&&yu(e,n)}function wc(){return null}var ku=typeof reportError=="function"?reportError:function(e){console.error(e)};function xl(e){this._internalRoot=e}wi.prototype.render=xl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(v(409));Si(e,n,null,null)},wi.prototype.unmount=xl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;tt(function(){Si(null,e,null,null)}),n[yn]=null}};function wi(e){this._internalRoot=e}wi.prototype.unstable_scheduleHydration=function(e){if(e){var n=ta();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Tn.length&&n!==0&&n<Tn[t].priority;t++);Tn.splice(t,0,e),t===0&&oa(e)}};function Sl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ji(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function xu(){}function jc(e,n,t,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var f=bi(l);o.call(f)}}var l=hu(n,r,e,0,null,!1,!1,"",xu);return e._reactRootContainer=l,e[yn]=l.current,Yt(e.nodeType===8?e.parentNode:e),tt(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var f=bi(s);a.call(f)}}var s=yl(e,0,!1,null,null,!1,!1,"",xu);return e._reactRootContainer=s,e[yn]=s.current,Yt(e.nodeType===8?e.parentNode:e),tt(function(){Si(n,s,t,r)}),s}function zi(e,n,t,r,i){var o=t._reactRootContainer;if(o){var l=o;if(typeof i=="function"){var a=i;i=function(){var s=bi(l);a.call(s)}}Si(n,l,e,i)}else l=jc(t,n,e,i,r);return bi(l)}ea=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=qt(n.pendingLanes);t!==0&&(Hi(n,t|1),_e(n,oe()),(O&6)===0&&(Rt=oe()+500,Mn()))}break;case 13:tt(function(){var r=bn(e,1);if(r!==null){var i=Ee();an(r,e,1,i)}}),kl(e,1)}},Wi=function(e){if(e.tag===13){var n=bn(e,134217728);if(n!==null){var t=Ee();an(n,e,134217728,t)}kl(e,134217728)}},na=function(e){if(e.tag===13){var n=Un(e),t=bn(e,n);if(t!==null){var r=Ee();an(t,e,n,r)}kl(e,n)}},ta=function(){return F},ra=function(e,n){var t=F;try{return F=e,n()}finally{F=t}},qi=function(e,n,t){switch(n){case"input":if(Ri(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Ur(r);if(!i)throw Error(v(90));Cl(r),Ri(r,i)}}}break;case"textarea":Il(e,t);break;case"select":n=t.value,n!=null&&lt(e,!!t.multiple,n,!1)}},Fl=pl,Ul=tt;var zc={usingClientEntryPoint:!1,Events:[nr,gt,Ur,Bl,Dl,pl]},mr={findFiberByHostInstance:Kn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ec={bundleType:mr.bundleType,version:mr.version,rendererPackageName:mr.rendererPackageName,rendererConfig:mr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ye.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=$l(e),e===null?null:e.stateNode},findFiberByHostInstance:mr.findFiberByHostInstance||wc,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ei=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ei.isDisabled&&Ei.supportsFiber)try{wr=Ei.inject(Ec),cn=Ei}catch{}}return Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zc,Oe.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Sl(n))throw Error(v(200));return bc(e,n,null,t)},Oe.createRoot=function(e,n){if(!Sl(e))throw Error(v(299));var t=!1,r="",i=ku;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=yl(e,1,!1,null,null,t,!1,r,i),e[yn]=n.current,Yt(e.nodeType===8?e.parentNode:e),new xl(n)},Oe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=$l(n),e=e===null?null:e.stateNode,e},Oe.flushSync=function(e){return tt(e)},Oe.hydrate=function(e,n,t){if(!ji(n))throw Error(v(200));return zi(null,e,n,!0,t)},Oe.hydrateRoot=function(e,n,t){if(!Sl(e))throw Error(v(405));var r=t!=null&&t.hydratedSources||null,i=!1,o="",l=ku;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),n=hu(n,null,e,1,t??null,i,!1,o,l),e[yn]=n.current,Yt(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new wi(n)},Oe.render=function(e,n,t){if(!ji(n))throw Error(v(200));return zi(null,e,n,!1,t)},Oe.unmountComponentAtNode=function(e){if(!ji(e))throw Error(v(40));return e._reactRootContainer?(tt(function(){zi(null,null,e,!1,function(){e._reactRootContainer=null,e[yn]=null})}),!0):!1},Oe.unstable_batchedUpdates=pl,Oe.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!ji(t))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return zi(e,n,t,!1,r)},Oe.version="18.3.1-next-f1338f8080-20240426",Oe}var Nu;function _c(){if(Nu)return jl.exports;Nu=1;function L(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(L)}catch(U){console.error(U)}}return L(),jl.exports=Pc(),jl.exports}var Ru;function Oc(){if(Ru)return Ci;Ru=1;var L=_c();return Ci.createRoot=L.createRoot,Ci.hydrateRoot=L.hydrateRoot,Ci}var Mc=Oc();const qc=`
<!DOCTYPE html>
<html lang="sl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Festival (ne)hvaležnosti — Walid Raad</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet">
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
:root{
  --bg:#0e0d0b;
  --surface:#141310;
  --surface2:#1c1a14;
  --surface3:#252319;
  --gold:#c8a96e;
  --gold-dim:#8a6e3f;
  --gold-bright:#e8c882;
  --text:#e8e4d4;
  --text-dim:#9a9680;
  --text-faint:#4a4840;
  --teal:#2a9b8a;
  --teal-dim:#1d6b61;
  --teal-bright:#3dc4b0;
  --amber:#c8a96e;
  --purple:#7a6ab0;
  --purple-dim:#52477a;
  --border:rgba(255,255,220,0.07);
  --border-gold:rgba(200,169,110,0.25);
  --serif:'Cormorant Garamond',Georgia,serif;
  --mono:'DM Mono','Courier New',monospace;
  --r:2px;
}
html,body{height:100%;overflow:hidden;background:var(--bg)}
body{font-family:var(--mono);color:var(--text);font-size:13px;line-height:1.6}

/* ── DEVICE FRAME ────────────────────────────────────── */
#app-shell{
  width:390px;height:844px;
  margin:0 auto;
  background:var(--bg);
  border-radius:44px;
  overflow:hidden;
  position:relative;
  border:1px solid rgba(255,255,220,0.12);
  box-shadow:0 0 80px rgba(0,0,0,0.8);
  display:flex;flex-direction:column;
}
@media(max-width:440px){
  #app-shell{width:100vw;height:100dvh;border-radius:0;border:none;box-shadow:none}
  body{overflow:auto}
  html,body{height:auto}
}
@media(min-height:900px) and (min-width:440px){
  body{display:flex;align-items:center;justify-content:center;min-height:100vh;overflow:auto}
}

/* ── STATUS BAR ─────────────────────────────────────── */
#status-bar{
  height:44px;padding:14px 28px 0;
  display:flex;justify-content:space-between;align-items:center;
  flex-shrink:0;position:relative;z-index:10;
}
#status-bar .time{font-size:15px;font-weight:500;letter-spacing:0.02em;color:var(--text)}
#status-bar .icons{display:flex;gap:6px;align-items:center;opacity:0.8}
#status-bar .icons svg{width:16px;height:16px;fill:currentColor}

/* ── SCREENS ────────────────────────────────────────── */
.screen{
  position:absolute;inset:0;
  display:flex;flex-direction:column;
  opacity:0;pointer-events:none;
  transition:opacity 0.4s ease,transform 0.4s ease;
  transform:translateY(12px);
}
.screen.active{
  opacity:1;pointer-events:all;
  transform:translateY(0);
}
.screen.exit-left{opacity:0;transform:translateX(-20px)}
.screen.exit-right{opacity:0;transform:translateX(20px)}
.screen-content{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.screen-content::-webkit-scrollbar{display:none}

/* ── NAV BAR ────────────────────────────────────────── */
.nav-bar{
  height:56px;flex-shrink:0;
  display:flex;align-items:center;
  padding:0 20px;
  border-top:1px solid var(--border);
  background:var(--bg);
  position:relative;z-index:10;
}
.nav-back{
  display:flex;align-items:center;gap:6px;
  color:var(--gold-dim);font-size:11px;letter-spacing:0.08em;text-transform:uppercase;
  cursor:pointer;transition:color 0.2s;background:none;border:none;font-family:var(--mono);
}
.nav-back:hover{color:var(--gold)}
.nav-back svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.5}
.nav-title{
  position:absolute;left:50%;transform:translateX(-50%);
  font-family:var(--mono);font-size:10px;letter-spacing:0.12em;text-transform:uppercase;
  color:var(--text-dim);white-space:nowrap;
}

/* ── MODE INDICATOR ─────────────────────────────────── */
.mode-dot{
  width:6px;height:6px;border-radius:50%;
  display:inline-block;margin-right:6px;flex-shrink:0;
}
.mode-teal .mode-dot{background:var(--teal)}
.mode-amber .mode-dot{background:var(--amber)}
.mode-purple .mode-dot{background:var(--purple)}

/* ── TYPOGRAPHY UTILS ───────────────────────────────── */
.display{font-family:var(--serif);font-weight:300;line-height:1.15;color:var(--text)}
.display-italic{font-family:var(--serif);font-style:italic;font-weight:300;line-height:1.2}
.label{font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:var(--text-dim)}
.caption{font-size:11px;color:var(--text-dim);line-height:1.5}
.mono-sm{font-size:11px;font-family:var(--mono);color:var(--text-dim)}

/* ── CARDS ──────────────────────────────────────────── */
.card{
  background:var(--surface2);
  border:1px solid var(--border);
  border-radius:3px;
  padding:20px;
}
.card-gold{border-color:var(--border-gold)}
.artist-card{
  display:grid;
  grid-template-columns:1fr 78px;
  gap:16px;
  align-items:center;
}
.artist-portrait{
  width:78px;
  aspect-ratio:3/4;
  object-fit:cover;
  object-position:center top;
  border-radius:2px;
  border:1px solid var(--border-gold);
  filter:saturate(0.8) contrast(0.95);
}
.video-frame{
  width:100%;
  margin:0 0 20px;
  padding:0;
  border:1px solid var(--border-gold);
  border-radius:3px;
  background:var(--surface2);
  overflow:hidden;
}
.room-video{
  width:100%;
  display:block;
  border-radius:2px;
  background:var(--surface2);
}

/* ── BUTTONS ────────────────────────────────────────── */
.btn{
  display:block;width:100%;padding:14px 20px;
  border:1px solid var(--border-gold);
  border-radius:var(--r);
  background:transparent;
  color:var(--gold);font-family:var(--mono);font-size:12px;letter-spacing:0.08em;
  cursor:pointer;transition:all 0.2s;text-align:center;
}
.btn:hover,.btn:active{background:rgba(200,169,110,0.08);border-color:var(--gold)}
.btn-primary{
  background:var(--gold);color:var(--bg);
  border-color:var(--gold);font-weight:500;
}
.btn-primary:hover{background:var(--gold-bright)}
.btn-ghost{
  border-color:var(--border);color:var(--text-dim);
}
.btn-ghost:hover{border-color:var(--border-gold);color:var(--gold-dim)}

/* ── PROGRESS BAR ───────────────────────────────────── */
.progress-track{height:2px;background:rgba(255,255,220,0.06);border-radius:1px;overflow:hidden}
.progress-fill{height:100%;background:var(--gold);transition:width 0.6s ease;border-radius:1px}

/* ── ROOM LIST ITEM ─────────────────────────────────── */
.room-item{
  display:flex;align-items:center;gap:16px;
  padding:18px 20px;
  border-bottom:1px solid var(--border);
  cursor:pointer;transition:background 0.2s;
}
.room-item:hover,.room-item:active{background:var(--surface2)}
.room-item:last-child{border-bottom:none}
.room-num{
  font-family:var(--mono);font-size:11px;color:var(--text-faint);
  width:22px;flex-shrink:0;
}
.room-info{flex:1}
.room-title{font-family:var(--serif);font-size:16px;font-weight:400;color:var(--text);margin-bottom:3px}
.room-sub{font-size:10px;color:var(--text-dim);letter-spacing:0.06em;text-transform:uppercase}
.room-status{
  width:8px;height:8px;border-radius:50%;border:1px solid var(--text-faint);
  flex-shrink:0;
}
.room-status.visited{background:var(--gold);border-color:var(--gold)}
.room-chevron{color:var(--text-faint);flex-shrink:0}
.room-chevron svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.5}

/* ── INTERACTION CONTAINERS ─────────────────────────── */
.interaction-box{
  background:var(--surface);
  border:1px solid var(--border-gold);
  border-radius:3px;
  padding:24px 20px;
}
.response-msg{
  font-family:var(--serif);font-size:15px;font-style:italic;
  color:var(--text);line-height:1.6;
  padding:16px 0;
  border-top:1px solid var(--border);
  margin-top:16px;
  display:none;
}
.response-msg.visible{display:block}

/* ── CHOICE GRID ────────────────────────────────────── */
.choice-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.choice-btn{
  padding:14px 10px;
  border:1px solid var(--border);
  border-radius:var(--r);
  background:var(--surface3);
  color:var(--text-dim);
  font-family:var(--mono);font-size:10px;letter-spacing:0.06em;text-transform:uppercase;
  cursor:pointer;transition:all 0.25s;text-align:center;line-height:1.4;
}
.choice-btn:hover{border-color:var(--border-gold);color:var(--gold)}
.choice-btn.selected{
  border-color:var(--gold);color:var(--gold);
  background:rgba(200,169,110,0.06);
}

/* ── SLIDER ─────────────────────────────────────────── */
.slider-wrap{padding:8px 0 20px}
.slider-track{position:relative;height:2px;background:rgba(255,255,220,0.08);border-radius:1px;margin:8px 0}
input[type=range]{
  width:100%;height:2px;-webkit-appearance:none;appearance:none;
  background:transparent;cursor:pointer;
  position:relative;z-index:2;
}
input[type=range]::-webkit-slider-thumb{
  -webkit-appearance:none;width:18px;height:18px;border-radius:50%;
  background:var(--gold);border:none;cursor:pointer;
  box-shadow:0 0 0 3px rgba(200,169,110,0.15);
}
input[type=range]::-webkit-slider-runnable-track{height:2px;background:rgba(255,255,220,0.08)}
.slider-labels{display:flex;justify-content:space-between;margin-top:6px}

/* ── DRAG LIGHT ─────────────────────────────────────── */
#light-canvas{
  width:100%;height:220px;
  background:var(--surface);
  border-radius:var(--r);
  cursor:crosshair;
  position:relative;
  overflow:hidden;
  border:1px solid var(--border);
}
.light-figure{
  position:absolute;bottom:0;
  display:flex;flex-direction:column;align-items:center;
  pointer-events:none;
}
.figure-body{
  width:2px;height:60px;background:rgba(232,228,212,0.12);
  position:relative;
}
.figure-shadow{
  position:absolute;bottom:0;left:50%;
  transform-origin:bottom center;
  background:rgba(0,0,0,0.4);
  border-radius:2px 2px 0 0;
  transition:all 0.15s ease;
}

/* ── CARD FLIP (Soba 04) ────────────────────────────── */
.flip-card{perspective:800px;height:140px;cursor:pointer}
.flip-inner{
  position:relative;width:100%;height:100%;
  transform-style:preserve-3d;
  transition:transform 0.6s ease;
}
.flip-inner.flipped{transform:rotateY(180deg)}
.flip-front,.flip-back{
  position:absolute;inset:0;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;
  border:1px solid var(--border-gold);
  border-radius:3px;padding:20px;
  background:var(--surface2);
  display:flex;flex-direction:column;justify-content:space-between;
}
.flip-back{transform:rotateY(180deg);background:var(--surface3)}
.photo-flip{height:160px;margin-bottom:20px}
.photo-flip-portrait{height:auto;aspect-ratio:3/4}
.photo-flip-1400-933{height:auto;aspect-ratio:1400/933}
.photo-flip-1400-951{height:auto;aspect-ratio:1400/951}
.photo-flip-1786-1116{height:auto;aspect-ratio:1786/1116}
.photo-flip-829-971{height:auto;aspect-ratio:829/971}
.photo-flip-4-3{height:auto;aspect-ratio:4/3}
.photo-flip .flip-front,.photo-flip .flip-back{padding:0;overflow:hidden;justify-content:center}
.photo-flip img{width:100%;height:100%;object-fit:cover;display:block}
.photo-flip .flip-back{align-items:center;text-align:center;padding:24px;background:var(--surface2);overflow-y:auto}
.photo-flip .flip-back p{font-family:var(--serif);font-size:21px;font-style:italic;color:var(--text);line-height:1.35}
.photo-flip .flip-back .flip-title{font-family:var(--mono);font-size:13px;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold);margin-bottom:12px}
.photo-flip .flip-back .flip-copy{font-family:var(--serif);font-size:16px;font-style:italic;color:var(--text-dim);line-height:1.42}
.photo-flip-cue{
  position:absolute;
  right:10px;
  top:10px;
  background:rgba(14,13,11,0.78);
  border:1px solid rgba(200,169,110,0.42);
  border-radius:2px;
  color:var(--gold);
  font-size:9px;
  letter-spacing:0.1em;
  line-height:1;
  padding:6px 7px;
  text-transform:uppercase;
}
.flip-carousel{position:relative;margin-bottom:20px}
.flip-slide{display:none}
.flip-slide.active{display:block}
.carousel-nav{
  position:absolute;
  top:50%;
  z-index:4;
  transform:translateY(-50%);
  width:26px;
  height:42px;
  border:0;
  border-radius:0;
  background:transparent;
  color:var(--text);
  cursor:pointer;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:0;
}
.carousel-prev{left:-10px}
.carousel-next{right:-10px}
.carousel-nav[hidden]{display:none}
.carousel-nav svg{width:18px;height:18px;stroke:#fff;fill:none;stroke-width:2;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.75))}

/* ── TYPEWRITER ─────────────────────────────────────── */
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
.cursor{display:inline-block;width:2px;height:1em;background:var(--gold);animation:blink 1s step-end infinite;vertical-align:text-bottom;margin-left:2px}

/* ── SPLASH SCREEN ──────────────────────────────────── */
#screen-splash .bg-texture{
  position:absolute;inset:0;
  background:
    radial-gradient(ellipse at 20% 30%, rgba(200,169,110,0.04) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 70%, rgba(42,155,138,0.03) 0%, transparent 50%);
}
#screen-splash .scan-line{
  position:absolute;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,rgba(200,169,110,0.15),transparent);
  animation:scan 8s linear infinite;
  pointer-events:none;
}
@keyframes scan{0%{top:-1px;opacity:0}10%{opacity:1}90%{opacity:1}100%{top:100%;opacity:0}}

/* ── IMAGE PLACEHOLDER ──────────────────────────────── */
.room-img{
  width:100%;height:160px;
  background:var(--surface2);
  border-radius:var(--r);
  display:flex;align-items:center;justify-content:center;
  overflow:hidden;position:relative;
  border:1px solid var(--border);
}
.room-img-inner{
  width:100%;height:100%;
  background:repeating-linear-gradient(
    45deg,
    var(--surface) 0px,
    var(--surface) 1px,
    transparent 1px,
    transparent 8px
  );
  display:flex;align-items:center;justify-content:center;
}

/* ── FADE-IN ANIMATION ──────────────────────────────── */
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.fade-up{animation:fadeUp 0.5s ease forwards}
.fade-up-1{animation-delay:0.1s;opacity:0}
.fade-up-2{animation-delay:0.2s;opacity:0}
.fade-up-3{animation-delay:0.3s;opacity:0}
.fade-up-4{animation-delay:0.4s;opacity:0}

/* ── FINAL QUESTION ─────────────────────────────────── */
.final-choice{
  display:flex;flex-direction:column;gap:10px;
  padding:20px 0;
}
.final-btn{
  padding:18px 20px;
  border:1px solid var(--border);
  border-radius:var(--r);
  background:transparent;
  color:var(--text);font-family:var(--serif);font-size:15px;font-style:italic;
  cursor:pointer;transition:all 0.3s;text-align:left;line-height:1.4;
}
.final-btn:hover,.final-btn:active{
  border-color:var(--gold-dim);
  background:rgba(200,169,110,0.04);
  color:var(--gold);
}
.final-btn.chosen{
  border-color:var(--gold);
  background:rgba(200,169,110,0.06);
  color:var(--gold);
}

/* ── SCROLL INDICATOR ───────────────────────────────── */
.scroll-hint{
  position:absolute;bottom:8px;left:50%;transform:translateX(-50%);
  display:flex;flex-direction:column;align-items:center;gap:3px;
  opacity:0.4;pointer-events:none;
}
.scroll-hint span{font-size:9px;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-dim)}
.scroll-hint svg{width:14px;height:14px;stroke:var(--text-dim);fill:none;animation:bounce 2s ease-in-out infinite}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}

/* ── SEPARATOR ──────────────────────────────────────── */
.divider{height:1px;background:var(--border);margin:20px 0}
.divider-gold{height:1px;background:var(--border-gold);margin:20px 0}

/* ── TAG ────────────────────────────────────────────── */
.tag{
  display:inline-flex;align-items:center;gap:4px;
  padding:3px 8px;border:1px solid var(--border-gold);border-radius:1px;
  font-size:9px;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold-dim);
}

/* ── NOISE OVERLAY ──────────────────────────────────── */
#noise{
  position:fixed;inset:0;pointer-events:none;opacity:0.025;z-index:1000;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ── ONBOARDING DOTS ────────────────────────────────── */
.mode-cards{display:flex;flex-direction:column;gap:10px;padding:0 0 20px}
.mode-card{
  padding:16px 18px;
  border:1px solid var(--border);
  border-radius:3px;cursor:pointer;
  transition:all 0.25s;
  display:flex;align-items:flex-start;gap:14px;
}
.mode-card:hover{border-color:var(--border-gold)}
.mode-card.active{border-color:var(--gold);background:rgba(200,169,110,0.04)}
.mode-icon{
  width:32px;height:32px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;margin-top:2px;
}
.mode-icon svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.5}
.museum-logo{
  font-family:Arial,Helvetica,sans-serif;
  font-size:28px;
  line-height:1;
  font-weight:900;
  letter-spacing:-0.08em;
  color:#5e5e66;
  margin-bottom:8px;
}
.museum-logo span{letter-spacing:-0.12em}

/* ── ARCHIVE CARDS (Soba 04) ────────────────────────── */
.archive-grid{display:flex;flex-direction:column;gap:12px}
.archive-card{
  padding:16px;background:var(--surface2);border:1px solid var(--border);
  border-radius:var(--r);position:relative;overflow:hidden;
}
.archive-card::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(135deg,transparent 60%,rgba(200,169,110,0.03));
  pointer-events:none;
}
.stamp{
  position:absolute;right:12px;top:12px;
  border:1px solid rgba(200,169,110,0.3);
  border-radius:2px;padding:2px 6px;
  font-size:9px;letter-spacing:0.12em;text-transform:uppercase;color:var(--gold-dim);
  transform:rotate(3deg);
}

/* ── GUILT PROTOTYPE (Soba 05) ────────────────────────── */
.guilt-figure{
  display:flex;flex-direction:column;align-items:center;gap:8px;
  padding:24px 0;
}
.legs-container{display:flex;gap:6px;position:relative}
.leg{
  width:12px;height:50px;background:var(--text-faint);border-radius:2px 2px 4px 4px;
  transition:all 0.4s ease;
}
.torso{width:28px;height:40px;background:var(--text-faint);border-radius:3px;transition:all 0.4s}
.head{width:22px;height:22px;border-radius:50%;background:var(--text-faint);transition:all 0.4s}

.kurator-block{display:none;margin:16px 0;padding:14px 16px;background:rgba(42,155,138,0.06);border-left:2px solid var(--teal-dim);border-radius:0 3px 3px 0}
.mode-teal-active .kurator-block{display:none}
.kurator-head{font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:var(--teal);margin-bottom:8px;display:flex;align-items:center;gap:6px}
.kurator-head::before{content:'';width:4px;height:4px;border-radius:50%;background:var(--teal);flex-shrink:0}
.kurator-text{font-family:var(--serif);font-size:13px;font-style:italic;color:var(--text-dim);line-height:1.7}
.audio-commentary,.curator-question,.school-timer,.discussion-card,.fragment-card,.class-results{display:none}
.mode-teal-active .audio-commentary,.mode-teal-active .curator-question{display:block}
.mode-amber-active .school-timer,.mode-amber-active .discussion-card.visible,.mode-amber-active .class-results{display:block}
.audio-commentary{margin:12px 0 18px;padding:14px 16px;background:rgba(42,155,138,0.04);border:1px solid rgba(42,155,138,0.26);border-radius:3px}
.audio-toggle{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;background:transparent;border:0;color:var(--teal);font-family:var(--mono);font-size:10px;letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;text-align:left}
.audio-transcript{display:none;margin-top:12px;padding-top:12px;border-top:1px solid rgba(42,155,138,0.2);font-family:var(--serif);font-size:13px;font-style:italic;line-height:1.7;color:var(--text-dim)}
.audio-commentary.open .audio-transcript{display:block}
.curator-question{margin:0 0 12px;padding:12px 14px;background:rgba(42,155,138,0.06);border-left:2px solid var(--teal);font-family:var(--serif);font-size:14px;font-style:italic;line-height:1.55;color:var(--text)}
.school-timer{margin:0 0 12px;padding:10px 12px;background:rgba(200,169,110,0.06);border:1px solid var(--border-gold);border-radius:3px;color:var(--gold);font-size:10px;letter-spacing:0.12em;text-transform:uppercase}
.school-timer strong{float:right;color:var(--text);font-weight:400}
.school-timer.warning strong{color:var(--gold-bright)}
.discussion-card{margin-top:12px;padding:12px 14px;background:rgba(200,169,110,0.05);border:1px solid var(--border-gold);border-radius:3px}
.discussion-card .label{color:var(--gold);margin-bottom:6px}
.discussion-card p{font-family:var(--serif);font-size:13px;font-style:italic;color:var(--text-dim);line-height:1.6}
.fragment-card{margin:16px 0;padding:12px 14px;background:rgba(122,106,176,0.05);border:1px solid rgba(122,106,176,0.28);border-radius:3px;color:var(--purple);font-size:10px;letter-spacing:0.12em;text-transform:uppercase}
.fragment-card.revealed{display:block}
.mode-teal-active .fragment-card,.mode-amber-active .fragment-card{display:block;border-color:var(--border-gold);background:rgba(200,169,110,0.04);color:var(--gold)}
.mode-purple-active .solo-hidden{display:none!important}
.mode-purple-active .qr-context-unlocked .solo-hidden{display:block!important}
.mode-purple-active .qr-context-unlocked .curator-question{display:block}
.mode-purple-active .interaction-box{margin-top:20px}
.class-results{margin:20px 0;padding:16px;background:var(--surface2);border:1px solid var(--border-gold);border-radius:3px;text-align:left}
.class-bar{height:6px;background:rgba(255,255,220,0.08);border-radius:1px;overflow:hidden;margin-top:5px}
.class-bar span{display:block;height:100%;background:var(--gold)}
.qr-block{display:none;margin:16px 0}
.mode-purple-active .qr-block{display:block}
.qr-scanner{background:var(--surface3);border:1px solid rgba(122,106,176,0.3);border-radius:3px;padding:16px;text-align:center;cursor:pointer;transition:all 0.25s}
.qr-scanner:hover{border-color:var(--purple)}
.qr-frame{width:72px;height:72px;margin:0 auto 10px;position:relative;display:flex;align-items:center;justify-content:center}
.qr-corner{position:absolute;width:16px;height:16px;border-color:var(--purple);border-style:solid}
.qr-corner.tl{top:0;left:0;border-width:2px 0 0 2px}.qr-corner.tr{top:0;right:0;border-width:2px 2px 0 0}
.qr-corner.bl{bottom:0;left:0;border-width:0 0 2px 2px}.qr-corner.br{bottom:0;right:0;border-width:0 2px 2px 0}
@keyframes scanLine{0%{top:8px;opacity:1}100%{top:64px;opacity:0.3}}
.qr-scan-line{position:absolute;left:4px;right:4px;height:1px;background:var(--purple);opacity:0.7;animation:scanLine 1.5s ease-in-out infinite alternate}
.qr-dot-grid{display:grid;grid-template-columns:repeat(5,8px);gap:3px;opacity:0.3}
.qr-dot{width:8px;height:8px;background:var(--purple);border-radius:1px}
.qr-reveal{display:none;margin-top:12px;padding:12px 14px;background:var(--surface);border:1px solid rgba(122,106,176,0.2);border-radius:2px;text-align:left}
.qr-reveal.visible{display:block}
.qr-reveal.visible > div:first-child{font-size:14px!important;letter-spacing:0.12em!important;margin-bottom:10px!important}
#screen-onboard .step-dots{display:flex;gap:6px;justify-content:center;margin:16px 0}
#screen-onboard .step-dot{width:6px;height:6px;border-radius:50%;background:var(--text-faint);transition:background 0.3s}
#screen-onboard .step-dot.active{background:var(--gold)}
.onboard-step{display:none}.onboard-step.active{display:block}
.onboard-icon{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
.onboard-icon svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.5}
#share-toast{position:fixed;bottom:80px;left:50%;transform:translateX(-50%) translateY(10px);background:var(--surface3);border:1px solid var(--border-gold);border-radius:3px;padding:10px 20px;font-size:11px;letter-spacing:0.08em;color:var(--gold);opacity:0;transition:all 0.3s;pointer-events:none;z-index:999;white-space:nowrap}
#share-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
</style>
</head>
<body>
<div id="noise"></div>

<div id="app-shell">
  <!-- STATUS BAR -->
  <div id="status-bar">
    <span class="time" id="clock">21:07</span>
    <div class="icons">
      <svg viewBox="0 0 24 24"><path d="M1 6h4v12H1zm6-4h4v16H7zm6 8h4v8h-4zm6-4h4v12h-4z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M1 7l5-5 4 4 6-6 5 5v2H1V7zm0 4h22v9a2 2 0 01-2 2H3a2 2 0 01-2-2v-9z"/></svg>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: SPLASH
  ══════════════════════════════════════════════ -->
  <div class="screen active" id="screen-splash" style="justify-content:space-between;padding:0 0 0">
    <div class="bg-texture"></div>
    <div class="scan-line"></div>
    <div class="screen-content" style="display:flex;flex-direction:column;justify-content:space-between;padding:72px 28px 0">
      <div>
        <div class="museum-logo fade-up fade-up-1" aria-label="MG plus MSUM">MG<span>+</span>MSUM</div>
        <div class="label fade-up fade-up-1" style="margin-bottom:12px">Moderna galerija Ljubljana · 2026</div>
        <h1 class="display fade-up fade-up-2" style="font-size:40px;letter-spacing:-0.01em;margin-bottom:8px">Festival<br><span class="display-italic">(ne)hvaležnosti</span></h1>
        <div class="fade-up fade-up-3" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border)">
          <span class="label" style="color:var(--gold-dim);font-size:14px">Walid Raad</span>
        </div>
        <p class="caption fade-up fade-up-4" style="margin-top:16px;max-width:320px;line-height:1.35;font-family:var(--serif);font-size:18px;font-style:italic;color:var(--text-dim)">
          »Arhiv ni spomin. Je njegova proteza — nadomestek za tisto, kar smo izgubili.«
        </p>
      </div>
      <div class="fade-up fade-up-4" style="padding-bottom:8px;margin-top:18px">
        <p style="font-size:13px;color:var(--text-faint);margin-bottom:20px;letter-spacing:0.02em;white-space:nowrap">Izberite način ogleda razstave</p>
        <div class="mode-cards">
          <div class="mode-card active" id="mode-teal" onclick="selectMode('teal')">
            <div class="mode-icon" style="background:rgba(42,155,138,0.12);color:var(--teal)">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M4.22 4.22l2.12 2.12m11.32 11.32l2.12 2.12M1 12h3m16 0h3M4.22 19.78l2.12-2.12m11.32-11.32l2.12-2.12"/></svg>
            </div>
            <div>
              <div style="font-size:12px;color:var(--teal);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Voden ogled</div>
              <div class="caption" style="font-size:11px">Avdio komentarji, transkripti in vprašanja pred vsako izbiro</div>
            </div>
          </div>
          <div class="mode-card" id="mode-amber" onclick="selectMode('amber')">
            <div class="mode-icon" style="background:rgba(200,169,110,0.1);color:var(--gold)">
              <svg viewBox="0 0 24 24"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM9 12l2 2 4-4"/></svg>
            </div>
            <div>
              <div style="font-size:12px;color:var(--gold);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Šolski ogled</div>
              <div class="caption" style="font-size:11px">Dvominutne naloge, razpravna vprašanja in razredni rezultati</div>
            </div>
          </div>
          <div class="mode-card" id="mode-purple" onclick="selectMode('purple')">
            <div class="mode-icon" style="background:rgba(122,106,176,0.1);color:var(--purple)">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
            </div>
            <div>
              <div style="font-size:12px;color:var(--purple);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Samostojen ogled</div>
              <div class="caption" style="font-size:11px">Samo pogled, izbira in QR odklep fragmentov</div>
            </div>
          </div>
        </div>
        <button class="btn btn-primary" onclick="goTo('screen-onboard')" style="margin-top:8px">Začni ogled →</button>
      </div>
    </div>
  </div>

  <div class="screen" id="screen-onboard" style="padding-top:44px">
    <div class="screen-content" style="display:flex;flex-direction:column;padding:24px 28px 20px">
      <div style="margin-bottom:20px">
        <div class="label" style="margin-bottom:8px;color:var(--gold-dim);font-size:14px" id="onboard-mode-label">Voden ogled</div>
        <h2 class="display" style="font-size:24px;margin-bottom:6px">Kako bo potekalo</h2>
        <p class="caption" style="font-style:italic;font-family:var(--serif);font-size:16px">Kratek vodič skozi razstavo</p>
      </div>
      <div id="onboard-step-0" class="onboard-step active">
        <div class="onboard-icon" style="background:rgba(200,169,110,0.1);color:var(--gold)">
          <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </div>
        <h3 class="display-italic" style="font-size:20px;text-align:center;margin-bottom:14px">5 sob razstave</h3>
        <p style="font-family:var(--serif);font-size:16px;color:var(--text-dim);line-height:1.55;text-align:center">
          Razstava <em>Festival (ne)hvaležnosti</em> Walida Raada se odvija v petih sobah Moderne galerije Ljubljana. Vsaka soba je arhiv. Vsak arhiv skriva fikcijo.
        </p>
      </div>
      <div id="onboard-step-1" class="onboard-step">
        <div class="onboard-icon" style="background:rgba(42,155,138,0.1);color:var(--teal)">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3"/></svg>
        </div>
        <h3 class="display-italic" style="font-size:20px;text-align:center;margin-bottom:14px">Način ogleda</h3>
        <p id="onboard-mode-description" style="font-family:var(--serif);font-size:16px;color:var(--text-dim);line-height:1.55;text-align:center">
          Sledite razstavi s pomočjo digitalnega kuratorskega komentarja. Pred vsako interakcijo vas pričaka vprašanje za razmislek, po ogledu pa prejmete kratek povzetek svojih izbir in interpretacij.
        </p>
      </div>
      <div id="onboard-step-2" class="onboard-step">
        <div class="onboard-icon" style="background:rgba(200,169,110,0.1);color:var(--gold)">
          <svg viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 01-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/></svg>
        </div>
        <h3 class="display-italic" style="font-size:20px;text-align:center;margin-bottom:14px">Interakcije brez pravilnih odgovorov</h3>
        <p style="font-family:var(--serif);font-size:16px;color:var(--text-dim);line-height:1.55;text-align:center">
          V vsaki sobi boste naleteli na nalogo. Ni pravilnih odgovorov, vaš odziv je del razstave.
        </p>
      </div>
      <div class="step-dots">
        <div class="step-dot active"></div>
        <div class="step-dot"></div>
        <div class="step-dot"></div>
      </div>
      <button class="btn btn-primary" id="onboard-next-btn" onclick="onboardNext()">Naprej →</button>
      <button class="btn btn-ghost" style="margin-top:8px" onclick="goTo('screen-map')">Preskoči</button>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-splash')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg> Nazaj
      </button>
      <span class="nav-title">Uvod</span>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: MAP / ROOM LIST
  ══════════════════════════════════════════════ -->
  <div class="screen" id="screen-map" style="padding-top:44px">
    <div class="screen-content">
      <!-- Header -->
      <div style="padding:20px 24px 0">
        <div id="map-mode-tag" class="tag" style="margin-bottom:14px"><span class="mode-dot" id="map-mode-dot"></span><span id="map-mode-label">Voden ogled</span></div>
        <h2 class="display" style="font-size:26px;margin-bottom:6px">Pet sob razstave</h2>
        <p class="caption" style="font-family:var(--serif);font-size:13px;font-style:italic;margin-bottom:20px">Vsaka soba je arhiv. Vsak arhiv je fikcija.</p>
        <!-- Progress -->
        <div style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center">
          <span class="label">Napredek</span>
          <span class="mono-sm" id="progress-label">0 / 5 sob</span>
        </div>
        <div class="progress-track" style="margin-bottom:24px">
          <div class="progress-fill" id="progress-fill" style="width:0%"></div>
        </div>
      </div>
      <!-- Room list -->
      <div style="border-top:1px solid var(--border)">
        <div class="room-item" onclick="goToRoom(1)">
          <span class="room-num">01</span>
          <div class="room-info">
            <div class="room-title">VW hrošč / USS New Jersey</div>
            <div class="room-sub">Granata · Ladja · Anti-spomenik</div>
          </div>
          <div class="room-status" id="status-1"></div>
          <div class="room-chevron"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="room-item" onclick="goToRoom(2)">
          <span class="room-num">02</span>
          <div class="room-info">
            <div class="room-title">Nestanovitna slapova</div>
            <div class="room-sub">Slap · Rože · Politična narava</div>
          </div>
          <div class="room-status" id="status-2"></div>
          <div class="room-chevron"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="room-item" onclick="goToRoom(3)">
          <span class="room-num">03</span>
          <div class="room-info">
            <div class="room-title">5 palet</div>
            <div class="room-sub">Palete · V skulpture · Vizitke</div>
          </div>
          <div class="room-status" id="status-3"></div>
          <div class="room-chevron"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="room-item" onclick="goToRoom(4)">
          <span class="room-num">04</span>
          <div class="room-info">
            <div class="room-title">Solidere · Beirut</div>
            <div class="room-sub">Rekonstrukcija · 1994–1997</div>
          </div>
          <div class="room-status" id="status-4"></div>
          <div class="room-chevron"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="room-item" onclick="goToRoom(5)">
          <span class="room-num">05</span>
          <div class="room-info">
            <div class="room-title">Museum of Mortal Guilt</div>
            <div class="room-sub">Prototipi z dvojnimi nogami · Zaključek</div>
          </div>
          <div class="room-status" id="status-5"></div>
          <div class="room-chevron"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
      </div>
      <!-- Info card -->
      <div style="padding:20px 24px 30px">
        <div class="card artist-card">
          <div>
            <div class="label" style="margin-bottom:10px">O umetnosti Walida Raada</div>
            <p style="font-family:var(--serif);font-size:13px;font-style:italic;color:var(--text-dim);line-height:1.7">
              Libanonsko-ameriški umetnik ustvarja fiktivne arhive o resnični travmi. Meja med dejstvi in fikcijo je njegovo osrednje ustvarjalno orodje.
            </p>
          </div>
          <img class="artist-portrait" src="/avtorsam.webp" alt="Portret Walida Raada">
        </div>
      </div>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-splash')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Nazaj
      </button>
      <span class="nav-title" id="nav-title-map"></span>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: SOBA 01 — THE ATLAS GROUP
  ══════════════════════════════════════════════ -->
  <div class="screen" id="screen-room1" style="padding-top:44px">
    <div class="screen-content">
      <div style="padding:20px 24px 30px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <span class="mono-sm">SOBA 01</span>
          <div style="flex:1;height:1px;background:var(--border)"></div>
        </div>
        <h2 class="display" style="font-size:28px;margin-bottom:6px">VW hrošč / USS New Jersey</h2>
        <p class="caption" style="font-family:var(--serif);font-style:italic;margin-bottom:4px;color:var(--text-dim)">Granata · Ladja · Anti-spomenik</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
          <span class="tag">LADJA</span><span class="tag">OROŽJE</span><span class="tag">SPOMIN</span>
        </div>

        <div class="flip-card photo-flip" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni sliko sobe">
          <div class="flip-inner">
            <div class="flip-front">
              <img src="/soba1-cela-soba.png" alt="Volkswagen hrošč kot anti-spomenik granati USS New Jersey">
              <span class="photo-flip-cue">Obrni</span>
            </div>
            <div class="flip-back">
              <p>Volkswagen hrošč kot anti-spomenik granati USS New Jersey.</p>
            </div>
          </div>
        </div>

        <div class="kurator-block">
          <div class="kurator-head">Kurator · USS New Jersey</div>
          <p class="kurator-text">Septembra 1983 je USS New Jersey izstrelila 281 granat na Libanon. Vsaka granata: 2 metra, 780 kg. Natanko toliko kot Volkswagen hrošč. Avto ni razstavni objekt, je nadomestek za granato, ki je ustvarila 10-metrski krater pred hišo Raadove družine in ni eksplodirala.</p>
        </div>

        <div class="qr-block">
          <div class="qr-scanner" onclick="scanQR(this,'qr-reveal-1')">
            <div class="qr-frame">
              <div class="qr-corner tl"></div><div class="qr-corner tr"></div>
              <div class="qr-corner bl"></div><div class="qr-corner br"></div>
              <div class="qr-scan-line"></div>
              <div class="qr-dot-grid"><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div></div>
            </div>
            <p class="caption" style="font-size:10px;letter-spacing:0.08em;text-transform:uppercase;margin:0">Skeniraj QR oznako v sobi</p>
          </div>
          <div class="qr-reveal" id="qr-reveal-1">
            <div style="font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:var(--purple);margin-bottom:6px">↳ Kontekst odklenjen</div>
          </div>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Septembra 1983 je USS New Jersey izstrelila 281 granat na Libanon. Granata: 2 metra dolga, 780 kg, enako kot Volkswagen hrošč. Avto v galeriji ni razstavni objekt. Je nadomestek za granato, ki je ustvarila krater pred hišo Raadove družine.
        </p>
        <div class="flip-card photo-flip photo-flip-portrait" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni sliko kolaža">
          <div class="flip-inner">
            <div class="flip-front">
              <img src="/soba1-kolaz.jpg" alt="Kolaž">
              <span class="photo-flip-cue">Obrni</span>
            </div>
            <div class="flip-back">
              <div class="flip-title">11 kolažev — Playboy / Playgirl, 1983</div>
              <div class="flip-copy">Raad izhaja iz zbirke naslovnic Playboya in Playgirl, ki jih je njegov bratranec zbiral med vojno v Bejrutu. Izrezani liki v obliki ladje USS New Jersey povežejo mladostniško fascinacijo, erotiko, vojno in travmo v eno podobo.</div>
            </div>
          </div>
        </div>
        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Kolaži združujejo naslovnice revij iz leta 1983, izrezane v obliki profila ladje New Jersey. Raad pripoveduje o fascinaciji z ladjo, ki je uničevala soseske in hkrati postala medijska podoba.
        </p>

        <div class="divider"></div>

        <div class="interaction-box">
          <div style="margin-bottom:14px">
            <div class="label" style="color:var(--amber);margin-bottom:8px">↳ INTERAKCIJA — NAPIŠI SPOROČILO NA GRANATO</div>
            <p class="display-italic" style="font-size:18px;color:var(--text);line-height:1.4">
              <em>Vojaki so pisali na granate.<br>Ti bi napisal kaj?</em>
            </p>
            <p class="caption" style="margin-top:8px;font-style:italic;margin-bottom:14px">
              Od 1. svetovne vojne naprej vojska piše sporočila na granate. Tradicija, ki normalizira nasilje z jezikom.
            </p>
            <textarea id="granata-input" placeholder="Napiši sporočilo..."
              style="width:100%;background:var(--surface3);border:1px solid var(--border);color:var(--text);font-family:var(--serif);font-size:13px;padding:10px;border-radius:2px;resize:none;height:60px;outline:none;margin-bottom:10px"></textarea>
            <button class="choice-btn" onclick="transformMessage()" style="width:100%;justify-content:center">IZSTRELI SPOROČILO →</button>
            <div id="granata-result" style="display:none;margin-top:12px;padding:12px;background:rgba(200,169,110,0.05);border:1px solid var(--border-gold);border-radius:2px">
              <div class="label" style="color:var(--gold);margin-bottom:6px">↳ SISTEM JE TRANSFORMIRAL TVOJE SPOROČILO</div>
              <p id="granata-transformed" style="font-family:var(--serif);font-size:13px;font-style:italic;color:var(--text-dim);line-height:1.6"></p>
              <p style="font-size:10px;color:var(--text-faint);margin-top:8px">Sporočilo je izginilo. Ostane samo krater.</p>
            </div>
          </div>
        </div>

        <div class="flip-card photo-flip photo-flip-portrait" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni sliko stene sporočil">
          <div class="flip-inner">
            <div class="flip-front">
              <img src="/soba1-stena-sporocil.jpg" alt="Stena sporočil — rekonstrukcija napisov na granate">
              <span class="photo-flip-cue">Obrni</span>
            </div>
            <div class="flip-back">
              <div class="flip-title">Stena sporočil — rekonstrukcija napisov na granate</div>
              <div class="flip-copy">Raad je zbral spletne fotografije napisov na granatah iz različnih vojn, iz njih izločil besedila in jih prenesel na galerijsko steno. Sporočila v različnih jezikih razkrivajo, kako se nasilje pogosto prepleta z intimnim, političnim in vsakdanjim jezikom.</div>
            </div>
          </div>
        </div>

        <div style="margin-top:20px;padding:14px;background:var(--surface);border-left:2px solid var(--gold-dim);border-radius:0 2px 2px 0">
          <p class="caption" style="font-style:italic;line-height:1.6">
            »V arhivu Atlas Group ni dokumenta, ki bi bil popolnoma resničen. Ni dokumenta, ki bi bil popolnoma fiktiven.«<br>
            <span style="color:var(--gold-dim);margin-top:4px;display:block">— Walid Raad</span>
          </p>
        </div>

        <button class="btn" style="margin-top:20px" onclick="completeRoom(1)">Nadaljuj v Sobo 02 →</button>
      </div>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-map')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Sobe
      </button>
      <span class="nav-title">01 / USS New Jersey</span>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: SOBA 02 — PALETE / VW HROŠČ
  ══════════════════════════════════════════════ -->
  <div class="screen" id="screen-room2" style="padding-top:44px">
    <div class="screen-content">
      <div style="padding:20px 24px 30px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <span class="mono-sm">SOBA 02</span>
          <div style="flex:1;height:1px;background:var(--border)"></div>
        </div>
        <h2 class="display" style="font-size:28px;margin-bottom:6px">Nestanovitna slapova</h2>
        <p class="caption" style="font-family:var(--serif);font-style:italic;margin-bottom:4px;color:var(--text-dim)">Slap in Rože · Politična narava · Sever Libanona</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
          <span class="tag">NARAVA</span><span class="tag">POLITIKA</span><span class="tag">ARHIV</span>
        </div>

        <div class="flip-carousel" data-carousel="slapovi">
          <div class="flip-slide active">
            <div class="flip-card photo-flip photo-flip-1400-933" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni prvo sliko slapov">
              <div class="flip-inner">
                <div class="flip-front">
                  <img src="/soba2-slapovi-1.jpg" alt="Nestanovitni slapovi">
                  <span class="photo-flip-cue">Obrni</span>
                </div>
                <div class="flip-back">
                  <div class="flip-title">Slap 1</div>
                  <div class="flip-copy">Projekcija slapu zapolni zadnjo steno galerije. Pod slapom so razporejene miniaturne figure voditeljev — tistih, ki so med libanonsko državljansko vojno poimenovali bližnje slapove po sebi in svojih zaveznikih.</div>
                </div>
              </div>
            </div>
          </div>
          <div class="flip-slide">
            <div class="flip-card photo-flip photo-flip-1400-933" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni drugo sliko slapov">
              <div class="flip-inner">
                <div class="flip-front">
                  <img src="/soba2-slapovi-2.jpg" alt="Nestanovitni slapovi">
                  <span class="photo-flip-cue">Obrni</span>
                </div>
                <div class="flip-back">
                  <div class="flip-title">Slap 2</div>
                  <div class="flip-copy">Ko so se zavezništva spremenila, so se spremenila tudi imena. Lokalni prebivalci so jih začeli klicati Nestanovitni slapovi — ker nihče ni mogel slediti, kako se imenujejo danes.</div>
                </div>
              </div>
            </div>
          </div>
          <div class="flip-slide">
            <div class="flip-card photo-flip photo-flip-1400-933" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni tretjo sliko slapov">
              <div class="flip-inner">
                <div class="flip-front">
                  <img src="/soba2-slapovi-3.jpg" alt="Nestanovitni slapovi">
                  <span class="photo-flip-cue">Obrni</span>
                </div>
                <div class="flip-back">
                  <div class="flip-title">Voditelji</div>
                  <div class="flip-copy">Slap teče naprej. Ime je vedno začasno.</div>
                </div>
              </div>
            </div>
          </div>
          <button class="carousel-nav carousel-prev" type="button" onclick="event.stopPropagation();moveFlipSlide('slapovi', -1)" aria-label="Prejšnja slika" hidden>
            <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="carousel-nav carousel-next" type="button" onclick="event.stopPropagation();moveFlipSlide('slapovi', 1)" aria-label="Naslednja slika">
            <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <div class="kurator-block">
          <div class="kurator-head">Kurator · Nestanovitna slapova</div>
          <p class="kurator-text">Dva slapova na severu Libanona sta bila večkrat preimenovana: najprej po Titu, nato po Miloševiću, danes po šejku Zayedu. Lokalni prebivalci jim pravijo Nestanovitni slapovi, ker nihče ne more slediti spremembam imen. Politika kolonizira celo naravo.</p>
        </div>

        <div class="qr-block">
          <div class="qr-scanner" onclick="scanQR(this,'qr-reveal-2')">
            <div class="qr-frame"><div class="qr-corner tl"></div><div class="qr-corner tr"></div><div class="qr-corner bl"></div><div class="qr-corner br"></div><div class="qr-scan-line"></div><div class="qr-dot-grid"><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div></div></div>
            <p class="caption" style="font-size:10px;letter-spacing:0.08em;text-transform:uppercase;margin:0">Skeniraj QR oznako v sobi</p>
          </div>
          <div class="qr-reveal" id="qr-reveal-2">
            <div style="font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:var(--purple);margin-bottom:6px">↳ Kontekst odklenjen</div>
          </div>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          V času libanonske državljanske vojne je bila regija pod nadzorom milice, ki je naravne vire uporabljala za izražanje hvaležnosti zaveznikom. Slapovi so bili poimenovani po Titu, Miloševiću, danes po šejku Zayedu. <em>Nestanovitni slapovi</em>, ker nihče ne more slediti.
        </p>

        <div class="flip-carousel" data-carousel="roze">
          <div class="flip-slide active">
            <div class="flip-card photo-flip photo-flip-1400-951" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni prvo sliko rože">
              <div class="flip-inner">
                <div class="flip-front">
                  <img src="/soba2-roze-1.jpg" alt="Rožnata dalija">
                  <span class="photo-flip-cue">Obrni</span>
                </div>
                <div class="flip-back">
                  <div class="flip-title">Slika 1 — Rožnata dalija</div>
                  <div class="flip-copy">Oblast skrita za cvetličnimi listi.</div>
                </div>
              </div>
            </div>
          </div>
          <div class="flip-slide">
            <div class="flip-card photo-flip photo-flip-4-3" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni drugo sliko rože">
              <div class="flip-inner">
                <div class="flip-front">
                  <img src="/soba2-roze-2.jpg" alt="Bela marjetica">
                  <span class="photo-flip-cue">Obrni</span>
                </div>
                <div class="flip-back">
                  <div class="flip-title">Slika 2 — Bela marjetica</div>
                  <div class="flip-copy">Nedolžnost kot maska.</div>
                </div>
              </div>
            </div>
          </div>
          <div class="flip-slide">
            <div class="flip-card photo-flip photo-flip-4-3" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni tretjo sliko rože">
              <div class="flip-inner">
                <div class="flip-front">
                  <img src="/soba2-roze-3.jpg" alt="Rumeno-rožnata dalija">
                  <span class="photo-flip-cue">Obrni</span>
                </div>
                <div class="flip-back">
                  <div class="flip-title">Slika 3 — Rumeno-rožnata dalija</div>
                  <div class="flip-copy">Eleganca, ki ne skriva ničesar.</div>
                </div>
              </div>
            </div>
          </div>
          <button class="carousel-nav carousel-prev" type="button" onclick="event.stopPropagation();moveFlipSlide('roze', -1)" aria-label="Prejšnja slika" hidden>
            <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="carousel-nav carousel-next" type="button" onclick="event.stopPropagation();moveFlipSlide('roze', 1)" aria-label="Naslednja slika">
            <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Obveščevalni biro je najel botaničarko iz Bejruta, da je vsakemu generalu in voditelju dodelila kodno ime rože. Kolaži združijo obraze in cvetlice, naravo in propagando.
        </p>

        <div class="divider"></div>

        <div class="interaction-box">
          <div style="margin-bottom:16px">
            <div class="label" style="color:var(--teal);margin-bottom:8px">↳ INTERAKCIJA — POIMENUJ SLAP</div>
            <p class="display-italic" style="font-size:18px;color:var(--text);line-height:1.4">
              <em>Slap nima stalnega imena.<br>Ti ga poimenuj.</em>
            </p>
            <p class="caption" style="margin-top:8px;font-style:italic;margin-bottom:14px">Vsako ime spremeni pokrajino. Politika kolonizira naravo.</p>
            <input id="slap-input" placeholder="Vpiši lastno ime..."
              style="width:100%;background:var(--surface3);border:1px solid var(--border);color:var(--text);font-family:var(--serif);font-size:13px;padding:10px;border-radius:2px;outline:none;margin-bottom:10px">
          </div>

          <div class="choice-grid">
            <button class="choice-btn" onclick="nameWaterfall('tito')">JOSIP BROZ TITO</button>
            <button class="choice-btn" onclick="nameWaterfall('milosevic')">S. MILOŠEVIĆ</button>
            <button class="choice-btn" onclick="nameWaterfall('zayed')">ŠEJK ZAYED</button>
            <button class="choice-btn" onclick="nameWaterfall('custom')">LASTNO IME →</button>
          </div>
          <div id="slap-result" style="display:none;margin-top:12px;padding:12px;background:rgba(42,155,138,0.05);border:1px solid var(--teal-dim);border-radius:2px">
            <div class="label" style="color:var(--teal);margin-bottom:6px">↳ POKRAJINA SE JE SPREMENILA</div>
            <p id="slap-feedback" style="font-family:var(--serif);font-size:13px;font-style:italic;color:var(--text-dim);line-height:1.6"></p>
            <p style="font-size:10px;color:var(--text-faint);margin-top:6px">Čez čas bo nekdo ime spremenil spet.</p>
          </div>
        </div>

        <button class="btn" style="margin-top:20px" onclick="completeRoom(2)">Nadaljuj v Sobo 03 →</button>
      </div>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-map')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Sobe
      </button>
      <span class="nav-title">02 / Nestanovitna slapova</span>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: SOBA 03 — V SKULPTURE
  ══════════════════════════════════════════════ -->
  <div class="screen" id="screen-room3" style="padding-top:44px">
    <div class="screen-content">
      <div style="padding:20px 24px 30px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <span class="mono-sm">SOBA 03</span>
          <div style="flex:1;height:1px;background:var(--border)"></div>
        </div>
        <h2 class="display" style="font-size:28px;margin-bottom:6px">5 palet</h2>
        <p class="caption" style="font-family:var(--serif);font-style:italic;margin-bottom:4px;color:var(--text-dim)">Ljubljana 1992 · Orožje ali umetnost? · Museum of Mortal Guilt</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
          <span class="tag">PALETE</span><span class="tag">INSTITUCIJA</span><span class="tag">LASTNIŠTVO</span>
        </div>

        <div class="flip-card photo-flip photo-flip-1786-1116" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni sliko palet">
          <div class="flip-inner">
            <div class="flip-front">
              <img src="/soba3-palete.jpg" alt="Slike na paletah">
              <span class="photo-flip-cue">Obrni</span>
            </div>
            <div class="flip-back">
              <div class="flip-copy">Slike na paletah — transportnih lesenih okvirjih za orožje. Kopije del, ki so danes uničena ali izgubljena. Za njimi barvne folije z diagrami in označbami, kot da čakajo na naslednji prevoz. Kam — ni jasno.</div>
            </div>
          </div>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Leta 1992 so slovenski vojaki v skladišču na obrobju Ljubljane odprli pošiljko orožja iz libanonske državljanske vojne in našli 5 palet s slikami. Dela so kopije izgubljenih mojstrovin Bližnjega vzhoda. Slovenija jih je hotela vrniti, odziv matičnih držav je bil posmeh.
        </p>

        <div class="kurator-block">
          <div class="kurator-head">Kurator · Palete iz Libanona</div>
          <p class="kurator-text">Po Taifskem sporazumu (1991) so milice razprodale orožje. Del pošiljk je potoval na Hrvaško in v Slovenijo. Ko so slovenski vojaki odprli palete, so našli slike. Libanon je ponudbo za vrnitev zavrnil. Raad sprašuje: zakaj?</p>
        </div>

        <div class="qr-block">
          <div class="qr-scanner" onclick="scanQR(this,'qr-reveal-3')">
            <div class="qr-frame"><div class="qr-corner tl"></div><div class="qr-corner tr"></div><div class="qr-corner bl"></div><div class="qr-corner br"></div><div class="qr-scan-line"></div><div class="qr-dot-grid"><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div></div></div>
            <p class="caption" style="font-size:10px;letter-spacing:0.08em;text-transform:uppercase;margin:0">Skeniraj QR oznako v sobi</p>
          </div>
          <div class="qr-reveal" id="qr-reveal-3">
            <div style="font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:var(--purple);margin-bottom:6px">↳ Kontekst odklenjen</div>
          </div>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Raad razlaga: libanonska vojna je bila tako travmatična, da se Libanon ne more vrniti k modernizmu in napredku. Ta umetnost pri njih nima več funkcije. Za zahod pa ima funkcijo eksotike.
        </p>

        <div class="flip-card photo-flip photo-flip-829-971" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni sliko The Leaks">
          <div class="flip-inner">
            <div class="flip-front">
              <img src="/soba3-the-leaks.jpg" alt="The Leaks">
              <span class="photo-flip-cue">Obrni</span>
            </div>
            <div class="flip-back">
              <div class="flip-copy">To so The Leaks — poročila vodovodarjev o mokrih lisah na stropu in stenah Moderne galerije. Rumene packe so oznake madežev. Vodovodarji so ugotovili, da ni nobene napake v napeljavi — stavba se je po njihovem mnenju znojila sama od sebe, iz strahu, panike ali živčnosti.</div>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <div class="interaction-box">
          <div style="margin-bottom:14px">
            <div class="label" style="color:var(--teal);margin-bottom:8px">↳ INTERAKCIJA — ODLOČI, KAM DELO PRIPADA</div>
            <p class="display-italic" style="font-size:18px;color:var(--text);line-height:1.4">
              <em>Slika je preživela vojno in pot v Slovenijo. Kam zdaj?</em>
            </p>
            <p class="caption" style="margin-top:8px;font-style:italic;margin-bottom:14px">Ni pravilnega odgovora. Vsaka izbira nekaj izbriše.</p>
          </div>
          <div class="choice-grid">
            <button class="choice-btn" onclick="choosePalette('libanon')">LIBANON<br><span style="font-size:9px;opacity:0.6">KJE JE NASTALA</span></button>
            <button class="choice-btn" onclick="choosePalette('slovenija')">SLOVENIJA<br><span style="font-size:9px;opacity:0.6">KJER JE ZDAJ</span></button>
            <button class="choice-btn" onclick="choosePalette('skladisce')">SKLADIŠČE<br><span style="font-size:9px;opacity:0.6">V POZABO</span></button>
            <button class="choice-btn" onclick="choosePalette('nikamor')">NIKAMOR<br><span style="font-size:9px;opacity:0.6">BREZ LASTNIKA</span></button>
            <button class="choice-btn" onclick="choosePalette('zasebni')" style="grid-column:span 2">ZASEBNI ZBIRATELJ<br><span style="font-size:9px;opacity:0.6">NEDOSTOPNO</span></button>
            <button class="choice-btn" onclick="choosePalette('internet')" style="grid-column:span 2;border-color:var(--purple-dim);color:var(--purple)">INTERNET<br><span style="font-size:9px;opacity:0.6">VSEM. NIKOMUR.</span></button>
          </div>
          <div id="palette-result" style="display:none;margin-top:12px;padding:12px;background:rgba(200,169,110,0.05);border:1px solid var(--border-gold);border-radius:2px;font-family:var(--serif);font-size:13px;font-style:italic;color:var(--text-dim);line-height:1.6"></div>
        </div>

        <button class="btn" style="margin-top:20px" onclick="completeRoom(3)">Nadaljuj v Sobo 04 →</button>
      </div>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-map')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Sobe
      </button>
      <span class="nav-title">03 / 5 palet</span>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: SOBA 04 — VIZITKE & STAVBA
  ══════════════════════════════════════════════ -->
  <div class="screen" id="screen-room4" style="padding-top:44px">
    <div class="screen-content">
      <div style="padding:20px 24px 30px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <span class="mono-sm">SOBA 04</span>
          <div style="flex:1;height:1px;background:var(--border)"></div>
        </div>
        <h2 class="display" style="font-size:28px;margin-bottom:6px">Solidere · Beirut</h2>
        <p class="caption" style="font-family:var(--serif);font-style:italic;margin-bottom:4px;color:var(--text-dim)">Rekonstrukcija = novo nasilje · 1994–1997</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
          <span class="tag">SPOMIN</span><span class="tag">ARHITEKTURA</span><span class="tag">NASILJE</span>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Po Taifskem sporazumu (1991) je Solidere dobilo nalogo rekonstrukcije Beiruta. V 4 letih so z eksplozivi porušili 3x več stavb, kot jih je uničila 15-letna vojna. Z ruševinami so nasuli nove otoke ob obali za luksuzna stanovanja. Stanovalci so bili prisilno izseljeni.
        </p>
        <div class="video-frame">
          <video class="room-video" src="/soba4-solidere.mov" muted playsinline controls preload="metadata"></video>
        </div>

        <div class="kurator-block">
          <div class="kurator-head">Kurator · Solidere</div>
          <p class="kurator-text">Po Taifskem sporazumu je podjetje Solidere dobilo proste roke za rekonstrukcijo Beiruta. Ruševine so nasuli v nove otoke ob obali, danes luksuzna stanovanja. Rekonstrukcija ni bila konec nasilja, ampak njegova nova oblika.</p>
        </div>

        <div class="qr-block">
          <div class="qr-scanner" onclick="scanQR(this,'qr-reveal-4')">
            <div class="qr-frame"><div class="qr-corner tl"></div><div class="qr-corner tr"></div><div class="qr-corner bl"></div><div class="qr-corner br"></div><div class="qr-scan-line"></div><div class="qr-dot-grid"><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div></div></div>
            <p class="caption" style="font-size:10px;letter-spacing:0.08em;text-transform:uppercase;margin:0">Skeniraj QR oznako v sobi</p>
          </div>
          <div class="qr-reveal" id="qr-reveal-4">
            <div style="font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:var(--purple);margin-bottom:6px">↳ Kontekst odklenjen</div>
          </div>
        </div>

        <div class="divider"></div>

        <div class="interaction-box" style="margin-bottom:16px">
          <div style="margin-bottom:14px">
            <div class="label" style="color:var(--gold);margin-bottom:8px">↳ INTERAKCIJA — OBNOVI BEIRUT</div>
            <p class="display-italic" style="font-size:18px;color:var(--text);line-height:1.4">
              <em>Vsaka odločitev nekaj izbriše.<br>Ni moralno čiste rešitve.</em>
            </p>
            <p class="caption" style="margin-top:8px;font-style:italic;margin-bottom:14px">Solidere ni imelo načrta. Bila je ena velika improvizacija.</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button class="choice-btn" onclick="chooseBeirut('ohrani')" style="text-align:left">OHRANI STARO STAVBO<br><span style="font-size:10px;color:var(--text-faint)">Izgine infrastruktura mesta</span></button>
            <button class="choice-btn" onclick="chooseBeirut('zgradi')" style="text-align:left">ZGRADI NOVO STAVBO<br><span style="font-size:10px;color:var(--text-faint)">Izginejo stanovalci in njihova zgodba</span></button>
            <button class="choice-btn" onclick="chooseBeirut('luksuz')" style="text-align:left">LUKSUZNI KOMPLEKS<br><span style="font-size:10px;color:var(--text-faint)">Izgine zgodovina četrti</span></button>
            <button class="choice-btn" onclick="chooseBeirut('rusevine')" style="text-align:left">PUSTI RUŠEVINE<br><span style="font-size:10px;color:var(--text-faint)">Mesto stagnira</span></button>
          </div>
          <div id="beirut-result" style="display:none;margin-top:12px;padding:12px;background:rgba(200,169,110,0.05);border:1px solid var(--border-gold);border-radius:2px;font-family:var(--serif);font-size:13px;font-style:italic;color:var(--text-dim);line-height:1.6"></div>
        </div>

        <button class="btn" style="margin-top:20px" onclick="completeRoom(4)">Nadaljuj v Sobo 05 →</button>
      </div>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-map')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Sobe
      </button>
      <span class="nav-title">04 / Solidere</span>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: SOBA 05 — MUSEUM OF MORTAL GUILT
  ══════════════════════════════════════════════ -->
  <div class="screen" id="screen-room5" style="padding-top:44px">
    <div class="screen-content">
      <div style="padding:20px 24px 30px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
        <span class="mono-sm">SOBA 05</span>
          <div style="flex:1;height:1px;background:var(--border)"></div>
        </div>
        <h2 class="display" style="font-size:26px;margin-bottom:6px">Museum of Mortal Guilt</h2>
        <p class="caption" style="font-family:var(--serif);font-style:italic;margin-bottom:4px;color:var(--text-dim)">Dvojne noge · Napisi na stenah · Dezorientacija</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
          <span class="tag">INSTITUCIJA</span><span class="tag">MUZEJ</span><span class="tag">NAPISI</span>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Muzej moderne umetnosti v Bejrutu se je zaprl po dveh tednih (2004). Raad je kustosom sledil na poti v iskanju novega modela: v Gvatemalo, Kanado, Belgijo in Slovenijo. V tej sobi so prototipi z dvojnimi nogami in napisi, najdeni na stenah med prenovo.
        </p>
        <div class="kurator-block">
          <div class="kurator-head">Kurator · Museum of Mortal Guilt</div>
          <p class="kurator-text">Po prenovi Moderne galerije je hišnik podvojil noge eksponatov, za ziher, ker se ni orientiral. Dezorientacija kot metoda: predmet ima svojo senco, svojo protezo, svojo drugo verzijo.</p>
        </div>

        <div class="qr-block">
          <div class="qr-scanner" onclick="scanQR(this,'qr-reveal-5')">
            <div class="qr-frame"><div class="qr-corner tl"></div><div class="qr-corner tr"></div><div class="qr-corner bl"></div><div class="qr-corner br"></div><div class="qr-scan-line"></div><div class="qr-dot-grid"><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div><div class="qr-dot"></div></div></div>
            <p class="caption" style="font-size:10px;letter-spacing:0.08em;text-transform:uppercase;margin:0">Skeniraj QR oznako v sobi</p>
          </div>
          <div class="qr-reveal" id="qr-reveal-5">
            <div style="font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:var(--purple);margin-bottom:6px">↳ Kontekst odklenjen</div>
          </div>
        </div>

        <div class="flip-card photo-flip photo-flip-1400-933" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni sliko prototipa dvojnih nog">
          <div class="flip-inner">
            <div class="flip-front">
              <img src="/soba5-velikonogic.jpg" alt="Prototip dvojnih nog">
              <span class="photo-flip-cue">Obrni</span>
            </div>
            <div class="flip-back">
              <div class="flip-copy">Cela soba prototipov z dvojnimi nogami in stenskimi poslikavami v ozadju — povečave restavratorskih skic z mehurčki kletvic, ki naj bi jih dela sama izgovarjala med restavriranjem.</div>
            </div>
          </div>
        </div>

        <p style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:20px">
          Postavlja pod vprašaj, kaj sploh je umetnost. Prototipi brez glav, restavratorske skice s kletvicami, dokumenti iz skladišča — nobena od teh stvari ni nastala z namenom, da bi bila razstavljena. A Raad jih postavi v muzej in s tem odpre vprašanje: ali je to umetnost, ker je tukaj? Ali bo postala umetnost šele čez čas? Raad ne trdi, da je to umetnost. Trdi, da moramo biti odprti do možnosti, da se bo razumevanje umetnosti v prihodnosti spremenilo — in da je to sopostavljanje v muzeju prvi korak do tega. Z zdravo mero cinizma.
        </p>

        <div class="flip-card photo-flip photo-flip-4-3" onclick="this.querySelector('.flip-inner').classList.toggle('flipped')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" role="button" tabindex="0" aria-label="Obrni sliko restavratorske skice">
          <div class="flip-inner">
            <div class="flip-front">
              <img src="/soba5-restavratorska-skica.jpg" alt="Povečava restavratorske skice">
              <span class="photo-flip-cue">Obrni</span>
            </div>
            <div class="flip-back">
              <div class="flip-copy">Povečava restavratorske skice z označbami poškodb — kletvice in slengi v barvnih mehurčkih, ki naj bi jih restavratorka slišala med delom. Umetniško delo govori.</div>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <div class="interaction-box" id="final-question">
          <div class="label" style="color:var(--amber);margin-bottom:8px">↳ INTERAKCIJA — NAPIS NA STENI</div>
          <p class="display-italic" style="font-size:18px;color:var(--text);line-height:1.4">
            <em>Med prenovo so na stenah<br>našli napise. Kateri te zadene?</em>
          </p>
          <p class="caption" style="margin-top:8px;font-style:italic;margin-bottom:14px">Vsaka institucija skriva tisto, kar je hotela pozabiti.</p>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button class="choice-btn" onclick="chooseWall('a')" style="text-align:left;font-style:italic;font-family:var(--serif);font-size:13px">"Vsaka podobnost je le in zgolj naključje."</button>
            <button class="choice-btn" onclick="chooseWall('b')" style="text-align:left;font-style:italic;font-family:var(--serif);font-size:13px">"Arhiv ni spomin. Je njegova proteza."</button>
            <button class="choice-btn" onclick="chooseWall('c')" style="text-align:left;font-style:italic;font-family:var(--serif);font-size:13px">"Resnica ne obstaja, obstaja samo njen namen."</button>
            <button class="choice-btn" onclick="chooseWall('d')" style="text-align:left;font-style:italic;font-family:var(--serif);font-size:13px">"Rekonstrukcija je novo nasilje."</button>
          </div>
          <div id="wall-result" style="display:none;margin-top:12px;padding:12px;background:rgba(200,169,110,0.05);border:1px solid var(--border-gold);border-radius:2px;font-family:var(--serif);font-size:12px;font-style:italic;color:var(--text-dim);line-height:1.7"></div>
          <button class="btn btn-primary" style="margin-top:20px" onclick="completeRoom(5)">Zaključi ogled ✓</button>
        </div>
      </div>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-map')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Sobe
      </button>
      <span class="nav-title">05 / Museum of Mortal Guilt</span>
    </div>
  </div>

  <!-- ══════════════════════════════════════════════
       SCREEN: END / THANKS
  ══════════════════════════════════════════════ -->
  <div class="screen" id="screen-end" style="padding-top:44px">
    <div class="screen-content" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 28px;min-height:700px">
      <div style="text-align:center;max-width:320px">
        <div class="label" style="margin-bottom:20px;color:var(--gold-dim);font-size:16px">Konec ogleda</div>
        <h2 class="display-italic" style="font-size:34px;line-height:1.2;margin-bottom:20px">
          Hvala za<br>(ne)hvaležnost.
        </h2>
        <div style="width:40px;height:1px;background:var(--border-gold);margin:0 auto 20px"></div>
        <p id="end-summary" style="font-family:var(--serif);font-size:14px;color:var(--text-dim);line-height:1.7;margin-bottom:28px;font-style:italic">
          Walid Raad nam je pokazal, da vsak arhiv laga — in da v tej laži tiči edina resnica, ki jo imamo o preteklosti.
        </p>
        <p id="end-mode-note" style="font-family:var(--serif);font-size:18px;color:var(--text);line-height:1.45;margin-bottom:28px;font-style:italic"></p>
        <div style="background:var(--surface2);border:1px solid var(--border);border-radius:3px;padding:16px;margin-bottom:28px;text-align:left">
          <div class="label" style="margin-bottom:8px">Vaš ogled</div>
          <div id="end-stats"></div>
        </div>
        <button class="btn btn-primary" onclick="goTo('screen-map')" style="margin-bottom:10px">Ponovi ogled</button>
        <button class="btn btn-ghost" onclick="goTo('screen-splash')">Začetek</button>
      </div>
    </div>
    <div class="nav-bar">
      <button class="nav-back" onclick="goTo('screen-map')">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Sobe
      </button>
      <span class="nav-title">Festival (ne)hvaležnosti</span>
    </div>
  </div>

</div><!-- /app-shell -->
<script>
// ── STATE ─────────────────────────────────────────────
const state = {
  mode: 'teal',
  visited: new Set(),
  choices: {},
  qrUnlocked: new Set(),
  timerRoom: null,
  timerLeft: 120,
  timerInterval: null
};

const roomFragments = {
  1: 'FRAGMENT 01 · KRATER',
  2: 'FRAGMENT 02 · IME',
  3: 'FRAGMENT 03 · LASTNIŠTVO',
  4: 'FRAGMENT 04 · IZBRIS',
  5: 'FRAGMENT 05 · PROTEZA'
};

const curatorQuestions = {
  1: 'Preden pošlješ sporočilo: ali je stavek na orožju še jezik ali že del nasilja?',
  2: 'Preden poimenuješ slap: kdo dobi moč, ko se naravi doda politično ime?',
  3: 'Preden izbereš dom umetnine: ali umetnina pripada kraju nastanka, kraju najdbe ali pogledu obiskovalca?',
  4: 'Preden obnoviš mesto: katera izguba se ti zdi najmanj vidna?',
  5: 'Preden izbereš napis: kateri stavek bi muzej najraje skril?'
};

const discussionQuestions = {
  1: 'Razprava: ali sporočilo spremeni nasilje ali ga samo naredi bolj sprejemljivega?',
  2: 'Razprava: katero ime bi razred ohranil in katero bi izbrisal?',
  3: 'Razprava: kaj izgubi delo, ko mu določimo lastnika?',
  4: 'Razprava: ali je rekonstrukcija lahko pravična, če nekoga preseli?',
  5: 'Razprava: kateri napis najbolje razkrije institucijo?'
};

const classResults = {
  flower: [['Josip Broz Tito', 34], ['Lastno ime', 29], ['Šejk Zayed', 22], ['S. Milošević', 15]],
  place: [['Slovenija', 31], ['Internet', 26], ['Libanon', 21], ['Nikamor', 12], ['Skladišče', 10]],
  time: [['Ohrani staro stavbo', 38], ['Pusti ruševine', 27], ['Zgradi novo stavbo', 21], ['Luksuzni kompleks', 14]],
  final: [['Arhiv ni spomin. Je njegova proteza.', 36], ['Rekonstrukcija je novo nasilje.', 28], ['Resnica ne obstaja...', 23], ['Vsaka podobnost...', 13]]
};

// ── CLOCK ─────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2,'0');
  const m = now.getMinutes().toString().padStart(2,'0');
  document.getElementById('clock').textContent = \`\${h}:\${m}\`;
}
updateClock();
setInterval(updateClock, 30000);

// ── MODE SELECTION ─────────────────────────────────────
const modeLabels = { teal:'Voden ogled', amber:'Šolski ogled', purple:'Samostojen ogled' };
const modeColors = { teal:'var(--teal)', amber:'var(--amber)', purple:'var(--purple)' };
const modeDescriptions = {
  teal: 'Sledite razstavi s pomočjo digitalnega kuratorskega komentarja. Pred vsako interakcijo vas pričaka vprašanje za razmislek, po ogledu pa prejmete kratek povzetek svojih izbir in interpretacij.',
  amber: 'Razstavo raziskujete skupaj s skupino. V vsaki sobi vas čaka časovno omejena naloga, vprašanje za razpravo in možnost primerjave odgovorov z drugimi udeleženci. Na koncu si ogledate skupne rezultate razreda.',
  purple: 'Razstavo odkrivate v svojem ritmu. Brez dolgih razlag — z QR/AR skeniranjem postopoma odklepate fragmente, slike in kratke namige. Na koncu prejmete osebni povzetek svojega obiska.'
};
const fontScale = 1.16;

function enlargeProjectType(root) {
  const scope = root || document.getElementById('app-shell');
  if (!scope) return;
  scope.querySelectorAll('h1,h2,h3,p,span,button,input,textarea,div.label,div.caption,div.mono-sm,div.room-title,div.room-sub,div.tag,div.kurator-text,div.flip-title,div.flip-copy').forEach(el => {
    if (el.dataset.fontScaled === 'true') return;
    const size = parseFloat(window.getComputedStyle(el).fontSize);
    if (!Number.isFinite(size)) return;
    el.style.fontSize = (size * fontScale).toFixed(2) + 'px';
    el.dataset.fontScaled = 'true';
  });
}

function selectMode(mode) {
  state.mode = mode;
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
  document.getElementById('mode-' + mode).classList.add('active');
  updateOnboardModeText();
  applyModeClass();
  setupModeAddons();
  enlargeProjectType();
}

function updateOnboardModeText() {
  const label = document.getElementById('onboard-mode-label');
  const description = document.getElementById('onboard-mode-description');
  if (label) label.textContent = modeLabels[state.mode];
  if (description) description.textContent = modeDescriptions[state.mode];
}

// ── NAVIGATION ─────────────────────────────────────────
let currentScreen = 'screen-splash';

function goTo(screenId) {
  const prev = document.getElementById(currentScreen);
  const next = document.getElementById(screenId);
  if (!next || screenId === currentScreen) return;
  prev.classList.remove('active');
  prev.classList.add('exit-left');
  setTimeout(() => { prev.classList.remove('exit-left'); }, 400);
  next.classList.add('active');
  currentScreen = screenId;
  // Update map mode info
  if (screenId === 'screen-map') {
    const dot = document.getElementById('map-mode-dot');
    const label = document.getElementById('map-mode-label');
    const color = modeColors[state.mode];
    dot.style.background = color;
    label.textContent = modeLabels[state.mode];
    updateProgressUI();
  }
  // Scroll to top
  next.querySelector('.screen-content') && (next.querySelector('.screen-content').scrollTop = 0);
  applyModeClass();
  setupModeAddons();
  enlargeProjectType();
  if (!screenId.startsWith('screen-room')) stopSchoolTimer();
  if(screenId==='screen-onboard'){
    updateOnboardModeText();
    onboardStep=0;
    document.querySelectorAll('.onboard-step').forEach(function(s,i){s.classList.toggle('active',i===0);});
    document.querySelectorAll('.step-dot').forEach(function(d,i){d.classList.toggle('active',i===0);});
    var btn2=document.getElementById('onboard-next-btn');
    if(btn2) btn2.textContent='Naprej →';
  }
}

function goToRoom(num) {
  setupModeAddons();
  if (state.mode === 'amber') startSchoolTimer(num);
  goTo('screen-room' + num);
}

// ── PROGRESS ───────────────────────────────────────────
function updateProgressUI() {
  const n = state.visited.size;
  document.getElementById('progress-label').textContent = \`\${n} / 5 sob\`;
  document.getElementById('progress-fill').style.width = \`\${(n/5)*100}%\`;
  // Status dots
  for (let i = 1; i <= 5; i++) {
    const el = document.getElementById('status-' + i);
    if (el) el.className = 'room-status' + (state.visited.has(i) ? ' visited' : '');
  }
}

function setupModeAddons() {
  for (let i = 1; i <= 5; i++) {
    const room = document.getElementById('screen-room' + i);
    if (!room) continue;
    const content = room.querySelector('.screen-content > div');
    if (!content) continue;
    content.querySelectorAll(':scope > p, :scope > div[style*="border-left"]').forEach(el => {
      if (!el.classList.contains('interaction-box') && !el.classList.contains('qr-block')) {
        el.classList.add('solo-hidden');
      }
    });

    const interaction = room.querySelector('.interaction-box');
    if (interaction && !interaction.previousElementSibling?.classList.contains('curator-question')) {
      const q = document.createElement('div');
      q.className = 'curator-question';
      q.textContent = curatorQuestions[i];
      interaction.before(q);
    }
    if (interaction && !interaction.querySelector('.school-timer')) {
      const timer = document.createElement('div');
      timer.className = 'school-timer';
      timer.innerHTML = 'Čas za nalogo <strong data-room-timer="' + i + '">02:00</strong>';
      interaction.prepend(timer);
    }
    if (interaction && !interaction.querySelector('.discussion-card')) {
      const d = document.createElement('div');
      d.className = 'discussion-card';
      d.innerHTML = '<div class="label">Po interakciji</div><p>' + discussionQuestions[i] + '</p>';
      interaction.append(d);
    }

    const kurator = room.querySelector('.kurator-block');
    if (kurator && !kurator.nextElementSibling?.classList.contains('audio-commentary')) {
      const audio = document.createElement('div');
      audio.className = 'audio-commentary';
      const transcript = kurator.querySelector('.kurator-text')?.textContent || '';
      audio.innerHTML = '<button class="audio-toggle" onclick="toggleAudioCommentary(this)">Predvajaj avdio komentar <span>▸</span></button><div class="audio-transcript">' + transcript + '</div>';
      kurator.after(audio);
    }

    const qr = room.querySelector('.qr-block');
    if (qr && !qr.nextElementSibling?.classList.contains('fragment-card')) {
      const fragment = document.createElement('div');
      fragment.className = 'fragment-card';
      fragment.id = 'fragment-room-' + i;
      fragment.textContent = roomFragments[i];
      qr.after(fragment);
    }
  }
}

function toggleAudioCommentary(btn) {
  const box = btn.closest('.audio-commentary');
  if (!box) return;
  box.classList.toggle('open');
  const icon = btn.querySelector('span');
  if (icon) icon.textContent = box.classList.contains('open') ? '▾' : '▸';
}

function startSchoolTimer(roomNum) {
  stopSchoolTimer();
  state.timerRoom = roomNum;
  state.timerLeft = 120;
  updateSchoolTimer();
  state.timerInterval = setInterval(function() {
    state.timerLeft = Math.max(0, state.timerLeft - 1);
    updateSchoolTimer();
    if (state.timerLeft === 0) stopSchoolTimer();
  }, 1000);
}

function stopSchoolTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timerInterval = null;
}

function updateSchoolTimer() {
  const mins = Math.floor(state.timerLeft / 60).toString().padStart(2, '0');
  const secs = (state.timerLeft % 60).toString().padStart(2, '0');
  document.querySelectorAll('[data-room-timer="' + state.timerRoom + '"]').forEach(el => {
    el.textContent = mins + ':' + secs;
    const wrap = el.closest('.school-timer');
    if (wrap) wrap.classList.toggle('warning', state.timerLeft <= 20);
  });
}

function revealFragment(roomNum) {
  const fragment = document.getElementById('fragment-room-' + roomNum);
  if (fragment) fragment.classList.add('revealed');
}

function showDiscussion(roomNum) {
  const card = document.querySelector('#screen-room' + roomNum + ' .discussion-card');
  if (card) card.classList.add('visible');
}

function moveFlipSlide(carouselName, direction) {
  const carousel = document.querySelector('[data-carousel="' + carouselName + '"]');
  if (!carousel) return;
  const slides = Array.from(carousel.querySelectorAll('.flip-slide'));
  const activeIndex = slides.findIndex(slide => slide.classList.contains('active'));
  const nextIndex = Math.max(0, Math.min(slides.length - 1, activeIndex + direction));
  if (nextIndex === activeIndex) return;
  slides.forEach((slide, index) => {
    slide.classList.toggle('active', index === nextIndex);
    slide.querySelectorAll('.flip-inner.flipped').forEach(inner => inner.classList.remove('flipped'));
  });
  const prev = carousel.querySelector('.carousel-prev');
  const next = carousel.querySelector('.carousel-next');
  if (prev) prev.hidden = nextIndex === 0;
  if (next) next.hidden = nextIndex === slides.length - 1;
}

function completeRoom(num) {
  if (state.mode === 'purple' && !state.qrUnlocked.has(num)) {
    const qr = document.querySelector('#screen-room' + num + ' .qr-scanner');
    if (qr) {
      qr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      qr.style.borderColor = 'var(--purple)';
      setTimeout(function(){ qr.style.borderColor = ''; }, 700);
    }
    return;
  }
  state.visited.add(num);
  stopSchoolTimer();
  if (num < 5) {
    goToRoom(num + 1);
  } else {
    buildEndStats();
    goTo('screen-end');
  }
}

function buildEndStats() {
  const el = document.getElementById('end-stats');
  const modeColor = modeColors[state.mode];
  const summary = document.getElementById('end-summary');
  if (summary) {
    if (state.mode === 'teal') {
      summary.innerHTML = 'Kuratorski povzetek: izbral/a si pot skozi imena, lastništvo in izbris. Najmočnejši vzorec tvojega ogleda je vprašanje, kdo sme zgodovino prevesti v razstavni predmet.';
    } else if (state.mode === 'amber') {
      summary.innerHTML = 'Razredni rezultati kažejo, da večina izbira ohranitev sledi pred čistimi rešitvami.';
    } else {
      summary.innerHTML = 'Ostane sled, ne razlaga.';
    }
  }
  const modeNote = document.getElementById('end-mode-note');
  if (modeNote) {
    const notes = {
      teal: 'Walid Raad je vse, kar ste danes videli, dokumentiral, arhiviral in razstavil. Ali je res — tega ne ve nihče. Niti on sam.',
      amber: 'Vsak arhiv je bil nekoč odločitev, kaj ohraniti in kaj pozabiti. Vprašajte se: katere odločitve ste danes sprejeli vi?',
      purple: 'Vsaka podobnost je le in zgolj naključje.'
    };
    modeNote.textContent = notes[state.mode];
  }
  const rows = [
    ['Način ogleda', \`<span style="color:\${modeColor}">\${modeLabels[state.mode]}</span>\`],
    ['Obiskanih sob', \`\${state.visited.size} / 5\`],
  ];
  if (state.choices.flower) rows.push(['Ime slapu', state.choices.flower]);
  if (state.choices.place) rows.push(['Dom umetnine', state.choices.place]);
  if (state.choices.final) rows.push(['Napis na steni', state.choices.final]);
  el.innerHTML = rows.map(([k,v]) => \`
    <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--border);font-size:12px">
      <span style="color:var(--text-dim)">\${k}</span>
      <span style="color:var(--text)">\${v}</span>
    </div>
  \`).join('') + buildClassResults();
  enlargeProjectType(document.getElementById('screen-end'));
}

function buildClassResults() {
  if (state.mode !== 'amber') return '';
  const groups = [
    ['Soba 02 · poimenovanje', classResults.flower],
    ['Soba 03 · dom umetnine', classResults.place],
    ['Soba 04 · obnova', classResults.time],
    ['Soba 05 · napis', classResults.final]
  ];
  return '<div class="class-results"><div class="label" style="color:var(--gold);margin-bottom:10px">Razredni rezultati</div>' +
    groups.map(function(group) {
      return '<div style="margin-bottom:14px"><div style="font-size:10px;color:var(--text-dim);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px">' + group[0] + '</div>' +
        group[1].map(function(row) {
          return '<div style="margin-bottom:7px"><div style="display:flex;justify-content:space-between;gap:10px;font-size:11px"><span>' + row[0] + '</span><span style="color:var(--gold)">' + row[1] + '%</span></div><div class="class-bar"><span style="width:' + row[1] + '%"></span></div></div>';
        }).join('') + '</div>';
    }).join('') + '</div>';
}

// ── SOBA 01: FLOWER CHOICE ─────────────────────────────
const flowerResponses = {
  'Rdeča vrtnica': 'Klasična gesta. Vrtnica je bila v vojnih fotografijah simbol, ki so ga upali pokazati kameram. Raad bi verjetno rekel: *pričakovano.*',
  'Bel nageljn': 'V Libanonu so beli cvetovi žalovalni. Izbrali ste žalovanje nad tem, kar je storil — ali nad tem, kar mu je bilo storjeno?',
  'Rumeni kodolovec': 'Rumena barva v arabski tradiciji nosi dvoumnost. Niti obsodba niti sprava. Morda ravno to.',
  'Beli lotos': 'Pozaba kot milost. Fadva Hasun je upala, da bodo cvetlični portreti presegli politiko. Morda ste izbrali isto naivnost.',
  'Trnasta akacija': 'Trnje. Ne vrtnica, ne žalujoč nageljn — ampak spomin, ki pika tistega, ki se ga dotakne. Raad bi to razumel.',
  'Suh Čičerkov': 'Suho. Brez barve, brez simbola. To je morda najpoštenejši odgovor — odmiranje brez pretenzij lepote.'
};

function chooseSoba1(btn, flower) {
  document.querySelectorAll('#flower-choices .choice-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  state.choices.flower = flower;
  const r = document.getElementById('flower-response');
  r.innerHTML = \`<em>\${flowerResponses[flower]}</em>\`;
  r.classList.add('visible');
}

// ── SOBA 02: PLACE CHOICE ──────────────────────────────
const placeResponses = {
  'Libanon': 'Vrniti jo v Libanon pomeni verjeti, da lokacija določa identiteto umetnosti. Toda Libanon, ki ga slika pozna, ne obstaja več.',
  'Slovenija': 'Ljubljana je postala novi dom. Toda ali muzej razstavi umetnino ali jo aretira? Raad tega vprašanja ne razrešuje.',
  'Skladišče': 'V varnosti. Nevidno. Morda je to edini prostor, kjer umetnost ni instrument politike — a ali obstaja umetnost, ki je nihče ne vidi?',
  'Nikamor': 'Radikalen odgovor. Nekatera dela nosijo toliko zgodovine, da vsako lastništvo postane nasilje. Toda brez prostora izginejo.',
  'Zasebni zbiratelj': 'Ste izbrali anonimnost nad dosegljivostjo. Slika preživi, a samo en par oči jo kdaj pogleda. Je to varstvo ali izginotje?',
  'Internet': 'Vsem. Brez fizičnega prostora, brez skrbnika, brez ključa. Raad je postavil arhiv na internet — in ugotovil, da ga ima prav tako v lasti nihče in vsi.'
};

function chooseSoba2(btn, place) {
  document.querySelectorAll('#place-choices .choice-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  state.choices.place = place;
  const r = document.getElementById('place-response');
  r.innerHTML = \`<em>\${placeResponses[place]}</em>\`;
  r.classList.add('visible');
}

// ── SOBA 03: LIGHT SLIDER ─────────────────────────────
const canvas = document.getElementById('light-canvas') || {innerHTML:'',appendChild:function(){}};
const figures = [
  { x: 0.2, baseH: 70 }, { x: 0.4, baseH: 90 },
  { x: 0.6, baseH: 80 }, { x: 0.8, baseH: 100 }
];

function renderFigures(lightX) {
  canvas.innerHTML = '';
  figures.forEach(fig => {
    const wrapper = document.createElement('div');
    wrapper.className = 'light-figure';
    wrapper.style.left = (fig.x * 100) + '%';
    const body = document.createElement('div');
    body.className = 'figure-body';
    body.style.height = fig.baseH + 'px';
    // Shadow
    const diff = (lightX / 100) - fig.x;
    const angle = Math.atan2(-diff, 0.15) * (180 / Math.PI);
    const shadowLen = Math.min(Math.abs(diff) * 120 + 15, 90);
    const shadow = document.createElement('div');
    shadow.className = 'figure-shadow';
    shadow.style.width = '3px';
    shadow.style.height = shadowLen + 'px';
    shadow.style.transform = \`rotate(\${angle}deg)\`;
    shadow.style.opacity = Math.min(0.6, 0.15 + Math.abs(diff));
    body.appendChild(shadow);
    wrapper.appendChild(body);
    // Head dot
    const head = document.createElement('div');
    head.style.cssText = 'width:6px;height:6px;border-radius:50%;background:rgba(232,228,212,0.15);margin-bottom:2px';
    wrapper.appendChild(head);
    canvas.appendChild(wrapper);
  });
}

const lightMessages = [
  { range: [0, 20], text: 'Svetloba pada od leve. Sence so dolge, raztegnjene — kot spomin, ki traja predolgo.' },
  { range: [20, 40], text: 'Figure se začnejo gibati. Vsaka senca kaže v drugo smer — vsaka figura ima svojo resnico.' },
  { range: [40, 60], text: 'Svetloba je na sredini. Figure stojijo brez sence — ali brez preteklosti?' },
  { range: [60, 80], text: 'Sence padajo desno. Raad je rekel: »Nekatera dela so nastala preden sem jih naredil.«' },
  { range: [80, 101], text: 'Svetloba je skrajno desno. Figure izginejo v temo — ostanejo samo sence.' }
];

function updateLight(val) {
  renderFigures(parseInt(val));
  const msg = lightMessages.find(m => val >= m.range[0] && val < m.range[1]);
  if (msg) {
    const el = document.getElementById('light-message');
    el.innerHTML = \`<em>\${msg.text}</em>\`;
    el.classList.add('visible');
  }
}
// Initialize
if(document.getElementById('light-canvas')) renderFigures(50);

const timeResponses = {
  'da': 'Raad bi se strinjal. Atlas Group je arhiv del, ki nikoli niso nastala — a so vseeno spremenila zgodovino.',
  'ne': 'Morda. Toda kaj storimo s senco, ki jo kažeta slika, ki še ni bila naslikana?',
  'ne vem': 'To je edini pošten odgovor. Raad ne daje rešitev — samo vprašanja, ki ostanejo.'
};

function answerTime(btn, ans) {
  document.querySelectorAll('#time-question-box .choice-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  const r = document.getElementById('time-response');
  r.innerHTML = \`<em>\${timeResponses[ans]}</em>\`;
  r.classList.add('visible');
}

// ── SOBA 04: RESTORE SLIDER ───────────────────────────
let archiveFlipped = false, archiveFlipped2 = false;

function updateRestore(val) {
  const v = parseInt(val);
  document.getElementById('restore-val').textContent = v + '%';
  // Card opacity effects
  const name = document.getElementById('card-name');
  const title = document.getElementById('card-title');
  const damage = document.getElementById('card-damage');
  // Damage layer
  const damageOpacity = Math.max(0, 1 - v/80);
  damage.style.cssText = \`position:absolute;inset:0;pointer-events:none;
    background:repeating-linear-gradient(
      \${v * 1.3}deg,
      rgba(200,169,110,\${damageOpacity * 0.04}) 0px, rgba(200,169,110,\${damageOpacity*0.04}) 1px,
      transparent 1px, transparent \${6 + v * 0.1}px
    );\`;
  // At 75%+, name fades
  if (v >= 75) {
    const fade = Math.min(1, (v - 75) / 20);
    name.style.opacity = 1 - fade;
    title.style.opacity = 1 - fade;
    const r = document.getElementById('restore-response');
    if (v >= 85) {
      r.innerHTML = \`<em>Pri \${v}% restavracije ste izbrisali vse sledi. Vizitka je čista — in popolnoma prazna. Raad iz arhiva ni izginil, ker je bil kontaminiran. Izginil je, ker ste ga vi restavrirali.</em>\`;
      r.classList.add('visible');
    } else if (v >= 75) {
      r.innerHTML = \`<em>Začenjate izginevati iz arhiva...</em>\`;
      r.classList.add('visible');
    }
  } else {
    name.style.opacity = 1;
    title.style.opacity = 1;
    document.getElementById('restore-response').classList.remove('visible');
  }
}

function flipArchive(el) {
  archiveFlipped = !archiveFlipped;
  const msg = document.getElementById('archive-msg');
  if (archiveFlipped) {
    el.style.borderColor = 'var(--gold)';
    msg.innerHTML = \`<em>»Stavba je bila porušena. Arhiv je ostal.« — Ko so leta 1982 bombardirali Bejrut, so umetniška dela padla skozi luknjo v zgodovini. Raad je to luknjo spremenil v umetniško formo.</em>\`;
    msg.style.display = 'block';
  } else {
    el.style.borderColor = 'var(--border)';
    if (!archiveFlipped2) msg.style.display = 'none';
  }
}

function flipArchive2(el) {
  archiveFlipped2 = !archiveFlipped2;
  const msg = document.getElementById('archive-msg');
  if (archiveFlipped2) {
    el.style.borderColor = 'var(--gold)';
    msg.innerHTML = \`<em>»Vizitka je edini dokaz, da je oseba obstajala.« — V arhivu Atlas Group je Raad zbral vizitke umetnikov in kulturnih delavcev, ki so izginili med libanonsko vojno. Vizitka kot pokopališki kamen.</em>\`;
    msg.style.display = 'block';
  } else {
    el.style.borderColor = 'var(--border)';
    if (!archiveFlipped) msg.style.display = 'none';
  }
}

// ── SOBA 05: FINAL QUESTION ───────────────────────────
const finalResponses = {
  'razstavo': 'Morda. Toda vse, kar ste videli, so bile reprodukcije travme, ki se je ni mogoče dotakniti. Raad bi rekel: »Dobrodošli v razstavi.«',
  'rekonstrukcijo': 'Pravilno. Toda kaj je original? Vojna, ki se je ni mogoče reproducirati? Ali arhiv, ki jo nadomesti?',
  'oboje': 'Walid Raad verjame, da je vsaka razstava hkrati obe stvari. Original ni predmet — je izkušnja, ki se izgubi takoj, ko nanjo pomislimo.',
  'ne vem': 'To je bil namen razstave. Raad ne želi, da odidete z odgovorom. Želi, da s seboj odnesete vprašanje.'
};

function chooseFinal(btn, choice) {
  document.querySelectorAll('#final-choices .final-btn').forEach(b => b.classList.remove('chosen'));
  btn.classList.add('chosen');
  state.choices.final = choice;
  const r = document.getElementById('final-response');
  r.innerHTML = \`<em>\${finalResponses[choice]}</em>\`;
  r.classList.add('visible');
  // Animate guilt figure
  animateGuiltFigure();
  // After pause, show completion option
  setTimeout(() => {
    const btnEl = document.querySelector('#screen-room5 .btn');
    if (btnEl) {
      btnEl.textContent = 'Zaključi ogled ✓';
      btnEl.style.display = 'block';
    } else {
      const newBtn = document.createElement('button');
      newBtn.className = 'btn btn-primary';
      newBtn.style.marginTop = '20px';
      newBtn.textContent = 'Zaključi ogled ✓';
      newBtn.onclick = () => completeRoom(5);
      document.getElementById('final-question').after(newBtn);
    }
  }, 800);
}

function animateGuiltFigure() {
  const legs = ['g-leg1','g-leg2','g-leg3','g-leg4'];
  legs.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => {
        el.style.background = i < 2 ? 'var(--gold-dim)' : 'var(--text-faint)';
        el.style.opacity = '1';
      }, i * 150);
    }
  });
}

function transformMessage() {
  var input = document.getElementById('granata-input');
  var result = document.getElementById('granata-result');
  var out = document.getElementById('granata-transformed');
  if (!input || !result || !out) return;
  var msg = input.value.trim();
  if (!msg) { input.style.borderColor='var(--gold)'; return; }
  input.style.borderColor='var(--border)';
  var transforms = [
    function(t){ return t + ' — Are you out of breath yet?'; },
    function(t){ return 'Dragi ' + (t.split(' ')[0]||'prijatelj') + ', upamo da razumete. Spoštljivo, USS NJ'; },
    function(t){ return t.toUpperCase() + ' · CLASSIFIED · USS NJ · 1983'; },
    function(t){ return t.replace(/[aeiouAEIOU]/g,'█'); },
    function(t){ return '[CENZURIRANO] ' + (t.slice(-15)||'') + ' [CENZURIRANO]'; }
  ];
  out.textContent = transforms[Math.floor(Math.random()*transforms.length)](msg);
  result.style.display='block';
  input.value='';
  state.choices.message = out.textContent;
  showDiscussion(1);
}

function nameWaterfall(choice) {
  var input = document.getElementById('slap-input');
  var result = document.getElementById('slap-result');
  var feedback = document.getElementById('slap-feedback');
  if (!result || !feedback) return;
  var name = '';
  if (choice === 'custom') {
    name = input ? input.value.trim() : '';
    if (!name) { if(input) input.style.borderColor='var(--teal)'; return; }
  } else {
    var names = {tito:'Josip Broz Tito',milosevic:'Slobodan Milošević',zayed:'Šejk Zayed'};
    name = names[choice];
  }
  state.choices.flower = name;
  var effects = {
    tito:'Voda postane modrikasta. V ozadju arhivski govori. Pokrajina je jugoslovanska.',
    milosevic:'Zvok slapu preglasijo oddaljene eksplozije. Barva vode se rdeči. Ptice umolknejo.',
    zayed:'Naravni zvok zamenjajo gradbeni stroji. Ob bregu se pojavi luksuz.'
  };
  feedback.textContent = effects[choice] || ('Slap zdaj nosi ime: ' + name + '. Pokrajina se prilagodi. Za kako dolgo?');
  result.style.display='block';
  showDiscussion(2);
  document.querySelectorAll('#screen-room2 .choice-btn').forEach(function(b){b.classList.remove('selected');});
  if(event && event.target) event.target.closest('.choice-btn').classList.add('selected');
}

function choosePalette(choice) {
  state.choices.place = choice;
  var msgs = {
    libanon:'"To delo tam ne obstaja več." Libanon zavrne vrnitev.',
    slovenija:'Slovenija ga hrani. Nihče ga ne pride gledat.',
    skladisce:'V temi čaka. Brez konteksta. Brez gledalca. Brez smisla.',
    nikamor:'Brez doma. Brez lastnika. Brez smisla lastništva.',
    zasebni:'Zdaj pripada enemu. Skrito za denarjem.',
    internet:'Muzej ga zna razstaviti, ne pa razumeti.'
  };
  var result = document.getElementById('palette-result');
  if(result) { result.textContent=msgs[choice]||''; result.style.display='block'; }
  showDiscussion(3);
  document.querySelectorAll('#screen-room3 .choice-btn').forEach(function(b){b.classList.remove('selected');});
  if(event && event.target) event.target.closest('.choice-btn').classList.add('selected');
}

function chooseBeirut(choice) {
  state.choices.time = choice;
  var msgs = {
    ohrani:'Stara stavba ostane. Ampak mesto ne more funkcionirati. Stanovalci se ne morejo vrniti.',
    zgradi:'Nova stavba zraste. Stanovalci so prisilno preseljeni ali odkupljeni po nizki ceni.',
    luksuz:'Nov luksuzni kompleks. Z ruševinami so nasuli nove otoke. Kdo si to privošči?',
    rusevine:'Ruševine ostanejo. Mesto stagnira. Spomin je ohranjen za ceno prihodnosti.'
  };
  var result = document.getElementById('beirut-result');
  if(result) { result.textContent=msgs[choice]||''; result.style.display='block'; }
  showDiscussion(4);
  document.querySelectorAll('#screen-room4 .choice-btn').forEach(function(b){b.classList.remove('selected');});
  if(event && event.target) event.target.closest('.choice-btn').classList.add('selected');
}

function chooseWall(choice) {
  state.choices.final = choice;
  var contexts = {
    a:'Napis so našli za radiatorjem v hodniku Moderne galerije. Nihče ne ve, kdo ga je napisal ali kdaj.',
    b:'Ta napis je bil najden v arhivistkini pisarni. Pod njim: las in izrezana vizitka.',
    c:'Napis na steni v depoju. Poleg skladišča del, ki nikoli niso bila razstavljena.',
    d:'Najden v kleti med prenovo. Tik ob odtoku. Datum: neznano.'
  };
  var result = document.getElementById('wall-result');
  if(result) { result.textContent=contexts[choice]||''; result.style.display='block'; }
  showDiscussion(5);
  document.querySelectorAll('#screen-room5 .choice-btn').forEach(function(b){b.classList.remove('selected');});
  if(event && event.target) event.target.closest('.choice-btn').classList.add('selected');
}

function scanQR(el,revealId) {
  var reveal = document.getElementById(revealId);
  if(!reveal) return;
  el.style.borderColor='var(--purple)';
  setTimeout(function(){
    reveal.classList.add('visible');
    var match = revealId.match(/(\\d+)$/);
    if (match) {
      var roomNum = parseInt(match[1], 10);
      state.qrUnlocked.add(roomNum);
      revealFragment(roomNum);
      var room = document.getElementById('screen-room' + roomNum);
      if (room) {
        room.classList.add('qr-context-unlocked');
        enlargeProjectType(room);
      }
    }
    el.style.borderColor='';
    var cap=el.querySelector('p');
    if(cap) cap.textContent='QR koda prebrana ✓';
  },800);
}

var onboardStep=0;
function onboardNext(){
  var steps=document.querySelectorAll('.onboard-step');
  var dots=document.querySelectorAll('.step-dot');
  if(steps[onboardStep]) steps[onboardStep].classList.remove('active');
  if(dots[onboardStep]) dots[onboardStep].classList.remove('active');
  onboardStep++;
  if(onboardStep>=steps.length){goTo('screen-map');onboardStep=0;return;}
  if(steps[onboardStep]) steps[onboardStep].classList.add('active');
  if(dots[onboardStep]) dots[onboardStep].classList.add('active');
  var btn=document.getElementById('onboard-next-btn');
  if(btn && onboardStep===steps.length-1) btn.textContent='Začni ogled →';
}

function applyModeClass(){
  var shell=document.getElementById('app-shell');
  if(!shell) return;
  shell.classList.remove('mode-teal-active','mode-amber-active','mode-purple-active');
  shell.classList.add('mode-'+state.mode+'-active');
}

applyModeClass();
updateOnboardModeText();
setupModeAddons();
enlargeProjectType();

// ── INIT ─────────────────────────────────────────────
// Nothing extra needed — all screens init on navigation

<\/script>
</body>
</html>
`;function Ac(){return Lu.jsx("iframe",{title:"Festival (ne)hvaleznosti preview",srcDoc:qc,style:{width:"100vw",height:"100dvh",border:0,display:"block",background:"#0e0d0b"}})}Mc.createRoot(document.getElementById("root")).render(Lu.jsx(Ac,{}));
