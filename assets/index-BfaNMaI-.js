(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const il="175",du=0,Rl=1,fu=2,sl=1,pu=2,ni=3,oi=0,mn=1,Ne=2,mi=0,hs=1,Un=2,Pl=3,Ll=4,mu=5,Ai=100,gu=101,vu=102,xu=103,Mu=104,wu=200,yu=201,Su=202,_u=203,ur=204,dr=205,bu=206,Tu=207,Eu=208,Au=209,Cu=210,Ru=211,Pu=212,Lu=213,Du=214,fr=0,pr=1,mr=2,fs=3,gr=4,vr=5,xr=6,Mr=7,mh=0,Iu=1,Fu=2,gi=0,ku=1,Nu=2,Uu=3,gh=4,zu=5,Ou=6,Bu=7,vh=300,ps=301,ms=302,wr=303,yr=304,ha=306,Ri=1e3,Pi=1001,Sr=1002,Sn=1003,Gu=1004,ro=1005,wn=1006,Ma=1007,pi=1008,Xn=1009,xh=1010,Mh=1011,Ks=1012,ol=1013,Di=1014,Wn=1015,ys=1016,al=1017,rl=1018,js=1020,wh=35902,yh=1021,Sh=1022,Nn=1023,_h=1024,bh=1025,Qs=1026,to=1027,ll=1028,cl=1029,Th=1030,hl=1031,ul=1033,qo=33776,Yo=33777,$o=33778,Zo=33779,_r=35840,br=35841,Tr=35842,Er=35843,Ar=36196,Cr=37492,Rr=37496,Pr=37808,Lr=37809,Dr=37810,Ir=37811,Fr=37812,kr=37813,Nr=37814,Ur=37815,zr=37816,Or=37817,Br=37818,Gr=37819,Hr=37820,Wr=37821,Jo=36492,Vr=36494,Xr=36495,Eh=36283,qr=36284,Yr=36285,$r=36286,Hu=3200,Wu=3201,Ah=0,Vu=1,Hn="",on="srgb",gs="srgb-linear",ta="linear",ze="srgb",Oi=7680,Dl=519,Xu=512,qu=513,Yu=514,Ch=515,$u=516,Zu=517,Ju=518,Ku=519,Zr=35044,Il="300 es",ii=2e3,ea=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const Xs=Math.PI/180,vs=180/Math.PI;function Vn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[o&255]+cn[o>>8&255]+cn[o>>16&255]+cn[o>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function be(o,t,e){return Math.max(t,Math.min(e,o))}function dl(o,t){return(o%t+t)%t}function ju(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Qu(o,t,e){return o!==t?(e-o)/(t-o):0}function qs(o,t,e){return(1-e)*o+e*t}function td(o,t,e,n){return qs(o,t,1-Math.exp(-e*n))}function ed(o,t=1){return t-Math.abs(dl(o,t*2)-t)}function nd(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function id(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function sd(o,t){return o+Math.floor(Math.random()*(t-o+1))}function od(o,t){return o+Math.random()*(t-o)}function ad(o){return o*(.5-Math.random())}function rd(o){o!==void 0&&(Fl=o);let t=Fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ld(o){return o*Xs}function cd(o){return o*vs}function hd(o){return(o&o-1)===0&&o!==0}function ud(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function dd(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function fd(o,t,e,n,i){const s=Math.cos,a=Math.sin,r=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),p=a((t-n)/2),u=s((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":o.set(r*h,c*d,c*p,r*l);break;case"YZY":o.set(c*p,r*h,c*d,r*l);break;case"ZXZ":o.set(c*d,c*p,r*h,r*l);break;case"XZX":o.set(r*h,c*m,c*u,r*l);break;case"YXY":o.set(c*u,r*h,c*m,r*l);break;case"ZYZ":o.set(c*m,c*u,r*h,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ue(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Li={DEG2RAD:Xs,RAD2DEG:vs,generateUUID:Vn,clamp:be,euclideanModulo:dl,mapLinear:ju,inverseLerp:Qu,lerp:qs,damp:td,pingpong:ed,smoothstep:nd,smootherstep:id,randInt:sd,randFloat:od,randFloatSpread:ad,seededRandom:rd,degToRad:ld,radToDeg:cd,isPowerOfTwo:hd,ceilPowerOfTwo:ud,floorPowerOfTwo:dd,setQuaternionFromProperEuler:fd,normalize:Ue,denormalize:kn};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Me{constructor(t,e,n,i,s,a,r,c,l){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,c,l)}set(t,e,n,i,s,a,r,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],u=n[5],m=n[8],v=i[0],g=i[3],f=i[6],M=i[1],w=i[4],x=i[7],b=i[2],_=i[5],E=i[8];return s[0]=a*v+r*M+c*b,s[3]=a*g+r*w+c*_,s[6]=a*f+r*x+c*E,s[1]=l*v+h*M+d*b,s[4]=l*g+h*w+d*_,s[7]=l*f+h*x+d*E,s[2]=p*v+u*M+m*b,s[5]=p*g+u*w+m*_,s[8]=p*f+u*x+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*r*l-n*s*h+n*r*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=h*a-r*l,p=r*c-h*s,u=l*s-a*c,m=e*d+n*p+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(r*n-i*a)*v,t[3]=p*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-r*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*r)+a+t,-i*l,i*c,-i*(-l*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(wa.makeScale(t,e)),this}rotate(t){return this.premultiply(wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new Me;function Rh(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function eo(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function pd(){const o=eo("canvas");return o.style.display="block",o}const kl={};function Ko(o){o in kl||(kl[o]=!0,console.warn(o))}function md(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function gd(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vd(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Nl=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){const o={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ze&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(i.r=us(i.r),i.g=us(i.g),i.b=us(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?ta:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[gs]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),o}const Ce=xd();function si(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function us(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Bi;class Md{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=eo("canvas")),Bi.width=t.width,Bi.height=t.height;const i=Bi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=eo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=si(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wd=0;class fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?s.push(ya(i[a].image)):s.push(ya(i[a]))}else s=ya(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ya(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Md.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yd=0;class an extends Ss{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Pi,i=Pi,s=wn,a=pi,r=Nn,c=Xn,l=an.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Vn(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Sr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Sr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=vh;an.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,i=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],m=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,x=(u+1)/2,b=(f+1)/2,_=(h+p)/4,E=(d+v)/4,T=(m+g)/4;return w>x&&w>b?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=_/n,s=E/n):x>b?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=_/i,s=T/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=E/s,i=T/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-v)/M,this.z=(p-h)/M,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sd extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new an(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new fl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends Sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ph extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $e{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const p=s[a+0],u=s[a+1],m=s[a+2],v=s[a+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=p,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==p||l!==u||h!==m){let g=1-r;const f=c*p+l*u+h*m+d*v,M=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){const b=Math.sqrt(w),_=Math.atan2(b,f*M);g=Math.sin(g*_)/b,r=Math.sin(r*_)/b}const x=r*M;if(c=c*g+p*x,l=l*g+u*x,h=h*g+m*x,d=d*g+v*x,g===1-r){const b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const r=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],p=s[a+1],u=s[a+2],m=s[a+3];return t[e]=r*m+h*d+c*u-l*p,t[e+1]=c*m+h*p+l*d-r*u,t[e+2]=l*m+h*u+r*p-c*d,t[e+3]=h*m-r*d-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,r=Math.cos,c=Math.sin,l=r(n/2),h=r(i/2),d=r(s/2),p=c(n/2),u=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=p*h*d+l*u*m,this._y=l*u*d-p*h*m,this._z=l*h*m+p*u*d,this._w=l*h*d-p*u*m;break;case"YXZ":this._x=p*h*d+l*u*m,this._y=l*u*d-p*h*m,this._z=l*h*m-p*u*d,this._w=l*h*d+p*u*m;break;case"ZXY":this._x=p*h*d-l*u*m,this._y=l*u*d+p*h*m,this._z=l*h*m+p*u*d,this._w=l*h*d-p*u*m;break;case"ZYX":this._x=p*h*d-l*u*m,this._y=l*u*d+p*h*m,this._z=l*h*m-p*u*d,this._w=l*h*d+p*u*m;break;case"YZX":this._x=p*h*d+l*u*m,this._y=l*u*d+p*h*m,this._z=l*h*m-p*u*d,this._w=l*h*d-p*u*m;break;case"XZY":this._x=p*h*d-l*u*m,this._y=l*u*d-p*h*m,this._z=l*h*m+p*u*d,this._w=l*h*d+p*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+r+d;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(a-i)*u}else if(n>r&&n>d){const u=2*Math.sqrt(1+n-r-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(s+l)/u}else if(r>d){const u=2*Math.sqrt(1+r-n-d);this._w=(s-l)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-r);this._w=(a-i)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*r+i*l-s*c,this._y=i*h+a*c+s*r-n*l,this._z=s*h+a*l+n*c-i*r,this._w=a*h-n*r-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-r*r;if(c<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,r),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,r=t.z,c=t.w,l=2*(a*i-r*n),h=2*(r*e-s*i),d=2*(s*n-a*e);return this.x=e+c*l+a*d-r*h,this.y=n+c*h+r*l-s*d,this.z=i+c*d+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,r=e.y,c=e.z;return this.x=i*c-s*r,this.y=s*a-n*c,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new P,zl=new $e;class Ni{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),co.subVectors(this.max,Es),Gi.subVectors(t.a,Es),Hi.subVectors(t.b,Es),Wi.subVectors(t.c,Es),ri.subVectors(Hi,Gi),li.subVectors(Wi,Hi),Mi.subVectors(Gi,Wi);let e=[0,-ri.z,ri.y,0,-li.z,li.y,0,-Mi.z,Mi.y,ri.z,0,-ri.x,li.z,0,-li.x,Mi.z,0,-Mi.x,-ri.y,ri.x,0,-li.y,li.x,0,-Mi.y,Mi.x,0];return!_a(e,Gi,Hi,Wi,co)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Gi,Hi,Wi,co))?!1:(ho.crossVectors(ri,li),e=[ho.x,ho.y,ho.z],_a(e,Gi,Hi,Wi,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Jn=[new P,new P,new P,new P,new P,new P,new P,new P],Ln=new P,lo=new Ni,Gi=new P,Hi=new P,Wi=new P,ri=new P,li=new P,Mi=new P,Es=new P,co=new P,ho=new P,wi=new P;function _a(o,t,e,n,i){for(let s=0,a=o.length-3;s<=a;s+=3){wi.fromArray(o,s);const r=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}const bd=new Ni,As=new P,ba=new P;class Ui{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(ba)),this.expandByPoint(As.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new P,Ta=new P,uo=new P,ci=new P,Ea=new P,fo=new P,Aa=new P;class pl{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ta.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Ta);const s=t.distanceTo(e)*.5,a=-this.direction.dot(uo),r=ci.dot(this.direction),c=-ci.dot(uo),l=ci.lengthSq(),h=Math.abs(1-a*a);let d,p,u,m;if(h>0)if(d=a*c-r,p=a*r-c,m=s*h,d>=0)if(p>=-m)if(p<=m){const v=1/h;d*=v,p*=v,u=d*(d+a*p+2*r)+p*(a*d+p+2*c)+l}else p=s,d=Math.max(0,-(a*p+r)),u=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(a*p+r)),u=-d*d+p*(p+2*c)+l;else p<=-m?(d=Math.max(0,-(-a*s+r)),p=d>0?-s:Math.min(Math.max(-s,-c),s),u=-d*d+p*(p+2*c)+l):p<=m?(d=0,p=Math.min(Math.max(-s,-c),s),u=p*(p+2*c)+l):(d=Math.max(0,-(a*s+r)),p=d>0?s:Math.min(Math.max(-s,-c),s),u=-d*d+p*(p+2*c)+l);else p=a>0?-s:s,d=Math.max(0,-(a*p+r)),u=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ta).addScaledVector(uo,p),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),r=n-a,c=n+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,r,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(r=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(r=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||r>i)||((r>n||n!==n)&&(n=r),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,s){Ea.subVectors(e,t),fo.subVectors(n,t),Aa.crossVectors(Ea,fo);let a=this.direction.dot(Aa),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;ci.subVectors(this.origin,t);const c=r*this.direction.dot(fo.crossVectors(ci,fo));if(c<0)return null;const l=r*this.direction.dot(Ea.cross(ci));if(l<0||c+l>a)return null;const h=-r*ci.dot(Aa);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,s,a,r,c,l,h,d,p,u,m,v,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,c,l,h,d,p,u,m,v,g)}set(t,e,n,i,s,a,r,c,l,h,d,p,u,m,v,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=r,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Vi.setFromMatrixColumn(t,0).length(),s=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const p=a*h,u=a*d,m=r*h,v=r*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=p-v*l,e[9]=-r*c,e[2]=v-p*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*h,u=c*d,m=l*h,v=l*d;e[0]=p+v*r,e[4]=m*r-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-r,e[2]=u*r-m,e[6]=v+p*r,e[10]=a*c}else if(t.order==="ZXY"){const p=c*h,u=c*d,m=l*h,v=l*d;e[0]=p-v*r,e[4]=-a*d,e[8]=m+u*r,e[1]=u+m*r,e[5]=a*h,e[9]=v-p*r,e[2]=-a*l,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const p=a*h,u=a*d,m=r*h,v=r*d;e[0]=c*h,e[4]=m*l-u,e[8]=p*l+v,e[1]=c*d,e[5]=v*l+p,e[9]=u*l-m,e[2]=-l,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,u=a*l,m=r*c,v=r*l;e[0]=c*h,e[4]=v-p*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-r*h,e[2]=-l*h,e[6]=u*d+m,e[10]=p-v*d}else if(t.order==="XZY"){const p=a*c,u=a*l,m=r*c,v=r*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+v,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=r*h,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,Ed)}lookAt(t,e,n){const i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),hi.crossVectors(n,xn),hi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),hi.crossVectors(n,xn)),hi.normalize(),po.crossVectors(xn,hi),i[0]=hi.x,i[4]=po.x,i[8]=xn.x,i[1]=hi.y,i[5]=po.y,i[9]=xn.y,i[2]=hi.z,i[6]=po.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],u=n[13],m=n[2],v=n[6],g=n[10],f=n[14],M=n[3],w=n[7],x=n[11],b=n[15],_=i[0],E=i[4],T=i[8],S=i[12],y=i[1],C=i[5],N=i[9],k=i[13],X=i[2],L=i[6],z=i[10],ot=i[14],W=i[3],at=i[7],et=i[11],$=i[15];return s[0]=a*_+r*y+c*X+l*W,s[4]=a*E+r*C+c*L+l*at,s[8]=a*T+r*N+c*z+l*et,s[12]=a*S+r*k+c*ot+l*$,s[1]=h*_+d*y+p*X+u*W,s[5]=h*E+d*C+p*L+u*at,s[9]=h*T+d*N+p*z+u*et,s[13]=h*S+d*k+p*ot+u*$,s[2]=m*_+v*y+g*X+f*W,s[6]=m*E+v*C+g*L+f*at,s[10]=m*T+v*N+g*z+f*et,s[14]=m*S+v*k+g*ot+f*$,s[3]=M*_+w*y+x*X+b*W,s[7]=M*E+w*C+x*L+b*at,s[11]=M*T+w*N+x*z+b*et,s[15]=M*S+w*k+x*ot+b*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],u=t[14],m=t[3],v=t[7],g=t[11],f=t[15];return m*(+s*c*d-i*l*d-s*r*p+n*l*p+i*r*u-n*c*u)+v*(+e*c*u-e*l*p+s*a*p-i*a*u+i*l*h-s*c*h)+g*(+e*l*d-e*r*u-s*a*d+n*a*u+s*r*h-n*l*h)+f*(-i*r*h-e*c*d+e*r*p+i*a*d-n*a*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],u=t[11],m=t[12],v=t[13],g=t[14],f=t[15],M=d*g*l-v*p*l+v*c*u-r*g*u-d*c*f+r*p*f,w=m*p*l-h*g*l-m*c*u+a*g*u+h*c*f-a*p*f,x=h*v*l-m*d*l+m*r*u-a*v*u-h*r*f+a*d*f,b=m*d*c-h*v*c-m*r*p+a*v*p+h*r*g-a*d*g,_=e*M+n*w+i*x+s*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/_;return t[0]=M*E,t[1]=(v*p*s-d*g*s-v*i*u+n*g*u+d*i*f-n*p*f)*E,t[2]=(r*g*s-v*c*s+v*i*l-n*g*l-r*i*f+n*c*f)*E,t[3]=(d*c*s-r*p*s-d*i*l+n*p*l+r*i*u-n*c*u)*E,t[4]=w*E,t[5]=(h*g*s-m*p*s+m*i*u-e*g*u-h*i*f+e*p*f)*E,t[6]=(m*c*s-a*g*s-m*i*l+e*g*l+a*i*f-e*c*f)*E,t[7]=(a*p*s-h*c*s+h*i*l-e*p*l-a*i*u+e*c*u)*E,t[8]=x*E,t[9]=(m*d*s-h*v*s-m*n*u+e*v*u+h*n*f-e*d*f)*E,t[10]=(a*v*s-m*r*s+m*n*l-e*v*l-a*n*f+e*r*f)*E,t[11]=(h*r*s-a*d*s-h*n*l+e*d*l+a*n*u-e*r*u)*E,t[12]=b*E,t[13]=(h*v*i-m*d*i+m*n*p-e*v*p-h*n*g+e*d*g)*E,t[14]=(m*r*i-a*v*i-m*n*c+e*v*c+a*n*g-e*r*g)*E,t[15]=(a*d*i-h*r*i+h*n*c-e*d*c-a*n*p+e*r*p)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,r=t.y,c=t.z,l=s*a,h=s*r;return this.set(l*a+n,l*r-i*c,l*c+i*r,0,l*r+i*c,h*r+n,h*c-i*a,0,l*c-i*r,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,r=e._z,c=e._w,l=s+s,h=a+a,d=r+r,p=s*l,u=s*h,m=s*d,v=a*h,g=a*d,f=r*d,M=c*l,w=c*h,x=c*d,b=n.x,_=n.y,E=n.z;return i[0]=(1-(v+f))*b,i[1]=(u+x)*b,i[2]=(m-w)*b,i[3]=0,i[4]=(u-x)*_,i[5]=(1-(p+f))*_,i[6]=(g+M)*_,i[7]=0,i[8]=(m+w)*E,i[9]=(g-M)*E,i[10]=(1-(p+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Vi.set(i[0],i[1],i[2]).length();const a=Vi.set(i[4],i[5],i[6]).length(),r=Vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Dn.copy(this);const l=1/s,h=1/a,d=1/r;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,e.setFromRotationMatrix(Dn),n.x=s,n.y=a,n.z=r,this}makePerspective(t,e,n,i,s,a,r=ii){const c=this.elements,l=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let u,m;if(r===ii)u=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(r===ea)u=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=ii){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(a-s),p=(e+t)*l,u=(n+i)*h;let m,v;if(r===ii)m=(a+s)*d,v=-2*d;else if(r===ea)m=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Vi=new P,Dn=new re,Td=new P(0,0,0),Ed=new P(1,1,1),hi=new P,po=new P,xn=new P,Ol=new re,Bl=new $e;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],r=i[8],c=i[1],l=i[5],h=i[9],d=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ad=0;const Gl=new P,Xi=new $e,jn=new re,mo=new P,Cs=new P,Cd=new P,Rd=new $e,Hl=new P(1,0,0),Wl=new P(0,1,0),Vl=new P(0,0,1),Xl={type:"added"},Pd={type:"removed"},qi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Xe extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new P,e=new vn,n=new $e,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Me}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Cs,mo,this.up):jn.lookAt(mo,Cs,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix(jn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xl),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pd),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xl),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(s(t.materials,this.material[c]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];i.animations.push(s(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),m=a(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(r){const c=[];for(const l in r){const h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Xe.DEFAULT_UP=new P(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new P,Qn=new P,Ra=new P,ti=new P,Yi=new P,$i=new P,ql=new P,Pa=new P,La=new P,Da=new P,Ia=new De,Fa=new De,ka=new De;class Cn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){In.subVectors(i,e),Qn.subVectors(n,e),Ra.subVectors(t,e);const a=In.dot(In),r=In.dot(Qn),c=In.dot(Ra),l=Qn.dot(Qn),h=Qn.dot(Ra),d=a*l-r*r;if(d===0)return s.set(0,0,0),null;const p=1/d,u=(l*c-r*h)*p,m=(a*h-r*c)*p;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,i,s,a,r,c){return this.getBarycoord(t,e,n,i,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(r,ti.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return Ia.setScalar(0),Fa.setScalar(0),ka.setScalar(0),Ia.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ia,s.x),a.addScaledVector(Fa,s.y),a.addScaledVector(ka,s.z),a}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),Qn.subVectors(t,e),In.cross(Qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),In.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,r;Yi.subVectors(i,n),$i.subVectors(s,n),Pa.subVectors(t,n);const c=Yi.dot(Pa),l=$i.dot(Pa);if(c<=0&&l<=0)return e.copy(n);La.subVectors(t,i);const h=Yi.dot(La),d=$i.dot(La);if(h>=0&&d<=h)return e.copy(i);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Yi,a);Da.subVectors(t,s);const u=Yi.dot(Da),m=$i.dot(Da);if(m>=0&&u<=m)return e.copy(s);const v=u*l-c*m;if(v<=0&&l>=0&&m<=0)return r=l/(l-m),e.copy(n).addScaledVector($i,r);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return ql.subVectors(s,i),r=(d-h)/(d-h+(u-m)),e.copy(i).addScaledVector(ql,r);const f=1/(g+v+p);return a=v*f,r=p*f,e.copy(n).addScaledVector(Yi,a).addScaledVector($i,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},go={h:0,s:0,l:0};function Na(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class G{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=dl(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Na(a,s,t+1/3),this.g=Na(a,s,t),this.b=Na(a,s,t-1/3)}return Ce.toWorkingColorSpace(this,i),this}setStyle(t,e=on){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Ce.fromWorkingColorSpace(hn.copy(this),t),Math.round(be(hn.r*255,0,255))*65536+Math.round(be(hn.g*255,0,255))*256+Math.round(be(hn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(hn.copy(this),e);const n=hn.r,i=hn.g,s=hn.b,a=Math.max(n,i,s),r=Math.min(n,i,s);let c,l;const h=(r+a)/2;if(r===a)c=0,l=0;else{const d=a-r;switch(l=h<=.5?d/(a+r):d/(2-a-r),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=on){Ce.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,i=hn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(go);const n=qs(ui.h,go.h,e),i=qs(ui.s,go.s,e),s=qs(ui.l,go.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new G;G.NAMES=Dh;let Ld=0;class xi extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=hs,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ur,this.blendDst=dr,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ur&&(n.blendSrc=this.blendSrc),this.blendDst!==dr&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const r in s){const c=s[r];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yn extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ke=new P,vo=new Bt;let Dd=0;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zr,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zr&&(t.usage=this.usage),t}}class Ih extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fh extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Id=0;const En=new re,Ua=new Xe,Zi=new P,Mn=new Ni,Rs=new Ni,nn=new P;class Le extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?Fh:Ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const r=e[s];Rs.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(Mn.min,Rs.min),Mn.expandByPoint(nn),nn.addVectors(Mn.max,Rs.max),Mn.expandByPoint(nn)):(Mn.expandByPoint(Rs.min),Mn.expandByPoint(Rs.max))}Mn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)nn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(nn));if(e)for(let s=0,a=e.length;s<a;s++){const r=e[s],c=this.morphTargetsRelative;for(let l=0,h=r.count;l<h;l++)nn.fromBufferAttribute(r,l),c&&(Zi.fromBufferAttribute(t,l),nn.add(Zi)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let T=0;T<n.count;T++)r[T]=new P,c[T]=new P;const l=new P,h=new P,d=new P,p=new Bt,u=new Bt,m=new Bt,v=new P,g=new P;function f(T,S,y){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),p.fromBufferAttribute(s,T),u.fromBufferAttribute(s,S),m.fromBufferAttribute(s,y),h.sub(l),d.sub(l),u.sub(p),m.sub(p);const C=1/(u.x*m.y-m.x*u.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(C),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(C),r[T].add(v),r[S].add(v),r[y].add(v),c[T].add(g),c[S].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,S=M.length;T<S;++T){const y=M[T],C=y.start,N=y.count;for(let k=C,X=C+N;k<X;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const w=new P,x=new P,b=new P,_=new P;function E(T){b.fromBufferAttribute(i,T),_.copy(b);const S=r[T];w.copy(S),w.sub(b.multiplyScalar(b.dot(S))).normalize(),x.crossVectors(_,S);const C=x.dot(c[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,C)}for(let T=0,S=M.length;T<S;++T){const y=M[T],C=y.start,N=y.count;for(let k=C,X=C+N;k<X;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const i=new P,s=new P,a=new P,r=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let p=0,u=t.count;p<u;p+=3){const m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),r.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),r.add(h),c.add(h),l.add(h),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(r,c){const l=r.array,h=r.itemSize,d=r.normalized,p=new l.constructor(c.length*h);let u=0,m=0;for(let v=0,g=c.length;v<g;v++){r.isInterleavedBufferAttribute?u=c[v]*r.data.stride+r.offset:u=c[v]*h;for(let f=0;f<h;f++)p[m++]=l[u++]}return new ae(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,i=this.attributes;for(const r in i){const c=i[r],l=t(c,n);e.setAttribute(r,l)}const s=this.morphAttributes;for(const r in s){const c=[],l=s[r];for(let h=0,d=l.length;h<d;h++){const p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],d=s[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yl=new re,yi=new pl,xo=new Ui,$l=new P,Mo=new P,wo=new P,yo=new P,za=new P,So=new P,Zl=new P,_o=new P;class ht extends Xe{constructor(t=new Le,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(s&&r){So.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=r[c],d=s[c];h!==0&&(za.fromBufferAttribute(d,t),a?So.addScaledVector(za,h):So.addScaledVector(za.sub(e),h))}e.add(So)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),yi.copy(t.ray).recast(t.near),!(xo.containsPoint(yi.origin)===!1&&(yi.intersectSphere(xo,$l)===null||yi.origin.distanceToSquared($l)>(t.far-t.near)**2))&&(Yl.copy(s).invert(),yi.copy(t.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,r=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,u=s.drawRange;if(r!==null)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){const g=p[m],f=a[g.materialIndex],M=Math.max(g.start,u.start),w=Math.min(r.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,b=w;x<b;x+=3){const _=r.getX(x),E=r.getX(x+1),T=r.getX(x+2);i=bo(this,f,t,n,l,h,d,_,E,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),v=Math.min(r.count,u.start+u.count);for(let g=m,f=v;g<f;g+=3){const M=r.getX(g),w=r.getX(g+1),x=r.getX(g+2);i=bo(this,a,t,n,l,h,d,M,w,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){const g=p[m],f=a[g.materialIndex],M=Math.max(g.start,u.start),w=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,b=w;x<b;x+=3){const _=x,E=x+1,T=x+2;i=bo(this,f,t,n,l,h,d,_,E,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=m,f=v;g<f;g+=3){const M=g,w=g+1,x=g+2;i=bo(this,a,t,n,l,h,d,M,w,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Fd(o,t,e,n,i,s,a,r){let c;if(t.side===mn?c=n.intersectTriangle(a,s,i,!0,r):c=n.intersectTriangle(i,s,a,t.side===oi,r),c===null)return null;_o.copy(r),_o.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(_o);return l<e.near||l>e.far?null:{distance:l,point:_o.clone(),object:o}}function bo(o,t,e,n,i,s,a,r,c,l){o.getVertexPosition(r,Mo),o.getVertexPosition(c,wo),o.getVertexPosition(l,yo);const h=Fd(o,t,e,n,Mo,wo,yo,Zl);if(h){const d=new P;Cn.getBarycoord(Zl,Mo,wo,yo,d),i&&(h.uv=Cn.getInterpolatedAttribute(i,r,c,l,d,new Bt)),s&&(h.uv1=Cn.getInterpolatedAttribute(s,r,c,l,d,new Bt)),a&&(h.normal=Cn.getInterpolatedAttribute(a,r,c,l,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:r,b:c,c:l,normal:new P,materialIndex:0};Cn.getNormal(Mo,wo,yo,p.normal),h.face=p,h.barycoord=d}return h}class Rt extends Le{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],d=[];let p=0,u=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function m(v,g,f,M,w,x,b,_,E,T,S){const y=x/E,C=b/T,N=x/2,k=b/2,X=_/2,L=E+1,z=T+1;let ot=0,W=0;const at=new P;for(let et=0;et<z;et++){const $=et*C-k;for(let pt=0;pt<L;pt++){const yt=pt*y-N;at[v]=yt*M,at[g]=$*w,at[f]=X,l.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[f]=_>0?1:-1,h.push(at.x,at.y,at.z),d.push(pt/E),d.push(1-et/T),ot+=1}}for(let et=0;et<T;et++)for(let $=0;$<E;$++){const pt=p+$+L*et,yt=p+$+L*(et+1),V=p+($+1)+L*(et+1),K=p+($+1)+L*et;c.push(pt,yt,K),c.push(yt,V,K),W+=6}r.addGroup(u,W,S),u+=W,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function fn(o){const t={};for(let e=0;e<o.length;e++){const n=xs(o[e]);for(const i in n)t[i]=n[i]}return t}function kd(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function kh(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const Nd={clone:xs,merge:fn};var Ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ud,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nh extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new P,Jl=new Bt,Kl=new Bt;class pn extends Nh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,Kl),e.subVectors(Kl,Jl)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Ki=1;class Od extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(Ji,Ki,t,e);i.layers=this.layers,this.add(i);const s=new pn(Ji,Ki,t,e);s.layers=this.layers,this.add(s);const a=new pn(Ji,Ki,t,e);a.layers=this.layers,this.add(a);const r=new pn(Ji,Ki,t,e);r.layers=this.layers,this.add(r);const c=new pn(Ji,Ki,t,e);c.layers=this.layers,this.add(c);const l=new pn(Ji,Ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,c]=e;for(const l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Uh extends an{constructor(t=[],e=ps,n,i,s,a,r,c,l,h){super(t,e,n,i,s,a,r,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bd extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Uh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rt(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:mi});s.uniforms.tEquirect.value=e;const a=new ht(i,s),r=e.minFilter;return e.minFilter===pi&&(e.minFilter=wn),new Od(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class de extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gd={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),f=this._getHandJoint(l,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,m=.005;l.inputState.pinching&&p>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return r!==null&&(r.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ml{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new G(t),this.density=e}clone(){return new ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zh extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zr,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new P;class na{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new na(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ia extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new G(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ji;const Ps=new P,Qi=new P,ts=new P,es=new Bt,Ls=new Bt,Oh=new re,To=new P,Ds=new P,Eo=new P,jl=new Bt,Ba=new Bt,Ql=new Bt;class Gs extends Xe{constructor(t=new ia){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hd(e,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new na(n,3,0,!1)),ji.setAttribute("uv",new na(n,2,3,!1))}this.geometry=ji,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),Oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-ts.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Ao(To.set(-.5,-.5,0),ts,a,Qi,i,s),Ao(Ds.set(.5,-.5,0),ts,a,Qi,i,s),Ao(Eo.set(.5,.5,0),ts,a,Qi,i,s),jl.set(0,0),Ba.set(1,0),Ql.set(1,1);let r=t.ray.intersectTriangle(To,Ds,Eo,!1,Ps);if(r===null&&(Ao(Ds.set(-.5,.5,0),ts,a,Qi,i,s),Ba.set(0,1),r=t.ray.intersectTriangle(To,Eo,Ds,!1,Ps),r===null))return;const c=t.ray.origin.distanceTo(Ps);c<t.near||c>t.far||e.push({distance:c,point:Ps.clone(),uv:Cn.getInterpolation(Ps,To,Ds,Eo,jl,Ba,Ql,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ao(o,t,e,n,i,s){es.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(Ls.x=s*es.x-i*es.y,Ls.y=i*es.x+s*es.y):Ls.copy(es),o.copy(t),o.x+=Ls.x,o.y+=Ls.y,o.applyMatrix4(Oh)}class Wd extends an{constructor(t=null,e=1,n=1,i,s,a,r,c,l=Sn,h=Sn,d,p){super(null,a,r,c,l,h,i,s,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sa extends ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new re,tc=new re,Co=[],ec=new Ni,Vd=new re,Is=new ht,Fs=new Ui;class He extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),ec.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Fs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ns),tc.multiplyMatrices(n,ns),Is.matrixWorld=tc,Is.raycast(t,Co);for(let a=0,r=Co.length;a<r;a++){const c=Co[a];c.instanceId=s,c.object=this,e.push(c)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wd(new Float32Array(i*this.count),i,this.count,ll,Wn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const r=this.geometry.morphTargetsRelative?1:1-a,c=i*t;s[c]=r,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ga=new P,Xd=new P,qd=new Me;class fi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ga.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ga),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qd.getNormalMatrix(t),i=this.coplanarPoint(Ga).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Ui,Ro=new P;class gl{constructor(t=new fi,e=new fi,n=new fi,i=new fi,s=new fi,a=new fi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){const n=this.planes,i=t.elements,s=i[0],a=i[1],r=i[2],c=i[3],l=i[4],h=i[5],d=i[6],p=i[7],u=i[8],m=i[9],v=i[10],g=i[11],f=i[12],M=i[13],w=i[14],x=i[15];if(n[0].setComponents(c-s,p-l,g-u,x-f).normalize(),n[1].setComponents(c+s,p+l,g+u,x+f).normalize(),n[2].setComponents(c+a,p+h,g+m,x+M).normalize(),n[3].setComponents(c-a,p-h,g-m,x-M).normalize(),n[4].setComponents(c-r,p-d,g-v,x-w).normalize(),e===ii)n[5].setComponents(c+r,p+d,g+v,x+w).normalize();else if(e===ea)n[5].setComponents(r,d,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ro.x=i.normal.x>0?t.max.x:t.min.x,Ro.y=i.normal.y>0?t.max.y:t.min.y,Ro.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yd extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new G(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const oa=new P,aa=new P,nc=new re,ks=new pl,Po=new Ui,Ha=new P,ic=new P;class $d extends Xe{constructor(t=new Le,e=new Yd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)oa.fromBufferAttribute(e,i-1),aa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=oa.distanceTo(aa);t.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=s,t.ray.intersectsSphere(Po)===!1)return;nc.copy(i).invert(),ks.copy(t.ray).applyMatrix4(nc);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=l){const f=h.getX(v),M=h.getX(v+1),w=Lo(this,t,ks,c,f,M,v);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),f=Lo(this,t,ks,c,v,g,m-1);f&&e.push(f)}}else{const u=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=l){const f=Lo(this,t,ks,c,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=Lo(this,t,ks,c,m-1,u,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Lo(o,t,e,n,i,s,a){const r=o.geometry.attributes.position;if(oa.fromBufferAttribute(r,i),aa.fromBufferAttribute(r,s),e.distanceSqToSegment(oa,aa,Ha,ic)>n)return;Ha.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(Ha);if(!(l<t.near||l>t.far))return{distance:l,point:ic.clone().applyMatrix4(o.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:o}}const sc=new P,oc=new P;class Zd extends $d{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)sc.fromBufferAttribute(e,i),oc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sc.distanceTo(oc);t.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jd extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new G(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ac=new re,Jr=new pl,Do=new Ui,Io=new P;class Kd extends Xe{constructor(t=new Le,e=new Jd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=s,t.ray.intersectsSphere(Do)===!1)return;ac.copy(i).invert(),Jr.copy(t.ray).applyMatrix4(ac);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,d=n.attributes.position;if(l!==null){const p=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let m=p,v=u;m<v;m++){const g=l.getX(m);Io.fromBufferAttribute(d,g),rc(Io,g,c,i,t,e,this)}}else{const p=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let m=p,v=u;m<v;m++)Io.fromBufferAttribute(d,m),rc(Io,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function rc(o,t,e,n,i,s,a){const r=Jr.distanceSqToPoint(o);if(r<e){const c=new P;Jr.closestPointToPoint(o,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Te extends an{constructor(t,e,n,i,s,a,r,c,l){super(t,e,n,i,s,a,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bh extends an{constructor(t,e,n=Di,i,s,a,r=Sn,c=Sn,l,h=Qs){if(h!==Qs&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,a,r,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let r=0,c=s-1,l;for(;r<=c;)if(i=Math.floor(r+(c-r)/2),l=n[i]-a,l<0)r=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);const h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),r=this.getPoint(s),c=e||(a.isVector2?new Bt:new P);return c.copy(r).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],s=[],a=[],r=new P,c=new re;for(let u=0;u<=t;u++){const m=u/t;i[u]=this.getTangentAt(m,new P)}s[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],r),a[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),r.crossVectors(i[u-1],i[u]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(be(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(r,m))}a[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(be(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(r.crossVectors(s[0],s[t]))>0&&(u=-u);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vl extends qn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,r=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=r,this.aRotation=c}getPoint(t,e=new Bt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const r=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(r),l=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jd extends vl{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xl(){let o=0,t=0,e=0,n=0;function i(s,a,r,c){o=s,t=r,e=-3*s+3*a-2*r-c,n=2*s-2*a+r+c}return{initCatmullRom:function(s,a,r,c,l){i(a,r,l*(r-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,r,c,l,h,d){let p=(a-s)/l-(r-s)/(l+h)+(r-a)/h,u=(r-a)/h-(c-a)/(h+d)+(c-r)/d;p*=h,u*=h,i(a,r,p,u)},calc:function(s){const a=s*s,r=a*s;return o+t*s+e*a+n*r}}}const Fo=new P,Wa=new xl,Va=new xl,Xa=new xl;class Gh extends qn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:c===0&&r===s-1&&(r=s-2,c=1);let l,h;this.closed||r>0?l=i[(r-1)%s]:(Fo.subVectors(i[0],i[1]).add(i[0]),l=Fo);const d=i[r%s],p=i[(r+1)%s];if(this.closed||r+2<s?h=i[(r+2)%s]:(Fo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Wa.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,m,v,g),Va.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,m,v,g),Xa.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Va.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Xa.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(Wa.calc(c),Va.calc(c),Xa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lc(o,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,r=o*o,c=o*r;return(2*e-2*n+s+a)*c+(-3*e+3*n-2*s-a)*r+s*o+e}function Qd(o,t){const e=1-o;return e*e*t}function tf(o,t){return 2*(1-o)*o*t}function ef(o,t){return o*o*t}function Ys(o,t,e,n){return Qd(o,t)+tf(o,e)+ef(o,n)}function nf(o,t){const e=1-o;return e*e*e*t}function sf(o,t){const e=1-o;return 3*e*e*o*t}function of(o,t){return 3*(1-o)*o*o*t}function af(o,t){return o*o*o*t}function $s(o,t,e,n,i){return nf(o,t)+sf(o,e)+of(o,n)+af(o,i)}class Hh extends qn{constructor(t=new Bt,e=new Bt,n=new Bt,i=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Bt){const n=e,i=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set($s(t,i.x,s.x,a.x,r.x),$s(t,i.y,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rf extends qn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set($s(t,i.x,s.x,a.x,r.x),$s(t,i.y,s.y,a.y,r.y),$s(t,i.z,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wh extends qn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lf extends qn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends qn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ys(t,i.x,s.x,a.x),Ys(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends qn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ys(t,i.x,s.x,a.x),Ys(t,i.y,s.y,a.y),Ys(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),r=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(lc(r,c.x,l.x,h.x,d.x),lc(r,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Bt().fromArray(i))}return this}}var ra=Object.freeze({__proto__:null,ArcCurve:jd,CatmullRomCurve3:Gh,CubicBezierCurve:Hh,CubicBezierCurve3:rf,EllipseCurve:vl,LineCurve:Wh,LineCurve3:lf,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:Xh,SplineCurve:qh});class cf extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,r=this.curves[s],c=r.getLength(),l=c===0?0:1-a/c;return r.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(r);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ra[i.type]().fromJSON(i))}return this}}class Kr extends cf{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Wh(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Vh(this.currentPoint.clone(),new Bt(t,e),new Bt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const r=new Hh(this.currentPoint.clone(),new Bt(t,e),new Bt(n,i),new Bt(s,a));return this.curves.push(r),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new qh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const r=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+r,e+c,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,r,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,a,r,c),this}absellipse(t,e,n,i,s,a,r,c){const l=new vl(t,e,n,i,s,a,r,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ve extends Le{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],p=[],u=[];let m=0;const v=[],g=n/2;let f=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(u,2));function M(){const x=new P,b=new P;let _=0;const E=(e-t)/n;for(let T=0;T<=s;T++){const S=[],y=T/s,C=y*(e-t)+t;for(let N=0;N<=i;N++){const k=N/i,X=k*c+r,L=Math.sin(X),z=Math.cos(X);b.x=C*L,b.y=-y*n+g,b.z=C*z,d.push(b.x,b.y,b.z),x.set(L,E,z).normalize(),p.push(x.x,x.y,x.z),u.push(k,1-y),S.push(m++)}v.push(S)}for(let T=0;T<i;T++)for(let S=0;S<s;S++){const y=v[S][T],C=v[S+1][T],N=v[S+1][T+1],k=v[S][T+1];(t>0||S!==0)&&(h.push(y,C,k),_+=3),(e>0||S!==s-1)&&(h.push(C,N,k),_+=3)}l.addGroup(f,_,0),f+=_}function w(x){const b=m,_=new Bt,E=new P;let T=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,g*y,0),p.push(0,y,0),u.push(.5,.5),m++;const C=m;for(let N=0;N<=i;N++){const X=N/i*c+r,L=Math.cos(X),z=Math.sin(X);E.x=S*z,E.y=g*y,E.z=S*L,d.push(E.x,E.y,E.z),p.push(0,y,0),_.x=L*.5+.5,_.y=z*.5*y+.5,u.push(_.x,_.y),m++}for(let N=0;N<i;N++){const k=b+N,X=C+N;x===!0?h.push(X,X+1,k):h.push(X+1,X,k),T+=3}l.addGroup(f,T,x===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class la extends ve{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,s,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new la(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ua extends Le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];r(i),l(n),h(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const w=new P,x=new P,b=new P;for(let _=0;_<e.length;_+=3)u(e[_+0],w),u(e[_+1],x),u(e[_+2],b),c(w,x,b,M)}function c(M,w,x,b){const _=b+1,E=[];for(let T=0;T<=_;T++){E[T]=[];const S=M.clone().lerp(x,T/_),y=w.clone().lerp(x,T/_),C=_-T;for(let N=0;N<=C;N++)N===0&&T===_?E[T][N]=S:E[T][N]=S.clone().lerp(y,N/C)}for(let T=0;T<_;T++)for(let S=0;S<2*(_-T)-1;S++){const y=Math.floor(S/2);S%2===0?(p(E[T][y+1]),p(E[T+1][y]),p(E[T][y])):(p(E[T][y+1]),p(E[T+1][y+1]),p(E[T+1][y]))}}function l(M){const w=new P;for(let x=0;x<s.length;x+=3)w.x=s[x+0],w.y=s[x+1],w.z=s[x+2],w.normalize().multiplyScalar(M),s[x+0]=w.x,s[x+1]=w.y,s[x+2]=w.z}function h(){const M=new P;for(let w=0;w<s.length;w+=3){M.x=s[w+0],M.y=s[w+1],M.z=s[w+2];const x=g(M)/2/Math.PI+.5,b=f(M)/Math.PI+.5;a.push(x,1-b)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){const w=a[M+0],x=a[M+2],b=a[M+4],_=Math.max(w,x,b),E=Math.min(w,x,b);_>.9&&E<.1&&(w<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function p(M){s.push(M.x,M.y,M.z)}function u(M,w){const x=M*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function m(){const M=new P,w=new P,x=new P,b=new P,_=new Bt,E=new Bt,T=new Bt;for(let S=0,y=0;S<s.length;S+=9,y+=6){M.set(s[S+0],s[S+1],s[S+2]),w.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),_.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),T.set(a[y+4],a[y+5]),b.copy(M).add(w).add(x).divideScalar(3);const C=g(b);v(_,y+0,M,C),v(E,y+2,w,C),v(T,y+4,x,C)}}function v(M,w,x,b){b<0&&M.x===1&&(a[w]=M.x-1),x.x===0&&x.z===0&&(a[w]=b/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.vertices,t.indices,t.radius,t.details)}}class da extends ua{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new da(t.radius,t.detail)}}class Ms extends Kr{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Kr().fromJSON(i))}return this}}function hf(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=Yh(o,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let r,c,l;if(n&&(s=mf(o,t,s,e)),o.length>80*e){r=1/0,c=1/0;let h=-1/0,d=-1/0;for(let p=e;p<i;p+=e){const u=o[p],m=o[p+1];u<r&&(r=u),m<c&&(c=m),u>h&&(h=u),m>d&&(d=m)}l=Math.max(h-r,d-c),l=l!==0?32767/l:0}return no(s,a,e,r,c,l,0),a}function Yh(o,t,e,n,i){let s;if(i===Ef(o,t,e,n)>0)for(let a=t;a<e;a+=n)s=cc(a/n|0,o[a],o[a+1],s);else for(let a=e-n;a>=t;a-=n)s=cc(a/n|0,o[a],o[a+1],s);return s&&ws(s,s.next)&&(so(s),s=s.next),s}function Ii(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(ws(e,e.next)||Ve(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(o,t,e,n,i,s,a){if(!o)return;!a&&s&&wf(o,n,i,s);let r=o;for(;o.prev!==o.next;){const c=o.prev,l=o.next;if(s?df(o,n,i,s):uf(o)){t.push(c.i,o.i,l.i),so(o),o=l.next,r=l.next;continue}if(o=l,o===r){a?a===1?(o=ff(Ii(o),t),no(o,t,e,n,i,s,2)):a===2&&pf(o,t,e,n,i,s):no(Ii(o),t,e,n,i,s,1);break}}}function uf(o){const t=o.prev,e=o,n=o.next;if(Ve(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,r=t.y,c=e.y,l=n.y,h=Math.min(i,s,a),d=Math.min(r,c,l),p=Math.max(i,s,a),u=Math.max(r,c,l);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=d&&m.y<=u&&Hs(i,r,s,c,a,l,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function df(o,t,e,n){const i=o.prev,s=o,a=o.next;if(Ve(i,s,a)>=0)return!1;const r=i.x,c=s.x,l=a.x,h=i.y,d=s.y,p=a.y,u=Math.min(r,c,l),m=Math.min(h,d,p),v=Math.max(r,c,l),g=Math.max(h,d,p),f=jr(u,m,t,e,n),M=jr(v,g,t,e,n);let w=o.prevZ,x=o.nextZ;for(;w&&w.z>=f&&x&&x.z<=M;){if(w.x>=u&&w.x<=v&&w.y>=m&&w.y<=g&&w!==i&&w!==a&&Hs(r,h,c,d,l,p,w.x,w.y)&&Ve(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Hs(r,h,c,d,l,p,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=f;){if(w.x>=u&&w.x<=v&&w.y>=m&&w.y<=g&&w!==i&&w!==a&&Hs(r,h,c,d,l,p,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Hs(r,h,c,d,l,p,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ff(o,t){let e=o;do{const n=e.prev,i=e.next.next;!ws(n,i)&&Zh(n,e,e.next,i)&&io(n,i)&&io(i,n)&&(t.push(n.i,e.i,i.i),so(e),so(e.next),e=o=i),e=e.next}while(e!==o);return Ii(e)}function pf(o,t,e,n,i,s){let a=o;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&_f(a,r)){let c=Jh(a,r);a=Ii(a,a.next),c=Ii(c,c.next),no(a,t,e,n,i,s,0),no(c,t,e,n,i,s,0);return}r=r.next}a=a.next}while(a!==o)}function mf(o,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s]*n,c=s<a-1?t[s+1]*n:o.length,l=Yh(o,r,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Sf(l))}i.sort(gf);for(let s=0;s<i.length;s++)e=vf(i[s],e);return e}function gf(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function vf(o,t){const e=xf(o,t);if(!e)return t;const n=Jh(e,o);return Ii(n,n.next),Ii(e,e.next)}function xf(o,t){let e=t;const n=o.x,i=o.y;let s=-1/0,a;if(ws(o,e))return e;do{if(ws(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const r=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&$h(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);io(e,o)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Mf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==r);return a}function Mf(o,t){return Ve(o.prev,o,t.prev)<0&&Ve(t.next,o,o.next)<0}function wf(o,t,e,n){let i=o;do i.z===0&&(i.z=jr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,yf(i)}function yf(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let a=n,r=0;for(let l=0;l<e&&(r++,a=a.nextZ,!!a);l++);let c=e;for(;r>0||c>0&&a;)r!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,r--):(i=a,a=a.nextZ,c--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return o}function jr(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Sf(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function $h(o,t,e,n,i,s,a,r){return(i-a)*(t-r)>=(o-a)*(s-r)&&(o-a)*(n-r)>=(e-a)*(t-r)&&(e-a)*(s-r)>=(i-a)*(n-r)}function Hs(o,t,e,n,i,s,a,r){return!(o===a&&t===r)&&$h(o,t,e,n,i,s,a,r)}function _f(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!bf(o,t)&&(io(o,t)&&io(t,o)&&Tf(o,t)&&(Ve(o.prev,o,t.prev)||Ve(o,t.prev,t))||ws(o,t)&&Ve(o.prev,o,o.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function ws(o,t){return o.x===t.x&&o.y===t.y}function Zh(o,t,e,n){const i=No(Ve(o,t,e)),s=No(Ve(o,t,n)),a=No(Ve(e,n,o)),r=No(Ve(e,n,t));return!!(i!==s&&a!==r||i===0&&ko(o,e,t)||s===0&&ko(o,n,t)||a===0&&ko(e,o,n)||r===0&&ko(e,t,n))}function ko(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function No(o){return o>0?1:o<0?-1:0}function bf(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Zh(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function io(o,t){return Ve(o.prev,o,o.next)<0?Ve(o,t,o.next)>=0&&Ve(o,o.prev,t)>=0:Ve(o,t,o.prev)<0||Ve(o,o.next,t)<0}function Tf(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function Jh(o,t){const e=Qr(o.i,o.x,o.y),n=Qr(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cc(o,t,e,n){const i=Qr(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function so(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Qr(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ef(o,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(o[a]-o[s])*(o[s+1]+o[a+1]),a=s;return i}class Af{static triangulate(t,e,n=2){return hf(t,e,n)}}class Zs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Zs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];hc(t),uc(n,t);let a=t.length;e.forEach(hc);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,uc(n,e[c]);const r=Af.triangulate(n,i);for(let c=0;c<r.length;c+=3)s.push(r.slice(c,c+3));return s}}function hc(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function uc(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class Fi extends Le{constructor(t=new Ms([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let r=0,c=t.length;r<c;r++){const l=t[r];a(l)}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function a(r){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Cf;let w,x=!1,b,_,E,T;f&&(w=f.getSpacedPoints(h),x=!0,p=!1,b=f.computeFrenetFrames(h,!1),_=new P,E=new P,T=new P),p||(g=0,u=0,m=0,v=0);const S=r.extractPoints(l);let y=S.shape;const C=S.holes;if(!Zs.isClockWise(y)){y=y.reverse();for(let Mt=0,xt=C.length;Mt<xt;Mt++){const ut=C[Mt];Zs.isClockWise(ut)&&(C[Mt]=ut.reverse())}}function k(Mt){const ut=10000000000000001e-36;let rt=Mt[0];for(let vt=1;vt<=Mt.length;vt++){const D=vt%Mt.length,A=Mt[D],nt=A.x-rt.x,Q=A.y-rt.y,wt=nt*nt+Q*Q,gt=Math.max(Math.abs(A.x),Math.abs(A.y),Math.abs(rt.x),Math.abs(rt.y)),Y=ut*gt*gt;if(wt<=Y){Mt.splice(D,1),vt--;continue}rt=A}}k(y),C.forEach(k);const X=C.length,L=y;for(let Mt=0;Mt<X;Mt++){const xt=C[Mt];y=y.concat(xt)}function z(Mt,xt,ut){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Mt.clone().addScaledVector(xt,ut)}const ot=y.length;function W(Mt,xt,ut){let rt,vt,D;const A=Mt.x-xt.x,nt=Mt.y-xt.y,Q=ut.x-Mt.x,wt=ut.y-Mt.y,gt=A*A+nt*nt,Y=A*wt-nt*Q;if(Math.abs(Y)>Number.EPSILON){const F=Math.sqrt(gt),q=Math.sqrt(Q*Q+wt*wt),ft=xt.x-nt/F,B=xt.y+A/F,dt=ut.x-wt/q,bt=ut.y+Q/q,Nt=((dt-ft)*wt-(bt-B)*Q)/(A*wt-nt*Q);rt=ft+A*Nt-Mt.x,vt=B+nt*Nt-Mt.y;const It=rt*rt+vt*vt;if(It<=2)return new Bt(rt,vt);D=Math.sqrt(It/2)}else{let F=!1;A>Number.EPSILON?Q>Number.EPSILON&&(F=!0):A<-Number.EPSILON?Q<-Number.EPSILON&&(F=!0):Math.sign(nt)===Math.sign(wt)&&(F=!0),F?(rt=-nt,vt=A,D=Math.sqrt(gt)):(rt=A,vt=nt,D=Math.sqrt(gt/2))}return new Bt(rt/D,vt/D)}const at=[];for(let Mt=0,xt=L.length,ut=xt-1,rt=Mt+1;Mt<xt;Mt++,ut++,rt++)ut===xt&&(ut=0),rt===xt&&(rt=0),at[Mt]=W(L[Mt],L[ut],L[rt]);const et=[];let $,pt=at.concat();for(let Mt=0,xt=X;Mt<xt;Mt++){const ut=C[Mt];$=[];for(let rt=0,vt=ut.length,D=vt-1,A=rt+1;rt<vt;rt++,D++,A++)D===vt&&(D=0),A===vt&&(A=0),$[rt]=W(ut[rt],ut[D],ut[A]);et.push($),pt=pt.concat($)}const yt=[],V=[];for(let Mt=0;Mt<g;Mt++){const xt=Mt/g,ut=u*Math.cos(xt*Math.PI/2),rt=m*Math.sin(xt*Math.PI/2)+v;for(let vt=0,D=L.length;vt<D;vt++){const A=z(L[vt],at[vt],rt);_t(A.x,A.y,-ut),xt==0&&yt.push(A)}for(let vt=0,D=X;vt<D;vt++){const A=C[vt];$=et[vt];const nt=[];for(let Q=0,wt=A.length;Q<wt;Q++){const gt=z(A[Q],$[Q],rt);_t(gt.x,gt.y,-ut),xt==0&&nt.push(gt)}xt==0&&V.push(nt)}}const K=Zs.triangulateShape(yt,V),st=K.length,H=m+v;for(let Mt=0;Mt<ot;Mt++){const xt=p?z(y[Mt],pt[Mt],H):y[Mt];x?(E.copy(b.normals[0]).multiplyScalar(xt.x),_.copy(b.binormals[0]).multiplyScalar(xt.y),T.copy(w[0]).add(E).add(_),_t(T.x,T.y,T.z)):_t(xt.x,xt.y,0)}for(let Mt=1;Mt<=h;Mt++)for(let xt=0;xt<ot;xt++){const ut=p?z(y[xt],pt[xt],H):y[xt];x?(E.copy(b.normals[Mt]).multiplyScalar(ut.x),_.copy(b.binormals[Mt]).multiplyScalar(ut.y),T.copy(w[Mt]).add(E).add(_),_t(T.x,T.y,T.z)):_t(ut.x,ut.y,d/h*Mt)}for(let Mt=g-1;Mt>=0;Mt--){const xt=Mt/g,ut=u*Math.cos(xt*Math.PI/2),rt=m*Math.sin(xt*Math.PI/2)+v;for(let vt=0,D=L.length;vt<D;vt++){const A=z(L[vt],at[vt],rt);_t(A.x,A.y,d+ut)}for(let vt=0,D=C.length;vt<D;vt++){const A=C[vt];$=et[vt];for(let nt=0,Q=A.length;nt<Q;nt++){const wt=z(A[nt],$[nt],rt);x?_t(wt.x,wt.y+w[h-1].y,w[h-1].x+ut):_t(wt.x,wt.y,d+ut)}}}tt(),U();function tt(){const Mt=i.length/3;if(p){let xt=0,ut=ot*xt;for(let rt=0;rt<st;rt++){const vt=K[rt];Pt(vt[2]+ut,vt[1]+ut,vt[0]+ut)}xt=h+g*2,ut=ot*xt;for(let rt=0;rt<st;rt++){const vt=K[rt];Pt(vt[0]+ut,vt[1]+ut,vt[2]+ut)}}else{for(let xt=0;xt<st;xt++){const ut=K[xt];Pt(ut[2],ut[1],ut[0])}for(let xt=0;xt<st;xt++){const ut=K[xt];Pt(ut[0]+ot*h,ut[1]+ot*h,ut[2]+ot*h)}}n.addGroup(Mt,i.length/3-Mt,0)}function U(){const Mt=i.length/3;let xt=0;ct(L,xt),xt+=L.length;for(let ut=0,rt=C.length;ut<rt;ut++){const vt=C[ut];ct(vt,xt),xt+=vt.length}n.addGroup(Mt,i.length/3-Mt,1)}function ct(Mt,xt){let ut=Mt.length;for(;--ut>=0;){const rt=ut;let vt=ut-1;vt<0&&(vt=Mt.length-1);for(let D=0,A=h+g*2;D<A;D++){const nt=ot*D,Q=ot*(D+1),wt=xt+rt+nt,gt=xt+vt+nt,Y=xt+vt+Q,F=xt+rt+Q;Ct(wt,gt,Y,F)}}}function _t(Mt,xt,ut){c.push(Mt),c.push(xt),c.push(ut)}function Pt(Mt,xt,ut){I(Mt),I(xt),I(ut);const rt=i.length/3,vt=M.generateTopUV(n,i,rt-3,rt-2,rt-1);Zt(vt[0]),Zt(vt[1]),Zt(vt[2])}function Ct(Mt,xt,ut,rt){I(Mt),I(xt),I(rt),I(xt),I(ut),I(rt);const vt=i.length/3,D=M.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);Zt(D[0]),Zt(D[1]),Zt(D[3]),Zt(D[1]),Zt(D[2]),Zt(D[3])}function I(Mt){i.push(c[Mt*3+0]),i.push(c[Mt*3+1]),i.push(c[Mt*3+2])}function Zt(Mt){s.push(Mt.x),s.push(Mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const r=e[t.shapes[s]];n.push(r)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ra[i.type]().fromJSON(i)),new Fi(n,t.options)}}const Cf={generateTopUV:function(o,t,e,n,i){const s=t[e*3],a=t[e*3+1],r=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Bt(s,a),new Bt(r,c),new Bt(l,h)]},generateSideWallUV:function(o,t,e,n,i,s){const a=t[e*3],r=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[i*3],u=t[i*3+1],m=t[i*3+2],v=t[s*3],g=t[s*3+1],f=t[s*3+2];return Math.abs(r-h)<Math.abs(a-l)?[new Bt(a,1-c),new Bt(l,1-d),new Bt(p,1-m),new Bt(v,1-f)]:[new Bt(r,1-c),new Bt(h,1-d),new Bt(u,1-m),new Bt(g,1-f)]}};function Rf(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fa extends ua{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fa(t.radius,t.detail)}}class Oe extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,r=Math.floor(n),c=Math.floor(i),l=r+1,h=c+1,d=t/r,p=e/c,u=[],m=[],v=[],g=[];for(let f=0;f<h;f++){const M=f*p-a;for(let w=0;w<l;w++){const x=w*d-s;m.push(x,-M,0),v.push(0,0,1),g.push(w/r),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<r;M++){const w=M+l*f,x=M+l*(f+1),b=M+1+l*(f+1),_=M+1+l*f;u.push(w,x,_),u.push(x,b,_)}this.setIndex(u),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}class ki extends Le{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+r,Math.PI);let l=0;const h=[],d=new P,p=new P,u=[],m=[],v=[],g=[];for(let f=0;f<=n;f++){const M=[],w=f/n;let x=0;f===0&&a===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const _=b/e;d.x=-t*Math.cos(i+_*s)*Math.sin(a+w*r),d.y=t*Math.cos(a+w*r),d.z=t*Math.sin(i+_*s)*Math.sin(a+w*r),m.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(_+x,1-w),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const w=h[f][M+1],x=h[f][M],b=h[f+1][M],_=h[f+1][M+1];(f!==0||a>0)&&u.push(w,x,_),(f!==n-1||c<Math.PI)&&u.push(x,b,_)}this.setIndex(u),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ao extends Le{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],c=[],l=[],h=new P,d=new P,p=new P;for(let u=0;u<=n;u++)for(let m=0;m<=i;m++){const v=m/i*s,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),r.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(m/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=i;m++){const v=(i+1)*u+m-1,g=(i+1)*(u-1)+m-1,f=(i+1)*(u-1)+m,M=(i+1)*u+m;a.push(v,g,M),a.push(g,f,M)}this.setIndex(a),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ao(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ml extends Le{constructor(t=new Xh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new P,c=new P,l=new Bt;let h=new P;const d=[],p=[],u=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(u,2));function v(){for(let w=0;w<e;w++)g(w);g(s===!1?e:0),M(),f()}function g(w){h=t.getPointAt(w/e,h);const x=a.normals[w],b=a.binormals[w];for(let _=0;_<=i;_++){const E=_/i*Math.PI*2,T=Math.sin(E),S=-Math.cos(E);c.x=S*x.x+T*b.x,c.y=S*x.y+T*b.y,c.z=S*x.z+T*b.z,c.normalize(),p.push(c.x,c.y,c.z),r.x=h.x+n*c.x,r.y=h.y+n*c.y,r.z=h.z+n*c.z,d.push(r.x,r.y,r.z)}}function f(){for(let w=1;w<=e;w++)for(let x=1;x<=i;x++){const b=(i+1)*(w-1)+(x-1),_=(i+1)*w+(x-1),E=(i+1)*w+x,T=(i+1)*(w-1)+x;m.push(b,_,T),m.push(_,E,T)}}function M(){for(let w=0;w<=e;w++)for(let x=0;x<=i;x++)l.x=w/e,l.y=x/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ml(new ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ot extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new G(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pf extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lf extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const dc={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Df{constructor(t,e,n){const i=this;let s=!1,a=0,r=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){r++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,r),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,r),a===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){const u=l[d],m=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}}const If=new Df;class wl{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}wl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ff extends wl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=dc.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const r=eo("img");function c(){h(),dc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(d){h(),i&&i(d),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){r.removeEventListener("load",c,!1),r.removeEventListener("error",l,!1)}return r.addEventListener("load",c,!1),r.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(t),r.src=t,r}}class kf extends wl{constructor(t){super(t)}load(t,e,n,i){const s=new an,a=new Ff(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){s.image=r,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class pa extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new G(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Nf extends pa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qa=new re,fc=new P,pc=new P;class yl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pc),e.updateMatrixWorld(),qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Uf extends yl{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=vs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zf extends pa{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Uf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const mc=new re,Ns=new P,Ya=new P;class Of extends yl{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ns),Ya.copy(n.position),Ya.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ya),n.updateMatrixWorld(),i.makeTranslation(-Ns.x,-Ns.y,-Ns.z),mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc)}}class Ws extends pa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sl extends Nh{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,r=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=h*this.view.offsetY,c=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bf extends yl{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gf extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hf extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function gc(o,t,e,n){const i=Wf(n);switch(e){case yh:return o*t;case _h:return o*t;case bh:return o*t*2;case ll:return o*t/i.components*i.byteLength;case cl:return o*t/i.components*i.byteLength;case Th:return o*t*2/i.components*i.byteLength;case hl:return o*t*2/i.components*i.byteLength;case Sh:return o*t*3/i.components*i.byteLength;case Nn:return o*t*4/i.components*i.byteLength;case ul:return o*t*4/i.components*i.byteLength;case qo:case Yo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case $o:case Zo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case br:case Er:return Math.max(o,16)*Math.max(t,8)/4;case _r:case Tr:return Math.max(o,8)*Math.max(t,8)/2;case Ar:case Cr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Rr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Dr:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case kr:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case zr:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Or:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Br:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Gr:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Hr:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Wr:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Vr:case Xr:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Eh:case qr:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Yr:case $r:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wf(o){switch(o){case Xn:case xh:return{byteLength:1,components:1};case Ks:case Mh:case ys:return{byteLength:2,components:1};case al:case rl:return{byteLength:2,components:4};case Di:case ol:case Wn:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kh(){let o=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Vf(o){const t=new WeakMap;function e(r,c){const l=r.array,h=r.usage,d=l.byteLength,p=o.createBuffer();o.bindBuffer(c,p),o.bufferData(c,l,h),r.onUploadCallback();let u;if(l instanceof Float32Array)u=o.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?u=o.HALF_FLOAT:u=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=o.SHORT;else if(l instanceof Uint32Array)u=o.UNSIGNED_INT;else if(l instanceof Int32Array)u=o.INT;else if(l instanceof Int8Array)u=o.BYTE;else if(l instanceof Uint8Array)u=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,c,l){const h=c.array,d=c.updateRanges;if(o.bindBuffer(l,r),d.length===0)o.bufferSubData(l,0,h);else{d.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<d.length;u++){const m=d[p],v=d[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,d[p]=v)}d.length=p+1;for(let u=0,m=d.length;u<m;u++){const v=d[u];o.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(o.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:i,remove:s,update:a}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Wp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
}`,j0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,vm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,Sm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:Yf,alphamap_pars_fragment:$f,alphatest_fragment:Zf,alphatest_pars_fragment:Jf,aomap_fragment:Kf,aomap_pars_fragment:jf,batching_pars_vertex:Qf,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:op,clipping_planes_fragment:ap,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:dp,color_vertex:fp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:vp,displacementmap_vertex:xp,emissivemap_fragment:Mp,emissivemap_pars_fragment:wp,colorspace_fragment:yp,colorspace_pars_fragment:Sp,envmap_fragment:_p,envmap_common_pars_fragment:bp,envmap_pars_fragment:Tp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Up,envmap_vertex:Ap,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:kp,lights_pars_begin:Np,lights_toon_fragment:zp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Vp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Jp,map_fragment:Kp,map_pars_fragment:jp,map_particle_fragment:Qp,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:r0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:d0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:v0,opaque_fragment:x0,packing:M0,premultiplied_alpha_fragment:w0,project_vertex:y0,dithering_fragment:S0,dithering_pars_fragment:_0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:A0,shadowmap_vertex:C0,shadowmask_pars_fragment:R0,skinbase_vertex:P0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:I0,specularmap_fragment:F0,specularmap_pars_fragment:k0,tonemapping_fragment:N0,tonemapping_pars_fragment:U0,transmission_fragment:z0,transmission_pars_fragment:O0,uv_pars_fragment:B0,uv_pars_vertex:G0,uv_vertex:H0,worldpos_vertex:W0,background_vert:V0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:$0,cube_frag:Z0,depth_vert:J0,depth_frag:K0,distanceRGBA_vert:j0,distanceRGBA_frag:Q0,equirect_vert:tm,equirect_frag:em,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:om,meshlambert_vert:am,meshlambert_frag:rm,meshmatcap_vert:lm,meshmatcap_frag:cm,meshnormal_vert:hm,meshnormal_frag:um,meshphong_vert:dm,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:vm,points_vert:xm,points_frag:Mm,shadow_vert:wm,shadow_frag:ym,sprite_vert:Sm,sprite_frag:_m},Jt={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Gn={basic:{uniforms:fn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:fn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new G(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:fn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:fn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:fn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new G(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:fn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:fn([Jt.points,Jt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:fn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:fn([Jt.common,Jt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:fn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:fn([Jt.sprite,Jt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:fn([Jt.common,Jt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:fn([Jt.lights,Jt.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Gn.physical={uniforms:fn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Uo={r:0,b:0,g:0},_i=new vn,bm=new re;function Tm(o,t,e,n,i,s,a){const r=new G(0);let c=s===!0?0:1,l,h,d=null,p=0,u=null;function m(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function v(w){let x=!1;const b=m(w);b===null?f(r,c):b&&b.isColor&&(f(b,1),x=!0);const _=o.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(o.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(w,x){const b=m(x);b&&(b.isCubeTexture||b.mapping===ha)?(h===void 0&&(h=new ht(new Rt(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:xs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(x.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(_i)),h.material.toneMapped=Ce.getTransfer(b.colorSpace)!==ze,(d!==b||p!==b.version||u!==o.toneMapping)&&(h.material.needsUpdate=!0,d=b,p=b.version,u=o.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ht(new Oe(2,2),new sn({name:"BackgroundMaterial",uniforms:xs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(b.colorSpace)!==ze,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||u!==o.toneMapping)&&(l.material.needsUpdate=!0,d=b,p=b.version,u=o.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,x){w.getRGB(Uo,kh(o)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,x=1){r.set(w),c=x,f(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(r,c)},render:v,addToRenderList:g,dispose:M}}function Em(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=p(null);let s=i,a=!1;function r(y,C,N,k,X){let L=!1;const z=d(k,N,C);s!==z&&(s=z,l(s.object)),L=u(y,k,N,X),L&&m(y,k,N,X),X!==null&&t.update(X,o.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,x(y,C,N,k),X!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return o.createVertexArray()}function l(y){return o.bindVertexArray(y)}function h(y){return o.deleteVertexArray(y)}function d(y,C,N){const k=N.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let L=X[C.id];L===void 0&&(L={},X[C.id]=L);let z=L[k];return z===void 0&&(z=p(c()),L[k]=z),z}function p(y){const C=[],N=[],k=[];for(let X=0;X<e;X++)C[X]=0,N[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:k,object:y,attributes:{},index:null}}function u(y,C,N,k){const X=s.attributes,L=C.attributes;let z=0;const ot=N.getAttributes();for(const W in ot)if(ot[W].location>=0){const et=X[W];let $=L[W];if($===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),et===void 0||et.attribute!==$||$&&et.data!==$.data)return!0;z++}return s.attributesNum!==z||s.index!==k}function m(y,C,N,k){const X={},L=C.attributes;let z=0;const ot=N.getAttributes();for(const W in ot)if(ot[W].location>=0){let et=L[W];et===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(et=y.instanceColor));const $={};$.attribute=et,et&&et.data&&($.data=et.data),X[W]=$,z++}s.attributes=X,s.attributesNum=z,s.index=k}function v(){const y=s.newAttributes;for(let C=0,N=y.length;C<N;C++)y[C]=0}function g(y){f(y,0)}function f(y,C){const N=s.newAttributes,k=s.enabledAttributes,X=s.attributeDivisors;N[y]=1,k[y]===0&&(o.enableVertexAttribArray(y),k[y]=1),X[y]!==C&&(o.vertexAttribDivisor(y,C),X[y]=C)}function M(){const y=s.newAttributes,C=s.enabledAttributes;for(let N=0,k=C.length;N<k;N++)C[N]!==y[N]&&(o.disableVertexAttribArray(N),C[N]=0)}function w(y,C,N,k,X,L,z){z===!0?o.vertexAttribIPointer(y,C,N,X,L):o.vertexAttribPointer(y,C,N,k,X,L)}function x(y,C,N,k){v();const X=k.attributes,L=N.getAttributes(),z=C.defaultAttributeValues;for(const ot in L){const W=L[ot];if(W.location>=0){let at=X[ot];if(at===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const et=at.normalized,$=at.itemSize,pt=t.get(at);if(pt===void 0)continue;const yt=pt.buffer,V=pt.type,K=pt.bytesPerElement,st=V===o.INT||V===o.UNSIGNED_INT||at.gpuType===ol;if(at.isInterleavedBufferAttribute){const H=at.data,tt=H.stride,U=at.offset;if(H.isInstancedInterleavedBuffer){for(let ct=0;ct<W.locationSize;ct++)f(W.location+ct,H.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let ct=0;ct<W.locationSize;ct++)w(W.location+ct,$/W.locationSize,V,et,tt*K,(U+$/W.locationSize*ct)*K,st)}else{if(at.isInstancedBufferAttribute){for(let H=0;H<W.locationSize;H++)f(W.location+H,at.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let H=0;H<W.locationSize;H++)g(W.location+H);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let H=0;H<W.locationSize;H++)w(W.location+H,$/W.locationSize,V,et,$*K,$/W.locationSize*H*K,st)}}else if(z!==void 0){const et=z[ot];if(et!==void 0)switch(et.length){case 2:o.vertexAttrib2fv(W.location,et);break;case 3:o.vertexAttrib3fv(W.location,et);break;case 4:o.vertexAttrib4fv(W.location,et);break;default:o.vertexAttrib1fv(W.location,et)}}}}M()}function b(){T();for(const y in n){const C=n[y];for(const N in C){const k=C[N];for(const X in k)h(k[X].object),delete k[X];delete C[N]}delete n[y]}}function _(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const N in C){const k=C[N];for(const X in k)h(k[X].object),delete k[X];delete C[N]}delete n[y.id]}function E(y){for(const C in n){const N=n[C];if(N[y.id]===void 0)continue;const k=N[y.id];for(const X in k)h(k[X].object),delete k[X];delete N[y.id]}}function T(){S(),a=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:T,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Am(o,t,e){let n;function i(l){n=l}function s(l,h){o.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(o.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function r(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,n,1)}function c(l,h,d,p){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)a(l[m],h[m],p[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*p[v];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function Cm(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Nn&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(E){const T=E===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Xn&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Wn&&!T)}function c(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),f=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),w=o.getParameter(o.MAX_VARYING_VECTORS),x=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,_=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:b,maxSamples:_}}function Rm(o){const t=this;let e=null,n=0,i=!1,s=!1;const a=new fi,r=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const u=d.length!==0||p||n!==0||i;return i=p,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,f=o.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const M=s?0:n,w=M*4;let x=f.clippingState||null;c.value=x,x=h(m,p,w,u);for(let b=0;b!==w;++b)x[b]=e[b];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const f=u+v*4,M=p.matrixWorldInverse;r.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,x=u;w!==v;++w,x+=4)a.copy(d[w]).applyMatrix4(M,r),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Pm(o){let t=new WeakMap;function e(a,r){return r===wr?a.mapping=ps:r===yr&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===wr||r===yr)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Bd(c.height);return l.fromEquirectangularTexture(o,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const cs=4,vc=[.125,.215,.35,.446,.526,.582],Ci=20,$a=new Sl,xc=new G;let Za=null,Ja=0,Ka=0,ja=!1;const Ei=(1+Math.sqrt(5))/2,is=1/Ei,Mc=[new P(-Ei,is,0),new P(Ei,is,0),new P(-is,0,Ei),new P(is,0,Ei),new P(0,Ei,-is),new P(0,Ei,is),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Lm=new P;class wc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:r=Lm}=s;Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,r),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,Ja,Ka),this._renderer.xr.enabled=ja,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:ys,format:Nn,colorSpace:gs,depthBuffer:!1},i=yc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(s)),this._blurMaterial=Im(s,t,e)}return i}_compileMaterial(t){const e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,n,i,s){const c=new pn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,u=d.toneMapping;d.getClearColor(xc),d.toneMapping=gi,d.autoClear=!1;const m=new yn({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),v=new ht(new Rt,m);let g=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,g=!0):(m.color.copy(xc),g=!0);for(let M=0;M<6;M++){const w=M%3;w===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):w===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));const x=this._cubeSize;zo(i,w*x,M>2?x:0,x,x),d.setRenderTarget(i),g&&d.render(v,c),d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=u,d.autoClear=p,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ps||t.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const c=this._cubeSize;zo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,$a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Mc[(i-s-1)%Mc.length];this._blur(t,s-1,s,a,r)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,r){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ht(this._lodPlanes[i],l),p=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Ci-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Ci;g>Ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ci}`);const f=[];let M=0;for(let E=0;E<Ci;++E){const T=E/v,S=Math.exp(-T*T/2);f.push(S),E===0?M+=S:E<g&&(M+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/M;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:w}=this;p.dTheta.value=m,p.mipInt.value=w-n;const x=this._sizeLods[i],b=3*x*(i>w-cs?i-w+cs:0),_=4*(this._cubeSize-x);zo(e,b,_,3*x,2*x),c.setRenderTarget(e),c.render(d,$a)}}function Dm(o){const t=[],e=[],n=[];let i=o;const s=o-cs+1+vc.length;for(let a=0;a<s;a++){const r=Math.pow(2,i);e.push(r);let c=1/r;a>o-cs?c=vc[a-o+cs-1]:a===0&&(c=0),n.push(c);const l=1/(r-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,v=3,g=2,f=1,M=new Float32Array(v*m*u),w=new Float32Array(g*m*u),x=new Float32Array(f*m*u);for(let _=0;_<u;_++){const E=_%3*2/3-1,T=_>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];M.set(S,v*m*_),w.set(p,g*m*_);const y=[_,_,_,_,_,_];x.set(y,f*m*_)}const b=new Le;b.setAttribute("position",new ae(M,v)),b.setAttribute("uv",new ae(w,g)),b.setAttribute("faceIndex",new ae(x,f)),t.push(b),i>cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yc(o,t,e){const n=new vi(o,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Im(o,t,e){const n=new Float32Array(Ci),i=new P(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_l(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Sc(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function _c(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function Fm(o){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===wr||c===yr,h=c===ps||c===ms;if(l||h){let d=t.get(r);const p=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new wc(o)),d=l?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const u=r.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new wc(o)),d=l?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function i(r){let c=0;const l=6;for(let h=0;h<l;h++)r[h]!==void 0&&c++;return c===l}function s(r){const c=r.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function km(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ko("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Nm(o,t,e,n){const i={},s=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id];const u=s.get(p);u&&(t.remove(u),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(d,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const u in p)t.update(p[u],o.ARRAY_BUFFER)}function l(d){const p=[],u=d.index,m=d.attributes.position;let v=0;if(u!==null){const M=u.array;v=u.version;for(let w=0,x=M.length;w<x;w+=3){const b=M[w+0],_=M[w+1],E=M[w+2];p.push(b,_,_,E,E,b)}}else if(m!==void 0){const M=m.array;v=m.version;for(let w=0,x=M.length/3-1;w<x;w+=3){const b=w+0,_=w+1,E=w+2;p.push(b,_,_,E,E,b)}}else return;const g=new(Rh(p)?Fh:Ih)(p,1);g.version=v;const f=s.get(d);f&&t.remove(f),s.set(d,g)}function h(d){const p=s.get(d);if(p){const u=d.index;u!==null&&p.version<u.version&&l(d)}else l(d);return s.get(d)}return{get:r,update:c,getWireframeAttribute:h}}function Um(o,t,e){let n;function i(p){n=p}let s,a;function r(p){s=p.type,a=p.bytesPerElement}function c(p,u){o.drawElements(n,u,s,p*a),e.update(u,n,1)}function l(p,u,m){m!==0&&(o.drawElementsInstanced(n,u,s,p*a,m),e.update(u,n,m))}function h(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,p,0,m);let g=0;for(let f=0;f<m;f++)g+=u[f];e.update(g,n,1)}function d(p,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)l(p[f]/a,u[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,s,p,0,v,0,m);let f=0;for(let M=0;M<m;M++)f+=u[M]*v[M];e.update(f,n,1)}}this.setMode=i,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function zm(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,r){switch(e.calls++,a){case o.TRIANGLES:e.triangles+=r*(s/3);break;case o.LINES:e.lines+=r*(s/2);break;case o.LINE_STRIP:e.lines+=r*(s-1);break;case o.LINE_LOOP:e.lines+=r*s;break;case o.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Om(o,t,e){const n=new WeakMap,i=new De;function s(a,r,c){const l=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(r);if(p===void 0||p.count!==d){let S=function(){E.dispose(),n.delete(r),r.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const u=r.morphAttributes.position!==void 0,m=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],f=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let w=0;u===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let x=r.attributes.position.count*w,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const _=new Float32Array(x*b*4*d),E=new Ph(_,x,b,d);E.type=Wn,E.needsUpdate=!0;const T=w*4;for(let y=0;y<d;y++){const C=g[y],N=f[y],k=M[y],X=x*b*4*y;for(let L=0;L<C.count;L++){const z=L*T;u===!0&&(i.fromBufferAttribute(C,L),_[X+z+0]=i.x,_[X+z+1]=i.y,_[X+z+2]=i.z,_[X+z+3]=0),m===!0&&(i.fromBufferAttribute(N,L),_[X+z+4]=i.x,_[X+z+5]=i.y,_[X+z+6]=i.z,_[X+z+7]=0),v===!0&&(i.fromBufferAttribute(k,L),_[X+z+8]=i.x,_[X+z+9]=i.y,_[X+z+10]=i.z,_[X+z+11]=k.itemSize===4?i.w:1)}}p={count:d,texture:E,size:new Bt(x,b)},n.set(r,p),r.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];const m=r.morphTargetsRelative?1:1-u;c.getUniforms().setValue(o,"morphTargetBaseInfluence",m),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",p.size)}return{update:s}}function Bm(o,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),i.get(c)!==l&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return d}function a(){i=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const jh=new an,bc=new Bh(1,1),Qh=new Ph,tu=new _d,eu=new Uh,Tc=[],Ec=[],Ac=new Float32Array(16),Cc=new Float32Array(9),Rc=new Float32Array(4);function _s(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Tc[i];if(s===void 0&&(s=new Float32Array(i),Tc[i]=s),t!==0){n.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,o[a].toArray(s,r)}return s}function Qe(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function tn(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function ma(o,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Gm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Hm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;o.uniform2fv(this.addr,t),tn(e,t)}}function Wm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;o.uniform3fv(this.addr,t),tn(e,t)}}function Vm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;o.uniform4fv(this.addr,t),tn(e,t)}}function Xm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Rc.set(n),o.uniformMatrix2fv(this.addr,!1,Rc),tn(e,n)}}function qm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Cc.set(n),o.uniformMatrix3fv(this.addr,!1,Cc),tn(e,n)}}function Ym(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Ac.set(n),o.uniformMatrix4fv(this.addr,!1,Ac),tn(e,n)}}function $m(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Zm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;o.uniform2iv(this.addr,t),tn(e,t)}}function Jm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;o.uniform3iv(this.addr,t),tn(e,t)}}function Km(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;o.uniform4iv(this.addr,t),tn(e,t)}}function jm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Qm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;o.uniform2uiv(this.addr,t),tn(e,t)}}function tg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;o.uniform3uiv(this.addr,t),tn(e,t)}}function eg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;o.uniform4uiv(this.addr,t),tn(e,t)}}function ng(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(bc.compareFunction=Ch,s=bc):s=jh,e.setTexture2D(t||s,i)}function ig(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||tu,i)}function sg(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||eu,i)}function og(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Qh,i)}function ag(o){switch(o){case 5126:return Gm;case 35664:return Hm;case 35665:return Wm;case 35666:return Vm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return $m;case 35667:case 35671:return Zm;case 35668:case 35672:return Jm;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Qm;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return og}}function rg(o,t){o.uniform1fv(this.addr,t)}function lg(o,t){const e=_s(t,this.size,2);o.uniform2fv(this.addr,e)}function cg(o,t){const e=_s(t,this.size,3);o.uniform3fv(this.addr,e)}function hg(o,t){const e=_s(t,this.size,4);o.uniform4fv(this.addr,e)}function ug(o,t){const e=_s(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function dg(o,t){const e=_s(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function fg(o,t){const e=_s(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function pg(o,t){o.uniform1iv(this.addr,t)}function mg(o,t){o.uniform2iv(this.addr,t)}function gg(o,t){o.uniform3iv(this.addr,t)}function vg(o,t){o.uniform4iv(this.addr,t)}function xg(o,t){o.uniform1uiv(this.addr,t)}function Mg(o,t){o.uniform2uiv(this.addr,t)}function wg(o,t){o.uniform3uiv(this.addr,t)}function yg(o,t){o.uniform4uiv(this.addr,t)}function Sg(o,t,e){const n=this.cache,i=t.length,s=ma(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||jh,s[a])}function _g(o,t,e){const n=this.cache,i=t.length,s=ma(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||tu,s[a])}function bg(o,t,e){const n=this.cache,i=t.length,s=ma(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||eu,s[a])}function Tg(o,t,e){const n=this.cache,i=t.length,s=ma(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Qh,s[a])}function Eg(o){switch(o){case 5126:return rg;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return Mg;case 36295:return wg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}}class Cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}}class Rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const r=i[s];r.setValue(t,e[r.id],n)}}}const Qa=/(\w+)(\])?(\[|\.)?/g;function Pc(o,t){o.seq.push(t),o.map[t.id]=t}function Pg(o,t,e){const n=o.name,i=n.length;for(Qa.lastIndex=0;;){const s=Qa.exec(n),a=Qa.lastIndex;let r=s[1];const c=s[2]==="]",l=s[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===i){Pc(e,l===void 0?new Ag(r,o,t):new Cg(r,o,t));break}else{let d=e.map[r];d===void 0&&(d=new Rg(r),Pc(e,d)),e=d}}}class jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Pg(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const r=e[s],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Lc(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const Lg=37297;let Dg=0;function Ig(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Dc=new Me;function Fg(o){Ce._getMatrix(Dc,Ce.workingColorSpace,o);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(o)){case ta:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Ic(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Ig(o.getShaderSource(t),a)}else return i}function kg(o,t){const e=Fg(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ng(o,t){let e;switch(t){case ku:e="Linear";break;case Nu:e="Reinhard";break;case Uu:e="Cineon";break;case gh:e="ACESFilmic";break;case Ou:e="AgX";break;case Bu:e="Neutral";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Oo=new P;function Ug(){Ce.getLuminanceCoefficients(Oo);const o=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function Og(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bg(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:o.getAttribLocation(t,a),locationSize:r}}return e}function Vs(o){return o!==""}function Fc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(o){return o.replace(Gg,Wg)}const Hg=new Map;function Wg(o,t){let e=_e[t];if(e===void 0){const n=Hg.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(o){return o.replace(Vg,Xg)}function Xg(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Uc(o){let t=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qg(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Yg(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $g(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function Zg(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Iu:t="ENVMAP_BLENDING_MIX";break;case Fu:t="ENVMAP_BLENDING_ADD";break}return t}function Jg(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Kg(o,t,e,n){const i=o.getContext(),s=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=qg(e),l=Yg(e),h=$g(e),d=Zg(e),p=Jg(e),u=zg(e),m=Og(s),v=i.createProgram();let g,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(g=[Uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[Uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?_e.tonemapping_pars_fragment:"",e.toneMapping!==gi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),a=tl(a),a=Fc(a,e),a=kc(a,e),r=tl(r),r=Fc(r,e),r=kc(r,e),a=Nc(a),r=Nc(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=M+g+a,x=M+f+r,b=Lc(i,i.VERTEX_SHADER,w),_=Lc(i,i.FRAGMENT_SHADER,x);i.attachShader(v,b),i.attachShader(v,_),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(C){if(o.debug.checkShaderErrors){const N=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(b).trim(),X=i.getShaderInfoLog(_).trim();let L=!0,z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(L=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,b,_);else{const ot=Ic(i,b,"vertex"),W=Ic(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+ot+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||X==="")&&(z=!1);z&&(C.diagnostics={runnable:L,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:X,prefix:f}})}i.deleteShader(b),i.deleteShader(_),T=new jo(i,v),S=Bg(i,v)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Lg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=_,this}let jg=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tv(t),e.set(t,n)),n}}class tv{constructor(t){this.id=jg++,this.code=t,this.usedTimes=0}}function ev(o,t,e,n,i,s,a){const r=new Lh,c=new Qg,l=new Set,h=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let u=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,y,C,N,k){const X=N.fog,L=k.geometry,z=S.isMeshStandardMaterial?N.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),W=ot&&ot.mapping===ha?ot.image.height:null,at=m[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=et!==void 0?et.length:0;let pt=0;L.morphAttributes.position!==void 0&&(pt=1),L.morphAttributes.normal!==void 0&&(pt=2),L.morphAttributes.color!==void 0&&(pt=3);let yt,V,K,st;if(at){const we=Gn[at];yt=we.vertexShader,V=we.fragmentShader}else yt=S.vertexShader,V=S.fragmentShader,c.update(S),K=c.getVertexShaderID(S),st=c.getFragmentShaderID(S);const H=o.getRenderTarget(),tt=o.state.buffers.depth.getReversed(),U=k.isInstancedMesh===!0,ct=k.isBatchedMesh===!0,_t=!!S.map,Pt=!!S.matcap,Ct=!!ot,I=!!S.aoMap,Zt=!!S.lightMap,Mt=!!S.bumpMap,xt=!!S.normalMap,ut=!!S.displacementMap,rt=!!S.emissiveMap,vt=!!S.metalnessMap,D=!!S.roughnessMap,A=S.anisotropy>0,nt=S.clearcoat>0,Q=S.dispersion>0,wt=S.iridescence>0,gt=S.sheen>0,Y=S.transmission>0,F=A&&!!S.anisotropyMap,q=nt&&!!S.clearcoatMap,ft=nt&&!!S.clearcoatNormalMap,B=nt&&!!S.clearcoatRoughnessMap,dt=wt&&!!S.iridescenceMap,bt=wt&&!!S.iridescenceThicknessMap,Nt=gt&&!!S.sheenColorMap,It=gt&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Yt=!!S.specularColorMap,le=!!S.specularIntensityMap,J=Y&&!!S.transmissionMap,zt=Y&&!!S.thicknessMap,St=!!S.gradientMap,Lt=!!S.alphaMap,Xt=S.alphaTest>0,qt=!!S.alphaHash,ie=!!S.extensions;let ke=gi;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ke=o.toneMapping);const Ge={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:yt,fragmentShader:V,defines:S.defines,customVertexShaderID:K,customFragmentShaderID:st,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:ct,batchingColor:ct&&k._colorsTexture!==null,instancing:U,instancingColor:U&&k.instanceColor!==null,instancingMorph:U&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?o.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:gs,alphaToCoverage:!!S.alphaToCoverage,map:_t,matcap:Pt,envMap:Ct,envMapMode:Ct&&ot.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Zt,bumpMap:Mt,normalMap:xt,displacementMap:p&&ut,emissiveMap:rt,normalMapObjectSpace:xt&&S.normalMapType===Vu,normalMapTangentSpace:xt&&S.normalMapType===Ah,metalnessMap:vt,roughnessMap:D,anisotropy:A,anisotropyMap:F,clearcoat:nt,clearcoatMap:q,clearcoatNormalMap:ft,clearcoatRoughnessMap:B,dispersion:Q,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:bt,sheen:gt,sheenColorMap:Nt,sheenRoughnessMap:It,specularMap:Gt,specularColorMap:Yt,specularIntensityMap:le,transmission:Y,transmissionMap:J,thicknessMap:zt,gradientMap:St,opaque:S.transparent===!1&&S.blending===hs&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Xt,alphaHash:qt,combine:S.combine,mapUv:_t&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:Zt&&v(S.lightMap.channel),bumpMapUv:Mt&&v(S.bumpMap.channel),normalMapUv:xt&&v(S.normalMap.channel),displacementMapUv:ut&&v(S.displacementMap.channel),emissiveMapUv:rt&&v(S.emissiveMap.channel),metalnessMapUv:vt&&v(S.metalnessMap.channel),roughnessMapUv:D&&v(S.roughnessMap.channel),anisotropyMapUv:F&&v(S.anisotropyMap.channel),clearcoatMapUv:q&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&v(S.sheenRoughnessMap.channel),specularMapUv:Gt&&v(S.specularMap.channel),specularColorMapUv:Yt&&v(S.specularColorMap.channel),specularIntensityMapUv:le&&v(S.specularIntensityMap.channel),transmissionMapUv:J&&v(S.transmissionMap.channel),thicknessMapUv:zt&&v(S.thicknessMap.channel),alphaMapUv:Lt&&v(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xt||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(_t||Lt),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:tt,skinning:k.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:o.shadowMap.enabled&&C.length>0,shadowMapType:o.shadowMap.type,toneMapping:ke,decodeVideoTexture:_t&&S.map.isVideoTexture===!0&&Ce.getTransfer(S.map.colorSpace)===ze,decodeVideoTextureEmissive:rt&&S.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(S.emissiveMap.colorSpace)===ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ie&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&S.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(y,S),w(y,S),y.push(o.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),S.push(r.mask)}function x(S){const y=m[S.type];let C;if(y){const N=Gn[y];C=Nd.clone(N.uniforms)}else C=S.uniforms;return C}function b(S,y){let C;for(let N=0,k=h.length;N<k;N++){const X=h[N];if(X.cacheKey===y){C=X,++C.usedTimes;break}}return C===void 0&&(C=new Kg(o,y,S,s),h.push(C)),C}function _(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:T}}function nv(){let o=new WeakMap;function t(a){return o.has(a)}function e(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function n(a){o.delete(a)}function i(a,r,c){o.get(a)[r]=c}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function iv(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function zc(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Oc(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,p,u,m,v,g){let f=o[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},o[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=v,f.group=g),t++,f}function r(d,p,u,m,v,g){const f=a(d,p,u,m,v,g);u.transmission>0?n.push(f):u.transparent===!0?i.push(f):e.push(f)}function c(d,p,u,m,v,g){const f=a(d,p,u,m,v,g);u.transmission>0?n.unshift(f):u.transparent===!0?i.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||iv),n.length>1&&n.sort(p||zc),i.length>1&&i.sort(p||zc)}function h(){for(let d=t,p=o.length;d<p;d++){const u=o[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:r,unshift:c,finish:h,sort:l}}function sv(){let o=new WeakMap;function t(n,i){const s=o.get(n);let a;return s===void 0?(a=new Oc,o.set(n,[a])):i>=s.length?(a=new Oc,s.push(a)):a=s[i],a}function e(){o=new WeakMap}return{get:t,dispose:e}}function ov(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new G};break;case"SpotLight":e={position:new P,direction:new P,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new G,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new G,groundColor:new G};break;case"RectAreaLight":e={color:new G,position:new P,halfWidth:new P,halfHeight:new P};break}return o[t.id]=e,e}}}function av(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let rv=0;function lv(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function cv(o){const t=new ov,e=av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,s=new re,a=new re;function r(l){let h=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,v=0,g=0,f=0,M=0,w=0,x=0,b=0,_=0,E=0;l.sort(lv);for(let S=0,y=l.length;S<y;S++){const C=l[S],N=C.color,k=C.intensity,X=C.distance,L=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*k,d+=N.g*k,p+=N.b*k;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],k);E++}else if(C.isDirectionalLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ot=C.shadow,W=e.get(C);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=L,n.directionalShadowMatrix[u]=C.shadow.matrix,M++}n.directional[u]=z,u++}else if(C.isSpotLight){const z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(N).multiplyScalar(k),z.distance=X,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[v]=z;const ot=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,ot.updateMatrices(C),C.castShadow&&_++),n.spotLightMatrix[v]=ot.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=L,x++}v++}else if(C.isRectAreaLight){const z=t.get(C);z.color.copy(N).multiplyScalar(k),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const ot=C.shadow,W=e.get(C);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,W.shadowCameraNear=ot.camera.near,W.shadowCameraFar=ot.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=z,m++}else if(C.isHemisphereLight){const z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(k),z.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[f]=z,f++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const T=n.hash;(T.directionalLength!==u||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==f||T.numDirectionalShadows!==M||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==b||T.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+b-_,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,T.directionalLength=u,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=f,T.numDirectionalShadows=M,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=b,T.numLightProbes=E,n.version=rv++)}function c(l,h){let d=0,p=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const w=l[f];if(w.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(w.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(w.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(w.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(w.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:r,setupView:c,state:n}}function Bc(o){const t=new cv(o),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:r,setupLightsView:c,pushLight:s,pushShadow:a}}function hv(o){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let r;return a===void 0?(r=new Bc(o),t.set(i,[r])):s>=a.length?(r=new Bc(o),a.push(r)):r=a[s],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function fv(o,t,e){let n=new gl;const i=new Bt,s=new Bt,a=new De,r=new Pf({depthPacking:Wu}),c=new Lf,l={},h=e.maxTextureSize,d={[oi]:mn,[mn]:oi,[Ne]:Ne},p=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const m=new Le;m.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let f=this.type;this.render=function(_,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;const S=o.getRenderTarget(),y=o.getActiveCubeFace(),C=o.getActiveMipmapLevel(),N=o.state;N.setBlending(mi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=f!==ni&&this.type===ni,X=f===ni&&this.type!==ni;for(let L=0,z=_.length;L<z;L++){const ot=_[L],W=ot.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const at=W.getFrameExtents();if(i.multiply(at),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/at.x),i.x=s.x*at.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/at.y),i.y=s.y*at.y,W.mapSize.y=s.y)),W.map===null||k===!0||X===!0){const $=this.type!==ni?{minFilter:Sn,magFilter:Sn}:{};W.map!==null&&W.map.dispose(),W.map=new vi(i.x,i.y,$),W.map.texture.name=ot.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const et=W.getViewportCount();for(let $=0;$<et;$++){const pt=W.getViewport($);a.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),N.viewport(a),W.updateMatrices(ot,$),n=W.getFrustum(),x(E,T,W.camera,ot,this.type)}W.isPointLightShadow!==!0&&this.type===ni&&M(W,T),W.needsUpdate=!1}f=this.type,g.needsUpdate=!1,o.setRenderTarget(S,y,C)};function M(_,E){const T=t.update(v);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new vi(i.x,i.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,o.setRenderTarget(_.mapPass),o.clear(),o.renderBufferDirect(E,null,T,p,v,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,o.setRenderTarget(_.map),o.clear(),o.renderBufferDirect(E,null,T,u,v,null)}function w(_,E,T,S){let y=null;const C=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)y=C;else if(y=T.isPointLight===!0?c:r,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=y.uuid,k=E.uuid;let X=l[N];X===void 0&&(X={},l[N]=X);let L=X[k];L===void 0&&(L=y.clone(),X[k]=L,E.addEventListener("dispose",b)),y=L}if(y.visible=E.visible,y.wireframe=E.wireframe,S===ni?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=o.properties.get(y);N.light=T}return y}function x(_,E,T,S,y){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&y===ni)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);const k=t.update(_),X=_.material;if(Array.isArray(X)){const L=k.groups;for(let z=0,ot=L.length;z<ot;z++){const W=L[z],at=X[W.materialIndex];if(at&&at.visible){const et=w(_,at,S,y);_.onBeforeShadow(o,_,E,T,k,et,W),o.renderBufferDirect(T,null,k,et,_,W),_.onAfterShadow(o,_,E,T,k,et,W)}}}else if(X.visible){const L=w(_,X,S,y);_.onBeforeShadow(o,_,E,T,k,L,null),o.renderBufferDirect(T,null,k,L,_,null),_.onAfterShadow(o,_,E,T,k,L,null)}}const N=_.children;for(let k=0,X=N.length;k<X;k++)x(N[k],E,T,S,y)}function b(_){_.target.removeEventListener("dispose",b);for(const T in l){const S=l[T],y=_.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const pv={[fr]:pr,[mr]:xr,[gr]:Mr,[fs]:vr,[pr]:fr,[xr]:mr,[Mr]:gr,[vr]:fs};function mv(o,t){function e(){let J=!1;const zt=new De;let St=null;const Lt=new De(0,0,0,0);return{setMask:function(Xt){St!==Xt&&!J&&(o.colorMask(Xt,Xt,Xt,Xt),St=Xt)},setLocked:function(Xt){J=Xt},setClear:function(Xt,qt,ie,ke,Ge){Ge===!0&&(Xt*=ke,qt*=ke,ie*=ke),zt.set(Xt,qt,ie,ke),Lt.equals(zt)===!1&&(o.clearColor(Xt,qt,ie,ke),Lt.copy(zt))},reset:function(){J=!1,St=null,Lt.set(-1,0,0,0)}}}function n(){let J=!1,zt=!1,St=null,Lt=null,Xt=null;return{setReversed:function(qt){if(zt!==qt){const ie=t.get("EXT_clip_control");qt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),zt=qt;const ke=Xt;Xt=null,this.setClear(ke)}},getReversed:function(){return zt},setTest:function(qt){qt?H(o.DEPTH_TEST):tt(o.DEPTH_TEST)},setMask:function(qt){St!==qt&&!J&&(o.depthMask(qt),St=qt)},setFunc:function(qt){if(zt&&(qt=pv[qt]),Lt!==qt){switch(qt){case fr:o.depthFunc(o.NEVER);break;case pr:o.depthFunc(o.ALWAYS);break;case mr:o.depthFunc(o.LESS);break;case fs:o.depthFunc(o.LEQUAL);break;case gr:o.depthFunc(o.EQUAL);break;case vr:o.depthFunc(o.GEQUAL);break;case xr:o.depthFunc(o.GREATER);break;case Mr:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Lt=qt}},setLocked:function(qt){J=qt},setClear:function(qt){Xt!==qt&&(zt&&(qt=1-qt),o.clearDepth(qt),Xt=qt)},reset:function(){J=!1,St=null,Lt=null,Xt=null,zt=!1}}}function i(){let J=!1,zt=null,St=null,Lt=null,Xt=null,qt=null,ie=null,ke=null,Ge=null;return{setTest:function(we){J||(we?H(o.STENCIL_TEST):tt(o.STENCIL_TEST))},setMask:function(we){zt!==we&&!J&&(o.stencilMask(we),zt=we)},setFunc:function(we,Ze,rn){(St!==we||Lt!==Ze||Xt!==rn)&&(o.stencilFunc(we,Ze,rn),St=we,Lt=Ze,Xt=rn)},setOp:function(we,Ze,rn){(qt!==we||ie!==Ze||ke!==rn)&&(o.stencilOp(we,Ze,rn),qt=we,ie=Ze,ke=rn)},setLocked:function(we){J=we},setClear:function(we){Ge!==we&&(o.clearStencil(we),Ge=we)},reset:function(){J=!1,zt=null,St=null,Lt=null,Xt=null,qt=null,ie=null,ke=null,Ge=null}}}const s=new e,a=new n,r=new i,c=new WeakMap,l=new WeakMap;let h={},d={},p=new WeakMap,u=[],m=null,v=!1,g=null,f=null,M=null,w=null,x=null,b=null,_=null,E=new G(0,0,0),T=0,S=!1,y=null,C=null,N=null,k=null,X=null;const L=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ot=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=ot>=1):W.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=ot>=2);let at=null,et={};const $=o.getParameter(o.SCISSOR_BOX),pt=o.getParameter(o.VIEWPORT),yt=new De().fromArray($),V=new De().fromArray(pt);function K(J,zt,St,Lt){const Xt=new Uint8Array(4),qt=o.createTexture();o.bindTexture(J,qt),o.texParameteri(J,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(J,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ie=0;ie<St;ie++)J===o.TEXTURE_3D||J===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,Lt,0,o.RGBA,o.UNSIGNED_BYTE,Xt):o.texImage2D(zt+ie,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Xt);return qt}const st={};st[o.TEXTURE_2D]=K(o.TEXTURE_2D,o.TEXTURE_2D,1),st[o.TEXTURE_CUBE_MAP]=K(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[o.TEXTURE_2D_ARRAY]=K(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),st[o.TEXTURE_3D]=K(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),H(o.DEPTH_TEST),a.setFunc(fs),Mt(!1),xt(Rl),H(o.CULL_FACE),I(mi);function H(J){h[J]!==!0&&(o.enable(J),h[J]=!0)}function tt(J){h[J]!==!1&&(o.disable(J),h[J]=!1)}function U(J,zt){return d[J]!==zt?(o.bindFramebuffer(J,zt),d[J]=zt,J===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=zt),J===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function ct(J,zt){let St=u,Lt=!1;if(J){St=p.get(zt),St===void 0&&(St=[],p.set(zt,St));const Xt=J.textures;if(St.length!==Xt.length||St[0]!==o.COLOR_ATTACHMENT0){for(let qt=0,ie=Xt.length;qt<ie;qt++)St[qt]=o.COLOR_ATTACHMENT0+qt;St.length=Xt.length,Lt=!0}}else St[0]!==o.BACK&&(St[0]=o.BACK,Lt=!0);Lt&&o.drawBuffers(St)}function _t(J){return m!==J?(o.useProgram(J),m=J,!0):!1}const Pt={[Ai]:o.FUNC_ADD,[gu]:o.FUNC_SUBTRACT,[vu]:o.FUNC_REVERSE_SUBTRACT};Pt[xu]=o.MIN,Pt[Mu]=o.MAX;const Ct={[wu]:o.ZERO,[yu]:o.ONE,[Su]:o.SRC_COLOR,[ur]:o.SRC_ALPHA,[Cu]:o.SRC_ALPHA_SATURATE,[Eu]:o.DST_COLOR,[bu]:o.DST_ALPHA,[_u]:o.ONE_MINUS_SRC_COLOR,[dr]:o.ONE_MINUS_SRC_ALPHA,[Au]:o.ONE_MINUS_DST_COLOR,[Tu]:o.ONE_MINUS_DST_ALPHA,[Ru]:o.CONSTANT_COLOR,[Pu]:o.ONE_MINUS_CONSTANT_COLOR,[Lu]:o.CONSTANT_ALPHA,[Du]:o.ONE_MINUS_CONSTANT_ALPHA};function I(J,zt,St,Lt,Xt,qt,ie,ke,Ge,we){if(J===mi){v===!0&&(tt(o.BLEND),v=!1);return}if(v===!1&&(H(o.BLEND),v=!0),J!==mu){if(J!==g||we!==S){if((f!==Ai||x!==Ai)&&(o.blendEquation(o.FUNC_ADD),f=Ai,x=Ai),we)switch(J){case hs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Un:o.blendFunc(o.ONE,o.ONE);break;case Pl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ll:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case hs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Un:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Pl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ll:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}M=null,w=null,b=null,_=null,E.set(0,0,0),T=0,g=J,S=we}return}Xt=Xt||zt,qt=qt||St,ie=ie||Lt,(zt!==f||Xt!==x)&&(o.blendEquationSeparate(Pt[zt],Pt[Xt]),f=zt,x=Xt),(St!==M||Lt!==w||qt!==b||ie!==_)&&(o.blendFuncSeparate(Ct[St],Ct[Lt],Ct[qt],Ct[ie]),M=St,w=Lt,b=qt,_=ie),(ke.equals(E)===!1||Ge!==T)&&(o.blendColor(ke.r,ke.g,ke.b,Ge),E.copy(ke),T=Ge),g=J,S=!1}function Zt(J,zt){J.side===Ne?tt(o.CULL_FACE):H(o.CULL_FACE);let St=J.side===mn;zt&&(St=!St),Mt(St),J.blending===hs&&J.transparent===!1?I(mi):I(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),s.setMask(J.colorWrite);const Lt=J.stencilWrite;r.setTest(Lt),Lt&&(r.setMask(J.stencilWriteMask),r.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),r.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),rt(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?H(o.SAMPLE_ALPHA_TO_COVERAGE):tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(J){y!==J&&(J?o.frontFace(o.CW):o.frontFace(o.CCW),y=J)}function xt(J){J!==du?(H(o.CULL_FACE),J!==C&&(J===Rl?o.cullFace(o.BACK):J===fu?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):tt(o.CULL_FACE),C=J}function ut(J){J!==N&&(z&&o.lineWidth(J),N=J)}function rt(J,zt,St){J?(H(o.POLYGON_OFFSET_FILL),(k!==zt||X!==St)&&(o.polygonOffset(zt,St),k=zt,X=St)):tt(o.POLYGON_OFFSET_FILL)}function vt(J){J?H(o.SCISSOR_TEST):tt(o.SCISSOR_TEST)}function D(J){J===void 0&&(J=o.TEXTURE0+L-1),at!==J&&(o.activeTexture(J),at=J)}function A(J,zt,St){St===void 0&&(at===null?St=o.TEXTURE0+L-1:St=at);let Lt=et[St];Lt===void 0&&(Lt={type:void 0,texture:void 0},et[St]=Lt),(Lt.type!==J||Lt.texture!==zt)&&(at!==St&&(o.activeTexture(St),at=St),o.bindTexture(J,zt||st[J]),Lt.type=J,Lt.texture=zt)}function nt(){const J=et[at];J!==void 0&&J.type!==void 0&&(o.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Q(){try{o.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function wt(){try{o.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function gt(){try{o.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Y(){try{o.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function F(){try{o.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function q(){try{o.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ft(){try{o.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function B(){try{o.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function dt(){try{o.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function bt(){try{o.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Nt(J){yt.equals(J)===!1&&(o.scissor(J.x,J.y,J.z,J.w),yt.copy(J))}function It(J){V.equals(J)===!1&&(o.viewport(J.x,J.y,J.z,J.w),V.copy(J))}function Gt(J,zt){let St=l.get(zt);St===void 0&&(St=new WeakMap,l.set(zt,St));let Lt=St.get(J);Lt===void 0&&(Lt=o.getUniformBlockIndex(zt,J.name),St.set(J,Lt))}function Yt(J,zt){const Lt=l.get(zt).get(J);c.get(zt)!==Lt&&(o.uniformBlockBinding(zt,Lt,J.__bindingPointIndex),c.set(zt,Lt))}function le(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},at=null,et={},d={},p=new WeakMap,u=[],m=null,v=!1,g=null,f=null,M=null,w=null,x=null,b=null,_=null,E=new G(0,0,0),T=0,S=!1,y=null,C=null,N=null,k=null,X=null,yt.set(0,0,o.canvas.width,o.canvas.height),V.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:H,disable:tt,bindFramebuffer:U,drawBuffers:ct,useProgram:_t,setBlending:I,setMaterial:Zt,setFlipSided:Mt,setCullFace:xt,setLineWidth:ut,setPolygonOffset:rt,setScissorTest:vt,activeTexture:D,bindTexture:A,unbindTexture:nt,compressedTexImage2D:Q,compressedTexImage3D:wt,texImage2D:dt,texImage3D:bt,updateUBOMapping:Gt,uniformBlockBinding:Yt,texStorage2D:ft,texStorage3D:B,texSubImage2D:gt,texSubImage3D:Y,compressedTexSubImage2D:F,compressedTexSubImage3D:q,scissor:Nt,viewport:It,reset:le}}function gv(o,t,e,n,i,s,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,h=new WeakMap;let d;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return u?new OffscreenCanvas(D,A):eo("canvas")}function v(D,A,nt){let Q=1;const wt=vt(D);if((wt.width>nt||wt.height>nt)&&(Q=nt/Math.max(wt.width,wt.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const gt=Math.floor(Q*wt.width),Y=Math.floor(Q*wt.height);d===void 0&&(d=m(gt,Y));const F=A?m(gt,Y):d;return F.width=gt,F.height=Y,F.getContext("2d").drawImage(D,0,0,gt,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+gt+"x"+Y+")."),F}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),D;return D}function g(D){return D.generateMipmaps}function f(D){o.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(D,A,nt,Q,wt=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let gt=A;if(A===o.RED&&(nt===o.FLOAT&&(gt=o.R32F),nt===o.HALF_FLOAT&&(gt=o.R16F),nt===o.UNSIGNED_BYTE&&(gt=o.R8)),A===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.R8UI),nt===o.UNSIGNED_SHORT&&(gt=o.R16UI),nt===o.UNSIGNED_INT&&(gt=o.R32UI),nt===o.BYTE&&(gt=o.R8I),nt===o.SHORT&&(gt=o.R16I),nt===o.INT&&(gt=o.R32I)),A===o.RG&&(nt===o.FLOAT&&(gt=o.RG32F),nt===o.HALF_FLOAT&&(gt=o.RG16F),nt===o.UNSIGNED_BYTE&&(gt=o.RG8)),A===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),nt===o.UNSIGNED_INT&&(gt=o.RG32UI),nt===o.BYTE&&(gt=o.RG8I),nt===o.SHORT&&(gt=o.RG16I),nt===o.INT&&(gt=o.RG32I)),A===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),nt===o.UNSIGNED_INT&&(gt=o.RGB32UI),nt===o.BYTE&&(gt=o.RGB8I),nt===o.SHORT&&(gt=o.RGB16I),nt===o.INT&&(gt=o.RGB32I)),A===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),nt===o.BYTE&&(gt=o.RGBA8I),nt===o.SHORT&&(gt=o.RGBA16I),nt===o.INT&&(gt=o.RGBA32I)),A===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),A===o.RGBA){const Y=wt?ta:Ce.getTransfer(Q);nt===o.FLOAT&&(gt=o.RGBA32F),nt===o.HALF_FLOAT&&(gt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(gt=Y===ze?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function x(D,A){let nt;return D?A===null||A===Di||A===js?nt=o.DEPTH24_STENCIL8:A===Wn?nt=o.DEPTH32F_STENCIL8:A===Ks&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Di||A===js?nt=o.DEPTH_COMPONENT24:A===Wn?nt=o.DEPTH_COMPONENT32F:A===Ks&&(nt=o.DEPTH_COMPONENT16),nt}function b(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Sn&&D.minFilter!==wn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function _(D){const A=D.target;A.removeEventListener("dispose",_),T(A),A.isVideoTexture&&h.delete(A)}function E(D){const A=D.target;A.removeEventListener("dispose",E),y(A)}function T(D){const A=n.get(D);if(A.__webglInit===void 0)return;const nt=D.source,Q=p.get(nt);if(Q){const wt=Q[A.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&S(D),Object.keys(Q).length===0&&p.delete(nt)}n.remove(D)}function S(D){const A=n.get(D);o.deleteTexture(A.__webglTexture);const nt=D.source,Q=p.get(nt);delete Q[A.__cacheKey],a.memory.textures--}function y(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let wt=0;wt<A.__webglFramebuffer[Q].length;wt++)o.deleteFramebuffer(A.__webglFramebuffer[Q][wt]);else o.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)o.deleteFramebuffer(A.__webglFramebuffer[Q]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=D.textures;for(let Q=0,wt=nt.length;Q<wt;Q++){const gt=n.get(nt[Q]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(D)}let C=0;function N(){C=0}function k(){const D=C;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),C+=1,D}function X(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function L(D,A){const nt=n.get(D);if(D.isVideoTexture&&ut(D),D.isRenderTargetTexture===!1&&D.version>0&&nt.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(nt,D,A);return}}e.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+A)}function z(D,A){const nt=n.get(D);if(D.version>0&&nt.__version!==D.version){V(nt,D,A);return}e.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+A)}function ot(D,A){const nt=n.get(D);if(D.version>0&&nt.__version!==D.version){V(nt,D,A);return}e.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+A)}function W(D,A){const nt=n.get(D);if(D.version>0&&nt.__version!==D.version){K(nt,D,A);return}e.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+A)}const at={[Ri]:o.REPEAT,[Pi]:o.CLAMP_TO_EDGE,[Sr]:o.MIRRORED_REPEAT},et={[Sn]:o.NEAREST,[Gu]:o.NEAREST_MIPMAP_NEAREST,[ro]:o.NEAREST_MIPMAP_LINEAR,[wn]:o.LINEAR,[Ma]:o.LINEAR_MIPMAP_NEAREST,[pi]:o.LINEAR_MIPMAP_LINEAR},$={[Xu]:o.NEVER,[Ku]:o.ALWAYS,[qu]:o.LESS,[Ch]:o.LEQUAL,[Yu]:o.EQUAL,[Ju]:o.GEQUAL,[$u]:o.GREATER,[Zu]:o.NOTEQUAL};function pt(D,A){if(A.type===Wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===wn||A.magFilter===Ma||A.magFilter===ro||A.magFilter===pi||A.minFilter===wn||A.minFilter===Ma||A.minFilter===ro||A.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,at[A.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,at[A.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,at[A.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,et[A.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,et[A.minFilter]),A.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,$[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==ro&&A.minFilter!==pi||A.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");o.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function yt(D,A){let nt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",_));const Q=A.source;let wt=p.get(Q);wt===void 0&&(wt={},p.set(Q,wt));const gt=X(A);if(gt!==D.__cacheKey){wt[gt]===void 0&&(wt[gt]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),wt[gt].usedTimes++;const Y=wt[D.__cacheKey];Y!==void 0&&(wt[D.__cacheKey].usedTimes--,Y.usedTimes===0&&S(A)),D.__cacheKey=gt,D.__webglTexture=wt[gt].texture}return nt}function V(D,A,nt){let Q=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=o.TEXTURE_3D);const wt=yt(D,A),gt=A.source;e.bindTexture(Q,D.__webglTexture,o.TEXTURE0+nt);const Y=n.get(gt);if(gt.version!==Y.__version||wt===!0){e.activeTexture(o.TEXTURE0+nt);const F=Ce.getPrimaries(Ce.workingColorSpace),q=A.colorSpace===Hn?null:Ce.getPrimaries(A.colorSpace),ft=A.colorSpace===Hn||F===q?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let B=v(A.image,!1,i.maxTextureSize);B=rt(A,B);const dt=s.convert(A.format,A.colorSpace),bt=s.convert(A.type);let Nt=w(A.internalFormat,dt,bt,A.colorSpace,A.isVideoTexture);pt(Q,A);let It;const Gt=A.mipmaps,Yt=A.isVideoTexture!==!0,le=Y.__version===void 0||wt===!0,J=gt.dataReady,zt=b(A,B);if(A.isDepthTexture)Nt=x(A.format===to,A.type),le&&(Yt?e.texStorage2D(o.TEXTURE_2D,1,Nt,B.width,B.height):e.texImage2D(o.TEXTURE_2D,0,Nt,B.width,B.height,0,dt,bt,null));else if(A.isDataTexture)if(Gt.length>0){Yt&&le&&e.texStorage2D(o.TEXTURE_2D,zt,Nt,Gt[0].width,Gt[0].height);for(let St=0,Lt=Gt.length;St<Lt;St++)It=Gt[St],Yt?J&&e.texSubImage2D(o.TEXTURE_2D,St,0,0,It.width,It.height,dt,bt,It.data):e.texImage2D(o.TEXTURE_2D,St,Nt,It.width,It.height,0,dt,bt,It.data);A.generateMipmaps=!1}else Yt?(le&&e.texStorage2D(o.TEXTURE_2D,zt,Nt,B.width,B.height),J&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,B.width,B.height,dt,bt,B.data)):e.texImage2D(o.TEXTURE_2D,0,Nt,B.width,B.height,0,dt,bt,B.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Yt&&le&&e.texStorage3D(o.TEXTURE_2D_ARRAY,zt,Nt,Gt[0].width,Gt[0].height,B.depth);for(let St=0,Lt=Gt.length;St<Lt;St++)if(It=Gt[St],A.format!==Nn)if(dt!==null)if(Yt){if(J)if(A.layerUpdates.size>0){const Xt=gc(It.width,It.height,A.format,A.type);for(const qt of A.layerUpdates){const ie=It.data.subarray(qt*Xt/It.data.BYTES_PER_ELEMENT,(qt+1)*Xt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,qt,It.width,It.height,1,dt,ie)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,0,It.width,It.height,B.depth,dt,It.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,St,Nt,It.width,It.height,B.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?J&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,0,It.width,It.height,B.depth,dt,bt,It.data):e.texImage3D(o.TEXTURE_2D_ARRAY,St,Nt,It.width,It.height,B.depth,0,dt,bt,It.data)}else{Yt&&le&&e.texStorage2D(o.TEXTURE_2D,zt,Nt,Gt[0].width,Gt[0].height);for(let St=0,Lt=Gt.length;St<Lt;St++)It=Gt[St],A.format!==Nn?dt!==null?Yt?J&&e.compressedTexSubImage2D(o.TEXTURE_2D,St,0,0,It.width,It.height,dt,It.data):e.compressedTexImage2D(o.TEXTURE_2D,St,Nt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?J&&e.texSubImage2D(o.TEXTURE_2D,St,0,0,It.width,It.height,dt,bt,It.data):e.texImage2D(o.TEXTURE_2D,St,Nt,It.width,It.height,0,dt,bt,It.data)}else if(A.isDataArrayTexture)if(Yt){if(le&&e.texStorage3D(o.TEXTURE_2D_ARRAY,zt,Nt,B.width,B.height,B.depth),J)if(A.layerUpdates.size>0){const St=gc(B.width,B.height,A.format,A.type);for(const Lt of A.layerUpdates){const Xt=B.data.subarray(Lt*St/B.data.BYTES_PER_ELEMENT,(Lt+1)*St/B.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Lt,B.width,B.height,1,dt,bt,Xt)}A.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,dt,bt,B.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Nt,B.width,B.height,B.depth,0,dt,bt,B.data);else if(A.isData3DTexture)Yt?(le&&e.texStorage3D(o.TEXTURE_3D,zt,Nt,B.width,B.height,B.depth),J&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,dt,bt,B.data)):e.texImage3D(o.TEXTURE_3D,0,Nt,B.width,B.height,B.depth,0,dt,bt,B.data);else if(A.isFramebufferTexture){if(le)if(Yt)e.texStorage2D(o.TEXTURE_2D,zt,Nt,B.width,B.height);else{let St=B.width,Lt=B.height;for(let Xt=0;Xt<zt;Xt++)e.texImage2D(o.TEXTURE_2D,Xt,Nt,St,Lt,0,dt,bt,null),St>>=1,Lt>>=1}}else if(Gt.length>0){if(Yt&&le){const St=vt(Gt[0]);e.texStorage2D(o.TEXTURE_2D,zt,Nt,St.width,St.height)}for(let St=0,Lt=Gt.length;St<Lt;St++)It=Gt[St],Yt?J&&e.texSubImage2D(o.TEXTURE_2D,St,0,0,dt,bt,It):e.texImage2D(o.TEXTURE_2D,St,Nt,dt,bt,It);A.generateMipmaps=!1}else if(Yt){if(le){const St=vt(B);e.texStorage2D(o.TEXTURE_2D,zt,Nt,St.width,St.height)}J&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,dt,bt,B)}else e.texImage2D(o.TEXTURE_2D,0,Nt,dt,bt,B);g(A)&&f(Q),Y.__version=gt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function K(D,A,nt){if(A.image.length!==6)return;const Q=yt(D,A),wt=A.source;e.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+nt);const gt=n.get(wt);if(wt.version!==gt.__version||Q===!0){e.activeTexture(o.TEXTURE0+nt);const Y=Ce.getPrimaries(Ce.workingColorSpace),F=A.colorSpace===Hn?null:Ce.getPrimaries(A.colorSpace),q=A.colorSpace===Hn||Y===F?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const ft=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,dt=[];for(let Lt=0;Lt<6;Lt++)!ft&&!B?dt[Lt]=v(A.image[Lt],!0,i.maxCubemapSize):dt[Lt]=B?A.image[Lt].image:A.image[Lt],dt[Lt]=rt(A,dt[Lt]);const bt=dt[0],Nt=s.convert(A.format,A.colorSpace),It=s.convert(A.type),Gt=w(A.internalFormat,Nt,It,A.colorSpace),Yt=A.isVideoTexture!==!0,le=gt.__version===void 0||Q===!0,J=wt.dataReady;let zt=b(A,bt);pt(o.TEXTURE_CUBE_MAP,A);let St;if(ft){Yt&&le&&e.texStorage2D(o.TEXTURE_CUBE_MAP,zt,Gt,bt.width,bt.height);for(let Lt=0;Lt<6;Lt++){St=dt[Lt].mipmaps;for(let Xt=0;Xt<St.length;Xt++){const qt=St[Xt];A.format!==Nn?Nt!==null?Yt?J&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,0,0,qt.width,qt.height,Nt,qt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,Gt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?J&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,0,0,qt.width,qt.height,Nt,It,qt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,Gt,qt.width,qt.height,0,Nt,It,qt.data)}}}else{if(St=A.mipmaps,Yt&&le){St.length>0&&zt++;const Lt=vt(dt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,zt,Gt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(B){Yt?J&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,dt[Lt].width,dt[Lt].height,Nt,It,dt[Lt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Gt,dt[Lt].width,dt[Lt].height,0,Nt,It,dt[Lt].data);for(let Xt=0;Xt<St.length;Xt++){const ie=St[Xt].image[Lt].image;Yt?J&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,0,0,ie.width,ie.height,Nt,It,ie.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,Gt,ie.width,ie.height,0,Nt,It,ie.data)}}else{Yt?J&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Nt,It,dt[Lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Gt,Nt,It,dt[Lt]);for(let Xt=0;Xt<St.length;Xt++){const qt=St[Xt];Yt?J&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,0,0,Nt,It,qt.image[Lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,Gt,Nt,It,qt.image[Lt])}}}g(A)&&f(o.TEXTURE_CUBE_MAP),gt.__version=wt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function st(D,A,nt,Q,wt,gt){const Y=s.convert(nt.format,nt.colorSpace),F=s.convert(nt.type),q=w(nt.internalFormat,Y,F,nt.colorSpace),ft=n.get(A),B=n.get(nt);if(B.__renderTarget=A,!ft.__hasExternalTextures){const dt=Math.max(1,A.width>>gt),bt=Math.max(1,A.height>>gt);wt===o.TEXTURE_3D||wt===o.TEXTURE_2D_ARRAY?e.texImage3D(wt,gt,q,dt,bt,A.depth,0,Y,F,null):e.texImage2D(wt,gt,q,dt,bt,0,Y,F,null)}e.bindFramebuffer(o.FRAMEBUFFER,D),xt(A)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Q,wt,B.__webglTexture,0,Mt(A)):(wt===o.TEXTURE_2D||wt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Q,wt,B.__webglTexture,gt),e.bindFramebuffer(o.FRAMEBUFFER,null)}function H(D,A,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,D),A.depthBuffer){const Q=A.depthTexture,wt=Q&&Q.isDepthTexture?Q.type:null,gt=x(A.stencilBuffer,wt),Y=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,F=Mt(A);xt(A)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,F,gt,A.width,A.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,F,gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Y,o.RENDERBUFFER,D)}else{const Q=A.textures;for(let wt=0;wt<Q.length;wt++){const gt=Q[wt],Y=s.convert(gt.format,gt.colorSpace),F=s.convert(gt.type),q=w(gt.internalFormat,Y,F,gt.colorSpace),ft=Mt(A);nt&&xt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ft,q,A.width,A.height):xt(A)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ft,q,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,q,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function tt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(A.depthTexture);Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);const wt=Q.__webglTexture,gt=Mt(A);if(A.depthTexture.format===Qs)xt(A)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,wt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,wt,0);else if(A.depthTexture.format===to)xt(A)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,wt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function U(D){const A=n.get(D),nt=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){const wt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",wt)};Q.addEventListener("dispose",wt),A.__depthDisposeCallback=wt}A.__boundDepthTexture=Q}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");tt(A.__webglFramebuffer,D)}else if(nt){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=o.createRenderbuffer(),H(A.__webglDepthbuffer[Q],D,!1);else{const wt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[Q];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,wt,o.RENDERBUFFER,gt)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),H(A.__webglDepthbuffer,D,!1);else{const Q=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,wt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(D,A,nt){const Q=n.get(D);A!==void 0&&st(Q.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&U(D)}function _t(D){const A=D.texture,nt=n.get(D),Q=n.get(A);D.addEventListener("dispose",E);const wt=D.textures,gt=D.isWebGLCubeRenderTarget===!0,Y=wt.length>1;if(Y||(Q.__webglTexture===void 0&&(Q.__webglTexture=o.createTexture()),Q.__version=A.version,a.memory.textures++),gt){nt.__webglFramebuffer=[];for(let F=0;F<6;F++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[F]=[];for(let q=0;q<A.mipmaps.length;q++)nt.__webglFramebuffer[F][q]=o.createFramebuffer()}else nt.__webglFramebuffer[F]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let F=0;F<A.mipmaps.length;F++)nt.__webglFramebuffer[F]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Y)for(let F=0,q=wt.length;F<q;F++){const ft=n.get(wt[F]);ft.__webglTexture===void 0&&(ft.__webglTexture=o.createTexture(),a.memory.textures++)}if(D.samples>0&&xt(D)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let F=0;F<wt.length;F++){const q=wt[F];nt.__webglColorRenderbuffer[F]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[F]);const ft=s.convert(q.format,q.colorSpace),B=s.convert(q.type),dt=w(q.internalFormat,ft,B,q.colorSpace,D.isXRRenderTarget===!0),bt=Mt(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,bt,dt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+F,o.RENDERBUFFER,nt.__webglColorRenderbuffer[F])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),H(nt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){e.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture),pt(o.TEXTURE_CUBE_MAP,A);for(let F=0;F<6;F++)if(A.mipmaps&&A.mipmaps.length>0)for(let q=0;q<A.mipmaps.length;q++)st(nt.__webglFramebuffer[F][q],D,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+F,q);else st(nt.__webglFramebuffer[F],D,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);g(A)&&f(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let F=0,q=wt.length;F<q;F++){const ft=wt[F],B=n.get(ft);e.bindTexture(o.TEXTURE_2D,B.__webglTexture),pt(o.TEXTURE_2D,ft),st(nt.__webglFramebuffer,D,ft,o.COLOR_ATTACHMENT0+F,o.TEXTURE_2D,0),g(ft)&&f(o.TEXTURE_2D)}e.unbindTexture()}else{let F=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(F,Q.__webglTexture),pt(F,A),A.mipmaps&&A.mipmaps.length>0)for(let q=0;q<A.mipmaps.length;q++)st(nt.__webglFramebuffer[q],D,A,o.COLOR_ATTACHMENT0,F,q);else st(nt.__webglFramebuffer,D,A,o.COLOR_ATTACHMENT0,F,0);g(A)&&f(F),e.unbindTexture()}D.depthBuffer&&U(D)}function Pt(D){const A=D.textures;for(let nt=0,Q=A.length;nt<Q;nt++){const wt=A[nt];if(g(wt)){const gt=M(D),Y=n.get(wt).__webglTexture;e.bindTexture(gt,Y),f(gt),e.unbindTexture()}}}const Ct=[],I=[];function Zt(D){if(D.samples>0){if(xt(D)===!1){const A=D.textures,nt=D.width,Q=D.height;let wt=o.COLOR_BUFFER_BIT;const gt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Y=n.get(D),F=A.length>1;if(F)for(let q=0;q<A.length;q++)e.bindFramebuffer(o.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+q,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Y.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+q,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let q=0;q<A.length;q++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(wt|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(wt|=o.STENCIL_BUFFER_BIT)),F){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Y.__webglColorRenderbuffer[q]);const ft=n.get(A[q]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ft,0)}o.blitFramebuffer(0,0,nt,Q,0,0,nt,Q,wt,o.NEAREST),c===!0&&(Ct.length=0,I.length=0,Ct.push(o.COLOR_ATTACHMENT0+q),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ct.push(gt),I.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,I)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),F)for(let q=0;q<A.length;q++){e.bindFramebuffer(o.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+q,o.RENDERBUFFER,Y.__webglColorRenderbuffer[q]);const ft=n.get(A[q]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Y.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+q,o.TEXTURE_2D,ft,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const A=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function Mt(D){return Math.min(i.maxSamples,D.samples)}function xt(D){const A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ut(D){const A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function rt(D,A){const nt=D.colorSpace,Q=D.format,wt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||nt!==gs&&nt!==Hn&&(Ce.getTransfer(nt)===ze?(Q!==Nn||wt!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=ot,this.setTextureCube=W,this.rebindTextures=ct,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=st,this.useMultisampledRTT=xt}function vv(o,t){function e(n,i=Hn){let s;const a=Ce.getTransfer(i);if(n===Xn)return o.UNSIGNED_BYTE;if(n===al)return o.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return o.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return o.BYTE;if(n===Mh)return o.SHORT;if(n===Ks)return o.UNSIGNED_SHORT;if(n===ol)return o.INT;if(n===Di)return o.UNSIGNED_INT;if(n===Wn)return o.FLOAT;if(n===ys)return o.HALF_FLOAT;if(n===yh)return o.ALPHA;if(n===Sh)return o.RGB;if(n===Nn)return o.RGBA;if(n===_h)return o.LUMINANCE;if(n===bh)return o.LUMINANCE_ALPHA;if(n===Qs)return o.DEPTH_COMPONENT;if(n===to)return o.DEPTH_STENCIL;if(n===ll)return o.RED;if(n===cl)return o.RED_INTEGER;if(n===Th)return o.RG;if(n===hl)return o.RG_INTEGER;if(n===ul)return o.RGBA_INTEGER;if(n===qo||n===Yo||n===$o||n===Zo)if(a===ze)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_r||n===br||n===Tr||n===Er)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_r)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===br)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Er)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ar||n===Cr||n===Rr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ar||n===Cr)return a===ze?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Rr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pr||n===Lr||n===Dr||n===Ir||n===Fr||n===kr||n===Nr||n===Ur||n===zr||n===Or||n===Br||n===Gr||n===Hr||n===Wr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ir)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ur)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Or)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Br)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wr)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Vr||n===Xr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jo)return a===ze?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===qr||n===Yr||n===$r)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===qr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$r)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`;class wv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new an,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new sn({vertexShader:xv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yv extends Ss{constructor(t,e){super();const n=this;let i=null,s=1,a=null,r="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,m=null;const v=new wv,g=e.getContextAttributes();let f=null,M=null;const w=[],x=[],b=new Bt;let _=null;const E=new pn;E.viewport=new De;const T=new pn;T.viewport=new De;const S=[E,T],y=new Hf;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let K=w[V];return K===void 0&&(K=new Oa,w[V]=K),K.getTargetRaySpace()},this.getControllerGrip=function(V){let K=w[V];return K===void 0&&(K=new Oa,w[V]=K),K.getGripSpace()},this.getHand=function(V){let K=w[V];return K===void 0&&(K=new Oa,w[V]=K),K.getHandSpace()};function k(V){const K=x.indexOf(V.inputSource);if(K===-1)return;const st=w[K];st!==void 0&&(st.update(V.inputSource,V.frame,l||a),st.dispatchEvent({type:V.type,data:V.inputSource}))}function X(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",L);for(let V=0;V<w.length;V++){const K=x[V];K!==null&&(x[V]=null,w[V].disconnect(K))}C=null,N=null,v.reset(),t.setRenderTarget(f),u=null,p=null,d=null,i=null,M=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",X),i.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,H=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?to:Qs,H=g.stencil?js:Di);const U={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:s};d=new XRWebGLBinding(i,e),p=d.createProjectionLayer(U),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new vi(p.textureWidth,p.textureHeight,{format:Nn,type:Xn,depthTexture:new Bh(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new vi(u.framebufferWidth,u.framebufferHeight,{format:Nn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(r),yt.setContext(i),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(V){for(let K=0;K<V.removed.length;K++){const st=V.removed[K],H=x.indexOf(st);H>=0&&(x[H]=null,w[H].disconnect(st))}for(let K=0;K<V.added.length;K++){const st=V.added[K];let H=x.indexOf(st);if(H===-1){for(let U=0;U<w.length;U++)if(U>=x.length){x.push(st),H=U;break}else if(x[U]===null){x[U]=st,H=U;break}if(H===-1)break}const tt=w[H];tt&&tt.connect(st)}}const z=new P,ot=new P;function W(V,K,st){z.setFromMatrixPosition(K.matrixWorld),ot.setFromMatrixPosition(st.matrixWorld);const H=z.distanceTo(ot),tt=K.projectionMatrix.elements,U=st.projectionMatrix.elements,ct=tt[14]/(tt[10]-1),_t=tt[14]/(tt[10]+1),Pt=(tt[9]+1)/tt[5],Ct=(tt[9]-1)/tt[5],I=(tt[8]-1)/tt[0],Zt=(U[8]+1)/U[0],Mt=ct*I,xt=ct*Zt,ut=H/(-I+Zt),rt=ut*-I;if(K.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(rt),V.translateZ(ut),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),tt[10]===-1)V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const vt=ct+ut,D=_t+ut,A=Mt-rt,nt=xt+(H-rt),Q=Pt*_t/D*vt,wt=Ct*_t/D*vt;V.projectionMatrix.makePerspective(A,nt,Q,wt,vt,D),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function at(V,K){K===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(K.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let K=V.near,st=V.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(st=v.depthFar)),y.near=T.near=E.near=K,y.far=T.far=E.far=st,(C!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,N=y.far),E.layers.mask=V.layers.mask|2,T.layers.mask=V.layers.mask|4,y.layers.mask=E.layers.mask|T.layers.mask;const H=V.parent,tt=y.cameras;at(y,H);for(let U=0;U<tt.length;U++)at(tt[U],H);tt.length===2?W(y,E,T):y.projectionMatrix.copy(E.projectionMatrix),et(V,y,H)};function et(V,K,st){st===null?V.matrix.copy(K.matrixWorld):(V.matrix.copy(st.matrixWorld),V.matrix.invert(),V.matrix.multiply(K.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=vs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(V){c=V,p!==null&&(p.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let $=null;function pt(V,K){if(h=K.getViewerPose(l||a),m=K,h!==null){const st=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let H=!1;st.length!==y.cameras.length&&(y.cameras.length=0,H=!0);for(let ct=0;ct<st.length;ct++){const _t=st[ct];let Pt=null;if(u!==null)Pt=u.getViewport(_t);else{const I=d.getViewSubImage(p,_t);Pt=I.viewport,ct===0&&(t.setRenderTargetTextures(M,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(M))}let Ct=S[ct];Ct===void 0&&(Ct=new pn,Ct.layers.enable(ct),Ct.viewport=new De,S[ct]=Ct),Ct.matrix.fromArray(_t.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(_t.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),ct===0&&(y.matrix.copy(Ct.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),H===!0&&y.cameras.push(Ct)}const tt=i.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const ct=d.getDepthInformation(st[0]);ct&&ct.isValid&&ct.texture&&v.init(t,ct,i.renderState)}}for(let st=0;st<w.length;st++){const H=x[st],tt=w[st];H!==null&&tt!==void 0&&tt.update(H,K,l||a)}$&&$(V,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const yt=new Kh;yt.setAnimationLoop(pt),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}}const bi=new vn,Sv=new re;function _v(o,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,kh(o)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,M,w,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),h(g,f)):f.isMeshStandardMaterial?(s(g,f),p(g,f),f.isMeshPhysicalMaterial&&u(g,f,x)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&r(g,f)):f.isPointsMaterial?c(g,f,M,w):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===mn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===mn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const M=t.get(f),w=M.envMap,x=M.envMapRotation;w&&(g.envMap.value=w,bi.copy(x),bi.x*=-1,bi.y*=-1,bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(bi)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function r(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,M,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=w*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function u(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===mn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bv(o,t,e,n){let i={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){const x=w.program;n.uniformBlockBinding(M,x)}function l(M,w){let x=i[M.id];x===void 0&&(m(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",g));const b=w.program;n.updateUBOMapping(M,b);const _=t.render.frame;s[M.id]!==_&&(p(M),s[M.id]=_)}function h(M){const w=d();M.__bindingPointIndex=w;const x=o.createBuffer(),b=M.__size,_=M.usage;return o.bindBuffer(o.UNIFORM_BUFFER,x),o.bufferData(o.UNIFORM_BUFFER,b,_),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,x),x}function d(){for(let M=0;M<r;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const w=i[M.id],x=M.uniforms,b=M.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let _=0,E=x.length;_<E;_++){const T=Array.isArray(x[_])?x[_]:[x[_]];for(let S=0,y=T.length;S<y;S++){const C=T[S];if(u(C,_,S,b)===!0){const N=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let X=0;for(let L=0;L<k.length;L++){const z=k[L],ot=v(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,o.bufferSubData(o.UNIFORM_BUFFER,N+X,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,X),X+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,N,C.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function u(M,w,x,b){const _=M.value,E=w+"_"+x;if(b[E]===void 0)return typeof _=="number"||typeof _=="boolean"?b[E]=_:b[E]=_.clone(),!0;{const T=b[E];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[E]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function m(M){const w=M.uniforms;let x=0;const b=16;for(let E=0,T=w.length;E<T;E++){const S=Array.isArray(w[E])?w[E]:[w[E]];for(let y=0,C=S.length;y<C;y++){const N=S[y],k=Array.isArray(N.value)?N.value:[N.value];for(let X=0,L=k.length;X<L;X++){const z=k[X],ot=v(z),W=x%b,at=W%ot.boundary,et=W+at;x+=at,et!==0&&b-et<ot.storage&&(x+=b-et),N.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=ot.storage}}}const _=x%b;return _>0&&(x+=b-_),M.__size=x,M.__cache={},this}function v(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function g(M){const w=M.target;w.removeEventListener("dispose",g);const x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),o.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function f(){for(const M in i)o.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:c,update:l,dispose:f}}class Gc{constructor(t={}){const{canvas:e=pd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=on;let _=0,E=0,T=null,S=-1,y=null;const C=new De,N=new De;let k=null;const X=new G(0);let L=0,z=e.width,ot=e.height,W=1,at=null,et=null;const $=new De(0,0,z,ot),pt=new De(0,0,z,ot);let yt=!1;const V=new gl;let K=!1,st=!1;const H=new re,tt=new re,U=new P,ct=new De,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function Ct(){return T===null?W:1}let I=n;function Zt(R,O){return e.getContext(R,O)}try{const R={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",qt,!1),I===null){const O="webgl2";if(I=Zt(O,R),I===null)throw Zt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Mt,xt,ut,rt,vt,D,A,nt,Q,wt,gt,Y,F,q,ft,B,dt,bt,Nt,It,Gt,Yt,le,J;function zt(){Mt=new km(I),Mt.init(),Yt=new vv(I,Mt),xt=new Cm(I,Mt,t,Yt),ut=new mv(I,Mt),xt.reverseDepthBuffer&&p&&ut.buffers.depth.setReversed(!0),rt=new zm(I),vt=new nv,D=new gv(I,Mt,ut,vt,xt,Yt,rt),A=new Pm(x),nt=new Fm(x),Q=new Vf(I),le=new Em(I,Q),wt=new Nm(I,Q,rt,le),gt=new Bm(I,wt,Q,rt),Nt=new Om(I,xt,D),B=new Rm(vt),Y=new ev(x,A,nt,Mt,xt,le,B),F=new _v(x,vt),q=new sv,ft=new hv(Mt),bt=new Tm(x,A,nt,ut,gt,u,c),dt=new fv(x,gt,xt),J=new bv(I,rt,xt,ut),It=new Am(I,Mt,rt),Gt=new Um(I,Mt,rt),rt.programs=Y.programs,x.capabilities=xt,x.extensions=Mt,x.properties=vt,x.renderLists=q,x.shadowMap=dt,x.state=ut,x.info=rt}zt();const St=new yv(x,I);this.xr=St,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(z,ot,!1))},this.getSize=function(R){return R.set(z,ot)},this.setSize=function(R,O,it=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,ot=O,e.width=Math.floor(R*W),e.height=Math.floor(O*W),it===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(z*W,ot*W).floor()},this.setDrawingBufferSize=function(R,O,it){z=R,ot=O,W=it,e.width=Math.floor(R*it),e.height=Math.floor(O*it),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,O,it,lt){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,O,it,lt),ut.viewport(C.copy($).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,O,it,lt){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,O,it,lt),ut.scissor(N.copy(pt).multiplyScalar(W).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){ut.setScissorTest(yt=R)},this.setOpaqueSort=function(R){at=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,it=!0){let lt=0;if(R){let j=!1;if(T!==null){const mt=T.texture.format;j=mt===ul||mt===hl||mt===cl}if(j){const mt=T.texture.type,Dt=mt===Xn||mt===Di||mt===Ks||mt===js||mt===al||mt===rl,kt=bt.getClearColor(),Ut=bt.getClearAlpha(),$t=kt.r,Kt=kt.g,Tt=kt.b;Dt?(m[0]=$t,m[1]=Kt,m[2]=Tt,m[3]=Ut,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=$t,v[1]=Kt,v[2]=Tt,v[3]=Ut,I.clearBufferiv(I.COLOR,0,v))}else lt|=I.COLOR_BUFFER_BIT}O&&(lt|=I.DEPTH_BUFFER_BIT),it&&(lt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),bt.dispose(),q.dispose(),ft.dispose(),vt.dispose(),A.dispose(),nt.dispose(),gt.dispose(),le.dispose(),J.dispose(),Y.dispose(),St.dispose(),St.removeEventListener("sessionstart",Yn),St.removeEventListener("sessionend",Pn),ln.stop()};function Lt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=rt.autoReset,O=dt.enabled,it=dt.autoUpdate,lt=dt.needsUpdate,j=dt.type;zt(),rt.autoReset=R,dt.enabled=O,dt.autoUpdate=it,dt.needsUpdate=lt,dt.type=j}function qt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){const O=R.target;O.removeEventListener("dispose",ie),ke(O)}function ke(R){Ge(R),vt.remove(R)}function Ge(R){const O=vt.get(R).programs;O!==void 0&&(O.forEach(function(it){Y.releaseProgram(it)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,it,lt,j,mt){O===null&&(O=_t);const Dt=j.isMesh&&j.matrixWorld.determinant()<0,kt=Wt(R,O,it,lt,j);ut.setMaterial(lt,Dt);let Ut=it.index,$t=1;if(lt.wireframe===!0){if(Ut=wt.getWireframeAttribute(it),Ut===void 0)return;$t=2}const Kt=it.drawRange,Tt=it.attributes.position;let At=Kt.start*$t,jt=(Kt.start+Kt.count)*$t;mt!==null&&(At=Math.max(At,mt.start*$t),jt=Math.min(jt,(mt.start+mt.count)*$t)),Ut!==null?(At=Math.max(At,0),jt=Math.min(jt,Ut.count)):Tt!=null&&(At=Math.max(At,0),jt=Math.min(jt,Tt.count));const te=jt-At;if(te<0||te===1/0)return;le.setup(j,lt,kt,it,Ut);let Et,Qt=It;if(Ut!==null&&(Et=Q.get(Ut),Qt=Gt,Qt.setIndex(Et)),j.isMesh)lt.wireframe===!0?(ut.setLineWidth(lt.wireframeLinewidth*Ct()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(j.isLine){let Vt=lt.linewidth;Vt===void 0&&(Vt=1),ut.setLineWidth(Vt*Ct()),j.isLineSegments?Qt.setMode(I.LINES):j.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else j.isPoints?Qt.setMode(I.POINTS):j.isSprite&&Qt.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Vt=j._multiDrawStarts,ue=j._multiDrawCounts,oe=j._multiDrawCount,me=Ut?Q.get(Ut).bytesPerElement:1,Pe=vt.get(lt).currentProgram.getUniforms();for(let ge=0;ge<oe;ge++)Pe.setValue(I,"_gl_DrawID",ge),Qt.render(Vt[ge]/me,ue[ge])}else if(j.isInstancedMesh)Qt.renderInstances(At,te,j.count);else if(it.isInstancedBufferGeometry){const Vt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,ue=Math.min(it.instanceCount,Vt);Qt.renderInstances(At,te,ue)}else Qt.render(At,te)};function we(R,O,it){R.transparent===!0&&R.side===Ne&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,en(R,O,it),R.side=oi,R.needsUpdate=!0,en(R,O,it),R.side=Ne):en(R,O,it)}this.compile=function(R,O,it=null){it===null&&(it=R),f=ft.get(it),f.init(O),w.push(f),it.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),R!==it&&R.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),f.setupLights();const lt=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const mt=j.material;if(mt)if(Array.isArray(mt))for(let Dt=0;Dt<mt.length;Dt++){const kt=mt[Dt];we(kt,it,j),lt.add(kt)}else we(mt,it,j),lt.add(mt)}),f=w.pop(),lt},this.compileAsync=function(R,O,it=null){const lt=this.compile(R,O,it);return new Promise(j=>{function mt(){if(lt.forEach(function(Dt){vt.get(Dt).currentProgram.isReady()&&lt.delete(Dt)}),lt.size===0){j(R);return}setTimeout(mt,10)}Mt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ze=null;function rn(R){Ze&&Ze(R)}function Yn(){ln.stop()}function Pn(){ln.start()}const ln=new Kh;ln.setAnimationLoop(rn),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(R){Ze=R,St.setAnimationLoop(R),R===null?ln.stop():ln.start()},St.addEventListener("sessionstart",Yn),St.addEventListener("sessionend",Pn),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(O),O=St.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,O,T),f=ft.get(R,w.length),f.init(O),w.push(f),tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V.setFromProjectionMatrix(tt),st=this.localClippingEnabled,K=B.init(this.clippingPlanes,st),g=q.get(R,M.length),g.init(),M.push(g),St.enabled===!0&&St.isPresenting===!0){const mt=x.xr.getDepthSensingMesh();mt!==null&&zn(mt,O,-1/0,x.sortObjects)}zn(R,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,et),Pt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Pt&&bt.addToRenderList(g,R),this.info.render.frame++,K===!0&&B.beginShadows();const it=f.state.shadowsArray;dt.render(it,R,O),K===!0&&B.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=g.opaque,j=g.transmissive;if(f.setupLights(),O.isArrayCamera){const mt=O.cameras;if(j.length>0)for(let Dt=0,kt=mt.length;Dt<kt;Dt++){const Ut=mt[Dt];$n(lt,j,R,Ut)}Pt&&bt.render(R);for(let Dt=0,kt=mt.length;Dt<kt;Dt++){const Ut=mt[Dt];On(g,R,Ut,Ut.viewport)}}else j.length>0&&$n(lt,j,R,O),Pt&&bt.render(R),On(g,R,O);T!==null&&E===0&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,O),le.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(f=w[w.length-1],K===!0&&B.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function zn(R,O,it,lt){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){lt&&ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(tt);const Dt=gt.update(R),kt=R.material;kt.visible&&g.push(R,Dt,kt,it,ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const Dt=gt.update(R),kt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ct.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ct.copy(Dt.boundingSphere.center)),ct.applyMatrix4(R.matrixWorld).applyMatrix4(tt)),Array.isArray(kt)){const Ut=Dt.groups;for(let $t=0,Kt=Ut.length;$t<Kt;$t++){const Tt=Ut[$t],At=kt[Tt.materialIndex];At&&At.visible&&g.push(R,Dt,At,it,ct.z,Tt)}}else kt.visible&&g.push(R,Dt,kt,it,ct.z,null)}}const mt=R.children;for(let Dt=0,kt=mt.length;Dt<kt;Dt++)zn(mt[Dt],O,it,lt)}function On(R,O,it,lt){const j=R.opaque,mt=R.transmissive,Dt=R.transparent;f.setupLightsView(it),K===!0&&B.setGlobalState(x.clippingPlanes,it),lt&&ut.viewport(C.copy(lt)),j.length>0&&Zn(j,O,it),mt.length>0&&Zn(mt,O,it),Dt.length>0&&Zn(Dt,O,it),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function $n(R,O,it,lt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[lt.id]===void 0&&(f.state.transmissionRenderTarget[lt.id]=new vi(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?ys:Xn,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const mt=f.state.transmissionRenderTarget[lt.id],Dt=lt.viewport||C;mt.setSize(Dt.z*x.transmissionResolutionScale,Dt.w*x.transmissionResolutionScale);const kt=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(X),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Pt&&bt.render(it);const Ut=x.toneMapping;x.toneMapping=gi;const $t=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),f.setupLightsView(lt),K===!0&&B.setGlobalState(x.clippingPlanes,lt),Zn(R,it,lt),D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Tt=0,At=O.length;Tt<At;Tt++){const jt=O[Tt],te=jt.object,Et=jt.geometry,Qt=jt.material,Vt=jt.group;if(Qt.side===Ne&&te.layers.test(lt.layers)){const ue=Qt.side;Qt.side=mn,Qt.needsUpdate=!0,xe(te,it,lt,Et,Qt,Vt),Qt.side=ue,Qt.needsUpdate=!0,Kt=!0}}Kt===!0&&(D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt))}x.setRenderTarget(kt),x.setClearColor(X,L),$t!==void 0&&(lt.viewport=$t),x.toneMapping=Ut}function Zn(R,O,it){const lt=O.isScene===!0?O.overrideMaterial:null;for(let j=0,mt=R.length;j<mt;j++){const Dt=R[j],kt=Dt.object,Ut=Dt.geometry,$t=Dt.group;let Kt=Dt.material;Kt.allowOverride===!0&&lt!==null&&(Kt=lt),kt.layers.test(it.layers)&&xe(kt,O,it,Ut,Kt,$t)}}function xe(R,O,it,lt,j,mt){R.onBeforeRender(x,O,it,lt,j,mt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(x,O,it,lt,R,mt),j.transparent===!0&&j.side===Ne&&j.forceSinglePass===!1?(j.side=mn,j.needsUpdate=!0,x.renderBufferDirect(it,O,lt,j,R,mt),j.side=oi,j.needsUpdate=!0,x.renderBufferDirect(it,O,lt,j,R,mt),j.side=Ne):x.renderBufferDirect(it,O,lt,j,R,mt),R.onAfterRender(x,O,it,lt,j,mt)}function en(R,O,it){O.isScene!==!0&&(O=_t);const lt=vt.get(R),j=f.state.lights,mt=f.state.shadowsArray,Dt=j.state.version,kt=Y.getParameters(R,j.state,mt,O,it),Ut=Y.getProgramCacheKey(kt);let $t=lt.programs;lt.environment=R.isMeshStandardMaterial?O.environment:null,lt.fog=O.fog,lt.envMap=(R.isMeshStandardMaterial?nt:A).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",ie),$t=new Map,lt.programs=$t);let Kt=$t.get(Ut);if(Kt!==void 0){if(lt.currentProgram===Kt&&lt.lightsStateVersion===Dt)return Ye(R,kt),Kt}else kt.uniforms=Y.getUniforms(R),R.onBeforeCompile(kt,x),Kt=Y.acquireProgram(kt,Ut),$t.set(Ut,Kt),lt.uniforms=kt.uniforms;const Tt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Tt.clippingPlanes=B.uniform),Ye(R,kt),lt.needsLights=ce(R),lt.lightsStateVersion=Dt,lt.needsLights&&(Tt.ambientLightColor.value=j.state.ambient,Tt.lightProbe.value=j.state.probe,Tt.directionalLights.value=j.state.directional,Tt.directionalLightShadows.value=j.state.directionalShadow,Tt.spotLights.value=j.state.spot,Tt.spotLightShadows.value=j.state.spotShadow,Tt.rectAreaLights.value=j.state.rectArea,Tt.ltc_1.value=j.state.rectAreaLTC1,Tt.ltc_2.value=j.state.rectAreaLTC2,Tt.pointLights.value=j.state.point,Tt.pointLightShadows.value=j.state.pointShadow,Tt.hemisphereLights.value=j.state.hemi,Tt.directionalShadowMap.value=j.state.directionalShadowMap,Tt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Tt.spotShadowMap.value=j.state.spotShadowMap,Tt.spotLightMatrix.value=j.state.spotLightMatrix,Tt.spotLightMap.value=j.state.spotLightMap,Tt.pointShadowMap.value=j.state.pointShadowMap,Tt.pointShadowMatrix.value=j.state.pointShadowMatrix),lt.currentProgram=Kt,lt.uniformsList=null,Kt}function qe(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=jo.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Ye(R,O){const it=vt.get(R);it.outputColorSpace=O.outputColorSpace,it.batching=O.batching,it.batchingColor=O.batchingColor,it.instancing=O.instancing,it.instancingColor=O.instancingColor,it.instancingMorph=O.instancingMorph,it.skinning=O.skinning,it.morphTargets=O.morphTargets,it.morphNormals=O.morphNormals,it.morphColors=O.morphColors,it.morphTargetsCount=O.morphTargetsCount,it.numClippingPlanes=O.numClippingPlanes,it.numIntersection=O.numClipIntersection,it.vertexAlphas=O.vertexAlphas,it.vertexTangents=O.vertexTangents,it.toneMapping=O.toneMapping}function Wt(R,O,it,lt,j){O.isScene!==!0&&(O=_t),D.resetTextureUnits();const mt=O.fog,Dt=lt.isMeshStandardMaterial?O.environment:null,kt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:gs,Ut=(lt.isMeshStandardMaterial?nt:A).get(lt.envMap||Dt),$t=lt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Kt=!!it.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Tt=!!it.morphAttributes.position,At=!!it.morphAttributes.normal,jt=!!it.morphAttributes.color;let te=gi;lt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(te=x.toneMapping);const Et=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Qt=Et!==void 0?Et.length:0,Vt=vt.get(lt),ue=f.state.lights;if(K===!0&&(st===!0||R!==y)){const Ee=R===y&&lt.id===S;B.setState(lt,R,Ee)}let oe=!1;lt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ue.state.version||Vt.outputColorSpace!==kt||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==Ut||lt.fog===!0&&Vt.fog!==mt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==B.numPlanes||Vt.numIntersection!==B.numIntersection)||Vt.vertexAlphas!==$t||Vt.vertexTangents!==Kt||Vt.morphTargets!==Tt||Vt.morphNormals!==At||Vt.morphColors!==jt||Vt.toneMapping!==te||Vt.morphTargetsCount!==Qt)&&(oe=!0):(oe=!0,Vt.__version=lt.version);let me=Vt.currentProgram;oe===!0&&(me=en(lt,O,j));let Pe=!1,ge=!1,Ie=!1;const pe=me.getUniforms(),Ae=Vt.uniforms;if(ut.useProgram(me.program)&&(Pe=!0,ge=!0,Ie=!0),lt.id!==S&&(S=lt.id,ge=!0),Pe||y!==R){ut.buffers.depth.getReversed()?(H.copy(R.projectionMatrix),gd(H),vd(H),pe.setValue(I,"projectionMatrix",H)):pe.setValue(I,"projectionMatrix",R.projectionMatrix),pe.setValue(I,"viewMatrix",R.matrixWorldInverse);const Re=pe.map.cameraPosition;Re!==void 0&&Re.setValue(I,U.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&pe.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&pe.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,ge=!0,Ie=!0)}if(j.isSkinnedMesh){pe.setOptional(I,j,"bindMatrix"),pe.setOptional(I,j,"bindMatrixInverse");const Ee=j.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),pe.setValue(I,"boneTexture",Ee.boneTexture,D))}j.isBatchedMesh&&(pe.setOptional(I,j,"batchingTexture"),pe.setValue(I,"batchingTexture",j._matricesTexture,D),pe.setOptional(I,j,"batchingIdTexture"),pe.setValue(I,"batchingIdTexture",j._indirectTexture,D),pe.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&pe.setValue(I,"batchingColorTexture",j._colorsTexture,D));const ye=it.morphAttributes;if((ye.position!==void 0||ye.normal!==void 0||ye.color!==void 0)&&Nt.update(j,it,me),(ge||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,pe.setValue(I,"receiveShadow",j.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Ae.envMap.value=Ut,Ae.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&O.environment!==null&&(Ae.envMapIntensity.value=O.environmentIntensity),ge&&(pe.setValue(I,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&ee(Ae,Ie),mt&&lt.fog===!0&&F.refreshFogUniforms(Ae,mt),F.refreshMaterialUniforms(Ae,lt,W,ot,f.state.transmissionRenderTarget[R.id]),jo.upload(I,qe(Vt),Ae,D)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(jo.upload(I,qe(Vt),Ae,D),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&pe.setValue(I,"center",j.center),pe.setValue(I,"modelViewMatrix",j.modelViewMatrix),pe.setValue(I,"normalMatrix",j.normalMatrix),pe.setValue(I,"modelMatrix",j.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Ee=lt.uniformsGroups;for(let Re=0,je=Ee.length;Re<je;Re++){const Je=Ee[Re];J.update(Je,me),J.bind(Je,me)}}return me}function ee(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function ce(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,O,it){const lt=vt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),vt.get(R.texture).__webglTexture=O,vt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:it,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){const it=vt.get(R);it.__webglFramebuffer=O,it.__useDefaultFramebuffer=O===void 0};const he=I.createFramebuffer();this.setRenderTarget=function(R,O=0,it=0){T=R,_=O,E=it;let lt=!0,j=null,mt=!1,Dt=!1;if(R){const Ut=vt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),lt=!1;else if(Ut.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Ut.__hasExternalTextures)D.rebindTextures(R,vt.get(R.texture).__webglTexture,vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Tt=R.depthTexture;if(Ut.__boundDepthTexture!==Tt){if(Tt!==null&&vt.has(Tt)&&(R.width!==Tt.image.width||R.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Dt=!0);const Kt=vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[O])?j=Kt[O][it]:j=Kt[O],mt=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?j=vt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[it]:j=Kt,C.copy(R.viewport),N.copy(R.scissor),k=R.scissorTest}else C.copy($).multiplyScalar(W).floor(),N.copy(pt).multiplyScalar(W).floor(),k=yt;if(it!==0&&(j=he),ut.bindFramebuffer(I.FRAMEBUFFER,j)&&lt&&ut.drawBuffers(R,j),ut.viewport(C),ut.scissor(N),ut.setScissorTest(k),mt){const Ut=vt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,it)}else if(Dt){const Ut=vt.get(R.texture),$t=O;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.__webglTexture,it,$t)}else if(R!==null&&it!==0){const Ut=vt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ut.__webglTexture,it)}S=-1},this.readRenderTargetPixels=function(R,O,it,lt,j,mt,Dt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){ut.bindFramebuffer(I.FRAMEBUFFER,kt);try{const Ut=R.texture,$t=Ut.format,Kt=Ut.type;if(!xt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-lt&&it>=0&&it<=R.height-j&&I.readPixels(O,it,lt,j,Yt.convert($t),Yt.convert(Kt),mt)}finally{const Ut=T!==null?vt.get(T).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,O,it,lt,j,mt,Dt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt)if(O>=0&&O<=R.width-lt&&it>=0&&it<=R.height-j){ut.bindFramebuffer(I.FRAMEBUFFER,kt);const Ut=R.texture,$t=Ut.format,Kt=Ut.type;if(!xt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.bufferData(I.PIXEL_PACK_BUFFER,mt.byteLength,I.STREAM_READ),I.readPixels(O,it,lt,j,Yt.convert($t),Yt.convert(Kt),0);const At=T!==null?vt.get(T).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,At);const jt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await md(I,jt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,mt),I.deleteBuffer(Tt),I.deleteSync(jt),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,it=0){const lt=Math.pow(2,-it),j=Math.floor(R.image.width*lt),mt=Math.floor(R.image.height*lt),Dt=O!==null?O.x:0,kt=O!==null?O.y:0;D.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,it,0,0,Dt,kt,j,mt),ut.unbindTexture()};const fe=I.createFramebuffer(),se=I.createFramebuffer();this.copyTextureToTexture=function(R,O,it=null,lt=null,j=0,mt=null){mt===null&&(j!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=j,j=0):mt=0);let Dt,kt,Ut,$t,Kt,Tt,At,jt,te;const Et=R.isCompressedTexture?R.mipmaps[mt]:R.image;if(it!==null)Dt=it.max.x-it.min.x,kt=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,$t=it.min.x,Kt=it.min.y,Tt=it.isBox3?it.min.z:0;else{const ye=Math.pow(2,-j);Dt=Math.floor(Et.width*ye),kt=Math.floor(Et.height*ye),R.isDataArrayTexture?Ut=Et.depth:R.isData3DTexture?Ut=Math.floor(Et.depth*ye):Ut=1,$t=0,Kt=0,Tt=0}lt!==null?(At=lt.x,jt=lt.y,te=lt.z):(At=0,jt=0,te=0);const Qt=Yt.convert(O.format),Vt=Yt.convert(O.type);let ue;O.isData3DTexture?(D.setTexture3D(O,0),ue=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),ue=I.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const oe=I.getParameter(I.UNPACK_ROW_LENGTH),me=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Pe=I.getParameter(I.UNPACK_SKIP_PIXELS),ge=I.getParameter(I.UNPACK_SKIP_ROWS),Ie=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$t),I.pixelStorei(I.UNPACK_SKIP_ROWS,Kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tt);const pe=R.isDataArrayTexture||R.isData3DTexture,Ae=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){const ye=vt.get(R),Ee=vt.get(O),Re=vt.get(ye.__renderTarget),je=vt.get(Ee.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,Re.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Je=0;Je<Ut;Je++)pe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(R).__webglTexture,j,Tt+Je),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,mt,te+Je)),I.blitFramebuffer($t,Kt,Dt,kt,At,jt,Dt,kt,I.DEPTH_BUFFER_BIT,I.NEAREST);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||vt.has(R)){const ye=vt.get(R),Ee=vt.get(O);ut.bindFramebuffer(I.READ_FRAMEBUFFER,fe),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let Re=0;Re<Ut;Re++)pe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.__webglTexture,j,Tt+Re):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,j),Ae?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.__webglTexture,mt,te+Re):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,mt),j!==0?I.blitFramebuffer($t,Kt,Dt,kt,At,jt,Dt,kt,I.COLOR_BUFFER_BIT,I.NEAREST):Ae?I.copyTexSubImage3D(ue,mt,At,jt,te+Re,$t,Kt,Dt,kt):I.copyTexSubImage2D(ue,mt,At,jt,$t,Kt,Dt,kt);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ae?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(ue,mt,At,jt,te,Dt,kt,Ut,Qt,Vt,Et.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(ue,mt,At,jt,te,Dt,kt,Ut,Qt,Et.data):I.texSubImage3D(ue,mt,At,jt,te,Dt,kt,Ut,Qt,Vt,Et):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,mt,At,jt,Dt,kt,Qt,Vt,Et.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,mt,At,jt,Et.width,Et.height,Qt,Et.data):I.texSubImage2D(I.TEXTURE_2D,mt,At,jt,Dt,kt,Qt,Vt,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,oe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie),mt===0&&O.generateMipmaps&&I.generateMipmap(ue),ut.unbindTexture()},this.copyTextureToTexture3D=function(R,O,it=null,lt=null,j=0){return Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,O,it,lt,j)},this.initRenderTarget=function(R){vt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){_=0,E=0,T=null,ut.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}function ga(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function va(o){let t=o>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Tv(){const o=["WULING","HEHUAN","CHILAI","TAROKO","YUSHAN","NANHU","BILU","SYUESHAN"],t=o[Math.floor(Math.random()*o.length)],e=2800+Math.floor(Math.random()*820);return`${t}-${e}`}const ss=.8,os=.6;class rs{perm=new Uint8Array(512);valTable=new Float32Array(256);constructor(t){const e=va(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i,this.valTable[i]=e()*2-1;for(let i=255;i>0;i--){const s=Math.floor(e()*(i+1)),a=n[i];n[i]=n[s],n[s]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,s=i<4?e:n,a=i<4?n:e;return((i&1)!==0?-s:s)+((i&2)!==0?-2*a:2*a)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),s=t-n,a=e-i,r=n&255,c=i&255,l=this.fade(s),h=this.fade(a),d=this.perm,p=d[d[r]+c],u=d[d[r]+c+1],m=d[d[r+1]+c],v=d[d[r+1]+c+1],g=this.lerp(this.grad(p,s,a),this.grad(m,s-1,a),l),f=this.lerp(this.grad(u,s,a-1),this.grad(v,s-1,a-1),l);return this.lerp(g,f,h)*.48}valueWithDeriv(t,e,n){const i=Math.floor(t),s=Math.floor(e),a=t-i,r=e-s,c=i&255,l=s&255,h=this.perm,d=this.valTable,p=d[h[h[c]+l]],u=d[h[h[c+1]+l]],m=d[h[h[c]+l+1]],v=d[h[h[c+1]+l+1]],g=a*a*a*(a*(a*6-15)+10),f=r*r*r*(r*(r*6-15)+10),M=30*a*a*(a*(a-2)+1),w=30*r*r*(r*(r-2)+1),x=p,b=u-p,_=m-p,E=p-u-m+v,T=x+b*g+_*f+E*g*f,S=M*(b+E*f),y=w*(_+E*g);return n?(n.v=T,n.dx=S,n.dy=y,n):{v:T,dx:S,dy:y}}fbm(t,e,n=4,i=2.03,s=.5){let a=0,r=.5,c=0,l=t,h=e;for(let d=0;d<n;d++){a+=r*this.sample(l,h),c+=r;const p=(ss*l-os*h)*i,u=(os*l+ss*h)*i;l=p,h=u,r*=s}return a/c}iqMountainFbm(t,e,n=5,i=.85){let s=0,a=.52,r=0,c=0,l=0,h=t,d=e;const p={v:0,dx:0,dy:0};for(let u=0;u<n;u++){this.valueWithDeriv(h,d,p),c+=p.dx,l+=p.dy;const m=1/(1+i*(c*c+l*l));s+=a*(p.v*.5+.5)*m,r+=a;const v=(ss*h-os*d)*2.04+3.17,g=(os*h+ss*d)*2.04-5.41;h=v,d=g,a*=.49}return Z(s/(r||1),0,1)}swissRidged(t,e,n=5,i=.16){let s=0,a=.54,r=0,c=1,l=0,h=0,d=t,p=e;const u={v:0,dx:0,dy:0};for(let m=0;m<n;m++){this.valueWithDeriv(d+i*l,p+i*h,u);const v=Math.abs(u.v);let g=1-v;g=g*g;const f=u.v>=0?1:-1,M=-2*(1-v)*f*a;l+=u.dx*M,h+=u.dy*M;const w=g*c;s+=w*a,r+=a,c=Z(w*1.9,.12,1);const x=(ss*d-os*p)*2.06-2.31,b=(os*d+ss*p)*2.06+4.83;d=x,p=b,a*=.48}return Z(s/(r||1),0,1)}ridged(t,e,n=4){let i=0,s=.5,a=1,r=1,c=0;for(let l=0;l<n;l++){let h=1-Math.abs(this.sample(t*a,e*a));h=h*h*r,r=Math.min(1,Math.max(0,h*1.85)),i+=h*s,c+=s,a*=2.06,s*=.48}return i/c}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,s=t+n,a=e+i,r=this.swissRidged(s*.0022,a*.0022,4,.18),c=this.iqMountainFbm(s*.0055+4.3,a*.0055-2.9,3,.9),l=Math.abs(this.sample(s*.0135+1.7,a*.0135-3.4)),h=Math.abs(this.sample(s*.027-6.1,a*.027+8.2)),d=Ht(.28,0,l)*.72+Ht(.22,0,h)*.28,p=this.fbm(s*.032,a*.032,3),u=this.fbm(t*.0095-31.2,e*.0095+14.6,3),m=Ht(.36,.62,u);return{height:r*.72+c*.34-d*.22+p*.08,gully:d,screeScar:m,strata:p}}}function Z(o,t,e){return o<t?t:o>e?e:o}function Ht(o,t,e){const n=Z((e-o)/(t-o),0,1);return n*n*(3-2*n)}function Ft(o,t,e){return o+(t-o)*e}class Ev{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;screechFilter=null;screechGain=null;nitroFilter=null;nitroGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;lastHornAt=0;shedPillarPhase=0;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,s=e.createBuffer(1,i,e.sampleRate),a=s.getChannelData(0);let r=0,c=0,l=0,h=0,d=0,p=0,u=0;for(let y=0;y<i;y++){const C=Math.random()*2-1;r=.99886*r+C*.0555179,c=.99332*c+C*.0750759,l=.969*l+C*.153852,h=.8665*h+C*.3104856,d=.55*d+C*.5329522,p=-.7616*p-C*.016898,a[y]=(r+c+l+h+d+p+u+C*.5362)*.045,u=C*.115926}const m=()=>{const y=e.createBufferSource();return y.buffer=s,y.loop=!0,y.start(),y},v=m();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,v.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const g=m();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,g.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const f=m();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,f.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const M=m();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,M.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain);const w=m();this.screechFilter=e.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1750,this.screechFilter.Q.value=7.5,this.screechGain=e.createGain(),this.screechGain.gain.value=0,w.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.ambientGain);const x=m();this.nitroFilter=e.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=680,this.nitroFilter.Q.value=1.3,this.nitroGain=e.createGain(),this.nitroGain.gain.value=0,x.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const b=e.createGain();b.gain.value=.36;const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(_),_.connect(b),b.connect(this.delayNode),_.connect(this.musicGain);const E=this.chords[0];this.padOscs=E.map((y,C)=>{const N=e.createOscillator();N.type=C%2===0?"sine":"triangle",N.frequency.value=y,N.detune.value=(C-1.5)*4.5;const k=e.createGain();return k.gain.value=C===0?.35:.22,N.connect(k),k.connect(this.padFilter),N.start(),N});const T=e.currentTime,S=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,S),T+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,s){if(this.muted=t,this.musicEnabled=e,this.masterVol=Z(n,0,1),this.ambientVol=Z(i,0,1),this.musicVol=Z(s,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const a=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,a,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,a,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,a,.25)}update(t,e,n,i,s,a=0,r=0,c=0,l=0,h=0,d=0,p=5.6){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const u=this.ctx.currentTime,m=Z(e/120,0,1.2),v=Math.max(0,e/3.6),g=Z((i-2550)/700,0,1),f=Z(h,0,1),M=Z(Math.max(r,f*.4),0,1),w=1-Z(Math.max(r,f*.72),0,1)*.88,x=Z((d-.2)/.8,0,1);if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let b=62+m*92+n*16,_=1.5,E=180+m*420+n*180,T=.065+m*.055+n*.04;this.vehicleType==="moto"?(b=115+m*195+n*24,_=1.498,E=340+m*680,T=.055+m*.05+n*.03):this.vehicleType==="coach"&&(b=44+m*58+n*12,_=2,E=135+m*220+n*95,T=.075+m*.05+n*.035),this.engOscA.frequency.setTargetAtTime(b,u,.08),this.engOscB.frequency.setTargetAtTime(b*_,u,.08),this.engFilter.frequency.setTargetAtTime(E*(1+M*.35),u,.1),this.engFilter.Q.setTargetAtTime(1.6+M*2.4,u,.14),this.engGain.gain.setTargetAtTime(T*(1+M*.32),u,.1)}if(this.tireFilter&&this.tireGain){const b=(140+m*320+M*160)*(1-x*.35),_=m*(.34+M*.2)*(1-x*.32);this.tireFilter.frequency.setTargetAtTime(b,u,.12),this.tireFilter.Q.setTargetAtTime(.85+M*1.4,u,.14),this.tireGain.gain.setTargetAtTime(Z(_,0,.52),u,.12)}if(this.windFilter&&this.windGain){let b=0;f>.05&&v>1&&(this.shedPillarPhase+=v/Math.max(3.5,p)*t*Math.PI*2,b=Math.sin(this.shedPillarPhase)*f*Z(v/22,.25,1));const _=(340+m*520+g*260)*(1+b*.14),E=(.04+g*.085+m*m*.2)*w*(1+b*.18);this.windFilter.frequency.setTargetAtTime(_,u,.12),this.windGain.gain.setTargetAtTime(Math.max(0,E),u,.12)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(s*.38*w,u,.24),this.creekFilter&&this.creekGain){const b=780+a*640+Math.sin(u*1.4)*65,_=(.065+a*.28)*w;this.creekFilter.frequency.setTargetAtTime(b,u,.16),this.creekGain.gain.setTargetAtTime(_,u,.18)}if(this.screechFilter&&this.screechGain){const b=Z(c,0,1),_=1480+b*640+Math.sin(u*24)*95;this.screechFilter.frequency.setTargetAtTime(_,u,.06),this.screechGain.gain.setTargetAtTime(b*.26*(1+r*.3),u,.06)}if(this.nitroFilter&&this.nitroGain){const b=Z(l,0,1.35);this.nitroFilter.frequency.setTargetAtTime(520+b*680,u,.08),this.nitroGain.gain.setTargetAtTime(b*.22,u,.08)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const _=this.chords[this.chordIndex];for(let E=0;E<this.padOscs.length;E++)this.padOscs[E].frequency.setTargetAtTime(_[E],u,1.6)}const b=480+Math.sin(u*.22)*180+g*220;this.padFilter.frequency.setTargetAtTime(b,u,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}playHorn(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;if(t-this.lastHornAt<1.1)return;this.lastHornAt=t;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=980,e.Q.value=1.4;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.16,t+.025),n.gain.setValueAtTime(.16,t+.24),n.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(n),n.connect(this.ambientGain);for(const i of[415.3,523.25]){const s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.value=i,s.connect(e),s.start(t),s.stop(t+.38)}}playBoostIgnition(t){if(!this.ctx||!this.ambientGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cww"||t==="nitro"?"sawtooth":"triangle";const i=t==="cww"?180:t==="nitro"?150:210,s=t==="cww"?880:t==="nitro"?660:t==="super_mini"?540:420,a=t==="cww"||t==="nitro"?.45:.26;n.frequency.setValueAtTime(i,e),n.frequency.exponentialRampToValueAtTime(s,e+a*.72);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(600,e),r.frequency.exponentialRampToValueAtTime(2800,e+a*.65);const c=this.ctx.createGain(),l=t==="cww"?.17:t==="nitro"?.14:.1;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(l,e+.03),c.gain.exponentialRampToValueAtTime(1e-4,e+a),n.connect(r),r.connect(c),c.connect(this.ambientGain),n.start(e),n.stop(e+a+.04)}playNitroCharged(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;[880,1318.5].forEach((n,i)=>{const s=this.ctx.createOscillator();s.type="sine",s.frequency.value=n;const a=this.ctx.createGain(),r=t+i*.07;a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.11,r+.015),a.gain.exponentialRampToValueAtTime(1e-4,r+.28),s.connect(a),a.connect(this.ambientGain),s.start(r),s.stop(r+.3)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class Av{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;touchDrift=!1;touchNitro=!1;nitroTapQueued=!1;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}triggerTouchNitro(){this.nitroTapQueued=!0}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"ControlLeft":case"ControlRight":case"KeyX":case"KeyF":this.nitroTapQueued=!0;break;case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMap();break;case"KeyN":this.callbacks.onToggleMute();break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("Space"),s=this.nitroTapQueued||this.touchNitro||this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyX")||this.keys.has("KeyF");this.nitroTapQueued=!1,Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake),this.touchDrift&&(i=!0);const r=(navigator.getGamepads?navigator.getGamepads():[]).find(c=>c&&c.connected);if(r){const l=Math.abs(r.axes[0]??0)>.14?r.axes[0]:0;Math.abs(l)>Math.abs(n)&&(n=l);const h=r.buttons[7]?.value??0,d=r.buttons[6]?.value??0;h>t&&(t=h),d>e&&(e=d),(r.buttons[0]?.pressed||r.buttons[4]?.pressed)&&(i=!0),r.buttons[5]?.pressed&&(s=!0);const p=(u,m)=>{const v=!!r.buttons[u]?.pressed;v&&!this.prevGamepadButtons[u]&&(this.callbacks.onFirstInteraction(),m()),this.prevGamepadButtons[u]=v};p(3,()=>this.callbacks.onCycleCamera()),p(2,()=>this.callbacks.onToggleAutosteer()),p(1,()=>this.callbacks.onCycleHeadlights())}return i&&e<.05&&(t=1),{throttle:t,brake:e,steer:n,handbrake:!1,drift:i,nitro:s}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const Rn=`
float wHash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float wVNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(wHash21(i), wHash21(i + vec2(1.0, 0.0)), u.x),
    mix(wHash21(i + vec2(0.0, 1.0)), wHash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float wFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * wVNoise(p);
    p = rot * p * 2.04 + vec2(13.7, 7.1);
    a *= 0.5;
  }
  return v;
}

float wFbm3(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * wVNoise(p);
    p = rot * p * 2.04 + vec2(11.3, 5.9);
    a *= 0.5;
  }
  return v;
}
`,xa=`
float computeAlpineMist(
  vec3 worldPos,
  vec3 camPos,
  float fogDensity,
  float mistBaseY,
  float mistBandStrength,
  float time,
  float rainFactor
) {
  float dist = length(worldPos - camPos);

  // 1. Exponential aerial depth haze (ensures crisp layered mountain silhouettes in every weather)
  float expFog = 1.0 - exp(-fogDensity * fogDensity * dist * dist * 0.85);
  float clearLayer = (1.0 - exp(-dist * 0.00024)) * (1.0 - rainFactor * 0.65) * 0.52;

  // 2. High-mountain valley & flank mist belt (thick wisps hugging ravines and drifting up slopes)
  float relH = (worldPos.y - (mistBaseY + 135.0)) / 185.0;
  float valleyPool = exp(-max(relH, -0.35) * 1.45);
  vec2 driftUv = worldPos.xz * 0.0018 + vec2(time * 0.011, -time * 0.0075);
  float w1 = wVNoise(driftUv);
  float w2 = wVNoise(driftUv * 2.25 - vec2(time * 0.014, -time * 0.009));
  float mistNoise = smoothstep(0.22, 0.84, w1 * 0.64 + w2 * 0.36);

  float distRamp = smoothstep(42.0, 440.0, dist);
  float bandStrength = clamp(mistBandStrength, 0.0, 1.0);
  float bandFog = (1.0 - exp(-dist * 0.0022 * bandStrength)) * clamp(valleyPool, 0.0, 1.0) * (0.48 + 0.52 * mistNoise) * distRamp;

  // 3. Soft drifting ridge-top veil for poetic high-altitude atmosphere
  float ridgeDrift = smoothstep(0.42, 0.88, w2 * 0.55 + w1 * 0.45) * smoothstep(140.0, 820.0, dist) * bandStrength * 0.28;

  float combined = max(max(expFog, clearLayer), max(bandFog * 0.90, ridgeDrift));
  return clamp(combined, 0.0, 0.94);
}
`;function Cv(o=2800){const i=new Float32Array(o*2*3),s=new Float32Array(o*2*3);let a=51337;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let p=0;p<o;p++){const u=(r()-.5)*68,m=(r()-.5)*44,v=(r()-.5)*68,g=.72+r()*.65,f=r(),M=p*6;i[M]=u,i[M+1]=m,i[M+2]=v,i[M+3]=u,i[M+4]=m,i[M+5]=v,s[M]=g,s[M+1]=0,s[M+2]=f,s[M+3]=g,s[M+4]=1,s[M+5]=f}const c=new Le;c.setAttribute("position",new ae(i,3)),c.setAttribute("aRainSeed",new ae(s,3));const l={uTime:{value:0},uOpacity:{value:0},uColor:{value:new G("#cfe0ec")},uWindVec:{value:new P(-4.2,-36,-2.5)}},h=new sn({transparent:!0,depthWrite:!1,uniforms:l,vertexShader:`
      attribute vec3 aRainSeed;
      uniform float uTime;
      uniform vec3 uWindVec;
      varying float vEnd;
      varying float vFade;

      void main() {
        float speedMult = aRainSeed.x;
        float isTop = aRainSeed.y;
        float phase = aRainSeed.z;

        vec3 box = vec3(${68 .toFixed(1)}, ${44 .toFixed(1)}, ${68 .toFixed(1)});
        vec3 p = position + uWindVec * (uTime * speedMult);
        // Seamless modulo wrapping inside moving rain volume centered on camera
        p = mod(p + box * 0.5, box) - box * 0.5;

        // Streak direction matches wind vector
        vec3 streakDir = normalize(uWindVec);
        float streakLen = mix(0.85, 1.55, phase);
        p -= streakDir * (isTop * streakLen);

        vEnd = isTop;
        float edgeY = 1.0 - smoothstep(box.y * 0.34, box.y * 0.5, abs(p.y));
        float distXZ = length(p.xz);
        float nearClear = smoothstep(2.2, 6.5, distXZ);
        float farFade = 1.0 - smoothstep(22.0, 34.0, distXZ);
        vFade = edgeY * nearClear * farFade;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uColor;
      varying float vEnd;
      varying float vFade;

      void main() {
        float taper = mix(1.0, 0.12, vEnd);
        float alpha = uOpacity * vFade * taper;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `}),d=new Zd(c,h);return d.frustumCulled=!1,d.visible=!1,d.renderOrder=10,{mesh:d,uniforms:l,dispose:()=>{c.dispose(),h.dispose()}}}function Hc(o=2e3){const i=new Float32Array(o*3),s=new Float32Array(o*4);let a=88173;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let p=0;p<o;p++)i[p*3]=(r()-.5)*62,i[p*3+1]=(r()-.5)*38,i[p*3+2]=(r()-.5)*62,s[p*4]=.7+r()*.6,s[p*4+1]=2.6+r()*3.8,s[p*4+2]=r()*Math.PI*2,s[p*4+3]=.9+r()*1.9;const c=new Le;c.setAttribute("position",new ae(i,3)),c.setAttribute("aSnowSeed",new ae(s,4));const l={uTime:{value:0},uOpacity:{value:0},uColor:{value:new G("#eef5fb")},uWindVec:{value:new P(-1.8,-4,-.9)},uPointScale:{value:36}},h=new sn({transparent:!0,depthWrite:!1,uniforms:l,vertexShader:`
      attribute vec4 aSnowSeed;
      uniform float uTime;
      uniform vec3 uWindVec;
      uniform float uPointScale;
      varying float vFade;

      void main() {
        float speedMult = aSnowSeed.x;
        float sizeSeed = aSnowSeed.y;
        float phase = aSnowSeed.z;
        float flutter = aSnowSeed.w;

        vec3 box = vec3(${62 .toFixed(1)}, ${38 .toFixed(1)}, ${62 .toFixed(1)});
        vec3 p = position + uWindVec * (uTime * speedMult);
        p.x += sin(uTime * (0.9 + speedMult * 0.4) + phase) * flutter;
        p.z += cos(uTime * (0.7 + speedMult * 0.35) + phase * 1.37) * flutter * 0.75;
        p = mod(p + box * 0.5, box) - box * 0.5;

        float edgeY = 1.0 - smoothstep(box.y * 0.34, box.y * 0.5, abs(p.y));
        float distXZ = length(p.xz);
        float nearClear = smoothstep(1.8, 5.2, distXZ);
        float farFade = 1.0 - smoothstep(20.0, 31.0, distXZ);
        vFade = edgeY * nearClear * farFade;

        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(sizeSeed * uPointScale / max(1.0, -mvPos.z), 1.6, 11.5);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uColor;
      varying float vFade;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r = length(c) * 2.0;
        if (r > 1.0) discard;
        float soft = pow(1.0 - r * r, 1.6);
        float alpha = uOpacity * vFade * soft;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `}),d=new Kd(c,h);return d.frustumCulled=!1,d.visible=!1,d.renderOrder=11,{mesh:d,uniforms:l,dispose:()=>{c.dispose(),h.dispose()}}}function Rv(){const o=new zh,t=new Sl(-1,1,1,-1,0,1),e={uTime:{value:0},uRainIntensity:{value:0},uSnowIntensity:{value:0},uMistIntensity:{value:0},uSpeedFactor:{value:.4},uAspect:{value:16/9},uFogTint:{value:new G("#9ab0be")},uHeadlightGlow:{value:0}},n=new Oe(2,2),i=new sn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRainIntensity;
      uniform float uSnowIntensity;
      uniform float uMistIntensity;
      uniform float uSpeedFactor;
      uniform float uAspect;
      uniform vec3 uFogTint;
      uniform float uHeadlightGlow;

      varying vec2 vUv;

      ${Rn}

      // Single layer of gliding windshield raindrops with subtle wet tails
      float rainDropLayer(vec2 uv, float t, float scale) {
        vec2 aspectUv = vec2(uv.x * uAspect, uv.y) * scale;
        vec2 grid = vec2(1.0, 2.2);
        vec2 st = aspectUv * grid;
        float colShift = wHash21(vec2(floor(st.x), 3.7));
        st.y += t * (0.55 + colShift * 0.55);

        vec2 cell = floor(st);
        vec2 f = fract(st) - 0.5;

        float rnd = wHash21(cell + vec2(17.1, 41.3));
        if (rnd < 0.42) return 0.0;

        float wobble = sin(st.y * 6.0 + rnd * 18.0) * 0.14;
        float dropY = sin(t * 1.4 + rnd * 12.0) * 0.22;
        vec2 dropPos = vec2((rnd - 0.5) * 0.45 + wobble, dropY);

        vec2 d = (f - dropPos) / grid;
        float dist = length(d);
        float dropHead = smoothstep(0.068, 0.018, dist);

        // Delicate wet trail above gliding bead
        float trailX = abs(f.x - dropPos.x);
        float trailY = smoothstep(dropPos.y, 0.48, f.y) * smoothstep(0.5, dropPos.y + 0.02, f.y);
        float trail = smoothstep(0.055, 0.012, trailX) * trailY * 0.35;

        return clamp(dropHead + trail, 0.0, 1.0);
      }

      void main() {
        float edgeDist = length((vUv - vec2(0.5, 0.48)) * vec2(1.15, 1.25));
        float edgeMist = smoothstep(0.32, 0.92, edgeDist);

        // Two overlapping scales of gliding raindrops + fine static mist droplets
        float dropsA = rainDropLayer(vUv, uTime * (0.95 + uSpeedFactor * 0.4), 7.5);
        float dropsB = rainDropLayer(vUv + vec2(0.37, 0.19), uTime * (0.65 + uSpeedFactor * 0.3), 13.5);
        float totalDrops = clamp(dropsA * 0.85 + dropsB * 0.65, 0.0, 1.0) * uRainIntensity;

        // Delicate melting snowflakes landing & clearing with wiper sweep
        float snowDots = 0.0;
        if (uSnowIntensity > 0.02) {
          vec2 sUv = vec2(vUv.x * uAspect, vUv.y) * 9.2;
          vec2 sCell = floor(sUv);
          vec2 sF = fract(sUv) - 0.5;
          float sRnd = wHash21(sCell + vec2(5.7, 23.4));
          float sCycle = fract(uTime * (0.22 + sRnd * 0.25) + sRnd * 5.0);
          float sLife = smoothstep(0.0, 0.12, sCycle) * smoothstep(0.95, 0.28, sCycle);
          vec2 sOff = (vec2(wHash21(sCell + 11.1), wHash21(sCell + 37.9)) - 0.5) * 0.55;
          float sSpot = smoothstep(0.095, 0.02, length(sF - sOff)) * step(0.58, sRnd) * sLife;
          snowDots = sSpot * uSnowIntensity;
        }

        // Subtle animated wiper sweep arc clearing center glass periodically during rain or snow
        float wiperAngle = sin(uTime * 2.4) * 0.95;
        vec2 pivot = vec2(0.5, -0.18);
        vec2 fromPiv = vUv - pivot;
        float ang = atan(fromPiv.x * uAspect, fromPiv.y);
        float rad = length(vec2(fromPiv.x * uAspect, fromPiv.y));
        float wiperTrail = smoothstep(0.0, 0.45, abs(ang - wiperAngle)) * step(rad, 1.08);
        float glassClear = mix(1.0, 0.38 + 0.62 * wiperTrail, step(rad, 1.06));
        totalDrops *= glassClear;
        snowDots *= glassClear;

        // Glass specular rim highlight on raindrops + crystalline corner frost haze
        vec3 dropCol = mix(uFogTint * 1.18, vec3(0.92, 0.96, 1.0), 0.55);
        float frostNoise = wVNoise(vUv * vec2(18.0 * uAspect, 18.0) + vec2(2.3, -4.1));
        float cornerFrost = smoothstep(0.42, 0.98, edgeDist) * (0.62 + 0.38 * frostNoise) * uSnowIntensity;

        // Humid condensation haze hugging windshield corners in thick fog/rain
        float mistAlpha = edgeMist * (uRainIntensity * 0.16 + uMistIntensity * 0.22);

        // Soft warm headlight volumetric scatter glow near lower-center in foggy rain/snow!
        float hlDist = length((vUv - vec2(0.5, 0.18)) * vec2(1.0, 1.6));
        float hlScatter = exp(-hlDist * hlDist * 4.5) * uHeadlightGlow * (uRainIntensity * 0.14 + uMistIntensity * 0.18 + uSnowIntensity * 0.12);

        vec3 col = mix(uFogTint, dropCol, clamp(totalDrops * 1.4, 0.0, 1.0));
        col = mix(col, vec3(0.86, 0.92, 0.98), clamp(cornerFrost * 0.95 + snowDots * 1.2, 0.0, 1.0));
        col += vec3(1.0, 0.91, 0.72) * hlScatter;

        float alpha = clamp(totalDrops * 0.42 + snowDots * 0.68 + cornerFrost * 0.34 + mistAlpha + hlScatter * 0.55, 0.0, 0.68);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `}),s=new ht(n,i);return o.add(s),{scene:o,camera:t,uniforms:e,dispose:()=>{n.dispose(),i.dispose()}}}const oo=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],ls={low:{id:"low",label:"流暢",maxDpr:1,shadowMapSize:512,shadowsEnabled:!1,chunksAhead:8,chunksBehind:2,treeMultiplier:.48,grassMultiplier:.42,cloudPuffs:18,terrainCols:28,terrainRows:12,snowFlakes:900,snowShedShadows:!1},balanced:{id:"balanced",label:"平衡",maxDpr:1.25,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:10,chunksBehind:2,treeMultiplier:.85,grassMultiplier:.8,cloudPuffs:28,terrainCols:36,terrainRows:14,snowFlakes:2e3,snowShedShadows:!0},ultra:{id:"ultra",label:"極致",maxDpr:1.5,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:13,chunksBehind:3,treeMultiplier:1.15,grassMultiplier:1.15,cloudPuffs:44,terrainCols:44,terrainRows:18,snowFlakes:3400,snowShedShadows:!0}};class Pv{mode="chase";baseFov=62;currentPos=new P;currentLook=new P;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;smoothedShedBlend=0;tmpPos=new P;tmpLook=new P;tmpUp=new P(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=Z(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=Z(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=Z(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=Z(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,s){const a=Math.min(t,.05),r=Math.abs(s.speedMs)*3.6,c=Z((r-50)*.08,0,12),l=(s.nitroTimer>.01?11.5:0)+(s.miniBoostTimer>.01?5.5:0)+(s.cwwBoostActive?4.5:0),h=this.mode==="orbit"?0:c+l,d=this.baseFov+h;if(Math.abs(n.fov-d)>.02&&(n.fov=Ft(n.fov,d,1-Math.exp(-7.5*a)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const b=Math.exp(-3.2*a);this.chaseGlanceYaw*=b,this.chaseGlancePitch*=b}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const b=Math.sin(e*26)*.0022*Z(r/80,0,1);this.tmpPos.y+=b,i.bodyGroup.localToWorld(this.tmpPos);const _=Z(s.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+_,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const E=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new P(0,0,1),s.bodyRoll*E),this.tmpUp.applyQuaternion(s.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const b=Z(s.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(b,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const u=s.roadSample.tunnelFactor>.05||s.roadSample.portalDist>-16?1:0,m=s.roadSample.snowShedFactor>.05?1:0;this.smoothedTunnelBlend=Ft(this.smoothedTunnelBlend,u,1-Math.exp(-5.5*a)),this.smoothedShedBlend=Ft(this.smoothedShedBlend,m,1-Math.exp(-5.5*a));const v=Math.max(this.smoothedTunnelBlend,this.smoothedShedBlend),g=Ft(4.9,4.75,this.smoothedShedBlend);if(this.mode==="orbit"){const b=s.position.clone().add(new P(0,i.type==="coach"?1.85:.95,0)),_=-s.roadSample.heading+this.orbitYaw,E=Ft(this.orbitDistance,Math.min(this.orbitDistance,6.4),v),T=Ft(this.orbitPitch,Math.min(this.orbitPitch,.24),v),S=Math.cos(T)*E,y=Math.sin(T)*E;if(this.tmpPos.set(b.x+Math.sin(_)*S,b.y+y,b.z+Math.cos(_)*S),v>.15){const C=s.roadSample.position.y+Math.min(4.85,g);this.tmpPos.y>C&&(this.tmpPos.y=Ft(this.tmpPos.y,C,v))}if(this.tmpLook.copy(b),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const C=1-Math.exp(-10*a);this.currentPos.lerp(this.tmpPos,C),this.currentLook.lerp(this.tmpLook,C)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const f=i.chaseOffset.clone(),M=(s.nitroTimer>.01?.95:0)+(s.cwwBoostActive?.45:0);if(f.z+=M,v>.01){const b=i.type==="coach"?4.2:2.35,_=i.type==="coach"?9.6:6.2;f.y=Ft(f.y,Math.min(f.y,b),v),f.z=Ft(f.z,Math.min(f.z,_),v)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const b=f.length(),_=Math.asin(Z(f.y/b,-.9,.9)),E=Z(_+this.chaseGlancePitch,.08,Ft(.95,.25,v));f.set(Math.sin(this.chaseGlanceYaw)*Math.cos(E)*b,Math.sin(E)*b,Math.cos(this.chaseGlanceYaw)*Math.cos(E)*b)}const w=Z(-s.roadSample.curvature*58,-1.35,1.35)*(1-v*.78),x=Z(-s.driftSlipAngle*2.15,-1.35,1.35)*(1-v*.72);if(f.x+=w+x,s.nitroTimer>.01||s.miniBoostTimer>.01){const b=s.cwwBoostActive?.052:s.nitroTimer>.01?.036:.02;f.x+=Math.sin(e*58)*b,f.y+=Math.cos(e*73)*b*.7}if(this.tmpPos.copy(f).applyQuaternion(s.travelQuaternion).add(s.position),v>.2){const b=s.roadSample.position.y+g;this.tmpPos.y>b&&(this.tmpPos.y=Ft(this.tmpPos.y,b,v))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=Z(s.roadSample.curvature*140,-3,3)+s.driftSlipAngle*2.2,this.tmpLook.applyQuaternion(s.travelQuaternion).add(s.position),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const b=1-Math.exp(-8.5*a),_=1-Math.exp(-11*a);this.currentPos.lerp(this.tmpPos,b),this.currentLook.lerp(this.tmpLook,_)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}const Wc={coupe:{exhausts:[new P(-.48,.36,2.26),new P(.48,.36,2.26)],rearWheels:[new P(-.88,.05,1.32),new P(.88,.05,1.32)],skidWidth:.25},moto:{exhausts:[new P(-.16,.54,1.18),new P(.16,.54,1.18)],rearWheels:[new P(0,.05,.82)],skidWidth:.22},coach:{exhausts:[new P(-.68,.52,4.92),new P(.68,.52,4.92)],rearWheels:[new P(-1.14,.06,2.55),new P(1.14,.06,2.55)],skidWidth:.34}},Us=96,zs=140,Vc=140;class Lv{root=new de;exhaustGroup=new de;flameOuterMeshes=[];flameCoreMeshes=[];flameOuterMat;flameCoreMat;exhaustLight;smokeMesh;sparkMesh;smokePool=[];sparkPool=[];smokeCursor=0;sparkCursor=0;smokeAccum=0;sparkAccum=0;skidGeo;skidPositions;skidAlphas;skidMesh;skidHead=0;prevWheelWorld=[null,null];skidEmitTimer=0;tmpMat=new re;tmpQuat=new $e;tmpScale=new P;tmpPos=new P;tmpRight=new P;tmpBack=new P;tmpUp=new P(0,1,0);tmpLookMat=new re;tmpLookTarget=new P;cAmber=new G("#ffaa28");cCyan=new G("#32e4ff");cCww=new G("#c878ff");cCoreWarm=new G("#fff5d2");cCoreBlue=new G("#e2fbff");cSmoke=new G("#dce2e6");activeType="coupe";constructor(){const t=new la(.16,1.55,10,1,!0);t.translate(0,.775,0),t.rotateX(Math.PI*.5);const e=new la(.085,.92,8,1,!0);e.translate(0,.46,0),e.rotateX(Math.PI*.5),this.flameOuterMat=new yn({color:"#32e4ff",transparent:!0,opacity:0,blending:Un,depthWrite:!1,side:Ne}),this.flameCoreMat=new yn({color:"#ffffff",transparent:!0,opacity:0,blending:Un,depthWrite:!1,side:Ne});for(let h=0;h<2;h++){const d=new ht(t,this.flameOuterMat),p=new ht(e,this.flameCoreMat);this.flameOuterMeshes.push(d),this.flameCoreMeshes.push(p),this.exhaustGroup.add(d,p)}this.exhaustLight=new Ws("#32e4ff",0,14,1.8),this.exhaustGroup.add(this.exhaustLight);const n=new fa(.36,1),i=new yn({color:"#dfe5ea",transparent:!0,opacity:.36,depthWrite:!1});this.smokeMesh=new He(n,i,Us),this.smokeMesh.frustumCulled=!1,this.smokeMesh.renderOrder=4;for(let h=0;h<Us;h++)this.smokePool.push({active:!1,pos:new P(0,-9999,0),vel:new P,age:0,maxAge:.7,baseScale:1,color:this.cSmoke.clone()}),this.tmpMat.makeScale(0,0,0),this.smokeMesh.setMatrixAt(h,this.tmpMat);this.smokeMesh.instanceMatrix.needsUpdate=!0,this.root.add(this.smokeMesh);const s=new Rt(.055,.055,.42),a=new yn({color:"#ffffff",transparent:!0,opacity:.95,blending:Un,depthWrite:!1});this.sparkMesh=new He(s,a,zs),this.sparkMesh.frustumCulled=!1,this.sparkMesh.renderOrder=5;for(let h=0;h<zs;h++)this.sparkPool.push({active:!1,pos:new P(0,-9999,0),vel:new P,age:0,maxAge:.32,baseScale:1,color:this.cAmber.clone()}),this.tmpMat.makeScale(0,0,0),this.sparkMesh.setMatrixAt(h,this.tmpMat),this.sparkMesh.setColorAt(h,this.cAmber);this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.root.add(this.sparkMesh);const r=Vc*2;this.skidPositions=new Float32Array(r*4*3),this.skidAlphas=new Float32Array(r*4);const c=[];for(let h=0;h<r;h++){const d=h*4;c.push(d,d+2,d+1,d+1,d+2,d+3)}this.skidGeo=new Le,this.skidGeo.setAttribute("position",new ae(this.skidPositions,3)),this.skidGeo.setAttribute("aAlpha",new ae(this.skidAlphas,1)),this.skidGeo.setIndex(c);const l=new sn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying float vAlpha;
        void main() {
          if (vAlpha < 0.01) discard;
          gl_FragColor = vec4(0.05, 0.06, 0.07, vAlpha * 0.56);
        }
      `});this.skidMesh=new ht(this.skidGeo,l),this.skidMesh.frustumCulled=!1,this.skidMesh.renderOrder=2,this.root.add(this.skidMesh)}attachToRig(t){this.activeType=t.type;const e=Wc[t.type];t.bodyGroup.add(this.exhaustGroup);for(let i=0;i<2;i++){const s=e.exhausts[Math.min(i,e.exhausts.length-1)];this.flameOuterMeshes[i].position.copy(s),this.flameCoreMeshes[i].position.copy(s)}const n=e.exhausts[0].clone().lerp(e.exhausts[e.exhausts.length-1],.5);this.exhaustLight.position.set(n.x,n.y+.12,n.z+.6),this.clearSkidHistory()}clearSkidHistory(){this.prevWheelWorld[0]=null,this.prevWheelWorld[1]=null}clearAll(){this.clearSkidHistory(),this.skidAlphas.fill(0),this.skidGeo.attributes.aAlpha.needsUpdate=!0;for(let t=0;t<Us;t++)this.smokePool[t].active=!1,this.tmpMat.makeScale(0,0,0),this.smokeMesh.setMatrixAt(t,this.tmpMat);this.smokeMesh.instanceMatrix.needsUpdate=!0;for(let t=0;t<zs;t++)this.sparkPool[t].active=!1,this.tmpMat.makeScale(0,0,0),this.sparkMesh.setMatrixAt(t,this.tmpMat);this.sparkMesh.instanceMatrix.needsUpdate=!0}update(t,e,n,i,s){const a=Math.min(t,.05),r=Wc[this.activeType],c=i.nitroTimer>.01,l=i.miniBoostTimer>.01,h=c?i.cwwBoostActive?1.35:1:l?.68:0;if(this.exhaustGroup.visible=h>.01&&!s,this.exhaustGroup.visible){const m=.86+Math.sin(e*62)*.14+Math.cos(e*95)*.08,v=h*(.9+m*.45),g=(.78+h*.36)*(.92+m*.12),f=i.cwwBoostActive?this.cCww:c?this.cCyan:this.cAmber,M=c||i.cwwBoostActive?this.cCoreBlue:this.cCoreWarm;this.flameOuterMat.color.copy(f),this.flameOuterMat.opacity=Z(.68*h,0,.88),this.flameCoreMat.color.copy(M),this.flameCoreMat.opacity=Z(.85*h,0,.96);for(let w=0;w<2;w++){const x=.94+Math.sin(e*55+w*2.1)*.1;this.flameOuterMeshes[w].scale.set(g,g,v*x),this.flameCoreMeshes[w].scale.set(g*.9,g*.9,v*.88*x)}this.exhaustLight.color.copy(f),this.exhaustLight.intensity=h*(6.5+m*3.5)}else this.exhaustLight.intensity=0;if(this.tmpBack.set(0,0,1).applyQuaternion(i.quaternion).normalize(),this.tmpRight.set(1,0,0).applyQuaternion(i.quaternion).normalize(),i.driftIntensity>.18&&i.speedMs>9){for(this.smokeAccum+=a*Ft(26,62,i.driftIntensity);this.smokeAccum>=1;){this.smokeAccum-=1;for(const g of r.rearWheels)this.tmpPos.copy(g),n.bodyGroup.localToWorld(this.tmpPos),this.spawnSmoke(this.tmpPos,this.tmpBack,this.tmpRight,i.driftDir,i.driftIntensity)}const m=i.driftTier>=2?120:i.driftTier===1?76:36;this.sparkAccum+=a*m*i.driftIntensity;const v=i.driftTier>=2?this.cCyan:this.cAmber;for(;this.sparkAccum>=1;){this.sparkAccum-=1;for(const g of r.rearWheels)this.tmpPos.copy(g),n.bodyGroup.localToWorld(this.tmpPos),this.spawnSpark(this.tmpPos,this.tmpBack,this.tmpRight,i.driftDir,v,i.speedMs)}if(this.skidEmitTimer+=a,this.skidEmitTimer>=.028){this.skidEmitTimer=0;for(let g=0;g<r.rearWheels.length;g++){const f=r.rearWheels[g].clone();n.bodyGroup.localToWorld(f),f.y=i.roadSample.position.y+.045;const M=this.prevWheelWorld[g];M&&M.distanceToSquared(f)<16&&M.distanceToSquared(f)>.04&&this.pushSkidQuad(M,f,r.skidWidth,i.driftIntensity),this.prevWheelWorld[g]=f}}}else this.clearSkidHistory(),this.smokeAccum=0,this.sparkAccum=0;let d=!1;for(let m=0;m<this.skidAlphas.length;m++)this.skidAlphas[m]>.004&&(this.skidAlphas[m]=Math.max(0,this.skidAlphas[m]-a*.09),d=!0);d&&(this.skidGeo.attributes.aAlpha.needsUpdate=!0);let p=!1;for(let m=0;m<Us;m++){const v=this.smokePool[m];if(!v.active)continue;if(p=!0,v.age+=a,v.age>=v.maxAge){v.active=!1,this.tmpMat.makeScale(0,0,0),this.smokeMesh.setMatrixAt(m,this.tmpMat);continue}const g=v.age/v.maxAge;v.pos.addScaledVector(v.vel,a),v.vel.multiplyScalar(Math.exp(-2.8*a)),v.vel.y+=1.6*a;const f=v.baseScale*(.45+g*2.15)*(1-g*g*.72);this.tmpQuat.setFromEuler(new vn(g*2,g*3,0)),this.tmpScale.set(f,f*.78,f),this.tmpMat.compose(v.pos,this.tmpQuat,this.tmpScale),this.smokeMesh.setMatrixAt(m,this.tmpMat)}p&&(this.smokeMesh.instanceMatrix.needsUpdate=!0);let u=!1;for(let m=0;m<zs;m++){const v=this.sparkPool[m];if(!v.active)continue;if(u=!0,v.age+=a,v.age>=v.maxAge){v.active=!1,this.tmpMat.makeScale(0,0,0),this.sparkMesh.setMatrixAt(m,this.tmpMat);continue}const g=v.age/v.maxAge;v.pos.addScaledVector(v.vel,a),v.vel.y-=11.5*a;const f=v.baseScale*(1-g*.8);this.tmpLookTarget.copy(v.pos).add(v.vel),this.tmpLookMat.lookAt(v.pos,this.tmpLookTarget,this.tmpUp),this.tmpQuat.setFromRotationMatrix(this.tmpLookMat),this.tmpScale.set(f*.75,f*.75,f*1.45),this.tmpMat.compose(v.pos,this.tmpQuat,this.tmpScale),this.sparkMesh.setMatrixAt(m,this.tmpMat)}u&&(this.sparkMesh.instanceMatrix.needsUpdate=!0)}spawnSmoke(t,e,n,i,s){const a=this.smokePool[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%Us,a.active=!0,a.age=0,a.maxAge=.48+Math.random()*.34,a.baseScale=(.62+Math.random()*.55)*(.7+s*.45),a.pos.copy(t).addScaledVector(n,(Math.random()-.5)*.25),a.pos.y+=.14,a.vel.copy(e).multiplyScalar(2.4+Math.random()*2.8).addScaledVector(n,-i*(1.2+Math.random()*2.4)),a.vel.y=.65+Math.random()*1.1}spawnSpark(t,e,n,i,s,a){const r=this.sparkCursor,c=this.sparkPool[r];this.sparkCursor=(this.sparkCursor+1)%zs,c.active=!0,c.age=0,c.maxAge=.16+Math.random()*.2,c.baseScale=.72+Math.random()*.65,c.pos.copy(t),c.pos.y+=.08,c.vel.copy(e).multiplyScalar(Z(a*.42,6,18)+Math.random()*5).addScaledVector(n,-i*(2.2+Math.random()*4.5)+(Math.random()-.5)*2.4),c.vel.y=1.4+Math.random()*3.4,this.sparkMesh.setColorAt(r,s),this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}pushSkidQuad(t,e,n,i){const s=e.x-t.x,a=e.z-t.z,r=Math.hypot(s,a)||1,c=-a/r*(n*.5),l=s/r*(n*.5),h=Vc*2,d=this.skidHead;this.skidHead=(this.skidHead+1)%h;const p=d*4,u=this.skidPositions,m=(g,f,M,w,x)=>{u[g*3]=f,u[g*3+1]=M,u[g*3+2]=w,this.skidAlphas[g]=x},v=Z(i*.95,.25,1);m(p,t.x-c,t.y,t.z-l,v),m(p+1,t.x+c,t.y,t.z+l,v),m(p+2,e.x-c,e.y,e.z-l,v),m(p+3,e.x+c,e.y,e.z+l,v),this.skidGeo.attributes.position.needsUpdate=!0,this.skidGeo.attributes.aAlpha.needsUpdate=!0}dispose(){this.flameOuterMat.dispose(),this.flameCoreMat.dispose();for(const t of this.flameOuterMeshes)t.geometry.dispose();for(const t of this.flameCoreMeshes)t.geometry.dispose();this.smokeMesh.geometry.dispose(),this.smokeMesh.material.dispose(),this.sparkMesh.geometry.dispose(),this.sparkMesh.material.dispose(),this.skidGeo.dispose(),this.skidMesh.material.dispose()}}function Xc(o,t,e){const n=oo.find(i=>i.id===t)??oo[0];return o==="moto"?Iv(n,e):o==="coach"?Fv(n,e):Dv(n,e)}function bl(o){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new Te(t);n.colorSpace=on;let i="";const s=(a,r,c,l,h)=>{const d=Math.round(a),p=Math.round(r),u=Math.round(l*12),m=`${d}|${p}|${c?1:0}|${u}|${h?1:0}`;if(m===i)return;i=m,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const v=(g,f,M,w,x)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(g,f,M,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=x,e.beginPath(),e.arc(g,f,M,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,w)))),e.stroke()};v(118,102,54,a/145,o),v(394,102,54,.18+l*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(d),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(p),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),c?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=h?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(h?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return s(0,3e3,!0,.3,!1),{texture:n,update:s}}function nu(o,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(o,128,52);const s=new Te(n);return s.colorSpace=on,s}function ca(o,t,e,n){const i=new de,s=new ve(o,o,t,24);s.rotateZ(Math.PI*.5);const a=new ht(s,e);a.castShadow=!0;const r=new ve(o*.64,o*.64,t+.015,16);r.rotateZ(Math.PI*.5);const c=new ht(r,n),l=new Rt(t+.024,o*1.12,o*.14);for(let h=0;h<3;h++){const d=new ht(l,e);d.rotation.x=h/3*Math.PI,i.add(d)}return i.add(a,c),i}function Tl(o,t,e,n,i){const s=new zf(16773590,0,110,Math.PI*.27,.58,1.35);s.position.set(0,1.05,-1.8);const a=new Xe;a.position.set(0,-1.4,-28),o.add(s,a),s.target=a;const r=new Oe(n*.85,i*.72);r.rotateX(-Math.PI*.5);const c=new yn({map:t.headlightBeam,color:new G("#ffe8be"),transparent:!0,opacity:0,blending:Un,depthWrite:!1}),l=new ht(r,c);l.position.set(0,.22,-i*.36-1.55),l.renderOrder=4,o.add(l);const h=new ia({map:t.lightGlow,color:new G("#fff2d4"),transparent:!0,opacity:0,blending:Un,depthWrite:!1});for(const d of e){const p=new Gs(h);p.position.copy(d),p.scale.set(.85,.85,.85),o.add(p)}return{spot:s,beamMat:c,spriteMat:h,dispose:()=>{r.dispose(),c.dispose(),h.dispose()}}}function Dv(o,t){const e=new de,n=new de,i=new de,s=new de;e.add(n),n.add(i,s);const a=new Ot({color:new G(o.hex),metalness:o.metalness,roughness:o.roughness}),r=new Ot({color:"#171b1f",roughness:.55,metalness:.25}),c=new Ot({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),l=new Ot({color:"#1d2023",roughness:.86,metalness:.05}),h=new Ot({color:"#cfd5dc",roughness:.26,metalness:.84}),d=new Ot({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),p=new Ot({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),u=new Ms;u.moveTo(-2.06,.34),u.lineTo(-2.12,.88),u.quadraticCurveTo(-1.85,.96,-1.1,.95),u.lineTo(.88,.92),u.quadraticCurveTo(1.6,.84,2.08,.64),u.quadraticCurveTo(2.18,.52,2.12,.32),u.lineTo(-2.06,.34);const m=new Fi(u,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});m.translate(0,0,-.86),m.rotateY(Math.PI*.5);const v=new ht(m,a);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const g=new Ms;g.moveTo(-1.62,.92),g.quadraticCurveTo(-.88,1.35,-.15,1.36),g.quadraticCurveTo(.38,1.34,.86,.92),g.lineTo(-1.62,.92);const f=new Fi(g,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});f.translate(0,0,-.62),f.rotateY(Math.PI*.5);const M=new ht(f,a);M.castShadow=!0,i.add(M);const w=new ht(new Rt(1.44,.28,.24),r);w.position.set(0,.38,2.14);const x=new ht(new Rt(1.82,.18,3.85),r);x.position.set(0,.32,.02),i.add(w,x);const b=new ht(new Oe(1.12,.62),c);b.position.set(0,1.15,1.26),b.rotation.x=-.96,i.add(b);const _=new ht(new Oe(1.16,.68),c);_.position.set(0,1.14,-.62),_.rotation.x=-.88,_.rotation.y=Math.PI,i.add(_);for(const H of[-1,1]){const tt=new ht(new Oe(1.52,.29),c);tt.position.set(H*.725,1.12,.18),tt.rotation.y=H*Math.PI*.5,i.add(tt)}for(const H of[-1,1]){const tt=new ht(new Rt(.22,.055,.12),r);tt.position.set(H*.94,.96,-.52);const U=new ht(new Rt(.18,.11,.15),a);U.position.set(H*1.03,.98,-.5),i.add(tt,U)}for(const H of[-1,1]){const tt=new ht(new Rt(.42,.085,.12),d);tt.position.set(H*.64,.68,-2.14),tt.rotation.y=H*-.18,i.add(tt)}const E=new ht(new Rt(1.66,.14,.08),r);E.position.set(0,.82,2.2),i.add(E);for(const H of[-1,1]){const tt=new ht(new Rt(.52,.085,.05),p);tt.position.set(H*.54,.82,2.23),i.add(tt)}const T=new ht(new ve(.055,.055,.03,16),h);T.rotation.x=Math.PI*.5,T.position.set(0,.82,2.24),i.add(T);const S=nu("TW-3275","#f5d238","#15181c"),y=new Ot({map:S,roughness:.42}),C=new ht(new Oe(.54,.19),y);C.position.set(0,.57,2.245),i.add(C);const N=[],k=[],X=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const H of X){const tt=new de;tt.position.set(H.x,.35,H.z);const U=ca(.35,.24,l,h);tt.add(U),n.add(tt),H.front&&N.push(tt),k.push(U)}const L=bl("#5bc4f5"),z=new Ot({color:"#15191d",roughness:.78}),ot=new ht(new Rt(1.56,.34,.52),z);ot.position.set(0,.82,-.78),s.add(ot);const W=new ht(new Rt(1.52,.06,1.05),a);W.position.set(0,.85,-1.55),W.rotation.x=.08,s.add(W);const at=new yn({map:L.texture}),et=new ht(new Oe(.42,.155),at);et.position.set(-.34,.95,-.62),et.rotation.x=-.18,s.add(et);const $=new de;$.position.set(-.34,.92,-.36),$.rotation.x=-.34;const pt=new ht(new ao(.165,.02,10,28),r),yt=new ht(new ve(.05,.05,.035,14),r);yt.rotation.x=Math.PI*.5;const V=new ht(new Rt(.3,.028,.02),h),K=new ht(new Rt(.032,.14,.02),h);K.position.y=-.08,$.add(pt,yt,V,K),s.add($);for(const H of[-1,1]){const tt=new ht(new Rt(.065,.58,.075),r);tt.position.set(H*.74,1.15,-.58),tt.rotation.x=.62,tt.rotation.z=H*.14,s.add(tt)}s.visible=!1;const st=Tl(n,t,[new P(-.64,.66,-2.2),new P(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:$,frontWheelPivots:N,spinningWheels:k,cockpitAnchor:new P(-.34,1.13,.04),hoodAnchor:new P(0,1.14,-.92),chaseOffset:new P(0,2.25,5.75),chaseLookOffset:new P(0,1.05,-8),halfWidth:1.02,setPaint:H=>{a.color.set(H.hex),a.metalness=H.metalness,a.roughness=H.roughness},setLights:(H,tt,U)=>{const ct=H?1:0,_t=Math.max(0,(U-.32)/.68);d.emissiveIntensity=H?2.1:.2,st.spot.intensity=ct*(10+_t*54),st.beamMat.opacity=ct*_t*.16,st.spriteMat.opacity=ct*(.18+_t*.42),p.emissiveIntensity=tt?2.8:H?.95+_t*.75:.22},updateDashboard:L.update,setCockpitViewMode:H=>{s.visible=H,i.visible=!H},dispose:()=>{st.dispose(),L.texture.dispose(),S.dispose()}}}function Iv(o,t){const e=new de,n=new de,i=new de,s=new de;e.add(n),n.add(i,s);const a=new Ot({color:new G(o.hex),metalness:o.metalness,roughness:o.roughness}),r=new Ot({color:"#14181c",roughness:.48,metalness:.35}),c=new Ot({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),l=new Ot({color:"#1b1e21",roughness:.86}),h=new Ot({color:"#d7dce2",roughness:.28,metalness:.82}),d=new Ot({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),p=new Ot({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),u=new Ms;u.moveTo(-.96,.46),u.lineTo(-1.08,.96),u.quadraticCurveTo(-.68,1.06,-.12,1.38),u.quadraticCurveTo(.48,1.44,.92,.96),u.quadraticCurveTo(1.22,.72,1.15,.44),u.lineTo(-.96,.46);const m=new Fi(u,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});m.translate(0,0,-.22),m.rotateY(Math.PI*.5);const v=m.attributes.position;for(let at=0;at<v.count;at++){const et=v.getZ(at);if(et>.2){const $=1-Math.min(.42,(et-.2)*.36);v.setX(at,v.getX(at)*$)}}m.computeVertexNormals();const g=new ht(m,a);g.castShadow=!0,i.add(g);const f=new ki(.42,18,14);f.scale(.88,1.04,1.52);const M=new ht(f,c);M.position.set(0,1.18,-.16),i.add(M);const w=new ht(new Rt(.3,.1,.08),d);w.position.set(0,.76,-1.24);const x=new ht(new Rt(.24,.46,.08),r);x.position.set(0,.76,1.15);const b=new ht(new Rt(.22,.1,.05),p);b.position.set(0,.94,1.19),i.add(w,x,b);const _=new de;_.position.set(0,.34,-.84);const E=ca(.34,.19,l,h);_.add(E);const T=ca(.35,.24,l,h);T.position.set(0,.35,.82),n.add(_,T);const S=bl("#38c7f4"),y=new Ot({color:"#252c34",roughness:.45,metalness:.38}),C=new ht(new Rt(.76,.24,.22),y);C.position.set(0,.995,-.88),C.rotation.x=-.24,s.add(C);const N=new ht(new Rt(.72,.032,.18),y);N.position.set(0,1.115,-.84),N.rotation.x=-.14,s.add(N);const k=new yn({map:S.texture}),X=new ht(new Oe(.56,.21),k);X.position.set(0,1.03,-.755),X.rotation.x=-.2,s.add(X);const L=new Ot({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const at of[-1,1]){const et=new ht(new Rt(.32,.032,.045),y);et.position.set(at*.46,.99,-.82),et.rotation.z=at*.34;const $=new ht(new Rt(.19,.105,.038),y);$.position.set(at*.62,1.075,-.8),$.rotation.y=at*-.18;const pt=new ht(new Oe(.16,.08),L);pt.position.set(at*.62,1.075,-.778),pt.rotation.y=at*-.18,s.add(et,$,pt)}const z=new de;z.position.set(0,.84,-.64);const ot=new ht(new ve(.018,.018,.56,10),y);ot.rotation.z=Math.PI*.5,z.add(ot),s.add(z),s.visible=!1;const W=Tl(n,t,[new P(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:z,frontWheelPivots:[_],spinningWheels:[E,T],cockpitAnchor:new P(0,1.21,-.1),hoodAnchor:new P(0,1.12,-.85),chaseOffset:new P(0,1.85,4.35),chaseLookOffset:new P(0,.92,-8),halfWidth:.62,setPaint:at=>{a.color.set(at.hex),a.metalness=at.metalness,a.roughness=at.roughness},setLights:(at,et,$)=>{const pt=at?1:0,yt=Math.max(0,($-.32)/.68);d.emissiveIntensity=at?2.2:.2,W.spot.intensity=pt*(12+yt*56),W.beamMat.opacity=pt*yt*.16,W.spriteMat.opacity=pt*(.2+yt*.42),p.emissiveIntensity=et?2.8:at?1+yt*.7:.22},updateDashboard:S.update,setCockpitViewMode:at=>{s.visible=at,i.visible=!at},dispose:()=>{W.dispose(),S.texture.dispose()}}}function Fv(o,t){const e=new de,n=new de,i=new de,s=new de;e.add(n),n.add(i,s);const a=new Ot({color:new G(o.hex),metalness:o.metalness*.7,roughness:o.roughness+.06}),r=new Ot({color:"#1a1f24",roughness:.55}),c=new Ot({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),l=new Ot({color:"#1d2023",roughness:.88}),h=new Ot({color:"#cfd6dc",roughness:.3,metalness:.8}),d=new Ot({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),p=new Ot({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),u=new Ms;u.moveTo(-4.7,.5),u.lineTo(-4.75,3.15),u.quadraticCurveTo(-4.65,3.35,-4.35,3.35),u.lineTo(3.95,3.35),u.quadraticCurveTo(4.65,3.32,4.78,2.55),u.lineTo(4.85,.85),u.quadraticCurveTo(4.82,.5,4.5,.5),u.lineTo(-4.7,.5);const m=new Fi(u,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});m.translate(0,0,-1.13),m.rotateY(Math.PI*.5);const v=new ht(m,a);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const g=new ht(new Rt(1.5,.24,3.2),a);g.position.set(0,3.52,-.4),i.add(g);const f=new ht(new Rt(2.34,1.85,.18),c);f.position.set(0,2.22,-4.84),f.rotation.x=.08;const M=new ht(new Rt(2.54,1.28,7.6),c);M.position.set(0,2.38,-.2);const w=new ht(new Rt(2.42,.26,9.2),r);w.position.set(0,.52,0),i.add(f,M,w);for(const et of[-1,1]){const $=new ht(new Rt(.16,.42,.18),r);$.position.set(et*1.42,2.35,-4.75);const pt=new ht(new Rt(.28,.06,.08),r);pt.position.set(et*1.32,2.52,-4.7),i.add($,pt)}for(const et of[-1,1]){const $=new ht(new Rt(.45,.14,.1),d);$.position.set(et*.84,.92,-4.92);const pt=new ht(new Rt(.42,.22,.08),p);pt.position.set(et*.92,1.15,4.84),i.add($,pt)}const x=nu("KKB-3275","#f3f4f2","#171c22"),b=new Ot({map:x,roughness:.45}),_=new ht(new Oe(.62,.22),b);_.position.set(0,.88,4.86),i.add(_);const E=[],T=[],S=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const et of S){const $=new de;$.position.set(et.x,.5,et.z);const pt=ca(.5,.34,l,h);$.add(pt),n.add($),et.front&&E.push($),T.push(pt)}const y=bl("#e8a825"),C=new Ot({color:"#1b2024",roughness:.78}),N=new ht(new Rt(2.32,.38,.72),C);N.position.set(0,1.72,-4.42),s.add(N);const k=new yn({map:y.texture}),X=new ht(new Oe(.48,.18),k);X.position.set(-.62,1.92,-4.34),X.rotation.x=-.35,s.add(X);const L=new de;L.position.set(-.62,1.88,-3.96),L.rotation.x=-.78;const z=new ht(new ao(.22,.022,10,28),r),ot=new ht(new Rt(.42,.032,.02),r);L.add(z,ot),s.add(L);const W=new ht(new Rt(2.38,.18,.36),r);W.position.set(0,2.86,-4.45),s.add(W);for(const et of[-1,1]){const $=new ht(new Rt(.09,1.25,.09),r);$.position.set(et*1.14,2.34,-4.46),s.add($)}s.visible=!1;const at=Tl(n,t,[new P(-.84,.92,-5),new P(.84,.92,-5)],9.2,44);return at.spot.position.set(0,1.25,-4.6),at.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:L,frontWheelPivots:E,spinningWheels:T,cockpitAnchor:new P(-.62,2.32,-3.55),hoodAnchor:new P(0,2.1,-4.85),chaseOffset:new P(0,4.1,10.6),chaseLookOffset:new P(0,1.9,-10),halfWidth:1.28,setPaint:et=>{a.color.set(et.hex),a.metalness=et.metalness*.7,a.roughness=et.roughness+.06},setLights:(et,$,pt)=>{const yt=et?1:0,V=Math.max(0,(pt-.32)/.68);d.emissiveIntensity=et?2.1:.2,at.spot.intensity=yt*(14+V*62),at.beamMat.opacity=yt*V*.18,at.spriteMat.opacity=yt*(.2+V*.42),p.emissiveIntensity=$?2.8:et?1+V*.7:.22,c.emissiveIntensity=et?.12+V*.36:0},updateDashboard:y.update,setCockpitViewMode:et=>{s.visible=et,i.visible=!et},dispose:()=>{at.dispose(),y.texture.dispose(),x.dispose()}}}const gn=2320,qc=Math.cos(.35),Yc=Math.sin(.35),$c=.8,Zc=.6,Jc=["南湖大山","中央尖山","奇萊北峰","合歡主峰","奇萊主山","畢祿山","屏風山","合歡北峰","石門山","志佳陽大山","無明山","鈴鳴山","閂山","審馬陣山","巴巴山","馬比杉山","雪山東峰","品田山","桃山","池有山","白姑大山","能高主峰","守城大山","合歡東峰"];class iu{noise;warpNoise;detailNoise;biomeTempNoise;biomeMoistNoise;seedInt;constructor(t){this.seedInt=ga(t),this.noise=new rs(this.seedInt),this.warpNoise=new rs(this.seedInt^1798476197),this.detailNoise=new rs(this.seedInt^739982445),this.biomeTempNoise=new rs(this.seedInt^1369957279),this.biomeMoistNoise=new rs(this.seedInt^2101095193)}sampleEcosystem(t,e,n){const i=(2640-n)/360,s=this.biomeTempNoise.fbm(t*42e-5+3.1,e*42e-5-6.7,3)*.95,a=this.biomeMoistNoise.fbm(t*38e-5-11.4,e*38e-5+8.9,3),r=this.detailNoise.fbm(t*56e-5+21.7,e*56e-5-14.2,3),c=Z(i*.56+s,-1.2,1.2),l=Z(.52+a*.92,0,1),h=Ht(.02,.34,r+a*.14),d=Ht(-.56,-.16,c)*(1-Ht(.32,.78,c)),p=Z(Ht(2860,3040,n)*.88+Ht(-.32,-.68,c)*.62,0,1.3),u=Z(Ht(.08,-.34,c)*Ft(1.15,.42,l)*(1-p*.65),0,1.2),m=Z(Ht(.26,-.22,c)*Ft(.55,1.15,l)*(1-p*.72),0,1.2),v=Z(h*d*1.45,0,1.4),g=Z(Ht(-.04,.48,c)*Ht(.38,.82,l),0,1.3),f=Z((1-Math.abs(c-.1)*1.4)*(.65+l*.55)*(1-v*.55),.08,1.1),M=Math.max(.001,g+f+v+m+u+p),w={subtropical:g/M,cypress:f/M,autumn:v/M,fir:m/M,bamboo:u/M,scree:p/M},x=[["subtropical",w.subtropical,"溪谷闊葉筆筒樹林帶"],["cypress",w.cypress,"紅檜扁柏神木霧林帶"],["autumn",w.autumn,"楓槭山毛櫸金秋林帶"],["fir",w.fir,"亞高山冷杉鐵杉純林帶"],["bamboo",w.bamboo,"高山玉山箭竹草原帶"],["alpine_scree",w.scree,"寒帶裸岩碎石荒原帶"]];let b=x[1];for(let _=0;_<x.length;_++)x[_][1]>b[1]&&(b=x[_]);return{id:b[0],name:b[2],moisture:l,temperature:c,autumn:Z(h*d,0,1),weights:w}}evalMusgraveMountain(t,e){let n=0,i=.54,s=0,a=1,r=t,c=e,l=0,h=0,d=0,p=0;for(let f=0;f<6;f++){const M=Z(this.noise.sample(r,c)*1.48,-1,1);let w=1-Math.abs(M);w=w*w;const x=w*a;n+=x*i,s+=i,f<2?(l+=w*i,h+=i):(d+=x*i,p+=i),a=Z(x*1.72+.16,.16,1);const b=($c*r-Zc*c)*2.08+7.13,_=(Zc*r+$c*c)*2.08-4.37;r=b,c=_,i*=.51}const u=Z(n/s,0,1),m=Z(l/h,0,1),v=Z(d/p,0,1),g=Z(1-m,0,1);return{ridge:u,macroRidge:m,fineSpurs:v,valleyTrough:g}}sampleFast(t,e){const n=t*qc-e*Yc,i=t*Yc+e*qc,s=this.warpNoise.fbm(n*52e-5+4.7,i*44e-5-8.3,3)*380,a=this.warpNoise.fbm(n*44e-5-13.1,i*52e-5+6.9,3)*380,r=n+s,c=i+a,l=this.warpNoise.fbm(r*.00165-6.2,c*.00165+11.4,2)*84,h=this.warpNoise.fbm(r*.00165+15.8,c*.00165-5.3,2)*84,d=r+l,p=c+h,u=this.detailNoise.fbm(t*28e-5+4.3,e*28e-5-7.1,3),m=this.detailNoise.fbm(t*24e-5-14.2,e*24e-5+9.6,3),v=this.detailNoise.fbm(t*52e-5+23.4,e*52e-5+17.8,3),g=Z(.5+u*.72,0,1),f=Ht(.06,.5,m+(.48-g)*.28),M=Ht(-.04,.45,g-.34-m*.25),w=Ht(.06,.38,v),x=Z(Ht(-.22,.34,-u*.45+m*.58+.16),0,1),b=Ht(.45,.9,1-g)*(1-f*.65),_=this.evalMusgraveMountain(d*.00138,p*86e-5),E=this.evalMusgraveMountain(d*.00172+19.4,p*.00148-11.7),T=this.detailNoise.iqMountainFbm(d*.0012-5.4,p*.0012+8.9,4,1.05),S=_.ridge*.76+E.ridge*.16+T*.14,y=_.macroRidge*.78+E.macroRidge*.22,C=Ft(185,110,b)+M*42+this.detailNoise.fbm(t*38e-5-7.1,e*38e-5+5.2,2)*28,N=Math.pow(Z(S,0,1.15),1.18),k=Ft(395,495,g)*Ft(1,1.08,f),X=Ht(.68,.96,_.valleyTrough),L=Ht(.72,.96,1-_.fineSpurs)*Ht(.25,.78,_.valleyTrough),z=X*54+L*26,ot=Math.max(0,N*k-z),W=Ht(.48,.18,S)*Ht(.56,.86,_.valleyTrough),at=(1-Z(_.valleyTrough,0,1))*520,et=this.detailNoise.fbm(d*.00105+19.7,p*.00105-14.3,2),$=Z(Ht(.032,.004,Math.abs(et))*Ht(.46,.78,_.valleyTrough)*Ht(.46,.16,S),0,1),pt=this.detailNoise.sample(d*.0032-8.4,p*.0032+12.6),yt=Z(Ht(.026,.003,Math.abs(pt))*Ht(.32,.76,_.valleyTrough)*Ht(.24,.58,S)*(.55+f*.45),0,1),V=Z(Math.max($,yt*.55),0,1),K=$*4.5+yt*1.4,st=b*Ht(.42,.78,W)*(1-$*.6),H=C+ot-K,tt=Z(y*.6+_.fineSpurs*.4,0,1),U=this.detailNoise.fbm(d*.0022+13.7,p*.0022-9.4,3),ct=Ht(355,515,H)*Ht(.46,.78,S)*Ht(-.18,.28,U),_t=Ht(.1,.42,U)*L*Ht(245,420,H),Pt=Z(ct*1+_t*.9,0,1);return{y:H,streamMask:V,waterfallMask:yt,uFactor:b,alluvialFloorMask:st,ridgeMask:tt,gorgeFactor:f,alpineGrassFactor:M,autumnFactor:w,moistureFactor:x,screeMask:Pt,majorValleyDistM:at,valleyFloorY:C}}evalDendriticGully(t,e,n,i,s,a){const r=Math.hypot(n,i),c=Ht(.16,.48,r)*(1-s*.94)*(1-a*.8);let l=0,h=0;if(c>.01&&r>.02){const p=-n/r,u=-i/r,m=-u,v=p,g=t*m+e*v,f=t*p+e*u,M=this.noise.fbm(t*.0105+3.1,e*.0105-5.7,2)*22,w=(g+M)*.092+Math.sin(f*.02)*.85,x=1-Math.abs(Math.sin(w)),b=Math.pow(1-x,1.55),_=this.noise.fbm(t*.023-11.2,e*.023+8.4,2)*9.5,E=(g*2+f*.45+_)*.105,T=1-Math.abs(Math.sin(E)),S=Math.pow(1-T,1.7)*(.35+.65*b);h=Z((b*.66+S*.34)*c,0,1),l=(b*4.2+S*1.8)*c}const d=this.noise.fbm(t*.022,e*.022,2)*(1+.8*(1-s));return{depth:l,gullyMask:h,fineMicro:d}}sample(t,e){const n=this.sampleFast(t,e),i=14,s=this.sampleFast(t+i,e).y,a=this.sampleFast(t,e+i).y,r=(s-n.y)/i,c=(a-n.y)/i,l=this.evalDendriticGully(t,e,r,c,n.alluvialFloorMask,n.streamMask);return{...n,y:n.y-l.depth+l.fineMicro,gullyMask:l.gullyMask}}sampleHeight(t,e){return this.sampleFast(t,e).y}getPeaksInBounds(t,e,n,i){const s=[],r=Math.floor(t/480)-1,c=Math.floor(e/480)+1,l=Math.floor(n/480)-1,h=Math.floor(i/480)+1;for(let d=l;d<=h;d++)for(let p=r;p<=c;p++){let u=(p+.5)*480,m=(d+.5)*480,v=-1e9;for(let b=-180;b<=180;b+=90)for(let _=-180;_<=180;_+=90){const E=u+_,T=m+b,S=this.sampleFast(E,T).y;S>v&&(v=S,u=E,m=T)}let g=!0;for(let b=0;b<8;b++){const _=b/8*Math.PI*2;if(this.sampleFast(u+Math.cos(_)*110,m+Math.sin(_)*110).y>v-2.5){g=!1;break}}if(!g||u<t||u>e||m<n||m>i)continue;const f=Math.round(gn+v);if(f<2700)continue;let M=!1;for(const b of s)if(Math.hypot(b.x-u,b.z-m)<340){M=!0;break}if(M)continue;const w=Math.abs(Math.imul(p,73856093)^Math.imul(d,19349663)^this.seedInt),x=Jc[w%Jc.length];s.push({id:`${p},${d}`,name:x,x:u,z:m,altitudeMeters:f})}return s}}const kv=7.4,un=kv*.5,Nv=2.35,Fn=un*.5,Qo=[{code:"台14甲",label:"合歡山公路",mapColor:"#38bdf8",shieldColor:"#1b5da3"},{code:"台8線",label:"中橫公路",mapColor:"#f59e0b",shieldColor:"#1b5da3"},{code:"台7甲",label:"中橫宜蘭支線",mapColor:"#34d399",shieldColor:"#1b5da3"},{code:"台21線",label:"新中橫公路",mapColor:"#fb7185",shieldColor:"#1b5da3"},{code:"投89線",label:"力行產業道路",mapColor:"#a78bfa",shieldColor:"#2d7a4f"}],Os=["大禹嶺","梨山","武嶺","昆陽","碧綠神木","慈恩","思源埡口","松雪樓","翠峰","鳶峰","關原","洛韶","福壽山","小風口","克難關","合歡溪口","天祥","華岡","梅峰","德基","佳陽","新白楊","金馬隧道口","武陵口"],Kc=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","關原隧道","匡廬隧道","金馬隧道","衡山隧道","翠峰隧道","雲嶺隧道","白楊隧道","奇萊隧道"],Fe=6,Uv=new P(0,1,0),Bo=256;function as(o){let t=o;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class zv{id;route;destinationName;startJunctionId;endJunctionId;branchSide;corridorHeading;length;minS;nodes;tunnels;snowSheds;slopeProtections;landmarks;turnouts;singleLanes;minX;maxX;minZ;maxZ;startOffsetNodes;constructor(t){this.id=t.id,this.route=t.route,this.destinationName=t.destinationName,this.startJunctionId=t.startJunctionId,this.endJunctionId=t.endJunctionId,this.branchSide=t.branchSide,this.corridorHeading=t.corridorHeading,this.nodes=t.nodes,this.startOffsetNodes=t.startOffsetNodes,this.tunnels=t.tunnels,this.snowSheds=t.snowSheds,this.slopeProtections=t.slopeProtections,this.landmarks=t.landmarks,this.turnouts=t.turnouts,this.singleLanes=t.singleLanes,this.minS=-t.startOffsetNodes*Fe,this.length=(t.nodes.length-1-t.startOffsetNodes)*Fe;let e=1/0,n=-1/0,i=1/0,s=-1/0;for(const a of t.nodes)a.x<e&&(e=a.x),a.x>n&&(n=a.x),a.z<i&&(i=a.z),a.z>s&&(s=a.z);this.minX=e,this.maxX=n,this.minZ=i,this.maxZ=s}getSingleLaneFactorAt(t){for(let e=0;e<this.singleLanes.length;e++){const n=this.singleLanes[e];if(!(t<n.sStart||t>n.sEnd))return t<n.sCoreStart?Ht(n.sStart,n.sCoreStart,t):t<=n.sCoreEnd?1:Ht(n.sEnd,n.sCoreEnd,t)}return 0}getHalfWidthAt(t){const e=this.length-t;if(e>=0&&e<42){const i=Ht(42,0,e);return un+i*1.45}if(this.branchSide!=="root"&&t>=0&&t<24){const i=Ht(24,0,t);return un+i*.7}const n=this.getSingleLaneFactorAt(t);return n>.001?Ft(un,Nv,n):un}getTurnoutExtrasAt(t){let e=0,n=0;for(let i=0;i<this.turnouts.length;i++){const s=this.turnouts[i];if(t<s.sStart||t>s.sEnd)continue;let a=0;t<s.sCoreStart?a=Ht(s.sStart,s.sCoreStart,t):t<=s.sCoreEnd?a=1:a=Ht(s.sEnd,s.sCoreEnd,t);const r=a*s.extraWidth;s.side<0?e=Math.max(e,r):n=Math.max(n,r)}return{left:e,right:n}}sample(t,e){const n=Z(t,this.minS,this.length),i=n/Fe+this.startOffsetNodes,s=Z(Math.floor(i),0,this.nodes.length-2),a=s+1,r=Z(i-s,0,1),c=this.nodes[s],l=this.nodes[a],h=this.nodes[Math.max(0,s-1)],d=this.nodes[Math.min(this.nodes.length-1,a+1)],p=r*r,u=p*r,m=Go(h.x,c.x,l.x,d.x,r,p,u),v=Go(h.y,c.y,l.y,d.y,r,p,u),g=Go(h.z,c.z,l.z,d.z,r,p,u),f=tr(h.x,c.x,l.x,d.x,r,p),M=tr(h.y,c.y,l.y,d.y,r,p),w=tr(h.z,c.z,l.z,d.z,r,p),x=Math.hypot(f,w)||1,b=Math.hypot(f,M,w)||1,_=Math.atan2(f,-w),E=Z(M/x,-.135,.135),T=Go(h.curvature,c.curvature,l.curvature,d.curvature,r,p,u),S=Ft(c.cliffSide,l.cliffSide,r),y=Ft(c.terrainY,l.terrainY,r),C=Ft(c.bridgeFactor,l.bridgeFactor,r),N=Ft(c.tunnelFactor,l.tunnelFactor,r),k=Ft(c.portalDist,l.portalDist,r),X=Ft(c.uFactor,l.uFactor,r),L=e??{edgeId:this.id,s:n,position:new P,tangent:new P,right:new P,up:new P,heading:0,curvature:0,grade:0,altitudeMeters:gn,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,snowShedFactor:0,snowShedCliffSide:0,snowShedPillarSpacing:5.6,turnoutExtraLeft:0,turnoutExtraRight:0,singleLaneFactor:0,uFactor:0,halfWidth:un};L.edgeId=this.id,L.s=n,L.position.set(m,v,g),L.tangent.set(f/b,M/b,w/b),L.right.crossVectors(L.tangent,Uv).normalize(),L.up.crossVectors(L.right,L.tangent).normalize();const z=Z(-T*2.2,-.055,.055);if(Math.abs(z)>1e-4){const W=Math.cos(z),at=Math.sin(z),et=L.right.x,$=L.right.y,pt=L.right.z,yt=L.up.x,V=L.up.y,K=L.up.z;L.right.set(et*W+yt*at,$*W+V*at,pt*W+K*at).normalize(),L.up.set(yt*W-et*at,V*W-$*at,K*W-pt*at).normalize()}L.heading=_,L.curvature=T,L.grade=E,L.altitudeMeters=gn+v,L.cliffSide=S,L.bankAngle=z,L.terrainY=y,L.bridgeFactor=C,L.bridgeClearance=Math.max(0,v-y),L.tunnelFactor=N,L.portalDist=k,L.snowShedFactor=0,L.snowShedCliffSide=0,L.snowShedPillarSpacing=5.6;for(let W=0;W<this.snowSheds.length;W++){const at=this.snowSheds[W];if(n>=at.sEnter&&n<=at.sExit){const et=Ht(0,4,n-at.sEnter),$=Ht(0,4,at.sExit-n);L.snowShedFactor=Math.min(et,$),L.snowShedCliffSide=at.cliffSide,L.snowShedPillarSpacing=at.pillarSpacing;break}}const ot=this.getTurnoutExtrasAt(n);return L.turnoutExtraLeft=ot.left,L.turnoutExtraRight=ot.right,L.singleLaneFactor=this.getSingleLaneFactorAt(n),L.uFactor=X,L.halfWidth=this.getHalfWidthAt(n),L}}class jc{tectonic;edges=new Map;junctions=new Map;rootEdgeId=0;rng;windingNoise;spatialGrid=new Map;globalSpineHeading=.25;nextEdgeId=0;nextJunctionId=1;nextTunnelId=1;nextSnowShedId=1;nextLandmarkId=1;nextTurnoutId=1;junctionNameCursor=0;version=1;constructor(t){this.tectonic=new iu(t);const e=ga(t);this.rng=va(e^1367130551),this.windingNoise=new rs(e^49734321),this.initNetwork()}getGraphVersion(){return this.version}getEdge(t){return this.edges.get(t)??this.edges.get(this.rootEdgeId)}getJunction(t){return this.junctions.get(t)}getAllLandmarks(){const t=[];for(const e of this.edges.values())for(let n=0;n<e.landmarks.length;n++)t.push(e.landmarks[n]);return t}getLandmarkById(t){for(const e of this.edges.values())for(let n=0;n<e.landmarks.length;n++)if(e.landmarks[n].id===t)return e.landmarks[n]}sample(t,e,n){return this.getEdge(t).sample(e,n)}indexEdgeSpatial(t){for(let e=0;e<t.nodes.length;e+=6){const n=t.nodes[e],i=Math.floor(n.x/Bo),s=Math.floor(n.z/Bo),a=`${i},${s}`;let r=this.spatialGrid.get(a);r||(r=[],this.spatialGrid.set(a,r)),r.push({x:n.x,z:n.z,edgeId:t.id,junctionA:t.startJunctionId,junctionB:t.endJunctionId})}}initNetwork(){let t=0,e=0,n=.28,i=1/0;for(let h=-360;h<=360;h+=60)for(let d=-360;d<=360;d+=60){const p=this.tectonic.sampleFast(d,h),u=this.tectonic.sampleHeight(d-26,h),m=this.tectonic.sampleHeight(d+26,h),v=this.tectonic.sampleHeight(d,h-26),g=this.tectonic.sampleHeight(d,h+26),f=(m-u)/52,M=(g-v)/52,w=Math.hypot(f,M),x=Math.abs(w-.46)*260,b=p.y-p.valleyFloorY,_=Math.abs(b-115)*1.35,E=p.streamMask*700+p.waterfallMask*500+p.alluvialFloorMask*240,T=w>.05?Math.atan2(-M,-f):.28,S=x+_+E;S<i&&(i=S,t=d,e=h,n=T)}this.globalSpineHeading=n;const a=this.tectonic.sample(t,e).y+.4,r=this.pickJunctionName(),c=this.buildSmoothEdge({id:this.nextEdgeId++,route:Qo[0],destinationName:r,startJunctionId:null,branchSide:"root",startX:t,startY:a,startZ:e,startHeading:n,corridorHeading:n,startGrade:.012,targetLength:6240,backLeadNodes:24,initialTurnBias:0,depth:0});this.edges.set(c.id,c),this.indexEdgeSpatial(c);const l=this.junctions.get(c.endJunctionId);l&&this.expandJunction(l.id)}pickJunctionName(){const t=this.junctionNameCursor++;if(t<Os.length)return Os[t];const e=Os[t%Os.length],n=Math.floor(t/Os.length)+1;return`${e} ${n}號口`}pickChildRoutes(t){const e=Qo.filter(i=>i.code!==t.code),n=e[Math.floor(this.rng()*e.length)];return this.rng()<.5?[t,n]:[n,t]}ensureExpandedAround(t,e,n=2e3,i=1){let s=0;const a=n*n;if(e!==void 0){const c=this.edges.get(e);if(c){const l=this.junctions.get(c.endJunctionId);l&&!l.expanded&&(l.x-t.x)**2+(l.z-t.z)**2<=a&&(this.expandJunction(l.id),s++)}}if(s>=i)return!0;const r=[];for(const c of this.junctions.values()){if(c.expanded)continue;const l=c.x-t.x,h=c.z-t.z,d=l*l+h*h;d<=a&&r.push({id:c.id,dSq:d})}r.sort((c,l)=>c.dSq-l.dSq);for(const c of r){if(s>=i)break;this.expandJunction(c.id),s++}return s>0}expandJunction(t){const e=this.junctions.get(t);if(!e||e.expanded)return;e.expanded=!0;const i=(e.parentEdgeId!==null?this.edges.get(e.parentEdgeId):void 0)?.route??Qo[0],[s,a]=this.pickChildRoutes(i),r=-(.52+this.rng()*.16),c=.52+this.rng()*.16,l=M=>{const w=as(M-this.globalSpineHeading);return this.globalSpineHeading+Z(w,-1.24,1.24)},h=l(e.corridorHeading-(.34+this.rng()*.18)),d=l(e.corridorHeading+(.34+this.rng()*.18)),p=7200+Math.floor(this.rng()*400)*Fe,u=7200+Math.floor(this.rng()*400)*Fe,m=this.pickJunctionName(),v=this.pickJunctionName(),g=this.buildSmoothEdge({id:this.nextEdgeId++,route:s,destinationName:m,startJunctionId:e.id,branchSide:"left",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:h,startGrade:e.grade,targetLength:p,backLeadNodes:0,initialTurnBias:r,depth:e.depth+1});this.edges.set(g.id,g),this.indexEdgeSpatial(g),e.leftEdgeId=g.id;const f=this.buildSmoothEdge({id:this.nextEdgeId++,route:a,destinationName:v,startJunctionId:e.id,branchSide:"right",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:d,startGrade:e.grade,targetLength:u,backLeadNodes:0,initialTurnBias:c,depth:e.depth+1});this.edges.set(f.id,f),this.indexEdgeSpatial(f),e.rightEdgeId=f.id,this.version++}sampleRoadRepulsion(t,e,n){let i=0;const s=240,a=Math.floor(t/Bo),r=Math.floor(e/Bo),c=n!==null?this.junctions.get(n):void 0;for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){const d=this.spatialGrid.get(`${a+h},${r+l}`);if(d)for(let p=0;p<d.length;p++){const u=d[p];if(c&&(u.junctionB===c.id||u.junctionA===c.id)&&Math.hypot(u.x-c.x,u.z-c.z)<160)continue;const m=Math.hypot(t-u.x,e-u.z);if(m<s){const v=1-m/s;i+=v*v*320}}}return i}buildSmoothEdge(t){const i=Math.max(80,Math.round(t.targetLength/Fe)),s=[],a=[],r=Math.cos(t.corridorHeading),c=Math.sin(t.corridorHeading);if(t.backLeadNodes>0){const Y=[];let F=t.startX,q=t.startY,ft=t.startZ,B=0;const dt=Math.sin(t.startHeading),bt=Math.cos(t.startHeading),Nt=bt,It=dt;for(let Gt=1;Gt<=t.backLeadNodes;Gt++){F-=dt*Fe,ft+=bt*Fe;const Yt=this.tectonic.sampleFast(F,ft),le=Z((Yt.y+.4-q)/38,-.068,.068);B=Ft(B,le,.25),q+=B*Fe;const J=this.tectonic.sampleHeight(F-Nt*24,ft-It*24),zt=this.tectonic.sampleHeight(F+Nt*24,ft+It*24);Y.push({s:-Gt*Fe,x:F,y:q,z:ft,terrainY:Yt.y,heading:t.startHeading,curvature:0,grade:-B,cliffSide:Z((J-zt)/11,-1,1),bridgeFactor:Ht(2.8,5,q-Yt.y),tunnelFactor:0,portalDist:-999,uFactor:Yt.uFactor})}Y.reverse(),s.push(...Y)}const l=this.tectonic.sampleFast(t.startX,t.startZ),h=Math.cos(t.startHeading),d=Math.sin(t.startHeading),p=Z((this.tectonic.sampleHeight(t.startX-h*24,t.startZ-d*24)-this.tectonic.sampleHeight(t.startX+h*24,t.startZ+d*24))/11,-1,1);s.push({s:0,x:t.startX,y:t.startY,z:t.startZ,terrainY:l.y,heading:t.startHeading,curvature:0,grade:Z(t.startGrade,-.118,.118),cliffSide:p,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:l.uFactor});const u=t.branchSide==="right"?-1:1,m=t.branchSide==="root"?0:12,v=t.startHeading+t.initialTurnBias,g=10,f=[];let M=1850+this.rng()*950;for(;M<t.targetLength-1100;)f.push(M),M+=3500+this.rng()*1400;let w=t.startHeading,x=this.rng()*Math.PI*2,b=0;for(let Y=1;Y<=i;Y++){const F=s[s.length-1],q=Y*Fe;F.terrainY-F.y>9.5?b++:b=0;const ft=this.windingNoise.fbm(F.x*72e-5+3.7,F.z*72e-5-8.1,2),B=Ht(-.32,.34,ft),dt=Ft(.024,.056,B),bt=Ft(.0028,.0072,B);let Nt=F.curvature,It=F.heading;if(Y<=m){const qe=Y/m,Ye=Ft(t.startHeading,v,Ht(0,1,qe)),Wt=Z(as(Ye-F.heading)/22,-.022,.022);Nt=Z(F.curvature+Z(Wt-F.curvature,-.0024,.0024),-.022,.022),It=F.heading+(F.curvature+Nt)*.5*Fe}else if(Y>i-g)Nt=Ft(F.curvature,0,.34),It=F.heading+(F.curvature+Nt)*.5*Fe;else{if(Y%2===1||Y===m+1){let Wt=!1;for(let mt=0;mt<f.length;mt++){const Dt=f[mt];if(q>=Dt&&q<=Dt+135){Wt=!0;break}}const ee=Ft(.011,.028,B);x+=ee*(Fe*2);const ce=Math.sin(x)*Ft(.45,1.32,B)+this.windingNoise.sample(q*.0048,t.id*7.3)*Ft(.28,.65,B),he=F.x-t.startX,fe=F.z-t.startZ,se=he*r+fe*c,R=Z(-se/1350,-.48,.48),O=t.corridorHeading+R+ce,it=b>40;let lt=F.heading,j=1/0;for(let mt=-5;mt<=5;mt++){const Dt=mt*.24,kt=F.heading+Dt,Ut=Math.sin(kt),$t=Math.cos(kt),Kt=Math.abs(as(kt-t.corridorHeading));if(Kt>2.02)continue;const Tt=F.x+Ut*30,At=F.z-$t*30,jt=F.x+Ut*72,te=F.z-$t*72,Et=this.tectonic.sampleFast(Tt,At),Qt=this.tectonic.sampleFast(jt,te),Vt=Math.sin(q*.0046+t.id*1.9)*90+Math.sin(q*.0019+t.id*.7)*70,ue=Qt.valleyFloorY+Ft(125,78,Qt.uFactor)+Qt.alpineGrassFactor*52+Vt,oe=it?9.5:Wt?.45:4.2,me=Math.max(0,Et.y-(F.y+5.8))*oe,Pe=Math.max(0,Qt.y-(F.y+11.5))*(oe*.48),ge=Math.max(0,F.y-3.6-Et.y),Ie=Math.max(0,F.y-6.8-Qt.y),pe=ge*9.5+ge*ge*.35,Ae=Ie*4.8+Ie*Ie*.12,ye=Math.abs(Et.y-F.y)*(Wt&&!it?.25:.62),Ee=Math.abs(Qt.y-Ft(F.y,ue,.34))*.78,Re=Et.streamMask*260+Qt.streamMask*140+Et.waterfallMask*220+Et.alluvialFloorMask*160,je=$t,Je=Ut,ai=this.tectonic.sampleHeight(Tt-je*18,At-Je*18),Ts=this.tectonic.sampleHeight(Tt+je*18,At+Je*18),zi=Math.abs(ai-Ts),ou=(ai-Ts)*u>3?-22:0,au=Math.max(ai,Ts)>Et.y+3.5?-34:28,ru=(zi>5.5?-28:zi<1.8?22:0)+ou+au,Al=Math.abs(as(kt-O)),lu=Math.max(0,Kt-.72)**2*85+Kt*Kt*14+Al*Al*Ft(36,78,B),cu=!it&&Wt&&Qt.y-F.y>11&&Qt.y-F.y<42?-75:0,hu=Y>20?this.sampleRoadRepulsion(jt,te,t.startJunctionId):0,uu=Dt*Dt*Ft(30,8,B),Cl=me+Pe+pe+Ae+ye+Ee+Re+ru+lu+cu+hu+uu;Cl<j&&(j=Cl,lt=kt)}w=lt}const qe=as(w-F.heading),Ye=Z(qe/Ft(26,14.5,B),-dt,dt);Nt=Z(F.curvature+Z(Ye-F.curvature,-bt,bt),-dt,dt),It=F.heading+(F.curvature+Nt)*.5*Fe}const Gt=(F.heading+It)*.5,Yt=F.x+Math.sin(Gt)*Fe,le=F.z-Math.cos(Gt)*Fe,J=this.tectonic.sampleFast(Yt,le),zt=J.y,St=Math.cos(It),Lt=Math.sin(It),Xt=this.tectonic.sampleHeight(Yt-St*24,le-Lt*24),qt=this.tectonic.sampleHeight(Yt+St*24,le+Lt*24),ie=Z((Xt-qt)/11,-1,1),ke=Ft(F.cliffSide,ie,.14),Ge=this.tectonic.sampleHeight(Yt+Math.sin(It)*26,le-Math.cos(It)*26),we=this.tectonic.sampleHeight(Yt+Math.sin(It)*56,le-Math.cos(It)*56),Ze=Ht(i-16,i,Y),rn=(Math.sin(q*.0058+t.id*1.9)*18+Math.sin(q*.0023+t.id*.7)*26)*(1-Ze*.85),Yn=Ft(zt*.78+Ge*.16+we*.06+.35+rn*.25,zt+.35,Ze*.8),Pn=Z((Yn-F.y)/34,-.118,.118),ln=Z(F.grade+Z(Pn-F.grade,-.0098,.0098),-.118,.118),zn=F.y+ln*Fe,On=Z(Math.min(zn,zt+4.8),90,820),$n=On-zt,xe=Y>10&&Y<i-10?Ht(2.8,4.6,$n):0,en=Ft(F.bridgeFactor,xe,.28);s.push({s:q,x:Yt,y:On,z:le,terrainY:zt,heading:It,curvature:Nt,grade:ln,cliffSide:ke,bridgeFactor:en,tunnelFactor:0,portalDist:-999,uFactor:J.uFactor})}const _=t.backLeadNodes+(t.branchSide==="root"?1:2),E=s.length-3;if(E-_>6){const Y=new Float64Array(s.length),F=new Float64Array(s.length),q=new Float64Array(s.length);for(let ft=0;ft<2;ft++){for(let B=_;B<=E;B++){const dt=s[B-1],bt=s[B],Nt=s[B+1];Y[B]=dt.x*.2+bt.x*.6+Nt.x*.2,F[B]=dt.y*.24+bt.y*.52+Nt.y*.24,q[B]=dt.z*.2+bt.z*.6+Nt.z*.2}for(let B=_;B<=E;B++)s[B].x=Y[B],s[B].y=F[B],s[B].z=q[B]}}for(let Y=_;Y<=E;Y++){const F=s[Y],q=this.tectonic.sampleHeight(F.x,F.z);F.terrainY=q,F.y>q+5&&(F.y=q+5)}const T=.115*Fe;for(let Y=0;Y<14;Y++){for(let F=_;F<=E;F++)s[F].y>s[F-1].y+T&&(s[F].y=s[F-1].y+T);for(let F=E;F>=_;F--)s[F].y>s[F+1].y+T&&(s[F].y=s[F+1].y+T)}if(E-_>6){const Y=new Float64Array(s.length);for(let F=0;F<3;F++){for(let q=_;q<=E;q++)Y[q]=Math.min(s[q].terrainY+5.2,s[q-1].y*.25+s[q].y*.5+s[q+1].y*.25);for(let q=_;q<=E;q++)s[q].y=Y[q]}}for(let Y=1;Y<s.length-1;Y++){const F=s[Y-1],q=s[Y],ft=s[Y+1],B=ft.x-F.x,dt=ft.y-F.y,bt=ft.z-F.z,Nt=Math.hypot(B,bt)||1;q.heading=Math.atan2(B,-bt),q.grade=Z(dt/Nt,-.125,.125),q.terrainY=this.tectonic.sampleHeight(q.x,q.z);const It=Y-t.backLeadNodes,Gt=It<10||It>i-10;q.bridgeFactor=Gt?0:Ht(2.9,4.7,q.y-q.terrainY)}const S=s[s.length-1],y=s[s.length-2];S.heading=Math.atan2(S.x-y.x,-(S.z-y.z)),S.grade=Z((S.y-y.y)/(Math.hypot(S.x-y.x,S.z-y.z)||1),-.125,.125),S.terrainY=this.tectonic.sampleHeight(S.x,S.z),S.bridgeFactor=0;for(let Y=1;Y<s.length-1;Y++){const F=s[Y-1],q=s[Y],ft=s[Y+1],B=as(ft.heading-F.heading),dt=Math.hypot(ft.x-F.x,ft.z-F.z)||Fe*2;q.curvature=Z(B/dt,-.056,.056)}const C=t.backLeadNodes+45,N=s.length-36;let k=-1,X=0,L=-999;for(let Y=C;Y<=N;Y++){const F=s[Y],q=F.terrainY-F.y;if(q>=13.5&&Y>L+225)k<0?(k=Y,X=q):q>X&&(X=q);else if(k>=0){const ft=Y-1;if(ft-k>=13&&X>=19){const dt=s[k].s,bt=s[ft].s,Nt=this.nextTunnelId++,It=Kc[(Nt-1)%Kc.length];a.push({id:Nt,edgeId:t.id,name:It,sEnter:dt,sExit:bt,length:bt-dt}),L=ft;for(let Gt=Math.max(t.backLeadNodes+6,k-6);Gt<=Math.min(s.length-8,ft+6);Gt++){const Yt=s[Gt];if(Gt>=k&&Gt<=ft)Yt.tunnelFactor=1,Yt.bridgeFactor=0,Yt.portalDist=Math.min(Yt.s-dt,bt-Yt.s);else if(Yt.tunnelFactor<.5){const J=-Math.min(Math.abs(Yt.s-dt),Math.abs(bt-Yt.s));J>Yt.portalDist&&(Yt.portalDist=J)}}}k=-1,X=0}}for(let Y=0;Y<2;Y++)for(let F=t.backLeadNodes+2;F<s.length-2;F++)s[F].tunnelFactor>.5||(s[F].bridgeFactor=s[F-1].bridgeFactor*.25+s[F].bridgeFactor*.5+s[F+1].bridgeFactor*.25);const z=[],ot=[],W=(Y,F,q=0)=>{for(let ft=0;ft<F.length;ft++)if(Y>=F[ft].sEnter-q&&Y<=F[ft].sExit+q)return!0;return!1},at=(Y,F)=>{const q=Math.cos(Y.heading)*F,ft=Math.sin(Y.heading)*F;return this.tectonic.sampleHeight(Y.x+q*20,Y.z+ft*20)-Y.y},et=(Y,F,q)=>{if(Y<100||F>t.targetLength-100||F-Y<42)return!1;for(const dt of a)if(dt.id!==q&&F>dt.sEnter-24&&Y<dt.sExit+24)return!1;for(const dt of z)if(F>dt.sEnter-950&&Y<dt.sExit+950)return!1;const ft=Z(Math.round(Y/Fe)+t.backLeadNodes,0,s.length-1),B=Z(Math.round(F/Fe)+t.backLeadNodes,0,s.length-1);for(let dt=ft;dt<=B;dt+=2)if(s[dt].bridgeFactor>.05)return!1;return!0};for(let Y=0;Y<a.length;Y++){const F=a[Y];if(this.rng()<.2){const q=Math.round((46+this.rng()*24)/6)*6,ft=F.sEnter-q,B=F.sEnter;if(et(ft,B,F.id)){const dt=Z(Math.round((ft+B)*.5/Fe)+t.backLeadNodes,0,s.length-1),bt=s[dt].cliffSide>=0?-1:1;z.push({id:this.nextSnowShedId++,sEnter:ft,sExit:B,length:q,cliffSide:bt,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!0,portalSide:"enter",tunnelName:F.name,tunnelLength:F.length}),F.shedOnEnter=!0}}if(this.rng()<.08){const q=Math.round((44+this.rng()*20)/6)*6,ft=F.sExit,B=F.sExit+q;if(et(ft,B,F.id)){const dt=Z(Math.round((ft+B)*.5/Fe)+t.backLeadNodes,0,s.length-1),bt=s[dt].cliffSide>=0?-1:1;z.push({id:this.nextSnowShedId++,sEnter:ft,sExit:B,length:q,cliffSide:bt,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!0,portalSide:"exit",tunnelName:F.name,tunnelLength:F.length}),F.shedOnExit=!0}}}const $=1;let pt=0,yt=-1,V=-1;const K=420,st=t.targetLength-320;for(let Y=t.backLeadNodes;Y<s.length-16;Y++){const F=s[Y];if(F.s<K||F.s>st||pt>=$){yt=-1;continue}const q=F.cliffSide>=0?-1:1;if(F.bridgeFactor<.05&&F.tunnelFactor<.05&&!W(F.s,a,160)&&!W(F.s,z,1100)&&at(F,q)>=7.2&&(yt<0||q===V)){yt<0&&(yt=Y,V=q);const B=F.s-s[yt].s;if(B>=92){const dt=Z(B,48,120),bt=s[yt].s,Nt=bt+dt;this.rng()<.28&&et(bt,Nt)&&(z.push({id:this.nextSnowShedId++,sEnter:bt,sExit:Nt,length:dt,cliffSide:V,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!1,portalSide:"none"}),pt++),yt=-1}}else{if(yt>=0){const B=s[yt].s,dt=F.s-Fe,bt=dt-B;if(bt>=58&&et(B,dt)&&this.rng()<.22){const Nt=Math.min(bt,114);z.push({id:this.nextSnowShedId++,sEnter:B,sExit:B+Nt,length:Nt,cliffSide:V,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!1,portalSide:"none"}),pt++}}yt=-1}}z.sort((Y,F)=>Y.sEnter-F.sEnter);let H=-1,tt=-1,U=0;const ct=10;for(let Y=t.backLeadNodes;Y<s.length-14;Y++){const F=s[Y];if(ot.length>=ct||F.s<80||F.s>t.targetLength-110){H=-1;continue}const q=F.cliffSide>=0?-1:1;if(F.bridgeFactor<.08&&F.tunnelFactor<.05&&!W(F.s,a,18)&&!W(F.s,z,12)&&at(F,q)>=5.2&&(H<0||q===tt))H<0&&(H=Y,tt=q),F.s-s[H].s>=78&&(ot.push({sStart:s[H].s,sEnd:F.s,cliffSide:tt,kind:U%2===0?"shotcrete_grid":"rockfall_net"}),U++,H=-1);else{if(H>=0){const B=s[H].s,dt=F.s-Fe;dt-B>=36&&(ot.push({sStart:B,sEnd:dt,cliffSide:tt,kind:U%2===0?"shotcrete_grid":"rockfall_net"}),U++)}H=-1}}const _t=[],Pt=[],Ct=["松嶺山莊","合歡避難小屋","翠峰山屋","奇萊驛站","雲嵐山莊"],I=["昆陽觀景台","碧綠雲海台","鳶峰遠眺台","合歡溪谷台","稜線視野台"],Zt=(Y,F)=>{if(Y<145||F>t.targetLength-145)return!1;for(const B of a)if(F>B.sEnter-120&&Y<B.sExit+120)return!1;for(const B of z)if(F>B.sEnter-32&&Y<B.sExit+32)return!1;for(const B of Pt)if(F>B.sStart-460&&Y<B.sEnd+460)return!1;const q=Z(Math.round(Y/Fe)+t.backLeadNodes,0,s.length-1),ft=Z(Math.round(F/Fe)+t.backLeadNodes,0,s.length-1);for(let B=q;B<=ft;B+=2)if(s[B].bridgeFactor>.08)return!1;return!0},Mt=(Y,F,q)=>{const ft=s[Y],B=F==="alpine_lodge"?42:34,dt=ft.s-B*.5,bt=ft.s+B*.5,Nt=dt-18,It=bt+18;if(!Zt(Nt,It))return;const Gt=Math.round(gn+ft.y),le=ft.cliffSide>=0?1:-1,J=F==="alpine_lodge"?4:F==="wuling_arch"?4.2:3.6,zt=this.nextLandmarkId++,St=this.nextTurnoutId++;let Lt="";F==="wuling_arch"?Lt=Gt>=3240?"武嶺雲境牌樓":`雲嶺 ${Gt} 牌樓`:F==="alpine_lodge"?Lt=Ct[(zt-1)%Ct.length]:Lt=I[(zt-1)%I.length];const Xt=Math.cos(ft.heading),qt=Math.sin(ft.heading),ie=un+J+3.6;_t.push({id:zt,edgeId:t.id,s:ft.s,kind:F,name:Lt,side:le,worldX:ft.x+Xt*le*ie,worldY:ft.y,worldZ:ft.z+qt*le*ie,altitudeMeters:Gt,hasTurnout:!0,turnoutSide:le,turnoutExtraWidth:J,routeCode:t.route.code}),Pt.push({id:St,sStart:Nt,sCoreStart:dt,sCoreEnd:bt,sEnd:It,side:le,extraWidth:J,landmarkId:zt})};if(t.id===0){let Y=-1,F=-1/0,q=-1,ft=-1/0;for(let dt=t.backLeadNodes+28;dt<s.length-30;dt++){const bt=s[dt];if(!Zt(bt.s-35,bt.s+35))continue;const Nt=gn+bt.y;Math.abs(bt.grade)<.06&&Nt>=2950&&bt.y>F&&(F=bt.y,Y=dt),Math.abs(bt.grade)<.075&&bt.y>ft&&(ft=bt.y,q=dt)}const B=Y>=0?Y:q;B>=0&&Mt(B,"wuling_arch")}const xt=2,ut=[Math.round(t.backLeadNodes+i*(.24+this.rng()*.14)),Math.round(t.backLeadNodes+i*(.62+this.rng()*.14))];for(const Y of ut){if(_t.length>=xt)break;for(let F=0;F<=40;F+=4){const q=Z(Y+(F%8===0?F:-F),t.backLeadNodes+28,s.length-28),ft=s[q];if(!Zt(ft.s-39,ft.s+39)||Math.abs(ft.grade)>.068)continue;const B=gn+ft.y;let dt="scenic_overlook";B>=2950&&Math.abs(ft.grade)<.06&&this.rng()<.55?dt="wuling_arch":B>=2550&&B<=3050&&this.rng()<.52&&(dt="alpine_lodge"),Mt(q,dt);break}}const rt=1+(this.rng()<.65?1:0);let vt=0;for(let Y=0;Y<18&&vt<rt;Y++){const F=Z(t.backLeadNodes+40+Math.floor(this.rng()*(i-80)),t.backLeadNodes+30,s.length-30),q=s[F],ft=28+Math.round(this.rng()*14),B=q.s-ft*.5-18,dt=q.s+ft*.5+18;if(!Zt(B,dt))continue;const bt=q.cliffSide>=0?1:-1;Pt.push({id:this.nextTurnoutId++,sStart:B,sCoreStart:B+18,sCoreEnd:dt-18,sEnd:dt,side:bt,extraWidth:3.2+this.rng()*.8,landmarkId:null}),vt++}Pt.sort((Y,F)=>Y.sStart-F.sStart),_t.sort((Y,F)=>Y.s-F.s);const D=[],A=(Y,F)=>{if(Y<150||F>t.targetLength-180)return!1;for(const B of a)if(F>B.sEnter-60&&Y<B.sExit+60)return!1;for(const B of z)if(F>B.sEnter-50&&Y<B.sExit+50)return!1;for(const B of Pt)if(F>B.sStart-45&&Y<B.sEnd+45)return!1;for(const B of D)if(F>B.sStart-340&&Y<B.sEnd+340)return!1;const q=Z(Math.round(Y/Fe)+t.backLeadNodes,0,s.length-1),ft=Z(Math.round(F/Fe)+t.backLeadNodes,0,s.length-1);for(let B=q;B<=ft;B+=2)if(s[B].bridgeFactor>.2)return!1;return!0},nt=(Y,F)=>{const ft=Y-F*.5,B=Y+F*.5,dt=ft-28,bt=B+28;return A(dt,bt)?(D.push({sStart:dt,sCoreStart:ft,sCoreEnd:B,sEnd:bt}),!0):!1};if(t.id===0)for(let Y=520;Y<=960&&!nt(Y,160+Math.round(this.rng()*70));Y+=40);const Q=t.id===0?4:3;for(let Y=0;Y<28&&D.length<Q;Y++){const F=900+this.rng()*Math.max(400,t.targetLength-1300),q=135+Math.round(this.rng()*115);nt(F,q)}D.sort((Y,F)=>Y.sStart-F.sStart);const wt=this.nextJunctionId++,gt={id:wt,name:t.destinationName,x:S.x,y:S.y,z:S.z,inHeading:S.heading,corridorHeading:t.corridorHeading,grade:S.grade,altitudeMeters:gn+S.y,parentEdgeId:t.id,leftEdgeId:null,rightEdgeId:null,expanded:!1,depth:t.depth+1};return this.junctions.set(wt,gt),new zv({id:t.id,route:t.route,destinationName:t.destinationName,startJunctionId:t.startJunctionId,endJunctionId:wt,branchSide:t.branchSide,corridorHeading:t.corridorHeading,nodes:s,startOffsetNodes:t.backLeadNodes,tunnels:a,snowSheds:z,slopeProtections:ot,landmarks:_t,turnouts:Pt,singleLanes:D})}getSegmentsForTileBounds(t,e,n,i,s=64){const a=[],r=t-s,c=e+s,l=n-s,h=i+s;for(const d of this.edges.values()){if(d.maxX<r||d.minX>c||d.maxZ<l||d.minZ>h)continue;const p=d.nodes;for(let u=0;u<p.length-1;u++){const m=p[u],v=p[u+1],g=Math.min(m.x,v.x);if(Math.max(m.x,v.x)<r||g>c)continue;const M=Math.min(m.z,v.z);if(Math.max(m.z,v.z)<l||M>h)continue;const x=(m.s+v.s)*.5,b=d.getTurnoutExtrasAt(m.s),_=d.getTurnoutExtrasAt(v.s);let E=0,T=0;for(let S=0;S<d.landmarks.length;S++){const y=d.landmarks[S];if(Math.abs(x-y.s)<=14){const C=y.kind==="alpine_lodge"?9.5:8.2;y.side<0?E=Math.max(E,C):T=Math.max(T,C)}}a.push({x0:m.x,y0:m.y,z0:m.z,x1:v.x,y1:v.y,z1:v.z,isBridge0:m.bridgeFactor,isBridge1:v.bridgeFactor,isTunnel0:m.tunnelFactor,isTunnel1:v.tunnelFactor,portalDist0:m.portalDist,portalDist1:v.portalDist,halfWidth:d.getHalfWidthAt(x),extraLeft0:b.left,extraLeft1:_.left,extraRight0:b.right,extraRight1:_.right,padLeft:E,padRight:T})}}return a}getTunnelPortalsForTileBounds(t,e,n,i,s=68){const a=[],r=t-s,c=e+s,l=n-s,h=i+s;for(const d of this.edges.values())if(d.tunnels.length!==0&&!(d.maxX<r||d.minX>c||d.maxZ<l||d.minZ>h))for(const p of d.tunnels){const u=d.sample(p.sEnter);if(u.position.x>=r&&u.position.x<=c&&u.position.z>=l&&u.position.z<=h){const v=Math.hypot(u.tangent.x,u.tangent.z)||1,g=u.tangent.x/v,f=u.tangent.z/v;a.push({x:u.position.x,y:u.position.y,z:u.position.z,dirX:g,dirZ:f,rightX:-f,rightZ:g,halfWidth:u.halfWidth,tunnelLength:p.length})}const m=d.sample(p.sExit);if(m.position.x>=r&&m.position.x<=c&&m.position.z>=l&&m.position.z<=h){const v=Math.hypot(m.tangent.x,m.tangent.z)||1,g=-m.tangent.x/v,f=-m.tangent.z/v;a.push({x:m.position.x,y:m.position.y,z:m.position.z,dirX:g,dirZ:f,rightX:-f,rightZ:g,halfWidth:m.halfWidth,tunnelLength:p.length})}}return a}findNavigationPlan(t,e){const n=this.edges.get(t),i=this.junctions.get(e);if(!n||!i)return null;if(n.endJunctionId===e)return{targetJunctionId:e,targetName:i.name,edgeIds:new Set([t]),turnsByJunction:new Map};const s=[{edgeId:t,parent:null,viaJunctionId:null,turn:null}],a=new Set([t]);for(;s.length>0;){const r=s.shift(),c=this.edges.get(r.edgeId);if(!c)continue;if(c.endJunctionId===e){const h=new Set,d=new Map;let p=r;for(;p;)h.add(p.edgeId),p.viaJunctionId!==null&&p.turn!==null&&d.set(p.viaJunctionId,p.turn),p=p.parent;return{targetJunctionId:e,targetName:i.name,edgeIds:h,turnsByJunction:d}}const l=this.junctions.get(c.endJunctionId);!l||!l.expanded||(l.leftEdgeId!==null&&!a.has(l.leftEdgeId)&&(a.add(l.leftEdgeId),s.push({edgeId:l.leftEdgeId,parent:r,viaJunctionId:l.id,turn:"left"})),l.rightEdgeId!==null&&!a.has(l.rightEdgeId)&&(a.add(l.rightEdgeId),s.push({edgeId:l.rightEdgeId,parent:r,viaJunctionId:l.id,turn:"right"})))}return null}findNavigationPlanToLandmark(t,e){const n=this.getLandmarkById(e);if(!n)return null;if(t===n.edgeId)return{targetJunctionId:-1,targetName:n.name,edgeIds:new Set([t]),turnsByJunction:new Map,targetLandmarkId:n.id,targetEdgeId:n.edgeId,targetS:n.s};const i=this.edges.get(n.edgeId);if(!i||i.startJunctionId===null)return null;const s=this.findNavigationPlan(t,i.startJunctionId);if(!s)return null;const a=this.junctions.get(i.startJunctionId);if(!a)return null;const r=a.leftEdgeId===n.edgeId?"left":a.rightEdgeId===n.edgeId?"right":null;return r?(s.edgeIds.add(n.edgeId),s.turnsByJunction.set(a.id,r),s.targetName=n.name,s.targetLandmarkId=n.id,s.targetEdgeId=n.edgeId,s.targetS=n.s,s):null}getUpcomingFork(t,e,n,i=240){const s=this.getEdge(t),a=s.length-e;if(a<-5||a>i)return null;const r=this.junctions.get(s.endJunctionId);if(!r||(r.expanded||this.expandJunction(r.id),r.leftEdgeId===null||r.rightEdgeId===null))return null;const c=this.edges.get(r.leftEdgeId),l=this.edges.get(r.rightEdgeId);return{junctionId:r.id,junctionName:r.name,distanceMeters:Math.max(0,a),leftEdgeId:c.id,leftRouteCode:c.route.code,leftDestName:c.destinationName,rightEdgeId:l.id,rightRouteCode:l.route.code,rightDestName:l.destinationName,selectedBranch:n}}sampleAhead(t,e,n,i,s){let a=this.getEdge(t),r=e+n,c=0;for(;r>a.length&&c<3;){const l=this.junctions.get(a.endJunctionId);if(!l)break;l.expanded||this.expandJunction(l.id);const h=i==="left"?l.leftEdgeId:l.rightEdgeId;if(h===null)break;r-=a.length,a=this.getEdge(h),c++}return a.sample(r,s)}getUpcomingCurve(t,e,n,i=240,s=20){const a=this.sample(t,e),r=Math.cos(a.heading),c=Math.sin(a.heading),l=[],h=this.sample(t,e);for(let d=0;d<s;d++){const p=d/(s-1)*i;this.sampleAhead(t,e,p,n,h);const u=h.position.x-a.position.x,m=h.position.z-a.position.z,v=u*r+m*c,g=u*c-m*r;l.push({x:Z(v/115,-1,1),y:Z(g/i,0,1)})}return l}}function Go(o,t,e,n,i,s,a){return .5*(2*t+(-o+e)*i+(2*o-5*t+4*e-n)*s+(-o+3*t-3*e+n)*a)}function tr(o,t,e,n,i,s){return .5*(-o+e+2*(2*o-5*t+4*e-n)*i+3*(-o+3*t-3*e+n)*s)}const Qc={coupe:{maxSpeedMs:200/3.6,accel:13.8,brakeDecel:26,drag:.00195,steerRate:1.52,maxBodyRoll:.075,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02,halfLength:2.3,driftYawBonus:1.62,driftSlipMax:.58},moto:{maxSpeedMs:146/3.6,accel:12.6,brakeDecel:22,drag:.0029,steerRate:1.72,maxBodyRoll:.46,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62,halfLength:1.2,driftYawBonus:1.68,driftSlipMax:.52},coach:{maxSpeedMs:106/3.6,accel:6.8,brakeDecel:14.5,drag:.0039,steerRate:1.24,maxBodyRoll:.095,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28,halfLength:4.8,driftYawBonus:1.48,driftSlipMax:.44}},Ov=2;class Bv{state;spec;speedHistory=[];manualSteerHold=0;overtakingActive=!1;overtakeTargetId=-1;grazeCooldown=0;prevNitroPressed=!1;driftCounterSteerHold=0;constructor(t,e){this.spec=Qc[e];const n=t.sample(t.rootEdgeId,0);this.state={edgeId:t.rootEdgeId,roadS:0,selectedBranch:Math.random()<.5?"left":"right",lateralOffset:Fn,headingOffset:0,speedMs:62/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new P,quaternion:new $e,travelQuaternion:new $e,forward:new P(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:62,throttleApplied:.35,brakingApplied:!1,isDrifting:!1,driftDir:0,driftSlipAngle:0,driftDuration:0,driftIntensity:0,driftTier:0,nitroCharge:.35,nitroCount:1,nitroTimer:0,miniBoostTimer:0,cwwBoostActive:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=Qc[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs+22)}teleportTo(t,e,n,i){const s=t.getEdge(e);this.state.edgeId=s.id,this.state.roadS=Z(n,s.minS,Math.max(0,s.length-12)),this.state.lateralOffset=i?.lateralOffset??Fn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.driftCounterSteerHold=0,this.state.speedMs=i?.stop?0:Math.max(this.state.speedMs,56/3.6),this.overtakingActive=!1,this.overtakeTargetId=-1,this.syncWorldPose(t)}resetToRoad(t,e=!1){this.state.lateralOffset=Fn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.driftCounterSteerHold=0,this.state.nitroTimer=0,this.state.miniBoostTimer=0,this.state.cwwBoostActive=!1,this.overtakingActive=!1,this.overtakeTargetId=-1,e?(this.state.edgeId=t.rootEdgeId,this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=62/3.6,this.state.nitroCount=0,this.state.nitroCharge=0,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,42/3.6),this.syncWorldPose(t)}update(t,e,n,i,s,a,r){const c=Math.min(t,.05),l=this.state,h=this.spec;let d=!1,p=null,u=!1,m=!1,v=null,g=!1;this.grazeCooldown=Math.max(0,this.grazeCooldown-c);const f=e.getEdge(l.edgeId),M=f.endJunctionId,w=f.length-l.roadS;if(a){const Q=a.turnsByJunction.get(M);Q&&(l.selectedBranch=Q)}i&&Math.abs(n.steer)>.15?(this.manualSteerHold+=c,(this.manualSteerHold>.16||n.drift)&&(d=!0,i=!1,this.manualSteerHold=0,this.overtakingActive=!1)):this.manualSteerHold=0;const x=f.sample(l.roadS),b=n.nitro&&!this.prevNitroPressed;if(this.prevNitroPressed=n.nitro,b&&!i&&l.nitroCount>0){l.nitroCount--;const Q=l.miniBoostTimer>.04;l.nitroTimer=3.4,Q?(l.miniBoostTimer=Math.max(l.miniBoostTimer,1.35),l.cwwBoostActive=!0,l.speedMs=Math.max(l.speedMs+6.5,h.maxSpeedMs+12),v="cww"):(l.cwwBoostActive=!1,l.speedMs=Math.max(l.speedMs+4.2,l.speedMs*1.08),v="nitro")}l.nitroTimer=Math.max(0,l.nitroTimer-c),l.miniBoostTimer=Math.max(0,l.miniBoostTimer-c),l.nitroTimer<=0&&l.miniBoostTimer<=0&&(l.cwwBoostActive=!1);let _=0,E=n.throttle,T=n.brake;if(i){l.isDrifting=!1,l.driftDir=0,l.driftDuration=0,l.driftTier=0;const Q=e.sampleAhead(l.edgeId,l.roadS,14,l.selectedBranch),wt=e.sampleAhead(l.edgeId,l.roadS,30,l.selectedBranch),gt=e.sampleAhead(l.edgeId,l.roadS,62,l.selectedBranch),Y=Math.max(Math.abs(x.curvature),Math.abs(Q.curvature),Math.abs(wt.curvature),Math.abs(gt.curvature)*.85),F=Z(134/(1+Y*46),34,h.maxSpeedMs*3.6);let q=Math.min(s,F,h.maxSpeedMs*3.6)/3.6;const ft=Math.max(x.singleLaneFactor,Q.singleLaneFactor*.7);ft>.05&&(q=Math.min(q,Ft(h.maxSpeedMs,64/3.6,ft)));let B=Ft(Fn+Z(wt.curvature*10,-.24,.24),0,ft);const dt=r?r.findLeadVehicle(l.edgeId,l.roadS,54):null;if(this.overtakingActive){const J=r&&ft<.05&&Y<.018&&w>100&&x.tunnelFactor<.1&&r.isLeftLaneClearForOvertake(l.edgeId,l.roadS,16,130);let zt=!1;if(r){for(const St of r.getAgents())if(St.id===this.overtakeTargetId&&St.edgeId===l.edgeId){l.roadS<St.roadS+St.halfLength+12&&(zt=!0);break}}!J||!zt?(this.overtakingActive=!1,this.overtakeTargetId=-1):B=-Fn*.92}else if(dt&&dt.gapMeters<48)if(r&&ft<.05&&dt.gapMeters<34&&dt.agent.speedMs<q-2.2&&Y<.012&&w>180&&x.tunnelFactor<.1&&r.isLeftLaneClearForOvertake(l.edgeId,l.roadS,24,165))this.overtakingActive=!0,this.overtakeTargetId=dt.agent.id,B=-Fn*.92;else{const zt=h.halfLength+16;if(dt.gapMeters<zt)q=Math.min(q,Math.max(0,dt.agent.speedMs-3.5));else{const St=Z((dt.gapMeters-zt)/28,0,1);q=Math.min(q,Ft(dt.agent.speedMs,q,St))}}const bt=!this.overtakingActive&&w<55?(l.selectedBranch==="left"?-1.45:.65)*(1-w/55):0,It=B+bt-l.lateralOffset,Yt=Z(It*.11,-.32,.32)-l.headingOffset,le=(x.curvature*.65+Q.curvature*.35)*21;if(_=Z(Yt*2.2+le,-1,1),n.throttle>.05)E=n.throttle,T=0;else if(n.brake>.05)E=0,T=n.brake;else{const J=q-l.speedMs;J>.35?(E=Z(J*.26,0,.85),T=0):J<-.5?(E=0,T=Z(-J*.18,0,.72)):(E=.08,T=0)}}else{_=n.steer;const Q=l.speedMs>11.2;if(!l.isDrifting)n.drift&&T<.1&&Math.abs(n.steer)>.12&&Q&&(l.isDrifting=!0,l.driftDir=Math.sign(n.steer),l.driftDuration=0,l.driftTier=0,this.driftCounterSteerHold=0,l.headingOffset=Z(l.headingOffset+l.driftDir*.032,-.82,.82));else{l.driftDuration+=c;const wt=n.steer*l.driftDir<-.25;wt&&!n.drift?this.driftCounterSteerHold+=c:wt&&n.drift?this.driftCounterSteerHold+=c*.25:this.driftCounterSteerHold=0;const gt=Z(l.speedMs/35,.55,1.45),Y=.75+Math.abs(l.driftSlipAngle)*1.1;if(l.nitroCharge+=c*.36*gt*Y,l.nitroCharge>=1&&(l.nitroCount<Ov?(l.nitroCount++,l.nitroCharge-=1,g=!0):l.nitroCharge=1),l.driftTier=l.driftDuration>=1.05?2:l.driftDuration>=.34?1:0,!Q||T>.2||!n.drift&&l.driftDuration>.22||this.driftCounterSteerHold>.34){const q=l.driftDuration;if(l.isDrifting=!1,l.driftDir=0,l.driftDuration=0,l.driftTier=0,this.driftCounterSteerHold=0,q>=.34&&Q&&T<=.2){const ft=q>=1.05;l.miniBoostTimer=ft?1.18:.85;const B=ft?6.8:4.6;l.speedMs+=B,l.nitroTimer>.08?(l.cwwBoostActive=!0,v="cww"):v=ft?"super_mini":"mini"}}}}let S;i?S=9.5:l.isDrifting?S=Math.abs(_)>Math.abs(l.steerAngle)?6.2:10:S=Math.abs(_)>Math.abs(l.steerAngle)&&_*l.steerAngle>=0?3.2:10.5;const y=1-Math.exp(-S*c);l.steerAngle=Ft(l.steerAngle,_,y);const C=l.speedMs,N=l.nitroTimer>.01,k=l.miniBoostTimer>.01,X=(N?15.8:0)+(k?7.2:0)+(l.cwwBoostActive?4.5:0),L=h.maxSpeedMs+X,z=N||k?Math.max(E,.92):E,ot=Z(l.speedMs/L,0,1.15);let W=z*h.accel*(1-.44*ot*ot);N&&(W+=15.5),k&&(W+=9.8),l.cwwBoostActive&&(W+=6.5);const at=-9.81*x.grade*.32,et=-h.drag*l.speedMs*Math.abs(l.speedMs)-.12*Math.sign(l.speedMs),$=l.isDrifting?-Z(l.speedMs*.11,.8,4.2):0,pt=n.handbrake?h.brakeDecel*.72:0,yt=T*h.brakeDecel+pt;let V=W+at+et+$;l.speedMs>.05?(V-=yt,l.speedMs=Math.max(0,l.speedMs+V*c)):T>.2&&!i?l.speedMs=Z(l.speedMs-T*5.8*c,-9,L):l.speedMs=Math.max(0,l.speedMs+Math.max(0,W)*c),l.speedMs>L&&(l.speedMs=Ft(l.speedMs,L,1-Math.exp(-2.4*c))),l.speedMs=Z(l.speedMs,-9,L+8);const K=Math.abs(l.speedMs),st=K*3.6,H=Z(K/7.5,0,1),tt=1/(1+Math.pow(st/105,1.35)*.7),U=i?Z(K/5.5,0,1)*(1-.28*Z(ot,0,1)):H*tt;let ct,_t=0;if(l.isDrifting){const Q=l.steerAngle*l.driftDir,wt=Ft(.18,h.driftYawBonus,Z((Q+1)*.5,0,1));ct=l.driftDir*h.steerRate*wt*Z(K/9,.45,1.15),_t=l.driftDir*Ft(h.driftSlipMax*.52,h.driftSlipMax,Z((Q+1)*.5,0,1))}else i?ct=l.steerAngle*h.steerRate*1.38*U*Math.sign(l.speedMs||1):ct=Math.sign(l.steerAngle)*Math.pow(Math.abs(l.steerAngle),1.65)*h.steerRate*U*Math.sign(l.speedMs||1);const Pt=l.isDrifting?9.5:7.8;l.driftSlipAngle=Ft(l.driftSlipAngle,_t,1-Math.exp(-Pt*c));const Ct=l.isDrifting?Z(Math.abs(l.driftSlipAngle)/(h.driftSlipMax*.72),.35,1):0;l.driftIntensity=Ft(l.driftIntensity,Ct,1-Math.exp(-10.5*c));const I=l.speedMs*Math.cos(l.headingOffset)*c,Zt=l.speedMs*Math.sin(l.headingOffset)*c;if(l.roadS+=I,l.lateralOffset+=Zt,l.headingOffset+=(ct-x.curvature*l.speedMs)*c,l.headingOffset=Z(l.headingOffset,-.88,.88),!i&&!l.isDrifting&&Math.abs(n.steer)<.05&&K>4&&(l.headingOffset*=Math.exp(-1.35*c)),l.roadS>=f.length){const Q=e.getJunction(f.endJunctionId);if(Q){Q.expanded||e.expandJunction(Q.id),a&&a.targetJunctionId===Q.id&&(u=!0);let wt=l.selectedBranch;i||(wt=l.lateralOffset+l.headingOffset*6.5<.15?"left":"right");const gt=wt==="left"?Q.leftEdgeId:Q.rightEdgeId;if(gt!==null){const Y=l.roadS-f.length;l.edgeId=gt,l.roadS=Y,this.overtakingActive=!1,this.overtakeTargetId=-1,l.selectedBranch=Math.random()<.5?"left":"right",l.lateralOffset=Z(l.lateralOffset,-2.5,2.5),p=e.getEdge(gt)}else l.roadS=f.length}}else if(l.roadS<f.minS)if(f.startJunctionId!==null){const Q=e.getJunction(f.startJunctionId);if(Q&&Q.parentEdgeId!==null){const wt=e.getEdge(Q.parentEdgeId);l.edgeId=wt.id,l.roadS=Math.max(wt.minS,wt.length+(l.roadS-f.minS))}else l.roadS=f.minS}else l.roadS=f.minS;a&&a.targetLandmarkId!==void 0&&a.targetEdgeId===l.edgeId&&a.targetS!==void 0&&Math.abs(l.roadS-a.targetS)<28&&(u=!0);const Mt=e.sample(l.edgeId,l.roadS),xt=-(Mt.halfWidth+Mt.turnoutExtraLeft-h.halfWidth+.25),ut=Mt.halfWidth+Mt.turnoutExtraRight-h.halfWidth+.25;if(l.lateralOffset>ut?(l.lateralOffset=ut,l.headingOffset>0&&(l.headingOffset*=.2),l.speedMs*=Math.max(.9,1-.35*c)):l.lateralOffset<xt&&(l.lateralOffset=xt,l.headingOffset<0&&(l.headingOffset*=.2),l.speedMs*=Math.max(.9,1-.35*c)),this.syncWorldPose(e),r&&this.grazeCooldown<=0){const Q=r.checkPlayerGraze(l.position,l.roadSample.right,h.halfWidth,h.halfLength);Q&&Q.hit&&(m=!0,this.grazeCooldown=.65,l.lateralOffset=Z(l.lateralOffset+Q.pushLatSign*.95,xt,ut),l.headingOffset=Z(l.headingOffset+Q.pushLatSign*.08,-.5,.5),l.speedMs=Q.sameDir?Math.min(l.speedMs*.78,Q.otherSpeedMs):Math.max(5,l.speedMs*.64),this.syncWorldPose(e))}const rt=(l.speedMs-C)/c,vt=l.speedMs*ct,D=Z(rt*.004,-.045,.048),A=h.isLeaningMoto?Z(-vt*.038,-h.maxBodyRoll,h.maxBodyRoll):Z(vt*.01,-h.maxBodyRoll,h.maxBodyRoll),nt=1-Math.exp(-8.5*c);for(l.bodyPitch=Ft(l.bodyPitch,D,nt),l.bodyRoll=Ft(l.bodyRoll,A,nt),l.wheelSpin+=l.speedMs/h.wheelRadius*c,l.odometerMeters+=Math.abs(I),l.throttleApplied=z,l.brakingApplied=T>.12||n.handbrake,this.speedHistory.push({s:l.odometerMeters,speedMs:l.speedMs});this.speedHistory.length>2&&l.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let Q=0;const wt=Math.max(1,Math.floor(this.speedHistory.length/40));let gt=0;for(let Y=0;Y<this.speedHistory.length;Y+=wt)Q+=this.speedHistory[Y].speedMs,gt++;l.avg5kmKmh=Q/Math.max(1,gt)*3.6}return{disengagedAutosteer:d,enteredEdge:p,arrivedAtTarget:u,collidedWithTraffic:m,triggeredBoost:v,bankedNitroCanister:g}}syncWorldPose(t){const e=this.state,n=t.sample(e.edgeId,e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=Math.atan(n.grade),s=n.heading+e.headingOffset,a=new vn(i,-s,n.bankAngle,"YXZ");e.travelQuaternion.setFromEuler(a);const r=s+e.driftSlipAngle,c=new vn(i,-r,n.bankAngle,"YXZ");e.quaternion.setFromEuler(c),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}function Gv(){const o={uTime:{value:0},uZenith:{value:new G("#1f5fc2")},uMidSky:{value:new G("#64a2e3")},uHorizon:{value:new G("#bedaf0")},uSunDir:{value:new P(.3,.5,-.8)},uSunColor:{value:new G("#fff5df")},uCloudTint:{value:new G("#ffffff")},uCloudCover:{value:.45},uRainFactor:{value:0},uFogFactor:{value:0},uSnowFactor:{value:0},uStarOpacity:{value:0}};return{material:new sn({side:mn,depthWrite:!1,fog:!1,uniforms:o,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMidSky;
      uniform vec3 uHorizon;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uCloudTint;
      uniform float uCloudCover;
      uniform float uRainFactor;
      uniform float uFogFactor;
      uniform float uSnowFactor;
      uniform float uStarOpacity;

      varying vec3 vDir;

      ${Rn}

      void main() {
        vec3 dir = normalize(vDir);
        float elev = clamp(dir.y, -0.35, 1.0);

        float tLow = smoothstep(-0.04, 0.24, elev);
        float tHigh = smoothstep(0.16, 0.85, elev);
        vec3 col = mix(uHorizon, uMidSky, tLow);
        col = mix(col, uZenith, tHigh);

        vec3 sunDir = normalize(uSunDir);
        float sunDot = max(dot(dir, sunDir), 0.0);
        float sunAbove = smoothstep(-0.18, 0.06, sunDir.y);

        float overcast = clamp(uRainFactor * 0.92 + uFogFactor * 0.78 + uSnowFactor * 0.76, 0.0, 1.0);
        float mieHalo = pow(sunDot, 7.0) * 0.36 + pow(sunDot, 42.0) * 0.55;
        float sunDisc = smoothstep(0.9986, 0.9996, sunDot) * 2.2;
        col += uSunColor * (mieHalo + sunDisc) * sunAbove * (1.0 - overcast * 0.88);

        // 1. High-altitude wispy alpine clouds (fast 3-octave fBM -> 2.3x faster sky dome!)
        if (elev > 0.01) {
          vec2 cloudUv = dir.xz / (elev + 0.16) * 0.68 + vec2(uTime * 0.006, uTime * 0.003);
          float cloudVal = wFbm3(cloudUv * 1.55);
          float cloudMask = smoothstep(0.56 - uCloudCover * 0.34, 0.84, cloudVal);
          float horizonFade = smoothstep(0.01, 0.15, elev) * (1.0 - smoothstep(0.75, 0.98, elev) * 0.28);
          vec3 litCloud = mix(uCloudTint * 0.76, uCloudTint * 1.14 + uSunColor * 0.24 * pow(sunDot, 3.0), cloudVal);
          col = mix(col, litCloud, cloudMask * horizonFade * (0.48 + uCloudCover * 0.44));
        }

        // 2. Heavy Taiwanese High-Mountain Humid Rain & Cloud-Forest Stratus Deck
        if (overcast > 0.02) {
          vec2 stormUv = dir.xz / (max(elev, 0.03) + 0.24) * 0.55 + vec2(uTime * 0.014, -uTime * 0.009);
          float deckVal = wFbm3(stormUv * 2.1);

          // Deep cool blue-slate rain cloud bellies contrasting with glowing humid pale mist breaks (Photo 3!)
          vec3 darkBelly = uZenith * 0.76;
          vec3 mistyBreak = mix(uHorizon * 1.06, uCloudTint * 0.92, 0.45);
          vec3 stormSky = mix(darkBelly, mistyBreak, smoothstep(0.24, 0.82, deckVal));
          // Soft diffused brightness near horizon mist veil
          stormSky = mix(uHorizon, stormSky, smoothstep(-0.02, 0.28, elev));
          col = mix(col, stormSky, overcast * 0.94);
        }

        // 3. Hehuanshan International Dark Sky Park Stars & Diagonal Milky Way band!
        if (uStarOpacity > 0.01 && elev > 0.03 && overcast < 0.85) {
          float skyFade = smoothstep(0.03, 0.25, elev) * uStarOpacity * (1.0 - overcast * 0.95);
          vec2 starUv = vec2(atan(dir.z, dir.x), asin(clamp(dir.y, -1.0, 1.0))) * 78.0;
          vec2 cell = floor(starUv);
          vec2 local = fract(starUv) - 0.5;
          float rnd = wHash21(cell);
          if (rnd > 0.962) {
            float d = length(local);
            float twinkle = 0.65 + 0.35 * sin(uTime * (2.0 + rnd * 5.0) + rnd * 62.0);
            float starBright = smoothstep(0.26, 0.02, d) * ((rnd - 0.962) / 0.038) * twinkle;
            vec3 starTint = mix(vec3(0.82, 0.90, 1.0), vec3(1.0, 0.92, 0.78), fract(rnd * 37.0));
            col += starTint * starBright * skyFade * 1.35;
          }
          float mwPlane = abs(dot(dir, normalize(vec3(0.55, 0.42, 0.72))));
          float mwBand = exp(-mwPlane * 6.5) * wFbm(dir.xz * 4.5 + dir.y * 2.0);
          col += vec3(0.24, 0.32, 0.48) * mwBand * skyFade * 0.48;
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}const su={dawn:6,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},Ti=[{hour:0,zenith:new G("#04070f"),midSky:new G("#0b1322"),horizon:new G("#182334"),sunColor:new G("#8eb0d8"),fogColor:new G("#101926"),cloudTop:new G("#303d52"),cloudShadow:new G("#131b28"),hemiSky:new G("#2a3e5e"),hemiGround:new G("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new G("#263245")},{hour:5.1,zenith:new G("#111d36"),midSky:new G("#2c3c5c"),horizon:new G("#9c6b64"),sunColor:new G("#ffaa70"),fogColor:new G("#4a4c62"),cloudTop:new G("#b58d82"),cloudShadow:new G("#363e54"),hemiSky:new G("#5a6a8c"),hemiGround:new G("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new G("#d89c7f")},{hour:6,zenith:new G("#215294"),midSky:new G("#649cd2"),horizon:new G("#ecc69e"),sunColor:new G("#ffd8a2"),fogColor:new G("#b6cde0"),cloudTop:new G("#fff2de"),cloudShadow:new G("#6680a2"),hemiSky:new G("#9ec6f0"),hemiGround:new G("#4a5c44"),sunIntensity:4.1,hemiIntensity:1.24,exposure:1.18,sunElevationDeg:14.5,sunAzimuthDeg:64,starOpacity:0,skyCloudTint:new G("#ffe8ca")},{hour:9.2,zenith:new G("#1f5cb4"),midSky:new G("#66a0dc"),horizon:new G("#c2ddf0"),sunColor:new G("#fff2d8"),fogColor:new G("#a6c8e0"),cloudTop:new G("#fafaf7"),cloudShadow:new G("#7490ac"),hemiSky:new G("#a4cef4"),hemiGround:new G("#4f6246"),sunIntensity:4.05,hemiIntensity:1.32,exposure:1.18,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new G("#ffffff")},{hour:12.6,zenith:new G("#1b58bc"),midSky:new G("#5c9cde"),horizon:new G("#bedaf0"),sunColor:new G("#fff8eb"),fogColor:new G("#a2c4df"),cloudTop:new G("#fcfcfa"),cloudShadow:new G("#7692ae"),hemiSky:new G("#a8d2f6"),hemiGround:new G("#54664a"),sunIntensity:4,hemiIntensity:1.38,exposure:1.16,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new G("#ffffff")},{hour:17.85,zenith:new G("#26345c"),midSky:new G("#845a66"),horizon:new G("#f48c58"),sunColor:new G("#ff9652"),fogColor:new G("#c8866c"),cloudTop:new G("#ffc296"),cloudShadow:new G("#484460"),hemiSky:new G("#b6b2d4"),hemiGround:new G("#4d4640"),sunIntensity:3.95,hemiIntensity:1.16,exposure:1.2,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new G("#ffaa7e")},{hour:18.65,zenith:new G("#232542"),midSky:new G("#4c476b"),horizon:new G("#8c718c"),sunColor:new G("#b69cc8"),fogColor:new G("#5a5272"),cloudTop:new G("#887c9b"),cloudShadow:new G("#322f4a"),hemiSky:new G("#6a628a"),hemiGround:new G("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new G("#997f9c")},{hour:22.5,zenith:new G("#050812"),midSky:new G("#0c1424"),horizon:new G("#192536"),sunColor:new G("#90b2da"),fogColor:new G("#111a28"),cloudTop:new G("#324056"),cloudShadow:new G("#141c29"),hemiSky:new G("#2d4264"),hemiGround:new G("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new G("#283549")},{hour:24,zenith:new G("#04070f"),midSky:new G("#0b1322"),horizon:new G("#182334"),sunColor:new G("#8eb0d8"),fogColor:new G("#101926"),cloudTop:new G("#303d52"),cloudShadow:new G("#131b28"),hemiSky:new G("#2a3e5e"),hemiGround:new G("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new G("#263245")}],Ho=530,Hv=-200,Wv=430;function th(o){const t=Math.sin(o*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function er(o){const t=Math.floor(o),e=o-t,n=e*e*(3-2*e);return Ft(th(t),th(t+1),n)}class Vv{skyMesh;sunLight;hemiLight;fog;skyMaterial;skyUniforms;out={sunDir:new P(.4,.6,-.6),sunColor:new G("#fff4df"),skyColor:new G("#9bc5ee"),groundBounceColor:new G("#425236"),cloudTopColor:new G,cloudShadowColor:new G,horizonFogColor:new G,fogDensity:55e-5,mistBaseY:420,mistBandStrength:.45,cloudBandIntensity:.65,nightFactor:0,fogFactor:0,rainFactor:0,cloudSeaWeight:0,snowFactor:0,snowAccumulation:0,snowLineWorldY:Ho,frostRoughnessBoost:0,activeWeatherLabel:"晴朗通透",autoHeadlightsNeeded:!1};curClearWeight=1;curCloudSeaWeight=0;curFogWeight=0;curRainWeight=0;curSnowWeight=0;curSnowAccumulation=0;curSnowLineY=Ho;curFrostBoost=0;weatherClock=0;cZenith=new G;cMid=new G;cHorizon=new G;cSun=new G;cFog=new G;cSkyCloud=new G;cHemiSky=new G;cHemiGround=new G;cTaiwanRainSky=new G("#546d7e");cTaiwanRainMist=new G("#849eac");cTaiwanFogMist=new G("#aec2cc");cTaiwanSnowSky=new G("#7f96aa");cTaiwanSnowMist=new G("#c8d8e4");cNightFog=new G("#142030");constructor(t,e){const n=new ki(9500,44,26),{material:i,uniforms:s}=Gv();this.skyMaterial=i,this.skyUniforms=s,this.skyMesh=new ht(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new Gf(16770748,3.6),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=310;const a=92;this.sunLight.shadow.camera.left=-a,this.sunLight.shadow.camera.right=a,this.sunLight.shadow.camera.top=a,this.sunLight.shadow.camera.bottom=-a,this.sunLight.shadow.bias=-35e-5,this.sunLight.shadow.normalBias=.048,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new Nf(11195124,5531210,1.32),t.add(this.hemiLight),this.fog=new ml(11127523,55e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,s,a,r=!1,c=!1,l=2640){const h=(n%24+24)%24;let d=Ti[0],p=Ti[1];for(let D=0;D<Ti.length-1;D++)if(h>=Ti[D].hour&&h<=Ti[D+1].hour){d=Ti[D],p=Ti[D+1];break}const u=Math.max(.001,p.hour-d.hour),m=Ht(0,1,(h-d.hour)/u);let v=i==="clear"?1:0,g=i==="cloudsea"?1:0,f=i==="fog"?1:0,M=i==="rain"?1:0,w=i==="snow"?1:0;if(r){this.weatherClock+=t*.0045;const D=er(this.weatherClock*1+3.1),A=er(this.weatherClock*1.7+17.4),nt=er(this.weatherClock*2.3+41.9),Q=Math.exp(-(((h-6.75)/2.2)**2)),wt=Math.exp(-(((h-11.25)/2.6)**2)),gt=Math.exp(-(((h-15.75)/2.3)**2));let Y=.25+wt*1.35+D*.65,F=.22+Q*1.45+A*.65,q=.12+gt*.95+Math.max(0,nt-.35)*.95,ft=.08+gt*.85+Math.max(0,D+nt-1.05)*1.1;const B=c?1:Ht(2780,2920,l);let dt=ft*(1-B),bt=ft*B;const Nt=Math.max(.001,Y+F+q+dt+bt);v=Y/Nt,g=F/Nt,f=q/Nt,M=dt/Nt,w=bt/Nt}const x=r?1-Math.exp(-Math.min(t,.1)*.35):1-Math.exp(-2.2*Math.min(t,.1));this.curClearWeight=Ft(this.curClearWeight,v,x),this.curCloudSeaWeight=Ft(this.curCloudSeaWeight,g,x),this.curFogWeight=Ft(this.curFogWeight,f,x),this.curRainWeight=Ft(this.curRainWeight,M,x),this.curSnowWeight=Ft(this.curSnowWeight,w,x);let b=this.curSnowWeight,_=0,E=Ho,T=0;if(c){E=Ft(Hv,Wv,Z(this.curRainWeight*1.25,0,1));const D=this.curClearWeight*.88+this.curCloudSeaWeight*.85+this.curFogWeight*.85+this.curRainWeight*.55+this.curSnowWeight*1;_=r?Math.max(.78,D):Z(D,.52,1),b=Z(this.curSnowWeight+this.curRainWeight*.25,0,1),T=Z(.32+this.curFogWeight*.28+this.curSnowWeight*.38,0,.85)}else E=Ho,_=Z(this.curSnowWeight*.86,0,.9),b=this.curSnowWeight,T=Z(this.curSnowWeight*.55,0,.65);const S=1-Math.exp(-Math.min(t,.1)*1.85);this.curSnowAccumulation=Ft(this.curSnowAccumulation,_,S),this.curSnowLineY=Ft(this.curSnowLineY,E,S),this.curFrostBoost=Ft(this.curFrostBoost,T,S);let y="晴朗通透";const C=Math.max(this.curClearWeight,this.curCloudSeaWeight,this.curFogWeight,this.curRainWeight,this.curSnowWeight);c?this.curSnowWeight===C&&this.curSnowWeight>.22?y="暴雪銀白":this.curRainWeight===C&&this.curRainWeight>.22?y="高海拔雨夾雪":this.curFogWeight===C&&this.curFogWeight>.22?y="霧淞濃霧":this.curCloudSeaWeight===C&&this.curCloudSeaWeight>.22?y="雲海殘雪":y="高山晴雪":this.curSnowWeight===C&&this.curSnowWeight>.22?y="高海拔飄雪":this.curRainWeight===C&&this.curRainWeight>.22?y="高山細雨":this.curFogWeight===C&&this.curFogWeight>.22?y="午後濃霧":this.curCloudSeaWeight===C&&this.curCloudSeaWeight>.22?y="雲海山嵐":y="晴朗通透",this.cZenith.copy(d.zenith).lerp(p.zenith,m),this.cMid.copy(d.midSky).lerp(p.midSky,m),this.cHorizon.copy(d.horizon).lerp(p.horizon,m),this.cSun.copy(d.sunColor).lerp(p.sunColor,m),this.cFog.copy(d.fogColor).lerp(p.fogColor,m),this.cSkyCloud.copy(d.skyCloudTint).lerp(p.skyCloudTint,m),this.cHemiSky.copy(d.hemiSky).lerp(p.hemiSky,m),this.cHemiGround.copy(d.hemiGround).lerp(p.hemiGround,m),this.out.cloudTopColor.copy(d.cloudTop).lerp(p.cloudTop,m),this.out.cloudShadowColor.copy(d.cloudShadow).lerp(p.cloudShadow,m);const N=Li.degToRad(Ft(d.sunElevationDeg,p.sunElevationDeg,m)),k=Li.degToRad(Ft(d.sunAzimuthDeg,p.sunAzimuthDeg,m)),X=Ft(d.starOpacity,p.starOpacity,m),L=Z(Ht(8,-8,Li.radToDeg(N)),0,1),z=this.curRainWeight,ot=this.curFogWeight,W=this.curSnowWeight,at=Z(ot*.8+z*.92+W*.78,0,.96),et=this.cTaiwanRainSky.clone().lerp(this.cNightFog,L*.88),$=this.cTaiwanSnowSky.clone().lerp(this.cNightFog,L*.88),pt=this.cTaiwanRainMist.clone().lerp(this.cNightFog,L*.88),yt=this.cTaiwanFogMist.clone().lerp(this.cNightFog,L*.88),V=this.cTaiwanSnowMist.clone().lerp(this.cNightFog,L*.88),K=Math.max(.001,z+ot+W),st=et.clone().multiplyScalar((z+ot*.65)/K).add($.clone().multiplyScalar((W+ot*.35)/K)),H=pt.clone().multiplyScalar(z/K).add(yt.clone().multiplyScalar(ot/K)).add(V.clone().multiplyScalar(W/K));this.cZenith.lerp(st,at*.88),this.cMid.lerp(H,at*.84),this.cHorizon.lerp(H,at*.9),this.cFog.lerp(H,at*.92),this.cHemiSky.lerp(H,at*.76),this.out.cloudTopColor.lerp(H.clone().multiplyScalar(1.04),at*.85),this.out.cloudShadowColor.lerp(st.clone().multiplyScalar(.78),at*.85);const tt=N>-.05?Math.max(.08,N):.62;this.out.sunDir.set(Math.sin(k)*Math.cos(tt),Math.sin(tt),-Math.cos(k)*Math.cos(tt)).normalize(),this.skyMesh.position.copy(s);const U=this.skyUniforms;U.uTime.value=e,U.uZenith.value.copy(this.cZenith),U.uMidSky.value.copy(this.cMid),U.uHorizon.value.copy(this.cHorizon),U.uSunDir.value.set(Math.sin(k)*Math.cos(N),Math.sin(N),-Math.cos(k)*Math.cos(N)),U.uSunColor.value.copy(this.cSun),U.uCloudTint.value.copy(this.cSkyCloud),U.uCloudCover.value=Z(.32+this.curCloudSeaWeight*.28+ot*.55+z*.65+W*.58,.22,.98),U.uRainFactor.value=z,U.uFogFactor.value=ot,U.uSnowFactor.value=W,U.uStarOpacity.value=X*(1-at*.9);const ct=1-z*.44-ot*.4-W*.34;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=Ft(d.sunIntensity,p.sunIntensity,m)*Math.max(.42,ct);const _t=184/Math.max(512,this.sunLight.shadow.mapSize.width),Pt=Math.max(.25,_t*2),Ct=Math.round(s.x/Pt)*Pt,I=Math.round(s.y/Pt)*Pt,Zt=Math.round(s.z/Pt)*Pt;this.sunLight.target.position.set(Ct,I,Zt),this.sunLight.position.set(Ct+this.out.sunDir.x*165,I+this.out.sunDir.y*165,Zt+this.out.sunDir.z*165),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=Ft(d.hemiIntensity,p.hemiIntensity,m)*(1+z*.48+ot*.44+W*.42+this.curSnowAccumulation*.12);const Mt=38e-5+this.curCloudSeaWeight*36e-5+z*.00175+ot*.0042+W*.00125+L*35e-5;this.fog.color.copy(this.cFog),this.fog.density=Mt;const xt=s.y-Ft(115,-24,Z(z*.85+ot*1+W*.65,0,1))-this.curCloudSeaWeight*38,ut=Z(.38+this.curCloudSeaWeight*.46+z*.52+ot*.62+W*.36,.32,1),rt=Z(.32+this.curCloudSeaWeight*.62+z*.58+ot*.62+W*.48,.28,1),vt=this.curSnowAccumulation*(1-at*.65)*(1-L)*.06;return a.toneMappingExposure=Ft(d.exposure,p.exposure,m)*(1-z*.04-ot*.02-vt),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.groundBounceColor.copy(this.cHemiGround),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=Mt,this.out.mistBaseY=xt,this.out.mistBandStrength=ut,this.out.cloudBandIntensity=rt,this.out.nightFactor=L,this.out.fogFactor=ot,this.out.rainFactor=z,this.out.cloudSeaWeight=this.curCloudSeaWeight,this.out.snowFactor=b>.001||this.curSnowWeight>.001?Z(b,0,1):0,this.out.snowAccumulation=this.curSnowAccumulation,this.out.snowLineWorldY=this.curSnowLineY,this.out.frostRoughnessBoost=this.curFrostBoost,this.out.activeWeatherLabel=y,this.out.autoHeadlightsNeeded=L>.44||ot>.42||z>.44||W>.45,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function Xv(o){return{firBoughAlpha:eh(o,4201,{baseR:32,baseG:54,baseB:28,tipR:58,tipG:82,tipB:42,needleLen:19,count:820}),cypressScaleAlpha:eh(o,1091,{baseR:30,baseG:50,baseB:26,tipR:54,tipG:78,tipB:38,needleLen:15,count:900}),pineNeedleTuftAlpha:qv(o,2137),broadleafCanopyAlpha:Bs(o,7731,{dark:[28,46,20],mid:[54,78,34],light:[86,106,48],leafW:7.5,leafH:15.5,count:820,accentProb:0}),mapleLeafAlpha:Bs(o,3307,{dark:[36,46,22],mid:[68,72,34],light:[106,82,46],leafW:8,leafH:14.5,count:780,accentProb:.24,accentCol:[118,66,42]}),beechGoldenLeafAlpha:Bs(o,4423,{dark:[38,52,22],mid:[74,88,38],light:[114,114,52],leafW:7.2,leafH:15,count:800,accentProb:.18,accentCol:[122,114,54]}),rhododendronBloomAlpha:Bs(o,5519,{dark:[24,42,20],mid:[44,68,30],light:[72,94,44],leafW:6.8,leafH:15.2,count:880,accentProb:.035,accentCol:[198,194,184],accentRadius:3.5}),fernFrondAlpha:Yv(o,6103),giantAroidLeafAlpha:$v(o,8821),yushanCaneMatAlpha:nh(o,6683,!1),miscanthusPlumeAlpha:nh(o,9183,!0),alpineWildflowerAlpha:Bs(o,7919,{dark:[32,50,22],mid:[58,82,36],light:[92,110,50],leafW:6.2,leafH:13.5,count:760,accentProb:.025,accentCol:[204,204,188],accentRadius:2.8})}}function bs(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Bs(o,t,e){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.scale(.5,.5);const r=bs(t),c=[{x:256,y:258,rx:148,ry:138},{x:162,y:274,rx:108,ry:98},{x:350,y:268,rx:108,ry:100},{x:214,y:162,rx:104,ry:94},{x:304,y:170,rx:102,ry:92},{x:256,y:344,rx:118,ry:88}];a.strokeStyle="rgba(42, 34, 24, 0.85)",a.lineWidth=5,a.lineCap="round",a.beginPath(),a.moveTo(256,468),a.lineTo(256,175),a.moveTo(256,330),a.lineTo(155,250),a.moveTo(256,315),a.lineTo(356,242),a.stroke();const l=[{frac:.34,col:e.dark,radScale:.82,sizeScale:1.15},{frac:.42,col:e.mid,radScale:.96,sizeScale:1},{frac:.24,col:e.light,radScale:1.04,sizeScale:.88}];for(let h=0;h<l.length;h++){const d=l[h],p=Math.round(e.count*d.frac);for(let u=0;u<p;u++){const m=c[Math.floor(r()*c.length)],v=r()*Math.PI*2,g=Math.pow(r(),.58)*d.radScale,f=m.x+Math.cos(v)*m.rx*g,M=m.y+Math.sin(v)*m.ry*g;if(f<16||f>496||M<16||M>496)continue;const w=.84+r()*.32,x=1.08-M/512*.22,b=h===2&&e.accentCol&&r()<e.accentProb;if(b&&e.accentRadius&&e.accentCol){a.fillStyle=`rgb(${e.accentCol[0]},${e.accentCol[1]},${e.accentCol[2]})`,a.beginPath(),a.arc(f,M,e.accentRadius*(.75+r()*.5),0,Math.PI*2),a.fill();continue}const _=b&&e.accentCol?e.accentCol:d.col,E=Math.min(255,Math.round(_[0]*w*x)),T=Math.min(255,Math.round(_[1]*w*x)),S=Math.min(255,Math.round(_[2]*w*x)),y=e.leafW*d.sizeScale*(.7+r()*.65),C=e.leafH*d.sizeScale*(.72+r()*.62),N=Math.atan2(M-280,f-256)+(r()-.5)*1.5;a.save(),a.translate(f,M),a.rotate(N),a.fillStyle=`rgb(${E},${T},${S})`,a.beginPath(),a.moveTo(0,-C*.55),a.quadraticCurveTo(y*.85,-C*.06,0,C*.55),a.quadraticCurveTo(-y*.85,-C*.06,0,-C*.55),a.fill(),a.restore()}}return o(new Te(s),!0,!1)}function eh(o,t,e){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.scale(.5,.5);const r=bs(t),c=[{x:256,y:260,rx:152,ry:122},{x:165,y:280,rx:108,ry:88},{x:348,y:276,rx:108,ry:88},{x:256,y:174,rx:112,ry:86},{x:256,y:340,rx:116,ry:78}];for(let l=0;l<e.count;l++){const h=c[Math.floor(r()*c.length)],d=r()*Math.PI*2,p=Math.pow(r(),.56),u=h.x+Math.cos(d)*h.rx*p,m=h.y+Math.sin(d)*h.ry*p;if(u<20||u>492||m<20||m>492)continue;const v=l/e.count,g=1.08-m/512*.24,f=(.72+v*.42)*g*(.86+r()*.28),M=Math.min(255,Math.round((e.baseR+(e.tipR-e.baseR)*v)*f)),w=Math.min(255,Math.round((e.baseG+(e.tipG-e.baseG)*v)*f)),x=Math.min(255,Math.round((e.baseB+(e.tipB-e.baseB)*v)*f)),b=Math.atan2(m-270,u-256)+(r()-.5)*.9;a.strokeStyle=`rgb(${M},${w},${x})`,a.lineWidth=2.6+r()*1.6,a.lineCap="round";for(let _=-1;_<=1;_++){const E=b+_*.45,T=e.needleLen*(.72+r()*.55);a.beginPath(),a.moveTo(u,m),a.lineTo(u+Math.cos(E)*T,m+Math.sin(E)*T),a.stroke()}}return o(new Te(s),!0,!1)}function qv(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=bs(t),a=[{x:256,y:245,r:108},{x:164,y:274,r:88},{x:348,y:268,r:90},{x:215,y:176,r:84},{x:302,y:184,r:82},{x:256,y:325,r:84}];for(let r=0;r<a.length;r++){const c=a[r];for(let l=0;l<95;l++){const h=l/95*Math.PI*2+(s()-.5)*.22,d=s()*c.r*.35,p=c.r*(.48+s()*.52),u=c.x+Math.cos(h)*d,m=c.y+Math.sin(h)*d,v=(.7+l/95*.35)*(.85+s()*.3);i.strokeStyle=`rgb(${Math.round(38*v)},${Math.round(62*v)},${Math.round(30*v)})`,i.lineWidth=2+s()*1.4,i.lineCap="round",i.beginPath(),i.moveTo(u,m),i.lineTo(u+Math.cos(h)*p,m+Math.sin(h)*p),i.stroke()}}return o(new Te(n),!0,!1)}function Yv(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=bs(t);for(let a=0;a<7;a++){const r=(a/6-.5)*2.15+(s()-.5)*.16,c=290+(1-Math.abs(r)*.32)*135,l=256+r*18,h=492,d=l+Math.sin(r)*c,p=h-Math.cos(r*.72)*c,u=(l+d)*.5+r*22,m=(h+p)*.5-38,v=.74+a%3*.14;i.strokeStyle=`rgb(${Math.round(44*v)},${Math.round(68*v)},${Math.round(28*v)})`,i.lineWidth=3.2,i.beginPath(),i.moveTo(l,h),i.quadraticCurveTo(u,m,d,p),i.stroke();const g=18;for(let f=2;f<g;f++){const M=f/(g-1),w=1-M,x=w*w*l+2*w*M*u+M*M*d,b=w*w*h+2*w*M*m+M*M*p,_=2*w*(u-l)+2*M*(d-u),E=2*w*(m-h)+2*M*(p-m),T=Math.atan2(E,_),S=(1-Math.pow(M,1.35))*56*Math.sin(Math.min(1,M*2.4)*Math.PI*.5)+7;for(const y of[-1,1]){const C=T+y*1.15,N=Math.round((42+M*22)*v),k=Math.round((70+M*28)*v),X=Math.round((28+M*14)*v);i.fillStyle=`rgb(${N},${k},${X})`,i.save(),i.translate(x,b),i.rotate(C),i.beginPath(),i.ellipse(S*.45,0,S*.5,4.8*(1-M*.4),0,0,Math.PI*2),i.fill(),i.restore()}}}return o(new Te(n),!0,!1)}function $v(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=bs(t);for(let a=0;a<32;a++){const r=(s()-.5)*1.9,c=120+s()*215,l=256+Math.sin(r)*c*.85,h=468-Math.cos(r*.7)*c,d=r*.85+(s()-.5)*.5,p=22+s()*18,u=44+s()*32,m=.62+a/32*.45,v=Math.round((34+s()*14)*m),g=Math.round((58+s()*22)*m),f=Math.round((26+s()*10)*m);i.strokeStyle=`rgb(${Math.round(v*.8)},${Math.round(g*.8)},${Math.round(f*.8)})`,i.lineWidth=3.5,i.beginPath(),i.moveTo(256+(s()-.5)*35,504),i.quadraticCurveTo((256+l)*.5,(504+h)*.5,l,h),i.stroke(),i.save(),i.translate(l,h),i.rotate(d),i.fillStyle=`rgb(${v},${g},${f})`,i.beginPath(),i.moveTo(0,-u*.55),i.quadraticCurveTo(p*.9,-u*.05,0,u*.55),i.quadraticCurveTo(-p*.9,-u*.05,0,-u*.55),i.fill(),i.restore()}return o(new Te(n),!0,!1)}function nh(o,t,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.clearRect(0,0,256,256),s.scale(.5,.5);const a=bs(t),r=e?125:155;for(let c=0;c<r;c++){const l=256+(a()-.5)*260,h=(a()-.5)*240,d=165+a()*255,p=2.6+a()*3.4,u=.72+a()*.42,m=s.createLinearGradient(l,508,l+h,508-d);m.addColorStop(0,`rgb(${Math.round(36*u)},${Math.round(54*u)},${Math.round(24*u)})`),m.addColorStop(.6,e?`rgb(${Math.round(78*u)},${Math.round(92*u)},${Math.round(48*u)})`:`rgb(${Math.round(62*u)},${Math.round(86*u)},${Math.round(38*u)})`),m.addColorStop(1,e?`rgb(${Math.round(138*u)},${Math.round(136*u)},${Math.round(102*u)})`:`rgb(${Math.round(94*u)},${Math.round(108*u)},${Math.round(56*u)})`),s.strokeStyle=m,s.lineWidth=p,s.lineCap="round",s.beginPath(),s.moveTo(l,510),s.quadraticCurveTo(l+h*.36,510-d*.66,l+h,510-d),s.stroke()}if(e){const c=[{bx:195,tx:148,ty:112},{bx:248,tx:238,ty:68},{bx:294,tx:332,ty:94},{bx:336,tx:386,ty:132}];for(const l of c){s.strokeStyle="#7b7c54",s.lineWidth=2.6,s.beginPath(),s.moveTo(l.bx,508),s.quadraticCurveTo((l.bx+l.tx)*.5,290,l.tx,l.ty+66),s.stroke();for(let h=0;h<30;h++){const d=(a()-.5)*1.1,p=38+a()*54,u=l.ty+64-a()*24,m=l.tx+Math.sin(d)*p,v=u-Math.cos(d)*p*.85,g=Math.round(168+a()*44);s.strokeStyle=`rgba(${g}, ${Math.round(g*.96)}, ${Math.round(g*.84)}, ${.46+a()*.36})`,s.lineWidth=1.5+a()*1.6,s.beginPath(),s.moveTo(l.tx,u),s.quadraticCurveTo(l.tx+Math.sin(d)*p*.5,u-p*.55,m,v),s.stroke()}}}return o(new Te(i),!0,!1)}function Zv(o){const t=[],e=new Map,n=new Map,i=new Map,s=new Map,a=new Map,r=new Map,c=(q,ft=!0,B=!1)=>(q.colorSpace=ft?on:Hn,q.anisotropy=Math.min(16,o),B&&(q.wrapS=Ri,q.wrapT=Ri),q.needsUpdate=!0,t.push(q),q),{roadColor:l,roadRoughness:h,roadBump:d}=Jv(c),p=Kv(c),u=n1(c),m=i1(c),v=Qv(c),g=e1(c),f=ih(c,1),M=ih(c,-1),w=o1(c),{color:x,normal:b,roughness:_}=d1(c),E=f1(c),T=p1(c),S=m1(c),y=M1(c),C=l1(c),N=u1(c),k=c1(c),X=h1(c),{firBoughAlpha:L,cypressScaleAlpha:z,pineNeedleTuftAlpha:ot,broadleafCanopyAlpha:W,mapleLeafAlpha:at,beechGoldenLeafAlpha:et,rhododendronBloomAlpha:$,fernFrondAlpha:pt,giantAroidLeafAlpha:yt,yushanCaneMatAlpha:V,miscanthusPlumeAlpha:K,alpineWildflowerAlpha:st}=Xv(c),H=new kf,tt="/mountain/",U=(q,ft)=>{const B=H.load(`${tt}assets/textures/${q}`);return B.colorSpace=ft?on:Hn,B.wrapS=Ri,B.wrapT=Ri,B.anisotropy=Math.min(16,o),B.generateMipmaps=!0,B.minFilter=pi,B.magFilter=wn,t.push(B),B},ct=q=>({diff:U(`${q}_diff.jpg`,!0),nor:U(`${q}_nor.jpg`,!1),rough:U(`${q}_rough.jpg`,!1)}),_t=ct("cliff_rock"),Pt=ct("pale_scree"),Ct=ct("forest_moss"),I=ct("alpine_grass"),Zt=ct("cypress_bark"),Mt=ct("hinoki_bark"),xt=ct("pine_bark"),ut=ct("hardwood_bark"),rt=ct("asphalt"),vt=ct("concrete_moss");return{roadColor:l,roadRoughness:h,roadBump:d,roadStencil14A:p,terrainDetail:u,retainingWall:m,tunnelLiner:v,tunnelClearanceSign:g,chevronRight:f,chevronLeft:M,goreChevron:w,shotcreteGrid:x,shotcreteGridNormal:b,shotcreteGridRoughness:_,rockfallNet:E,snowShedHazardStripe:T,snowChainSign:S,singleLaneSign:y,getWulingArchPlaqueTexture:(q,ft)=>{const B=`arch:${q}:${ft}`,dt=r.get(B);if(dt)return dt;const bt=g1(c,q,ft);return r.set(B,bt),bt},getLodgeSignTexture:(q,ft)=>{const B=`lodge:${q}:${ft}`,dt=r.get(B);if(dt)return dt;const bt=v1(c,q,ft);return r.set(B,bt),bt},getOverlookBoardTexture:(q,ft)=>{const B=`overlook:${q}:${ft}`,dt=r.get(B);if(dt)return dt;const bt=x1(c,q,ft);return r.set(B,bt),bt},cloudPuff:C,mistWispAlpha:N,lightGlow:k,headlightBeam:X,firBoughAlpha:L,cypressScaleAlpha:z,pineNeedleTuftAlpha:ot,broadleafCanopyAlpha:W,mapleLeafAlpha:at,beechGoldenLeafAlpha:et,rhododendronBloomAlpha:$,fernFrondAlpha:pt,giantAroidLeafAlpha:yt,yushanCaneMatAlpha:V,miscanthusPlumeAlpha:K,alpineWildflowerAlpha:st,pbrCliffRock:_t,pbrPaleScree:Pt,pbrForestMoss:Ct,pbrAlpineGrass:I,pbrCypressBark:Zt,pbrHinokiBark:Mt,pbrPineBark:xt,pbrHardwoodBark:ut,pbrAsphalt:rt,pbrConcreteMoss:vt,getKmSignTexture:(q,ft="台14甲")=>{const B=`${ft}:${q}`,dt=e.get(B);if(dt)return dt;const bt=s1(c,q,ft);return e.set(B,bt),bt},getAltitudeSignTexture:q=>{const ft=n.get(q);if(ft)return ft;const B=r1(c,q);return n.set(q,B),B},getBridgePlaqueTexture:q=>{const ft=i.get(q);if(ft)return ft;const B=jv(c,q);return i.set(q,B),B},getTunnelPlaqueTexture:(q,ft)=>{const B=`${q}:${Math.round(ft)}`,dt=s.get(B);if(dt)return dt;const bt=t1(c,q,Math.round(ft));return s.set(B,bt),bt},getForkGantryTexture:(q,ft,B,dt,bt)=>{const Nt=`${q}|${ft}|${B}|${dt}|${bt}`,It=a.get(Nt);if(It)return It;const Gt=a1(c,q,ft,B,dt,bt);return a.set(Nt,Gt),Gt},dispose:()=>{for(const q of t)q.dispose()}}}function Jv(o){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const c=r.getContext("2d");i.fillStyle="#6c7278",i.fillRect(0,0,512,512),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);const l=i.createLinearGradient(0,0,26,0);l.addColorStop(0,"rgba(98, 92, 82, 0.55)"),l.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=l,i.fillRect(0,0,26,512);const h=i.createLinearGradient(512,0,486,0);h.addColorStop(0,"rgba(98, 92, 82, 0.55)"),h.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=h,i.fillRect(486,0,26,512);const d=f=>{const M=i.createLinearGradient(f-42,0,f+42,0);M.addColorStop(0,"rgba(20, 22, 26, 0)"),M.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),M.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=M,i.fillRect(f-42,0,84,512);const w=a.createLinearGradient(f-38,0,f+38,0);w.addColorStop(0,"rgba(155, 155, 155, 0)"),w.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),w.addColorStop(1,"rgba(155, 155, 155, 0)"),a.fillStyle=w,a.fillRect(f-38,0,76,512)};d(512*.22),d(512*.36),d(512*.64),d(512*.78);let p=1337;const u=()=>(p=p*1664525+1013904223>>>0,p/4294967296),m=i.getImageData(0,0,512,512),v=c.getImageData(0,0,512,512),g=a.getImageData(0,0,512,512);for(let f=0;f<m.data.length;f+=4){const M=(u()-.5)*28,w=(u()-.5)*14;m.data[f]=Math.min(255,Math.max(0,m.data[f]+M)),m.data[f+1]=Math.min(255,Math.max(0,m.data[f+1]+M)),m.data[f+2]=Math.min(255,Math.max(0,m.data[f+2]+M));const x=Math.min(255,Math.max(0,128+M*2.1+w));v.data[f]=x,v.data[f+1]=x,v.data[f+2]=x;const b=Math.min(255,Math.max(95,g.data[f]+M*.9));g.data[f]=b,g.data[f+1]=b,g.data[f+2]=b}i.putImageData(m,0,0),c.putImageData(v,0,0),a.putImageData(g,0,0),i.fillStyle="rgba(232, 235, 232, 0.9)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let f=0;f<6;f++){i.beginPath();let M=u()*512,w=u()*512;i.moveTo(M,w);for(let x=0;x<5;x++)M+=(u()-.5)*48,w+=u()*32,i.lineTo(M,w);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let f=0;f<240;f++){const M=u()<.5?245+u()*22:u()<.5?24+u()*8:480+u()*8,w=u()*512;i.fillRect(M,w,1+u()*2,1+u()*3)}return a.fillStyle="rgba(130, 130, 130, 0.6)",a.fillRect(24,0,8,512),a.fillRect(480,0,8,512),a.fillRect(512*.5-11,0,7,512),a.fillRect(512*.5+4,0,7,512),{roadColor:o(new Te(n),!0,!0),roadRoughness:o(new Te(s),!1,!0),roadBump:o(new Te(r),!1,!0)}}function Kv(o){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let s=0;s<n.length;s++)e.save(),e.translate(128,i[s]),e.scale(1,1.48),e.font=n[s]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[s],0,0),e.fillText(n[s],0,0),e.restore();return e.restore(),o(new Te(t),!0,!1)}function jv(o,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),o(new Te(e),!0,!1)}function Qv(o){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,"rgba(20, 22, 24, 0)"),s.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),s.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=s,i.fillRect(0,0,512,512);let a=9187;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let l=0;l<160;l++){const h=r()*512,d=r()*512,p=8+r()*26;i.fillStyle=l%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(h,d,p,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let l=0;l<512;l+=128)i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke();const c=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,c),i.fillRect(0,512-c,512,c),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let l=0;l<512;l+=32)i.beginPath(),i.moveTo(l,0),i.lineTo(l,c),i.moveTo(l,512-c),i.lineTo(l,512),i.stroke();for(let l=26;l<c;l+=26)i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.moveTo(0,512-l),i.lineTo(512,512-l),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,c-7,512,7),i.fillRect(0,512-c,512,7),o(new Te(n),!0,!0)}function t1(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),o(new Te(n),!0,!1)}function e1(o){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),o(new Te(t),!0,!1)}function n1(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let s=4201;const a=()=>(s=s*1664525+1013904223>>>0,s/4294967296);for(let c=0;c<256;c++)for(let l=0;l<256;l++){const h=(c*256+l)*4,d=Math.sin(c/256*Math.PI*16+Math.sin(l/256*Math.PI*4)*1.4)*20,p=(a()-.5)*44,u=Math.min(255,Math.max(0,128+d+p));i.data[h]=u,i.data[h+1]=u,i.data[h+2]=u,i.data[h+3]=255}n.putImageData(i,0,0);const r=o(new Te(e),!1,!0);return r.repeat.set(8,8),r}function i1(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let s=0;s<42;s++){const a=s*59%256,r=s*83%256,c=18+s%24;n.fillStyle=s%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(a,r,c,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[s,a]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(s,a,5.5,0,Math.PI*2),n.fill();const i=o(new Te(e),!0,!0);return i.repeat.set(2,1),i}function ih(o,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),o(new Te(e),!0,!1)}function s1(o,t,e="台14甲"){const n=document.createElement("canvas");n.width=256,n.height=384;const i=n.getContext("2d");i.fillStyle="#eef1ee",i.fillRect(0,0,256,384),i.strokeStyle="#1d6b45",i.lineWidth=14,i.strokeRect(10,10,236,364);const s=e.startsWith("投");i.fillStyle=s?"#2a7b4f":"#1b5da3",i.beginPath(),i.moveTo(56,44),i.lineTo(200,44),i.lineTo(212,74),i.quadraticCurveTo(212,165,128,196),i.quadraticCurveTo(44,165,44,74),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=5,i.stroke();const a=e.slice(0,1),r=e.slice(1).replace("線","");return i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 32px "Noto Sans TC", sans-serif',i.fillText(a,128,86),i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(r,128,142),i.fillStyle="#1a2024",i.font='700 78px "Barlow Semi Condensed", sans-serif',i.fillText(`${t}K`,128,286),i.fillStyle="#4e5b61",i.font='600 24px "Noto Sans TC", sans-serif',i.fillText("中央山脈公路",128,342),o(new Te(n),!0,!1)}function o1(o){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#f2b818",e.fillRect(0,0,256,256),e.strokeStyle="#181a1c",e.lineWidth=10,e.strokeRect(8,8,240,240),e.fillStyle="#16181a";for(let n=32;n<240;n+=64)e.beginPath(),e.moveTo(128,n),e.lineTo(232,n+54),e.lineTo(232,n+82),e.lineTo(128,n+28),e.lineTo(24,n+82),e.lineTo(24,n+54),e.closePath(),e.fill();return o(new Te(t),!0,!1)}function a1(o,t,e,n,i,s){const c=document.createElement("canvas");c.width=1024,c.height=288;const l=c.getContext("2d");l.fillStyle="#146441",l.fillRect(0,0,1024,288),l.strokeStyle="#f2f6f3",l.lineWidth=10,l.strokeRect(10,10,1004,268),l.fillStyle="rgba(255, 255, 255, 0.42)",l.fillRect(1024*.5-2,74,4,190),l.fillStyle="rgba(10, 38, 24, 0.48)",l.fillRect(15,15,994,56),l.fillStyle="#f7d874",l.textAlign="center",l.textBaseline="middle",l.font='700 32px "Noto Sans TC", sans-serif',l.fillText(`前方岔路 · ${t}`,1024*.5,44);const h=(d,p,u,m)=>{l.fillStyle=u.startsWith("投")?"#26784b":"#1b5da3",l.strokeStyle="#ffffff",l.lineWidth=4,l.beginPath(),l.roundRect(d-196,102,136,62,14),l.fill(),l.stroke(),l.fillStyle="#ffffff",l.textAlign="center",l.textBaseline="middle",l.font='700 34px "Noto Sans TC", sans-serif',l.fillText(u,d-128,135),l.textAlign="left",l.font='700 52px "Noto Sans TC", sans-serif',l.fillText(m,d-42,136),l.fillStyle="#ffffff",l.textAlign="center",l.font='700 56px "Noto Sans TC", sans-serif',l.fillText(p,d,224)};return h(1024*.25,"↖ 左線",e,n),h(1024*.75,"右線 ↗",i,s),o(new Te(c),!0,!1)}function r1(o,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),o(new Te(e),!0,!1)}function l1(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const s of i){const a=n.createRadialGradient(s.x,s.y,s.r*.1,s.x,s.y,s.r);a.addColorStop(0,`rgba(255, 255, 255, ${s.a})`),a.addColorStop(.55,`rgba(250, 252, 255, ${s.a*.55})`),a.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=a,n.fillRect(0,0,256,256)}return o(new Te(e),!0,!1)}function c1(o){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),o(new Te(e),!0,!1)}function h1(o){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),s=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return s.addColorStop(0,"rgba(255, 248, 228, 0.95)"),s.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),s.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),s.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=s,i.fillRect(0,0,256,512),i.restore(),o(new Te(n),!0,!1)}function u1(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);let i=8821;const s=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<22;a++){const r=s()*Math.PI*2,c=s()*58,l=128+Math.cos(r)*c*1.25,h=128+Math.sin(r)*c*.68,d=34+s()*56,p=.09+s()*.14,u=n.createRadialGradient(l,h,d*.08,l,h,d);u.addColorStop(0,`rgba(242, 248, 252, ${p})`),u.addColorStop(.5,`rgba(226, 236, 244, ${p*.48})`),u.addColorStop(1,"rgba(220, 232, 240, 0)"),n.fillStyle=u,n.fillRect(0,0,256,256)}return o(new Te(e),!0,!1)}function d1(o){const i=new Float32Array(262144),s=(m,v)=>{const g=Math.sin(m*127.1+v*311.7)*43758.5453123;return g-Math.floor(g)};for(let m=0;m<512;m++){const v=m%256,g=Math.min(v,256-v);for(let f=0;f<512;f++){const M=f%256,w=Math.min(M,256-M),x=Math.min(w,g);let b=.25;x<24?b=.96:x<35&&(b=.96-(x-24)/11*.71);const _=(s(f*.5,m*.5)-.5)*(x<24?.08:.16),E=(s(Math.floor(f/6),Math.floor(m/6))-.5)*.09;b+=_+E;const T=M-256*.5,S=v-256*.66,y=Math.hypot(T,S);y<10.5&&(b=y<7.5?.02:.65),i[m*512+f]=b}}const a=document.createElement("canvas");a.width=512,a.height=512;const r=a.getContext("2d");r.fillStyle="#5c605a",r.fillRect(0,0,512,512);for(let m=0;m<4200;m++){const v=Math.floor(s(m*1.13,7.7)*512),g=Math.floor(s(m*2.41,13.3)*512),f=2+Math.floor(s(m,3.1)*5),M=70+Math.floor(s(m*3.7,9.2)*48);r.fillStyle=`rgba(${M}, ${M+4}, ${M-2}, 0.28)`,r.fillRect(v,g,f,f)}for(let m=0;m<2;m++)for(let v=0;v<2;v++){const g=v*256,f=m*256,M=r.createLinearGradient(0,f+24,0,f+24+76);M.addColorStop(0,"rgba(28, 36, 26, 0.56)"),M.addColorStop(.45,"rgba(46, 62, 38, 0.36)"),M.addColorStop(1,"rgba(46, 62, 38, 0.0)"),r.fillStyle=M,r.fillRect(g+24,f+24,208,76);for(let _=0;_<7;_++){const E=g+24+18+s(v*19+_,m*31)*172,T=48+s(_*5,v+m*7)*95,S=r.createLinearGradient(0,f+24+2,0,f+24+T);S.addColorStop(0,"rgba(30, 34, 28, 0.32)"),S.addColorStop(1,"rgba(30, 34, 28, 0.0)"),r.fillStyle=S,r.fillRect(E,f+24+2,4+_%3*2,T)}r.strokeStyle="rgba(22, 26, 24, 0.48)",r.lineWidth=8,r.strokeRect(g+24+3,f+24+3,202,202);const w=g+256*.5,x=f+256*.66,b=r.createLinearGradient(0,x,0,x+68);b.addColorStop(0,"rgba(24, 30, 24, 0.58)"),b.addColorStop(1,"rgba(24, 30, 24, 0.0)"),r.fillStyle=b,r.fillRect(w-9,x,18,68),r.fillStyle="#4e5552",r.beginPath(),r.arc(w,x,10.5,0,Math.PI*2),r.fill(),r.fillStyle="#181c1a",r.beginPath(),r.arc(w,x,7.2,0,Math.PI*2),r.fill()}for(let m=0;m<=2;m++){const v=m*256;r.fillStyle="#a4a9a2",r.fillRect(v-24,0,48,512),r.fillRect(0,v-24,512,48),r.fillStyle="rgba(224, 228, 220, 0.34)",r.fillRect(v-24,0,5,512),r.fillRect(0,v-24,512,5),r.fillStyle="rgba(42, 46, 42, 0.38)",r.fillRect(v+24-5,0,5,512),r.fillRect(0,v+24-5,512,5)}for(let m=0;m<1600;m++){const v=Math.floor(s(m*4.3,2.1)*512),g=Math.floor(s(m*1.7,8.9)*512),f=v%256,M=g%256;if(Math.min(f,256-f,M,256-M)>=24)continue;const w=138+Math.floor(s(m*7.1,4.4)*44);r.fillStyle=`rgba(${w}, ${w+2}, ${w-3}, 0.24)`,r.fillRect(v,g,4,4)}for(let m=0;m<=2;m++)for(let v=0;v<=2;v++){const g=v*256,f=m*256;r.fillStyle="#5c605c",r.fillRect(g-12,f-12,24,24),r.strokeStyle="rgba(30, 32, 30, 0.55)",r.lineWidth=2,r.strokeRect(g-12,f-12,24,24),r.fillStyle="#8b8f8c",r.beginPath(),r.arc(g,f,6.2,0,Math.PI*2),r.fill(),r.fillStyle="#343836",r.beginPath(),r.arc(g,f,2.4,0,Math.PI*2),r.fill()}const c=document.createElement("canvas");c.width=512,c.height=512;const l=c.getContext("2d"),h=l.createImageData(512,512),d=5.2;for(let m=0;m<512;m++){const v=(m-1+512)%512,g=(m+1)%512;for(let f=0;f<512;f++){const M=(f-1+512)%512,w=(f+1)%512,x=(i[m*512+w]-i[m*512+M])*d,b=(i[g*512+f]-i[v*512+f])*d,_=1/Math.hypot(-x,b,1),E=(m*512+f)*4;h.data[E]=Math.round((-x*_*.5+.5)*255),h.data[E+1]=Math.round((b*_*.5+.5)*255),h.data[E+2]=Math.round((_*.5+.5)*255),h.data[E+3]=255}}l.putImageData(h,0,0);const p=document.createElement("canvas");p.width=512,p.height=512;const u=p.getContext("2d");u.fillStyle="#e8e8e8",u.fillRect(0,0,512,512);for(let m=0;m<=2;m++){const v=m*256;u.fillStyle="#cccccc",u.fillRect(v-24,0,48,512),u.fillRect(0,v-24,512,48)}for(let m=0;m<2;m++)for(let v=0;v<2;v++)u.fillStyle="rgba(130, 130, 130, 0.55)",u.fillRect(v*256+256*.5-10,m*256+256*.66,20,68);return{color:o(new Te(a),!0,!0),normal:o(new Te(c),!1,!0),roughness:o(new Te(p),!1,!0)}}function f1(o){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);const i=42.6667;for(const s of[{color:"rgba(34, 40, 44, 0.92)",width:7.5},{color:"#8f9ba3",width:4.8},{color:"#cdd6dc",width:1.6}]){n.strokeStyle=s.color,n.lineWidth=s.width,n.lineCap="square";for(let a=-512;a<=512*2;a+=i)n.beginPath(),n.moveTo(a,0),n.lineTo(a+512,512),n.stroke(),n.beginPath(),n.moveTo(a,512),n.lineTo(a+512,0),n.stroke()}for(const s of[64,192,320,448]){n.strokeStyle="#2d353a",n.lineWidth=10,n.beginPath(),n.moveTo(0,s),n.lineTo(512,s),n.stroke(),n.strokeStyle="#737f88",n.lineWidth=6.5,n.beginPath(),n.moveTo(0,s),n.lineTo(512,s),n.stroke(),n.strokeStyle="#c0cad0",n.lineWidth=2,n.beginPath(),n.moveTo(0,s-1.5),n.lineTo(512,s-1.5),n.stroke();for(let a=32;a<512;a+=64)n.fillStyle="#535d64",n.fillRect(a-5,s-7,10,14),n.fillStyle="#b4c0c7",n.fillRect(a-3,s-5,6,4)}return o(new Te(e),!0,!0)}function p1(o){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#e6aa24",e.fillRect(0,0,256,128),e.fillStyle="#1b1f22";for(let n=-128;n<384;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n+32,0),e.lineTo(n+32+64,128),e.lineTo(n+64,128),e.closePath(),e.fill();return o(new Te(t),!0,!0)}function m1(o){const t=document.createElement("canvas");t.width=512,t.height=384;const e=t.getContext("2d");e.fillStyle="#e8a825",e.fillRect(0,0,512,384),e.strokeStyle="#14181b",e.lineWidth=18,e.strokeRect(20,20,472,344),e.save(),e.translate(256,86),e.strokeStyle="#14181b",e.lineWidth=7,e.lineCap="round";for(let n=0;n<3;n++)e.save(),e.rotate(n*Math.PI/3),e.beginPath(),e.moveTo(0,-32),e.lineTo(0,32),e.stroke(),e.restore();return e.restore(),e.fillStyle="#14181b",e.textAlign="center",e.textBaseline="middle",e.font='800 58px "Noto Sans TC", sans-serif',e.fillText("加掛雪鏈路段",256,194),e.font='700 40px "Noto Sans TC", sans-serif',e.fillText("路面結冰 · 請減速慢行",256,276),o(new Te(t),!0,!1)}function g1(o,t,e){const n=document.createElement("canvas");n.width=768,n.height=256;const i=n.getContext("2d");return i.fillStyle="#242c2a",i.fillRect(0,0,768,256),i.strokeStyle="#d4a345",i.lineWidth=10,i.strokeRect(14,14,740,228),i.strokeStyle="#e8a825",i.lineWidth=5,i.beginPath(),i.moveTo(294,58),i.lineTo(340,34),i.lineTo(384,56),i.lineTo(426,28),i.lineTo(474,58),i.stroke(),i.fillStyle="#f2f4f2",i.textAlign="center",i.textBaseline="middle",i.font='700 58px "Noto Sans TC", sans-serif',i.fillText(t,384,122),i.fillStyle="#f5c242",i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(`海拔 ${e} M · 台14甲線`,384,192),o(new Te(n),!0,!1)}function v1(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=192;const i=n.getContext("2d");return i.fillStyle="#4b3626",i.fillRect(0,0,512,192),i.strokeStyle="#a8845d",i.lineWidth=10,i.strokeRect(10,10,492,172),i.fillStyle="#f6efe4",i.textAlign="center",i.textBaseline="middle",i.font='700 56px "Noto Sans TC", sans-serif',i.fillText(t,256,82),i.fillStyle="#e8c488",i.font='600 34px "Barlow Semi Condensed", sans-serif',i.fillText(`ELEV. ${e} M`,256,140),o(new Te(n),!0,!1)}function x1(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=320;const i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,320);return s.addColorStop(0,"#1e3346"),s.addColorStop(1,"#142028"),i.fillStyle=s,i.fillRect(0,0,512,320),i.strokeStyle="#a8b4ba",i.lineWidth=8,i.strokeRect(12,12,488,296),i.strokeStyle="#e8a825",i.lineWidth=4,i.beginPath(),i.moveTo(42,200),i.lineTo(135,138),i.lineTo(198,168),i.lineTo(278,92),i.lineTo(356,152),i.lineTo(418,124),i.lineTo(470,200),i.stroke(),i.fillStyle="#f2f4f2",i.textAlign="left",i.font='700 38px "Noto Sans TC", sans-serif',i.fillText(t,38,62),i.fillStyle="#a8b4ba",i.font='600 24px "Barlow Semi Condensed", sans-serif',i.fillText(`中央山脈展望 · 海拔 ${e} M`,38,256),i.fillStyle="#f5c242",i.font='500 20px "Noto Sans TC", sans-serif',i.fillText("合歡主峰 / 奇萊北峰 / 雲海稜線",38,286),o(new Te(n),!0,!1)}function M1(o){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.clearRect(0,0,512,512),e.save(),e.translate(256,256),e.rotate(Math.PI/4);const n=330;return e.fillStyle="#f2b718",e.fillRect(-n*.5,-n*.5,n,n),e.strokeStyle="#181818",e.lineWidth=22,e.strokeRect(-n*.5+16,-n*.5+16,n-32,n-32),e.restore(),e.strokeStyle="#181818",e.lineWidth=24,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(192,344),e.lineTo(192,268),e.lineTo(228,206),e.lineTo(228,126),e.stroke(),e.beginPath(),e.moveTo(320,344),e.lineTo(320,268),e.lineTo(284,206),e.lineTo(284,126),e.stroke(),e.fillStyle="#181818",e.textAlign="center",e.textBaseline="middle",e.font='800 44px "Noto Sans TC", sans-serif',e.fillText("單行道",256,378),o(new Te(t),!0,!1)}const sh=["#e8ecef","#48525c","#1f364d","#8c2c2c","#2a4a3a","#a89f91","#22262b"];function w1(o,t,e){const n=new de,i=new de;n.add(i);const s=[],a=[],r=[],c=T=>(s.push(T),T),l=T=>(a.push(T),T),h=l(new Ot({color:"#1b1e21",roughness:.88,metalness:.08})),d=l(new Ot({color:"#b4bcc2",roughness:.35,metalness:.72})),p=l(new Ot({color:"#18242c",roughness:.14,metalness:.75})),u=l(new Ot({color:"#24292e",roughness:.7,metalness:.25})),m=l(new Ot({color:"#fff8e8",emissive:"#ffebb8",emissiveIntensity:.35,roughness:.18})),v=l(new Ot({color:"#6b1212",emissive:"#ff1f1f",emissiveIntensity:.25,roughness:.28})),g=l(new ia({map:e.lightGlow,color:"#fff2cc",transparent:!0,opacity:0,depthWrite:!1,blending:Un})),f=l(new ia({map:e.lightGlow,color:"#ff2b2b",transparent:!0,opacity:0,depthWrite:!1,blending:Un})),M=(T,S,y,C,N)=>{const k=new de;k.position.set(T,S,y);const X=c(new ve(C,C,N,12));X.rotateZ(Math.PI*.5);const L=new ht(X,h),z=c(new ve(C*.54,C*.54,N+.02,8));z.rotateZ(Math.PI*.5);const ot=new ht(z,d);k.add(L,ot),n.add(k),r.push(k)},w=(T,S,y,C,N,k,X)=>{const L=c(new Rt(k,X,.08)),z=c(new Rt(k*1.15,X*.9,.08));for(const ot of[-1,1]){const W=new ht(L,m);W.position.set(ot*T,S,y),i.add(W);const at=new Gs(g);at.position.set(ot*T,S,y-.14),at.scale.set(1.5,1.5,1),i.add(at);const et=new ht(z,v);et.position.set(ot*T,C,N),i.add(et);const $=new Gs(f);$.position.set(ot*T,C,N+.14),$.scale.set(1,1,1),i.add($)}};let x=.95,b=2.25,_=.34;if(o==="truck"){x=.88,b=2.15,_=.32;const T=l(new Ot({color:"#1b64c4",roughness:.34,metalness:.32})),S=l(new Ot({color:"#2c5ca0",roughness:.48,metalness:.42})),y=l(new Ot({color:"#d67e28",roughness:.78})),C=l(new Ot({color:"#78a852",roughness:.86})),N=l(new Ot({color:"#2b5848",roughness:.82})),k=new ht(c(new Rt(1.62,1.38,1.35)),T);k.position.set(0,1.02,-1.25),k.castShadow=!0,i.add(k);const X=new ht(c(new Rt(1.48,.56,.08)),p);X.position.set(0,1.34,-1.91),X.rotation.x=.14,i.add(X);for(const W of[-1,1]){const at=new ht(c(new Rt(.06,.46,.78)),p);at.position.set(W*.8,1.34,-1.28),i.add(at)}const L=new ht(c(new Rt(1.68,.22,2.55)),u);L.position.set(0,.66,.68),i.add(L);const z=new ht(c(new Rt(1.68,.42,2.52)),S);z.position.set(0,.92,.68),z.castShadow=!0,i.add(z);const ot=new ht(c(new Rt(1.58,1.05,.08)),u);if(ot.position.set(0,1.48,-.52),i.add(ot),t%2===0)for(let W=0;W<2;W++)for(let at=-1;at<=1;at+=2){const et=new ht(c(new Rt(.68,.52,.85)),y);et.position.set(at*.38,1.28,.12+W*1.02),i.add(et);const $=new ht(c(new da(.28,0)),C);$.scale.set(1.15,.7,1.25),$.position.set(at*.38,1.56,.12+W*1.02),i.add($)}else{const W=new ht(c(new Rt(1.52,.88,2.25)),N);W.position.set(0,1.42,.68),i.add(W)}M(-.76,_,-1.22,_,.22),M(.76,_,-1.22,_,.22),M(-.76,_,1.18,_,.24),M(.76,_,1.18,_,.24),w(.58,.72,-1.94,.66,1.96,.26,.16)}else if(o==="moto"){x=.5,b=1.15,_=.32;const T=l(new Ot({color:t%2===0?"#c93b2b":"#2c689c",roughness:.26,metalness:.58})),S=l(new Ot({color:"#242a30",roughness:.75})),y=l(new Ot({color:"#e8ecef",roughness:.22,metalness:.3})),C=new ht(c(new Rt(.46,.52,1.55)),T);C.position.set(0,.68,0),C.castShadow=!0,i.add(C);const N=new ht(c(new Rt(.44,.42,.48)),T);N.position.set(0,.92,-.64),N.rotation.x=.45,i.add(N);const k=new ht(c(new Rt(.46,.66,.34)),S);k.position.set(0,1.24,.08),k.rotation.x=-.35,i.add(k);const X=new ht(c(new ki(.18,10,8)),y);X.position.set(0,1.62,-.06),i.add(X),M(0,_,-.74,_,.14),M(0,_,.72,_,.18);const L=new ht(c(new Rt(.24,.14,.08)),m);L.position.set(0,.88,-.9),i.add(L);const z=new Gs(g);z.position.set(0,.88,-1.04),z.scale.set(1.4,1.4,1),i.add(z);const ot=new ht(c(new Rt(.22,.1,.08)),v);ot.position.set(0,.84,.84),i.add(ot);const W=new Gs(f);W.position.set(0,.84,.94),W.scale.set(.85,.85,1),i.add(W)}else if(o==="bus"){x=1.22,b=4.55,_=.46;const T=l(new Ot({color:"#ecefed",roughness:.32,metalness:.25})),S=l(new Ot({color:t%2===0?"#1d6b52":"#d48224",roughness:.35,metalness:.35})),y=new ht(c(new Rt(2.38,1.32,8.8)),T);y.position.set(0,1.18,0),y.castShadow=!0,i.add(y);const C=new ht(c(new Rt(2.41,.32,8.82)),S);C.position.set(0,1.45,0),i.add(C);const N=new ht(c(new Rt(2.34,1.15,8.58)),p);N.position.set(0,2.38,0),i.add(N);const k=new ht(c(new Rt(2.34,.26,8.7)),T);k.position.set(0,3.04,0),i.add(k);const X=new ht(c(new Rt(1.5,.28,2.6)),T);X.position.set(0,3.24,-.4),i.add(X),M(-1.12,_,-2.85,_,.3),M(1.12,_,-2.85,_,.3),M(-1.12,_,2.65,_,.34),M(1.12,_,2.65,_,.34),w(.88,.88,-4.42,1.05,4.42,.34,.2)}else{x=.94,b=2.22,_=.34;const T=sh[Math.abs(t)%sh.length],S=l(new Ot({color:T,roughness:.26,metalness:.48})),y=new ht(c(new Rt(1.84,.64,4.35)),S);y.position.set(0,.66,0),y.castShadow=!0,i.add(y);const C=t%3===0,N=C?2.48:2.02,k=C?.62:.52,X=new ht(c(new Rt(1.58,k,N)),p);X.position.set(0,1+k*.42,C?.36:.16),i.add(X);const L=new ht(c(new Rt(1.54,.08,N-.12)),S);L.position.set(0,1+k*.92,C?.36:.16),i.add(L);const z=new ht(c(new Rt(1.86,.22,.2)),u);z.position.set(0,.42,-2.14),i.add(z),M(-.88,_,-1.32,_,.24),M(.88,_,-1.32,_,.24),M(-.88,_,1.32,_,.24),M(.88,_,1.32,_,.24),w(.68,.76,-2.18,.82,2.18,.34,.14)}return{kind:o,root:n,bodyGroup:i,wheels:r,halfWidth:x,halfLength:b,wheelRadius:_,setLights:(T,S,y)=>{m.emissiveIntensity=T?2.8+y*1.4:.28,g.opacity=T?.52+y*.38:0,v.emissiveIntensity=S?3.8:T?1.35:.22,f.opacity=S?.58+y*.26:T?.22+y*.24:0},dispose:()=>{for(const T of s)T.dispose();for(const T of a)T.dispose()}}}const oh={off:0,light:6,medium:12,busy:20};class y1{root=new de;textures;density;agents=[];nextAgentId=1;spawnCooldown=0;tmpSample={edgeId:0,s:0,position:new P,tangent:new P,right:new P,up:new P,heading:0,curvature:0,grade:0,altitudeMeters:2500,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,snowShedFactor:0,snowShedCliffSide:0,snowShedPillarSpacing:5.6,turnoutExtraLeft:0,turnoutExtraRight:0,singleLaneFactor:0,uFactor:0,halfWidth:3.7};tmpEuler=new vn(0,0,0,"YXZ");constructor(t,e="medium"){this.textures=t,this.density=e}setDensity(t){this.density=t;const e=oh[t];for(;this.agents.length>e;){const n=this.agents.pop();this.root.remove(n.rig.root),n.rig.dispose()}}clearAll(){for(const t of this.agents)this.root.remove(t.rig.root),t.rig.dispose();this.agents=[]}getAgents(){return this.agents}pickVehicleProfile(t){const e=(t*2654435761>>>0)/4294967296;return e<.44?{kind:"sedan",speedKmh:52+t%16}:e<.72?{kind:"truck",speedKmh:40+t%12}:e<.88?{kind:"moto",speedKmh:58+t%16}:{kind:"bus",speedKmh:38+t%10}}spawnTrafficAgent(t,e,n,i,s){let r=t.getEdge(e).id,c;if(s){const v=i===1?75+Math.random()*340:120+Math.random()*380;c=n+v}else i===1?c=Math.random()<.82?n+230+Math.random()*190:n-(120+Math.random()*80):c=n+260+Math.random()*200;const l=t.getEdge(r);if(c>l.length-12){const v=t.getJunction(l.endJunctionId);if(v&&v.expanded){const g=Math.random()<.5?v.leftEdgeId:v.rightEdgeId;if(g!==null)c=Math.max(20,c-l.length),r=g;else return}else return}else if(c<l.minS+10)return;if(r===e&&Math.abs(c-n)<42)return;for(let v=0;v<this.agents.length;v++){const g=this.agents[v];if(g.edgeId===r&&g.direction===i&&Math.abs(g.roadS-c)<38)return}const h=this.nextAgentId++,d=this.pickVehicleProfile(h),p=w1(d.kind,h,this.textures),u=d.speedKmh/3.6,m={id:h,kind:d.kind,edgeId:r,roadS:c,direction:i,lateralOffset:i===1?Fn:-Fn,baseSpeedMs:u,speedMs:u,wheelSpin:0,bodyRoll:0,braking:!1,position:new P,halfWidth:p.halfWidth,halfLength:p.halfLength,rig:p};this.syncAgentTransform(t,m,!1,0),this.root.add(p.root),this.agents.push(m)}update(t,e,n,i,s,a,r){const c=Math.min(t,.05),l=oh[this.density];if(l!==0){if(this.spawnCooldown-=c,this.agents.length<l&&this.spawnCooldown<=0){const h=this.agents.length===0,d=h?Math.min(l,8):1;for(let p=0;p<d;p++){const u=(this.nextAgentId+p)%2===0?-1:1;this.spawnTrafficAgent(e,n,i,u,h)}this.spawnCooldown=.55}for(let h=this.agents.length-1;h>=0;h--){const d=this.agents[h],p=e.getEdge(d.edgeId);p.sample(d.roadS,this.tmpSample);const u=Z(d.roadS+d.direction*26,p.minS,p.length),m=p.sample(u),v=Math.max(Math.abs(this.tmpSample.curvature),Math.abs(m.curvature));let g=Math.min(d.baseSpeedMs,112/(1+v*46)/3.6);const f=Math.max(this.tmpSample.singleLaneFactor,m.singleLaneFactor);if(f>.05&&(g=Math.min(g,Ft(d.baseSpeedMs,36/3.6,f))),d.direction===-1&&d.edgeId===n)for(let S=0;S<p.singleLanes.length;S++){const y=p.singleLanes[S],C=i>=y.sStart-22&&i<=y.sEnd+10,N=d.roadS>y.sEnd&&d.roadS<y.sEnd+36;if(C&&N){g=0;break}}const M=d.direction===1?Fn:-Fn,w=Ft(M,d.kind==="moto"?d.direction*.28:0,f);d.lateralOffset=Ft(d.lateralOffset,w,1-Math.exp(-3.8*c));for(let S=0;S<this.agents.length;S++){if(h===S)continue;const y=this.agents[S];if(y.edgeId!==d.edgeId||y.direction!==d.direction)continue;const C=(y.roadS-d.roadS)*d.direction,N=d.halfLength+y.halfLength+16;if(C>0&&C<N+24){const k=Math.max(0,y.speedMs-(C<N?4.5:.8));k<g&&(g=k)}}if(d.edgeId===n&&d.direction===1){const S=i-d.roadS;S>0&&S<d.halfLength+24&&(g=Math.min(g,S<d.halfLength+12?2.5:10))}const x=d.speedMs,b=g>d.speedMs?4.2:9.5;d.speedMs=Ft(d.speedMs,g,1-Math.exp(-b*c)),d.braking=g<x-.8||(d.speedMs-x)/c<-1.4,d.roadS+=d.direction*d.speedMs*c,d.wheelSpin+=d.speedMs/d.rig.wheelRadius*c;const _=this.tmpSample.curvature*d.direction,E=d.kind==="moto"?Z(-_*d.speedMs*d.speedMs*.055,-.4,.4):Z(_*d.speedMs*d.speedMs*.012,-.075,.075);d.bodyRoll=Ft(d.bodyRoll,E,1-Math.exp(-6.5*c));let T=!1;if(d.direction===1&&d.roadS>=p.length){const S=e.getJunction(p.endJunctionId);if(S&&S.expanded){const y=(d.id%2===0?S.leftEdgeId:S.rightEdgeId)??S.leftEdgeId??S.rightEdgeId;y!==null?(d.roadS-=p.length,d.edgeId=y):T=!0}else T=!0}else if(d.direction===-1&&d.roadS<p.minS)if(p.startJunctionId!==null){const S=e.getJunction(p.startJunctionId);if(S&&S.parentEdgeId!==null){const y=e.getEdge(S.parentEdgeId);d.edgeId=y.id,d.roadS=y.length+(d.roadS-p.minS)}else T=!0}else T=!0;T||(this.syncAgentTransform(e,d,a,r),d.position.distanceToSquared(s)>540*540&&(T=!0)),T&&(this.root.remove(d.rig.root),d.rig.dispose(),this.agents.splice(h,1))}}}syncAgentTransform(t,e,n,i){const s=t.sample(e.edgeId,e.roadS,this.tmpSample);e.position.copy(s.position).addScaledVector(s.right,e.lateralOffset).addScaledVector(s.up,.05),e.rig.root.position.copy(e.position);const a=e.direction===1?s.heading:s.heading+Math.PI,r=Math.atan(s.grade*e.direction),c=s.bankAngle*e.direction;this.tmpEuler.set(r,-a,c,"YXZ"),e.rig.root.quaternion.setFromEuler(this.tmpEuler),e.rig.bodyGroup.rotation.z=e.bodyRoll;for(let h=0;h<e.rig.wheels.length;h++)e.rig.wheels[h].rotation.x=-e.wheelSpin;const l=s.tunnelFactor>.1||s.portalDist>-20&&s.portalDist<0;e.rig.setLights(n||l,e.braking,Math.max(i,l?.9:0))}findLeadVehicle(t,e,n=56){let i=null,s=n;for(let a=0;a<this.agents.length;a++){const r=this.agents[a];if(r.edgeId!==t||r.direction!==1)continue;const c=r.roadS-e-r.halfLength;c>-1.5&&c<s&&(s=c,i=r)}return i?{agent:i,gapMeters:Math.max(0,s)}:null}isLeftLaneClearForOvertake(t,e,n=24,i=155){for(let s=0;s<this.agents.length;s++){const a=this.agents[s];if(a.edgeId!==t)continue;const r=a.roadS-e;if(a.direction===-1&&r>-n&&r<i)return!1}return!0}checkPlayerGraze(t,e,n,i){for(let s=0;s<this.agents.length;s++){const a=this.agents[s],r=t.x-a.position.x,c=t.y-a.position.y,l=t.z-a.position.z;if(Math.abs(c)>3.5)continue;const h=r*r+l*l,d=Math.max(n+a.halfWidth,(i+a.halfLength)*.56);if(h<d*d)return{hit:!0,pushLatSign:r*e.x+l*e.z>=0?1:-1,otherSpeedMs:a.speedMs,sameDir:a.direction===1}}return null}dispose(){this.clearAll()}}function ah(o=1){const t={uTime:{value:0},uColor:{value:new G("#eef4f8")},uShadowColor:{value:new G("#95abbe")},uSunDir:{value:new P(.4,.5,-.6)},uSunColor:{value:new G("#fff2dc")},uOpacity:{value:.42},uFogColor:{value:new G("#bcd0de")},uFogDensity:{value:5e-4},uLayerScale:{value:o}};return{material:new sn({transparent:!0,depthWrite:!1,side:Ne,uniforms:t,vertexShader:`
      attribute float aMistSeed;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSeed;

      void main() {
        vUv = uv;
        vSeed = aMistSeed;
        #ifdef USE_INSTANCING
          vec4 instWorld = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorldPos = instWorld.xyz;
        #else
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
        #endif
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorldPos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uShadowColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uOpacity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uLayerScale;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSeed;

      ${Rn}

      void main() {
        // Soft stretched elliptical envelope with feathered ridge bottom & airy wisp crown
        vec2 c = vUv * 2.0 - 1.0;
        float env = length(vec2(c.x * 0.88, c.y * 1.18));
        float softMask = smoothstep(1.0, 0.08, env);
        if (softMask < 0.01) discard;

        // Domain-warped 3-octave animated curl FBM anchored to static seed (zero strobe/popping!)
        float t = uTime * (0.018 + vSeed * 0.012);
        vec2 baseUv = vUv * vec2(2.6, 1.9) * uLayerScale + vec2(vSeed * 19.3, vSeed * 11.7);
        vec2 warp = vec2(
          wVNoise(baseUv * 0.85 + vec2(t * 0.9, -t * 0.5)),
          wVNoise(baseUv * 0.85 + vec2(-t * 0.6, t * 0.8) + vec2(5.2, 1.3))
        );
        vec2 flowUv = baseUv + (warp - 0.5) * 0.85 + vec2(t * 1.4, -t * 0.45);
        float fbm = wFbm3(flowUv);
        float wispEdge = smoothstep(0.26, 0.80, fbm);

        // Smooth camera distance dissolution so ribbons never pop near the windshield or hard-clip afar
        float camDist = length(vWorldPos - cameraPosition);
        float nearFade = smoothstep(16.0, 56.0, camDist);
        float farFade = 1.0 - smoothstep(520.0, 1450.0, camDist);

        // Height-based cloud illumination + luminous Mie forward sun scattering
        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        vec3 sunDir = normalize(uSunDir);
        float sunCos = max(dot(viewDir, sunDir), 0.0);
        float mieGlow = pow(sunCos, 5.0) * 0.34 + pow(sunCos, 16.0) * 0.24;

        float topLit = smoothstep(0.05, 0.94, vUv.y * 0.62 + fbm * 0.46);
        vec3 col = mix(uShadowColor, uColor, topLit);
        // Silver/golden sunlit halo hugging thin edges of alpine cloud wisps
        float thinRim = (1.0 - wispEdge * 0.55) * smoothstep(0.15, 0.72, topLit);
        col += uSunColor * mieGlow * (0.45 + 0.55 * thinRim);

        // Blend gracefully into atmospheric aerial perspective
        float fogAmt = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist * 0.48);
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.78));

        float alpha = softMask * softMask * wispEdge * nearFade * farFade * uOpacity;
        if (alpha < 0.008) discard;

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:t}}function S1(){const o={uTime:{value:0},uWorldOffset:{value:new Bt},uSunDir:{value:new P(.4,.5,-.6)},uSunColor:{value:new G("#fff4df")},uColor:{value:new G("#e6eef4")},uShadowColor:{value:new G("#8da2b5")},uOpacity:{value:.34}};return{material:new sn({transparent:!0,depthWrite:!1,side:Ne,uniforms:o,vertexShader:`
      uniform float uTime;
      uniform vec2 uWorldOffset;
      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vRadial;
      varying float vBillow;

      ${Rn}

      void main() {
        vec3 pos = position;
        vec2 wxz = pos.xz + uWorldOffset;
        vec2 flow = wxz * 0.0019 + vec2(uTime * 0.011, -uTime * 0.006);
        float b1 = wVNoise(flow);
        float b2 = wVNoise(flow * 2.3 - vec2(uTime * 0.015, uTime * 0.009));
        float billow = b1 * 0.62 + b2 * 0.38;
        pos.y += (billow - 0.5) * 32.0;

        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldXZ = wxz;
        vWorldPos = wp.xyz;
        vRadial = length(position.xz);
        vBillow = billow;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uColor;
      uniform vec3 uShadowColor;
      uniform float uOpacity;

      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vRadial;
      varying float vBillow;

      ${Rn}

      void main() {
        vec2 p = vWorldXZ * 0.0028 + vec2(uTime * 0.013, -uTime * 0.007);
        vec2 q = vec2(wVNoise(p + vec2(1.7, 9.2)), wVNoise(p + vec2(8.3, 2.8)));
        float n = wFbm3(p + (q - 0.5) * 0.95);
        float density = smoothstep(0.30, 0.80, n * 0.72 + vBillow * 0.28);

        // Donut radial fade: keeps immediate road crystal clear while wrapping surrounding slopes & valleys
        float innerClear = smoothstep(42.0, 210.0, vRadial);
        float outerFade = 1.0 - smoothstep(1300.0, 2850.0, vRadial);

        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        float mie = pow(max(dot(viewDir, normalize(uSunDir)), 0.0), 5.0) * 0.28;
        vec3 col = mix(uShadowColor, uColor, smoothstep(0.28, 0.86, n * 0.55 + vBillow * 0.45)) + uSunColor * mie;

        float alpha = density * innerClear * outerFade * uOpacity;
        if (alpha < 0.008) discard;

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}function _1(){const o={uTime:{value:0},uWorldOffset:{value:new Bt},uSunDir:{value:new P(.4,.5,-.6)},uTopColor:{value:new G("#f7f4ee")},uShadowColor:{value:new G("#7f95ad")},uFogColor:{value:new G("#b6cce0")},uOpacity:{value:.9}};return{material:new sn({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
      uniform float uTime;
      uniform vec2 uWorldOffset;
      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vDist;
      varying float vBillow;

      ${Rn}

      void main() {
        vec3 pos = position;
        vec2 wxz = pos.xz + uWorldOffset;
        vec2 flow = wxz * 0.0014 + vec2(uTime * 0.012, uTime * 0.007);
        float n1 = wVNoise(flow);
        float n2 = wVNoise(flow * 2.4 - vec2(uTime * 0.018, 0.0));
        float billow = n1 * 0.65 + n2 * 0.35;
        pos.y += (billow - 0.5) * 68.0;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldXZ = wxz;
        vWorldPos = wp.xyz;
        vDist = length(position.xz);
        vBillow = billow;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uTopColor;
      uniform vec3 uShadowColor;
      uniform vec3 uFogColor;
      uniform float uOpacity;

      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vDist;
      varying float vBillow;

      ${Rn}

      void main() {
        vec2 p = vWorldXZ * 0.0022 + vec2(uTime * 0.014, uTime * 0.008);
        float c1 = wVNoise(p);
        float c2 = wVNoise(p * 2.6 - vec2(uTime * 0.020, -uTime * 0.010));
        float cloud = c1 * 0.64 + c2 * 0.36;
        float density = smoothstep(0.24, 0.78, cloud * 0.70 + vBillow * 0.30);

        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        float silverLining = pow(max(dot(viewDir, normalize(uSunDir)), 0.0), 6.0) * 0.24;
        float lit = smoothstep(0.28, 0.86, cloud * 0.52 + vBillow * 0.48);
        vec3 col = mix(uShadowColor, uTopColor, lit) + uTopColor * silverLining;

        float fogAmt = smoothstep(1400.0, 5600.0, vDist);
        col = mix(col, uFogColor, fogAmt * 0.86);
        float edgeFade = 1.0 - smoothstep(4600.0, 6200.0, vDist);
        float alpha = density * uOpacity * edgeFade;
        if (alpha < 0.012) discard;

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}class b1{root=new de;tectonic;material;rings=[];innerClearRadius=520;constructor(t,e,n=580){this.tectonic=t,this.material=e,this.innerClearRadius=n,this.initRings()}setTectonicField(t){this.tectonic=t;for(const e of this.rings)e.snapX=Number.NaN,e.snapZ=Number.NaN}setInnerClearRadius(t){Math.abs(t-this.innerClearRadius)<10||(this.innerClearRadius=t,this.disposeRings(),this.initRings())}initRings(){const e=[{gridCells:88,cellSize:52,holeHalfCells:Math.max(8,Math.floor((this.innerClearRadius-75)/52)),overlapSinkMeters:3.4},{gridCells:88,cellSize:110,holeHalfCells:20,overlapSinkMeters:5.5},{gridCells:84,cellSize:206,holeHalfCells:22,overlapSinkMeters:9}];for(let n=0;n<e.length;n++){const i=e[n],s=this.createRing(i.gridCells,i.cellSize,i.holeHalfCells,i.overlapSinkMeters,n);this.rings.push(s),this.root.add(s.mesh)}}createRing(t,e,n,i,s){const a=t+1,r=a*a,c=new Float32Array(r*3),l=new Float32Array(r*3),h=new Float32Array(r*3),d=new Float32Array(r*3),p=[],u=t/2,m=u-n,v=u+n;for(let M=0;M<t;M++){const w=M*a,x=(M+1)*a;for(let b=0;b<t;b++){if(b>=m&&b<v&&M>=m&&M<v)continue;const _=w+b,E=w+b+1,T=x+b,S=x+b+1;p.push(_,T,E,E,T,S)}}const g=new Le;g.setAttribute("position",new ae(c,3)),g.setAttribute("normal",new ae(l,3)),g.setAttribute("aBiome",new ae(h,3)),g.setAttribute("aOcc",new ae(d,3)),g.setIndex(p);const f=new ht(g,this.material);return f.frustumCulled=!1,f.receiveShadow=!1,f.castShadow=!1,f.renderOrder=-s,{gridCells:t,cellSize:e,holeHalfCells:n,overlapSinkMeters:i,snapX:Number.NaN,snapZ:Number.NaN,mesh:f,geometry:g,positions:c,normals:l,biomeData:h,occData:d}}update(t,e=!1){for(let n=0;n<this.rings.length;n++){const i=this.rings[n],s=i.cellSize*2,a=Math.round(t.x/s)*s,r=Math.round(t.z/s)*s;if((a!==i.snapX||r!==i.snapZ)&&(this.rebuildRing(i,a,r),!e))return}}rebuildRing(t,e,n){t.snapX=e,t.snapZ=n;const i=t.gridCells+1,s=t.gridCells/2,a=s*t.cellSize,r=s-t.holeHalfCells,c=s+t.holeHalfCells,l=t.holeHalfCells*t.cellSize,h=t.positions,d=t.normals,p=t.biomeData,u=t.occData,m=new Float32Array(i*i);for(let g=0;g<i;g++){const f=n-a+g*t.cellSize,M=g*i,w=g>r&&g<c;for(let x=0;x<i;x++){const b=M+x,_=e-a+x*t.cellSize;if(x>r&&x<c&&w){h[b*3]=_,h[b*3+1]=-200,h[b*3+2]=f;continue}const T=this.tectonic.sampleFast(_,f);let S=T.y;const y=Math.max(Math.abs(_-e),Math.abs(f-n)),C=1-Ht(l,l+t.cellSize*2.5,y);S-=C*t.overlapSinkMeters,((x===r||x===c)&&g>=r&&g<=c||(g===r||g===c)&&x>=r&&x<=c)&&(S-=t.overlapSinkMeters*1.8),m[b]=S,h[b*3]=_,h[b*3+1]=S,h[b*3+2]=f;const k=gn+T.y;p[b*3]=Z((k-2400)/580,0,1.2),p[b*3+1]=T.alpineGrassFactor,p[b*3+2]=T.screeMask}}const v=t.cellSize*2;for(let g=0;g<i;g++){const f=g*i,M=Math.max(0,g-1),w=Math.min(i-1,g+1);for(let x=0;x<i;x++){const b=f+x;if(x>r&&x<c&&g>r&&g<c){d[b*3]=0,d[b*3+1]=1,d[b*3+2]=0;continue}const _=Math.max(0,x-1),E=Math.min(i-1,x+1),T=_>r&&_<c&&g>r&&g<c?m[b]:m[f+_],S=E>r&&E<c&&g>r&&g<c?m[b]:m[f+E],y=x>r&&x<c&&M>r&&M<c?m[b]:m[M*i+x],C=x>r&&x<c&&w>r&&w<c?m[b]:m[w*i+x],N=(S-T)/v,k=(C-y)/v,X=1/Math.sqrt(N*N+1+k*k);d[b*3]=-N*X,d[b*3+1]=X,d[b*3+2]=-k*X;const L=m[b];let z=0,ot=0,W=0,at=0;for(let $=1;$<=6;$++){const pt=$*t.cellSize;if(x+$<i&&!(x+$>r&&x+$<c&&g>r&&g<c)){const yt=(m[f+x+$]-L)/pt;yt>z&&(z=yt)}if(x-$>=0&&!(x-$>r&&x-$<c&&g>r&&g<c)){const yt=(m[f+x-$]-L)/pt;yt>ot&&(ot=yt)}if(g+$<i&&!(x>r&&x<c&&g+$>r&&g+$<c)){const yt=(m[(g+$)*i+x]-L)/pt;yt>at&&(at=yt)}if(g-$>=0&&!(x>r&&x<c&&g-$>r&&g-$<c)){const yt=(m[(g-$)*i+x]-L)/pt;yt>W&&(W=yt)}}const et=Z(1-(z+ot+W+at)*.22,.36,1);u[b*3]=et,u[b*3+1]=Z(z,0,1.8),u[b*3+2]=Z(ot,0,1.8)}}t.geometry.attributes.position.needsUpdate=!0,t.geometry.attributes.normal.needsUpdate=!0,t.geometry.attributes.aBiome.needsUpdate=!0,t.geometry.attributes.aOcc.needsUpdate=!0}disposeRings(){for(const t of this.rings)this.root.remove(t.mesh),t.geometry.dispose();this.rings=[]}dispose(){this.disposeRings()}}const Js=80,ds=96,rh=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class T1{key;edgeId;chunkIndex;sStart;sEnd;centerPos;group=new de;ownedGeometries=[];ownedMaterials=[];slopeGroup=new de;slopeGeometries=[];hasSlopeSpans=!1;slopeHadExactTerrain=!1;snowChainSigns=[];constructor(t,e,n,i,s,a=!0,r){this.edgeId=t.id,this.chunkIndex=e,this.key=`${t.id}:${e}`,this.sStart=Math.max(t.minS,e*Js),this.sEnd=Math.min(t.length,(e+1)*Js);const c=t.sample((this.sStart+this.sEnd)*.5);this.centerPos=c.position.clone(),!(this.sEnd-this.sStart<1)&&(this.group.add(this.slopeGroup),this.buildRoadRibbon(t,n),this.buildTurnoutAprons(t,n),this.buildTunnels(t,n,i),this.buildSnowSheds(t,n,i,a),this.buildSlopeProtections(t,n,s,r),this.buildBarriersAndBridges(t,n,i),this.buildTaiwanRoadProps(t,n,i),this.buildLandmarks(t,n,i))}setSnowSignsVisible(t){for(let e=0;e<this.snowChainSigns.length;e++)this.snowChainSigns[e].visible=t}needsSlopeRefresh(){return this.hasSlopeSpans&&!this.slopeHadExactTerrain}refreshSlopeProtections(t,e,n,i){!this.hasSlopeSpans||this.slopeHadExactTerrain||(this.clearSlopeGroup(),this.buildSlopeProtections(t,e,n,i))}clearSlopeGroup(){for(;this.slopeGroup.children.length>0;)this.slopeGroup.remove(this.slopeGroup.children[0]);for(const t of this.slopeGeometries)t.dispose();this.slopeGeometries=[]}getOpenIntervals(t,e=-1e9,n=.6){const i=Math.max(this.sStart,e);if(this.sEnd-i<1.2)return[];let s=[[i,this.sEnd]];const a=[...t.tunnels,...t.snowSheds];for(const r of a){const c=r.sEnter-n,l=r.sExit+n;if(l<=i||c>=this.sEnd)continue;const h=[];for(const[d,p]of s)l<=d||c>=p?h.push([d,p]):(d<c&&h.push([d,c]),l<p&&h.push([l,p]));s=h}return s.filter(([r,c])=>c-r>=1.4)}buildRoadRibbon(t,e){const n=this.sEnd-this.sStart,i=Math.max(6,Math.ceil(n/2)),s=4,a=(i+1)*s,r=new Float32Array(a*3),c=new Float32Array(a*2),l=new Float32Array(a),h=new Float32Array(a),d=new Float32Array(a),p=[],u=t.sample(this.sStart);for(let g=0;g<=i;g++){const f=Ft(this.sStart,this.sEnd,g/i);t.sample(f,u);const M=Z(Math.max(u.tunnelFactor,u.snowShedFactor*.55),0,1),w=f/16,x=u.halfWidth,b=x+.65,_=t.branchSide==="right"&&f<38?(1-f/38)*.015:0,E=[-b,-x,x,b],T=[-.26+_,.05+_,.05+_,-.26+_],S=[0,.03,.97,1];for(let y=0;y<s;y++){const C=g*s+y,N=E[y],k=T[y];r[C*3]=u.position.x+u.right.x*N+u.up.x*k,r[C*3+1]=u.position.y+u.right.y*N+u.up.y*k,r[C*3+2]=u.position.z+u.right.z*N+u.up.z*k,c[C*2]=S[y],c[C*2+1]=w,l[C]=N,h[C]=M,d[C]=u.singleLaneFactor}if(g<i){const y=g*s,C=(g+1)*s;for(let N=0;N<s-1;N++){const k=y+N,X=y+N+1,L=C+N,z=C+N+1;p.push(k,X,L,X,z,L)}}}const m=new Le;m.setAttribute("position",new ae(r,3)),m.setAttribute("uv",new ae(c,2)),m.setAttribute("aLaneLat",new ae(l,1)),m.setAttribute("aTunnelCover",new ae(h,1)),m.setAttribute("aSingleLane",new ae(d,1)),m.setIndex(p),m.computeVertexNormals(),this.ownedGeometries.push(m);const v=new ht(m,e.roadMaterial);if(v.receiveShadow=!0,this.group.add(v),t.route.code==="台14甲"&&this.chunkIndex>=0&&this.chunkIndex%2===0){const g=this.sStart+Math.min(28,n*.5);g>42&&g<t.length-30&&t.sample(g).tunnelFactor<.1&&this.placeRoadStencil14A(t,g,e)}}buildTurnoutAprons(t,e){const n=t.sample(this.sStart);for(const i of t.turnouts){if(i.sEnd<this.sStart-1||i.sStart>this.sEnd+1)continue;const s=Math.max(this.sStart,i.sStart),a=Math.min(this.sEnd,i.sEnd);if(a-s<1)continue;const r=Math.max(4,Math.ceil((a-s)/2.2)),c=3,l=(r+1)*c,h=new Float32Array(l*3),d=new Float32Array(l*2),p=new Float32Array(l),u=[];for(let x=0;x<=r;x++){const b=Ft(s,a,x/r);t.sample(b,n);const _=i.side<0?n.turnoutExtraLeft:n.turnoutExtraRight,E=i.side*(n.halfWidth-.08),T=i.side*(n.halfWidth+Math.max(.08,_)),S=i.side*(n.halfWidth+Math.max(.08,_)+.55),y=i.side>0?[E,T,S]:[S,T,E],C=i.side>0?[.048,.048,-.26]:[-.26,.048,.048],N=i.side>0?[.16,.34,.38]:[.62,.66,.84],k=b/16;for(let X=0;X<c;X++){const L=x*c+X,z=y[X],ot=C[X];h[L*3]=n.position.x+n.right.x*z+n.up.x*ot,h[L*3+1]=n.position.y+n.right.y*z+n.up.y*ot,h[L*3+2]=n.position.z+n.right.z*z+n.up.z*ot,d[L*2]=N[X],d[L*2+1]=k,p[L]=z}if(x<r){const X=x*c,L=(x+1)*c;for(let z=0;z<c-1;z++){const ot=X+z,W=X+z+1,at=L+z,et=L+z+1;u.push(ot,W,at,W,et,at)}}}const m=new Le;m.setAttribute("position",new ae(h,3)),m.setAttribute("uv",new ae(d,2)),m.setAttribute("aLaneLat",new ae(p,1)),m.setAttribute("aTunnelCover",new ae(new Float32Array(l),1)),m.setAttribute("aSingleLane",new ae(new Float32Array(l),1)),m.setIndex(u),m.computeVertexNormals(),this.ownedGeometries.push(m);const v=new ht(m,e.roadMaterial);v.receiveShadow=!0,this.group.add(v);const g=new Rt(.14,.02,1.55);this.ownedGeometries.push(g);const f=[],M=new $e,w=new P(1,1,1);for(let x=Math.ceil(s/3.4)*3.4;x<=a-.5;x+=3.4){if(t.sample(x,n),(i.side<0?n.turnoutExtraLeft:n.turnoutExtraRight)<.25)continue;const _=x<i.sCoreStart||x>i.sCoreEnd,E=i.side*(n.halfWidth+.04),T=n.position.clone().addScaledVector(n.right,E).addScaledVector(n.up,.068),S=new re().makeBasis(n.right,n.up,n.tangent.clone().negate());if(M.setFromRotationMatrix(S),_){const y=x<i.sCoreStart?-.22*i.side:.22*i.side;M.multiply(new $e().setFromAxisAngle(new P(0,1,0),y))}f.push(new re().compose(T,M,w))}if(f.length>0){const x=new He(g,e.turnoutGuideStripeMaterial,f.length);for(let b=0;b<f.length;b++)x.setMatrixAt(b,f[b]);x.instanceMatrix.needsUpdate=!0,this.group.add(x)}}}buildLandmarks(t,e,n){const i=new P(0,1,0);for(const s of t.landmarks){if(s.s<this.sStart||s.s>=this.sEnd)continue;const a=t.sample(s.s),r=a.halfWidth+s.turnoutExtraWidth+(s.kind==="alpine_lodge"?3.9:3.2),c=a.position.clone().addScaledVector(a.right,s.side*r),l=a.right.clone().multiplyScalar(-s.side);l.y=0,l.normalize();const h=l.clone().negate(),d=new P().crossVectors(i,h).normalize(),p=new de;p.position.set(c.x,a.position.y,c.z),p.quaternion.setFromRotationMatrix(new re().makeBasis(d,i,l)),s.kind==="wuling_arch"?this.buildWulingArchModel(p,s,e,n):s.kind==="alpine_lodge"?this.buildAlpineLodgeModel(p,s,e,n):this.buildScenicOverlookModel(p,s,e,n),this.group.add(p)}}buildWulingArchModel(t,e,n,i){const s=new Rt(12.2,3.6,5.4),a=new Rt(11.6,.28,4.8),r=new Rt(11.6,.88,.28),c=new Rt(.28,.88,4.6),l=new Rt(.76,4.6,.76),h=new Rt(7.8,.82,.92),d=new Rt(8.8,.34,2.05),p=new Rt(4.9,1.56,.14),u=new ve(.08,.1,1.35,8),m=new Rt(.28,.28,.28);this.ownedGeometries.push(s,a,r,c,l,h,d,p,u,m);const v=new ht(s,n.washedAggregateMaterial);v.position.set(0,-1.78,-.35),v.receiveShadow=!0;const g=new ht(a,n.cypressTimberMaterial);g.position.set(0,.12,-.35),g.receiveShadow=!0;const f=new ht(r,n.washedAggregateMaterial);f.position.set(0,.62,-2.65);const M=new ht(c,n.washedAggregateMaterial);M.position.set(-5.65,.62,-.35);const w=new ht(c,n.washedAggregateMaterial);w.position.set(5.65,.62,-.35);const x=new ht(l,n.washedAggregateMaterial);x.position.set(-3.1,2.48,-.2),x.castShadow=!0;const b=new ht(l,n.washedAggregateMaterial);b.position.set(3.1,2.48,-.2),b.castShadow=!0;const _=new ht(h,n.cypressTimberMaterial);_.position.set(0,4.55,-.2),_.castShadow=!0;const E=new ht(d,n.lodgeRoofMaterial);E.position.set(0,5.1,-.2),E.castShadow=!0;const T=i.getWulingArchPlaqueTexture(e.name,e.altitudeMeters),S=new Ot({map:T,emissiveMap:T,emissive:new G("#ffe09c"),emissiveIntensity:.22,roughness:.44});this.ownedMaterials.push(S);const y=new ht(p,S);y.position.set(0,3.65,.26);const C=new ht(p,S);C.position.set(0,3.65,-.66),C.rotation.y=Math.PI;for(const N of[-4.6,4.6]){const k=new ht(u,n.overlookDarkMetalMaterial);k.position.set(N,.9,1.55);const X=new ht(m,n.lodgeWindowMaterial);X.position.set(N,1.65,1.55),t.add(k,X)}t.add(v,g,f,M,w,x,b,_,E,y,C)}buildAlpineLodgeModel(t,e,n,i){const s=new Rt(10.8,3.8,6.8),a=new Rt(10.4,.26,1.9),r=new Rt(9.4,3.45,5.2),c=new Rt(10.6,.26,3.85),l=new Rt(1.15,2.2,.14),h=new Rt(1.32,.96,.12),d=new Rt(.18,2.65,.18),p=new Rt(3.4,1.24,.12);this.ownedGeometries.push(s,a,r,c,l,h,d,p);const u=new ht(s,n.washedAggregateMaterial);u.position.set(0,-1.85,-.7);const m=new ht(a,n.cypressTimberMaterial);m.position.set(0,.14,2.05);const v=new ht(r,n.cypressTimberMaterial);v.position.set(0,1.82,-1.1),v.castShadow=!0,v.receiveShadow=!0;const g=new ht(c,n.lodgeRoofMaterial);g.rotation.x=.44,g.position.set(0,4.18,.55),g.castShadow=!0;const f=new ht(c,n.lodgeRoofMaterial);f.rotation.x=-.44,f.position.set(0,4.18,-2.75),f.castShadow=!0;const M=new ht(l,n.overlookDarkMetalMaterial);M.position.set(-1.6,1.25,1.54);for(const _ of[.85,2.9]){const E=new ht(h,n.lodgeWindowMaterial);E.position.set(_,2.02,1.54);const T=new ht(h,n.lodgeWindowMaterial);T.position.set(_-2.4,2.02,-3.74),t.add(E,T)}for(const _ of[-4.4,-.2,4.4]){const E=new ht(d,n.overlookDarkMetalMaterial);E.position.set(_,1.55,2.75),t.add(E)}const w=i.getLodgeSignTexture(e.name,e.altitudeMeters),x=new Ot({map:w,emissiveMap:w,emissive:new G("#ffdca0"),emissiveIntensity:.16,roughness:.5});this.ownedMaterials.push(x);const b=new ht(p,x);b.position.set(1.4,3.32,1.62),t.add(u,m,v,g,f,M,b)}buildScenicOverlookModel(t,e,n,i){const s=new Rt(10.6,.34,4.6),a=new ve(.28,.36,4.6,8),r=new Rt(.14,1.05,.14),c=new Rt(10.6,.12,.16),l=new Rt(.16,.12,4.6),h=new ve(.05,.055,1.45,6),d=new Rt(2.1,1.3,.08),p=new ve(.06,.11,1.25,8),u=new ve(.09,.075,.44,10);this.ownedGeometries.push(s,a,r,c,l,h,d,p,u);const m=new ht(s,n.cypressTimberMaterial);m.position.set(0,.05,-.35),m.receiveShadow=!0,m.castShadow=!0,t.add(m);for(const S of[-4.4,0,4.4]){const y=new ht(a,n.washedAggregateMaterial);y.position.set(S,-2.35,-1.9),t.add(y)}for(let S=-5.1;S<=5.15;S+=2.55){const y=new ht(r,n.cypressTimberMaterial);y.position.set(S,.65,-2.55),t.add(y)}const v=new ht(c,n.cypressTimberMaterial);v.position.set(0,1.15,-2.55);const g=new ht(l,n.cypressTimberMaterial);g.position.set(-5.2,1.15,-.35);const f=new ht(l,n.cypressTimberMaterial);f.position.set(5.2,1.15,-.35);const M=i.getOverlookBoardTexture(e.name,e.altitudeMeters),w=new Ot({map:M,roughness:.45});this.ownedMaterials.push(w);const x=new ht(h,n.overlookDarkMetalMaterial);x.position.set(-2.9,.85,-1.65);const b=new ht(h,n.overlookDarkMetalMaterial);b.position.set(-1.3,.85,-1.65);const _=new ht(d,w);_.position.set(-2.1,1.38,-1.62),_.rotation.x=-.36;const E=new ht(p,n.overlookDarkMetalMaterial);E.position.set(2.4,.78,-1.7);const T=new ht(u,n.overlookDarkMetalMaterial);T.rotation.x=Math.PI*.5,T.position.set(2.4,1.46,-1.78),t.add(v,g,f,x,b,_,E,T)}buildTunnels(t,e,n){const i=t.sample(this.sStart),s=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],a=12;for(let c=1;c<a;c++){const l=Math.PI-c/a*Math.PI;s.push({u:Math.cos(l)*4.35,y:2.55+Math.sin(l)*3.45})}s.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const r=s.map(c=>{const l=Math.max(0,c.y-2.55),h=Math.hypot(c.u,l)||1;return{u:c.u+c.u/h*.62,y:c.y<=0?-.55:c.y+l/h*.62}});for(const c of t.tunnels){if(c.sExit<this.sStart-2||c.sEnter>this.sEnd+2)continue;const l=Math.max(this.sStart,c.sEnter-1.2),h=Math.min(this.sEnd,c.sExit+1.2);if(h-l>=1){const d=Math.max(4,Math.ceil((h-l)/3.2));this.buildRangeExtrudedRibbon(t,l,h,d,0,s,e.tunnelLinerMaterial,.085,0,0,!1),this.buildRangeExtrudedRibbon(t,l,h,d,0,r,e.tunnelLightFixtureMaterial,.06,0,0,!1);for(const v of[-1,1])this.buildRangeExtrudedRibbon(t,l,h,d,0,[{u:v*(un+.02),y:-.15},{u:v*(un+.05),y:.34},{u:v*4.38,y:.34},{u:v*4.38,y:-.15}],e.concreteCurbMaterial,.14,0,0,!1);const p=Math.ceil((l+4)/14)*14,u=[],m=[];for(let v=p;v<=h-3;v+=14){t.sample(v,i);const g=i.tangent.clone().negate(),f=new re().makeBasis(i.right,i.up,g),M=i.position.clone().addScaledVector(i.up,5.82);u.push({pos:M,basis:f});for(const w of[-1,1]){const x=i.position.clone().addScaledVector(i.right,w*4.24).addScaledVector(i.up,1.18);m.push(f.clone().setPosition(x))}}if(u.length>0){const v=new Rt(.42,.14,2.35),g=new Rt(.32,.06,2.15);this.ownedGeometries.push(v,g);const f=new He(v,e.tunnelLightFixtureMaterial,u.length),M=new He(g,e.tunnelLightEmissiveMaterial,u.length);for(let w=0;w<u.length;w++){const x=u[w];f.setMatrixAt(w,x.basis.clone().setPosition(x.pos));const b=x.pos.clone().add(new P(0,-.075,0));M.setMatrixAt(w,x.basis.clone().setPosition(b))}f.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,this.group.add(f,M)}if(m.length>0){const v=new Rt(.06,.28,.72);this.ownedGeometries.push(v);const g=new He(v,e.tunnelMarkerMaterial,m.length);for(let f=0;f<m.length;f++)g.setMatrixAt(f,m[f]);g.instanceMatrix.needsUpdate=!0,this.group.add(g)}}c.sEnter>=this.sStart&&c.sEnter<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sEnter,!0,!!c.shedOnEnter,e,n),c.sExit>=this.sStart&&c.sExit<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sExit,!1,!!c.shedOnExit,e,n)}}placeTunnelPortal(t,e,n,i,s,a,r,c){const l=t.sample(i),h=new de;h.position.copy(l.position);const d=s?l.right.clone():l.right.clone().negate(),p=l.up.clone(),u=s?l.tangent.clone().negate():l.tangent.clone(),m=new re().makeBasis(d,p,u);h.quaternion.setFromRotationMatrix(m);const v=new Ms;v.moveTo(-13.5,-4.8),v.lineTo(13.5,-4.8),v.lineTo(12.8,6.2),v.lineTo(11.8,10.6),v.lineTo(-11.8,10.6),v.lineTo(-12.8,6.2),v.closePath();const g=new Kr;g.moveTo(-4.24,-4.8),g.lineTo(-4.24,2.55);const f=18;for(let C=1;C<=f;C++){const N=Math.PI-C/f*Math.PI;g.lineTo(Math.cos(N)*4.24,2.55+Math.sin(N)*3.38)}g.lineTo(4.24,-4.8),g.closePath(),v.holes.push(g);const M=new Fi(v,{depth:14.5,bevelEnabled:!1,curveSegments:14});M.translate(0,0,-14);const w=M.attributes.uv;for(let C=0;C<w.count;C++)w.setXY(C,w.getX(C)*.14,w.getY(C)*.14);w.needsUpdate=!0,M.computeVertexNormals(),this.ownedGeometries.push(M);const x=new ht(M,r.snowShedInnerMaterial);x.receiveShadow=!1,x.castShadow=!1,h.add(x);const b=new Rt(24.8,2.2,16);this.ownedGeometries.push(b);const _=new ht(b,r.concreteCurbMaterial);_.position.set(0,10.1,-6.8),_.castShadow=!1,_.receiveShadow=!1,h.add(_);const E=new Rt(16,2.2,9.6);this.ownedGeometries.push(E);const T=new ht(E,r.concreteCurbMaterial);if(T.position.set(0,-1.16,3.6),h.add(T),a){const C=new Rt(10.6,1.05,1.8);this.ownedGeometries.push(C);const N=new ht(C,r.concreteCurbMaterial);N.position.set(0,6.42,.72),N.castShadow=!1,N.receiveShadow=!1,h.add(N)}else{const C=new Rt(6.8,10.4,7.6);this.ownedGeometries.push(C);for(const N of[-1,1]){const k=new ht(C,r.snowShedInnerMaterial);k.position.set(N*9.8,3.1,2.2),k.rotation.y=N*-.18,k.castShadow=!1,k.receiveShadow=!1,h.add(k)}}const S=new ao(4.38,.22,8,20,Math.PI);this.ownedGeometries.push(S);const y=new ht(S,r.bridgeConcreteMaterial);if(y.position.set(0,2.55,.26),h.add(y),!a){const C=c.getTunnelPlaqueTexture(e,n),N=new Ot({map:C,emissiveMap:C,emissive:new G("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(N);const k=new Rt(3.85,1.02,.14);this.ownedGeometries.push(k);const X=new ht(k,N);X.position.set(-.85,7.15,.58),h.add(X);const L=new Rt(1.56,.88,.14);this.ownedGeometries.push(L);const z=new ht(L,r.tunnelClearanceMaterial);z.position.set(2.65,7.15,.58),h.add(z)}this.group.add(h)}buildSnowSheds(t,e,n,i){const s=t.sample(this.sStart);for(const a of t.snowSheds){if(a.sExit<this.sStart-1||a.sEnter>this.sEnd+1)continue;const r=Math.max(this.sStart,a.sEnter),c=Math.min(this.sEnd,a.sExit);if(c-r<.8)continue;const l=Math.max(4,Math.ceil((c-r)/3.4)),h=a.cliffSide,d=-h,p=.58,u=.48;this.buildRangeExtrudedRibbon(t,r,c,l,0,[{u:h*-.4,y:-1.2},{u:h*-.35,y:6.75},{u:h*.65,y:6.75},{u:h*.78,y:-1.2}],e.snowShedInnerMaterial,.14,h,p,!1),this.buildRangeExtrudedRibbon(t,r,c,l,0,[{u:h*-.52,y:-.1},{u:h*-.48,y:.86},{u:h*-.26,y:.94},{u:h*-.26,y:-.1}],e.concreteCurbMaterial,.16,h,p,!1),this.buildRangeExtrudedRibbon(t,r,c,l,0,h<0?[{u:h*-.505,y:.56},{u:h*-.495,y:.8}]:[{u:h*-.495,y:.8},{u:h*-.505,y:.56}],e.snowShedHazardMaterial,.48,h,p,!1),this.buildRangeExtrudedRibbon(t,r,c,l,0,[{u:d*-.2,y:-.55},{u:d*-.16,y:.92},{u:d*.34,y:.92},{u:d*.4,y:-.8}],e.concreteCurbMaterial,.14,d,u,!1),this.buildRangeExtrudedRibbon(t,r,c,l,0,[{u:d*-.32,y:5.18},{u:d*-.32,y:6.08},{u:d*.48,y:6.08},{u:d*.48,y:5.18}],e.bridgeConcreteMaterial,.12,d,u,!1);const m=h*(un+1.25),v=d*(un+1),g=h<0?[{u:m,y:6.32},{u:v,y:5.42},{u:v,y:6.08},{u:m,y:6.92}]:[{u:v,y:5.42},{u:m,y:6.32},{u:m,y:6.92},{u:v,y:6.08}],f=this.buildRangeExtrudedRibbon(t,r,c,l,0,g,e.snowShedInnerMaterial,.12,0,0,!1);f.castShadow=!1;const M=h<0?[{u:m,y:6.96},{u:v,y:6.12}]:[{u:v,y:6.12},{u:m,y:6.96}];this.buildRangeExtrudedRibbon(t,r,c,l,0,M,e.snowShedRoofCapMaterial,.09,0,0,!1);const w=Math.max(0,Math.ceil((r-a.sEnter)/a.pillarSpacing)),x=[],b=[],_=[],E=[],T=new re,S=new $e,y=new $e,C=new P(0,0,1),N=new P,k=new $e,X=new P(1,1,1);for(let L=w;;L++){const z=a.sEnter+1.2+L*a.pillarSpacing;if(z>a.sExit-.8||z>c+.2)break;if(z<r-.2)continue;t.sample(z,s);const ot=s.tangent.clone().negate();T.makeBasis(s.right,s.up,ot),k.setFromRotationMatrix(T),N.copy(s.position).addScaledVector(s.right,d*(s.halfWidth+.54)).addScaledVector(s.up,2.86),x.push(new re().compose(N,k,X));const W=s.position.clone().addScaledVector(s.right,d*(s.halfWidth+.52)).addScaledVector(s.up,1.18);E.push(new re().compose(W,k,X));const at=s.position.clone().addScaledVector(s.right,d*(s.halfWidth+.14)).addScaledVector(s.up,5.04);S.copy(k).multiply(new $e().setFromAxisAngle(C,d*.72)),b.push(new re().compose(at,S,X));const et=h*(s.halfWidth+.24),$=d*(s.halfWidth+.52),pt=$-et,yt=5.42-6.32,V=Math.hypot(pt,yt),K=Math.atan2(yt,pt),st=(et+$)*.5,H=(6.32+5.42)*.5-.16,tt=s.position.clone().addScaledVector(s.right,st).addScaledVector(s.up,H);y.copy(k).multiply(new $e().setFromAxisAngle(C,K)),_.push(new re().compose(tt,y,new P(V,1,1)))}if(x.length>0){const L=new Rt(.56,6,.72),z=new Rt(.34,1.28,.5),ot=new Rt(1,.34,.52),W=new Rt(.6,.54,.76);this.ownedGeometries.push(L,z,ot,W);const at=new He(L,e.snowShedInnerMaterial,x.length),et=new He(z,e.snowShedInnerMaterial,b.length),$=new He(ot,e.snowShedInnerMaterial,_.length),pt=new He(W,e.snowShedHazardMaterial,E.length);at.castShadow=!1,at.receiveShadow=!1,et.castShadow=!1,et.receiveShadow=!1,$.castShadow=!1,$.receiveShadow=!1,pt.receiveShadow=!1;for(let yt=0;yt<x.length;yt++)at.setMatrixAt(yt,x[yt]),et.setMatrixAt(yt,b[yt]),$.setMatrixAt(yt,_[yt]),pt.setMatrixAt(yt,E[yt]);at.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=!0,$.instanceMatrix.needsUpdate=!0,pt.instanceMatrix.needsUpdate=!0,this.group.add(at,et,$,pt)}if(a.adjacentToTunnel&&a.tunnelName&&a.tunnelLength){const L=a.portalSide==="enter"?a.sEnter:a.sExit,z=a.portalSide==="enter";L>=this.sStart&&L<this.sEnd&&this.placeSnowShedOuterHeader(t,a,L,z,e,n)}}}placeSnowShedOuterHeader(t,e,n,i,s,a){const r=t.sample(n),c=new de;c.position.copy(r.position);const l=i?r.right.clone():r.right.clone().negate(),h=i?r.tangent.clone().negate():r.tangent.clone();c.quaternion.setFromRotationMatrix(new re().makeBasis(l,r.up.clone(),h));const d=new Rt(un*2+2.4,1.35,.85);this.ownedGeometries.push(d);const p=new ht(d,s.bridgeConcreteMaterial);p.position.set(0,6.28,.08),c.add(p);const u=a.getTunnelPlaqueTexture(e.tunnelName,e.tunnelLength),m=new Ot({map:u,emissiveMap:u,emissive:new G("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(m);const v=new Rt(3.6,.96,.14),g=new Rt(1.48,.82,.14);this.ownedGeometries.push(v,g);const f=new ht(v,m);f.position.set(-.85,6.32,.56);const M=new ht(g,s.tunnelClearanceMaterial);M.position.set(2.35,6.32,.56),c.add(f,M),this.group.add(c)}buildSlopeProtections(t,e,n,i){let s=!1,a=!0;const r=(c,l,h,d,p)=>{if(i){const b=i(c,l);if(b!==null)return b}a=!1;const u=n.sampleHeight(c,l),m=h-.34,v=p+2.35;if(d<=v)return m;const g=Math.max(0,u-m),f=Z(13+Math.max(0,g-5.5)*1.12,13,26),M=d-v,w=Ht(0,f,M);let x=Ft(m,u,Math.pow(w,1.24));if(M>1.2&&g>1){const b=Ht(1.2,4.5,M)*(1-Ht(f*.65,f,M)),_=Math.sin(c*.29+l*.17)*Math.cos(c*.13-l*.31)*.85+Math.sin(c*.67-l*.53)*.42;x+=_*b*Math.min(2.2,g*.18)}return x};for(const c of t.slopeProtections){if(c.sEnd<this.sStart-1||c.sStart>this.sEnd+1)continue;const l=Math.max(this.sStart,c.sStart),h=Math.min(this.sEnd,c.sEnd);if(h-l<2)continue;const d=c.cliffSide;c.kind==="rockfall_net"&&(s=!0,this.buildLowRockfallFence(t,c.sStart,c.sEnd,l,h,d,e,r))}this.hasSlopeSpans=s,this.slopeHadExactTerrain=s?a:!0}buildLowRockfallFence(t,e,n,i,s,a,r,c){const l=t.sample(i),h=Math.max(4,Math.ceil((s-i)/3.2)),d=.12,p=Math.sin(d),u=Math.cos(d),m=2.28,v=.48,g=st=>{t.sample(st,l);const H=l.halfWidth+1.48,tt=l.position.x+l.right.x*a*H,U=l.position.z+l.right.z*a*H,ct=c(tt,U,l.position.y,H,l.halfWidth),_t=Z(ct,l.position.y-.15,l.position.y+.95);return{x:tt,y:_t,z:U,lat:H}},f=[{u:-a*.21,y:-.45},{u:-a*.19,y:v},{u:a*.18,y:v},{u:a*.24,y:-.45}],M=f.length,w=new Float32Array((h+1)*M*3),x=new Float32Array((h+1)*M*2),b=[],_=new Float32Array((h+1)*2*3),E=new Float32Array((h+1)*2*2),T=[],S=[.06,.78,1.52,m],y=S.map(()=>new Float32Array((h+1)*2*3)),C=S.map(()=>new Float32Array((h+1)*2*2)),N=[];for(let st=0;st<=h;st++){const H=Ft(i,s,st/h),tt=g(H);for(let Pt=0;Pt<M;Pt++){const Ct=st*M+Pt,I=f[Pt].u;w[Ct*3]=tt.x+l.right.x*I,w[Ct*3+1]=tt.y+f[Pt].y,w[Ct*3+2]=tt.z+l.right.z*I,x[Ct*2]=H*.18,x[Ct*2+1]=Pt/(M-1)}if(st<h){const Pt=st*M,Ct=(st+1)*M;for(let I=0;I<M-1;I++){const Zt=Pt+I,Mt=Pt+I+1,xt=Ct+I,ut=Ct+I+1;b.push(Zt,Mt,xt,Mt,ut,xt)}}const U=st*2,ct=U+1;_[U*3]=tt.x,_[U*3+1]=tt.y+v,_[U*3+2]=tt.z,E[U*2]=H*.56,E[U*2+1]=0;const _t=a*m*p;_[ct*3]=tt.x+l.right.x*_t,_[ct*3+1]=tt.y+v+m*u,_[ct*3+2]=tt.z+l.right.z*_t,E[ct*2]=H*.56,E[ct*2+1]=m*.52,st<h&&T.push(U,ct,U+2,ct,ct+2,U+2);for(let Pt=0;Pt<S.length;Pt++){const Ct=S[Pt],I=Pt===0||Pt===S.length-1?.048:.028,Zt=a*(Ct*p-.065),Mt=tt.x+l.right.x*Zt,xt=tt.y+v+Ct*u,ut=tt.z+l.right.z*Zt,rt=y[Pt],vt=C[Pt];rt[U*3]=Mt,rt[U*3+1]=xt-I,rt[U*3+2]=ut,rt[ct*3]=Mt,rt[ct*3+1]=xt+I,rt[ct*3+2]=ut,vt[U*2]=H*.4,vt[U*2+1]=0,vt[ct*2]=H*.4,vt[ct*2+1]=1}st<h&&N.push(U,ct,U+2,ct,ct+2,U+2)}const k=new Le;k.setAttribute("position",new ae(w,3)),k.setAttribute("uv",new ae(x,2)),k.setIndex(b),k.computeVertexNormals(),this.slopeGeometries.push(k);const X=new ht(k,r.concreteCurbMaterial);X.receiveShadow=!0,this.slopeGroup.add(X);const L=new Le;L.setAttribute("position",new ae(_,3)),L.setAttribute("uv",new ae(E,2)),L.setIndex(T),L.computeVertexNormals(),this.slopeGeometries.push(L);const z=new ht(L,r.rockfallNetMaterial);z.receiveShadow=!0,this.slopeGroup.add(z);for(let st=0;st<S.length;st++){const H=new Le;H.setAttribute("position",new ae(y[st],3)),H.setAttribute("uv",new ae(C[st],2)),H.setIndex(N),H.computeVertexNormals(),this.slopeGeometries.push(H);const tt=new ht(H,r.rockfallCableMaterial);tt.receiveShadow=!0,this.slopeGroup.add(tt)}const ot=[],W=[],at=[],et=[],$=[],pt=new P(0,1,0),yt=new P(1,1,1),V=3.2,K=Math.max(0,Math.ceil((i-e)/V));for(let st=K;;st++){const H=e+st*V;if(H>s+.15||H>n+.15)break;if(H<i-.15)continue;const tt=g(H),U=l.tangent.clone().negate(),ct=new $e().setFromRotationMatrix(new re().makeBasis(l.right,l.up,U)),_t=ct.clone().multiply(new $e().setFromAxisAngle(new P(0,0,1),-a*d)),Pt=(m+.12)*.5,Ct=new P(tt.x+l.right.x*a*Pt*p,tt.y+v+Pt*u,tt.z+l.right.z*a*Pt*p);ot.push(new re().compose(Ct,_t,yt));for(const Zt of[-1,1]){const Mt=Ct.clone().addScaledVector(l.right,Zt*.055*u);W.push(new re().compose(Mt,_t,yt))}const I=new P(tt.x,tt.y+v+.025,tt.z);if(at.push(new re().compose(I,ct,yt)),Math.abs(H-e)<1.8||Math.abs(H-n)<3.4){const Zt=new P(tt.x+l.right.x*a*.9*p,tt.y+v+.9*u,tt.z+l.right.z*a*.9*p);$.push(new re().compose(Zt,_t,yt))}if(st%2===0){const Mt=new P(tt.x+l.right.x*a*1.62*p,tt.y+v+1.62*u,tt.z+l.right.z*a*1.62*p),xt=tt.lat+1.65,ut=l.position.x+l.right.x*a*xt,rt=l.position.z+l.right.z*a*xt,vt=c(ut,rt,l.position.y,xt,l.halfWidth)-.14,A=new P(ut,vt,rt).clone().sub(Mt),nt=A.length();if(nt>.4){const Q=Mt.clone().addScaledVector(A,.5),wt=new $e().setFromUnitVectors(pt,A.normalize());et.push(new re().compose(Q,wt,new P(1,nt,1)))}}}if(ot.length>0){const st=new Rt(.11,m+.12,.036),H=new Rt(.024,m+.12,.11),tt=new Rt(.26,.05,.24),U=new ve(.024,.028,1,6);this.slopeGeometries.push(st,H,tt,U);const ct=new He(st,r.rockfallPostMaterial,ot.length),_t=new He(H,r.rockfallPostMaterial,W.length),Pt=new He(tt,r.rockfallPostMaterial,at.length);ct.castShadow=!0,ct.receiveShadow=!0;for(let Ct=0;Ct<ot.length;Ct++)ct.setMatrixAt(Ct,ot[Ct]);for(let Ct=0;Ct<W.length;Ct++)_t.setMatrixAt(Ct,W[Ct]);for(let Ct=0;Ct<at.length;Ct++)Pt.setMatrixAt(Ct,at[Ct]);if(ct.instanceMatrix.needsUpdate=!0,_t.instanceMatrix.needsUpdate=!0,Pt.instanceMatrix.needsUpdate=!0,this.slopeGroup.add(ct,_t,Pt),et.length>0){const Ct=new He(U,r.rockfallCableMaterial,et.length);for(let I=0;I<et.length;I++)Ct.setMatrixAt(I,et[I]);Ct.instanceMatrix.needsUpdate=!0,this.slopeGroup.add(Ct)}if($.length>0){const Ct=new Rt(.14,.56,.13);this.slopeGeometries.push(Ct);const I=new He(Ct,r.snowShedHazardMaterial,$.length);for(let Zt=0;Zt<$.length;Zt++)I.setMatrixAt(Zt,$[Zt]);I.instanceMatrix.needsUpdate=!0,this.slopeGroup.add(I)}}}placeRoadStencil14A(t,e,n){const c=new Float32Array(42),l=new Float32Array(28),h=[],d=t.sample(e);for(let m=0;m<=6;m++){const v=m/6,g=e-8.4*.5+v*8.4;t.sample(g,d);for(let f=0;f<2;f++){const M=Fn+(f===0?-1.12:1.12),w=m*2+f;c[w*3]=d.position.x+d.right.x*M+d.up.x*.075,c[w*3+1]=d.position.y+d.right.y*M+d.up.y*.075,c[w*3+2]=d.position.z+d.right.z*M+d.up.z*.075,l[w*2]=f,l[w*2+1]=v}if(m<6){const f=m*2,M=(m+1)*2;h.push(f,f+1,M,f+1,M+1,M)}}const p=new Le;p.setAttribute("position",new ae(c,3)),p.setAttribute("uv",new ae(l,2)),p.setIndex(h),p.computeVertexNormals(),this.ownedGeometries.push(p);const u=new ht(p,n.roadStencilMaterial);u.receiveShadow=!0,this.group.add(u)}buildBarriersAndBridges(t,e,n){const s=t.sample((this.sStart+this.sEnd)*.5).cliffSide>=0?1:-1,a=-s,r=t.branchSide==="left"?1:t.branchSide==="right"?-1:0,c=s===r?48:-1e9,l=a===r?48:-1e9,h=this.getOpenIntervals(t,c,.4),d=this.getOpenIntervals(t,l,.4),p=t.sample(this.sStart);let u=-1,m=-1;for(let f=this.sStart;f<=this.sEnd;f+=4)t.sample(f,p),p.bridgeFactor>.35&&p.tunnelFactor<.1&&f>34&&f<t.length-20&&(u<0&&(u=f),m=f);if(u>=0&&m-u>=8){const f=Math.max(4,Math.ceil((m-u)/4));this.buildRangeExtrudedRibbon(t,u,m,f,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:un+.42,y:-1.25},{u:un+.55,y:-.02}],e.bridgeConcreteMaterial);for(const M of[-1,1])this.buildRangeExtrudedRibbon(t,u,m,f,M*(un+.38),[{u:-.16*M,y:-.2},{u:-.14*M,y:.94},{u:.16*M,y:.94},{u:.18*M,y:-.2}],e.bridgeConcreteMaterial);for(let M=u+6;M<m-3;M+=14){t.sample(M,p);const w=Z(p.bridgeClearance+3.2,4,9.2),x=new ve(.54,.68,w,10);this.ownedGeometries.push(x);for(const b of[-1,1]){const _=new ht(x,e.bridgeConcreteMaterial);_.position.copy(p.position).addScaledVector(p.right,b*2.45).addScaledVector(p.up,-w*.5-.6),this.group.add(_)}}if(u>this.sStart+2){const M=Math.abs(Math.floor((t.id*7+u)/120)),w=rh[M%rh.length],x=n.getBridgePlaqueTexture(w),b=new Ot({map:x,roughness:.45});this.ownedMaterials.push(b),t.sample(u+1.5,p);const _=new de;_.position.copy(p.position).addScaledVector(p.right,un+.65).addScaledVector(p.up,1.32),_.rotation.y=-p.heading-.12;const E=new Rt(1.18,.42,.06),T=new ve(.04,.04,.6,6);this.ownedGeometries.push(E,T);const S=new ht(E,b),y=new ht(T,e.signPostMaterial);y.position.set(0,-.35,-.04),_.add(S,y),this.group.add(_)}}for(const[f,M]of h){const w=Math.max(2,Math.ceil((M-f)/4.2));this.buildRangeExtrudedRibbon(t,f,M,w,0,[{u:-.22*s,y:-.24},{u:-.2*s,y:.14},{u:.24*s,y:.14},{u:.34*s,y:-.45}],e.concreteCurbMaterial,.14,s,.42),this.buildRangeExtrudedRibbon(t,f,M,w,0,[{u:-.05*s,y:.46},{u:-.05*s,y:.78},{u:.05*s,y:.78},{u:.05*s,y:.46}],e.guardrailSteelMaterial,.14,s,.42)}for(const[f,M]of d){const w=Math.max(2,Math.ceil((M-f)/4.2));this.buildRangeExtrudedRibbon(t,f,M,w,0,[{u:-.22*a,y:-.26},{u:-.18*a,y:.24},{u:.26*a,y:.24},{u:.65*a,y:.1},{u:.95*a,y:.36},{u:1.05*a,y:-.32}],e.concreteCurbMaterial,.14,a,.44)}const g=[];for(let f=this.sStart+2;f<this.sEnd;f+=4){if(f<c||(t.sample(f,p),p.bridgeFactor>.35||p.tunnelFactor>.15||p.snowShedFactor>.02))continue;const M=s>0?p.turnoutExtraRight:p.turnoutExtraLeft,w=(p.halfWidth+M+.42)*s;g.push({pos:p.position.clone().addScaledVector(p.right,w+.06*s),heading:p.heading})}if(g.length>0){const f=new Rt(.1,.92,.1),M=new ve(.062,.062,.032,10);M.rotateX(Math.PI*.5),this.ownedGeometries.push(f,M);const w=new He(f,e.guardrailPostMaterial,g.length),x=new He(M,e.guardrailDiscMaterial,g.length),b=new re,_=new $e,E=new P(1,1,1),T=new P(0,1,0),S=new P;for(let y=0;y<g.length;y++){const C=g[y];_.setFromAxisAngle(T,-C.heading),S.copy(C.pos).setY(C.pos.y+.38),b.compose(S,_,E),w.setMatrixAt(y,b),S.copy(C.pos).setY(C.pos.y+.91),E.setScalar(y%2===0?1:.001),b.compose(S,_,E),x.setMatrixAt(y,b),E.setScalar(1)}w.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,this.group.add(w,x)}}buildRangeExtrudedRibbon(t,e,n,i,s,a,r,c=.14,l=0,h=0,d=!0){const p=a.length,u=(i+1)*p,m=new Float32Array(u*3),v=new Float32Array(u*2),g=[],f=t.sample(e);for(let x=0;x<=i;x++){const b=Ft(e,n,x/i);t.sample(b,f);const _=l>0?f.turnoutExtraRight:l<0?f.turnoutExtraLeft:0,E=l!==0?(f.halfWidth+_+h)*l:s;for(let T=0;T<p;T++){const S=x*p+T,y=E+a[T].u,C=a[T].y;m[S*3]=f.position.x+f.right.x*y+f.up.x*C,m[S*3+1]=f.position.y+f.right.y*y+f.up.y*C,m[S*3+2]=f.position.z+f.right.z*y+f.up.z*C,v[S*2]=b*c,v[S*2+1]=T/(p-1)}if(x<i){const T=x*p,S=(x+1)*p;for(let y=0;y<p-1;y++){const C=T+y,N=T+y+1,k=S+y,X=S+y+1;g.push(C,N,k,N,X,k)}}}const M=new Le;M.setAttribute("position",new ae(m,3)),M.setAttribute("uv",new ae(v,2)),M.setIndex(g),M.computeVertexNormals(),this.ownedGeometries.push(M);const w=new ht(M,r);return w.receiveShadow=d,this.group.add(w),w}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),s=new re,a=new $e,r=new P,c=new P(1,1,1),l=new P(0,1,0),h=10,d=[];for(let E=this.sStart+5;E<this.sEnd;E+=h)t.branchSide!=="root"&&E<22||d.push(E);if(d.length>0){const E=[],T=[];for(let S=0;S<d.length;S++){t.sample(d[S],i),a.setFromAxisAngle(l,-i.heading),i.singleLaneFactor<.25&&(r.copy(i.position).addScaledVector(i.up,.068),E.push(s.clone().compose(r,a,c)));const y=Math.max(1.8,i.halfWidth-.24);r.copy(i.position).addScaledVector(i.right,-y).addScaledVector(i.up,.068),T.push(s.clone().compose(r,a,c)),r.copy(i.position).addScaledVector(i.right,y).addScaledVector(i.up,.068),T.push(s.clone().compose(r,a,c))}if(E.length>0){const S=new He(e.catEyeGeometry,e.catEyeAmberMaterial,E.length);for(let y=0;y<E.length;y++)S.setMatrixAt(y,E[y]);S.instanceMatrix.needsUpdate=!0,this.group.add(S)}if(T.length>0){const S=new He(e.catEyeGeometry,e.catEyeWhiteMaterial,T.length);for(let y=0;y<T.length;y++)S.setMatrixAt(y,T[y]);S.instanceMatrix.needsUpdate=!0,this.group.add(S)}}const p=t.branchSide==="left"?1:t.branchSide==="right"?-1:0;let u=!1;for(let E=this.sStart+10;E<this.sEnd;E+=18){if(E<42||E>t.length-36||(t.sample(E,i),i.tunnelFactor>.1||i.snowShedFactor>.02||Math.abs(i.portalDist)<6))continue;const T=Math.abs(i.curvature);if(T>.011){const S=i.curvature>0?-1:1;if(E<56&&S===p)continue;const y=i.position.clone().addScaledVector(i.right,S*(i.halfWidth+.78)),C=new de;C.position.copy(y),C.rotation.y=-i.heading+S*.14;const N=new ve(.036,.036,1.85,6),k=new Rt(.62,.82,.045);this.ownedGeometries.push(N,k);const X=new ht(N,e.signPostMaterial);X.position.set(0,.92,-.045);const L=new ht(k,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);L.position.set(0,1.62,0),C.add(X,L),this.group.add(C),!u&&T>.022&&(u=!0,this.placeConvexMirror(i,S,e))}}if(this.chunkIndex>=0&&this.chunkIndex%4===1){const E=this.sStart+Math.min(36,(this.sEnd-this.sStart)*.5);if(E>48&&E<t.length-45&&(t.sample(E,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>8)){const T=12+(t.id*5+this.chunkIndex)%88;this.placeKmSign(i,T,t.route.code,e,n)}}const m=t.sample(this.sStart),v=t.sample(this.sEnd),g=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const E of g)if(m.altitudeMeters<E&&v.altitudeMeters>=E||m.altitudeMeters>E&&v.altitudeMeters<=E){const T=Z((E-m.altitudeMeters)/(v.altitudeMeters-m.altitudeMeters||1),.15,.85),S=Ft(this.sStart,this.sEnd,T);S>45&&S<t.length-45&&(t.sample(S,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,E,e,n));break}if(this.chunkIndex>=0&&this.chunkIndex%5===2){const E=this.sStart+Math.min(24,(this.sEnd-this.sStart)*.5);E>46&&E<t.length-46&&(t.sample(E,i),i.altitudeMeters>=2750&&i.bridgeFactor<.2&&i.tunnelFactor<.05&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>10&&this.placeSnowChainWarningSign(i,e))}for(let E=0;E<t.singleLanes.length;E++){const S=t.singleLanes[E].sStart-34;S>=this.sStart&&S<this.sEnd&&S>42&&S<t.length-40&&(t.sample(S,i),i.tunnelFactor<.05&&i.snowShedFactor<.02&&this.placeSingleLaneSign(i,e))}const f=[],M=[],w=new re,x=new P,b=new P,_=Math.ceil(this.sStart/ds)*ds;for(let E=_;E<this.sEnd;E+=ds){if(E<48||E>t.length-48||(t.sample(E,i),i.tunnelFactor>.05||i.snowShedFactor>.02||Math.abs(i.portalDist)<12||i.bridgeFactor>.45))continue;const T=i.cliffSide>=0?1:-1,S=T>0?i.turnoutExtraRight:i.turnoutExtraLeft,y=(i.halfWidth+S+.72)*T;r.copy(i.position).addScaledVector(i.right,y),a.setFromAxisAngle(l,-i.heading+(T<0?Math.PI:0)),f.push(new re().compose(r,a,c)),x.copy(i.right).multiplyScalar(T),b.copy(i.tangent).multiplyScalar(-T),w.makeBasis(x,i.up,b).setPosition(r),M.push(w.clone())}if(f.length>0){const E=new He(e.streetLampBodyGeometry,e.streetLampBodyMaterial,f.length),T=new He(e.streetLampBulbGeometry,e.streetLampBulbMaterial,f.length),S=new He(e.streetLampPoolGeometry,e.streetLampPoolMaterial,M.length),y=new He(e.streetLampHaloGeometry,e.streetLampHaloMaterial,f.length);S.renderOrder=2,y.renderOrder=4;for(let C=0;C<f.length;C++)E.setMatrixAt(C,f[C]),T.setMatrixAt(C,f[C]),S.setMatrixAt(C,M[C]),y.setMatrixAt(C,f[C]);E.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(E,T,S,y)}}placeSingleLaneSign(t,e){const n=new de;n.position.copy(t.position).addScaledVector(t.right,t.halfWidth+.92),n.rotation.y=-t.heading-.14;const i=new ve(.04,.045,2.3,6),s=new Oe(1.12,1.12);this.ownedGeometries.push(i,s);const a=new ht(i,e.signPostMaterial);a.position.set(0,1.15,-.04);const r=new ht(s,e.singleLaneSignMaterial);r.position.set(0,2.15,0),n.add(a,r),this.group.add(n)}placeSnowChainWarningSign(t,e){const n=new de;n.visible=!1,n.position.copy(t.position).addScaledVector(t.right,t.halfWidth+.98),n.rotation.y=-t.heading-.16;const i=new ve(.045,.05,2.35,6),s=new Rt(1.48,1.12,.06);this.ownedGeometries.push(i,s);const a=new ht(i,e.signPostMaterial);a.position.set(-.48,1.18,-.05);const r=new ht(i,e.signPostMaterial);r.position.set(.48,1.18,-.05);const c=new ht(s,e.snowChainSignMaterial);c.position.set(0,2.15,0),n.add(a,r,c),this.snowChainSigns.push(n),this.group.add(n)}placeConvexMirror(t,e,n){const i=new de;i.position.copy(t.position).addScaledVector(t.right,e*(t.halfWidth+.92)),i.rotation.y=-t.heading+e*.42;const s=new ve(.05,.055,3.1,8),a=new ki(.46,14,10,0,Math.PI*2,0,Math.PI*.56),r=new ki(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(s,a,r);const c=new ht(s,n.signPostMaterial);c.position.y=1.55;const l=new ht(a,n.mirrorHoodMaterial);l.rotation.x=Math.PI*.5,l.position.set(0,2.75,.02);const h=new ht(r,n.mirrorGlassMaterial);h.rotation.x=Math.PI*.5,h.position.set(0,2.75,.06),i.add(c,l,h),this.group.add(i)}placeKmSign(t,e,n,i,s){const a=new de;a.position.copy(t.position).addScaledVector(t.right,t.halfWidth+.85),a.rotation.y=-t.heading-.12;const r=new ve(.04,.04,1.9,6),c=new Rt(.68,1.02,.05);this.ownedGeometries.push(r,c);const l=new Ot({map:s.getKmSignTexture(e,n),roughness:.48,metalness:.08});this.ownedMaterials.push(l);const h=new ht(r,i.signPostMaterial);h.position.set(0,.95,-.055);const d=new ht(c,l);d.position.set(0,1.72,0),a.add(h,d),this.group.add(a)}placeAltitudeMilestoneSign(t,e,n,i){const s=t.cliffSide>=0?-1:1,a=new de;a.position.copy(t.position).addScaledVector(t.right,s*(t.halfWidth+1.05)),a.rotation.y=-t.heading+s*.18;const r=new ve(.06,.065,2.5,6),c=new Rt(2.15,1.08,.09);this.ownedGeometries.push(r,c);const l=new Ot({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(l);const h=new ht(r,n.signPostMaterial);h.position.set(-.78,1.25,-.06);const d=new ht(r,n.signPostMaterial);d.position.set(.78,1.25,-.06);const p=new ht(c,l);p.position.set(0,2.25,0),a.add(h,d,p),this.group.add(a)}dispose(){this.clearSlopeGroup();for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let lh="",Wo=null;function E1(o){return Wo&&lh===o||(lh=o,Wo=new iu(o)),Wo}function A1(o){const t=[];let e=0;for(let n=-o;n<=o;n++)for(let i=-o;i<=o;i++){const s=Math.sqrt(i*i+n*n);if(s<=o){const a=Math.max(.01,1-s/(o+.15));t.push({dx:i,dz:n,w:a}),e+=a}}for(const n of t)n.w/=e;return t}const ch=A1(2);function el(o){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:s,droplets:a,thermalIterations:r,seed:c,roadSegments:l,tunnelPortals:h}=o,d=E1(c),p=n/(i-1),u=i+s*2,m=u*u,v=t*n-s*p,g=e*n-s*p,f=new Float32Array(m),M=new Float32Array(m),w=new Float32Array(m),x=new Float32Array(m),b=new Float32Array(m),_=new Float32Array(m),E=new Float32Array(m),T=new Float32Array(m),S=new Float32Array(m),y=new Float32Array(m),C=new Float32Array(m);for(let Wt=0;Wt<u;Wt++){const ee=g+Wt*p,ce=Wt*u;for(let he=0;he<u;he++){const fe=v+he*p,se=d.sampleFast(fe,ee),R=ce+he;C[R]=se.y,w[R]=se.streamMask,x[R]=se.waterfallMask,b[R]=se.alluvialFloorMask,_[R]=se.alpineGrassFactor,E[R]=se.gorgeFactor,T[R]=se.screeMask}}const N=3,k=2*N*p;for(let Wt=0;Wt<u;Wt++){const ee=g+Wt*p,ce=Wt*u,he=Math.max(0,Wt-N),fe=Math.min(u-1,Wt+N),se=Math.max(1,fe-he)*p;for(let R=0;R<u;R++){const O=v+R*p,it=Math.max(0,R-N),lt=Math.min(u-1,R+N),j=Math.max(1,lt-it)*p,mt=ce+R,Dt=(C[ce+lt]-C[ce+it])/(j||k),kt=(C[fe*u+R]-C[he*u+R])/(se||k),Ut=d.evalDendriticGully(O,ee,Dt,kt,b[mt],w[mt]),$t=C[mt]-Ut.depth+Ut.fineMicro;f[mt]=$t,M[mt]=$t,S[mt]=Ut.gullyMask*.95}}const X=ga(`${c}:${t}:${e}:erosion3`),L=va(X),z=44,ot=.14,W=3.6,at=.03,et=.21,$=.26,pt=.024,yt=4.2,V=2.8;for(let Wt=0;Wt<a;Wt++){let ee=3+L()*(u-7),ce=3+L()*(u-7),he=0,fe=0,se=1,R=1,O=0;for(let it=0;it<z;it++){const lt=Math.floor(ee),j=Math.floor(ce);if(lt<2||lt>=u-3||j<2||j>=u-3)break;const mt=ee-lt,Dt=ce-j,kt=j*u+lt,Ut=f[kt],$t=f[kt+1],Kt=f[kt+u],Tt=f[kt+u+1],At=($t-Ut)*(1-Dt)+(Tt-Kt)*Dt,jt=(Kt-Ut)*(1-mt)+(Tt-$t)*mt,te=Ut*(1-mt)*(1-Dt)+$t*mt*(1-Dt)+Kt*(1-mt)*Dt+Tt*mt*Dt;he=he*ot-At*(1-ot),fe=fe*ot-jt*(1-ot);const Et=Math.sqrt(he*he+fe*fe);if(Et<1e-5){const ye=L()*Math.PI*2;he=Math.cos(ye),fe=Math.sin(ye)}else he/=Et,fe/=Et;const Qt=ee+he,Vt=ce+fe,ue=Math.floor(Qt),oe=Math.floor(Vt);if(ue<2||ue>=u-3||oe<2||oe>=u-3)break;const me=Qt-ue,Pe=Vt-oe,ge=oe*u+ue,pe=f[ge]*(1-me)*(1-Pe)+f[ge+1]*me*(1-Pe)+f[ge+u]*(1-me)*Pe+f[ge+u+1]*me*Pe-te,Ae=Math.max(-pe*se*R*W,at);if(O>Ae||pe>0){const ye=pe>0?Math.min(pe,O):(O-Ae)*$;O-=ye;const Ee=(1-mt)*(1-Dt),Re=mt*(1-Dt),je=(1-mt)*Dt,Je=mt*Dt;f[kt]+=ye*Ee,f[kt+1]+=ye*Re,f[kt+u]+=ye*je,f[kt+u+1]+=ye*Je,y[kt]+=ye*Ee,y[kt+1]+=ye*Re,y[kt+u]+=ye*je,y[kt+u+1]+=ye*Je}else{const ye=1-b[kt]*.72,Ee=Math.min((Ae-O)*et,-pe*.8,V)*ye;for(let Re=0;Re<ch.length;Re++){const je=ch[Re],Je=(j+je.dz)*u+(lt+je.dx),ai=Ee*je.w;f[Je]-=ai,S[Je]+=ai}O+=Ee}se=Math.sqrt(Math.max(.05,se*se+Math.max(-2.5,-pe)*yt)),R*=1-pt,ee=Qt,ce=Vt}}const K=p*1.38,st=.28,H=new Float32Array(m);for(let Wt=0;Wt<r;Wt++){H.set(f);for(let ee=2;ee<u-2;ee++){const ce=ee*u;for(let he=2;he<u-2;he++){const fe=ce+he,se=f[fe];let R=0,O=0;const it=fe-1,lt=fe+1,j=fe-u,mt=fe+u,Dt=se-f[it],kt=se-f[lt],Ut=se-f[j],$t=se-f[mt];if(Dt>K&&(O+=Dt-K,Dt>R&&(R=Dt)),kt>K&&(O+=kt-K,kt>R&&(R=kt)),Ut>K&&(O+=Ut-K,Ut>R&&(R=Ut)),$t>K&&(O+=$t-K,$t>R&&(R=$t)),O>.001){const Kt=st*(R-K);if(H[fe]-=Kt,S[fe]+=Kt*.42,Dt>K){const Tt=Kt*((Dt-K)/O);H[it]+=Tt,y[it]+=Tt*.48}if(kt>K){const Tt=Kt*((kt-K)/O);H[lt]+=Tt,y[lt]+=Tt*.48}if(Ut>K){const Tt=Kt*((Ut-K)/O);H[j]+=Tt,y[j]+=Tt*.48}if($t>K){const Tt=Kt*(($t-K)/O);H[mt]+=Tt,y[mt]+=Tt*.48}}}}f.set(H)}const tt=8;for(let Wt=0;Wt<i;Wt++){const ee=Math.min(Wt,i-1-Wt),ce=Ht(0,tt,ee),fe=(Wt+s)*u;for(let se=0;se<i;se++){const R=Math.min(se,i-1-se),O=ce*Ht(0,tt,R);if(O<.999){const it=fe+(se+s);f[it]=Ft(M[it],f[it],O)}}}const U=new Float32Array(m),ct=new Int32Array(m).fill(-1),_t=new Float32Array(m),Pt=new Float32Array(m),Ct=new Float32Array(m);U.fill(1);const I=new Int32Array(m);for(let Wt=0;Wt<m;Wt++)I[Wt]=Wt;I.sort((Wt,ee)=>f[ee]-f[Wt]);const Zt=[-1,0,1,-1,1,-1,0,1],Mt=[-1,-1,-1,0,0,1,1,1],xt=[1.4142,1,1.4142,1,1,1.4142,1,1.4142];for(let Wt=0;Wt<m;Wt++){const ee=I[Wt],ce=Math.floor(ee/u),he=ee-ce*u;if(he===0||he===u-1||ce===0||ce===u-1)continue;const fe=f[ee];let se=0,R=-1,O=0,it=-1;for(let lt=0;lt<8;lt++){const j=(ce+Mt[lt])*u+(he+Zt[lt]),mt=fe-f[j];if(mt>0){const Dt=mt/xt[lt];Dt>se&&(se=Dt,R=j,O=Zt[lt]/xt[lt],it=Mt[lt]/xt[lt])}}R!==-1?(ct[ee]=R,U[R]+=U[ee]+w[ee]*2.2,Pt[ee]=O,Ct[ee]=it):(Pt[ee]=0,Ct[ee]=-1)}for(let Wt=1;Wt<i-1;Wt++){const ee=Math.min(Wt,i-1-Wt),ce=Ht(0,6,ee),fe=(Wt+s)*u;for(let se=1;se<i-1;se++){const R=Math.min(se,i-1-se),O=ce*Ht(0,6,R),it=fe+(se+s),lt=U[it];if(lt>=34){const j=Z((lt-34)/140*1.15+.35,.35,1.55)*O;f[it]-=j,S[it]+=j*.55}}}const ut=new Float32Array(m),rt=new Uint8Array(m),vt=new Uint8Array(m);if(l.length>0)for(let ce=1;ce<u-1;ce++){const he=g+ce*p,fe=ce*u;for(let se=1;se<u-1;se++){const R=v+se*p,O=fe+se;let it=!1;if(h.length>0){for(let te=0;te<h.length;te++){const Et=h[te],Qt=R-Et.x,Vt=he-Et.z;if(Qt*Qt+Vt*Vt>324)continue;const ue=Qt*Et.dirX+Vt*Et.dirZ,oe=Math.abs(Qt*Et.rightX+Vt*Et.rightZ);if(ue>=-1.8&&ue<=6.8&&oe<=Et.halfWidth+1.05){rt[O]=1,f[O]=Math.max(f[O],Et.y+7.6),vt[O]=1,it=!0;break}}if(!it)for(let te=0;te<h.length;te++){const Et=h[te],Qt=R-Et.x,Vt=he-Et.z;if(Qt*Qt+Vt*Vt>1156)continue;const ue=Qt*Et.dirX+Vt*Et.dirZ,oe=Math.abs(Qt*Et.rightX+Vt*Et.rightZ);if(ue>5.8&&ue<=24&&oe<=Et.halfWidth+12.5){const me=f[O],Pe=Ht(5.8,22,ue),ge=Ht(Et.halfWidth+1.8,Et.halfWidth+12.5,oe),Ie=Math.max(Pe,ge),pe=Math.min(Et.y+8.6,Math.max(me,Et.y+7.6));f[O]=Ft(pe,Math.max(me,Et.y+7.4),Ie),vt[O]=1,it=!0;break}if(ue>=-6&&ue<=7.2&&oe>Et.halfWidth+1.05&&oe<=Et.halfWidth+12.5){const me=f[O],Pe=Ht(Et.halfWidth+1.05,Et.halfWidth+11.8,oe),ge=Ht(-5.5,5.5,ue),Ie=Math.min(me+1.4,Ft(Et.y-.25,Et.y+8.2,ge));f[O]=Ft(Math.max(Ie,Et.y-.35),me,Pe),ut[O]=Math.max(ut[O],(1-Pe)*.72),vt[O]=1,it=!0;break}}}if(it)continue;let lt=1156,j=0,mt=0,Dt=0,kt=-999,Ut=3.7,$t=0,Kt=0,Tt=0,At=0,jt=0;for(let te=0;te<l.length;te++){const Et=l[te],Vt=34+Math.max(Et.extraLeft0??0,Et.extraLeft1??0,Et.extraRight0??0,Et.extraRight1??0,Et.padLeft??0,Et.padRight??0),ue=Math.min(Et.x0,Et.x1)-Vt,oe=Math.max(Et.x0,Et.x1)+Vt;if(R<ue||R>oe)continue;const me=Math.min(Et.z0,Et.z1)-Vt,Pe=Math.max(Et.z0,Et.z1)+Vt;if(he<me||he>Pe)continue;const ge=Et.x1-Et.x0,Ie=Et.z1-Et.z0,pe=ge*ge+Ie*Ie||1,Ae=Z(((R-Et.x0)*ge+(he-Et.z0)*Ie)/pe,0,1),ye=Et.x0+ge*Ae,Ee=Et.z0+Ie*Ae,Re=(R-ye)*(R-ye)+(he-Ee)*(he-Ee);Re<lt&&(lt=Re,j=Ft(Et.y0,Et.y1,Ae),mt=Ft(Et.isBridge0,Et.isBridge1,Ae),Dt=Ft(Et.isTunnel0,Et.isTunnel1,Ae),kt=Ft(Et.portalDist0,Et.portalDist1,Ae),Ut=Et.halfWidth,$t=Ft(Et.extraLeft0??0,Et.extraLeft1??0,Ae),Kt=Ft(Et.extraRight0??0,Et.extraRight1??0,Ae),Tt=Et.padLeft??0,At=Et.padRight??0,jt=(R-ye)*-Ie+(he-Ee)*ge)}if(lt<1156){const te=Math.sqrt(lt),Et=f[O],Qt=jt<0?$t+Tt:jt>0?Kt+At:0,Vt=Ut+Qt;if(Dt>.85&&kt>=4){if(te<Ut+6.2&&Et<j+8.2){const me=Ht(Ut+1.6,Ut+6.2,te);f[O]=Ft(j+8.2,Et,me),vt[O]=1}continue}if(Dt>.05&&kt<4&&te<=Ut+2.2){f[O]=j-.36,vt[O]=1;continue}if(mt>.35&&Et<j-1.5)continue;const ue=Et>j-.15,oe=ue?Vt+2.35:Vt+1.65;if(te<=Vt+9.5&&mt<.35&&(vt[O]=1),te<=oe){const me=j-.34,Pe=Math.max(0,Et-me);f[O]=mt>.35?Math.min(Et,me):me,ut[O]=Z(Pe*.32,0,1),mt<.35&&(vt[O]=1)}else{const me=te-oe,Pe=j-.34,ge=Math.max(0,Et-Pe),Ie=Math.max(8,34-Math.max(0,oe-8)),pe=ue?Z(13+Math.max(0,ge-5.5)*1.12,13,Ie):14.5,Ae=Ht(0,pe,me),ye=ue?Math.pow(Ae,1.24):Math.pow(Ae,.86);let Ee=Ft(Pe,Et,ye);if(ue&&me>1.2&&ge>1){const Re=Ht(1.2,4.5,me)*(1-Ht(pe*.65,pe,me)),je=Math.sin(R*.29+he*.17)*Math.cos(R*.13-he*.31)*.85+Math.sin(R*.67-he*.53)*.42;Ee+=je*Re*Math.min(2.2,ge*.18)}f[O]=mt>.35?Math.min(Et,Ee):Ee,ue&&Et-Ee>.25&&(ut[O]=Z((1-Ae*.88)*Ht(.35,3.8,ge),0,1),ut[O]>.12&&mt<.35&&(vt[O]=1))}}}}const D=36,A=Math.max(2,s-3),nt=Math.min(u-3,s+i+2),Q=t*n,wt=Q+n,gt=e*n,Y=gt+n,F=new Uint8Array(m),q=new Uint16Array(m);for(let Wt=A;Wt<=nt;Wt++){const ee=Wt*u;for(let ce=A;ce<=nt;ce++){const he=ee+ce;vt[he]||rt[he]||U[he]>=D&&(F[he]=1)}}for(let Wt=A;Wt<=nt;Wt++){const ee=Wt*u;for(let ce=A;ce<=nt;ce++){const he=ee+ce;if(!F[he])continue;const fe=ct[he];fe!==-1&&F[fe]&&q[fe]++}}const ft=(Wt,ee)=>{const ce=Z((Wt-v)/p,1,u-2.001),he=Z((ee-g)/p,1,u-2.001),fe=Math.floor(ce),se=Math.floor(he),R=ce-fe,O=he-se,it=se*u+fe;return f[it]*(1-R)*(1-O)+f[it+1]*R*(1-O)+f[it+u]*(1-R)*O+f[it+u+1]*R*O},B=new Uint8Array(m),dt=[],bt=[],Nt=[],It=[],Gt=[];let Yt=0;const le=[];for(let Wt=0;Wt<m;Wt++){const ee=I[Wt];F[ee]&&q[ee]===0&&le.push(ee)}const J=Wt=>{const ee=[];let ce=Wt,he=!1,fe=!1;for(;ce!==-1&&ee.length<180;){const Tt=Math.floor(ce/u),At=ce-Tt*u;if(At<A||At>nt||Tt<A||Tt>nt||vt[ce]||rt[ce])break;const jt=v+At*p,te=g+Tt*p;if(jt>=Q-4&&jt<=wt+4&&te>=gt-4&&te<=Y+4&&(fe=!0),ee.push({x:jt,z:te,acc:U[ce],idx:ce}),B[ce]){he=!0;break}B[ce]=1;const Et=ct[ce];if(Et===-1||!F[Et])break;ce=Et}if(!fe||ee.length<5)return;for(let Tt=0;Tt<ee.length;Tt++){const At=ee[Tt].idx,jt=Z(80+Math.sqrt(ee[Tt].acc)*14,90,260);_t[At]=Math.max(_t[At],jt);const te=Math.floor(At/u),Et=At-te*u;Et>1&&Et<u-2&&te>1&&te<u-2&&(_t[At-1]=Math.max(_t[At-1],jt*.52),_t[At+1]=Math.max(_t[At+1],jt*.52),_t[At-u]=Math.max(_t[At-u],jt*.52),_t[At+u]=Math.max(_t[At+u],jt*.52))}const se=ee.length,R=new Float64Array(se),O=new Float64Array(se),it=new Float64Array(se);for(let Tt=0;Tt<se;Tt++)R[Tt]=ee[Tt].x,O[Tt]=ee[Tt].z,it[Tt]=ee[Tt].acc;const lt=new Float64Array(se),j=new Float64Array(se);for(let Tt=0;Tt<3;Tt++){lt[0]=R[0],j[0]=O[0],lt[se-1]=R[se-1],j[se-1]=O[se-1];for(let At=1;At<se-1;At++)lt[At]=R[At-1]*.25+R[At]*.5+R[At+1]*.25,j[At]=O[At-1]*.25+O[At]*.5+O[At+1]*.25;R.set(lt),O.set(j)}const mt=[];let Dt=0;for(let Tt=0;Tt<se;Tt++){const At=R[Tt],jt=O[Tt];if(mt.length>0){const te=mt[mt.length-1];Dt+=Math.hypot(At-te.x,jt-te.z)}if(mt.push({x:At,y:ft(At,jt),z:jt,acc:it[Tt],dist:Dt,slope:0,halfW:1.8}),Tt<se-1){const te=(R[Tt]+R[Tt+1])*.5,Et=(O[Tt]+O[Tt+1])*.5,Qt=(it[Tt]+it[Tt+1])*.5;Dt+=Math.hypot(te-At,Et-jt),mt.push({x:te,y:ft(te,Et),z:Et,acc:Qt,dist:Dt,slope:0,halfW:1.8})}}const kt=Math.max(1,mt[mt.length-1].dist);for(let Tt=0;Tt<mt.length;Tt++){const At=mt[Tt];if(Tt>0){At.y=Math.min(At.y,mt[Tt-1].y-.01);const te=Math.max(.5,At.dist-mt[Tt-1].dist);At.slope=Z((mt[Tt-1].y-At.y)/te,0,1.2)}const jt=Z(1.35+Math.sqrt(At.acc)*.13,1.45,4.3);At.halfW=jt*Ft(1,.56,Ht(.18,.65,At.slope))}mt.length>1&&(mt[0].slope=mt[1].slope);for(let Tt=0;Tt<2;Tt++)for(let At=1;At<mt.length-1;At++)mt[At].slope=mt[At-1].slope*.25+mt[At].slope*.5+mt[At+1].slope*.25;const Ut=mt[0].x>Q+4&&mt[0].x<wt-4&&mt[0].z>gt+4&&mt[0].z<Y-4,$t=!he&&mt[mt.length-1].x>Q+4&&mt[mt.length-1].x<wt-4&&mt[mt.length-1].z>gt+4&&mt[mt.length-1].z<Y-4,Kt=Yt;for(let Tt=0;Tt<mt.length;Tt++){const At=mt[Tt],jt=mt[Math.max(0,Tt-1)],te=mt[Math.min(mt.length-1,Tt+1)];let Et=te.x-jt.x,Qt=te.z-jt.z;const Vt=Math.hypot(Et,Qt)||1;Et/=Vt,Qt/=Vt;const ue=-Qt,oe=Et,me=ft(At.x-ue*At.halfW,At.z-oe*At.halfW),Pe=ft(At.x+ue*At.halfW,At.z+oe*At.halfW),ge=Math.abs(me-Pe),Ie=ge>2.2?At.halfW*Z(2.2/ge,.45,1):At.halfW,pe=Math.min(At.y+.28,Math.min(me,Pe)+.48),Ae=pe-.16,ye=Z(At.slope*.85,0,.72),Ee=Math.sqrt(Math.max(.2,1-ye*ye)),Re=Et*ye,je=Qt*ye,Je=Z((At.acc-D)/220,.12,1),ai=Ut?Ht(0,Math.min(10,kt*.35),At.dist):1,Ts=$t?Ht(kt,kt-Math.min(10,kt*.35),At.dist):1,zi=ai*Ts;dt.push(At.x-ue*Ie,Ae,At.z-oe*Ie),bt.push(Re,Ee,je),Nt.push(0,At.dist),It.push(At.slope,Je,zi),dt.push(At.x,pe+.04,At.z),bt.push(Re,Ee,je),Nt.push(.5,At.dist),It.push(At.slope,Je,zi),dt.push(At.x+ue*Ie,Ae,At.z+oe*Ie),bt.push(Re,Ee,je),Nt.push(1,At.dist),It.push(At.slope,Je,zi),Yt+=3}for(let Tt=0;Tt<mt.length-1;Tt++){const At=Kt+Tt*3,jt=At+3;Gt.push(At,jt,At+1,At+1,jt,jt+1),Gt.push(At+1,jt+1,At+2,At+2,jt+1,jt+2)}};for(let Wt=0;Wt<le.length;Wt++)B[le[Wt]]||J(le[Wt]);for(let Wt=0;Wt<m;Wt++){const ee=I[Wt];F[ee]&&!B[ee]&&J(ee)}const zt=new Float32Array(dt),St=new Float32Array(bt),Lt=new Float32Array(Nt),Xt=new Float32Array(It),qt=new Uint32Array(Gt),ie=i*i,ke=new Float32Array(ie),Ge=new Float32Array(ie*3),we=new Float32Array(ie),Ze=new Float32Array(ie),rn=new Float32Array(ie),Yn=new Float32Array(ie),Pn=new Float32Array(ie),ln=new Float32Array(ie),zn=new Float32Array(ie),On=new Float32Array(ie),$n=new Float32Array(ie),Zn=new Float32Array(ie),xe=new Float32Array(ie),en=new Uint8Array(ie),qe=new Float32Array(ie*3),Ye=p*2;for(let Wt=0;Wt<i;Wt++){const ee=Wt+s,ce=ee*u,he=Wt*i,fe=g+ee*p;for(let se=0;se<i;se++){const R=se+s,O=ce+R,it=he+se,lt=f[O],j=v+R*p;ke[it]=lt,we[it]=S[O],Ze[it]=y[O],rn[it]=_t[O],Yn[it]=Pt[O],Pn[it]=Ct[O],ln[it]=ut[O],zn[it]=b[O],On[it]=_[O],$n[it]=E[O],Zn[it]=T[O],xe[it]=x[O],en[it]=rt[O];const mt=(f[O+1]-f[O-1])/Ye,Dt=(f[O+u]-f[O-u])/Ye,kt=1/Math.sqrt(mt*mt+1+Dt*Dt);Ge[it*3]=-mt*kt,Ge[it*3+1]=kt,Ge[it*3+2]=-Dt*kt;let Ut=0,$t=0,Kt=0,Tt=0;for(let ue=2;ue<=10;ue+=2){const oe=ue*p,me=(f[O+ue]-lt)/oe,Pe=(f[O-ue]-lt)/oe,ge=(f[O+ue*u]-lt)/oe,Ie=(f[O-ue*u]-lt)/oe;me>Ut&&(Ut=me),Pe>$t&&($t=Pe),ge>Tt&&(Tt=ge),Ie>Kt&&(Kt=Ie)}const At=(d.sampleHeight(j+135,fe-45)-lt)/142,jt=(d.sampleHeight(j+290,fe-95)-lt)/305,te=(d.sampleHeight(j-135,fe-45)-lt)/142,Et=(d.sampleHeight(j-290,fe-95)-lt)/305;At>Ut&&(Ut=At),jt>Ut&&(Ut=jt),te>$t&&($t=te),Et>$t&&($t=Et);const Qt=(Ut+$t+Kt+Tt)*.25,Vt=Z(1-Qt*.68-ut[O]*.14,.38,1);qe[it*3]=Vt,qe[it*3+1]=Z(Ut,0,1.8),qe[it*3+2]=Z($t,0,1.8)}}return{jobId:o.jobId,tx:t,tz:e,gridVerts:i,heights:ke,normals:Ge,erosion:we,sediment:Ze,flow:rn,flowDirX:Yn,flowDirZ:Pn,roadCut:ln,alluvialFloor:zn,alpineGrass:On,gorgeMask:$n,screeMask:Zn,waterfall:xe,tunnelHole:en,terrainOcc:qe,streamPos:zt,streamNorm:St,streamUv:Lt,streamData:Xt,streamIdx:qt}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=o=>{const t=el(o.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.alpineGrass.buffer,t.gorgeMask.buffer,t.screeMask.buffer,t.waterfall.buffer,t.tunnelHole.buffer,t.terrainOcc.buffer,t.streamPos.buffer,t.streamNorm.buffer,t.streamUv.buffer,t.streamData.buffer,t.streamIdx.buffer])});const Be=256,An=73,C1=11,hh=74,R1=new G("#2d3330"),P1=new G("#4a4e46"),Vo=new G("#7a7f7a"),L1=new G("#5a5442"),uh=new G("#234020"),nr=new G("#2a4e26"),ir=new G("#223c24"),sr=new G("#6a4c28"),or=new G("#283c2a"),D1=new G("#3f582c"),ar=new G("#5c7232"),I1=new G("#8a7e3e"),F1=new G("#46602e"),k1=new G("#636862"),N1=new G("#32393a"),dh=["redCypress","hinokiCypress","taiwanFir","taiwanHemlock","taiwanPine","taiwanSpruce","redMaple","taiwanBeech","alpineOak","taiwanAlder","treeFern","yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"],U1=new Set(["yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"]);class z1{root=new de;assets;network;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];useSyncFallback=!1;jobCounter=1;generationEpoch=1;tileMountVersion=0;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.network=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){if(typeof Worker>"u"){this.useSyncFallback=!0;return}const t=2;for(let e=0;e<t;e++)try{const n=new Worker(new URL("/mountain/assets/ErosionWorker-C_1gINUJ.js",import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},n.onerror=()=>{this.workerBusy[e]=!1,this.useSyncFallback=!0;try{n.terminate()}catch{}this.workers=[],this.workerBusy=[],this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}catch{this.useSyncFallback=!0;break}this.workers.length===0&&(this.useSyncFallback=!0)}getDropletCount(){return this.quality.id==="ultra"?7500:this.quality.id==="low"?3200:5200}getTileRadius(){return this.quality.id==="ultra"?3:2}updateTileLOD(t){const e=this.quality.id==="low"?185:this.quality.id==="ultra"?320:225,n=this.quality.id==="low"?195:this.quality.id==="ultra"?350:235,i=this.quality.id==="low"?360:this.quality.id==="ultra"?680:450,s=e*e,a=n*n,r=i*i;for(const c of this.tiles.values()){const l=c.centerX-t.x,h=c.centerZ-t.z,d=l*l+h*h;c.understoryGroup.visible=d<=s,c.trunkGroup.visible=d<=a,c.canopyGroup.visible=d<=r}}getCoverageRadiusMeters(){return(this.getTileRadius()+.5)*Be}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.network=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/Be),n=Math.floor(t.z/Be),i=`${e},${n}`;if(!this.tiles.has(i)){const s=this.createTileRequest(e,n,Math.min(this.getDropletCount(),4200)),a=el(s);this.mountTileFromResponse(a)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/Be),i=Math.floor(t.z/Be);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const s=this.getTileRadius(),a=s+1;for(const[r,c]of this.tiles.entries())(Math.abs(c.tx-n)>a||Math.abs(c.tz-i)>a)&&(this.disposeTile(c),this.tiles.delete(r));this.pendingQueue=this.pendingQueue.filter(r=>{const c=Math.abs(r.request.tx-n)<=s&&Math.abs(r.request.tz-i)<=s;return c||this.inflightKeys.delete(r.key),c});for(let r=-s;r<=s;r++)for(let c=-s;c<=s;c++){const l=n+c,h=i+r,d=`${l},${h}`;if(this.tiles.has(d)||this.inflightKeys.has(d))continue;this.inflightKeys.add(d);const p=this.createTileRequest(l,h,this.getDropletCount()),u=c*c+r*r;this.pendingQueue.push({key:d,request:p,distSq:u})}this.pendingQueue.sort((r,c)=>r.distSq-c.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*Be,s=i+Be,a=e*Be,r=a+Be,c=this.network.getSegmentsForTileBounds(i,s,a,r,78),l=this.network.getTunnelPortalsForTileBounds(i,s,a,r,78);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:Be,gridVerts:An,padCells:C1,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:c,tunnelPortals:l}}pumpWorkerQueue(){if(this.useSyncFallback||this.workers.length===0){const t=this.pendingQueue.shift();if(!t)return;if(this.inflightKeys.delete(t.key),!this.tiles.has(t.key)){const e=el({...t.request,droplets:Math.min(t.request.droplets,2400)});this.mountTileFromResponse(e)}this.pendingQueue.length>0&&window.setTimeout(()=>this.pumpWorkerQueue(),16);return}for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0;try{this.workers[t].postMessage(e.request)}catch{this.workerBusy[t]=!1,this.useSyncFallback=!0,this.pendingQueue.unshift(e),this.pumpWorkerQueue();return}}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}getTileMountVersion(){return this.tileMountVersion}sampleExactHeight(t,e){const n=Math.floor(t/Be),i=Math.floor(e/Be),s=this.tiles.get(`${n},${i}`);if(!s)return null;const a=Be/(An-1),r=(t-n*Be)/a,c=(e-i*Be)/a,l=Z(Math.floor(r),0,An-2),h=Z(Math.floor(c),0,An-2),d=Z(r-l,0,1),p=Z(c-h,0,1),u=s.heights,m=h*An,v=(h+1)*An,g=u[m+l],f=u[m+l+1],M=u[v+l],w=u[v+l+1];return d+p<=1?g*(1-d-p)+f*d+M*p:f*(1-p)+M*(1-d)+w*(d+p-1)}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/Be),i=Math.floor(e/Be),s=this.tiles.get(`${n},${i}`);if(!s)return 0;const a=Be/(An-1),r=Z(Math.round((t-n*Be)/a),0,An-1),c=Z(Math.round((e-i*Be)/a),0,An-1);let l=0;for(let h=-20;h<=20;h+=5){const d=Z(c+h,0,An-1);for(let p=-20;p<=20;p+=5){const u=Z(r+p,0,An-1),m=s.flow[d*An+u];m>l&&(l=m)}}return Ht(hh,250,l)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:s,normals:a,erosion:r,sediment:c,flow:l,roadCut:h,alluvialFloor:d,alpineGrass:p,gorgeMask:u,screeMask:m,waterfall:v,tunnelHole:g,terrainOcc:f,streamPos:M,streamNorm:w,streamUv:x,streamData:b,streamIdx:_}=t,E=`${e},${n}`,T=new de,S=new de,y=new de,C=new de;T.add(S,y,C);const N=[],k=Be/(i-1),X=e*Be,L=n*Be,z=va(ga(`${this.seed}:${e}:${n}:flora18`)),ot=i*i,W=new Float32Array(ot*3),at=new Float32Array(ot*2),et=[];for(let tt=0;tt<i;tt++){const U=L+tt*k,ct=tt*i;for(let _t=0;_t<i;_t++){const Pt=ct+_t,Ct=X+_t*k;W[Pt*3]=Ct,W[Pt*3+1]=s[Pt],W[Pt*3+2]=U,at[Pt*2]=_t/(i-1),at[Pt*2+1]=tt/(i-1)}}for(let tt=0;tt<i-1;tt++){const U=tt*i,ct=(tt+1)*i;for(let _t=0;_t<i-1;_t++){const Pt=U+_t,Ct=U+_t+1,I=ct+_t,Zt=ct+_t+1;g[Pt]||g[Ct]||g[I]||g[Zt]||et.push(Pt,I,Ct,Ct,I,Zt)}}const $=new Le;$.setAttribute("position",new ae(W,3)),$.setAttribute("normal",new ae(a,3)),$.setAttribute("uv",new ae(at,2)),$.setAttribute("aTerrainOcc",new ae(f,3)),$.setIndex(et);const pt=$.attributes.normal,yt=new Float32Array(ot*3),V=new G,K=new G;for(let tt=0;tt<ot;tt++){const U=s[tt],ct=pt.getY(tt),_t=1-Z(ct,0,1),Pt=gn+U,Ct=r[tt],I=c[tt],Zt=l[tt],Mt=h[tt],xt=d[tt],ut=p[tt],rt=u[tt],vt=m[tt],D=X+tt%i*k,A=L+Math.floor(tt/i)*k,Q=this.network.tectonic.sampleEcosystem(D,A,Pt+ut*90-rt*60).weights;if(V.setRGB(nr.r*Q.subtropical+ir.r*Q.cypress+sr.r*Q.autumn+or.r*Q.fir+ar.r*Q.bamboo+Vo.r*Q.scree,nr.g*Q.subtropical+ir.g*Q.cypress+sr.g*Q.autumn+or.g*Q.fir+ar.g*Q.bamboo+Vo.g*Q.scree,nr.b*Q.subtropical+ir.b*Q.cypress+sr.b*Q.autumn+or.b*Q.fir+ar.b*Q.bamboo+Vo.b*Q.scree),Q.bamboo>.25&&V.lerp(I1,Z((Q.bamboo-.2)*.72,0,.65)),Q.fir>.2&&Q.cypress>.15&&V.lerp(D1,.18),xt>.05){V.lerp(F1,xt*.68);const q=xt*Ht(28,95,Zt+I*35);V.lerp(k1,q*.62)}const wt=Z(Ht(.18,1.15,I)*.44+Ht(.32,.9,Ct)*.34,0,.68);V.lerp(uh,wt);const gt=Z(Ht(.34-rt*.04,.64,_t)*.78+Ht(1.4,3.4,Ct)*.24+Mt*.45+vt*.48,0,.88);K.copy(R1).lerp(P1,Z(.25+(1-Mt)*.35,0,.72));const Y=Ht(1.3,3.4,Ct)*Ht(.22,.5,_t);K.lerp(L1,Y*.35),vt>.16&&Pt>2760&&K.lerp(Vo,Z(vt*.65,0,.65)),Mt>.08&&K.lerp(uh,Z(.32+ct*.55,.25,.65)),V.lerp(K,gt);const F=Ht(55,130,Zt);V.lerp(N1,F*.85),yt[tt*3]=V.r,yt[tt*3+1]=V.g,yt[tt*3+2]=V.b}$.setAttribute("color",new ae(yt,3)),N.push($);const st=new ht($,this.assets.terrainMaterial);if(st.castShadow=this.quality.shadowsEnabled,st.receiveShadow=!0,T.add(st),_.length>0){const tt=new Le;tt.setAttribute("position",new ae(M,3)),tt.setAttribute("normal",new ae(w,3)),tt.setAttribute("uv",new ae(x,2)),tt.setAttribute("aStreamData",new ae(b,3)),tt.setIndex(new ae(_,1)),tt.computeBoundingSphere(),N.push(tt);const U=new ht(tt,this.assets.streamMaterial);U.renderOrder=1,T.add(U)}const H=this.network.getSegmentsForTileBounds(X,X+Be,L,L+Be,18);this.scatterRichTaiwanEcology(T,S,y,C,X,L,k,i,s,r,l,h,d,p,u,m,v,pt,H,z),this.root.add(T),this.tiles.set(E,{key:E,tx:e,tz:n,centerX:X+Be*.5,centerZ:L+Be*.5,group:T,canopyGroup:S,trunkGroup:y,understoryGroup:C,heights:s,flow:l,geometries:N}),this.tileMountVersion++}scatterRichTaiwanEcology(t,e,n,i,s,a,r,c,l,h,d,p,u,m,v,g,f,M,w,x){const b=new Map;for(const et of dh)b.set(et,[]);const _=(et,$)=>{b.get(et).push($)},E=[],T=[],S=[],y=[],C=(et,$)=>{const pt=Z(Math.floor(et),0,c-2),yt=Z(Math.floor($),0,c-2),V=et-pt,K=$-yt,st=yt*c+pt,H=st+1,tt=st+c,U=tt+1,ct=l[st]*(1-V)*(1-K)+l[H]*V*(1-K)+l[tt]*(1-V)*K+l[U]*V*K,_t=Math.min(l[st],l[H],l[tt],l[U]),Pt=M.getY(st)*(1-V)*(1-K)+M.getY(H)*V*(1-K)+M.getY(tt)*(1-V)*K+M.getY(U)*V*K,Ct=Math.max(h[st],h[H],h[tt],h[U]),I=Math.max(d[st],d[H],d[tt],d[U]),Zt=Math.max(p[st],p[H],p[tt],p[U]),Mt=Math.max(u[st],u[H],u[tt],u[U]),xt=Math.max(m[st],m[H],m[tt],m[U]),ut=Math.max(v[st],v[H],v[tt],v[U]),rt=Math.max(g[st],g[H],g[tt],g[U]),vt=Math.max(f[st],f[H],f[tt],f[U]);return{h:ct,minH:_t,slope:1-Z(Pt,0,1),er:Ct,fl:I,cut:Zt,alluvial:Mt,grassP:xt,gorgeP:ut,scree:rt,wf:vt}},N=(et,$,pt)=>{for(let yt=0;yt<w.length;yt++){const V=w[yt],K=Math.max(pt,V.halfWidth+pt-3.7),st=Math.min(V.x0,V.x1)-K-4,H=Math.max(V.x0,V.x1)+K+4;if(et<st||et>H)continue;const tt=Math.min(V.z0,V.z1)-K-4,U=Math.max(V.z0,V.z1)+K+4;if($<tt||$>U)continue;const ct=V.x1-V.x0,_t=V.z1-V.z0,Pt=ct*ct+_t*_t||1,Ct=Z(((et-V.x0)*ct+($-V.z0)*_t)/Pt,0,1),I=Ft(V.isTunnel0,V.isTunnel1,Ct),Zt=Ft(V.portalDist0,V.portalDist1,Ct);if(I>.5&&Zt>16)continue;const Mt=V.x0+ct*Ct,xt=V.z0+_t*Ct,ut=I>.5?K+6.5:K;if((et-Mt)*(et-Mt)+($-xt)*($-xt)<ut*ut)return!0}return!1},k=Math.round(3950*this.quality.treeMultiplier),X=w.length>0?Math.round(950*this.quality.treeMultiplier):0,L=k+X;for(let et=0;et<L;et++){let $,pt;const yt=et>=k;if(yt){const Gt=w[Math.floor(x()*w.length)],Yt=x(),le=x()*Math.PI*2,J=14+x()*58,zt=Ft(Gt.x0,Gt.x1,Yt)+Math.cos(le)*J,St=Ft(Gt.z0,Gt.z1,Yt)+Math.sin(le)*J;if($=(zt-s)/r,pt=(St-a)/r,$<1||$>c-3||pt<1||pt>c-3)continue}else $=1+x()*(c-3),pt=1+x()*(c-3);const V=s+$*r,K=a+pt*r;if(N(V,K,11.8))continue;const st=C($,pt);if(st.fl>88||st.slope>.65||st.cut>.65||st.alluvial>.58&&x()<.58)continue;const H=gn+st.h;if(st.scree>.65&&H>2820&&x()>.25)continue;const tt=this.network.tectonic.sampleEcosystem(V,K,H),U=tt.weights,ct=Ft(3180,2960,st.grassP+U.scree*.45),_t=(1-Ht(ct-150,ct+95,H))*(1-U.scree*.72);if(x()>_t)continue;const Pt=Ht(2580,2920,H),Ct=Z(Ht(18,78,st.fl)+st.wf*.8+tt.moisture*.35,0,1),I=U.cypress*1.9+U.subtropical*.4,Zt=U.cypress*2.1+U.fir*.5,Mt=U.fir*2.8+U.bamboo*.4,xt=U.fir*2+U.cypress*.8+Ht(.18,.52,st.slope)*.6,ut=U.autumn*.9+U.bamboo*.85+U.scree*1.1+Ht(.16,.48,st.scree)*.8,rt=U.fir*1.4+U.cypress*.8*Ct,vt=U.subtropical*2.4+U.cypress*1.2+(yt?.5:0),D=U.autumn*3.8+U.cypress*.22,A=U.autumn*3.2+U.subtropical*.16,nt=U.subtropical*1.4+(st.cut>.12?.85:.15),Q=U.subtropical*2.2*(.5+Ct*.7),wt=I+Zt+Mt+xt+ut+rt+vt+D+A+nt+Q;let gt=x()*wt,Y="alpineOak";(gt-=I)<=0?Y="redCypress":(gt-=Zt)<=0?Y="hinokiCypress":(gt-=Mt)<=0?Y="taiwanFir":(gt-=xt)<=0?Y="taiwanHemlock":(gt-=ut)<=0?Y="taiwanPine":(gt-=rt)<=0?Y="taiwanSpruce":(gt-=vt)<=0?Y="alpineOak":(gt-=D)<=0?Y="taiwanBeech":(gt-=A)<=0?Y="redMaple":(gt-=nt)<=0?Y="taiwanAlder":Y="treeFern",Y==="redCypress"&&N(V,K,15)&&(Y="alpineOak");const F=Ft(1.18,.78,Ht(2420,2980,H)),q=(.78+x()*.56)*F,ft=.84+x()*.26,B=(x()-.5)*.08;let dt=q*(.94+x()*.28),bt=q*(.88+x()*.34),Nt=.95;const It=new G(ft*(.96+B),ft*1,ft*(.94-B*.5));switch(Y==="taiwanBeech"&&U.autumn>.15?It.setRGB(ft*(1.16+x()*.12),ft*(.92+x()*.12),ft*.46):Y==="redMaple"&&U.autumn>.12?It.setRGB(ft*(1.2+x()*.15),ft*(.52+x()*.18),ft*.34):Y==="taiwanFir"||Y==="taiwanSpruce"?It.setRGB(ft*.84,ft*.96,ft*.94):Y==="treeFern"&&It.setRGB(ft*.92,ft*1.12,ft*.82),Y){case"redCypress":dt=q*(.88+x()*.36),bt=q*(.88+x()*.38),Nt=1.2;break;case"taiwanHemlock":case"taiwanPine":dt=q*(.98+x()*.32),bt=q*(.85+x()*.28);break;case"taiwanSpruce":dt=q*(.88+x()*.24),bt=q*(.94+x()*.32);break;case"alpineOak":dt=q*(1.02+x()*.36),bt=q*(.86+x()*.32);break;case"treeFern":dt=(.78+x()*.46)*Ft(1.08,.78,Pt),bt=(.76+x()*.48)*Ft(1.08,.78,Pt),Nt=.55;break}_(Y,{pos:new P(V,st.minH-Nt,K),rotY:x()*Math.PI*2,sx:dt,sy:bt,tint:It})}const z=Math.round(3150*this.quality.grassMultiplier);for(let et=0;et<z;et++){let $,pt;const yt=w.length>0&&et<z*.34;if(yt){const ut=w[Math.floor(x()*w.length)],rt=x(),vt=x()*Math.PI*2,D=9+x()*55,A=Ft(ut.x0,ut.x1,rt)+Math.cos(vt)*D,nt=Ft(ut.z0,ut.z1,rt)+Math.sin(vt)*D;if($=(A-s)/r,pt=(nt-a)/r,$<1||$>c-3||pt<1||pt>c-3)continue}else $=1+x()*(c-3),pt=1+x()*(c-3);const V=s+$*r,K=a+pt*r;if(N(V,K,7.2))continue;const st=C($,pt);if(st.fl>98||st.slope>.78)continue;const H=gn+st.h,tt=Ht(2640,2920,H),U=Z(1-tt*.65+st.wf*.9+Ht(15,78,st.fl)*.6,.25,1.4),ct=1.05+tt*1.15,_t=1.65+(yt?.65:0),Pt=U*(1.55+(st.cut>.12?1.15:0)),Ct=U*(1-tt*.6)*.85,I=ct+_t+Pt+Ct;let Zt=x()*I;const Mt=.85+x()*.25,xt=new G(Mt*.96,Mt*1,Mt*.94);if((Zt-=ct)<=0){const ut=.72+x()*.92;_("yushanJuniper",{pos:new P(V,st.minH-.45,K),rotY:x()*Math.PI*2,sx:ut*(.92+x()*.36),sy:ut*(.76+x()*.36),tint:xt})}else if((Zt-=_t)<=0){const ut=.78+x()*.96;_("alpineRhododendron",{pos:new P(V,st.minH-.45,K),rotY:x()*Math.PI*2,sx:ut*(.95+x()*.38),sy:ut*(.82+x()*.36),tint:xt})}else if((Zt-=Pt)<=0){const ut=.76+x()*1.02;_("ravineFern",{pos:new P(V,st.minH-.25,K),rotY:x()*Math.PI*2,sx:ut*(.92+x()*.36),sy:ut*(.8+x()*.38),tint:xt})}else{const ut=.72+x()*.88;_("giantAroid",{pos:new P(V,st.minH-.26,K),rotY:x()*Math.PI*2,sx:ut*(.9+x()*.34),sy:ut*(.84+x()*.34),tint:xt})}}const ot=Math.round(3100*this.quality.grassMultiplier);for(let et=0;et<ot;et++){let $,pt;if(w.length>0&&et<ot*.26){const xt=w[Math.floor(x()*w.length)],ut=x(),rt=x()*Math.PI*2,vt=7+x()*52,D=Ft(xt.x0,xt.x1,ut)+Math.cos(rt)*vt,A=Ft(xt.z0,xt.z1,ut)+Math.sin(rt)*vt;if($=(D-s)/r,pt=(A-a)/r,$<1||$>c-3||pt<1||pt>c-3)continue}else $=1+x()*(c-3),pt=1+x()*(c-3);const V=s+$*r,K=a+pt*r;if(N(V,K,5.2))continue;const st=C($,pt);if(st.fl>88||st.slope>.78)continue;const H=gn+st.h,U=this.network.tectonic.sampleEcosystem(V,K,H).weights,ct=Z(U.bamboo*1.2+U.scree*.85+st.grassP*.35,0,1),_t=.88+x()*.24,Pt=new G(_t*Ft(.96,1.08,U.autumn),_t*Ft(1,.94,U.autumn),_t*Ft(.92,.72,U.autumn)),Ct=1.2+ct*2.4+U.bamboo*2.2,I=.9+ct*1.6+U.autumn*1.5,Zt=.35+U.bamboo*1.1+U.scree*.8+U.subtropical*.4;let Mt=x()*(Ct+I+Zt);if((Mt-=Ct)<=0){const xt=.76+x()*.86;_("yushanCane",{pos:new P(V,st.minH-.22,K),rotY:x()*Math.PI*2,sx:xt*(.95+x()*.42),sy:xt*(.72+x()*.36),tint:Pt})}else if((Mt-=I)<=0){const xt=.74+x()*.82;_("alpineMiscanthus",{pos:new P(V,st.minH-.2,K),rotY:x()*Math.PI*2,sx:xt*(.92+x()*.38),sy:xt*(.76+x()*.36),tint:Pt})}else{const xt=.7+x()*.72;_("alpineWildflower",{pos:new P(V,st.minH-.22,K),rotY:x()*Math.PI*2,sx:xt*(.92+x()*.34),sy:xt*(.74+x()*.32),tint:Pt})}}const W=Math.round(125*this.quality.treeMultiplier);for(let et=0;et<W;et++){const $=1+x()*(c-3),pt=1+x()*(c-3),yt=s+$*r,V=a+pt*r;if(N(yt,V,6.2))continue;const K=C($,pt);if(K.er<.35&&K.gorgeP<.42&&K.scree<.25||K.slope>.46)continue;const st=.55+x()*1.4,H=K.scree>.25?.94+x()*.26:.74+x()*.32;E.push({pos:new P(yt,K.minH-st*.42,V),rotY:x()*Math.PI*2,sx:st*(.85+x()*.48),sy:st*(.58+x()*.42),tint:new G(H*1.02,H,H*.98)})}let at=0;for(let et=2;et<c-2;et+=2)for(let $=2;$<c-2;$+=2){const pt=et*c+$,yt=d[pt],V=f[pt],K=1-Z(M.getY(pt),0,1);if(V>.32&&K>.24&&at<14&&x()<.25){const Ct=s+$*r,I=a+et*r;N(Ct,I,8)||(at++,y.push({pos:new P(Ct,l[pt]+4.5,I),rotY:x()*Math.PI*2,sx:.75+x()*.95,sy:.75+x()*.95,tint:new G(1,1,1)}))}if(yt<hh||x()>.34)continue;const st=$+(x()-.5),H=et+(x()-.5),tt=s+st*r,U=a+H*r;if(N(tt,U,6.5))continue;const ct=C(st,H);if(ct.slope>.36)continue;const _t=.55+x()*1.15,Pt=.8+x()*.28;T.push({pos:new P(tt,ct.minH-_t*.38,U),rotY:x()*Math.PI*2,sx:_t*(.85+x()*.45),sy:_t*(.52+x()*.36),tint:new G(Pt,Pt*1.02,Pt*1.05)})}if(x()<.16)for(let et=0;et<18;et++){const $=6+x()*(c-12),pt=6+x()*(c-12),yt=s+$*r,V=a+pt*r;if(N(yt,V,22))continue;const K=C($,pt);if(gn+K.h>2740&&K.slope<.16&&K.fl<35&&K.scree<.25){S.push({pos:new P(yt,K.minH+.1,V),rotY:x()*Math.PI*2,sx:1,sy:1,tint:new G(1,1,1)});break}}for(const et of dh){const $=b.get(et);if($.length===0)continue;const pt=this.assets.floraCatalog[et],yt=U1.has(et)?i:e;pt.trunkGeo&&pt.trunkMat&&this.addInstanced(n,pt.trunkGeo,pt.trunkMat,$,this.quality.shadowsEnabled,!1),this.addInstanced(yt,pt.foliageGeo,pt.foliageMat,$,!1,pt.useFoliageTint)}if(this.addInstanced(i,this.assets.boulderGeometry,this.assets.boulderMaterial,E,this.quality.shadowsEnabled,!0),this.addInstanced(i,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,T,!1,!0),this.addInstanced(t,this.assets.cabinGeometry,this.assets.cabinMaterial,S,this.quality.shadowsEnabled,!1),y.length>0){const et=this.addInstanced(i,this.assets.waterfallSprayGeometry,this.assets.waterfallSprayMaterial,y,!1,!1);et&&(et.renderOrder=3)}}addInstanced(t,e,n,i,s,a){if(i.length===0)return null;const r=new He(e,n,i.length),c=new re,l=new $e,h=new P,d=new P(0,1,0);for(let p=0;p<i.length;p++){const u=i[p];l.setFromAxisAngle(d,u.rotY),h.set(u.sx,u.sy,u.sx),c.compose(u.pos,l,h),r.setMatrixAt(p,c),a&&r.setColorAt(p,u.tint)}return r.instanceMatrix.needsUpdate=!0,a&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r.frustumCulled=!0,r.castShadow=s,r.receiveShadow=!1,t.add(r),r}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function O1(){const o={uTime:{value:0},uSunDir:{value:new P(.4,.55,-.6)},uSunColor:{value:new G("#ffd8a2")},uSkyColor:{value:new G("#649cd2")},uGroundBounce:{value:new G("#1e2c22")},uFogColor:{value:new G("#b6cde0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0},uNightFactor:{value:0},uCloudBandY:{value:490},uCloudBandIntensity:{value:.15},uCloudTopColor:{value:new G("#fff2de")},uSnowAccumulation:{value:0},uSnowLineY:{value:530}};return{material:new sn({uniforms:o,side:oi,depthWrite:!0,vertexShader:`
      attribute vec3 aBiome; // (altNorm, alpineGrassFactor, screeMask)
      attribute vec3 aOcc;   // (skyAO, eastHorizonTan, westHorizonTan)
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vBiome;
      varying vec3 vOcc;

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vBiome = aBiome;
        vOcc = aOcc;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uGroundBounce;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uMistBaseY;
      uniform float uMistBandStrength;
      uniform float uRainFactor;
      uniform float uNightFactor;
      uniform float uCloudBandY;
      uniform float uCloudBandIntensity;
      uniform vec3 uCloudTopColor;
      uniform float uSnowAccumulation;
      uniform float uSnowLineY;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vBiome;
      varying vec3 vOcc;

      ${Rn}
      ${xa}

      void main() {
        vec3 baseN = normalize(vWorldNormal);
        vec3 toFrag = vWorldPos - cameraPosition;
        float dist = length(toFrag);
        vec3 viewDir = toFrag / max(dist, 0.001);

        // 1. Crisp 2-tap ridge normal relief
        float n0 = wVNoise(vWorldPos.xz * 0.010);
        float nx = wVNoise((vWorldPos.xz + vec2(15.0, 0.0)) * 0.010);
        float nz = wVNoise((vWorldPos.xz + vec2(0.0, 15.0)) * 0.010);
        vec3 detailGrad = vec3((n0 - nx) * 1.12, 0.0, (n0 - nz) * 1.12);
        vec3 N = normalize(baseN + detailGrad * (1.0 - smoothstep(2800.0, 7600.0, dist) * 0.55));

        float slope = 1.0 - clamp(N.y, 0.0, 1.0);
        float altNorm = vBiome.x;
        float grassProv = vBiome.y;
        float screeMask = vBiome.z;

        // 2. Central Taiwan Perlin-Noise 6-Ecosystem Mountain Palette!
        vec3 colSubtrop     = vec3(0.068, 0.165, 0.068);
        vec3 colDeepForest  = vec3(0.056, 0.125, 0.062);
        vec3 colAutumnGold  = vec3(0.385, 0.255, 0.088);
        vec3 colAutumnRed   = vec3(0.340, 0.125, 0.064);
        vec3 colMidForest   = vec3(0.105, 0.198, 0.086);
        vec3 colAlpineSage  = vec3(0.245, 0.305, 0.132);
        vec3 colSummitGold  = vec3(0.365, 0.355, 0.175);
        vec3 colSlateCliff  = vec3(0.185, 0.195, 0.190);
        vec3 colScreePale   = vec3(0.425, 0.432, 0.415);

        float macroPatch = wVNoise(vWorldPos.xz * 0.0042) * 0.68 + n0 * 0.32;
        float ecoTemp = wFbm3(vWorldPos.xz * 0.00038 + vec2(3.1, -6.7));
        float ecoMoist = wFbm3(vWorldPos.xz * 0.00034 + vec2(-11.4, 8.9));
        float ecoAutumn = wFbm3(vWorldPos.xz * 0.00056 + vec2(21.7, -14.2));

        float treelineShift = (macroPatch - 0.5) * 0.22 + grassProv * 0.24 + (ecoTemp - 0.5) * 0.24 - screeMask * 0.20;
        float grassMask = smoothstep(0.56, 0.86, altNorm + treelineShift) * (1.0 - smoothstep(0.36, 0.60, slope));

        vec3 forestCol = mix(colDeepForest, colMidForest, smoothstep(0.10, 0.68, altNorm + macroPatch * 0.28)) * (0.88 + 0.24 * n0);
        // Subtropical lush jade valleys in warm humid Perlin basins
        float subtropMask = smoothstep(0.38, 0.12, altNorm) * smoothstep(0.45, 0.72, ecoMoist) * smoothstep(0.38, 0.68, ecoTemp);
        forestCol = mix(forestCol, colSubtrop * (0.9 + 0.2 * n0), subtropMask * 0.8);
        // Vivid golden beech & crimson maple autumn groves driven by Perlin noise!
        float autumnBand = smoothstep(0.16, 0.34, altNorm) * (1.0 - smoothstep(0.58, 0.78, altNorm));
        float autumnMask = smoothstep(0.50, 0.72, ecoAutumn) * autumnBand * (1.0 - smoothstep(0.40, 0.64, slope));
        vec3 autumnCol = mix(colAutumnGold, colAutumnRed, smoothstep(0.35, 0.72, macroPatch)) * (0.86 + 0.28 * n0);
        forestCol = mix(forestCol, autumnCol, autumnMask * 0.88);

        vec3 meadowCol = mix(colAlpineSage, colSummitGold, smoothstep(0.34, 0.86, macroPatch + altNorm * 0.22));
        vec3 albedo = mix(forestCol, meadowCol, grassMask);

        float screeReveal = clamp(screeMask * 0.58 * smoothstep(0.32, 0.76, n0), 0.0, 0.74);
        float cliffRock = smoothstep(0.42, 0.68, slope) * (0.45 + 0.55 * n0);
        float rockMask = clamp(max(cliffRock, screeReveal), 0.0, 0.86);
        vec3 rockCol = mix(colSlateCliff, colScreePale, clamp(screeReveal * 0.85 + smoothstep(0.72, 0.96, altNorm) * 0.32, 0.0, 0.88));
        albedo = mix(albedo, rockCol, rockMask);
        albedo *= mix(1.0, 0.78, uRainFactor);

        // Snow-capped Central Mountain Range ridges matching near-field terrain snowline!
        if (uSnowAccumulation > 0.005) {
          float snowJitter = (macroPatch - 0.5) * 85.0 + (n0 - 0.5) * 32.0;
          float snowAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vWorldPos.y + snowJitter);
          float snowSlope = smoothstep(0.38, 0.76, N.y + (n0 - 0.5) * 0.15);
          float snowMask = clamp(snowAlt * snowSlope * uSnowAccumulation, 0.0, 0.92);
          vec3 snowAlbedo = mix(vec3(0.68, 0.75, 0.85), vec3(0.80, 0.86, 0.92), n0);
          albedo = mix(albedo, snowAlbedo, snowMask);
        }

        // 3. DRAMATIC SCULPTURAL SUN + HORIZON SELF-SHADOW + DRIFTING CLOUD SHADOWS!
        vec3 sunDir = normalize(uSunDir);
        float NdotL = max(dot(N, sunDir), 0.0);

        // Horizon-mapped peak-to-valley shadow (east ridge casts sunrise shadow, west ridge casts sunset shadow!)
        float sunHoriz = sunDir.x >= 0.0 ? vOcc.y : vOcc.z;
        float sunTan = sunDir.y / max(abs(sunDir.x), 0.22);
        float mtnShadow = smoothstep(sunHoriz - 0.14, sunHoriz + 0.18, sunTan);
        mtnShadow = mix(mtnShadow, 1.0, uRainFactor * 0.85);

        // Moving cloud shadows gliding across distant ranges!
        vec2 cloudUv = vWorldPos.xz * 0.0014 + vec2(uTime * 0.007, -uTime * 0.004);
        float cloudField = wVNoise(cloudUv) * 0.68 + wVNoise(cloudUv * 2.1 + 3.7) * 0.32;
        float cloudShadow = mix(0.54, 1.0, smoothstep(0.30, 0.72, cloudField));
        cloudShadow = mix(cloudShadow, 1.0, uRainFactor * 0.9);

        float skyAO = clamp(vOcc.x, 0.38, 1.0);
        float sunStrength = mix(1.42, 0.30, uRainFactor) * (1.0 - uNightFactor * 0.84) * mtnShadow * cloudShadow;

        // Crisp cool alpine shadow ambient vs. bold warm golden sunlit faces (brighter readable mountains!)
        vec3 coolShadowSky = mix(uGroundBounce * 0.95, uSkyColor * vec3(0.78, 0.90, 1.12), N.y * 0.5 + 0.5);
        vec3 hemi = coolShadowSky * mix(0.66, 0.88, uRainFactor) * skyAO;
        vec3 direct = uSunColor * (NdotL * 1.24 + pow(NdotL, 3.0) * 0.22) * sunStrength;
        vec3 lit = albedo * (hemi + direct);

        // Subtle warm golden ridge rim glow when sunlight grazes upper peaks!
        float ridgeRim = smoothstep(0.45, 0.92, altNorm) * pow(1.0 - max(dot(N, -viewDir), 0.0), 2.5) * mtnShadow;
        lit += uSunColor * ridgeRim * 0.12 * (1.0 - uRainFactor * 0.9) * (1.0 - uNightFactor);

        // 4. Valley Cloud Ribbon ONLY when Cloud Sea / Rain / Fog is active
        if (uCloudBandIntensity > 0.22) {
          float cloudBeltH = abs(vWorldPos.y - uCloudBandY) / mix(110.0, 200.0, uRainFactor);
          float cloudBelt = exp(-cloudBeltH * cloudBeltH * 2.2);
          if (cloudBelt > 0.02) {
            float cloudNoise = wVNoise(vWorldPos.xz * 0.0018 + vec2(uTime * 0.007, -uTime * 0.004));
            float activeBand = smoothstep(0.22, 0.65, uCloudBandIntensity);
            float cloudRibbon = smoothstep(0.32, 0.78, cloudNoise) * cloudBelt * activeBand * smoothstep(420.0, 1550.0, dist);
            lit = mix(lit, uCloudTopColor, clamp(cloudRibbon * 0.84, 0.0, 0.86));
          }
        }

        // 5. Layered Mountain-Blue Aerial Perspective + Shared Alpine Mist Shader + Sun Scattering
        float mistAmt = computeAlpineMist(
          vWorldPos,
          cameraPosition,
          uFogDensity,
          uMistBaseY,
          uMistBandStrength,
          uTime,
          uRainFactor
        );

        float sunAlign = pow(max(dot(viewDir, sunDir), 0.0), 4.0) * (1.0 - uRainFactor * 0.82) * (1.0 - uNightFactor);
        vec3 mountainBlueHaze = mix(uFogColor, uSkyColor * 0.86, 0.36 * (1.0 - uRainFactor * 0.7));
        vec3 aerialTint = mix(mountainBlueHaze, uSunColor * 0.98, sunAlign * 0.36);

        float farEdgeFade = smoothstep(6800.0, 8450.0, dist);
        float finalFog = clamp(max(mistAmt, farEdgeFade), 0.0, 1.0);

        vec3 finalCol = mix(lit, aerialTint, finalFog);
        gl_FragColor = vec4(finalCol, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}function B1(o,t,e){const n=`wuling-foliage-v7-lightshadow-${e.swayStrength.toFixed(3)}-${e.swayHeightScale.toFixed(2)}-${e.sssStrength.toFixed(3)}`;o.customProgramCacheKey=()=>n,o.onBeforeCompile=i=>{i.uniforms.uTime=t.uTime,i.uniforms.uRainFactor=t.uRainFactor,i.uniforms.uFogFactor=t.uFogFactor,i.uniforms.uSunDir=t.uSunDir,i.uniforms.uSunColor=t.uSunColor,i.uniforms.uMistBaseY=t.uMistBaseY,i.uniforms.uMistBandStrength=t.uMistBandStrength,i.uniforms.uMistColor=t.uMistColor,i.uniforms.uFogDensity=t.uFogDensity,i.uniforms.uSnowAccumulation=t.uSnowAccumulation,i.uniforms.uSnowLineY=t.uSnowLineY;const s=e.swayStrength.toFixed(4),a=(1/Math.max(.25,e.swayHeightScale)).toFixed(4),r=e.sssStrength.toFixed(4);i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         uniform float uRainFactor;
         varying vec3 vFolWorldPos;
         varying vec3 vFolWorldNormal;
         varying float vCrownHeight;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         float tipFactor = clamp(position.y * ${a}, 0.0, 1.0);
         vCrownHeight = tipFactor;
         #ifdef USE_INSTANCING
           vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
         #else
           vec3 instOrigin = vec3(0.0);
         #endif
         float gust = 1.0 + uRainFactor * 0.65;
         float phase = uTime * 1.65 + instOrigin.x * 0.17 + instOrigin.z * 0.13;
         float bend = (sin(phase) + 0.35 * sin(phase * 2.1 + 1.3)) * ${s} * gust * tipFactor * tipFactor;
         transformed.x += bend;
         transformed.z += bend * 0.58;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         #ifdef USE_INSTANCING
           vFolWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
           vFolWorldNormal = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
         #else
           vFolWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
           vFolWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
         #endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         uniform float uRainFactor;
         uniform float uFogFactor;
         uniform vec3 uSunDir;
         uniform vec3 uSunColor;
         uniform float uMistBaseY;
         uniform float uMistBandStrength;
         uniform vec3 uMistColor;
         uniform float uFogDensity;
         uniform float uSnowAccumulation;
         uniform float uSnowLineY;
         varying vec3 vFolWorldPos;
         varying vec3 vFolWorldNormal;
         varying float vCrownHeight;
         ${Rn}
         ${xa}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
         #ifdef DOUBLE_SIDED
           normal = normalize(vNormal);
           nonPerturbedNormal = normal;
         #endif`).replace("#include <color_fragment>",`#include <color_fragment>
         // Soft crown vertical gradient (deeper foliage under-canopy, fresher sunlit tips)
         float crownAO = mix(0.76, 1.08, vCrownHeight);
         float folWet = clamp(uRainFactor * 0.88 + uFogFactor * 0.25, 0.0, 1.0);
         diffuseColor.rgb *= crownAO * mix(vec3(1.0), vec3(0.74, 0.84, 0.80), folWet);

         // Alpine rime & canopy snow on upper crown surfaces (Taiwan Fir / Yushan Juniper winter hoarfrost!)
         float folSnow = 0.0;
         if (uSnowAccumulation > 0.005) {
           float fSnowAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vFolWorldPos.y);
           float fUpMask = smoothstep(0.22, 0.65, normalize(vFolWorldNormal).y);
           float fNoise = wVNoise(vFolWorldPos.xz * 0.35 + vFolWorldPos.y * 0.22);
           folSnow = clamp(fSnowAlt * fUpMask * smoothstep(0.18, 0.85, vCrownHeight + fNoise * 0.36) * uSnowAccumulation, 0.0, 0.88);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.81, 0.89), folSnow);
         }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         roughnessFactor = clamp(mix(0.94, 0.56, clamp(uRainFactor * 0.9 + uFogFactor * 0.2, 0.0, 1.0)), 0.45, 0.98);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
         // Drifting cloud shadow + sculptural 3D crown sun-vs-cool-shadow split!
         vec2 fCloudUv = vFolWorldPos.xz * 0.0021 + vec2(uTime * 0.0085, -uTime * 0.0045);
         float fCloudField = wVNoise(fCloudUv) * 0.68 + wVNoise(fCloudUv * 2.15 + 4.3) * 0.32;
         float fCloudShadow = mix(1.0 - 0.36 * (1.0 - uRainFactor * 0.85), 1.0, smoothstep(0.30, 0.72, fCloudField));

         // Sunlit upper crowns catch warm sunlight while lower/back sides drop into cool alpine forest shadow!
         reflectedLight.directDiffuse *= fCloudShadow * mix(0.68, 1.24, vCrownHeight);
         reflectedLight.indirectDiffuse *= mix(vec3(0.76, 0.88, 1.04), vec3(1.0), vCrownHeight * 0.65);

         // Velvety organic leaves (no waxy plastic sheen under low morning sunlight!)
         float leafSpec = mix(0.06, 0.28, uRainFactor) * fCloudShadow;
         reflectedLight.directSpecular *= leafSpec;
         reflectedLight.indirectSpecular *= leafSpec;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
         vec3 fViewDir = normalize(vFolWorldPos - cameraPosition);
         float backLit = pow(max(dot(fViewDir, normalize(uSunDir)), 0.0), 2.6);
         float sunUp = smoothstep(-0.02, 0.28, uSunDir.y) * (1.0 - uRainFactor * 0.72);
         float sssSnowDamp = 1.0 - clamp(uSnowAccumulation * smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vFolWorldPos.y) * 0.65, 0.0, 0.65);
         totalEmissiveRadiance += diffuseColor.rgb * uSunColor * backLit * sunUp * sssSnowDamp * (${r} * 1.45 * (0.55 + 0.75 * vCrownHeight));`).replace("#include <fog_fragment>",`#ifdef USE_FOG
           // Shared alpine mist matching terrain & distant peaks 1:1
           float fUnified = computeAlpineMist(
             vFolWorldPos,
             cameraPosition,
             uFogDensity,
             uMistBaseY,
             uMistBandStrength,
             uTime,
             uRainFactor
           );
           gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fUnified);
         #endif`)}}function G1(o){const t={uTime:{value:0},uSunDir:{value:new P(.85,.25,-.45)},uRainFactor:{value:0},uFogFactor:{value:0},uMistBaseY:{value:320},uMistBandStrength:{value:.12},uMistColor:{value:new G("#b6cde0")},uFogDensity:{value:18e-5},uSnowAccumulation:{value:0},uSnowLineY:{value:530},uCliffDiff:{value:o.pbrCliffRock.diff},uCliffNor:{value:o.pbrCliffRock.nor},uMossDiff:{value:o.pbrForestMoss.diff},uMossNor:{value:o.pbrForestMoss.nor},uGrassDiff:{value:o.pbrAlpineGrass.diff},uGrassNor:{value:o.pbrAlpineGrass.nor},uPaleScreeDiff:{value:o.pbrPaleScree.diff}},e=new Ot({vertexColors:!0,roughness:.97,metalness:0,flatShading:!1});return e.customProgramCacheKey=()=>"wuling-terrain-v6-lightshadow",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uMistBaseY=t.uMistBaseY,n.uniforms.uMistBandStrength=t.uMistBandStrength,n.uniforms.uMistColor=t.uMistColor,n.uniforms.uFogDensity=t.uFogDensity,n.uniforms.uSnowAccumulation=t.uSnowAccumulation,n.uniforms.uSnowLineY=t.uSnowLineY,n.uniforms.uCliffDiff=t.uCliffDiff,n.uniforms.uCliffNor=t.uCliffNor,n.uniforms.uMossDiff=t.uMossDiff,n.uniforms.uMossNor=t.uMossNor,n.uniforms.uGrassDiff=t.uGrassDiff,n.uniforms.uGrassNor=t.uGrassNor,n.uniforms.uPaleScreeDiff=t.uPaleScreeDiff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
         attribute vec3 aTerrainOcc; // (skyAO, eastHorizonTan, westHorizonTan)
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;
         varying vec3 vTerrainOcc;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vGeoWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vGeoWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
         vTerrainOcc = aTerrainOcc;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         uniform vec3 uSunDir;
         uniform float uRainFactor;
         uniform float uFogFactor;
         uniform float uMistBaseY;
         uniform float uMistBandStrength;
         uniform vec3 uMistColor;
         uniform float uFogDensity;
         uniform float uSnowAccumulation;
         uniform float uSnowLineY;
         uniform sampler2D uCliffDiff;
         uniform sampler2D uCliffNor;
         uniform sampler2D uMossDiff;
         uniform sampler2D uMossNor;
         uniform sampler2D uGrassDiff;
         uniform sampler2D uPaleScreeDiff;
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;
         varying vec3 vTerrainOcc;
         ${Rn}
         ${xa}

         vec3 sampleCliffBiplanar(sampler2D tex, vec3 wp, vec3 wn, float scale) {
           vec2 bw = abs(wn.xz);
           bw = bw * bw;
           bw /= max(bw.x + bw.y, 0.0001);
           return texture2D(tex, wp.zy * scale).rgb * bw.x + texture2D(tex, wp.xy * scale).rgb * bw.y;
         }

         vec3 sampleCliffNormalWorld(sampler2D norTex, vec3 wp, vec3 wn, float scale, float strength) {
           vec2 bw = abs(wn.xz);
           bw = bw * bw;
           bw /= max(bw.x + bw.y, 0.0001);
           vec3 tnx = texture2D(norTex, wp.zy * scale).xyz * 2.0 - 1.0;
           vec3 tnz = texture2D(norTex, wp.xy * scale).xyz * 2.0 - 1.0;
           vec2 sgn = sign(wn.xz);
           vec3 nx = vec3(0.0, tnx.y, tnx.x * sgn.x) * strength;
           vec3 nz = vec3(tnz.x * sgn.y, tnz.y, 0.0) * strength;
           return normalize(wn + nx * bw.x + nz * bw.y);
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         vec3 gWn = normalize(vGeoWorldNormal);
         float gSlope = 1.0 - clamp(gWn.y, 0.0, 1.0);
         float steepMask = smoothstep(0.28, 0.58, gSlope);

         float macroPatch = wVNoise(vGeoWorldPos.xz * 0.018 + vec2(vGeoWorldPos.y * 0.011, 0.0));
         float detailPatch = wVNoise(vGeoWorldPos.xz * 0.115 + vec2(vGeoWorldPos.y * 0.16, -vGeoWorldPos.y * 0.09));

         // 1. Matte Taiwanese Mountain Forest Floor, Moss & High-Altitude Grass
         vec3 mossTex = texture2D(uMossDiff, vGeoWorldPos.xz * 0.085).rgb;
         vec3 grassTex = texture2D(uGrassDiff, vGeoWorldPos.xz * 0.058).rgb;
         float altGrassMix = clamp(smoothstep(390.0, 580.0, vGeoWorldPos.y) * 0.55 + macroPatch * 0.45, 0.0, 1.0);
         vec3 vegSample = mix(mossTex, grassTex, altGrassMix);

         vec3 colForestShade = vec3(0.058, 0.118, 0.052);
         vec3 colSlopeLush   = vec3(0.118, 0.212, 0.084);
         vec3 colRidgeOlive  = vec3(0.208, 0.272, 0.116);
         vec3 vegCol = mix(colForestShade, colSlopeLush, smoothstep(0.14, 0.62, vegSample.g * 1.12 + macroPatch * 0.26));
         vegCol = mix(vegCol, colRidgeOlive, smoothstep(0.52, 0.88, macroPatch + altGrassMix * 0.22) * 0.48);

         vec3 vtxTint = mix(vec3(0.84), vec3(1.16), clamp(diffuseColor.rgb * 1.6, 0.0, 1.0));
         vec3 vegAlbedo = vegCol * vtxTint * (0.86 + 0.28 * detailPatch);

         // 2. Slope-Branched Fractured Taiwan Slate Cliffs & Mossy Ledges
         float finalRockWeight = 0.0;
         if (steepMask > 0.015) {
           vec3 rockTex = sampleCliffBiplanar(uCliffDiff, vGeoWorldPos, gWn, 0.115);
           float strata = 0.5 + 0.5 * sin(vGeoWorldPos.y * 0.65 + detailPatch * 4.2 + macroPatch * 3.0);
           float creviceAO = smoothstep(0.18, 0.72, detailPatch * 0.65 + strata * 0.35);

           vec3 slateDark = vec3(0.105, 0.112, 0.110);
           vec3 slateMid  = vec3(0.245, 0.248, 0.232);
           vec3 rockAlbedo = mix(slateDark, slateMid, clamp(rockTex.g * 1.05, 0.0, 1.0)) * (0.64 + 0.48 * creviceAO);

           float highScree = smoothstep(500.0, 680.0, vGeoWorldPos.y) * smoothstep(0.45, 0.82, macroPatch);
           if (highScree > 0.05) {
             vec3 screeTex = texture2D(uPaleScreeDiff, vGeoWorldPos.xz * 0.075).rgb;
             rockAlbedo = mix(rockAlbedo, mix(vec3(0.32, 0.33, 0.31), vec3(0.50, 0.50, 0.47), screeTex.r), highScree * 0.55);
           }

           float ledgeMoss = smoothstep(0.28, 0.72, macroPatch * 0.62 + (1.0 - gSlope) * 0.58 + detailPatch * 0.18);
           finalRockWeight = clamp(steepMask * (1.0 - ledgeMoss * 0.62) + smoothstep(0.58, 0.80, gSlope) * 0.44, 0.0, 0.94);
           diffuseColor.rgb = mix(vegAlbedo, rockAlbedo, finalRockWeight);
         } else {
           diffuseColor.rgb = vegAlbedo;
         }

         float wetDarken = clamp(uRainFactor * 0.92 + uFogFactor * 0.22, 0.0, 1.0);
         diffuseColor.rgb *= mix(1.0, mix(0.76, 0.56, finalRockWeight), wetDarken);

         // Alpine Winter Snow & Frost Accumulation (leaves steep dark slate cliffs partially exposed!)
         float tSnowMask = 0.0;
         if (uSnowAccumulation > 0.005) {
           float snowLineJitter = (macroPatch - 0.5) * 62.0 + (detailPatch - 0.5) * 26.0;
           float snowAltMask = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vGeoWorldPos.y + snowLineJitter);
           float snowSlopeMask = smoothstep(0.42, 0.78, gWn.y + (detailPatch - 0.5) * 0.14);
           float creviceRime = smoothstep(0.58, 0.88, detailPatch) * smoothstep(0.18, 0.48, gWn.y) * 0.34;
           tSnowMask = clamp(snowAltMask * max(snowSlopeMask, creviceRime) * uSnowAccumulation, 0.0, 0.94);
           vec3 snowBase = mix(vec3(0.68, 0.75, 0.84), vec3(0.80, 0.85, 0.91), detailPatch);
           diffuseColor.rgb = mix(diffuseColor.rgb, snowBase, tSnowMask);
         }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
         vec3 nGeoW = normalize(vGeoWorldNormal);
         float nSlope = 1.0 - clamp(nGeoW.y, 0.0, 1.0);
         float nRockW = smoothstep(0.26, 0.56, nSlope);

         vec3 tny = texture2D(uMossNor, vGeoWorldPos.xz * 0.095).xyz * 2.0 - 1.0;
         vec3 worldN = normalize(nGeoW + vec3(tny.x, 0.0, tny.y) * 0.26);
         if (nRockW > 0.03) {
           vec3 cliffN = sampleCliffNormalWorld(uCliffNor, vGeoWorldPos, nGeoW, 0.12, 1.25);
           worldN = normalize(mix(worldN, cliffN, nRockW));
         }
         normal = normalize((viewMatrix * vec4(worldN, 0.0)).xyz);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         float rWet = clamp(uRainFactor * 0.95 + uFogFactor * 0.18, 0.0, 1.0);
         float rCliff = smoothstep(0.28, 0.58, 1.0 - clamp(vGeoWorldNormal.y, 0.0, 1.0));
         float rBase = clamp(mix(mix(0.98, 0.90, rCliff), mix(0.64, 0.28, rCliff), rWet), 0.24, 0.99);
         if (uSnowAccumulation > 0.005) {
           float rMacro = wVNoise(vGeoWorldPos.xz * 0.018 + vec2(vGeoWorldPos.y * 0.011, 0.0));
           float rAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vGeoWorldPos.y + (rMacro - 0.5) * 62.0);
           float rSlope = smoothstep(0.42, 0.78, normalize(vGeoWorldNormal).y);
           rBase = mix(rBase, 0.83, clamp(rAlt * rSlope * uSnowAccumulation, 0.0, 0.95));
         }
         roughnessFactor = rBase;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
         // 1. REAL-TIME HORIZON-MAPPED MOUNTAIN SELF-SHADOWING (Surrounding ridges cast crisp dynamic valley shadows!)
         vec3 lsSun = normalize(uSunDir);
         float sunHoriz = lsSun.x >= 0.0 ? vTerrainOcc.y : vTerrainOcc.z;
         float sunTan = lsSun.y / max(abs(lsSun.x), 0.22);
         float mtnShadow = smoothstep(sunHoriz - 0.14, sunHoriz + 0.18, sunTan);
         // Soften mountain self-shadow smoothly in overcast rain/fog
         mtnShadow = mix(mtnShadow, 1.0, clamp(uRainFactor * 0.85 + uFogFactor * 0.75, 0.0, 0.92));

         // 2. REAL-TIME DRIFTING CLOUD SHADOWS (Sunbeams & cool cloud shadows gliding across mountain slopes!)
         vec2 cloudUv = vGeoWorldPos.xz * 0.0021 + vec2(uTime * 0.0085, -uTime * 0.0045);
         float cloudField = wVNoise(cloudUv) * 0.68 + wVNoise(cloudUv * 2.15 + 4.3) * 0.32;
         float cloudCoverAmt = mix(0.32, 0.52, clamp(uMistBandStrength, 0.0, 1.0)) * (1.0 - uRainFactor * 0.85);
         float cloudShadow = mix(1.0 - cloudCoverAmt, 1.0, smoothstep(0.30, 0.72, cloudField));

         float directVis = mtnShadow * cloudShadow;
         // 3. PHYSICAL VALLEY CREVICE AMBIENT OCCLUSION + COOL SHADOW TINTING
         float skyAO = clamp(vTerrainOcc.x, 0.38, 1.0);
         reflectedLight.directDiffuse *= directVis;
         // Deepen cool sky shadow contrast while keeping warm sunlit faces rich and sculptural
         reflectedLight.indirectDiffuse *= skyAO * mix(vec3(0.84, 0.92, 1.08), vec3(1.0), directVis);

         // Kill unnatural dielectric Fresnel glare on matte alpine grass & moss under low 06:00 sun
         float sRock = smoothstep(0.30, 0.62, 1.0 - clamp(vGeoWorldNormal.y, 0.0, 1.0));
         float specAtten = clamp(mix(0.05, 0.34, sRock) + uRainFactor * mix(0.16, 0.56, sRock), 0.04, 0.90) * directVis;
         reflectedLight.directSpecular *= specAtten;
         reflectedLight.indirectSpecular *= specAtten * skyAO;

         // Delicate snow crystal glint when sunlit snow is visible
         if (uSnowAccumulation > 0.05 && directVis > 0.2) {
           float sAltG = smoothstep(uSnowLineY - 60.0, uSnowLineY + 105.0, vGeoWorldPos.y);
           float sSlopeG = smoothstep(0.45, 0.80, normalize(vGeoWorldNormal).y);
           float glint = smoothstep(0.92, 0.99, wHash21(floor(vGeoWorldPos.xz * 7.5)));
           reflectedLight.directSpecular += vec3(0.92, 0.96, 1.0) * glint * sAltG * sSlopeG * uSnowAccumulation * directVis * 0.24;
         }`).replace("#include <fog_fragment>",`#ifdef USE_FOG
           float unifiedFog = computeAlpineMist(
             vGeoWorldPos,
             cameraPosition,
             uFogDensity,
             uMistBaseY,
             uMistBandStrength,
             uTime,
             uRainFactor
           );
           gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, unifiedFog);
         #endif`)},{material:e,uniforms:t}}function H1(){const o={uTime:{value:0},uSunDir:{value:new P(.4,.6,-.6)},uSunColor:{value:new G("#ffe4be")},uSkyColor:{value:new G("#6ca2d4")},uFogColor:{value:new G("#b8cee0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0}};return{material:new sn({transparent:!0,depthWrite:!1,side:Ne,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:o,vertexShader:`
      attribute vec3 aStreamData; // (downSlope, fluxNorm, endFade)

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying vec3 vStreamData;

      void main() {
        vUv = uv;
        vStreamData = aStreamData;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uMistBaseY;
      uniform float uMistBandStrength;
      uniform float uRainFactor;

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying vec3 vStreamData;

      ${Rn}
      ${xa}

      // Multi-octave organic creek wave height (finite-differenced for accurate directional normals!)
      float waveField(vec2 p) {
        float w1 = wVNoise(p);
        float w2 = wVNoise(p * 2.13 + vec2(4.7, -2.3));
        float w3 = wVNoise(p * 4.45 + vec2(-3.1, 6.9));
        return w1 * 0.56 + w2 * 0.29 + w3 * 0.15;
      }

      // Dual-phase flow advection (seamless triangle-wave blend, zero stretched streaks!)
      float flowWaveHeight(float u, float v, float flowSpeed, float t) {
        float cycle = 0.55 + flowSpeed * 0.12;
        float p0 = fract(t * cycle);
        float p1 = fract(t * cycle + 0.5);
        float blend = abs(p0 * 2.0 - 1.0);

        vec2 uvA = vec2(u * 3.1, v * 0.28 - p0 * flowSpeed * 0.95);
        vec2 uvB = vec2(u * 3.1 + 1.37, v * 0.28 - p1 * flowSpeed * 0.95 + 3.4);
        return mix(waveField(uvA), waveField(uvB), blend);
      }

      // Crisp sunlit water caustic interference shimmer for shallow clear beds
      float causticPattern(vec2 p, float t) {
        float a = wVNoise(p * 3.2 + vec2(t * 0.55, -t * 1.15));
        float b = wVNoise(p * 3.7 + vec2(-t * 0.72 + 5.1, -t * 1.38));
        float net = 1.0 - abs(a - b) * 2.1;
        return pow(clamp(net, 0.0, 1.0), 4.2);
      }

      // Subtle concentric raindrop impact rings on calmer creek pools
      float rainRings(vec2 wp, float t) {
        vec2 p = wp * 1.25;
        vec2 cell = floor(p);
        vec2 local = fract(p) - 0.5;
        float rnd = wHash21(cell);
        float phase = fract(t * (1.25 + rnd * 0.5) + rnd * 6.28);
        vec2 c = (vec2(wHash21(cell + 13.7), wHash21(cell + 29.3)) - 0.5) * 0.42;
        float d = length(local - c);
        return sin((d - phase * 0.44) * 32.0) * exp(-d * 9.0) * (1.0 - phase) * smoothstep(0.0, 0.08, phase);
      }

      void main() {
        float downSlope = vStreamData.x;
        float fluxNorm = vStreamData.y;
        float endFade = vStreamData.z;

        // Soft organic feathered banks (u = 0 left, 0.5 center, 1.0 right) -> zero blocky edges!
        float edgeWave = (wVNoise(vec2(vUv.y * 0.28, 2.7)) - 0.5) * 0.14;
        float u = clamp(vUv.x + edgeWave, 0.0, 1.0);
        float edgeDist = min(u, 1.0 - u);
        float bankMask = smoothstep(0.0, 0.22, u) * smoothstep(1.0, 0.78, u);
        float shapeAlpha = bankMask * endFade;
        if (shapeAlpha < 0.015) discard;

        // Local creek depth profile (0 at mossy bank -> ~1.6m in deep gorge channel)
        float shallowT = smoothstep(0.0, 0.48, edgeDist);
        float waterDepth = shallowT * (0.48 + 0.95 * fluxNorm);

        float speed = mix(2.0, 5.8, smoothstep(0.05, 0.55, downSlope)) * (1.0 + uRainFactor * 0.28);

        // True finite-difference normal from dual-phase flowing wave height field!
        float epsU = 0.032;
        float epsV = 0.14;
        float hC = flowWaveHeight(u, vUv.y, speed, uTime);
        float hU = flowWaveHeight(u + epsU, vUv.y, speed, uTime);
        float hV = flowWaveHeight(u, vUv.y + epsV, speed, uTime);

        float rainRip = (uRainFactor > 0.04 && downSlope < 0.26)
          ? rainRings(vWorldPos.xz, uTime) * uRainFactor * (1.0 - smoothstep(0.14, 0.26, downSlope))
          : 0.0;

        float waveAmp = mix(0.68, 1.35, smoothstep(0.06, 0.5, downSlope));
        float dU = (hU - hC) * waveAmp + rainRip * 0.16;
        float dV = (hV - hC) * waveAmp + rainRip * 0.16;

        // Construct world-aligned tangent frame from stream normal & view-safe reference
        vec3 N = normalize(vNormal);
        vec3 sideAxis = normalize(cross(N, abs(N.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0)));
        vec3 fwdAxis = normalize(cross(sideAxis, N));
        vec3 pN = normalize(N - sideAxis * dU * 1.45 - fwdAxis * dV * 1.45);
        // Subtle world-space ripple detail for distance sparkles (avoids flat mirror bands)
        float fineN = wVNoise(vWorldPos.xz * 2.4 + vec2(0.0, -uTime * 1.8)) - 0.5;
        pN = normalize(pN + vec3(fineN * 0.08, 0.0, -fineN * 0.08));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 sunDir = normalize(uSunDir);
        float ndv = clamp(dot(pN, viewDir), 0.0, 1.0);
        // Physical dielectric water Schlick Fresnel (IOR = 1.33 -> F0 = 0.02)
        float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);

        // Two-lobe sun specular: sharp glittering wavelets + gentle sheen
        vec3 halfVec = normalize(sunDir + viewDir);
        float ndh = max(dot(pN, halfVec), 0.0);
        float specTight = pow(ndh, 190.0) * 1.9;
        float specBroad = pow(ndh, 28.0) * 0.18;

        float lightLevel = clamp(uSunDir.y * 1.45 + 0.42, 0.16, 1.0);

        // Submerged rocky pebble riverbed with mild refractive UV warp!
        vec2 bedUv = vec2(u * 6.5, vUv.y * 0.48) + vec2(dU, dV) * 0.18;
        float cobbleA = wVNoise(bedUv);
        float cobbleB = wVNoise(bedUv * 2.7 + vec2(9.2, -3.4));
        float pebbleTone = cobbleA * 0.65 + cobbleB * 0.35;
        vec3 wetBedCol = mix(vec3(0.09, 0.12, 0.11), vec3(0.24, 0.28, 0.26), pebbleTone) * lightLevel;

        // Animated sunlit caustics flickering on shallow pebbles
        float caust = causticPattern(bedUv * 0.62, uTime) * smoothstep(0.02, 0.22, edgeDist) * (1.0 - smoothstep(0.35, 0.9, downSlope));
        wetBedCol += uSunColor * caust * 0.22 * lightLevel * (1.0 - uRainFactor * 0.65);

        // Beer-Lambert optical absorption (red attenuates fastest -> luminous Taiwan jade-teal alpine water!)
        vec3 transmittance = exp(-waterDepth * vec3(2.85, 0.98, 0.84));
        vec3 deepScatter = vec3(0.025, 0.14, 0.17) * lightLevel;
        vec3 underWaterCol = mix(deepScatter, wetBedCol, transmittance);

        // Sky & horizon Fresnel reflection (muted naturally on overcast rain days)
        vec3 reflDir = reflect(-viewDir, pN);
        float upT = clamp(reflDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 envRefl = mix(uFogColor * 0.68, uSkyColor * (0.58 + 0.42 * lightLevel), upT);
        float reflMix = clamp(fresnel * mix(0.85, 0.62, uRainFactor), 0.02, 0.72);
        vec3 waterCol = mix(underWaterCol, envRefl, reflMix);

        // Delicate organic foam: bank eddies, turbulent rock rapids & silky waterfall curtains!
        float foamNoise = flowWaveHeight(u * 1.9 + 2.3, vUv.y * 1.35, speed * 1.15, uTime);
        float bankFoam = (1.0 - smoothstep(0.08, 0.30, edgeDist)) * smoothstep(0.50, 0.82, foamNoise + hC * 0.22) * 0.42;
        float rapidStreaks = smoothstep(0.10, 0.42, downSlope) * smoothstep(0.46, 0.78, hC * 0.6 + foamNoise * 0.5) * 0.62;
        float cascadeVeil = smoothstep(0.32, 0.74, downSlope) * (0.34 + 0.50 * smoothstep(0.24, 0.72, foamNoise));
        float totalFoam = clamp(bankFoam + rapidStreaks + cascadeVeil, 0.0, 0.84);

        vec3 foamLit = mix(uFogColor * 0.74, vec3(0.82, 0.88, 0.90) * (0.70 + 0.30 * lightLevel), lightLevel);
        vec3 finalCol = mix(waterCol, foamLit, totalFoam);
        finalCol += uSunColor * (specTight + specBroad) * (1.0 - totalFoam * 0.65) * lightLevel * (1.0 - uRainFactor * 0.58);

        // Translucent natural alpha: crystal-clear shallow rims feather into mossy stones!
        float baseAlpha = mix(0.46, 0.92, clamp(1.0 - (transmittance.r * 0.55) + reflMix * 0.35, 0.0, 1.0));
        float alpha = clamp(max(baseAlpha, totalFoam * 0.92) * shapeAlpha, 0.0, 0.94);

        // Shared alpine mist matching terrain, peaks & foliage
        float mistAmt = computeAlpineMist(
          vWorldPos,
          cameraPosition,
          uFogDensity,
          uMistBaseY,
          uMistBandStrength,
          uTime,
          uRainFactor
        );
        finalCol = mix(finalCol, uFogColor, clamp(mistAmt, 0.0, 0.92));

        gl_FragColor = vec4(finalCol, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}function W1(o){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSkyColor:{value:new G("#7ca6c8")},uSunDir:{value:new P(.4,.5,-.6)},uSunColor:{value:new G("#fff2dc")},uHeadlightPos:{value:new P},uHeadlightDir:{value:new P(0,0,-1)},uHeadlightOn:{value:0},uAsphaltMicro:{value:o.pbrAsphalt.diff},uSnowAccumulation:{value:0},uSnowLineY:{value:530},uFrostRoughnessBoost:{value:0},uReflMap:{value:o.roadColor},uReflTextureMatrix:{value:new re},uReflStrength:{value:0},uReflPlaneOrigin:{value:new P},uReflPlaneNormal:{value:new P(0,1,0)},uReflTexelSize:{value:new Bt(.0015625,.002777777777777778)}},e=new Ot({map:o.roadColor,roughnessMap:o.roadRoughness,bumpMap:o.roadBump,bumpScale:.032,roughness:.9,metalness:.02});return e.customProgramCacheKey=()=>"wuling-wet-asphalt-v8-lagarde-singlelane",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uSkyColor=t.uSkyColor,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uSunColor=t.uSunColor,n.uniforms.uHeadlightPos=t.uHeadlightPos,n.uniforms.uHeadlightDir=t.uHeadlightDir,n.uniforms.uHeadlightOn=t.uHeadlightOn,n.uniforms.uAsphaltMicro=t.uAsphaltMicro,n.uniforms.uSnowAccumulation=t.uSnowAccumulation,n.uniforms.uSnowLineY=t.uSnowLineY,n.uniforms.uFrostRoughnessBoost=t.uFrostRoughnessBoost,n.uniforms.uReflMap=t.uReflMap,n.uniforms.uReflTextureMatrix=t.uReflTextureMatrix,n.uniforms.uReflStrength=t.uReflStrength,n.uniforms.uReflPlaneOrigin=t.uReflPlaneOrigin,n.uniforms.uReflPlaneNormal=t.uReflPlaneNormal,n.uniforms.uReflTexelSize=t.uReflTexelSize,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
         attribute float aLaneLat;
         attribute float aTunnelCover;
         attribute float aSingleLane;
         uniform mat4 uReflTextureMatrix;
         varying vec3 vRoadWorldPos;
         varying vec3 vRoadWorldNormal;
         varying float vLaneLat;
         varying float vTunnelCover;
         varying float vSingleLane;
         varying vec4 vReflUv;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vec4 roadWp4 = modelMatrix * vec4(transformed, 1.0);
         vRoadWorldPos = roadWp4.xyz;
         vRoadWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
         vLaneLat = aLaneLat;
         vTunnelCover = aTunnelCover;
         vSingleLane = aSingleLane;
         vReflUv = uReflTextureMatrix * roadWp4;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         uniform float uRainFactor;
         uniform float uFogFactor;
         uniform vec3 uSkyColor;
         uniform vec3 uSunDir;
         uniform vec3 uSunColor;
         uniform vec3 uHeadlightPos;
         uniform vec3 uHeadlightDir;
         uniform float uHeadlightOn;
         uniform sampler2D uAsphaltMicro;
         uniform float uSnowAccumulation;
         uniform float uSnowLineY;
         uniform float uFrostRoughnessBoost;
         uniform sampler2D uReflMap;
         uniform float uReflStrength;
         uniform vec3 uReflPlaneOrigin;
         uniform vec3 uReflPlaneNormal;
         uniform vec2 uReflTexelSize;
         varying vec3 vRoadWorldPos;
         varying vec3 vRoadWorldNormal;
         varying float vLaneLat;
         varying float vTunnelCover;
         varying float vSingleLane;
         varying vec4 vReflUv;
         ${Rn}

         float puddleRipplesFast(vec2 wp, float t) {
           vec2 p = wp * 1.45;
           vec2 cell = floor(p);
           vec2 local = fract(p) - 0.5;
           float rnd = wHash21(cell);
           float phase = fract(t * (1.15 + rnd * 0.45) + rnd * 6.28);
           vec2 center = (vec2(wHash21(cell + 17.3), wHash21(cell + 43.1)) - 0.5) * 0.44;
           float d = length(local - center);
           return sin((d - phase * 0.42) * 34.0) * exp(-d * 8.5) * (1.0 - phase) * smoothstep(0.0, 0.08, phase);
         }

         float computePuddleMask(vec2 wp, float laneLat, float rainF) {
           if (rainF <= 0.02) return 0.0;
           float nLarge = wVNoise(wp * 0.095 + vec2(3.1, -4.7));
           float nMed = wVNoise(wp * 0.27 + vec2(-8.2, 5.4));
           float rutBias = (1.0 - smoothstep(0.32, 0.96, abs(abs(laneLat) - 1.75))) * 0.24;
           float pool = nLarge * 0.62 + nMed * 0.38 + rutBias;
           // Realistic scattered rain puddles (~15-25% coverage mostly in tire ruts, not a flooded lake!)
           return smoothstep(0.56, 0.84, pool) * rainF;
         }

         // Lagarde (2013) roughness-attenuated Schlick Fresnel for dielectric water film (IOR 1.33 -> F0 = 0.02)
         float lagardeWaterFresnel(float ndv, float rough) {
           const float F0 = 0.02;
           float fMax = max(1.0 - rough, F0);
           float t = 1.0 - clamp(ndv, 0.0, 1.0);
           float t2 = t * t;
           return F0 + (fMax - F0) * (t2 * t2 * t);
         }`).replace("#include <map_fragment>",`#ifdef USE_MAP
           vec4 sampledDiffuseColor = texture2D( map, vMapUv );
           // Smoothly remove baked double-yellow centerline along narrow single-lane mountain sections!
           if (vSingleLane > 0.02) {
             float centerMask = 1.0 - smoothstep(0.032, 0.072, abs(vMapUv.x - 0.5));
             vec3 cleanPatch = texture2D( map, vec2(0.28, vMapUv.y) ).rgb;
             sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, cleanPatch, centerMask * smoothstep(0.05, 0.65, vSingleLane));
           }
           diffuseColor *= sampledDiffuseColor;
         #endif`).replace("#include <color_fragment>",`#include <color_fragment>
         // Crisp CC0 weathered aggregate tarmac grain over road markings
         vec3 microGrain = texture2D(uAsphaltMicro, vRoadWorldPos.xz * 0.17).rgb;
         float grainLuma = dot(microGrain, vec3(0.333));
         diffuseColor.rgb *= mix(0.86, 1.14, grainLuma);

         float roadWet = clamp(uRainFactor * 0.98 + uFogFactor * 0.20, 0.0, 1.0);
         float puddleMask = computePuddleMask(vRoadWorldPos.xz, vLaneLat, uRainFactor);

         if (roadWet > 0.01) {
           // Porosity-driven subsurface darkening (Lagarde / Jensen): water fills air pores -> higher internal absorption
           // Crevices (low grainLuma) darken more (0.46) than dense quartz aggregate grains (0.64)
           float porosity = 1.0 - smoothstep(0.18, 0.82, grainLuma);
           float wetDarken = mix(0.64, 0.46, porosity);
           diffuseColor.rgb *= mix(1.0, wetDarken, roadWet);
           diffuseColor.rgb *= mix(1.0, 0.82, puddleMask);
           if (uReflStrength <= 0.01) {
             vec3 viewDirW = normalize(cameraPosition - vRoadWorldPos);
             float ndvF = clamp(dot(normalize(vRoadWorldNormal), viewDirW), 0.0, 1.0);
             float roughF = mix(0.54, 0.14, puddleMask);
             float fresnelF = lagardeWaterFresnel(ndvF, roughF);
             float rip = puddleMask > 0.05 ? puddleRipplesFast(vRoadWorldPos.xz, uTime) : 0.0;
             vec3 skyRefl = uSkyColor * (0.20 + 0.10 * clamp(rip * 1.6 + 0.5, 0.0, 1.0));
             diffuseColor.rgb = mix(diffuseColor.rgb, skyRefl, clamp(fresnelF * (roadWet * 0.24 + puddleMask * 0.22), 0.0, 0.18));
           }
         }

         // Snow-rimmed alpine tarmac: keep dual wheel ruts dark & damp around ±1.85m while frosting shoulders & centerline!
         if (uSnowAccumulation > 0.005) {
           float rSnowAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoadWorldPos.y);
           float rNoise = wVNoise(vRoadWorldPos.xz * 0.26 + vec2(7.3, -2.1));
           float absLat = abs(vLaneLat);
           float inWheelRut = 1.0 - smoothstep(0.45, 0.90, abs(absLat - 1.85));
           float shoulderFrost = smoothstep(2.65, 3.65, absLat);
           float centerFrost = (1.0 - smoothstep(0.18, 0.85, absLat)) * smoothstep(0.32, 0.78, rNoise) * 0.72;
           float turnoutEdgeFrost = smoothstep(4.2, 6.8, absLat) * 0.55;
           float snowMask = clamp((shoulderFrost * 0.92 + centerFrost + turnoutEdgeFrost + rNoise * 0.18) * (1.0 - inWheelRut * 0.92), 0.0, 0.92);
           snowMask *= rSnowAlt * uSnowAccumulation;
           diffuseColor.rgb *= mix(1.0, 0.76, inWheelRut * rSnowAlt * uSnowAccumulation);
           vec3 frostSnow = mix(vec3(0.64, 0.72, 0.80), vec3(0.75, 0.82, 0.89), rNoise);
           diffuseColor.rgb = mix(diffuseColor.rgb, frostSnow, snowMask);
         }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         float rWet2 = clamp(uRainFactor + uFogFactor * 0.18, 0.0, 1.0);
         float pMask2 = computePuddleMask(vRoadWorldPos.xz, vLaneLat, uRainFactor);
         // Dual-zone roughness: damp coarse tarmac stays ~0.52 (breaks harsh glare); scattered puddles dip to ~0.10
         float roadRough = clamp(mix(max(roughnessFactor, 0.86), mix(0.52, 0.10, pMask2), rWet2), 0.10, 0.96);
         if (uSnowAccumulation > 0.005 || uFrostRoughnessBoost > 0.005) {
           float rfAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoadWorldPos.y);
           float rfShoulder = smoothstep(2.55, 3.6, abs(vLaneLat));
           float rfMask = clamp(rfShoulder * rfAlt * uSnowAccumulation, 0.0, 1.0);
           float icyRut = clamp((1.0 - rfShoulder) * uFrostRoughnessBoost * rfAlt, 0.0, 0.65);
           roadRough = mix(roadRough, 0.86, rfMask);
           roadRough = mix(roadRough, 0.38, icyRut);
         }
         roughnessFactor = roadRough;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
         // Standing water fills micro-crevices: flatten underlying aggregate bump inside puddles
         float pMaskN = computePuddleMask(vRoadWorldPos.xz, vLaneLat, uRainFactor);
         if (pMaskN > 0.01) {
           normal = normalize(mix(normal, nonPerturbedNormal, pMaskN * 0.78));
         }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
         // Drifting overhead cloud shadows gliding naturally across the mountain highway!
         vec2 rCloudUv = vRoadWorldPos.xz * 0.0021 + vec2(uTime * 0.0085, -uTime * 0.0045);
         float rCloudField = wVNoise(rCloudUv) * 0.68 + wVNoise(rCloudUv * 2.15 + 4.3) * 0.32;
         float rCloudShadow = mix(1.0 - 0.34 * (1.0 - uRainFactor * 0.85), 1.0, smoothstep(0.30, 0.72, rCloudField));
         reflectedLight.directDiffuse *= rCloudShadow;
         reflectedLight.indirectDiffuse *= mix(vec3(0.86, 0.93, 1.06), vec3(1.0), rCloudShadow);

         // Overcast rain diffuses the solar disk: gate direct specular tightly so dry & wet asphalt stay glare-free
         float directSpecGate = mix(0.16, 0.28, uRainFactor) * rCloudShadow;
         float indirectSpecGate = mix(0.16, 0.36, uRainFactor) * rCloudShadow;
         reflectedLight.directSpecular *= directSpecGate;
         reflectedLight.indirectSpecular *= indirectSpecGate;

         // Suppress harsh directional sunlight shadow stripes inside enclosed tunnels & half-open snow sheds!
         if (vTunnelCover > 0.01) {
           float cov = clamp(vTunnelCover, 0.0, 1.0);
           reflectedLight.directDiffuse *= (1.0 - cov);
           reflectedLight.directSpecular *= (1.0 - cov);
           vec3 tunnelBounce = diffuseColor.rgb * mix(vec3(0.46, 0.44, 0.40), vec3(0.32, 0.30, 0.27), cov);
           reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, max(reflectedLight.indirectDiffuse, tunnelBounce), cov);
         }

         // PHYSICALLY-BASED PLANAR WET REFLECTION (Lagarde roughness-attenuated Fresnel, F0=0.02 + 9-tap mip blur!)
         if (uReflStrength > 0.01 && vReflUv.w > 0.05) {
           float pMaskR = computePuddleMask(vRoadWorldPos.xz, vLaneLat, uRainFactor);
           float camDistR = length(cameraPosition - vRoadWorldPos);
           float planeDev = abs(dot(vRoadWorldPos - uReflPlaneOrigin, uReflPlaneNormal));
           float distFade = 1.0 - smoothstep(70.0, 195.0, camDistR);
           float planeFade = 1.0 - smoothstep(1.2, 5.2, planeDev);

           vec2 projUv = vReflUv.xy / max(vReflUv.w, 0.0001);
           float ripC = puddleRipplesFast(vRoadWorldPos.xz, uTime);
           float ripX = puddleRipplesFast(vRoadWorldPos.xz + vec2(0.08, 0.0), uTime) - ripC;
           float ripZ = puddleRipplesFast(vRoadWorldPos.xz + vec2(0.0, 0.08), uTime) - ripC;
           float grainPert = (dot(texture2D(uAsphaltMicro, vRoadWorldPos.xz * 0.22).rgb, vec3(0.333)) - 0.5);

           // Smoothly rippled inside puddles; blurred & macro-perturbed on coarse damp asphalt
           float waterRoughR = mix(0.52, 0.10, pMaskR);
           float roughAmt = clamp((waterRoughR - 0.10) / 0.42, 0.0, 1.0);
           vec2 jitter = vec2(ripX, ripZ) * (0.048 * mix(0.45, 1.0, pMaskR)) + vec2(grainPert, -grainPert * 0.72) * (0.022 * roughAmt);
           vec2 uv0 = clamp(projUv + jitter, vec2(0.002), vec2(0.998));

           vec3 rCenter = texture2D(uReflMap, uv0).rgb;
           vec3 planarCol = rCenter;
           if (roughAmt > 0.12) {
             // Roughness-scaled 9-tap radial Gaussian kernel (emulates mip-level filtering on damp asphalt)
             vec2 b = uReflTexelSize * (1.8 + 4.2 * roughAmt * roughAmt);
             vec2 d = b * vec2(0.78, 0.92);
             planarCol =
               rCenter * 0.24 +
               texture2D(uReflMap, clamp(uv0 + vec2(b.x, 0.0), vec2(0.002), vec2(0.998))).rgb * 0.12 +
               texture2D(uReflMap, clamp(uv0 - vec2(b.x, 0.0), vec2(0.002), vec2(0.998))).rgb * 0.12 +
               texture2D(uReflMap, clamp(uv0 + vec2(0.0, b.y * 1.25), vec2(0.002), vec2(0.998))).rgb * 0.12 +
               texture2D(uReflMap, clamp(uv0 - vec2(0.0, b.y * 1.25), vec2(0.002), vec2(0.998))).rgb * 0.12 +
               texture2D(uReflMap, clamp(uv0 + d, vec2(0.002), vec2(0.998))).rgb * 0.07 +
               texture2D(uReflMap, clamp(uv0 - d, vec2(0.002), vec2(0.998))).rgb * 0.07 +
               texture2D(uReflMap, clamp(uv0 + vec2(d.x, -d.y), vec2(0.002), vec2(0.998))).rgb * 0.07 +
               texture2D(uReflMap, clamp(uv0 + vec2(-d.x, d.y), vec2(0.002), vec2(0.998))).rgb * 0.07;
           }
           // Soft HDR knee rolloff so overcast sky & bright headlights never blow out into chrome sheets
           float reflLuma = max(planarCol.r, max(planarCol.g, planarCol.b));
           planarCol *= 1.0 / (1.0 + reflLuma * 0.32);

           vec3 viewDirR = normalize(cameraPosition - vRoadWorldPos);
           float ndv = clamp(dot(normalize(vRoadWorldNormal), viewDirR), 0.0, 1.0);
           float fresnelR = lagardeWaterFresnel(ndv, waterRoughR);
           float filmMask = mix(0.42, 0.78, pMaskR);
           float snowMaskSuppress = uSnowAccumulation > 0.01
             ? clamp(smoothstep(2.65, 3.65, abs(vLaneLat)) * smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoadWorldPos.y) * uSnowAccumulation, 0.0, 0.85)
             : 0.0;
           float reflWeight = clamp(uReflStrength * fresnelR * filmMask * distFade * planeFade * (1.0 - snowMaskSuppress), 0.0, 0.42);

           vec3 fallbackSky = uSkyColor * (0.20 + 0.14 * fresnelR);
           float fallbackW = clamp(uReflStrength * fresnelR * filmMask * (1.0 - distFade * planeFade) * (1.0 - snowMaskSuppress), 0.0, 0.16);

           // Energy-conserving dielectric blend: light reflected by water film is subtracted from transmitted diffuse
           float diffuseAtten = 1.0 - reflWeight * 0.88;
           reflectedLight.directDiffuse *= diffuseAtten;
           reflectedLight.indirectDiffuse *= diffuseAtten;
           reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, planarCol, reflWeight);
           reflectedLight.indirectSpecular += fallbackSky * fallbackW;
         }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
         // Subtle, realistic wet-road headlight streak ONLY when actually raining (never blows out dry crests!)
         if (uHeadlightOn > 0.5 && uRainFactor > 0.08) {
           vec3 toFrag = vRoadWorldPos - uHeadlightPos;
           float fwdDist = dot(toFrag, uHeadlightDir);
           if (fwdDist > 3.0 && fwdDist < 54.0) {
             vec3 perpVec = toFrag - uHeadlightDir * fwdDist;
             float latDist = length(perpVec.xz);
             float coneWidth = 1.5 + fwdDist * 0.12;
             float beam = exp(-(latDist * latDist) / (coneWidth * coneWidth)) * smoothstep(54.0, 8.0, fwdDist) * smoothstep(2.5, 8.0, fwdDist);
             float wetGlint = 0.45 + 0.55 * wVNoise(vRoadWorldPos.xz * 0.22);
             totalEmissiveRadiance += vec3(1.0, 0.92, 0.75) * beam * wetGlint * uRainFactor * 0.09;
           }
         }`)},{material:e,uniforms:t}}function V1(o){const{material:t,uniforms:e}=W1(o),{material:n,uniforms:i}=G1(o),{material:s,uniforms:a}=O1(),{material:r,uniforms:c}=H1(),l={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSunDir:{value:new P(.4,.6,-.6)},uSunColor:{value:new G("#fff4df")},uMistBaseY:{value:360},uMistBandStrength:{value:.45},uMistColor:{value:new G("#9ab2c2")},uFogDensity:{value:8e-4},uSnowAccumulation:{value:0},uSnowLineY:{value:530}},h=[],d=[],p=xe=>(h.push(xe),xe),u=xe=>(d.push(xe),xe),m=u(new Ot({map:o.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),v=u(new Ot({color:new G("#a4a8a4"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new Bt(.45,.45),roughnessMap:o.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:Ne})),g=u(new Ot({color:new G("#a89e89"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new Bt(.45,.45),roughnessMap:o.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:Ne})),f=u(new Ot({map:o.tunnelLiner,roughness:.84,metalness:.04,side:Ne})),M=u(new Ot({color:new G("#9ea59d"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new Bt(.85,.85),roughnessMap:o.pbrConcreteMoss.rough,roughness:.92,metalness:.02,side:Ne})),w=u(new Ot({color:"#282e32",roughness:.55,metalness:.5})),x=u(new Ot({color:"#fff5dc",emissive:"#ffda8c",emissiveIntensity:3.2,roughness:.2})),b=u(new Ot({color:"#d2f4e2",emissive:"#34d399",emissiveIntensity:1.5,roughness:.25})),_=u(new Ot({map:o.tunnelClearanceSign,emissiveMap:o.tunnelClearanceSign,emissive:"#ffe082",emissiveIntensity:.28,roughness:.42})),E=u(new Ot({color:"#c2cacf",roughness:.36,metalness:.64,side:Ne})),T=u(new Ot({color:"#70787e",roughness:.6,metalness:.5})),S=u(new Ot({color:"#f59e1d",emissive:"#ffaa1e",emissiveIntensity:.25,roughness:.25,metalness:.15})),y=(xe,en)=>u(new Ot({map:xe.diff,normalMap:xe.nor,normalScale:new Bt(1,1),roughnessMap:xe.rough,color:new G(en),roughness:.94,metalness:0})),C=y(o.pbrCypressBark,"#9c8372"),N=y(o.pbrHinokiBark,"#a68d76"),k=y(o.pbrPineBark,"#8f7562"),X=y(o.pbrHardwoodBark,"#9a9086"),L=y(o.pbrCypressBark,"#524438"),z=(xe,en,qe,Ye,Wt,ee="#ffffff")=>{const ce=u(new Ot({map:xe,color:new G(ee),vertexColors:!0,alphaTest:en,side:Ne,roughness:.9,metalness:0}));return B1(ce,l,{swayStrength:qe,swayHeightScale:Ye,sssStrength:Wt}),ce},ot=z(o.cypressScaleAlpha,.36,.14,14,.18),W=z(o.firBoughAlpha,.36,.13,12,.18),at=z(o.firBoughAlpha,.36,.12,14,.16,"#dbe8dc"),et=z(o.pineNeedleTuftAlpha,.34,.15,11,.2),$=z(o.broadleafCanopyAlpha,.36,.16,9.5,.22),pt=z(o.broadleafCanopyAlpha,.36,.18,8.5,.24,"#e2ebd2"),yt=z(o.mapleLeafAlpha,.36,.17,9,.24),V=z(o.beechGoldenLeafAlpha,.36,.16,9.5,.24),K=z(o.rhododendronBloomAlpha,.36,.1,2.4,.2),st=z(o.fernFrondAlpha,.34,.12,1.8,.28),H=z(o.giantAroidLeafAlpha,.34,.11,1.6,.24),tt=z(o.yushanCaneMatAlpha,.32,.18,1.4,.28),U=z(o.miscanthusPlumeAlpha,.3,.22,1.9,.3),ct=z(o.alpineWildflowerAlpha,.34,.12,1.4,.22),_t=z(o.cypressScaleAlpha,.36,.08,2.2,.18,"#dce6d4"),Pt={redCypress:{id:"redCypress",trunkGeo:p(X1()),trunkMat:C,foliageGeo:p(q1()),foliageMat:ot,castShadow:!0,useFoliageTint:!0},hinokiCypress:{id:"hinokiCypress",trunkGeo:p(Y1()),trunkMat:N,foliageGeo:p($1()),foliageMat:ot,castShadow:!0,useFoliageTint:!0},taiwanFir:{id:"taiwanFir",trunkGeo:p(Z1()),trunkMat:N,foliageGeo:p(J1()),foliageMat:W,castShadow:!0,useFoliageTint:!0},taiwanHemlock:{id:"taiwanHemlock",trunkGeo:p(K1()),trunkMat:k,foliageGeo:p(j1()),foliageMat:W,castShadow:!0,useFoliageTint:!0},taiwanPine:{id:"taiwanPine",trunkGeo:p(Q1()),trunkMat:k,foliageGeo:p(tx()),foliageMat:et,castShadow:!0,useFoliageTint:!0},taiwanSpruce:{id:"taiwanSpruce",trunkGeo:p(ex()),trunkMat:N,foliageGeo:p(nx()),foliageMat:at,castShadow:!0,useFoliageTint:!0},redMaple:{id:"redMaple",trunkGeo:p(rr(5,.24)),trunkMat:X,foliageGeo:p(Xo(4.4,5.4)),foliageMat:yt,castShadow:!1,useFoliageTint:!0},taiwanBeech:{id:"taiwanBeech",trunkGeo:p(rr(5.6,.28)),trunkMat:X,foliageGeo:p(Xo(4.9,6.2)),foliageMat:V,castShadow:!1,useFoliageTint:!0},alpineOak:{id:"alpineOak",trunkGeo:p(rr(5.8,.34)),trunkMat:X,foliageGeo:p(Xo(5.2,6.4)),foliageMat:$,castShadow:!0,useFoliageTint:!0},taiwanAlder:{id:"taiwanAlder",trunkGeo:p(ix()),trunkMat:X,foliageGeo:p(Xo(3.8,5.8)),foliageMat:pt,castShadow:!1,useFoliageTint:!0},treeFern:{id:"treeFern",trunkGeo:p(sx()),trunkMat:L,foliageGeo:p(ox()),foliageMat:st,castShadow:!1,useFoliageTint:!0},yushanJuniper:{id:"yushanJuniper",trunkGeo:null,trunkMat:null,foliageGeo:p(ax()),foliageMat:_t,castShadow:!1,useFoliageTint:!0},alpineRhododendron:{id:"alpineRhododendron",trunkGeo:null,trunkMat:null,foliageGeo:p(rx()),foliageMat:K,castShadow:!1,useFoliageTint:!0},ravineFern:{id:"ravineFern",trunkGeo:null,trunkMat:null,foliageGeo:p(lx()),foliageMat:st,castShadow:!1,useFoliageTint:!0},giantAroid:{id:"giantAroid",trunkGeo:null,trunkMat:null,foliageGeo:p(cx()),foliageMat:H,castShadow:!1,useFoliageTint:!0},yushanCane:{id:"yushanCane",trunkGeo:null,trunkMat:null,foliageGeo:p(lr(1.75,1.32)),foliageMat:tt,castShadow:!1,useFoliageTint:!0},alpineMiscanthus:{id:"alpineMiscanthus",trunkGeo:null,trunkMat:null,foliageGeo:p(lr(1.85,1.88)),foliageMat:U,castShadow:!1,useFoliageTint:!0},alpineWildflower:{id:"alpineWildflower",trunkGeo:null,trunkMat:null,foliageGeo:p(lr(1.25,1.02)),foliageMat:ct,castShadow:!1,useFoliageTint:!0}},Ct=p(hx()),I=u(new Ot({vertexColors:!0,map:o.pbrPaleScree.diff,normalMap:o.pbrPaleScree.nor,normalScale:new Bt(.85,.85),roughness:.9,metalness:.05,flatShading:!0})),Zt=p(ux()),Mt=u(new Ot({vertexColors:!0,map:o.pbrCliffRock.diff,roughness:.36,metalness:.12,flatShading:!1})),xt=p(dx()),ut=u(new Ot({vertexColors:!0,roughness:.84,metalness:.12})),rt=p(new Oe(18,16)),vt=u(new yn({map:o.mistWispAlpha,color:new G("#dfebf2"),transparent:!0,opacity:.42,depthWrite:!1,side:Ne})),D=p(new Rt(.16,.045,.18)),A=u(new Ot({color:"#f4b420",emissive:"#ffaa14",emissiveIntensity:.15,roughness:.3,metalness:.2})),nt=u(new Ot({color:"#eef2f0",emissive:"#e6f2ff",emissiveIntensity:.12,roughness:.3,metalness:.2})),Q=u(new Ot({map:o.chevronRight,emissiveMap:o.chevronRight,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),wt=u(new Ot({map:o.chevronLeft,emissiveMap:o.chevronLeft,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),gt=u(new Ot({map:o.goreChevron,emissiveMap:o.goreChevron,emissive:"#ffd044",emissiveIntensity:.14,roughness:.4,metalness:.1})),Y=u(new Ot({color:"#8c9498",roughness:.55,metalness:.55})),F=u(new Ot({color:"#e65d1e",emissive:"#ff7226",emissiveIntensity:.1,roughness:.4})),q=u(new Ot({color:"#e85f1c",roughness:.45,metalness:.12})),ft=u(new Ot({color:"#c8d4dc",roughness:.08,metalness:.92})),B=u(new Ot({color:new G("#d8dad2"),map:o.shotcreteGrid,normalMap:o.shotcreteGridNormal,normalScale:new Bt(1.45,1.45),roughnessMap:o.shotcreteGridRoughness,roughness:.94,metalness:.02,side:Ne,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),dt=u(new Ot({map:o.rockfallNet,alphaTest:.22,roughness:.36,metalness:.72,side:Ne})),bt=u(new Ot({color:new G("#747e86"),roughness:.48,metalness:.68})),Nt=u(new Ot({color:new G("#9aa4ac"),roughness:.34,metalness:.82})),It=u(new Ot({color:new G("#a89f8b"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new Bt(.45,.45),roughnessMap:o.pbrConcreteMoss.rough,roughness:.9,metalness:.02,emissive:new G("#6a604a"),emissiveIntensity:.14,side:Ne})),Gt=u(new Ot({map:o.snowShedHazardStripe,emissiveMap:o.snowShedHazardStripe,emissive:new G("#ffd044"),emissiveIntensity:.14,roughness:.4,metalness:.08})),Yt=u(new Ot({map:o.snowChainSign,emissiveMap:o.snowChainSign,emissive:"#ffd260",emissiveIntensity:.08,roughness:.4,metalness:.1})),le=u(new Ot({map:o.singleLaneSign,emissiveMap:o.singleLaneSign,emissive:"#ffd044",emissiveIntensity:.1,transparent:!0,alphaTest:.15,roughness:.42,metalness:.1,side:Ne})),J=p(fx()),zt=u(new Ot({color:new G("#4d555c"),roughness:.42,metalness:.72})),St=p(px()),Lt=u(new Ot({color:new G("#fff2d4"),emissive:new G("#ffbe60"),emissiveIntensity:.15,roughness:.2,metalness:0})),Xt=new Oe(11.8,11.8);Xt.rotateX(-Math.PI*.5),Xt.translate(-2.2,.085,0);const qt=p(Xt),ie=u(new yn({map:o.lightGlow,color:new G("#ffc46b"),transparent:!0,opacity:0,blending:Un,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),ke=p(mx()),Ge=u(new yn({map:o.lightGlow,color:new G("#ffd38c"),transparent:!0,opacity:0,blending:Un,depthWrite:!1,side:Ne})),we={uSnowAccumulation:{value:0},uSnowLineY:{value:530}},Ze=u(new Ot({color:new G("#868d89"),map:o.pbrConcreteMoss.diff,roughness:.9,metalness:.02,side:Ne}));Ze.customProgramCacheKey=()=>"wuling-snow-roof-cap-v1",Ze.onBeforeCompile=xe=>{xe.uniforms.uSnowAccumulation=we.uSnowAccumulation,xe.uniforms.uSnowLineY=we.uSnowLineY,xe.vertexShader=xe.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCapWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCapWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),xe.fragmentShader=xe.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnowAccumulation;
uniform float uSnowLineY;
varying vec3 vCapWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
         if (uSnowAccumulation > 0.01) {
           float capAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vCapWorldPos.y);
           float capAmt = clamp(capAlt * uSnowAccumulation * 0.95, 0.0, 0.94);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.83, 0.90), capAmt);
         }`)};const rn=u(new Ot({color:new G("#c2c4be"),map:o.pbrConcreteMoss.diff,roughness:.9,metalness:.02,side:Ne})),Yn=u(new Ot({color:new G("#8e6442"),map:o.pbrHinokiBark.diff,roughness:.85,metalness:.02})),Pn=u(new Ot({color:new G("#273b44"),roughness:.56,metalness:.32,side:Ne}));Pn.customProgramCacheKey=()=>"wuling-lodge-roof-snow-v1",Pn.onBeforeCompile=xe=>{xe.uniforms.uSnowAccumulation=we.uSnowAccumulation,xe.uniforms.uSnowLineY=we.uSnowLineY,xe.vertexShader=xe.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoofWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vRoofWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),xe.fragmentShader=xe.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnowAccumulation;
uniform float uSnowLineY;
varying vec3 vRoofWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
         if (uSnowAccumulation > 0.01) {
           float rAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoofWorldPos.y);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.83, 0.90), clamp(rAlt * uSnowAccumulation * 0.9, 0.0, 0.9));
         }`)};const ln=u(new Ot({color:new G("#34424c"),emissive:new G("#ffc470"),emissiveIntensity:.14,roughness:.25,metalness:.2})),zn=u(new Ot({color:new G("#343c42"),roughness:.44,metalness:.65})),On=u(new Ot({color:new G("#e8edf0"),roughness:.72,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),$n=[C,N,k,X,L];return{roadMaterial:t,wetAsphaltUniforms:e,roadStencilMaterial:m,terrainMaterial:n,terrainUniforms:i,distantMountainMaterial:s,distantMountainUniforms:a,concreteCurbMaterial:v,bridgeConcreteMaterial:g,tunnelLinerMaterial:f,tunnelPortalMaterial:M,tunnelLightFixtureMaterial:w,tunnelLightEmissiveMaterial:x,tunnelMarkerMaterial:b,tunnelClearanceMaterial:_,guardrailSteelMaterial:E,guardrailPostMaterial:T,guardrailDiscMaterial:S,streamMaterial:r,streamUniforms:c,floraCatalog:Pt,boulderGeometry:Ct,boulderMaterial:I,riverBoulderGeometry:Zt,riverBoulderMaterial:Mt,cabinGeometry:xt,cabinMaterial:ut,waterfallSprayGeometry:rt,waterfallSprayMaterial:vt,catEyeAmberMaterial:A,catEyeWhiteMaterial:nt,catEyeGeometry:D,chevronRightMaterial:Q,chevronLeftMaterial:wt,goreChevronMaterial:gt,signPostMaterial:Y,delineatorMaterial:F,mirrorHoodMaterial:q,mirrorGlassMaterial:ft,shotcreteGridMaterial:B,rockfallNetMaterial:dt,rockfallPostMaterial:bt,rockfallCableMaterial:Nt,snowShedInnerMaterial:It,snowShedHazardMaterial:Gt,snowChainSignMaterial:Yt,singleLaneSignMaterial:le,streetLampBodyGeometry:J,streetLampBodyMaterial:zt,streetLampBulbGeometry:St,streetLampBulbMaterial:Lt,streetLampPoolGeometry:qt,streetLampPoolMaterial:ie,streetLampHaloGeometry:ke,streetLampHaloMaterial:Ge,snowShedRoofCapMaterial:Ze,washedAggregateMaterial:rn,cypressTimberMaterial:Yn,lodgeRoofMaterial:Pn,lodgeWindowMaterial:ln,overlookDarkMetalMaterial:zn,turnoutGuideStripeMaterial:On,snowRoofUniforms:we,foliageUniforms:l,setReflectorGlow:(xe,en,qe)=>{const Ye=Math.max(xe,en*.65,qe*.52);A.emissiveIntensity=.14+Ye*2.5,nt.emissiveIntensity=.12+Ye*2,S.emissiveIntensity=.22+Ye*2.2,Q.emissiveIntensity=.08+Ye*.78,wt.emissiveIntensity=.08+Ye*.78,gt.emissiveIntensity=.14+Ye*.9,F.emissiveIntensity=.08+Ye*.9,Yt.emissiveIntensity=.08+Ye*.55,le.emissiveIntensity=.08+Ye*.72,Gt.emissiveIntensity=.14+Ye*.85;const Wt=Math.max(xe,Math.max(0,(en-.25)/.75)*.85,Math.max(0,(qe-.3)/.7)*.78);Lt.emissiveIntensity=.08+Wt*4.2,ie.opacity=Wt*.26,Ge.opacity=Wt*(.28+en*.28+qe*.18),It.emissiveIntensity=.04+(1-xe)*.14,It.roughness=.84-qe*.26,ln.emissiveIntensity=.12+Math.max(xe*2.2,en*.9,qe*.65),M.roughness=.92-qe*.36,I.roughness=.9-qe*.44;for(const ee of $n)ee.roughness=.94-qe*.34},dispose:()=>{t.dispose(),n.dispose(),s.dispose(),r.dispose();for(const xe of h)xe.dispose();for(const xe of d)xe.dispose()}}}function bn(o){let t=0;const e=o.map(c=>{const l=c.index?c.toNonIndexed():c.clone();if(!l.attributes.uv){const h=l.attributes.position.count;l.setAttribute("uv",new ae(new Float32Array(h*2),2))}return l.computeVertexNormals(),t+=l.attributes.position.count,c.dispose(),l}),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*2);let a=0;for(const c of e){const l=c.attributes.position,h=c.attributes.normal,d=c.attributes.uv;for(let p=0;p<l.count;p++){const u=(a+p)*3,m=(a+p)*2;n[u]=l.getX(p),n[u+1]=l.getY(p),n[u+2]=l.getZ(p),i[u]=h.getX(p),i[u+1]=h.getY(p),i[u+2]=h.getZ(p),s[m]=d.getX(p),s[m+1]=d.getY(p)}a+=l.count,c.dispose()}const r=new Le;return r.setAttribute("position",new ae(n,3)),r.setAttribute("normal",new ae(i,3)),r.setAttribute("uv",new ae(s,2)),r}function El(o){let t=0;const e=o.map(({geo:l,color:h})=>{const d=l.index?l.toNonIndexed():l.clone();return t+=d.attributes.position.count,l.dispose(),{g:d,color:h}}),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t*2);let r=0;for(const{g:l,color:h}of e){l.computeVertexNormals();const d=l.attributes.position,p=l.attributes.normal,u=l.attributes.uv;for(let m=0;m<d.count;m++){const v=(r+m)*3,g=(r+m)*2,f=d.getY(m),M=p.getY(m);n[v]=d.getX(m),n[v+1]=f,n[v+2]=d.getZ(m),i[v]=p.getX(m),i[v+1]=M,i[v+2]=p.getZ(m),u&&(a[g]=u.getX(m),a[g+1]=u.getY(m));const w=.84+Math.max(0,M)*.16+Math.min(.14,Math.max(0,f*.012));s[v]=Math.min(1,h.r*w),s[v+1]=Math.min(1,h.g*w),s[v+2]=Math.min(1,h.b*w)}r+=d.count,l.dispose()}const c=new Le;return c.setAttribute("position",new ae(n,3)),c.setAttribute("normal",new ae(i,3)),c.setAttribute("color",new ae(s,3)),c.setAttribute("uv",new ae(a,2)),c}function Tn(o,t,e,n=.56,i=.44){const s=bn(o),a=s.attributes.position,r=s.attributes.normal,c=new Float32Array(a.count*3),l=1/Math.max(.5,e);for(let h=0;h<a.count;h++){const d=a.getX(h),p=a.getY(h),u=a.getZ(h),m=d,v=(p-t)*.85,g=u;let f=m,M=v+e*i,w=g;const x=Math.hypot(f,M,w)||1;f/=x,M/=x,w/=x,r.setXYZ(h,f,M,w);const b=Math.min(1,Math.hypot(m,v,g)*l),_=Math.min(1,Math.max(0,(p-(t-e*.9))/(e*1.85))),E=Math.min(1.06,n+(1-n)*(b*.55+_*.45));c[h*3]=E,c[h*3+1]=E,c[h*3+2]=E}return s.setAttribute("color",new ae(c,3)),s}function _n(o,t,e,n,i,s,a){const r=i*1.16,c=s*1.12;for(let l=0;l<2;l++){const h=new Oe(r,c);h.rotateX(l===0?.22:-.22),h.rotateY(a+l*1.57),h.translate(t,e,n),o.push(h)}}function X1(){const o=[],t=new ve(.55,1.15,10.5,6);t.translate(0,3.6,0),o.push(t);const e=new ve(.2,.55,8.2,5);return e.rotateZ(.03),e.translate(.12,12.2,.04),o.push(e),bn(o)}function q1(){const o=[];return[{x:0,y:7.6,z:0,w:6.8,h:5.4},{x:2.3,y:9.2,z:1.5,w:5.4,h:4.5},{x:-2.2,y:9.6,z:1.2,w:5.4,h:4.5},{x:.2,y:11.4,z:-2.2,w:5.4,h:4.5},{x:.1,y:14.8,z:.1,w:5.8,h:5}].forEach((e,n)=>_n(o,e.x,e.y,e.z,e.w,e.h,n*1.17)),Tn(o,11,6.2,.54,.48)}function Y1(){const o=new ve(.1,.36,11.5,5);return o.translate(0,4.4,0),bn([o])}function $1(){const o=[];return[{x:0,y:4.4,z:0,w:5.8,h:5},{x:1.2,y:6,z:.8,w:4.5,h:4.2},{x:-1.1,y:6.4,z:-.8,w:4.5,h:4.2},{x:0,y:8.8,z:0,w:4.4,h:4.4},{x:0,y:12.2,z:0,w:3.1,h:3.6}].forEach((e,n)=>_n(o,e.x,e.y,e.z,e.w,e.h,n*.93)),Tn(o,8,5.2,.54,.5)}function Z1(){const o=new ve(.08,.3,10.2,5);return o.translate(0,3.8,0),bn([o])}function J1(){const o=[];return[{x:0,y:3.8,z:0,w:5.6,h:4.4},{x:1.2,y:5.4,z:-.9,w:4.2,h:3.8},{x:-1.2,y:5.8,z:.9,w:4.2,h:3.8},{x:0,y:8.2,z:0,w:4.2,h:3.8},{x:0,y:10.8,z:0,w:2.9,h:3.2}].forEach((e,n)=>_n(o,e.x,e.y,e.z,e.w,e.h,n*1.29)),Tn(o,7.2,4.6,.54,.48)}function K1(){const o=[],t=new ve(.24,.44,5.4,6);t.rotateZ(.16),t.translate(.32,1.6,0),o.push(t);const e=new ve(.14,.24,4.8,6);return e.rotateZ(-.14),e.rotateX(.08),e.translate(.55,6.2,.2),o.push(e),bn(o)}function j1(){const o=[];return[{x:1.9,y:6.2,z:.9,w:4.6,h:3.4},{x:-1.5,y:7,z:1.3,w:4.4,h:3.4},{x:.3,y:7.4,z:-1.8,w:4.6,h:3.4},{x:.4,y:8.8,z:.2,w:5.4,h:3.8}].forEach((e,n)=>_n(o,e.x,e.y,e.z,e.w,e.h,n*1.41)),Tn(o,7.4,4.2,.56,.52)}function Q1(){const o=[],t=new ve(.22,.38,6,6);t.rotateZ(-.13),t.translate(-.28,2,0),o.push(t);const e=new ve(.1,.22,4.8,6);return e.rotateZ(.2),e.translate(-.1,6.8,.1),o.push(e),bn(o)}function tx(){const o=[];return[{x:1.7,y:6.8,z:1.2,w:4.4,h:3.4},{x:-1.8,y:7.4,z:.7,w:4.4,h:3.4},{x:.2,y:8.2,z:-1.7,w:4.4,h:3.4},{x:.1,y:9.4,z:.1,w:5,h:3.8}].forEach((e,n)=>_n(o,e.x,e.y,e.z,e.w,e.h,n*1.07)),Tn(o,8,4,.58,.5)}function ex(){const o=new ve(.06,.28,12.2,6);return o.translate(0,4.8,0),bn([o])}function nx(){const o=[];return[{x:0,y:3.2,z:0,w:4.4,h:4},{x:.8,y:5.6,z:.5,w:3.8,h:3.6},{x:-.7,y:6,z:-.6,w:3.8,h:3.6},{x:0,y:8.6,z:0,w:3.4,h:3.4},{x:0,y:11,z:0,w:2.6,h:3},{x:0,y:13,z:0,w:1.9,h:2.6}].forEach((e,n)=>_n(o,e.x,e.y,e.z,e.w,e.h,n*.87)),Tn(o,7.6,4.8,.54,.48)}function rr(o,t){const e=[],n=o*.72,i=new ve(t*.48,t,n,6);i.translate(0,n*.5-1.1,0),e.push(i);for(let s=0;s<3;s++){const a=s/3*Math.PI*2+.5,r=new ve(t*.22,t*.44,n*.56,5);r.translate(0,n*.28,0),r.rotateX(.58),r.rotateY(a),r.translate(0,n*.62-.5,0),e.push(r)}return bn(e)}function ix(){const o=[];for(let t=0;t<2;t++){const e=new ve(.08,.17,6.2,5);e.rotateZ(t===0?.08:-.1),e.translate(t===0?.22:-.24,2.1,0),o.push(e)}return bn(o)}function Xo(o,t){const e=[],n=t*.78,i=o*1.28;return[{x:0,y:n,z:0,w:i,h:i*.92},{x:i*.34,y:n-.85,z:i*.22,w:i*.86,h:i*.8},{x:-i*.34,y:n-.8,z:-i*.2,w:i*.86,h:i*.8},{x:-.1,y:n+1.35,z:.1,w:i*.84,h:i*.78}].forEach((a,r)=>_n(e,a.x,a.y,a.z,a.w,a.h,r*1.13)),Tn(e,n+.1,i*.68,.56,.46)}function sx(){const o=new ve(.13,.24,4.4,6);return o.rotateZ(.06),o.translate(.1,1.4,0),bn([o])}function ox(){const o=[];return _n(o,.2,3.65,0,4.2,2.35,.2),_n(o,.2,4.05,0,3.6,2,1.3),Tn(o,3.7,2.2,.62,.55)}function ax(){const o=[];return _n(o,0,1.15,0,3.25,2.45,.2),_n(o,.85,.9,.45,2.55,1.95,1.25),Tn(o,1,1.9,.58,.5)}function rx(){const o=[];return _n(o,0,1.35,0,3.55,2.85,.15),_n(o,.9,1.08,.5,2.75,2.3,1.1),Tn(o,1.2,2.05,.58,.48)}function lx(){const o=[];for(let t=0;t<2;t++){const e=new Oe(2.35,1.75);e.translate(0,.74,0),e.rotateX(.16),e.rotateY(t*1.57+.2),o.push(e)}return Tn(o,.75,1.35,.66,.65)}function cx(){const o=[];for(let t=0;t<2;t++){const e=new Oe(2.25,1.95);e.translate(0,.84,0),e.rotateX(.14),e.rotateY(t*1.57+.4),o.push(e)}return Tn(o,.85,1.35,.62,.6)}function lr(o,t){const e=[],n=o*1.24,i=t*1.1;for(let s=0;s<2;s++){const a=new Oe(n,i,1,1);a.translate(0,i*.46,0),a.rotateY(s*1.57+.18),e.push(a)}return Tn(e,i*.45,Math.max(n,i)*.62,.68,.85)}function hx(){const o=[],t=new da(1,1);t.scale(1.28,.76,1.05);const e=t.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),s=e.getY(n),a=e.getZ(n),r=.85+.3*Math.sin(i*5.2+a*3.8+s*4.1);e.setXYZ(n,i*r,s*(.9+.16*Math.cos(i*4)),a*r)}return t.computeVertexNormals(),o.push({geo:t,color:new G("#8e918c")}),El(o)}function ux(){const o=[],t=new fa(1,1);return t.scale(1.25,.56,1.04),o.push({geo:t,color:new G("#3a4246")}),El(o)}function dx(){const o=[],t=new G("#8c7450"),e=new G("#52422d"),n=new G("#28443c"),i=new G("#6b706d"),s=new Rt(8.6,2.6,6.2);s.translate(0,-.5,0),o.push({geo:s,color:i});const a=new Rt(8.2,3.1,5.8);a.translate(0,2.2,0),o.push({geo:a,color:t});const r=new Rt(9.2,.24,3.8);r.rotateX(.32),r.translate(0,4.2,-1.65),o.push({geo:r,color:n});const c=new Rt(9.2,.24,3.8);c.rotateX(-.32),c.translate(0,4.2,1.65),o.push({geo:c,color:n});const l=new Rt(1.2,2.1,.15);l.translate(-1.4,1.75,2.95),o.push({geo:l,color:e});for(const h of[1.2,2.8]){const d=new Rt(1.05,.88,.14);d.translate(h,2.3,2.95),o.push({geo:d,color:new G("#263238")})}return El(o)}function fx(){const o=[],t=new ve(.16,.21,.65,7);t.translate(0,.24,0),o.push(t);const e=new ve(.062,.102,6,8);e.translate(0,3.3,0),o.push(e);const n=new Gh([new P(0,5.75,0),new P(-.35,6.38,0),new P(-1.12,6.66,0),new P(-2.05,6.72,0)]),i=new Ml(n,10,.048,6,!1);o.push(i);const s=new Rt(.66,.11,.28);return s.translate(-2.12,6.7,0),o.push(s),bn(o)}function px(){const o=new Rt(.52,.055,.21);return o.translate(-2.12,6.625,0),bn([o])}function mx(){const o=new Oe(2.6,2.6);o.translate(-2.12,6.45,0);const t=new Oe(2.6,2.6);return t.rotateY(Math.PI*.5),t.translate(-2.12,6.45,0),bn([o,t])}class gx{root=new de;network;assets;tileManager;distantLOD;textures;quality;roadChunks=new Map;junctionVisuals=new Map;lastStreamX=Number.NaN;lastStreamZ=Number.NaN;lastStreamGraphVer=-1;lastTileMountVersion=-1;lastSnowSignsVisible=!1;cloudSeaMesh;cloudSeaMaterial;cloudSeaUniforms;valleyMistMesh=null;valleyMistMat;valleyMistUniforms;valleyMistSeeds=[];forestMistMesh=null;forestMistMat;forestMistUniforms;forestMistSeeds=[];mistStrataMesh;mistStrataMat;mistStrataUniforms;rainSystem;snowSystem;tunnelLightNear;tunnelLightAhead;streetLampLightA;streetLampLightB;planarReflRT=null;reflVirtualCamera=new pn;reflTextureMatrix=new re;reflPlane=new fi;reflPlanePoint=new P;reflPlaneNormal=new P(0,1,0);reflCamPos=new P;reflView=new P;reflTarget=new P;reflLookAt=new P;reflRotMat=new re;reflClipPlane=new De;reflQ=new De;reflSize=new Bt;reflViewport=new De;tmpMat=new re;tmpQuat=new $e;tmpPos=new P;tmpScale=new P;yAxis=new P(0,1,0);constructor(t,e,n){this.textures=e,this.quality=n,this.network=new jc(t),this.assets=V1(e),this.tileManager=new z1(t,this.network,this.assets,n),this.root.add(this.tileManager.root),this.distantLOD=new b1(this.network.tectonic,this.assets.distantMountainMaterial,this.tileManager.getCoverageRadiusMeters()),this.root.add(this.distantLOD.root);const{mesh:i,material:s,uniforms:a}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=s,this.cloudSeaUniforms=a,this.root.add(this.cloudSeaMesh);const r=ah(1);this.valleyMistMat=r.material,this.valleyMistUniforms=r.uniforms;const c=ah(1.35);this.forestMistMat=c.material,this.forestMistUniforms=c.uniforms;const l=S1();this.mistStrataMat=l.material,this.mistStrataUniforms=l.uniforms;const h=new Oe(6200,6200,40,40);h.rotateX(-Math.PI*.5),this.mistStrataMesh=new ht(h,this.mistStrataMat),this.mistStrataMesh.renderOrder=3,this.root.add(this.mistStrataMesh),this.rebuildMistSystems(n.cloudPuffs);const d=n.id==="low"?1400:n.id==="ultra"?3600:2600;this.rainSystem=Cv(d),this.root.add(this.rainSystem.mesh),this.snowSystem=Hc(n.snowFlakes),this.root.add(this.snowSystem.mesh),this.tunnelLightNear=new Ws(16767126,0,56,1.18),this.tunnelLightAhead=new Ws(16767126,0,64,1.18),this.streetLampLightA=new Ws(16763256,0,44,1.5),this.streetLampLightB=new Ws(16763256,0,44,1.5),this.streetLampLightA.visible=!1,this.streetLampLightB.visible=!1,this.root.add(this.tunnelLightNear,this.tunnelLightAhead,this.streetLampLightA,this.streetLampLightB);const p=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(p),this.distantLOD.update(p,!0),this.updateStreaming(this.network.rootEdgeId,0,p,!0)}resetSeed(t){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.network=new jc(t),this.lastStreamX=Number.NaN,this.lastStreamZ=Number.NaN,this.lastStreamGraphVer=-1,this.lastTileMountVersion=-1,this.tileManager.resetWorld(t,this.network),this.distantLOD.setTectonicField(this.network.tectonic);const e=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(e),this.distantLOD.update(e,!0),this.updateStreaming(this.network.rootEdgeId,0,e,!0)}teleportPrime(t,e,n){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.primeAround(n),this.distantLOD.update(n,!0),this.updateStreaming(t,e,n,!0)}setQuality(t,e,n,i){const s=t.cloudPuffs!==this.quality.cloudPuffs,a=t.snowFlakes!==this.quality.snowFlakes,r=t.snowShedShadows!==this.quality.snowShedShadows;this.quality=t,s&&this.rebuildMistSystems(t.cloudPuffs),a&&(this.root.remove(this.snowSystem.mesh),this.snowSystem.dispose(),this.snowSystem=Hc(t.snowFlakes),this.root.add(this.snowSystem.mesh)),r&&this.clearAllRoadChunks(),this.tileManager.setQuality(t,i),this.distantLOD.setInnerClearRadius(this.tileManager.getCoverageRadiusMeters()),this.distantLOD.update(i,!0),this.updateStreaming(e,n,i,!0)}updateStreaming(t,e,n,i=!1){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.updateStreaming(n,i),this.tileManager.updateTileLOD(n),this.distantLOD.update(n,!1);const s=this.tileManager.getTileMountVersion();if(s!==this.lastTileMountVersion){this.lastTileMountVersion=s;const p=(u,m)=>this.tileManager.sampleExactHeight(u,m);for(const u of this.roadChunks.values())if(u.needsSlopeRefresh()){const m=this.network.edges.get(u.edgeId);m&&u.refreshSlopeProtections(m,this.assets,this.network.tectonic,p)}}const a=this.network.getGraphVersion();if(!i&&a===this.lastStreamGraphVer){const p=n.x-this.lastStreamX,u=n.z-this.lastStreamZ;if(p*p+u*u<576)return}this.lastStreamX=n.x,this.lastStreamZ=n.z,this.lastStreamGraphVer=a;const r=this.quality.id==="ultra"?620:this.quality.id==="low"?380:460,c=r+140,l=r*r,h=c*c;for(const[p,u]of this.roadChunks.entries()){const m=u.centerPos.x-n.x,v=u.centerPos.z-n.z;m*m+v*v>h&&(this.root.remove(u.group),u.dispose(),this.roadChunks.delete(p))}const d=this.network.sample(t,0);for(const p of this.network.edges.values()){if(n.x<p.minX-r||n.x>p.maxX+r||n.z<p.minZ-r||n.z>p.maxZ+r)continue;const u=Math.floor(p.minS/Js),m=Math.ceil(p.length/Js)-1;for(let v=u;v<=m;v++){const g=`${p.id}:${v}`;if(this.roadChunks.has(g))continue;const f=Math.min(p.length,Math.max(p.minS,(v+.5)*Js));p.sample(f,d);const M=d.position.x-n.x,w=d.position.z-n.z;if(M*M+w*w<=l){const x=new T1(p,v,this.assets,this.textures,this.network.tectonic,this.quality.snowShedShadows,(b,_)=>this.tileManager.sampleExactHeight(b,_));x.setSnowSignsVisible(this.lastSnowSignsVisible),this.roadChunks.set(g,x),this.root.add(x.group)}}}for(const[p,u]of this.junctionVisuals.entries()){const m=this.network.getJunction(p);(!m||(m.x-n.x)**2+(m.z-n.z)**2>h)&&(this.disposeJunctionVisual(u),this.junctionVisuals.delete(p))}for(const p of this.network.junctions.values())if(!(!p.expanded||this.junctionVisuals.has(p.id))&&(p.x-n.x)**2+(p.z-n.z)**2<=l){const u=this.buildJunctionVisual(p);u&&(this.junctionVisuals.set(p.id,u),this.root.add(u.group))}}buildJunctionVisual(t){if(t.parentEdgeId===null||t.leftEdgeId===null||t.rightEdgeId===null)return null;const e=this.network.edges.get(t.parentEdgeId),n=this.network.edges.get(t.leftEdgeId),i=this.network.edges.get(t.rightEdgeId);if(!e||!n||!i)return null;const s=new de,a=[],r=[],c=Math.max(20,e.length-64),l=e.sample(c);if(l.tunnelFactor<.1){const E=new de;E.position.copy(l.position);const T=new re().makeBasis(l.right,l.up,l.tangent.clone().negate());E.quaternion.setFromRotationMatrix(T);const S=l.halfWidth+1.1,y=new ve(.14,.17,7.8,8),C=new Rt(S*2+.6,.28,.28),N=new Rt(6.6,1.88,.14);a.push(y,C,N);const k=new ht(y,this.assets.signPostMaterial);k.position.set(-S,3.4,0);const X=new ht(y,this.assets.signPostMaterial);X.position.set(S,3.4,0);const L=new ht(C,this.assets.signPostMaterial);L.position.set(0,6.55,0);const z=this.textures.getForkGantryTexture(t.name,n.route.code,n.destinationName,i.route.code,i.destinationName),ot=new Ot({map:z,emissiveMap:z,emissive:new G("#d8f8e8"),emissiveIntensity:.28,roughness:.42});r.push(ot);const W=new ht(N,ot);W.position.set(0,6.55,.18),E.add(k,X,L,W),s.add(E)}const h=n.sample(36),d=i.sample(36),p=h.position.clone().lerp(d.position,.5),u=h.tangent.clone().add(d.tangent).normalize(),m=new P().crossVectors(u,new P(0,1,0)).normalize(),v=new P().crossVectors(m,u).normalize(),g=new de;g.position.copy(p),g.quaternion.setFromRotationMatrix(new re().makeBasis(m,v,u.clone().negate()));const f=new ve(.55,.95,.44,6),M=new ve(.055,.06,2.25,8),w=new Rt(.98,.98,.08);a.push(f,M,w);const x=new ht(f,this.assets.concreteCurbMaterial);x.position.set(0,.12,0);const b=new ht(M,this.assets.signPostMaterial);b.position.set(0,1.1,-.05);const _=new ht(w,this.assets.goreChevronMaterial);return _.position.set(0,1.98,.02),g.add(x,b,_),s.add(g),{junctionId:t.id,group:s,geometries:a,materials:r}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,s,a,r,c,l,h,d,p,u=0){const m=Z(Math.max(r,u),0,1),v=s.rainFactor*(1-m*.92),g=s.snowFactor*(1-m*.92);this.assets.setReflectorGlow(Math.max(s.nightFactor,r*.85),s.fogFactor,v);const f=r>.02;if(this.tunnelLightNear.visible=f,this.tunnelLightAhead.visible=f,f){const pt=this.network.sample(c,l+5),yt=this.network.sample(c,l+28);this.tunnelLightNear.position.copy(pt.position).addScaledVector(pt.up,5.1),this.tunnelLightAhead.position.copy(yt.position).addScaledVector(yt.up,5.1),this.tunnelLightNear.intensity=r*36,this.tunnelLightAhead.intensity=r*30}const M=Math.max(s.nightFactor,Math.max(0,(s.fogFactor-.25)/.75)*.85,Math.max(0,(s.rainFactor-.3)/.7)*.78),w=this.network.getEdge(c),x=[this.streetLampLightA,this.streetLampLightB],b=Math.floor(l/ds),_=[b*ds,(b+1)*ds];for(let pt=0;pt<2;pt++){const yt=_[pt],V=x[pt];if(!(M>.08&&yt>=48&&yt<=w.length-48)){V.visible=!1;continue}const st=w.sample(yt);if(st.tunnelFactor>.05||st.snowShedFactor>.02||Math.abs(st.portalDist)<12||st.bridgeFactor>.45){V.visible=!1;continue}const H=st.cliffSide>=0?1:-1,tt=H>0?st.turnoutExtraRight:st.turnoutExtraLeft,U=(st.halfWidth+tt+.72-2.12)*H;V.visible=!0,V.position.copy(st.position).addScaledVector(st.right,U).addScaledVector(st.up,6.25),V.intensity=M*28}const E=this.assets.terrainUniforms;E.uTime.value=e,E.uSunDir.value.copy(s.sunDir),E.uRainFactor.value=s.rainFactor,E.uFogFactor.value=s.fogFactor,E.uMistBaseY.value=s.mistBaseY,E.uMistBandStrength.value=s.mistBandStrength,E.uMistColor.value.copy(s.horizonFogColor),E.uFogDensity.value=s.fogDensity,E.uSnowAccumulation.value=s.snowAccumulation,E.uSnowLineY.value=s.snowLineWorldY;const T=this.assets.distantMountainUniforms;T.uTime.value=e,T.uSunDir.value.copy(s.sunDir),T.uSunColor.value.copy(s.sunColor),T.uSkyColor.value.copy(s.skyColor),T.uGroundBounce.value.copy(s.groundBounceColor),T.uFogColor.value.copy(s.horizonFogColor),T.uFogDensity.value=s.fogDensity,T.uMistBaseY.value=s.mistBaseY,T.uMistBandStrength.value=s.mistBandStrength,T.uRainFactor.value=s.rainFactor,T.uNightFactor.value=s.nightFactor,T.uCloudBandY.value=n.y-Ft(68,-22,Z(s.rainFactor+s.fogFactor+s.snowFactor*.65,0,1)),T.uCloudBandIntensity.value=s.cloudBandIntensity,T.uCloudTopColor.value.copy(s.cloudTopColor),T.uSnowAccumulation.value=s.snowAccumulation,T.uSnowLineY.value=s.snowLineWorldY;const S=this.assets.wetAsphaltUniforms;S.uTime.value=e,S.uRainFactor.value=Math.max(v,s.rainFactor*(1-r*.88)*.72),S.uFogFactor.value=s.fogFactor*(1-m*.9),S.uSkyColor.value.copy(s.skyColor),S.uSunDir.value.copy(s.sunDir),S.uSunColor.value.copy(s.sunColor),S.uHeadlightPos.value.copy(h),S.uHeadlightDir.value.copy(d),S.uHeadlightOn.value=p?1:0,S.uSnowAccumulation.value=s.snowAccumulation*(1-m*.78),S.uSnowLineY.value=s.snowLineWorldY,S.uFrostRoughnessBoost.value=s.frostRoughnessBoost*(1-m*.8);const y=this.assets.streamUniforms;y.uTime.value=e,y.uSunDir.value.copy(s.sunDir),y.uSunColor.value.copy(s.sunColor),y.uSkyColor.value.copy(s.skyColor),y.uFogColor.value.copy(s.horizonFogColor),y.uFogDensity.value=s.fogDensity,y.uMistBaseY.value=s.mistBaseY,y.uMistBandStrength.value=s.mistBandStrength,y.uRainFactor.value=s.rainFactor;const C=this.assets.foliageUniforms;C.uTime.value=e,C.uRainFactor.value=s.rainFactor,C.uFogFactor.value=s.fogFactor,C.uSunDir.value.copy(s.sunDir),C.uSunColor.value.copy(s.sunColor),C.uMistBaseY.value=s.mistBaseY,C.uMistBandStrength.value=s.mistBandStrength,C.uMistColor.value.copy(s.horizonFogColor),C.uFogDensity.value=s.fogDensity,C.uSnowAccumulation.value=s.snowAccumulation,C.uSnowLineY.value=s.snowLineWorldY,this.assets.snowRoofUniforms.uSnowAccumulation.value=s.snowAccumulation,this.assets.snowRoofUniforms.uSnowLineY.value=s.snowLineWorldY;const N=s.snowAccumulation>.25;if(N!==this.lastSnowSignsVisible){this.lastSnowSignsVisible=N;for(const pt of this.roadChunks.values())pt.setSnowSignsVisible(N)}this.assets.waterfallSprayMaterial.color.copy(s.cloudTopColor),this.assets.waterfallSprayMaterial.opacity=.34+s.rainFactor*.24+s.fogFactor*.14;const k=Z(s.cloudSeaWeight*.9+s.fogFactor*.82+s.rainFactor*.7+s.snowFactor*.62,0,.92);if(this.cloudSeaMesh.visible=k>.015,this.cloudSeaMesh.visible){const pt=Math.max(.001,s.cloudSeaWeight+s.fogFactor+s.rainFactor+s.snowFactor),yt=(s.cloudSeaWeight*88+s.fogFactor*34+s.rainFactor*62+s.snowFactor*72)/pt,V=n.y-yt;this.cloudSeaMesh.position.set(n.x,Li.lerp(this.cloudSeaMesh.position.y,V,Math.min(1,t*1.4)),n.z);const K=this.cloudSeaUniforms;K.uTime.value=e,K.uWorldOffset.value.set(n.x,n.z),K.uSunDir.value.copy(s.sunDir),K.uTopColor.value.copy(s.cloudTopColor),K.uShadowColor.value.copy(s.cloudShadowColor),K.uFogColor.value.copy(s.horizonFogColor),K.uOpacity.value=k}const L=.22*(1-s.nightFactor*.55)+s.rainFactor*.42+s.fogFactor*.5+s.cloudSeaWeight*.36+s.snowFactor*.3,z=Z(L,0,.66)*(1-m*.85),ot=Math.max(.001,.25+s.rainFactor+s.fogFactor+s.cloudSeaWeight+s.snowFactor),W=(.25*48+s.rainFactor*20+s.fogFactor*6+s.cloudSeaWeight*85+s.snowFactor*46)/ot;this.updateMistLayer(this.valleyMistMesh,this.valleyMistUniforms,this.valleyMistSeeds,e,n,i,s,z,1150,n.y-W);const at=.14*(1-s.nightFactor*.55)+s.rainFactor*.34+s.fogFactor*.42+s.cloudSeaWeight*.14+s.snowFactor*.22,et=Z(at,0,.52)*(1-m*.9);this.updateMistLayer(this.forestMistMesh,this.forestMistUniforms,this.forestMistSeeds,e,n,i,s,et,390,n.y+4);const $=Z(.24*(1-s.nightFactor*.6)+s.cloudSeaWeight*.32+s.fogFactor*.36+s.rainFactor*.28+s.snowFactor*.22,0,.62)*(1-m*.85);if(this.mistStrataMesh.visible=$>.015,this.mistStrataMesh.visible){const pt=n.y-Ft(34,8,Z(s.fogFactor+s.rainFactor*.65,0,1));this.mistStrataMesh.position.set(n.x,Li.lerp(this.mistStrataMesh.position.y,pt,Math.min(1,t*1.4)),n.z);const yt=this.mistStrataUniforms;yt.uTime.value=e,yt.uWorldOffset.value.set(n.x,n.z),yt.uSunDir.value.copy(s.sunDir),yt.uSunColor.value.copy(s.sunColor),yt.uColor.value.copy(s.cloudTopColor),yt.uShadowColor.value.copy(s.cloudShadowColor),yt.uOpacity.value=$}if(this.rainSystem.mesh.visible=v>.02,this.rainSystem.mesh.visible){this.rainSystem.mesh.position.copy(i),this.rainSystem.uniforms.uTime.value=e,this.rainSystem.uniforms.uOpacity.value=v*.54,this.rainSystem.uniforms.uColor.value.copy(s.cloudTopColor).lerp(new G("#dbe9f4"),.4);const pt=Math.sin(e*.38)*3.8-5.2;this.rainSystem.uniforms.uWindVec.value.set(pt,-38,-3.2)}if(this.snowSystem.mesh.visible=g>.02,this.snowSystem.mesh.visible){this.snowSystem.mesh.position.copy(i),this.snowSystem.uniforms.uTime.value=e,this.snowSystem.uniforms.uOpacity.value=Z(g*.88,0,.92),this.snowSystem.uniforms.uColor.value.copy(s.cloudTopColor).lerp(new G("#f4f9ff"),.65);const pt=Math.sin(e*.26)*1.4-1.6,yt=Math.cos(e*.21)*.9-.5;this.snowSystem.uniforms.uWindVec.value.set(pt,-4,yt)}}updateMistLayer(t,e,n,i,s,a,r,c,l,h){if(t&&(t.visible=c>.015,!!t.visible)){e.uTime.value=i,e.uColor.value.copy(r.cloudTopColor),e.uShadowColor.value.copy(r.cloudShadowColor),e.uSunDir.value.copy(r.sunDir),e.uSunColor.value.copy(r.sunColor),e.uOpacity.value=c,e.uFogColor.value.copy(r.horizonFogColor),e.uFogDensity.value=r.fogDensity;for(let d=0;d<n.length;d++){const p=n[d],u=p.x+i*p.speedX,m=p.z+i*p.speedZ,v=u+Math.round((s.x-u)/l)*l,g=m+Math.round((s.z-m)/l)*l,f=Math.sin(i*p.liftSpeed+p.phase)*12,M=h+p.y+f;this.tmpPos.set(v,M,g);const w=Math.atan2(a.x-v,a.z-g);this.tmpQuat.setFromAxisAngle(this.yAxis,w),this.tmpScale.set(p.scaleX,p.scaleY,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(d,this.tmpMat)}t.instanceMatrix.needsUpdate=!0}}createCloudSeaBlanket(){const t=new Oe(12800,12800,40,40);t.rotateX(-Math.PI*.5);const{material:e,uniforms:n}=_1(),i=new ht(t,e);return i.position.y=320,i.renderOrder=2,{mesh:i,material:e,uniforms:n}}rebuildMistSystems(t){this.valleyMistMesh&&(this.root.remove(this.valleyMistMesh),this.valleyMistMesh.geometry.dispose(),this.valleyMistMesh=null),this.forestMistMesh&&(this.root.remove(this.forestMistMesh),this.forestMistMesh.geometry.dispose(),this.forestMistMesh=null);const e=Math.max(16,Math.round(t*.82)),n=Math.max(10,Math.round(t*.45)),i=new Oe(1,1),s=new Float32Array(e);this.valleyMistSeeds=[];for(let c=0;c<e;c++)s[c]=Math.random(),this.valleyMistSeeds.push({x:(Math.random()-.5)*1150,y:(Math.random()-.45)*130,z:(Math.random()-.5)*1150,scaleX:190+Math.random()*260,scaleY:72+Math.random()*96,speedX:3.5+Math.random()*6.5,speedZ:1.5+Math.random()*4.5,liftSpeed:.14+Math.random()*.16,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});i.setAttribute("aMistSeed",new sa(s,1)),this.valleyMistMesh=new He(i,this.valleyMistMat,e),this.valleyMistMesh.frustumCulled=!1,this.valleyMistMesh.renderOrder=4,this.root.add(this.valleyMistMesh);const a=new Oe(1,1),r=new Float32Array(n);this.forestMistSeeds=[];for(let c=0;c<n;c++)r[c]=Math.random(),this.forestMistSeeds.push({x:(Math.random()-.5)*360,y:(Math.random()-.35)*44,z:(Math.random()-.5)*360,scaleX:62+Math.random()*78,scaleY:26+Math.random()*34,speedX:4.5+Math.random()*7.5,speedZ:2+Math.random()*5,liftSpeed:.22+Math.random()*.2,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});a.setAttribute("aMistSeed",new sa(r,1)),this.forestMistMesh=new He(a,this.forestMistMat,n),this.forestMistMesh.frustumCulled=!1,this.forestMistMesh.renderOrder=5,this.root.add(this.forestMistMesh)}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}disposeJunctionVisual(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose();for(const e of t.materials)e.dispose()}clearAllJunctionVisuals(){for(const t of this.junctionVisuals.values())this.disposeJunctionVisual(t);this.junctionVisuals.clear()}renderPlanarReflection(t,e,n,i,s,a,r){const c=this.assets.wetAsphaltUniforms,l=Z(a*.58*(1-r*.85),0,.58);if(c.uReflStrength.value=l,l<=.015)return;t.getDrawingBufferSize(this.reflSize);const h=this.quality.id==="ultra"?.6:this.quality.id==="low"?.36:.5,d=Z(Math.round(this.reflSize.x*h),320,960),p=Z(Math.round(this.reflSize.y*h),180,540);if(this.planarReflRT)(this.planarReflRT.width!==d||this.planarReflRT.height!==p)&&this.planarReflRT.setSize(d,p);else{const T=t.capabilities.isWebGL2&&(t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"))?ys:Xn;this.planarReflRT=new vi(d,p,{minFilter:wn,magFilter:wn,type:T,depthBuffer:!0,stencilBuffer:!1,samples:0})}const u=this.network.sample(i,s+5);if(this.reflPlanePoint.copy(u.position).addScaledVector(u.up,.055),this.reflPlaneNormal.copy(u.up).lerp(this.yAxis,.14).normalize(),this.reflCamPos.setFromMatrixPosition(n.matrixWorld),this.reflView.subVectors(this.reflPlanePoint,this.reflCamPos),this.reflView.dot(this.reflPlaneNormal)>0)return;this.reflView.reflect(this.reflPlaneNormal).negate().add(this.reflPlanePoint),this.reflRotMat.extractRotation(n.matrixWorld),this.reflLookAt.set(0,0,-1).applyMatrix4(this.reflRotMat).add(this.reflCamPos),this.reflTarget.subVectors(this.reflPlanePoint,this.reflLookAt),this.reflTarget.reflect(this.reflPlaneNormal).negate().add(this.reflPlanePoint);const m=this.reflVirtualCamera;m.position.copy(this.reflView),m.up.set(0,1,0).applyMatrix4(this.reflRotMat).reflect(this.reflPlaneNormal),m.lookAt(this.reflTarget),m.fov=n.fov,m.aspect=n.aspect,m.near=n.near,m.far=n.far,m.updateMatrixWorld(),m.projectionMatrix.copy(n.projectionMatrix),this.reflTextureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.reflTextureMatrix.multiply(m.projectionMatrix),this.reflTextureMatrix.multiply(m.matrixWorldInverse),this.reflPlane.setFromNormalAndCoplanarPoint(this.reflPlaneNormal,this.reflPlanePoint),this.reflPlane.applyMatrix4(m.matrixWorldInverse),this.reflClipPlane.set(this.reflPlane.normal.x,this.reflPlane.normal.y,this.reflPlane.normal.z,this.reflPlane.constant);const v=m.projectionMatrix.elements;this.reflQ.x=(Math.sign(this.reflClipPlane.x)+v[8])/v[0],this.reflQ.y=(Math.sign(this.reflClipPlane.y)+v[9])/v[5],this.reflQ.z=-1,this.reflQ.w=(1+v[10])/v[14],this.reflClipPlane.multiplyScalar(2/this.reflClipPlane.dot(this.reflQ));const g=.003;v[2]=this.reflClipPlane.x,v[6]=this.reflClipPlane.y,v[10]=this.reflClipPlane.z+1-g,v[14]=this.reflClipPlane.w;const f=t.getRenderTarget(),M=t.xr.enabled,w=t.shadowMap.autoUpdate,x=this.assets.roadMaterial.visible,b=this.assets.roadStencilMaterial.visible,_=this.rainSystem.mesh.visible;this.assets.roadMaterial.visible=!1,this.assets.roadStencilMaterial.visible=!1,this.rainSystem.mesh.visible=!1,t.xr.enabled=!1,t.shadowMap.autoUpdate=!1,t.getCurrentViewport(this.reflViewport),t.setRenderTarget(this.planarReflRT),t.state.buffers.depth.setMask(!0),t.clear(),t.render(e,m),t.setRenderTarget(f),t.state.viewport(this.reflViewport),t.xr.enabled=M,t.shadowMap.autoUpdate=w,this.assets.roadMaterial.visible=x,this.assets.roadStencilMaterial.visible=b,this.rainSystem.mesh.visible=_,c.uReflMap.value=this.planarReflRT.texture,c.uReflTextureMatrix.value.copy(this.reflTextureMatrix),c.uReflPlaneOrigin.value.copy(this.reflPlanePoint),c.uReflPlaneNormal.value.copy(this.reflPlaneNormal),c.uReflTexelSize.value.set(1/d,1/p)}dispose(){this.planarReflRT&&(this.planarReflRT.dispose(),this.planarReflRT=null),this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.tileManager.dispose(),this.distantLOD.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.valleyMistMesh&&this.valleyMistMesh.geometry.dispose(),this.valleyMistMat.dispose(),this.forestMistMesh&&this.forestMistMesh.geometry.dispose(),this.forestMistMat.dispose(),this.mistStrataMesh.geometry.dispose(),this.mistStrataMat.dispose(),this.rainSystem.dispose(),this.snowSystem.dispose()}}const Se=(o,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o}</svg>`,ne={brandCrest:(o=20)=>Se('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',o),scene:()=>Se('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>Se('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>Se('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>Se('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>Se('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>Se('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>Se('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>Se('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>Se('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>Se('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>Se('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(o=16)=>Se('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',o),shuffle:(o=16)=>Se('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',o),reset:(o=16)=>Se('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',o),close:(o=18)=>Se('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',o),sunrise:(o=16)=>Se('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',o),sun:(o=16)=>Se('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',o),sunset:(o=16)=>Se('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',o),twilight:(o=16)=>Se('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',o),stars:(o=16)=>Se('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',o),cloudSea:(o=16)=>Se('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',o),fog:(o=16)=>Se('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',o),rain:(o=16)=>Se('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',o),snow:(o=16)=>Se('<path d="M12 2v20"/><path d="M2 12h20"/><path d="M4.9 4.9l14.2 14.2"/><path d="M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5"/><path d="M9.5 19.5L12 17l2.5 2.5"/>',o),music:(o=16)=>Se('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',o),minus:(o=14)=>Se('<path d="M5 12h14"/>',o),plus:(o=14)=>Se('<path d="M12 5v14"/><path d="M5 12h14"/>',o),chevronLeft:(o=20)=>Se('<path d="M15 18l-6-6 6-6"/>',o),chevronRight:(o=20)=>Se('<path d="M9 18l6-6-6-6"/>',o),map:(o=18)=>Se('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',o),forkLeft:(o=16)=>Se('<path d="M16 19v-6.5a4 4 0 0 0-1.2-2.8L9 4"/><path d="M9 9.5V4h5.5"/>',o),forkRight:(o=16)=>Se('<path d="M8 19v-6.5a4 4 0 0 1 1.2-2.8L15 4"/><path d="M15 9.5V4H9.5"/>',o),locate:(o=16)=>Se('<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',o),teleport:(o=15)=>Se('<path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',o),navRoute:(o=15)=>Se('<path d="M3 11l19-8-8 19-2.8-8.2L3 11z"/>',o),menu:(o=18)=>Se('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',o),download:(o=17)=>Se('<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/>',o),bolt:(o=17)=>Se('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',o),drift:(o=17)=>Se('<path d="M4 18c2-5 6-8 12-9"/><path d="M9 19c1.5-3.5 4.5-6 9-6.8"/><path d="M15 5l4 3-3.5 3.5"/>',o)},fh={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class vx{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;pwaInstallReady=!1;pwaInstalled=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elLandmarkHint;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elInstallDockBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elSpeedlines;elNitroFill;elCan1;elCan2;elDriftBadge;elMlNitroFill;elMlCan1;elMlCan2;elMlDriftBadge;elTouchNitroBtn;elTouchNitroBadge;elMlSpeed;elMlUnit;elMobileMenuBtn;elTimeSliderVal=null;elTimeSliderInput=null;elWeatherStateVal=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;tDrift=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.pwaInstalled=window.matchMedia("(display-mode: standalone)").matches||!!window.navigator.standalone,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}setPwaInstallState(t,e=!1){this.pwaInstallReady=t,this.pwaInstalled=e||this.pwaInstalled,this.elInstallDockBtn.classList.toggle("pwa-ready",t&&!this.pwaInstalled),this.elInstallDockBtn.classList.toggle("hidden-pwa",this.pwaInstalled),(this.activeDrawer==="menu"||this.activeDrawer==="settings")&&this.renderDrawer()}mountSkeleton(){this.root.innerHTML=`
      <div class="hud-scrim"></div>
      <div class="hud-speedlines" id="hud-speedlines" data-boost="none"></div>

      <div class="hud-entry-cue" id="hud-entry-cue">
        <div class="entry-title-row">
          <span class="entry-route-shield">台14甲</span>
          <span class="entry-name">雲嶺 3275</span>
        </div>
        <div class="entry-hint">自動巡航中 · WASD 駕駛 · Shift / Space 甩尾 · Ctrl / X 氮氣 · M 地形地圖</div>
      </div>

      <div class="hud-toast" id="hud-toast" role="status"></div>

      <!-- Mobile Landscape Minimal Top Bar: Menu Button + Map Button + Compact Speed Pill -->
      <div class="mobile-landscape-bar" id="mobile-landscape-bar">
        <div class="ml-left-actions">
          <button type="button" class="ml-menu-btn" id="btn-mobile-menu" aria-label="展開選單" aria-expanded="false">
            ${ne.menu(18)}
            <span>選單</span>
          </button>
          <button type="button" class="ml-menu-btn ml-map-btn" id="btn-mobile-map" aria-label="開啟地形地圖">
            ${ne.map(18)}
            <span>地圖</span>
          </button>
        </div>

        <div class="ml-telemetry-pill">
          <div class="ml-speed-group">
            <span class="ml-speed-val" id="ml-speed">62</span>
            <span class="ml-speed-unit" id="ml-speed-unit">KM/H</span>
          </div>
          <div class="ml-nitro-wrap">
            <div class="nitro-bar-track ml-track">
              <div class="nitro-bar-fill" id="ml-nitro-fill" style="width:35%"></div>
            </div>
            <div class="nitro-canisters">
              <span class="nitro-can filled" id="ml-can-1">N2O</span>
              <span class="nitro-can" id="ml-can-2">N2O</span>
            </div>
          </div>
          <span class="drift-status-badge" id="ml-drift-badge" data-state="idle"></span>
        </div>
      </div>

      <button type="button" class="hud-restore-pill" id="btn-restore-hud" aria-label="顯示介面">
        ${ne.eye()}
        <span>顯示介面 (H)</span>
      </button>

      <!-- Touch Controls: Left/Right + Brake above Drift (Throttle+Drift) & Gas + N2O -->
      <div class="touch-controls-layer ${this.settings.touchControlsVisible?"":"hidden"}" id="touch-layer">
        <div class="touch-cluster touch-steer-cluster">
          <button type="button" class="touch-btn touch-steer-btn" id="touch-left" aria-label="左轉">${ne.chevronLeft(38)}</button>
          <button type="button" class="touch-btn touch-steer-btn" id="touch-right" aria-label="右轉">${ne.chevronRight(38)}</button>
        </div>
        <div class="touch-right-pad">
          <button type="button" class="touch-btn touch-nitro-btn ready" id="touch-nitro" aria-label="氮氣加速">
            ${ne.bolt(18)}<span>N2O</span>
            <em class="touch-nitro-badge" id="touch-nitro-badge">1</em>
          </button>
          <div class="touch-pedal-stack">
            <button type="button" class="touch-btn touch-brake-btn" id="touch-brake" aria-label="煞車">煞車</button>
            <div class="touch-cluster touch-pedal-row">
              <button type="button" class="touch-btn touch-drift-btn" id="touch-drift" aria-label="甩尾（油門＋漂移）">
                ${ne.drift(18)}<span>甩尾</span>
              </button>
              <button type="button" class="touch-btn touch-gas-btn" id="touch-gas" aria-label="加速">加速</button>
            </div>
          </div>
        </div>
      </div>

      <div class="hud-drawer-anchor" id="hud-drawer-anchor" role="dialog" aria-modal="false"></div>

      <div class="hud-main-layer">
        <div class="telemetry-row">
          <!-- Bottom-Left: Elevation + Grade + Odometer -->
          <div class="telemetry-left">
            <div class="metric-block">
              <div class="metric-value-line">
                <span class="metric-value" id="hud-alt">2,640</span>
                <span class="metric-unit">M</span>
                <span class="grade-tag" id="hud-grade">+2.1%</span>
              </div>
              <div class="metric-label">
                <span class="zone-dot" id="hud-zone-dot" data-zone="juniper"></span>
                <span id="hud-zone-name">台灣冷杉與鐵杉帶</span>
              </div>
              <div class="landmark-micro-hint hidden" id="hud-landmark-hint"></div>
            </div>

            <div class="metric-block">
              <div class="metric-value-line">
                <span class="metric-value metric-value-sm" id="hud-odo">0.0</span>
                <span class="metric-unit" id="hud-odo-unit">KM</span>
              </div>
              <div class="metric-label">累計里程</div>
            </div>
          </div>

          <!-- Bottom-Center: Drift/Nitro Gauge + Live Upcoming Curve + [ AUTOSTEER ] -->
          <div class="telemetry-center">
            <div class="nitro-hud-strip">
              <span class="drift-status-badge" id="hud-drift-badge" data-state="idle"></span>
              <div class="nitro-gauge-row">
                <div class="nitro-bar-track">
                  <div class="nitro-bar-fill" id="hud-nitro-fill" style="width:35%"></div>
                </div>
                <div class="nitro-canisters">
                  <span class="nitro-can filled" id="hud-can-1">N2O</span>
                  <span class="nitro-can" id="hud-can-2">N2O</span>
                </div>
              </div>
            </div>

            <svg class="curve-preview-svg" viewBox="-46 -56 92 60" aria-hidden="true">
              <path
                id="hud-curve-path"
                d="M 0 0 L 0 -50"
                fill="none"
                stroke="#f2f4f2"
                stroke-width="3.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle cx="0" cy="0" r="3.4" fill="#e8a825" stroke="#11161a" stroke-width="1.4" />
            </svg>
            <div class="autosteer-bar">
              <button type="button" class="cruise-nudge-btn" id="btn-cruise-down" aria-label="降低巡航時速" title="降低巡航速 (-)">
                ${ne.minus()}
              </button>
              <button type="button" class="autosteer-pill active" id="btn-autosteer" aria-pressed="true" title="切換自動駕駛 (E)">
                AUTOSTEER
              </button>
              <button type="button" class="cruise-nudge-btn" id="btn-cruise-up" aria-label="提高巡航時速" title="提高巡航速 (+)">
                ${ne.plus()}
              </button>
            </div>
          </div>

          <!-- Bottom-Right: Live Speed + 5KM Avg + Quick Status -->
          <div class="telemetry-right">
            <div class="metric-block metric-right">
              <div class="metric-value-line">
                <span class="metric-value" id="hud-speed">68.0</span>
                <span class="metric-unit" id="hud-speed-unit">KM/H</span>
              </div>
              <div class="metric-label">5KM 均速 <span id="hud-avg" style="font-variant-numeric:tabular-nums">68.0</span></div>
            </div>
            <div class="status-chips-row">
              <button type="button" class="status-micro-btn" id="chip-headlight" title="切換頭燈 (L)">
                ${ne.headlight(14)}
                <span>自動頭燈</span>
              </button>
              <button type="button" class="status-micro-btn" id="chip-camera" title="切換鏡頭 (C)">
                ${ne.camera()}
                <span>追尾視角</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Minimal Navigation Dock (Desktop & Portrait) -->
        <nav class="dock-row" aria-label="模擬器控制列">
          <div class="dock-brand">
            ${ne.brandCrest(18)}
            <span class="dock-brand-name">雲嶺 3275</span>
            <span class="dock-brand-seed" id="hud-brand-seed">WULING-3275</span>
          </div>

          <div class="dock-tabs">
            <button type="button" class="dock-tab-btn" data-tab="scene" aria-expanded="false">
              ${ne.scene()}<span>場景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="vehicle" aria-expanded="false">
              ${ne.vehicle()}<span>載具</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="camera" aria-expanded="false">
              ${ne.camera()}<span>鏡頭</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="audio" aria-expanded="false">
              ${ne.music(18)}<span>聲景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="settings" aria-expanded="false">
              ${ne.settings()}<span>設定</span>
            </button>
          </div>

          <div class="dock-actions">
            <button type="button" class="icon-action-btn ${this.pwaInstalled?"hidden-pwa":""}" id="btn-install-pwa" aria-label="下載安裝 App" title="安裝桌面／手機 App (PWA)">
              ${ne.download()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-open-map" aria-label="開啟互動地形地圖" title="地形公路地圖 (M)">
              ${ne.map()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-mute" aria-label="靜音或開啟音效" title="靜音 / 開啟 (N)">
              ${ne.audio()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-hide-hud" aria-label="純淨攝影模式" title="隱藏介面 (H)">
              ${ne.eyeOff()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-help" aria-label="操作快捷鍵" title="操作指南 (?)">
              ${ne.help()}
            </button>
          </div>
        </nav>
      </div>
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elLandmarkHint=this.root.querySelector("#hud-landmark-hint"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elInstallDockBtn=this.root.querySelector("#btn-install-pwa"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.elMlSpeed=this.root.querySelector("#ml-speed"),this.elMlUnit=this.root.querySelector("#ml-speed-unit"),this.elMobileMenuBtn=this.root.querySelector("#btn-mobile-menu"),this.elSpeedlines=this.root.querySelector("#hud-speedlines"),this.elNitroFill=this.root.querySelector("#hud-nitro-fill"),this.elCan1=this.root.querySelector("#hud-can-1"),this.elCan2=this.root.querySelector("#hud-can-2"),this.elDriftBadge=this.root.querySelector("#hud-drift-badge"),this.elMlNitroFill=this.root.querySelector("#ml-nitro-fill"),this.elMlCan1=this.root.querySelector("#ml-can-1"),this.elMlCan2=this.root.querySelector("#ml-can-2"),this.elMlDriftBadge=this.root.querySelector("#ml-drift-badge"),this.elTouchNitroBtn=this.root.querySelector("#touch-nitro"),this.elTouchNitroBadge=this.root.querySelector("#touch-nitro-badge"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elMobileMenuBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer?this.closeDrawer():this.toggleDrawer("menu")}),this.root.querySelector("#btn-mobile-map")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.elInstallDockBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.root.querySelector("#btn-open-map").addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const i=(this.tRight?1:0)-(this.tLeft?1:0),s=this.tGas||this.tDrift&&!this.tBrake?1:0;this.actions.onTouchInput(i,s,this.tBrake?1:0,this.tDrift)},e=(i,s)=>{const a=this.root.querySelector(i);if(!a)return;const r=c=>{c&&this.actions.onUserInteraction(),a.classList.toggle("pressed",c),s(c),t()};a.addEventListener("pointerdown",c=>{c.preventDefault();try{a.setPointerCapture(c.pointerId)}catch{}r(!0)}),a.addEventListener("pointerup",()=>r(!1)),a.addEventListener("pointercancel",()=>r(!1))};e("#touch-left",i=>this.tLeft=i),e("#touch-right",i=>this.tRight=i),e("#touch-gas",i=>this.tGas=i),e("#touch-brake",i=>this.tBrake=i),e("#touch-drift",i=>this.tDrift=i),this.elTouchNitroBtn.addEventListener("pointerdown",i=>{i.preventDefault(),this.actions.onUserInteraction(),this.elTouchNitroBtn.classList.add("pressed"),this.actions.onTriggerNitro()});const n=()=>this.elTouchNitroBtn.classList.remove("pressed");this.elTouchNitroBtn.addEventListener("pointerup",n),this.elTouchNitroBtn.addEventListener("pointercancel",n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(n=>{const i=n.dataset.tab===this.activeDrawer;n.setAttribute("aria-expanded",i?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help");const e=this.activeDrawer!==null;this.elMobileMenuBtn.setAttribute("aria-expanded",e?"true":"false"),this.elMobileMenuBtn.classList.toggle("active",e)}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?ne.audioMuted():ne.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=fh[t.cameraMode]);const n=t.speedUnit==="mph"?"MPH":"KM/H";this.elSpeedUnit.textContent=n,this.elMlUnit.textContent=n,this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1,s=t.speedKmh*i;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const a=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${a}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),t.nearbyLandmarkName?(this.elLandmarkHint.textContent!==t.nearbyLandmarkName&&(this.elLandmarkHint.textContent=t.nearbyLandmarkName),this.elLandmarkHint.classList.remove("hidden")):this.elLandmarkHint.classList.add("hidden"),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=s.toFixed(1),this.elMlSpeed.textContent=String(Math.round(s)),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1);const r=`${Math.round(Math.min(1,Math.max(0,t.nitroCharge))*100)}%`;this.elNitroFill.style.width=r,this.elMlNitroFill.style.width=r;const c=t.nitroCount>=1,l=t.nitroCount>=2;this.elCan1.classList.toggle("filled",c),this.elCan2.classList.toggle("filled",l),this.elMlCan1.classList.toggle("filled",c),this.elMlCan2.classList.toggle("filled",l),this.elTouchNitroBtn.classList.toggle("ready",c),this.elTouchNitroBtn.classList.toggle("firing",t.nitroActive||t.cwwBoostActive),this.elTouchNitroBadge.textContent=String(t.nitroCount);let h="idle",d="";t.cwwBoostActive?(h="cww",d="CWW 超噴"):t.nitroActive?(h="nitro",d="N2O 氮氣"):t.miniBoostActive?(h="mini",d="小噴 BOOST"):t.isDrifting&&(h=t.driftTier>=2?"drift2":"drift1",d=t.driftTier>=2?"MAX 集氣甩尾":"DRIFT 甩尾"),this.elDriftBadge.dataset.state!==h&&(this.elDriftBadge.dataset.state=h,this.elDriftBadge.textContent=d,this.elMlDriftBadge.dataset.state=h,this.elMlDriftBadge.textContent=d);const p=t.cwwBoostActive?"cww":t.nitroActive?"nitro":t.miniBoostActive||t.speedKmh>182?"mini":"none";this.elSpeedlines.dataset.boost!==p&&(this.elSpeedlines.dataset.boost=p),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const u=this.elHeadlightChip.querySelector("span");if(u){const m=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";u.textContent=m}if(t.upcomingCurvePoints.length>1){let m="";for(let v=0;v<t.upcomingCurvePoints.length;v++){const g=t.upcomingCurvePoints[v],f=(g.x*42).toFixed(1),M=(-g.y*52).toFixed(1);m+=v===0?`M ${f} ${M}`:` L ${f} ${M}`}this.elCurvePath.setAttribute("d",m)}if(this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=cr(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="scene"&&this.settings.autoWeatherCycle&&this.elWeatherStateVal){const m=`微氣候演變中 · ${t.resolvedWeatherName}`;this.elWeatherStateVal.textContent!==m&&(this.elWeatherStateVal.textContent=m)}this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elWeatherStateVal=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="menu"){t="雲嶺 3275 · 駕駛選單";const i=this.settings.headlightMode==="auto"?"車燈：自動":this.settings.headlightMode==="on"?"車燈：常亮":"車燈：關閉";e=`
        <div class="control-group">
          <div class="control-row-head"><span>快速駕駛操作</span></div>
          <div class="choice-grid choice-grid-3">
            <button type="button" class="choice-btn ${this.settings.autosteer?"selected":""}" id="menu-autosteer">
              ${ne.bolt(16)}
              <span>${this.settings.autosteer?"自動巡航 ON":"手動駕駛"}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-open-map">
              ${ne.map(16)}
              <span>地形地圖</span>
            </button>
            <button type="button" class="choice-btn" id="menu-cycle-cam">
              ${ne.camera()}
              <span>${fh[this.settings.cameraMode]}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-cycle-hl">
              ${ne.headlight(16)}
              <span>${i}</span>
            </button>
            <button type="button" class="choice-btn ${this.settings.audioMuted?"selected":""}" id="menu-toggle-mute">
              ${this.settings.audioMuted?ne.audioMuted():ne.audio()}
              <span>${this.settings.audioMuted?"已靜音":"聲景開啟"}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-reset-road">
              ${ne.reset(16)}
              <span>回正車道</span>
            </button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>完整功能面板</span></div>
          <div class="choice-grid choice-grid-3">
            <button type="button" class="choice-btn" data-menu-nav="scene">${ne.scene()}<span>場景天候</span></button>
            <button type="button" class="choice-btn" data-menu-nav="vehicle">${ne.vehicle()}<span>載具烤漆</span></button>
            <button type="button" class="choice-btn" data-menu-nav="camera">${ne.camera()}<span>鏡頭視野</span></button>
            <button type="button" class="choice-btn" data-menu-nav="audio">${ne.music(16)}<span>聲景音樂</span></button>
            <button type="button" class="choice-btn" data-menu-nav="settings">${ne.settings()}<span>畫質設定</span></button>
            <button type="button" class="choice-btn" data-menu-nav="help">${ne.help()}<span>操作指南</span></button>
          </div>
        </div>

        ${this.pwaInstalled?"":`<button type="button" class="action-pill-btn primary" id="menu-install-pwa" style="width:100%">
                 ${ne.download()}<span>${this.pwaInstallReady?"下載安裝「雲嶺 3275」App":"安裝至主畫面（PWA App）"}</span>
               </button>`}
      `}else if(this.activeDrawer==="scene"){t="高山場景與天象";const i=[{id:"dawn",label:"晨曦雲海",icon:ne.sunrise()},{id:"noon",label:"晴朗高山",icon:ne.sun()},{id:"sunset",label:"金紅夕陽",icon:ne.sunset()},{id:"twilight",label:"紫暮藍調",icon:ne.twilight()},{id:"night",label:"暗空星空",icon:ne.stars()}],s=[{id:"clear",label:"晴朗",icon:ne.sun()},{id:"cloudsea",label:"雲海",icon:ne.cloudSea()},{id:"fog",label:"濃霧",icon:ne.fog()},{id:"rain",label:"山雨",icon:ne.rain()},{id:"snow",label:"降雪",icon:ne.snow()}],a=[{id:"off",label:"關閉"},{id:"light",label:"稀疏"},{id:"medium",label:"適中"},{id:"busy",label:"繁忙"}];e=`
        <div class="control-group">
          <div class="control-row-head">
            <span>高山天色預設（快捷鍵 1–5）</span>
          </div>
          <div class="choice-grid choice-grid-5">
            ${i.map(r=>`
              <button type="button" class="choice-btn ${this.settings.lightingPreset===r.id?"selected":""}" data-lighting="${r.id}">
                ${r.icon}
                <span>${r.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>太陽時辰微調</span>
            <span class="control-val-mono" id="drawer-time-val">${cr(this.settings.timeOfDay)}</span>
          </div>
          <input type="range" class="alpine-range" id="drawer-time-slider" min="0" max="23.95" step="0.05" value="${this.settings.timeOfDay.toFixed(2)}" aria-label="太陽時辰" />
        </div>

        <div class="toggle-row">
          <div class="toggle-label-col">
            <span class="toggle-title">動態時間流逝</span>
            <span class="toggle-desc">緩慢自動循環日出、正午、晚霞與合歡山銀河夜空</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-autotime" aria-checked="${this.settings.autoTimeCycle?"true":"false"}" aria-label="動態時間流逝"></button>
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>山谷氣候與雲海</span>
            ${this.settings.autoWeatherCycle?'<span class="control-val-amber" id="drawer-weather-state">微氣候演變中</span>':""}
          </div>
          <div class="choice-grid choice-grid-5">
            ${s.map(r=>`
              <button type="button" class="choice-btn ${!this.settings.autoWeatherCycle&&this.settings.weatherPreset===r.id?"selected":""}" data-weather="${r.id}">
                ${r.icon}
                <span>${r.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="toggle-row">
          <div class="toggle-label-col">
            <span class="toggle-title">冬雪地景</span>
            <span class="toggle-desc">獨立切換合歡山積雪與霧淞，可與晴朗、雲海自由疊加</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-snowscenery" aria-checked="${this.settings.snowScenery?"true":"false"}" aria-label="冬雪地景"></button>
        </div>

        <div class="toggle-row">
          <div class="toggle-label-col">
            <span class="toggle-title">動態天氣</span>
            <span class="toggle-desc">依海拔與時段平滑演變微氣候（2,850M 以上降水轉雪）</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-autoweather" aria-checked="${this.settings.autoWeatherCycle?"true":"false"}" aria-label="動態天氣"></button>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>雙向山道車流密度</span></div>
          <div class="choice-grid choice-grid-4">
            ${a.map(r=>`
              <button type="button" class="choice-btn ${this.settings.trafficDensity===r.id?"selected":""}" data-traffic="${r.id}">
                <span>${r.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>無限山路種子碼（Seed）</span></div>
          <form class="seed-input-row" id="seed-form">
            <input type="text" class="seed-input" id="seed-input" value="${xx(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
            <button type="submit" class="action-pill-btn primary">套用路段</button>
            <button type="button" class="action-pill-btn" id="btn-random-seed" title="隨機生成全新台灣山道">
              ${ne.shuffle()}<span>換條山路</span>
            </button>
          </form>
        </div>
      `}else if(this.activeDrawer==="vehicle"){t="載具與塗裝";const i=[{id:"coupe",label:"雲嶺 GT 跑車",sub:"流線雙門 · 靈敏操控",icon:ne.vehicle()},{id:"moto",label:"稜線流線重機",sub:"動態傾角 · 景觀座艙",icon:ne.moto()},{id:"coach",label:"合歡觀光巴士",sub:"沉穩巡航 · 高空視野",icon:ne.coach()}],s=[{id:"auto",label:"自動感應"},{id:"on",label:"頭燈常亮"},{id:"off",label:"關閉頭燈"}];e=`
        <div class="control-group">
          <div class="control-row-head"><span>選擇載具</span></div>
          <div class="choice-grid choice-grid-3">
            ${i.map(a=>`
              <button type="button" class="choice-btn ${this.settings.vehicleType===a.id?"selected":""}" data-vehicle="${a.id}">
                ${a.icon}
                <span>${a.label}</span>
                <span class="choice-btn-sub">${a.sub}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>車身烤漆</span></div>
          <div class="swatch-row">
            ${oo.map(a=>`
              <button type="button" class="paint-swatch-btn ${this.settings.vehiclePaintId===a.id?"selected":""}" data-paint="${a.id}">
                <span class="swatch-dot" style="background:${a.hex}"></span>
                <span>${a.name}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>車燈模式（快捷鍵 L）</span></div>
          <div class="choice-grid choice-grid-3">
            ${s.map(a=>`
              <button type="button" class="choice-btn ${this.settings.headlightMode===a.id?"selected":""}" data-hl="${a.id}">
                <span>${a.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="seed-input-row">
          <button type="button" class="action-pill-btn" id="btn-reset-road" style="flex:1">
            ${ne.reset()}<span>回正至右側車道（R）</span>
          </button>
        </div>
      `}else if(this.activeDrawer==="camera")t="鏡頭與視野",e=`
        <div class="control-group">
          <div class="control-row-head"><span>鏡頭模式（快捷鍵 C）</span></div>
          <div class="choice-grid choice-grid-2">
            ${[{id:"chase",label:"追尾視角",sub:"寬景跟隨 · 推薦"},{id:"cockpit",label:"第一人稱座艙",sub:"車內動態儀表"},{id:"hood",label:"車頭視角",sub:"貼近公路標線"},{id:"orbit",label:"自由環繞",sub:"拖曳 360°＋滾輪縮放"}].map(s=>`
              <button type="button" class="choice-btn ${this.settings.cameraMode===s.id?"selected":""}" data-cam="${s.id}">
                <span>${s.label}</span>
                <span class="choice-btn-sub">${s.sub}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>基礎視野廣角（FOV）</span>
            <span class="control-val-mono" id="drawer-fov-val">${Math.round(this.settings.cameraFov)}°</span>
          </div>
          <input type="range" class="alpine-range" id="drawer-fov-slider" min="48" max="84" step="1" value="${this.settings.cameraFov}" aria-label="視野廣角" />
        </div>
      `;else if(this.activeDrawer==="audio")t="高山聲景與音樂",e=`
        <div class="toggle-row">
          <div class="toggle-label-col">
            <span class="toggle-title">全域聲景開關（N）</span>
            <span class="toggle-desc">程式化即時合成引擎、胎噪、風切、溪流與山雨聲</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-sound-on" aria-checked="${this.settings.audioMuted?"false":"true"}" aria-label="全域聲景開關"></button>
        </div>

        <div class="toggle-row">
          <div class="toggle-label-col">
            <span class="toggle-title">生成式高山環境音樂</span>
            <span class="toggle-desc">溫潤和弦鋪底與高山空靈鈴音，隨海拔緩慢呼吸</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-music-on" aria-checked="${this.settings.musicEnabled?"true":"false"}" aria-label="生成式高山環境音樂"></button>
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>總音量</span>
            <span class="control-val-mono" id="vol-master-val">${Math.round(this.settings.masterVolume*100)}%</span>
          </div>
          <input type="range" class="alpine-range" id="vol-master" min="0" max="1" step="0.02" value="${this.settings.masterVolume}" aria-label="總音量" />
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>車輛引擎與環境音</span>
            <span class="control-val-mono" id="vol-ambient-val">${Math.round(this.settings.ambientVolume*100)}%</span>
          </div>
          <input type="range" class="alpine-range" id="vol-ambient" min="0" max="1" step="0.02" value="${this.settings.ambientVolume}" aria-label="環境與引擎音量" />
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>環境音樂音量</span>
            <span class="control-val-mono" id="vol-music-val">${Math.round(this.settings.musicVolume*100)}%</span>
          </div>
          <input type="range" class="alpine-range" id="vol-music" min="0" max="1" step="0.02" value="${this.settings.musicVolume}" aria-label="背景音樂音量" />
        </div>
      `;else if(this.activeDrawer==="settings"){t="畫質與系統設定";const i=["low","balanced","ultra"],s={low:"較低解析度 · 省電順暢",balanced:"動態陰影 · 推薦設定",ultra:"最高 18 種植被密度與視距"};e=`
        <div class="control-group">
          <div class="control-row-head">
            <span>繪圖畫質預設</span>
            <span class="control-val-mono" id="drawer-fps-val">-- FPS</span>
          </div>
          <div class="choice-grid choice-grid-3">
            ${i.map(a=>`
              <button type="button" class="choice-btn ${this.settings.quality===a?"selected":""}" data-quality="${a}">
                <span>${ls[a].label}</span>
                <span class="choice-btn-sub">${s[a]}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>時速與里程單位</span></div>
          <div class="choice-grid choice-grid-2">
            <button type="button" class="choice-btn ${this.settings.speedUnit==="kmh"?"selected":""}" data-unit="kmh">
              <span>公制（KM/H · KM）</span>
            </button>
            <button type="button" class="choice-btn ${this.settings.speedUnit==="mph"?"selected":""}" data-unit="mph">
              <span>英制（MPH · MI）</span>
            </button>
          </div>
        </div>

        <div class="toggle-row">
          <div class="toggle-label-col">
            <span class="toggle-title">顯示螢幕觸控按鍵</span>
            <span class="toggle-desc">手機橫屏會自動常駐左轉右轉、煞車、甩尾（油門＋漂移）、加速與 N2O 鍵</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-touch" aria-checked="${this.settings.touchControlsVisible?"true":"false"}" aria-label="顯示螢幕觸控按鍵"></button>
        </div>

        ${this.pwaInstalled?'<div style="font-size:12px;color:var(--fir-sage);text-align:center">已安裝為獨立 PWA 應用程式</div>':`<button type="button" class="action-pill-btn primary" id="settings-install-pwa" style="width:100%">
                 ${ne.download()}<span>${this.pwaInstallReady?"下載安裝「雲嶺 3275」應用程式 (PWA)":"安裝至手機／桌面（PWA）"}</span>
               </button>`}
      `}else this.activeDrawer==="help"&&(t="操作快捷鍵指南",e=`
        <div class="shortcut-list">
          ${[["加速 / 煞車倒車","W S / ↑ ↓"],["左右轉向","A D / ← →"],["甩尾（油門＋漂移集氣）","Shift / Space"],["N2O 氮氣噴射 / CWW 超噴","Ctrl / X / F"],["開啟互動地形地圖","M"],["自動巡航開關","E"],["增減巡航目標速","+ - / Q Z"],["切換四種鏡頭","C"],["切換車燈模式","L"],["隱藏介面攝影模式","H"],["回正至右側車道","R"],["快速切換五段天色 / 靜音","1–5 / N"]].map(([s,a])=>`<div class="shortcut-item"><span>${s}</span><kbd class="keycap">${a}</kbd></div>`).join("")}
        </div>
        <div style="font-size:12px;color:var(--mist-dim);line-height:1.55">
          遇見山路岔口時，手動模式可自由駛入左或右線，自動巡航則會自行選擇探索路線；可隨時按 <kbd class="keycap">M</kbd> 打開地形圖設定導航或傳送。
        </div>
      `);const n=this.activeDrawer!=="menu";this.elDrawerAnchor.innerHTML=`
      <div class="drawer-surface">
        <div class="drawer-header">
          <div class="drawer-title-wrap">
            ${n?`<button type="button" class="drawer-back-btn" id="drawer-back-menu" aria-label="返回選單">${ne.chevronLeft(16)}<span>選單</span></button>`:""}
            <h2 class="drawer-title">${t}</h2>
          </div>
          <button type="button" class="drawer-close-btn" id="drawer-close" aria-label="關閉面板">
            ${ne.close()}
          </button>
        </div>
        <div class="drawer-body">${e}</div>
      </div>
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.elDrawerAnchor.querySelector("#drawer-back-menu")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer="menu",this.renderDrawer()}),this.activeDrawer==="menu")this.elDrawerAnchor.querySelector("#menu-autosteer")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elDrawerAnchor.querySelector("#menu-open-map")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elDrawerAnchor.querySelector("#menu-cycle-cam")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.elDrawerAnchor.querySelector("#menu-cycle-hl")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elDrawerAnchor.querySelector("#menu-toggle-mute")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#menu-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad(),this.closeDrawer()}),this.elDrawerAnchor.querySelector("#menu-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.elDrawerAnchor.querySelectorAll("[data-menu-nav]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer=t.dataset.menuNav,this.renderDrawer()})});else if(this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=cr(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elWeatherStateVal=this.elDrawerAnchor.querySelector("#drawer-weather-state"),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelector("#switch-snowscenery")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleSnowScenery()}),this.elDrawerAnchor.querySelector("#switch-autoweather")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoWeatherCycle()}),this.elDrawerAnchor.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectTrafficDensity(t.dataset.traffic)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),s=this.elDrawerAnchor.querySelector("#vol-ambient-val"),a=this.elDrawerAnchor.querySelector("#vol-music-val"),r=()=>{this.actions.onUserInteraction();const c=Number(t?.value??this.settings.masterVolume),l=Number(e?.value??this.settings.ambientVolume),h=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(c*100)}%`),s&&(s.textContent=`${Math.round(l*100)}%`),a&&(a.textContent=`${Math.round(h*100)}%`),this.actions.onSetVolumes(c,l,h)};t?.addEventListener("input",r),e?.addEventListener("input",r),n?.addEventListener("input",r)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}),this.elDrawerAnchor.querySelector("#settings-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}))}}function cr(o){const t=(o%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function xx(o){return o.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function hr(o){let t="dawn",e=1/0;for(const[n,i]of Object.entries(su)){const s=Math.min(Math.abs(o-i),24-Math.abs(o-i));s<e&&(e=s,t=n)}return t}const Bn=1024,ei=96;class Mx{host;callbacks;network;isOpen=!1;reliefCache=new Map;maxCacheTiles=84;trail=[];minimapWrap;minimapCanvas;minimapCtx;elMiniRouteBadge;elMiniDestText;modalOverlay;fullCanvas;fullCtx;elFullMeta;elScaleLabel;elScaleBar;elClearNavBtn;elPopup;viewCenterX=0;viewCenterZ=0;zoomPxPerMeter=.085;isPanning=!1;panMoved=!1;panStartX=0;panStartY=0;panOriginWorldX=0;panOriginWorldZ=0;selectedJunctionId=null;hoveredJunctionId=null;selectedLandmarkId=null;hoveredLandmarkId=null;vehX=0;vehZ=0;vehHeading=0;activeEdgeId=0;navPlan=null;constructor(t,e,n){this.host=t,this.network=e,this.callbacks=n,this.mountDOM(),this.bindEvents()}resetNetwork(t){this.network=t,this.reliefCache.clear(),this.trail=[],this.selectedJunctionId=null,this.hoveredJunctionId=null,this.selectedLandmarkId=null,this.hoveredLandmarkId=null,this.navPlan=null,this.hidePopup()}setHudHidden(t){this.minimapWrap.classList.toggle("hidden-for-photo",t),t&&this.isOpen&&this.close()}open(){this.isOpen||(this.isOpen=!0,this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.add("open"),this.resizeFullCanvas(),this.renderFullMap(4))}close(){this.isOpen&&(this.isOpen=!1,this.isPanning=!1,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.remove("open"))}toggle(){this.isOpen?this.close():this.open()}mountDOM(){const t=document.createElement("div");t.className="map-system-root",t.innerHTML=`
      <!-- Top-Right Compact Live Topographic Minimap -->
      <div class="minimap-card" id="minimap-card" role="button" tabindex="0" aria-label="開啟完整地形公路地圖 (M)" title="點擊或按 M 開啟完整地形地圖">
        <canvas class="minimap-canvas" id="minimap-canvas" width="336" height="336"></canvas>
        <div class="minimap-compass">N</div>
        <div class="minimap-header-pill">
          <span class="mini-route-badge" id="mini-route-badge">台14甲</span>
          <span class="mini-dest-text" id="mini-dest-text">往 大禹嶺</span>
        </div>
        <div class="minimap-footer-hint">
          ${ne.map(12)}
          <span>地形地圖 · M</span>
        </div>
      </div>

      <!-- Full-Screen Interactive Google-Maps-Terrain Style Modal -->
      <div class="map-modal-overlay" id="map-modal-overlay" role="dialog" aria-modal="true" aria-label="中央山脈互動地形公路地圖">
        <div class="map-modal-surface">
          <div class="map-modal-topbar">
            <div class="map-title-group">
              ${ne.map(18)}
              <div>
                <h2 class="map-modal-title">中央山脈地形與岔路導覽圖</h2>
                <div class="map-modal-meta" id="map-full-meta">拖曳平移 · 滾輪縮放 · 點擊任一岔路口可導航或傳送</div>
              </div>
            </div>
            <div class="map-top-actions">
              <button type="button" class="map-ctrl-btn accent hidden" id="btn-map-clear-nav">取消導航</button>
              <button type="button" class="map-ctrl-btn" id="btn-map-recenter" title="回到車輛位置">
                ${ne.locate(15)}<span>回到車輛</span>
              </button>
              <button type="button" class="map-close-btn" id="btn-map-close" aria-label="關閉地圖 (Esc)">
                ${ne.close(18)}
              </button>
            </div>
          </div>

          <div class="map-canvas-stage" id="map-canvas-stage">
            <canvas class="map-full-canvas" id="map-full-canvas"></canvas>

            <!-- Floating Junction Action Popover -->
            <div class="map-junction-popup hidden" id="map-junction-popup"></div>

            <!-- Zoom Controls -->
            <div class="map-zoom-stack">
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-in" aria-label="放大地圖">${ne.plus(16)}</button>
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-out" aria-label="縮小地圖">${ne.minus(16)}</button>
            </div>

            <!-- Bottom-Left Legend + Scale Bar -->
            <div class="map-bottom-legend">
              <div class="map-legend-items">
                ${Qo.map(e=>`<span class="map-legend-chip"><i style="background:${e.mapColor}"></i>${e.code}</span>`).join("")}
                <span class="map-legend-chip"><i style="background:#53a8dc"></i>溪谷河流</span>
                <span class="map-legend-chip"><i class="legend-dash"></i>山岳隧道</span>
                <span class="map-legend-chip"><i style="background:#e8a825;transform:rotate(45deg);border-radius:1px"></i>牌樓 / 山莊 / 觀景台</span>
              </div>
              <div class="map-scale-wrap">
                <span id="map-scale-label">500 M</span>
                <div class="map-scale-bar" id="map-scale-bar"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.host.appendChild(t),this.minimapWrap=t.querySelector("#minimap-card"),this.minimapCanvas=t.querySelector("#minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.elMiniRouteBadge=t.querySelector("#mini-route-badge"),this.elMiniDestText=t.querySelector("#mini-dest-text"),this.modalOverlay=t.querySelector("#map-modal-overlay"),this.fullCanvas=t.querySelector("#map-full-canvas"),this.fullCtx=this.fullCanvas.getContext("2d"),this.elFullMeta=t.querySelector("#map-full-meta"),this.elScaleLabel=t.querySelector("#map-scale-label"),this.elScaleBar=t.querySelector("#map-scale-bar"),this.elClearNavBtn=t.querySelector("#btn-map-clear-nav"),this.elPopup=t.querySelector("#map-junction-popup")}bindEvents(){this.minimapWrap.addEventListener("click",()=>{this.callbacks.onUserInteraction(),this.open()}),this.minimapWrap.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open())}),this.modalOverlay.querySelector("#btn-map-close").addEventListener("click",()=>this.close()),this.modalOverlay.addEventListener("click",t=>{t.target===this.modalOverlay&&this.close()}),this.modalOverlay.querySelector("#btn-map-recenter").addEventListener("click",()=>{this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.renderFullMap(4)}),this.elClearNavBtn.addEventListener("click",()=>{this.callbacks.onClearNavTarget(),this.hidePopup()}),this.modalOverlay.querySelector("#btn-map-zoom-in").addEventListener("click",()=>{this.zoomPxPerMeter=Z(this.zoomPxPerMeter*1.32,.032,1.15),this.renderFullMap(3)}),this.modalOverlay.querySelector("#btn-map-zoom-out").addEventListener("click",()=>{this.zoomPxPerMeter=Z(this.zoomPxPerMeter/1.32,.032,1.15),this.renderFullMap(3)}),this.fullCanvas.addEventListener("pointerdown",t=>{t.button===0&&(this.fullCanvas.setPointerCapture(t.pointerId),this.isPanning=!0,this.panMoved=!1,this.panStartX=t.clientX,this.panStartY=t.clientY,this.panOriginWorldX=this.viewCenterX,this.panOriginWorldZ=this.viewCenterZ)}),this.fullCanvas.addEventListener("pointermove",t=>{const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(this.isPanning){const s=t.clientX-this.panStartX,a=t.clientY-this.panStartY;Math.hypot(s,a)>4&&(this.panMoved=!0,this.hidePopup()),this.viewCenterX=this.panOriginWorldX-s/this.zoomPxPerMeter,this.viewCenterZ=this.panOriginWorldZ-a/this.zoomPxPerMeter,this.renderFullMap(2)}else{const s=this.hitTestJunction(n,i),a=s?null:this.hitTestLandmark(n,i),r=s?s.id:null,c=a?a.id:null;(r!==this.hoveredJunctionId||c!==this.hoveredLandmarkId)&&(this.hoveredJunctionId=r,this.hoveredLandmarkId=c,this.fullCanvas.style.cursor=s||a?"pointer":"grab")}}),this.fullCanvas.addEventListener("pointerup",t=>{if(this.isPanning&&(this.isPanning=!1,!this.panMoved)){const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,s=this.hitTestJunction(n,i);if(s)this.showJunctionPopup(s,n,i);else{const a=this.hitTestLandmark(n,i);a?this.showLandmarkPopup(a,n,i):this.hidePopup()}}}),this.fullCanvas.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.18:1/1.18;this.zoomPxPerMeter=Z(this.zoomPxPerMeter*e,.032,1.15),this.hidePopup(),this.renderFullMap(3)},{passive:!1}),window.addEventListener("resize",()=>{this.isOpen&&(this.resizeFullCanvas(),this.renderFullMap(2))})}resizeFullCanvas(){const t=this.fullCanvas.parentElement;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.fullCanvas.width=Math.round(n*e),this.fullCanvas.height=Math.round(i*e),this.fullCtx.setTransform(e,0,0,e,0,0)}worldToScreenFull(t,e){const n=this.fullCanvas.clientWidth||800,i=this.fullCanvas.clientHeight||540;return{sx:n*.5+(t-this.viewCenterX)*this.zoomPxPerMeter,sy:i*.5+(e-this.viewCenterZ)*this.zoomPxPerMeter}}hitTestJunction(t,e){let n=null,i=20;for(const s of this.network.junctions.values()){const a=this.worldToScreenFull(s.x,s.z),r=Math.hypot(a.sx-t,a.sy-e);r<i&&(i=r,n=s)}return n}hitTestLandmark(t,e){let n=null,i=20;for(const s of this.network.getAllLandmarks()){const a=this.worldToScreenFull(s.worldX,s.worldZ),r=Math.hypot(a.sx-t,a.sy-e);r<i&&(i=r,n=s)}return n}hidePopup(){this.selectedJunctionId=null,this.selectedLandmarkId=null,this.elPopup.classList.add("hidden")}showLandmarkPopup(t,e,n){this.selectedJunctionId=null,this.selectedLandmarkId=t.id;const i=this.fullCanvas.clientWidth||800,s=this.fullCanvas.clientHeight||540,a=(Math.hypot(t.worldX-this.vehX,t.worldZ-this.vehZ)/1e3).toFixed(2),r=t.kind==="wuling_arch"?"經典牌樓":t.kind==="alpine_lodge"?"高山山莊":"景觀觀景台",c=this.network.findNavigationPlanToLandmark(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${t.altitudeMeters}M · ${a}KM</span>
      </div>
      <div class="popup-branches">
        <span>${t.routeCode} · ${r}</span>
      </div>
      <div class="popup-actions">
        ${c?`<button type="button" class="popup-btn primary" id="popup-lm-nav">${ne.navRoute(14)}<span>設為導航目標</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-lm-tp">${ne.teleport(14)}<span>傳送至此停靠點</span></button>
      </div>
    `;const l=Z(e+16,14,Math.max(14,i-246)),h=Z(n-36,14,Math.max(14,s-140));this.elPopup.style.left=`${l}px`,this.elPopup.style.top=`${h}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-lm-nav")?.addEventListener("click",()=>{this.callbacks.onSelectLandmarkNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-lm-tp")?.addEventListener("click",()=>{this.callbacks.onTeleportToLandmark(t),this.close()})}showJunctionPopup(t,e,n){this.selectedJunctionId=t.id;const i=this.fullCanvas.clientWidth||800,s=this.fullCanvas.clientHeight||540;t.expanded||this.network.expandJunction(t.id);const a=t.leftEdgeId!==null?this.network.edges.get(t.leftEdgeId):null,r=t.rightEdgeId!==null?this.network.edges.get(t.rightEdgeId):null,c=(Math.hypot(t.x-this.vehX,t.z-this.vehZ)/1e3).toFixed(2),l=this.network.findNavigationPlan(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${Math.round(t.altitudeMeters)}M · ${c}KM</span>
      </div>
      ${a&&r?`<div class="popup-branches">
               <span>↖ ${a.route.code} 往 ${a.destinationName}</span>
               <span>↗ ${r.route.code} 往 ${r.destinationName}</span>
             </div>`:""}
      <div class="popup-actions">
        ${l?`<button type="button" class="popup-btn primary" id="popup-nav-btn">${ne.navRoute(14)}<span>導航至此</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-tp-btn">${ne.teleport(14)}<span>傳送至此</span></button>
      </div>
    `;const h=Z(e+16,14,Math.max(14,i-236)),d=Z(n-36,14,Math.max(14,s-140));this.elPopup.style.left=`${h}px`,this.elPopup.style.top=`${d}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-nav-btn")?.addEventListener("click",()=>{this.callbacks.onSelectNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-tp-btn")?.addEventListener("click",()=>{if(t.parentEdgeId!==null){const p=this.network.getEdge(t.parentEdgeId);this.callbacks.onTeleportToEdge(p.id,Math.max(0,p.length-68),t.name)}else t.leftEdgeId!==null&&this.callbacks.onTeleportToEdge(t.leftEdgeId,12,t.name);this.close()})}getOrBuildReliefTile(t,e,n){const i=`${t},${e}`,s=this.reliefCache.get(i);if(s)return s;if(n.remaining<=0)return null;if(n.remaining--,this.reliefCache.size>=this.maxCacheTiles){const y=this.reliefCache.keys().next().value;y&&this.reliefCache.delete(y)}const a=document.createElement("canvas");a.width=ei,a.height=ei;const r=a.getContext("2d"),c=r.createImageData(ei,ei),l=c.data,h=t*Bn,d=e*Bn,p=Bn/ei,u=ei+2,m=new Float32Array(u*u),v=new Float32Array(u*u),g=new Float32Array(u*u),f=new Float32Array(u*u),M=this.network.tectonic;for(let y=0;y<u;y++){const C=d+(y-1)*p,N=y*u;for(let k=0;k<u;k++){const X=h+(k-1)*p,L=M.sampleFast(X,C);m[N+k]=L.y,v[N+k]=L.streamMask,g[N+k]=L.alluvialFloorMask,f[N+k]=L.screeMask}}const w=-.62,x=.72,b=-.52,_=Math.hypot(w,x,b),E=w/_,T=x/_,S=b/_;for(let y=0;y<ei;y++){const C=(y+1)*u;for(let N=0;N<ei;N++){const k=C+(N+1),X=m[k],L=(m[k+1]-m[k-1])/(p*2),z=(m[k+u]-m[k-u])/(p*2),ot=2.35,W=-L*ot,at=1,et=-z*ot,$=Math.hypot(W,at,et),pt=Z((W*E+at*T+et*S)/$*1.18,.3,1.28),yt=gn+X,V=Z((yt-2420)/560,0,1);let K=46+V*56,st=88+V*58,H=56+V*42;const tt=g[k];tt>.08&&(K+=tt*18,st+=tt*24,H+=tt*12);const U=f[k];if(U>.14){const I=Z((U-.14)/.65,0,.88);K=K*(1-I)+196*I,st=st*(1-I)+199*I,H=H*(1-I)+192*I}K*=pt,st*=pt,H*=pt;const ct=Math.abs((yt%30+30)%30-15);Math.abs((yt%120+120)%120-60)>57.2?(K*=.82,st*=.84,H*=.82):ct>13.7&&(K*=.92,st*=.93,H*=.92);const Pt=v[k];if(Pt>.22){const I=Z((Pt-.22)/.55,0,1);K=K*(1-I)+84*I,st=st*(1-I)+174*I,H=H*(1-I)+224*I}const Ct=(y*ei+N)*4;l[Ct]=Z(Math.round(K),0,255),l[Ct+1]=Z(Math.round(st),0,255),l[Ct+2]=Z(Math.round(H),0,255),l[Ct+3]=255}}return r.putImageData(c,0,0),this.reliefCache.set(i,a),a}update(t,e,n,i,s){this.vehX=t,this.vehZ=e,this.vehHeading=n,this.activeEdgeId=i,this.navPlan=s;const a=this.trail[this.trail.length-1];(!a||Math.hypot(t-a.x,e-a.z)>=14)&&(this.trail.push({x:t,z:e}),this.trail.length>900&&this.trail.shift());const r=this.network.getEdge(i);this.elMiniRouteBadge.textContent=r.route.code,this.elMiniRouteBadge.style.backgroundColor=r.route.shieldColor,this.elMiniDestText.textContent=s?`導航 → ${s.targetName}`:`往 ${r.destinationName}`,this.elClearNavBtn.classList.toggle("hidden",!s),this.renderMinimap(),this.isOpen&&this.renderFullMap(2)}renderMinimap(){const t=this.minimapCtx,e=this.minimapCanvas.width,n=e*.5,i=.22;t.clearRect(0,0,e,e),t.fillStyle="#2e4138",t.fillRect(0,0,e,e);const s={remaining:1},a=n/i;if(this.drawReliefTiles(t,e,e,this.vehX,this.vehZ,i,s),this.drawRoadGraph(t,e,e,this.vehX,this.vehZ,i,!1),this.trail.length>1){t.save(),t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=2.4,t.setLineDash([4,4]),t.beginPath();let r=!1;for(const c of this.trail){if(Math.abs(c.x-this.vehX)>a*1.1||Math.abs(c.z-this.vehZ)>a*1.1)continue;const l=n+(c.x-this.vehX)*i,h=n+(c.z-this.vehZ)*i;r?t.lineTo(l,h):(t.moveTo(l,h),r=!0)}t.stroke(),t.restore()}for(const r of this.network.junctions.values()){const c=n+(r.x-this.vehX)*i,l=n+(r.z-this.vehZ)*i;if(c<-12||c>e+12||l<-12||l>e+12)continue;const h=this.navPlan?.targetJunctionId===r.id;t.fillStyle=h?"#fbbf24":"#f8fafc",t.strokeStyle="#0f172a",t.lineWidth=2.2,t.beginPath(),t.arc(c,l,h?6.5:4.5,0,Math.PI*2),t.fill(),t.stroke()}for(const r of this.network.getAllLandmarks()){const c=n+(r.worldX-this.vehX)*i,l=n+(r.worldZ-this.vehZ)*i;c<-12||c>e+12||l<-12||l>e+12||(t.fillStyle="#e8a825",t.strokeStyle="#11161a",t.lineWidth=1.6,t.beginPath(),t.moveTo(c,l-4.5),t.lineTo(c+4.5,l),t.lineTo(c,l+4.5),t.lineTo(c-4.5,l),t.closePath(),t.fill(),t.stroke())}this.drawVehicleArrow(t,n,n,this.vehHeading,1)}renderFullMap(t){const e=this.fullCanvas.clientWidth,n=this.fullCanvas.clientHeight;if(e<10||n<10)return;const i=this.fullCtx,s=this.zoomPxPerMeter;i.clearRect(0,0,e,n),i.fillStyle="#293a32",i.fillRect(0,0,e,n);const a={remaining:t};this.drawReliefTiles(i,e,n,this.viewCenterX,this.viewCenterZ,s,a);const r=e*.5/s,c=n*.5/s,l=this.network.tectonic.getPeaksInBounds(this.viewCenterX-r-120,this.viewCenterX+r+120,this.viewCenterZ-c-120,this.viewCenterZ+c+120);i.save(),i.textAlign="center";for(const v of l){const g=e*.5+(v.x-this.viewCenterX)*s,f=n*.5+(v.z-this.viewCenterZ)*s;g<-40||g>e+40||f<-30||f>n+30||(i.fillStyle="#1f2d26",i.strokeStyle="rgba(240, 248, 242, 0.85)",i.lineWidth=1.4,i.beginPath(),i.moveTo(g,f-6.5),i.lineTo(g-5.5,f+4.5),i.lineTo(g+5.5,f+4.5),i.closePath(),i.fill(),i.stroke(),s>=.13&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.lineWidth=3,i.strokeStyle="rgba(15, 24, 20, 0.82)",i.strokeText(`${v.name}`,g,f+18),i.fillStyle="#e7f2ea",i.fillText(`${v.name}`,g,f+18),i.font='600 10px "Barlow Semi Condensed", sans-serif',i.strokeText(`${v.altitudeMeters}M`,g,f+30),i.fillStyle="#b9d4c4",i.fillText(`${v.altitudeMeters}M`,g,f+30)))}if(i.restore(),this.drawRoadGraph(i,e,n,this.viewCenterX,this.viewCenterZ,s,!0),this.trail.length>1){i.save(),i.strokeStyle="rgba(255, 255, 255, 0.55)",i.lineWidth=2.2,i.setLineDash([5,5]),i.beginPath();for(let v=0;v<this.trail.length;v++){const g=e*.5+(this.trail[v].x-this.viewCenterX)*s,f=n*.5+(this.trail[v].z-this.viewCenterZ)*s;v===0?i.moveTo(g,f):i.lineTo(g,f)}i.stroke(),i.restore()}i.save();for(const v of this.network.junctions.values()){const g=e*.5+(v.x-this.viewCenterX)*s,f=n*.5+(v.z-this.viewCenterZ)*s;if(g<-60||g>e+60||f<-40||f>n+40)continue;const M=this.selectedJunctionId===v.id,w=this.hoveredJunctionId===v.id,x=this.navPlan?.targetJunctionId===v.id,b=x||M?7.5:w?6.5:v.expanded?5.2:4.2;(x||M)&&(i.fillStyle="rgba(245, 178, 42, 0.28)",i.beginPath(),i.arc(g,f,b+6,0,Math.PI*2),i.fill()),i.fillStyle=x?"#fbbf24":M?"#38bdf8":v.expanded?"#ffffff":"#cbd5e1",i.strokeStyle="#0f172a",i.lineWidth=2.2,i.beginPath(),i.arc(g,f,b,0,Math.PI*2),i.fill(),i.stroke(),(s>=.12||x||M||w)&&(i.font='700 12px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3.2,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(v.name,g+10,f),i.fillStyle=x?"#fde68a":"#ffffff",i.fillText(v.name,g+10,f))}i.restore(),i.save();for(const v of this.network.getAllLandmarks()){const g=e*.5+(v.worldX-this.viewCenterX)*s,f=n*.5+(v.worldZ-this.viewCenterZ)*s;if(g<-60||g>e+60||f<-40||f>n+40)continue;const M=this.selectedLandmarkId===v.id,w=this.hoveredLandmarkId===v.id,x=this.navPlan?.targetLandmarkId===v.id;(M||w||x)&&(i.fillStyle="rgba(232, 168, 37, 0.28)",i.beginPath(),i.arc(g,f,12,0,Math.PI*2),i.fill()),i.strokeStyle="#11161a",i.lineWidth=2,i.fillStyle=x?"#f5c242":v.kind==="wuling_arch"?"#e8a825":"#f2f4f2",v.kind==="wuling_arch"?(i.beginPath(),i.moveTo(g,f-8),i.lineTo(g+8,f),i.lineTo(g,f+8),i.lineTo(g-8,f),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#11161a",i.beginPath(),i.moveTo(g,f-3),i.lineTo(g+3,f+2.5),i.lineTo(g-3,f+2.5),i.closePath(),i.fill()):v.kind==="alpine_lodge"?(i.beginPath(),i.moveTo(g,f-7.5),i.lineTo(g+7.5,f+1),i.lineTo(g+5,f+1),i.lineTo(g+5,f+7),i.lineTo(g-5,f+7),i.lineTo(g-5,f+1),i.lineTo(g-7.5,f+1),i.closePath(),i.fill(),i.stroke()):(i.beginPath(),i.moveTo(g,f+6),i.arc(g,f+6,11,-Math.PI*.78,-Math.PI*.22),i.closePath(),i.fill(),i.stroke()),(s>=.08||M||w||x)&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(v.name,g+12,f),i.fillStyle="#f5c242",i.fillText(v.name,g+12,f))}i.restore();const h=this.worldToScreenFull(this.vehX,this.vehZ);h.sx>-20&&h.sx<e+20&&h.sy>-20&&h.sy<n+20&&this.drawVehicleArrow(i,h.sx,h.sy,this.vehHeading,1.15);const d=s>.55?200:s>.25?500:s>.13?1e3:2e3;this.elScaleLabel.textContent=d>=1e3?`${d/1e3} KM`:`${d} M`,this.elScaleBar.style.width=`${Math.round(d*s)}px`;const p=this.network.edges.size,u=this.network.junctions.size,m=this.navPlan?` · 導航中：前往 ${this.navPlan.targetName}`:"";this.elFullMeta.textContent=`已探勘 ${p} 條山道、${u} 處岔路口${m}（點擊節點可導航或傳送）`}drawReliefTiles(t,e,n,i,s,a,r){const c=e*.5/a,l=n*.5/a,h=Math.floor((i-c)/Bn),d=Math.floor((i+c)/Bn),p=Math.floor((s-l)/Bn),u=Math.floor((s+l)/Bn),m=Bn*a+.8;t.imageSmoothingEnabled=!0;for(let v=p;v<=u;v++)for(let g=h;g<=d;g++){const f=this.getOrBuildReliefTile(g,v,r);if(!f)continue;const M=e*.5+(g*Bn-i)*a,w=n*.5+(v*Bn-s)*a;t.drawImage(f,M,w,m,m)}}drawRoadGraph(t,e,n,i,s,a,r){const c=e*.5/a+120,l=n*.5/a+120,h=i-c,d=i+c,p=s-l,u=s+l,m=[];for(const f of this.network.edges.values())f.maxX<h||f.minX>d||f.maxZ<p||f.minZ>u||m.push(f);t.save(),t.lineCap="round",t.lineJoin="round";const v=(f,M,w,x=!1)=>{t.strokeStyle=w,t.lineWidth=M,t.setLineDash(x?[6,5]:[]),t.beginPath();for(let _=0;_<f.nodes.length;_+=2){const E=f.nodes[_],T=e*.5+(E.x-i)*a,S=n*.5+(E.z-s)*a;_===0?t.moveTo(T,S):t.lineTo(T,S)}const b=f.nodes[f.nodes.length-1];t.lineTo(e*.5+(b.x-i)*a,n*.5+(b.z-s)*a),t.stroke()},g=r?Z(a*16,3,6.2):4.2;for(const f of m)v(f,g+2.6,"rgba(12, 18, 22, 0.85)");for(const f of m){const M=this.navPlan?.edgeIds.has(f.id)??!1,w=f.id===this.activeEdgeId;v(f,M||w?g+1:g,M?"#fbbf24":f.route.mapColor);for(const x of f.tunnels){t.strokeStyle="#0f172a",t.lineWidth=Math.max(2,g-1.4),t.setLineDash([4,4]),t.beginPath();const b=Math.max(4,Math.ceil(x.length/18));for(let _=0;_<=b;_++){const E=x.sEnter+_/b*x.length,T=f.sample(E).position,S=e*.5+(T.x-i)*a,y=n*.5+(T.z-s)*a;_===0?t.moveTo(S,y):t.lineTo(S,y)}t.stroke()}}if(t.setLineDash([]),r&&a>=.14){t.textAlign="center",t.textBaseline="middle";for(const f of m){const M=f.sample(f.length*.5).position,w=e*.5+(M.x-i)*a,x=n*.5+(M.z-s)*a;if(!(w<24||w>e-24||x<24||x>n-24)&&(t.fillStyle=f.route.shieldColor,t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.roundRect(w-22,x-9.5,44,19,6),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font='700 10.5px "Noto Sans TC", sans-serif',t.fillText(f.route.code,w,x+.5),a>=.24))for(const b of f.tunnels){const _=f.sample((b.sEnter+b.sExit)*.5).position,E=e*.5+(_.x-i)*a,T=n*.5+(_.z-s)*a-13;t.font='600 10px "Noto Sans TC", sans-serif',t.lineWidth=2.6,t.strokeStyle="rgba(12, 18, 22, 0.88)",t.strokeText(b.name,E,T),t.fillStyle="#d1fae5",t.fillText(b.name,E,T)}}}t.restore()}drawVehicleArrow(t,e,n,i,s){t.save(),t.translate(e,n),t.rotate(i),t.scale(s,s),t.fillStyle="rgba(245, 178, 42, 0.28)",t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill(),t.fillStyle="#fbbf24",t.strokeStyle="#0b1014",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-10.5),t.lineTo(7.5,8),t.lineTo(0,4.5),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}const wx={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},yx={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨",snow:"高山降雪"},Sx={off:"關閉",light:"稀疏",medium:"適中",busy:"繁忙"},_x={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},ph={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function nl(o,t){o.innerHTML=`
    <div style="position:fixed;inset:0;display:grid;place-items:center;background:#101518;color:#eef2ef;padding:24px;z-index:9999;font-family:sans-serif;">
      <div style="max-width:380px;text-align:center;line-height:1.6;">
        <h2 style="margin:0 0 8px;font-size:20px;">雲嶺 3275 啟動失敗</h2>
        <p style="margin:0 0 16px;font-size:13px;opacity:0.8;">${t}</p>
        <button type="button" onclick="location.reload()" style="padding:10px 20px;border-radius:999px;border:1px solid #e8a825;background:rgba(232,168,37,0.2);color:#ffd97d;font-size:14px;">重新載入</button>
      </div>
    </div>
  `}function bx(){const o=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!o||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches===!0,n=()=>({w:Math.max(1,Math.round(window.visualViewport?.width||window.innerWidth||document.documentElement.clientWidth||1280)),h:Math.max(1,Math.round(window.visualViewport?.height||window.innerHeight||document.documentElement.clientHeight||720))}),i={seed:"HEHUAN-3069",lightingPreset:hr(15),weatherPreset:"clear",autoWeatherCycle:!1,snowScenery:!1,timeOfDay:15,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:oo[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,trafficDensity:"light",quality:e?"low":"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};Ce.enabled=!0;let s;try{s=new Gc({canvas:o,antialias:!e,powerPreference:e?"default":"high-performance"})}catch{try{s=new Gc({canvas:o,antialias:!1,powerPreference:"default"})}catch{nl(t,"目前瀏覽器不支援 WebGL，或硬體加速已停用。請改用新版 Safari / Chrome 開啟。");return}}o.addEventListener("webglcontextlost",U=>{U.preventDefault(),nl(t,"圖形渲染環境暫時中斷（WebGL Context Lost），請點擊重新載入。")}),s.outputColorSpace=on,s.toneMapping=gh,s.toneMappingExposure=1.16,s.shadowMap.enabled=ls[i.quality].shadowsEnabled,s.shadowMap.type=sl;let a=1,r=0;const c=()=>{const{w:U,h:ct}=n(),_t=ls[i.quality],Pt=Z(Math.min(window.devicePixelRatio||1,_t.maxDpr)*a,.75,_t.maxDpr);s.setPixelRatio(Pt),s.setSize(U,ct,!1)};c();const l=new zh,h=n(),d=new pn(i.cameraFov,h.w/h.h,.14,12e3),p=Zv(s.capabilities.getMaxAnisotropy()),u=new gx(i.seed,p,ls[i.quality]);l.add(u.root);const m=new y1(p,i.trafficDensity);l.add(m.root);const v=new Vv(l,ls[i.quality]),g=Rv(),f=new Ev;f.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume);const M=new Bv(u.network,i.vehicleType);let w=Xc(i.vehicleType,i.vehiclePaintId,p);l.add(w.root);const x=new Lv;l.add(x.root),x.attachToRig(w);const b=new Pv;b.baseFov=i.cameraFov,b.setMode(i.cameraMode,w);let _=null;if(!0&&"serviceWorker"in navigator){const U="/mountain/";window.addEventListener("load",()=>{navigator.serviceWorker.register(`${U}sw.js`,{scope:U}).catch(()=>{})})}let T=null;const S=U=>{U!==i.vehicleType&&(i.vehicleType=U,l.remove(w.root),w.dispose(),w=Xc(U,i.vehiclePaintId,p),l.add(w.root),x.attachToRig(w),M.setVehicleType(U),f.setVehicleType(U),b.setMode(i.cameraMode,w),L.syncSettingsUI(i),L.showToast(`已切換載具：${_x[U]}`))},y=()=>{L.dismissEntryCue(),f.unlock()},C=U=>{i.lightingPreset=U,i.timeOfDay=su[U],i.autoTimeCycle=!1,L.syncSettingsUI(i),L.showToast(`天色：${wx[U]}`)},N=U=>{i.weatherPreset=U,i.autoWeatherCycle=!1,L.syncSettingsUI(i),L.showToast(`氣候：${yx[U]}`)},k=U=>{i.trafficDensity=U,m.setDensity(U),L.syncSettingsUI(i),L.showToast(`山道車流：${Sx[U]}`)},X=U=>{i.seed=U,T=null,m.clearAll(),x.clearAll(),u.resetSeed(U),M.resetToRoad(u.network,!0),z.resetNetwork(u.network),b.snapToTarget(),L.syncSettingsUI(i),L.showToast(`已生成全新中央山脈路網：${U}`)},L=new vx(t,i,{onSelectLightingPreset:C,onSelectWeatherPreset:N,onToggleAutoWeatherCycle:()=>{i.autoWeatherCycle=!i.autoWeatherCycle,L.syncSettingsUI(i),L.showToast(i.autoWeatherCycle?"動態天氣演變：開啟":"動態天氣演變：關閉")},onToggleSnowScenery:()=>{i.snowScenery=!i.snowScenery,L.syncSettingsUI(i),L.showToast(i.snowScenery?"冬雪地景：開啟（滿山積雪與霧淞）":"冬雪地景：關閉")},onSelectTrafficDensity:k,onSetTimeOfDay:U=>{i.timeOfDay=U,i.autoTimeCycle=!1,i.lightingPreset=hr(U)},onToggleAutoTimeCycle:()=>{i.autoTimeCycle=!i.autoTimeCycle,L.syncSettingsUI(i),L.showToast(i.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:X,onRandomizeSeed:()=>X(Tv()),onSelectVehicle:S,onSelectPaint:U=>{const ct=oo.find(_t=>_t.id===U);ct&&(i.vehiclePaintId=U,w.setPaint(ct),L.syncSettingsUI(i))},onSelectHeadlightMode:U=>{i.headlightMode=U,L.syncSettingsUI(i);const ct=U==="auto"?"自動感應":U==="on"?"常亮":"關閉";L.showToast(`車燈：${ct}`)},onResetRoad:()=>{M.resetToRoad(u.network,!1),b.snapToTarget(),L.showToast("已回正至右側車道")},onSelectCamera:U=>{i.cameraMode=U,b.setMode(U,w),L.syncSettingsUI(i),L.showToast(`鏡頭：${ph[U]}`)},onSetFov:U=>{i.cameraFov=U,b.baseFov=U},onToggleAutosteer:()=>{i.autosteer=!i.autosteer,L.syncSettingsUI(i),L.showToast(i.autosteer?`自動巡航已啟用（${i.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:U=>{i.cruiseTargetKmh=Z(i.cruiseTargetKmh+U,35,200),L.syncSettingsUI(i)},onToggleMap:()=>{L.closeDrawer(),z.toggle()},onToggleHudHidden:()=>{i.hudHidden=!i.hudHidden,i.hudHidden&&L.closeDrawer(),z.setHudHidden(i.hudHidden),L.syncSettingsUI(i)},onToggleMute:()=>{i.audioMuted=!i.audioMuted,f.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume),L.syncSettingsUI(i),L.showToast(i.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{i.musicEnabled=!i.musicEnabled,f.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume),L.syncSettingsUI(i)},onSetVolumes:(U,ct,_t)=>{i.masterVolume=U,i.ambientVolume=ct,i.musicVolume=_t,f.setVolumes(i.audioMuted,i.musicEnabled,U,ct,_t)},onSelectQuality:U=>{i.quality=U;const ct=ls[U];s.shadowMap.enabled=ct.shadowsEnabled,a=1,c(),v.applyQuality(ct),u.setQuality(ct,M.state.edgeId,M.state.roadS,M.state.position),L.syncSettingsUI(i),L.showToast(`畫質預設：${ct.label}`)},onSelectSpeedUnit:U=>{i.speedUnit=U,L.syncSettingsUI(i)},onToggleTouchControls:()=>{i.touchControlsVisible=!i.touchControlsVisible,L.syncSettingsUI(i)},onTouchInput:(U,ct,_t,Pt)=>{W.touchSteer=U,W.touchThrottle=ct,W.touchBrake=_t,W.touchDrift=Pt},onTriggerNitro:()=>{W.triggerTouchNitro()},onInstallApp:()=>{if(_){const U=_;_=null,U.prompt().then(async()=>{(await U.userChoice).outcome==="accepted"?(L.setPwaInstallState(!1,!0),L.showToast("正在安裝「雲嶺 3275」至裝置！")):L.setPwaInstallState(!1,!1)})}else{const U=/iphone|ipad|ipod/i.test(navigator.userAgent);L.showToast(U?"請點擊 Safari 下方「分享」→「加入主畫面」安裝 App":"請點擊瀏覽器網址列或選單的「安裝應用程式 / 加入主畫面」")}},onUserInteraction:y});window.addEventListener("beforeinstallprompt",U=>{U.preventDefault(),_=U,L.setPwaInstallState(!0,!1)}),window.addEventListener("appinstalled",()=>{_=null,L.setPwaInstallState(!1,!0),L.showToast("已成功安裝「雲嶺 3275」App！")});const z=new Mx(t,u.network,{onSelectNavTarget:U=>{const ct=u.network.findNavigationPlan(M.state.edgeId,U);ct?(T=ct,L.showToast(`導航已設定：前往 ${ct.targetName}`)):L.showToast("此路口位於已過路段，請直接點擊「傳送至此」")},onSelectLandmarkNavTarget:U=>{const ct=u.network.findNavigationPlanToLandmark(M.state.edgeId,U);ct?(T=ct,L.showToast(`導航已設定：前往地標「${ct.targetName}」`)):L.showToast("此地標位於已過路段，請直接點擊「傳送至此停靠點」")},onClearNavTarget:()=>{T=null,L.showToast("已取消導航路線")},onTeleportToEdge:(U,ct,_t)=>{T=null,m.clearAll(),x.clearAll(),M.teleportTo(u.network,U,ct),u.teleportPrime(U,ct,M.state.position),b.snapToTarget(),L.showToast(`已傳送至：${_t}`)},onTeleportToLandmark:U=>{T=null,m.clearAll(),x.clearAll(),i.autosteer=!1;const ct=U.turnoutSide*(3.7+Math.min(2.6,U.turnoutExtraWidth*.65));M.teleportTo(u.network,U.edgeId,Math.max(0,U.s-8),{lateralOffset:ct,stop:!0}),u.teleportPrime(U.edgeId,M.state.roadS,M.state.position),b.snapToTarget(),L.syncSettingsUI(i),L.showToast(`已停靠於「${U.name}」避車彎（按 W 出發）`)},onUserInteraction:y}),ot=["dawn","noon","sunset","twilight","night"],W=new Av(o,{onToggleAutosteer:()=>{i.autosteer=!i.autosteer,L.syncSettingsUI(i),L.showToast(i.autosteer?`自動巡航已啟用（${i.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const U=b.cycleMode(w);i.cameraMode=U,L.syncSettingsUI(i),L.showToast(`鏡頭：${ph[U]}`)},onCycleHeadlights:()=>{const U=["auto","on","off"],ct=U[(U.indexOf(i.headlightMode)+1)%U.length];i.headlightMode=ct,L.syncSettingsUI(i);const _t=ct==="auto"?"自動感應":ct==="on"?"常亮":"關閉";L.showToast(`車燈：${_t}`)},onToggleHud:()=>{i.hudHidden=!i.hudHidden,i.hudHidden&&L.closeDrawer(),z.setHudHidden(i.hudHidden),L.syncSettingsUI(i)},onResetRoad:()=>{M.resetToRoad(u.network,!1),b.snapToTarget(),L.showToast("已回正至右側車道")},onAdjustCruise:U=>{i.cruiseTargetKmh=Z(i.cruiseTargetKmh+U,35,200),L.syncSettingsUI(i)},onToggleMap:()=>{L.closeDrawer(),z.toggle()},onToggleMute:()=>{i.audioMuted=!i.audioMuted,f.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume),L.syncSettingsUI(i),L.showToast(i.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleHelp:()=>{z.isOpen&&z.close(),L.toggleDrawer("help")},onCloseDrawer:()=>{z.isOpen&&z.close(),L.closeDrawer()},onQuickLightingPreset:U=>{U>=0&&U<ot.length&&C(ot[U])},onPointerDrag:(U,ct)=>b.onPointerDrag(U,ct),onPointerUp:()=>b.onPointerUp(),onWheel:U=>b.onWheel(U),onFirstInteraction:y}),at=()=>{const{w:U,h:ct}=n();d.aspect=U/ct,d.updateProjectionMatrix(),c()};window.addEventListener("resize",at),window.addEventListener("orientationchange",()=>window.setTimeout(at,120)),window.addEventListener("pageshow",at),window.visualViewport?.addEventListener("resize",at);let et=performance.now(),$=0,pt=60,yt=0,V=0,K=0,st=-1;const H={speedKmh:62,avg5kmKmh:62,odometerKm:0,altitudeMeters:2640,gradePercent:0,zoneName:"紅檜扁柏神木霧林帶",zoneId:"cypress",autosteer:i.autosteer,cruiseTargetKmh:i.cruiseTargetKmh,headlightsActive:!1,cameraMode:i.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,routeCode:"台14甲",routeDest:"大禹嶺",upcomingFork:null,navTargetName:null,nearbyLandmarkName:null,inTurnout:!1,snowShedFactor:0,resolvedWeatherName:"晴朗通透",fps:60,isDrifting:!1,driftTier:0,nitroCharge:.35,nitroCount:1,nitroActive:!1,miniBoostActive:!1,cwwBoostActive:!1},tt=U=>{requestAnimationFrame(tt);const ct=(U-et)*.001;et=U;const _t=Math.min(Math.max(ct,.001),.05);$+=_t,ct>.001&&(pt=pt*.92+1/ct*.08),r+=_t,r>1.6&&(r=0,pt<47&&a>.76?(a=Math.max(.75,a-.12),c()):pt>57&&a<1&&(a=Math.min(1,a+.08),c())),i.autoTimeCycle&&(i.timeOfDay=(i.timeOfDay+_t*.22)%24,i.lightingPreset=hr(i.timeOfDay));const Pt=z.isOpen?{throttle:0,brake:0,steer:0,handbrake:!1,drift:!1,nitro:!1}:W.getDrivingInput(),{disengagedAutosteer:Ct,enteredEdge:I,arrivedAtTarget:Zt,collidedWithTraffic:Mt,triggeredBoost:xt,bankedNitroCanister:ut}=M.update(_t,u.network,Pt,i.autosteer,i.cruiseTargetKmh,T,m);Ct&&(i.autosteer=!1,L.syncSettingsUI(i),L.showToast("已切換為手動駕駛")),xt&&(f.playBoostIgnition(xt),xt==="cww"&&L.showToast("CWW 雙噴氮氣疊加超噴！！")),ut&&(f.playNitroCharged(),L.showToast("N2O 氮氣集氣完成！（按 Ctrl / X / N2O 噴射）")),Mt&&f.playHorn(),Zt&&T?(L.showToast(`已抵達導航點：${T.targetName}`),T=null):I&&(L.showToast(`駛入 ${I.route.code} · 往 ${I.destinationName}`),T&&!T.edgeIds.has(I.id)&&(T=u.network.findNavigationPlan(I.id,T.targetJunctionId)));const rt=M.state,vt=u.network.getEdge(rt.edgeId),D=rt.roadSample.tunnelFactor>.25?1:0;if(V=Li.lerp(V,D,1-Math.exp(-6.5*_t)),K=Li.lerp(K,rt.roadSample.snowShedFactor,1-Math.exp(-6.5*_t)),D>.5){for(const Gt of vt.tunnels)if(rt.roadS>=Gt.sEnter-2&&rt.roadS<=Gt.sExit&&Gt.id!==st){st=Gt.id,L.showToast(`進入 ${Gt.name}（${Math.round(Gt.length)}M）`);break}}u.updateStreaming(rt.edgeId,rt.roadS,rt.position);const A=v.update(_t,$,i.timeOfDay,i.weatherPreset,rt.position,s,i.autoWeatherCycle,i.snowScenery,rt.roadSample.altitudeMeters);w.root.position.copy(rt.position),w.root.quaternion.copy(rt.quaternion),w.bodyGroup.rotation.set(rt.bodyPitch,0,rt.bodyRoll);const nt=-rt.steerAngle*.42;for(const Gt of w.frontWheelPivots)Gt.rotation.y=nt;for(const Gt of w.spinningWheels)Gt.rotation.x=-rt.wheelSpin;w.steeringWheel&&(w.steeringWheel.rotation.z=-rt.steerAngle*1.45),x.update(_t,$,w,rt,i.cameraMode==="cockpit");const Q=V>.08||rt.roadSample.portalDist>-24&&rt.roadSample.portalDist<0,wt=i.headlightMode==="on"||i.headlightMode==="auto"&&(A.autoHeadlightsNeeded||Q);w.setLights(wt,rt.brakingApplied,Math.max(A.nightFactor,V*.92));const gt=Math.abs(rt.speedMs)*3.6;i.cameraMode==="cockpit"&&w.updateDashboard(gt,rt.roadSample.altitudeMeters,i.autosteer,rt.throttleApplied,wt),b.update(_t,$,d,w,rt);const Y=Math.max(A.nightFactor,A.fogFactor*.85,A.rainFactor*.72);m.update(_t,u.network,rt.edgeId,rt.roadS,rt.position,A.autoHeadlightsNeeded,Y),u.updateEnvironment(_t,$,rt.position,d.position,A,i.weatherPreset,V,rt.edgeId,rt.roadS,rt.position,rt.forward,wt,K);const F=u.getWaterAudioIntensity(rt.position,rt.roadSample.bridgeFactor),q=rt.cwwBoostActive?1.35:rt.nitroTimer>.01?1:rt.miniBoostTimer>.01?.62:0;f.update(_t,gt,rt.throttleApplied,rt.roadSample.altitudeMeters,A.rainFactor,F,V,rt.driftIntensity,q,K,A.snowAccumulation,rt.roadSample.snowShedPillarSpacing),u.renderPlanarReflection(s,l,d,rt.edgeId,rt.roadS,A.rainFactor,V),s.render(l,d);const B=1-Math.max(V,K)*.95,dt=i.cameraMode==="cockpit"||i.cameraMode==="hood",bt=A.rainFactor*B*(i.cameraMode==="cockpit"?1:.48),Nt=A.snowFactor*B*(i.cameraMode==="cockpit"?1:.52),It=Math.max(A.fogFactor,A.rainFactor*.65,A.snowFactor*.45)*B;if(dt&&i.quality!=="low"&&(bt>.03||Nt>.03||It>.12)){const Gt=g.uniforms;Gt.uTime.value=$,Gt.uRainIntensity.value=bt,Gt.uSnowIntensity.value=Nt,Gt.uMistIntensity.value=It,Gt.uSpeedFactor.value=Z(gt/90,0,1.2),Gt.uAspect.value=window.innerWidth/Math.max(1,window.innerHeight),Gt.uFogTint.value.copy(A.horizonFogColor),Gt.uHeadlightGlow.value=wt?1:0,s.autoClear=!1,s.clearDepth(),s.render(g.scene,g.camera),s.autoClear=!0}if(yt++,yt%3===0){const Gt=u.network.tectonic.sampleEcosystem(rt.position.x,rt.position.z,rt.roadSample.altitudeMeters);H.speedKmh=gt,H.avg5kmKmh=rt.avg5kmKmh,H.odometerKm=rt.odometerMeters/1e3,H.altitudeMeters=rt.roadSample.altitudeMeters,H.gradePercent=rt.roadSample.grade*100,H.zoneName=Gt.name,H.zoneId=Gt.id,H.autosteer=i.autosteer,H.cruiseTargetKmh=i.cruiseTargetKmh,H.headlightsActive=wt,H.cameraMode=i.cameraMode,H.steeringAngle=rt.steerAngle,H.throttle=rt.throttleApplied,H.brake=rt.brakingApplied?1:0,H.upcomingCurvePoints=u.network.getUpcomingCurve(rt.edgeId,rt.roadS,rt.selectedBranch,240,18),H.roadS=rt.roadS,H.routeCode=vt.route.code,H.routeDest=vt.destinationName;let Yt=null,le=120;for(const J of vt.landmarks){const zt=Math.abs(J.s-rt.roadS);zt<=le&&(le=zt,Yt=`${J.name} · ${J.altitudeMeters}M`)}H.nearbyLandmarkName=Yt,H.inTurnout=rt.roadSample.turnoutExtraLeft>.25||rt.roadSample.turnoutExtraRight>.25,H.upcomingFork=null,H.navTargetName=T?.targetName??null,H.snowShedFactor=K,H.resolvedWeatherName=A.activeWeatherLabel,H.fps=pt,H.isDrifting=rt.isDrifting,H.driftTier=rt.driftTier,H.nitroCharge=rt.nitroCharge,H.nitroCount=rt.nitroCount,H.nitroActive=rt.nitroTimer>.01,H.miniBoostActive=rt.miniBoostTimer>.01,H.cwwBoostActive=rt.cwwBoostActive,L.updateTelemetry(H,i.timeOfDay),(yt%6===0||z.isOpen)&&z.update(rt.position.x,rt.position.z,rt.roadSample.heading+rt.headingOffset,rt.edgeId,T)}};requestAnimationFrame(tt)}try{bx()}catch(o){const t=document.getElementById("hud-root");if(t){const e=o instanceof Error?o.message:String(o);nl(t,`啟動時發生錯誤：${e}`)}}
