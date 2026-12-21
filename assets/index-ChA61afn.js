(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hr="175",Xh=0,fl=1,qh=2,Wr=1,Yh=2,qn=3,Jn=0,ln=1,ze=2,ai=0,as=1,cs=2,pl=3,ml=4,$h=5,_i=100,Zh=101,Jh=102,Kh=103,jh=104,Qh=200,tu=201,eu=202,nu=203,Ka=204,ja=205,iu=206,su=207,ou=208,au=209,ru=210,lu=211,cu=212,hu=213,uu=214,Qa=0,tr=1,er=2,hs=3,nr=4,ir=5,sr=6,or=7,th=0,du=1,fu=2,ri=0,pu=1,mu=2,gu=3,eh=4,vu=5,xu=6,Mu=7,nh=300,us=301,ds=302,ar=303,rr=304,na=306,Ti=1e3,Ei=1001,lr=1002,mn=1003,yu=1004,eo=1005,En=1006,ha=1007,oi=1008,Kn=1009,ih=1010,sh=1011,Vs=1012,Vr=1013,Ai=1014,Ln=1015,Qs=1016,Xr=1017,qr=1018,Xs=1020,oh=35902,ah=1021,rh=1022,An=1023,lh=1024,ch=1025,qs=1026,Ys=1027,Yr=1028,$r=1029,hh=1030,Zr=1031,Jr=1033,Oo=33776,Bo=33777,Go=33778,Ho=33779,cr=35840,hr=35841,ur=35842,dr=35843,fr=36196,pr=37492,mr=37496,gr=37808,vr=37809,xr=37810,Mr=37811,yr=37812,wr=37813,Sr=37814,_r=37815,br=37816,Tr=37817,Er=37818,Ar=37819,Cr=37820,Rr=37821,Wo=36492,Pr=36494,Lr=36495,uh=36283,Dr=36284,Ir=36285,Fr=36286,wu=3200,Su=3201,dh=0,_u=1,Pn="",Qe="srgb",fs="srgb-linear",$o="linear",Ne="srgb",Ui=7680,gl=519,bu=512,Tu=513,Eu=514,fh=515,Au=516,Cu=517,Ru=518,Pu=519,Nr=35044,vl="300 es",$n=2e3,Zo=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xl=1234567;const zs=Math.PI/180,ps=180/Math.PI;function Dn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[o&255]+en[o>>8&255]+en[o>>16&255]+en[o>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function _e(o,t,e){return Math.max(t,Math.min(e,o))}function Kr(o,t){return(o%t+t)%t}function Lu(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Du(o,t,e){return o!==t?(e-o)/(t-o):0}function Os(o,t,e){return(1-e)*o+e*t}function Iu(o,t,e,n){return Os(o,t,1-Math.exp(-e*n))}function Fu(o,t=1){return t-Math.abs(Kr(o,t*2)-t)}function Nu(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Uu(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function ku(o,t){return o+Math.floor(Math.random()*(t-o+1))}function zu(o,t){return o+Math.random()*(t-o)}function Ou(o){return o*(.5-Math.random())}function Bu(o){o!==void 0&&(xl=o);let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gu(o){return o*zs}function Hu(o){return o*ps}function Wu(o){return(o&o-1)===0&&o!==0}function Vu(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Xu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function qu(o,t,e,n,i){const s=Math.cos,a=Math.sin,r=s(e/2),l=a(e/2),c=s((t+n)/2),u=a((t+n)/2),h=s((t-n)/2),p=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":o.set(r*u,l*h,l*p,r*c);break;case"YZY":o.set(l*p,r*u,l*h,r*c);break;case"ZXZ":o.set(l*h,l*p,r*u,r*c);break;case"XZX":o.set(r*u,l*g,l*f,r*c);break;case"YXY":o.set(l*f,r*u,l*g,r*c);break;case"ZYZ":o.set(l*g,l*f,r*u,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ie(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const rs={DEG2RAD:zs,RAD2DEG:ps,generateUUID:Dn,clamp:_e,euclideanModulo:Kr,mapLinear:Lu,inverseLerp:Du,lerp:Os,damp:Iu,pingpong:Fu,smoothstep:Nu,smootherstep:Uu,randInt:ku,randFloat:zu,randFloatSpread:Ou,seededRandom:Bu,degToRad:Gu,radToDeg:Hu,isPowerOfTwo:Wu,ceilPowerOfTwo:Vu,floorPowerOfTwo:Xu,setQuaternionFromProperEuler:qu,normalize:Ie,denormalize:Tn};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,n,i,s,a,r,l,c){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,l,c)}set(t,e,n,i,s,a,r,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=r,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],x=i[0],m=i[3],d=i[6],y=i[1],M=i[4],v=i[7],b=i[2],S=i[5],E=i[8];return s[0]=a*x+r*y+l*b,s[3]=a*m+r*M+l*S,s[6]=a*d+r*v+l*E,s[1]=c*x+u*y+h*b,s[4]=c*m+u*M+h*S,s[7]=c*d+u*v+h*E,s[2]=p*x+f*y+g*b,s[5]=p*m+f*M+g*S,s[8]=p*d+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*r*c-n*s*u+n*r*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=u*a-r*c,p=r*l-u*s,f=c*s-a*l,g=e*h+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(i*c-u*n)*x,t[2]=(r*n-i*a)*x,t[3]=p*x,t[4]=(u*e-i*l)*x,t[5]=(i*s-r*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-i*c,i*l,-i*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new xe;function ph(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function $s(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Yu(){const o=$s("canvas");return o.style.display="block",o}const Ml={};function Vo(o){o in Ml||(Ml[o]=!0,console.warn(o))}function $u(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Zu(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ju(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const yl=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){const o={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ne&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?$o:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[fs]:{primaries:t,whitePoint:n,transfer:$o,toXYZ:yl,fromXYZ:wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:yl,fromXYZ:wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),o}const Ce=Ku();function Zn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ls(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ki;class ju{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=$s("canvas")),ki.width=t.width,ki.height=t.height;const i=ki.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$s("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Zn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qu=0;class jr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?s.push(da(i[a].image)):s.push(da(i[a]))}else s=da(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function da(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ju.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let td=0;class tn extends xs{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Ei,i=Ei,s=En,a=oi,r=An,l=Kn,c=tn.DEFAULT_ANISOTROPY,u=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Dn(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=nh;tn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,i=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],h=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,b=(d+1)/2,S=(u+p)/4,E=(h+x)/4,R=(g+m)/4;return M>v&&M>b?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=S/n,s=E/n):v>b?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=R/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=E/s,i=R/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(p-u)/y,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ed extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends ed{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mh extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nd extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const p=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(r===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==p||c!==f||u!==g){let m=1-r;const d=l*p+c*f+u*g+h*x,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const b=Math.sqrt(M),S=Math.atan2(b,d*y);m=Math.sin(m*S)/b,r=Math.sin(r*S)/b}const v=r*y;if(l=l*m+p*v,c=c*m+f*v,u=u*m+g*v,h=h*m+x*v,m===1-r){const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,a){const r=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[a],p=s[a+1],f=s[a+2],g=s[a+3];return t[e]=r*g+u*h+l*f-c*p,t[e+1]=l*g+u*p+c*h-r*f,t[e+2]=c*g+u*f+r*p-l*h,t[e+3]=u*g-r*h-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(i/2),h=r(s/2),p=l(n/2),f=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"YZX":this._x=p*u*h+c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h-p*f*g;break;case"XZY":this._x=p*u*h-c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],l=e[9],c=e[2],u=e[6],h=e[10],p=n+r+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>r&&n>h){const f=2*Math.sqrt(1+n-r-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(r>h){const f=2*Math.sqrt(1+r-n-h);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-r);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,r=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*r+i*c-s*l,this._y=i*u+a*l+s*r-n*c,this._z=s*u+a*c+n*l-i*r,this._w=a*u-n*r-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,r),h=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=a*h+this._w*p,this._x=n*h+this._x*p,this._y=i*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*i-r*n),u=2*(r*e-s*i),h=2*(s*n-a*e);return this.x=e+l*c+a*h-r*u,this.y=n+l*u+r*c-s*h,this.z=i+l*h+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,r=e.y,l=e.z;return this.x=i*l-s*r,this.y=s*a-n*l,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new F,Sl=new sn;class Di{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),io.subVectors(this.max,Ss),zi.subVectors(t.a,Ss),Oi.subVectors(t.b,Ss),Bi.subVectors(t.c,Ss),Qn.subVectors(Oi,zi),ti.subVectors(Bi,Oi),fi.subVectors(zi,Bi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-fi.z,fi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,fi.z,0,-fi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-fi.y,fi.x,0];return!pa(e,zi,Oi,Bi,io)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,zi,Oi,Bi,io))?!1:(so.crossVectors(Qn,ti),e=[so.x,so.y,so.z],pa(e,zi,Oi,Bi,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bn=[new F,new F,new F,new F,new F,new F,new F,new F],Sn=new F,no=new Di,zi=new F,Oi=new F,Bi=new F,Qn=new F,ti=new F,fi=new F,Ss=new F,io=new F,so=new F,pi=new F;function pa(o,t,e,n,i){for(let s=0,a=o.length-3;s<=a;s+=3){pi.fromArray(o,s);const r=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}const id=new Di,_s=new F,ma=new F;class Ii{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_s,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(ma)),this.expandByPoint(_s.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new F,ga=new F,oo=new F,ei=new F,va=new F,ao=new F,xa=new F;class Qr{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ga.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(ga);const s=t.distanceTo(e)*.5,a=-this.direction.dot(oo),r=ei.dot(this.direction),l=-ei.dot(oo),c=ei.lengthSq(),u=Math.abs(1-a*a);let h,p,f,g;if(u>0)if(h=a*l-r,p=a*r-l,g=s*u,h>=0)if(p>=-g)if(p<=g){const x=1/u;h*=x,p*=x,f=h*(h+a*p+2*r)+p*(a*h+p+2*l)+c}else p=s,h=Math.max(0,-(a*p+r)),f=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(a*p+r)),f=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-a*s+r)),p=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(h=Math.max(0,-(a*s+r)),p=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+p*(p+2*l)+c);else p=a>0?-s:s,h=Math.max(0,-(a*p+r)),f=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ga).addScaledVector(oo,p),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,r,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),u>=0?(s=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),h>=0?(r=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(r=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,s){va.subVectors(e,t),ao.subVectors(n,t),xa.crossVectors(va,ao);let a=this.direction.dot(xa),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;ei.subVectors(this.origin,t);const l=r*this.direction.dot(ao.crossVectors(ei,ao));if(l<0)return null;const c=r*this.direction.dot(va.cross(ei));if(c<0||l+c>a)return null;const u=-r*ei.dot(xa);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,s,a,r,l,c,u,h,p,f,g,x,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,l,c,u,h,p,f,g,x,m)}set(t,e,n,i,s,a,r,l,c,u,h,p,f,g,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=a,d[9]=r,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Gi.setFromMatrixColumn(t,0).length(),s=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const p=a*u,f=a*h,g=r*u,x=r*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=p-x*c,e[9]=-r*l,e[2]=x-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*u,f=l*h,g=c*u,x=c*h;e[0]=p+x*r,e[4]=g*r-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-r,e[2]=f*r-g,e[6]=x+p*r,e[10]=a*l}else if(t.order==="ZXY"){const p=l*u,f=l*h,g=c*u,x=c*h;e[0]=p-x*r,e[4]=-a*h,e[8]=g+f*r,e[1]=f+g*r,e[5]=a*u,e[9]=x-p*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const p=a*u,f=a*h,g=r*u,x=r*h;e[0]=l*u,e[4]=g*c-f,e[8]=p*c+x,e[1]=l*h,e[5]=x*c+p,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,f=a*c,g=r*l,x=r*c;e[0]=l*u,e[4]=x-p*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-r*u,e[2]=-c*u,e[6]=f*h+g,e[10]=p-x*h}else if(t.order==="XZY"){const p=a*l,f=a*c,g=r*l,x=r*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=p*h+x,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=r*u,e[10]=x*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,od)}lookAt(t,e,n){const i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ni.crossVectors(n,fn),ni.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ni.crossVectors(n,fn)),ni.normalize(),ro.crossVectors(fn,ni),i[0]=ni.x,i[4]=ro.x,i[8]=fn.x,i[1]=ni.y,i[5]=ro.y,i[9]=fn.y,i[2]=ni.z,i[6]=ro.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],M=n[7],v=n[11],b=n[15],S=i[0],E=i[4],R=i[8],_=i[12],w=i[1],T=i[5],N=i[9],k=i[13],W=i[2],O=i[6],H=i[10],nt=i[14],V=i[3],it=i[7],j=i[11],Z=i[15];return s[0]=a*S+r*w+l*W+c*V,s[4]=a*E+r*T+l*O+c*it,s[8]=a*R+r*N+l*H+c*j,s[12]=a*_+r*k+l*nt+c*Z,s[1]=u*S+h*w+p*W+f*V,s[5]=u*E+h*T+p*O+f*it,s[9]=u*R+h*N+p*H+f*j,s[13]=u*_+h*k+p*nt+f*Z,s[2]=g*S+x*w+m*W+d*V,s[6]=g*E+x*T+m*O+d*it,s[10]=g*R+x*N+m*H+d*j,s[14]=g*_+x*k+m*nt+d*Z,s[3]=y*S+M*w+v*W+b*V,s[7]=y*E+M*T+v*O+b*it,s[11]=y*R+M*N+v*H+b*j,s[15]=y*_+M*k+v*nt+b*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],l=t[9],c=t[13],u=t[2],h=t[6],p=t[10],f=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+s*l*h-i*c*h-s*r*p+n*c*p+i*r*f-n*l*f)+x*(+e*l*f-e*c*p+s*a*p-i*a*f+i*c*u-s*l*u)+m*(+e*c*h-e*r*f-s*a*h+n*a*f+s*r*u-n*c*u)+d*(-i*r*u-e*l*h+e*r*p+i*a*h-n*a*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=t[9],p=t[10],f=t[11],g=t[12],x=t[13],m=t[14],d=t[15],y=h*m*c-x*p*c+x*l*f-r*m*f-h*l*d+r*p*d,M=g*p*c-u*m*c-g*l*f+a*m*f+u*l*d-a*p*d,v=u*x*c-g*h*c+g*r*f-a*x*f-u*r*d+a*h*d,b=g*h*l-u*x*l-g*r*p+a*x*p+u*r*m-a*h*m,S=e*y+n*M+i*v+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=y*E,t[1]=(x*p*s-h*m*s-x*i*f+n*m*f+h*i*d-n*p*d)*E,t[2]=(r*m*s-x*l*s+x*i*c-n*m*c-r*i*d+n*l*d)*E,t[3]=(h*l*s-r*p*s-h*i*c+n*p*c+r*i*f-n*l*f)*E,t[4]=M*E,t[5]=(u*m*s-g*p*s+g*i*f-e*m*f-u*i*d+e*p*d)*E,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*d-e*l*d)*E,t[7]=(a*p*s-u*l*s+u*i*c-e*p*c-a*i*f+e*l*f)*E,t[8]=v*E,t[9]=(g*h*s-u*x*s-g*n*f+e*x*f+u*n*d-e*h*d)*E,t[10]=(a*x*s-g*r*s+g*n*c-e*x*c-a*n*d+e*r*d)*E,t[11]=(u*r*s-a*h*s-u*n*c+e*h*c+a*n*f-e*r*f)*E,t[12]=b*E,t[13]=(u*x*i-g*h*i+g*n*p-e*x*p-u*n*m+e*h*m)*E,t[14]=(g*r*i-a*x*i-g*n*l+e*x*l+a*n*m-e*r*m)*E,t[15]=(a*h*i-u*r*i+u*n*l-e*h*l-a*n*p+e*r*p)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,r=t.y,l=t.z,c=s*a,u=s*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,u*r+n,u*l-i*a,0,c*l-i*r,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,r=e._z,l=e._w,c=s+s,u=a+a,h=r+r,p=s*c,f=s*u,g=s*h,x=a*u,m=a*h,d=r*h,y=l*c,M=l*u,v=l*h,b=n.x,S=n.y,E=n.z;return i[0]=(1-(x+d))*b,i[1]=(f+v)*b,i[2]=(g-M)*b,i[3]=0,i[4]=(f-v)*S,i[5]=(1-(p+d))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(g+M)*E,i[9]=(m-y)*E,i[10]=(1-(p+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Gi.set(i[0],i[1],i[2]).length();const a=Gi.set(i[4],i[5],i[6]).length(),r=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const c=1/s,u=1/a,h=1/r;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,e.setFromRotationMatrix(_n),n.x=s,n.y=a,n.z=r,this}makePerspective(t,e,n,i,s,a,r=$n){const l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i);let f,g;if(r===$n)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(r===Zo)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=$n){const l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(a-s),p=(e+t)*c,f=(n+i)*u;let g,x;if(r===$n)g=(a+s)*h,x=-2*h;else if(r===Zo)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new F,_n=new ue,sd=new F(0,0,0),od=new F(1,1,1),ni=new F,ro=new F,fn=new F,_l=new ue,bl=new sn;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],r=i[8],l=i[1],c=i[5],u=i[9],h=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const Tl=new F,Hi=new sn,Hn=new ue,lo=new F,bs=new F,rd=new F,ld=new sn,El=new F(1,0,0),Al=new F(0,1,0),Cl=new F(0,0,1),Rl={type:"added"},cd={type:"removed"},Wi={type:"childadded",child:null},Ma={type:"childremoved",child:null};class Ge extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new F,e=new gn,n=new sn,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new xe}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(bs,lo,this.up):Hn.lookAt(lo,bs,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),Hi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(s(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(r){const l=[];for(const c in r){const u=r[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ge.DEFAULT_UP=new F(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new F,Wn=new F,ya=new F,Vn=new F,Vi=new F,Xi=new F,Pl=new F,wa=new F,Sa=new F,_a=new F,ba=new Ue,Ta=new Ue,Ea=new Ue;class wn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){bn.subVectors(i,e),Wn.subVectors(n,e),ya.subVectors(t,e);const a=bn.dot(bn),r=bn.dot(Wn),l=bn.dot(ya),c=Wn.dot(Wn),u=Wn.dot(ya),h=a*c-r*r;if(h===0)return s.set(0,0,0),null;const p=1/h,f=(c*l-r*u)*p,g=(a*u-r*l)*p;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,s,a,r,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(r,Vn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return ba.setScalar(0),Ta.setScalar(0),Ea.setScalar(0),ba.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,n),Ea.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ba,s.x),a.addScaledVector(Ta,s.y),a.addScaledVector(Ea,s.z),a}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Wn.subVectors(t,e),bn.cross(Wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),bn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,r;Vi.subVectors(i,n),Xi.subVectors(s,n),wa.subVectors(t,n);const l=Vi.dot(wa),c=Xi.dot(wa);if(l<=0&&c<=0)return e.copy(n);Sa.subVectors(t,i);const u=Vi.dot(Sa),h=Xi.dot(Sa);if(u>=0&&h<=u)return e.copy(i);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Vi,a);_a.subVectors(t,s);const f=Vi.dot(_a),g=Xi.dot(_a);if(g>=0&&f<=g)return e.copy(s);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(Xi,r);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Pl.subVectors(s,i),r=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(Pl,r);const d=1/(m+x+p);return a=x*d,r=p*d,e.copy(n).addScaledVector(Vi,a).addScaledVector(Xi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},co={h:0,s:0,l:0};function Aa(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class q{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=Kr(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Aa(a,s,t+1/3),this.g=Aa(a,s,t),this.b=Aa(a,s,t-1/3)}return Ce.toWorkingColorSpace(this,i),this}setStyle(t,e=Qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ce.fromWorkingColorSpace(nn.copy(this),t),Math.round(_e(nn.r*255,0,255))*65536+Math.round(_e(nn.g*255,0,255))*256+Math.round(_e(nn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(nn.copy(this),e);const n=nn.r,i=nn.g,s=nn.b,a=Math.max(n,i,s),r=Math.min(n,i,s);let l,c;const u=(r+a)/2;if(r===a)l=0,c=0;else{const h=a-r;switch(c=u<=.5?h/(a+r):h/(2-a-r),a){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Qe){Ce.fromWorkingColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,i=nn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(co);const n=Os(ii.h,co.h,e),i=Os(ii.s,co.s,e),s=Os(ii.l,co.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new q;q.NAMES=vh;let hd=0;class li extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=as,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=ja,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fi extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new F,ho=new Bt;let ud=0;class ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nr,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nr&&(t.usage=this.usage),t}}class xh extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mh extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class He extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dd=0;const yn=new ue,Ca=new Ge,qi=new F,pn=new Di,Ts=new Di,je=new F;class ke extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Mh:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new xe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const r=e[s];Ts.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(pn.min,Ts.min),pn.expandByPoint(je),je.addVectors(pn.max,Ts.max),pn.expandByPoint(je)):(pn.expandByPoint(Ts.min),pn.expandByPoint(Ts.max))}pn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)je.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(je));if(e)for(let s=0,a=e.length;s<a;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)je.fromBufferAttribute(r,c),l&&(qi.fromBufferAttribute(t,c),je.add(qi)),i=Math.max(i,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let R=0;R<n.count;R++)r[R]=new F,l[R]=new F;const c=new F,u=new F,h=new F,p=new Bt,f=new Bt,g=new Bt,x=new F,m=new F;function d(R,_,w){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,w),p.fromBufferAttribute(s,R),f.fromBufferAttribute(s,_),g.fromBufferAttribute(s,w),u.sub(c),h.sub(c),f.sub(p),g.sub(p);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),r[R].add(x),r[_].add(x),r[w].add(x),l[R].add(m),l[_].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,_=y.length;R<_;++R){const w=y[R],T=w.start,N=w.count;for(let k=T,W=T+N;k<W;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new F,v=new F,b=new F,S=new F;function E(R){b.fromBufferAttribute(i,R),S.copy(b);const _=r[R];M.copy(_),M.sub(b.multiplyScalar(b.dot(_))).normalize(),v.crossVectors(S,_);const T=v.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,T)}for(let R=0,_=y.length;R<_;++R){const w=y[R],T=w.start,N=w.count;for(let k=T,W=T+N;k<W;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const i=new F,s=new F,a=new F,r=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),r.add(u),l.add(u),c.add(u),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(r,l){const c=r.array,u=r.itemSize,h=r.normalized,p=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){r.isInterleavedBufferAttribute?f=l[x]*r.data.stride+r.offset:f=l[x]*u;for(let d=0;d<u;d++)p[g++]=c[f++]}return new ce(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let u=0,h=c.length;u<h;u++){const p=c[u],f=t(p,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new ue,mi=new Qr,uo=new Ii,Dl=new F,fo=new F,po=new F,mo=new F,Ra=new F,go=new F,Il=new F,vo=new F;class ct extends Ge{constructor(t=new ke,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(s&&r){go.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=r[l],h=s[l];u!==0&&(Ra.fromBufferAttribute(h,t),a?go.addScaledVector(Ra,u):go.addScaledVector(Ra.sub(e),u))}e.add(go)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),mi.copy(t.ray).recast(t.near),!(uo.containsPoint(mi.origin)===!1&&(mi.intersectSphere(uo,Dl)===null||mi.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Ll.copy(s).invert(),mi.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){const S=r.getX(v),E=r.getX(v+1),R=r.getX(v+2);i=xo(this,d,t,n,c,u,h,S,E,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(r.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){const y=r.getX(m),M=r.getX(m+1),v=r.getX(m+2);i=xo(this,a,t,n,c,u,h,y,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){const S=v,E=v+1,R=v+2;i=xo(this,d,t,n,c,u,h,S,E,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){const y=m,M=m+1,v=m+2;i=xo(this,a,t,n,c,u,h,y,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function fd(o,t,e,n,i,s,a,r){let l;if(t.side===ln?l=n.intersectTriangle(a,s,i,!0,r):l=n.intersectTriangle(i,s,a,t.side===Jn,r),l===null)return null;vo.copy(r),vo.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:o}}function xo(o,t,e,n,i,s,a,r,l,c){o.getVertexPosition(r,fo),o.getVertexPosition(l,po),o.getVertexPosition(c,mo);const u=fd(o,t,e,n,fo,po,mo,Il);if(u){const h=new F;wn.getBarycoord(Il,fo,po,mo,h),i&&(u.uv=wn.getInterpolatedAttribute(i,r,l,c,h,new Bt)),s&&(u.uv1=wn.getInterpolatedAttribute(s,r,l,c,h,new Bt)),a&&(u.normal=wn.getInterpolatedAttribute(a,r,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:r,b:l,c,normal:new F,materialIndex:0};wn.getNormal(fo,po,mo,p.normal),u.face=p,u.barycoord=h}return u}class bt extends ke{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(h,2));function g(x,m,d,y,M,v,b,S,E,R,_){const w=v/E,T=b/R,N=v/2,k=b/2,W=S/2,O=E+1,H=R+1;let nt=0,V=0;const it=new F;for(let j=0;j<H;j++){const Z=j*T-k;for(let at=0;at<O;at++){const _t=at*w-N;it[x]=_t*y,it[m]=Z*M,it[d]=W,c.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[d]=S>0?1:-1,u.push(it.x,it.y,it.z),h.push(at/E),h.push(1-j/R),nt+=1}}for(let j=0;j<R;j++)for(let Z=0;Z<E;Z++){const at=p+Z+O*j,_t=p+Z+O*(j+1),D=p+(Z+1)+O*(j+1),X=p+(Z+1)+O*j;l.push(at,_t,X),l.push(_t,D,X),V+=6}r.addGroup(f,V,_),f+=V,p+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function rn(o){const t={};for(let e=0;e<o.length;e++){const n=ms(o[e]);for(const i in n)t[i]=n[i]}return t}function pd(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function yh(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const md={clone:ms,merge:rn};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wh extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new F,Fl=new Bt,Nl=new Bt;class un extends wh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Nl),e.subVectors(Nl,Fl)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yi=-90,$i=1;class xd extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(Yi,$i,t,e);i.layers=this.layers,this.add(i);const s=new un(Yi,$i,t,e);s.layers=this.layers,this.add(s);const a=new un(Yi,$i,t,e);a.layers=this.layers,this.add(a);const r=new un(Yi,$i,t,e);r.layers=this.layers,this.add(r);const l=new un(Yi,$i,t,e);l.layers=this.layers,this.add(l);const c=new un(Yi,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sh extends tn{constructor(t=[],e=us,n,i,s,a,r,l,c,u){super(t,e,n,i,s,a,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Md extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bt(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ai});s.uniforms.tEquirect.value=e;const a=new ct(i,s),r=e.minFilter;return e.minFilter===oi&&(e.minFilter=En),new xd(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class de extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yd={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class tl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new q(t),this.density=e}clone(){return new tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _h extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nr,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new F;class Jo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Jo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ko extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zi;const Es=new F,Ji=new F,Ki=new F,ji=new Bt,As=new Bt,bh=new ue,Mo=new F,Cs=new F,yo=new F,Ul=new Bt,La=new Bt,kl=new Bt;class Ns extends Ge{constructor(t=new Ko){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wd(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new Jo(n,3,0,!1)),Zi.setAttribute("uv",new Jo(n,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Ki.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;wo(Mo.set(-.5,-.5,0),Ki,a,Ji,i,s),wo(Cs.set(.5,-.5,0),Ki,a,Ji,i,s),wo(yo.set(.5,.5,0),Ki,a,Ji,i,s),Ul.set(0,0),La.set(1,0),kl.set(1,1);let r=t.ray.intersectTriangle(Mo,Cs,yo,!1,Es);if(r===null&&(wo(Cs.set(-.5,.5,0),Ki,a,Ji,i,s),La.set(0,1),r=t.ray.intersectTriangle(Mo,yo,Cs,!1,Es),r===null))return;const l=t.ray.origin.distanceTo(Es);l<t.near||l>t.far||e.push({distance:l,point:Es.clone(),uv:wn.getInterpolation(Es,Mo,Cs,yo,Ul,La,kl,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function wo(o,t,e,n,i,s){ji.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(As.x=s*ji.x-i*ji.y,As.y=i*ji.x+s*ji.y):As.copy(ji),o.copy(t),o.x+=As.x,o.y+=As.y,o.applyMatrix4(bh)}class Sd extends tn{constructor(t=null,e=1,n=1,i,s,a,r,l,c=mn,u=mn,h,p){super(null,a,r,l,c,u,i,s,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jo extends ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new ue,zl=new ue,So=[],Ol=new Di,_d=new ue,Rs=new ct,Ps=new Ii;class hn extends ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_d)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Ol.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Ps.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Qi),zl.multiplyMatrices(n,Qi),Rs.matrixWorld=zl,Rs.raycast(t,So);for(let a=0,r=So.length;a<r;a++){const l=So[a];l.instanceId=s,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sd(new Float32Array(i*this.count),i,this.count,Yr,Ln));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=r,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Da=new F,bd=new F,Td=new xe;class wi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Da.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Td.getNormalMatrix(t),i=this.coplanarPoint(Da).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Ii,_o=new F;class el{constructor(t=new wi,e=new wi,n=new wi,i=new wi,s=new wi,a=new wi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,s=i[0],a=i[1],r=i[2],l=i[3],c=i[4],u=i[5],h=i[6],p=i[7],f=i[8],g=i[9],x=i[10],m=i[11],d=i[12],y=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-s,p-c,m-f,v-d).normalize(),n[1].setComponents(l+s,p+c,m+f,v+d).normalize(),n[2].setComponents(l+a,p+u,m+g,v+y).normalize(),n[3].setComponents(l-a,p-u,m-g,v-y).normalize(),n[4].setComponents(l-r,p-h,m-x,v-M).normalize(),e===$n)n[5].setComponents(l+r,p+h,m+x,v+M).normalize();else if(e===Zo)n[5].setComponents(r,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(_o.x=i.normal.x>0?t.max.x:t.min.x,_o.y=i.normal.y>0?t.max.y:t.min.y,_o.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ed extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qo=new F,ta=new F,Bl=new ue,Ls=new Qr,bo=new Ii,Ia=new F,Gl=new F;class Ad extends Ge{constructor(t=new ke,e=new Ed){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Qo.fromBufferAttribute(e,i-1),ta.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Qo.distanceTo(ta);t.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=s,t.ray.intersectsSphere(bo)===!1)return;Bl.copy(i).invert(),Ls.copy(t.ray).applyMatrix4(Bl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const d=u.getX(x),y=u.getX(x+1),M=To(this,t,Ls,l,d,y,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),d=To(this,t,Ls,l,x,m,g-1);d&&e.push(d)}}else{const f=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const d=To(this,t,Ls,l,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){const x=To(this,t,Ls,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function To(o,t,e,n,i,s,a){const r=o.geometry.attributes.position;if(Qo.fromBufferAttribute(r,i),ta.fromBufferAttribute(r,s),e.distanceSqToSegment(Qo,ta,Ia,Gl)>n)return;Ia.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Ia);if(!(c<t.near||c>t.far))return{distance:c,point:Gl.clone().applyMatrix4(o.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:o}}const Hl=new F,Wl=new F;class Cd extends Ad{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Hl.fromBufferAttribute(e,i),Wl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hl.distanceTo(Wl);t.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rd extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new ue,Ur=new Qr,Eo=new Ii,Ao=new F;class Pd extends Ge{constructor(t=new ke,e=new Rd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=s,t.ray.intersectsSphere(Eo)===!1)return;Vl.copy(i).invert(),Ur.copy(t.ray).applyMatrix4(Vl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=p,x=f;g<x;g++){const m=c.getX(g);Ao.fromBufferAttribute(h,m),Xl(Ao,m,l,i,t,e,this)}}else{const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=p,x=f;g<x;g++)Ao.fromBufferAttribute(h,g),Xl(Ao,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Xl(o,t,e,n,i,s,a){const r=Ur.distanceSqToPoint(o);if(r<e){const l=new F;Ur.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Re extends tn{constructor(t,e,n,i,s,a,r,l,c){super(t,e,n,i,s,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Th extends tn{constructor(t,e,n=Ai,i,s,a,r=mn,l=mn,c,u=qs){if(u!==qs&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,a,r,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let r=0,l=s-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-a,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const u=n[i],p=n[i+1]-u,f=(a-u)/p;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),r=this.getPoint(s),l=e||(a.isVector2?new Bt:new F);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,i=[],s=[],a=[],r=new F,l=new ue;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],r),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(i[f-1],i[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(_e(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(r,g))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(_e(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(r.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nl extends Fn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new Bt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const r=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ld extends nl{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function il(){let o=0,t=0,e=0,n=0;function i(s,a,r,l){o=s,t=r,e=-3*s+3*a-2*r-l,n=2*s-2*a+r+l}return{initCatmullRom:function(s,a,r,l,c){i(a,r,c*(r-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,r,l,c,u,h){let p=(a-s)/c-(r-s)/(c+u)+(r-a)/u,f=(r-a)/u-(l-a)/(u+h)+(l-r)/h;p*=u,f*=u,i(a,r,p,f)},calc:function(s){const a=s*s,r=a*s;return o+t*s+e*a+n*r}}}const Co=new F,Fa=new il,Na=new il,Ua=new il;class Dd extends Fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,u;this.closed||r>0?c=i[(r-1)%s]:(Co.subVectors(i[0],i[1]).add(i[0]),c=Co);const h=i[r%s],p=i[(r+1)%s];if(this.closed||r+2<s?u=i[(r+2)%s]:(Co.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Fa.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,x,m),Na.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,x,m),Ua.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),Na.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),Ua.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(Fa.calc(l),Na.calc(l),Ua.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ql(o,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,r=o*o,l=o*r;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*r+s*o+e}function Id(o,t){const e=1-o;return e*e*t}function Fd(o,t){return 2*(1-o)*o*t}function Nd(o,t){return o*o*t}function Bs(o,t,e,n){return Id(o,t)+Fd(o,e)+Nd(o,n)}function Ud(o,t){const e=1-o;return e*e*e*t}function kd(o,t){const e=1-o;return 3*e*e*o*t}function zd(o,t){return 3*(1-o)*o*o*t}function Od(o,t){return o*o*o*t}function Gs(o,t,e,n,i){return Ud(o,t)+kd(o,e)+zd(o,n)+Od(o,i)}class Eh extends Fn{constructor(t=new Bt,e=new Bt,n=new Bt,i=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Bt){const n=e,i=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set(Gs(t,i.x,s.x,a.x,r.x),Gs(t,i.y,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends Fn{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){const n=e,i=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set(Gs(t,i.x,s.x,a.x,r.x),Gs(t,i.y,s.y,a.y,r.y),Gs(t,i.z,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ah extends Fn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gd extends Fn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends Fn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Bs(t,i.x,s.x,a.x),Bs(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends Fn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Bs(t,i.x,s.x,a.x),Bs(t,i.y,s.y,a.y),Bs(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),r=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(ql(r,l.x,c.x,u.x,h.x),ql(r,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Bt().fromArray(i))}return this}}var kr=Object.freeze({__proto__:null,ArcCurve:Ld,CatmullRomCurve3:Dd,CubicBezierCurve:Eh,CubicBezierCurve3:Bd,EllipseCurve:nl,LineCurve:Ah,LineCurve3:Gd,QuadraticBezierCurve:Ch,QuadraticBezierCurve3:Hd,SplineCurve:Rh});class Wd extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,r=this.curves[s],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new kr[i.type]().fromJSON(i))}return this}}class zr extends Wd{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ah(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Ch(this.currentPoint.clone(),new Bt(t,e),new Bt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const r=new Eh(this.currentPoint.clone(),new Bt(t,e),new Bt(n,i),new Bt(s,a));return this.curves.push(r),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Rh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,r,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,a,r,l),this}absellipse(t,e,n,i,s,a,r,l){const c=new nl(t,e,n,i,s,a,r,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Se extends ke{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],p=[],f=[];let g=0;const x=[],m=n/2;let d=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(f,2));function y(){const v=new F,b=new F;let S=0;const E=(e-t)/n;for(let R=0;R<=s;R++){const _=[],w=R/s,T=w*(e-t)+t;for(let N=0;N<=i;N++){const k=N/i,W=k*l+r,O=Math.sin(W),H=Math.cos(W);b.x=T*O,b.y=-w*n+m,b.z=T*H,h.push(b.x,b.y,b.z),v.set(O,E,H).normalize(),p.push(v.x,v.y,v.z),f.push(k,1-w),_.push(g++)}x.push(_)}for(let R=0;R<i;R++)for(let _=0;_<s;_++){const w=x[_][R],T=x[_+1][R],N=x[_+1][R+1],k=x[_][R+1];(t>0||_!==0)&&(u.push(w,T,k),S+=3),(e>0||_!==s-1)&&(u.push(T,N,k),S+=3)}c.addGroup(d,S,0),d+=S}function M(v){const b=g,S=new Bt,E=new F;let R=0;const _=v===!0?t:e,w=v===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,m*w,0),p.push(0,w,0),f.push(.5,.5),g++;const T=g;for(let N=0;N<=i;N++){const W=N/i*l+r,O=Math.cos(W),H=Math.sin(W);E.x=_*H,E.y=m*w,E.z=_*O,h.push(E.x,E.y,E.z),p.push(0,w,0),S.x=O*.5+.5,S.y=H*.5*w+.5,f.push(S.x,S.y),g++}for(let N=0;N<i;N++){const k=b+N,W=T+N;v===!0?u.push(W,W+1,k):u.push(W+1,W,k),R+=3}c.addGroup(d,R,v===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ia extends ke{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];r(i),c(n),u(),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(s.slice(),3)),this.setAttribute("uv",new He(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const M=new F,v=new F,b=new F;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],v),f(e[S+2],b),l(M,v,b,y)}function l(y,M,v,b){const S=b+1,E=[];for(let R=0;R<=S;R++){E[R]=[];const _=y.clone().lerp(v,R/S),w=M.clone().lerp(v,R/S),T=S-R;for(let N=0;N<=T;N++)N===0&&R===S?E[R][N]=_:E[R][N]=_.clone().lerp(w,N/T)}for(let R=0;R<S;R++)for(let _=0;_<2*(S-R)-1;_++){const w=Math.floor(_/2);_%2===0?(p(E[R][w+1]),p(E[R+1][w]),p(E[R][w])):(p(E[R][w+1]),p(E[R+1][w+1]),p(E[R+1][w]))}}function c(y){const M=new F;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(y),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const y=new F;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const v=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;a.push(v,1-b)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const M=a[y+0],v=a[y+2],b=a[y+4],S=Math.max(M,v,b),E=Math.min(M,v,b);S>.9&&E<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function p(y){s.push(y.x,y.y,y.z)}function f(y,M){const v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const y=new F,M=new F,v=new F,b=new F,S=new Bt,E=new Bt,R=new Bt;for(let _=0,w=0;_<s.length;_+=9,w+=6){y.set(s[_+0],s[_+1],s[_+2]),M.set(s[_+3],s[_+4],s[_+5]),v.set(s[_+6],s[_+7],s[_+8]),S.set(a[w+0],a[w+1]),E.set(a[w+2],a[w+3]),R.set(a[w+4],a[w+5]),b.copy(y).add(M).add(v).divideScalar(3);const T=m(b);x(S,w+0,y,T),x(E,w+2,M,T),x(R,w+4,v,T)}}function x(y,M,v,b){b<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.vertices,t.indices,t.radius,t.details)}}class sa extends ia{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sa(t.radius,t.detail)}}class gs extends zr{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new zr().fromJSON(i))}return this}}function Vd(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=Ph(o,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let r,l,c;if(n&&(s=Zd(o,t,s,e)),o.length>80*e){r=1/0,l=1/0;let u=-1/0,h=-1/0;for(let p=e;p<i;p+=e){const f=o[p],g=o[p+1];f<r&&(r=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-r,h-l),c=c!==0?32767/c:0}return Zs(s,a,e,r,l,c,0),a}function Ph(o,t,e,n,i){let s;if(i===rf(o,t,e,n)>0)for(let a=t;a<e;a+=n)s=Yl(a/n|0,o[a],o[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Yl(a/n|0,o[a],o[a+1],s);return s&&vs(s,s.next)&&(Ks(s),s=s.next),s}function Ri(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(vs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zs(o,t,e,n,i,s,a){if(!o)return;!a&&s&&tf(o,n,i,s);let r=o;for(;o.prev!==o.next;){const l=o.prev,c=o.next;if(s?qd(o,n,i,s):Xd(o)){t.push(l.i,o.i,c.i),Ks(o),o=c.next,r=c.next;continue}if(o=c,o===r){a?a===1?(o=Yd(Ri(o),t),Zs(o,t,e,n,i,s,2)):a===2&&$d(o,t,e,n,i,s):Zs(Ri(o),t,e,n,i,s,1);break}}}function Xd(o){const t=o.prev,e=o,n=o.next;if(Oe(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,r=t.y,l=e.y,c=n.y,u=Math.min(i,s,a),h=Math.min(r,l,c),p=Math.max(i,s,a),f=Math.max(r,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&Us(i,r,s,l,a,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qd(o,t,e,n){const i=o.prev,s=o,a=o.next;if(Oe(i,s,a)>=0)return!1;const r=i.x,l=s.x,c=a.x,u=i.y,h=s.y,p=a.y,f=Math.min(r,l,c),g=Math.min(u,h,p),x=Math.max(r,l,c),m=Math.max(u,h,p),d=Or(f,g,t,e,n),y=Or(x,m,t,e,n);let M=o.prevZ,v=o.nextZ;for(;M&&M.z>=d&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Us(r,u,l,h,c,p,M.x,M.y)&&Oe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Us(r,u,l,h,c,p,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=d;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Us(r,u,l,h,c,p,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Us(r,u,l,h,c,p,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Yd(o,t){let e=o;do{const n=e.prev,i=e.next.next;!vs(n,i)&&Dh(n,e,e.next,i)&&Js(n,i)&&Js(i,n)&&(t.push(n.i,e.i,i.i),Ks(e),Ks(e.next),e=o=i),e=e.next}while(e!==o);return Ri(e)}function $d(o,t,e,n,i,s){let a=o;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&sf(a,r)){let l=Ih(a,r);a=Ri(a,a.next),l=Ri(l,l.next),Zs(a,t,e,n,i,s,0),Zs(l,t,e,n,i,s,0);return}r=r.next}a=a.next}while(a!==o)}function Zd(o,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s]*n,l=s<a-1?t[s+1]*n:o.length,c=Ph(o,r,l,n,!1);c===c.next&&(c.steiner=!0),i.push(nf(c))}i.sort(Jd);for(let s=0;s<i.length;s++)e=Kd(i[s],e);return e}function Jd(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Kd(o,t){const e=jd(o,t);if(!e)return t;const n=Ih(e,o);return Ri(n,n.next),Ri(e,e.next)}function jd(o,t){let e=t;const n=o.x,i=o.y;let s=-1/0,a;if(vs(o,e))return e;do{if(vs(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;const r=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lh(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);Js(e,o)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Qd(a,e)))&&(a=e,u=h)}e=e.next}while(e!==r);return a}function Qd(o,t){return Oe(o.prev,o,t.prev)<0&&Oe(t.next,o,o.next)<0}function tf(o,t,e,n){let i=o;do i.z===0&&(i.z=Or(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,ef(i)}function ef(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let a=n,r=0;for(let c=0;c<e&&(r++,a=a.nextZ,!!a);c++);let l=e;for(;r>0||l>0&&a;)r!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,r--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return o}function Or(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function nf(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Lh(o,t,e,n,i,s,a,r){return(i-a)*(t-r)>=(o-a)*(s-r)&&(o-a)*(n-r)>=(e-a)*(t-r)&&(e-a)*(s-r)>=(i-a)*(n-r)}function Us(o,t,e,n,i,s,a,r){return!(o===a&&t===r)&&Lh(o,t,e,n,i,s,a,r)}function sf(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!of(o,t)&&(Js(o,t)&&Js(t,o)&&af(o,t)&&(Oe(o.prev,o,t.prev)||Oe(o,t.prev,t))||vs(o,t)&&Oe(o.prev,o,o.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function vs(o,t){return o.x===t.x&&o.y===t.y}function Dh(o,t,e,n){const i=Po(Oe(o,t,e)),s=Po(Oe(o,t,n)),a=Po(Oe(e,n,o)),r=Po(Oe(e,n,t));return!!(i!==s&&a!==r||i===0&&Ro(o,e,t)||s===0&&Ro(o,n,t)||a===0&&Ro(e,o,n)||r===0&&Ro(e,t,n))}function Ro(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Po(o){return o>0?1:o<0?-1:0}function of(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Dh(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Js(o,t){return Oe(o.prev,o,o.next)<0?Oe(o,t,o.next)>=0&&Oe(o,o.prev,t)>=0:Oe(o,t,o.prev)<0||Oe(o,o.next,t)<0}function af(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function Ih(o,t){const e=Br(o.i,o.x,o.y),n=Br(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Yl(o,t,e,n){const i=Br(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ks(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Br(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rf(o,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(o[a]-o[s])*(o[s+1]+o[a+1]),a=s;return i}class lf{static triangulate(t,e,n=2){return Vd(t,e,n)}}class Hs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Hs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];$l(t),Zl(n,t);let a=t.length;e.forEach($l);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Zl(n,e[l]);const r=lf.triangulate(n,i);for(let l=0;l<r.length;l+=3)s.push(r.slice(l,l+3));return s}}function $l(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Zl(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class Pi extends ke{constructor(t=new gs([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];a(c)}this.setAttribute("position",new He(i,3)),this.setAttribute("uv",new He(s,2)),this.computeVertexNormals();function a(r){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:cf;let M,v=!1,b,S,E,R;d&&(M=d.getSpacedPoints(u),v=!0,p=!1,b=d.computeFrenetFrames(u,!1),S=new F,E=new F,R=new F),p||(m=0,f=0,g=0,x=0);const _=r.extractPoints(c);let w=_.shape;const T=_.holes;if(!Hs.isClockWise(w)){w=w.reverse();for(let pt=0,mt=T.length;pt<mt;pt++){const lt=T[pt];Hs.isClockWise(lt)&&(T[pt]=lt.reverse())}}function k(pt){const lt=10000000000000001e-36;let St=pt[0];for(let ft=1;ft<=pt.length;ft++){const P=ft%pt.length,A=pt[P],I=A.x-St.x,L=A.y-St.y,G=I*I+L*L,B=Math.max(Math.abs(A.x),Math.abs(A.y),Math.abs(St.x),Math.abs(St.y)),$=lt*B*B;if(G<=$){pt.splice(P,1),ft--;continue}St=A}}k(w),T.forEach(k);const W=T.length,O=w;for(let pt=0;pt<W;pt++){const mt=T[pt];w=w.concat(mt)}function H(pt,mt,lt){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(mt,lt)}const nt=w.length;function V(pt,mt,lt){let St,ft,P;const A=pt.x-mt.x,I=pt.y-mt.y,L=lt.x-pt.x,G=lt.y-pt.y,B=A*A+I*I,$=A*G-I*L;if(Math.abs($)>Number.EPSILON){const K=Math.sqrt(B),dt=Math.sqrt(L*L+G*G),Ot=mt.x-I/K,vt=mt.y+A/K,At=lt.x-G/dt,kt=lt.y+L/dt,Gt=((At-Ot)*G-(kt-vt)*L)/(A*G-I*L);St=Ot+A*Gt-pt.x,ft=vt+I*Gt-pt.y;const Ut=St*St+ft*ft;if(Ut<=2)return new Bt(St,ft);P=Math.sqrt(Ut/2)}else{let K=!1;A>Number.EPSILON?L>Number.EPSILON&&(K=!0):A<-Number.EPSILON?L<-Number.EPSILON&&(K=!0):Math.sign(I)===Math.sign(G)&&(K=!0),K?(St=-I,ft=A,P=Math.sqrt(B)):(St=A,ft=I,P=Math.sqrt(B/2))}return new Bt(St/P,ft/P)}const it=[];for(let pt=0,mt=O.length,lt=mt-1,St=pt+1;pt<mt;pt++,lt++,St++)lt===mt&&(lt=0),St===mt&&(St=0),it[pt]=V(O[pt],O[lt],O[St]);const j=[];let Z,at=it.concat();for(let pt=0,mt=W;pt<mt;pt++){const lt=T[pt];Z=[];for(let St=0,ft=lt.length,P=ft-1,A=St+1;St<ft;St++,P++,A++)P===ft&&(P=0),A===ft&&(A=0),Z[St]=V(lt[St],lt[P],lt[A]);j.push(Z),at=at.concat(Z)}const _t=[],D=[];for(let pt=0;pt<m;pt++){const mt=pt/m,lt=f*Math.cos(mt*Math.PI/2),St=g*Math.sin(mt*Math.PI/2)+x;for(let ft=0,P=O.length;ft<P;ft++){const A=H(O[ft],it[ft],St);Lt(A.x,A.y,-lt),mt==0&&_t.push(A)}for(let ft=0,P=W;ft<P;ft++){const A=T[ft];Z=j[ft];const I=[];for(let L=0,G=A.length;L<G;L++){const B=H(A[L],Z[L],St);Lt(B.x,B.y,-lt),mt==0&&I.push(B)}mt==0&&D.push(I)}}const X=Hs.triangulateShape(_t,D),tt=X.length,ot=g+x;for(let pt=0;pt<nt;pt++){const mt=p?H(w[pt],at[pt],ot):w[pt];v?(E.copy(b.normals[0]).multiplyScalar(mt.x),S.copy(b.binormals[0]).multiplyScalar(mt.y),R.copy(M[0]).add(E).add(S),Lt(R.x,R.y,R.z)):Lt(mt.x,mt.y,0)}for(let pt=1;pt<=u;pt++)for(let mt=0;mt<nt;mt++){const lt=p?H(w[mt],at[mt],ot):w[mt];v?(E.copy(b.normals[pt]).multiplyScalar(lt.x),S.copy(b.binormals[pt]).multiplyScalar(lt.y),R.copy(M[pt]).add(E).add(S),Lt(R.x,R.y,R.z)):Lt(lt.x,lt.y,h/u*pt)}for(let pt=m-1;pt>=0;pt--){const mt=pt/m,lt=f*Math.cos(mt*Math.PI/2),St=g*Math.sin(mt*Math.PI/2)+x;for(let ft=0,P=O.length;ft<P;ft++){const A=H(O[ft],it[ft],St);Lt(A.x,A.y,h+lt)}for(let ft=0,P=T.length;ft<P;ft++){const A=T[ft];Z=j[ft];for(let I=0,L=A.length;I<L;I++){const G=H(A[I],Z[I],St);v?Lt(G.x,G.y+M[u-1].y,M[u-1].x+lt):Lt(G.x,G.y,h+lt)}}}ut(),wt();function ut(){const pt=i.length/3;if(p){let mt=0,lt=nt*mt;for(let St=0;St<tt;St++){const ft=X[St];rt(ft[2]+lt,ft[1]+lt,ft[0]+lt)}mt=u+m*2,lt=nt*mt;for(let St=0;St<tt;St++){const ft=X[St];rt(ft[0]+lt,ft[1]+lt,ft[2]+lt)}}else{for(let mt=0;mt<tt;mt++){const lt=X[mt];rt(lt[2],lt[1],lt[0])}for(let mt=0;mt<tt;mt++){const lt=X[mt];rt(lt[0]+nt*u,lt[1]+nt*u,lt[2]+nt*u)}}n.addGroup(pt,i.length/3-pt,0)}function wt(){const pt=i.length/3;let mt=0;Rt(O,mt),mt+=O.length;for(let lt=0,St=T.length;lt<St;lt++){const ft=T[lt];Rt(ft,mt),mt+=ft.length}n.addGroup(pt,i.length/3-pt,1)}function Rt(pt,mt){let lt=pt.length;for(;--lt>=0;){const St=lt;let ft=lt-1;ft<0&&(ft=pt.length-1);for(let P=0,A=u+m*2;P<A;P++){const I=nt*P,L=nt*(P+1),G=mt+St+I,B=mt+ft+I,$=mt+ft+L,K=mt+St+L;It(G,B,$,K)}}}function Lt(pt,mt,lt){l.push(pt),l.push(mt),l.push(lt)}function rt(pt,mt,lt){U(pt),U(mt),U(lt);const St=i.length/3,ft=y.generateTopUV(n,i,St-3,St-2,St-1);Ft(ft[0]),Ft(ft[1]),Ft(ft[2])}function It(pt,mt,lt,St){U(pt),U(mt),U(St),U(mt),U(lt),U(St);const ft=i.length/3,P=y.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Ft(P[0]),Ft(P[1]),Ft(P[3]),Ft(P[1]),Ft(P[2]),Ft(P[3])}function U(pt){i.push(l[pt*3+0]),i.push(l[pt*3+1]),i.push(l[pt*3+2])}function Ft(pt){s.push(pt.x),s.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const r=e[t.shapes[s]];n.push(r)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new kr[i.type]().fromJSON(i)),new Pi(n,t.options)}}const cf={generateTopUV:function(o,t,e,n,i){const s=t[e*3],a=t[e*3+1],r=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Bt(s,a),new Bt(r,l),new Bt(c,u)]},generateSideWallUV:function(o,t,e,n,i,s){const a=t[e*3],r=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[s*3],m=t[s*3+1],d=t[s*3+2];return Math.abs(r-u)<Math.abs(a-c)?[new Bt(a,1-l),new Bt(c,1-h),new Bt(p,1-g),new Bt(x,1-d)]:[new Bt(r,1-l),new Bt(u,1-h),new Bt(f,1-g),new Bt(m,1-d)]}};function hf(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sl extends ia{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sl(t.radius,t.detail)}}class Be extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,u=l+1,h=t/r,p=e/l,f=[],g=[],x=[],m=[];for(let d=0;d<u;d++){const y=d*p-a;for(let M=0;M<c;M++){const v=M*h-s;g.push(v,-y,0),x.push(0,0,1),m.push(M/r),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<r;y++){const M=y+c*d,v=y+c*(d+1),b=y+1+c*(d+1),S=y+1+c*d;f.push(M,v,S),f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.widthSegments,t.heightSegments)}}class Li extends ke{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const u=[],h=new F,p=new F,f=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const y=[],M=d/n;let v=0;d===0&&a===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const S=b/e;h.x=-t*Math.cos(i+S*s)*Math.sin(a+M*r),h.y=t*Math.cos(a+M*r),h.z=t*Math.sin(i+S*s)*Math.sin(a+M*r),g.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),m.push(S+v,1-M),y.push(c++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){const M=u[d][y+1],v=u[d][y],b=u[d+1][y],S=u[d+1][y+1];(d!==0||a>0)&&f.push(M,v,S),(d!==n-1||l<Math.PI)&&f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class to extends ke{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],u=new F,h=new F,p=new F;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*s,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),r.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,d=(i+1)*(f-1)+g,y=(i+1)*f+g;a.push(x,m,y),a.push(m,d,y)}this.setIndex(a),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class zt extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uf extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class df extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jl={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class ff{constructor(t,e,n){const i=this;let s=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){r++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,r),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,r),a===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const pf=new ff;class ol{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ol.DEFAULT_MATERIAL_NAME="__DEFAULT";class mf extends ol{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=Jl.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const r=$s("img");function l(){u(),Jl.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){u(),i&&i(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(t),r.src=t,r}}class gf extends ol{constructor(t){super(t)}load(t,e,n,i){const s=new tn,a=new mf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){s.image=r,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class oa extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vf extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new ue,Kl=new F,jl=new F;class al{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jl),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xf extends al{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ps*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Mf extends oa{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new xf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ql=new ue,Ds=new F,za=new F;class yf extends al{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ds),za.copy(n.position),za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(za),n.updateMatrixWorld(),i.makeTranslation(-Ds.x,-Ds.y,-Ds.z),Ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql)}}class tc extends oa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class rl extends wh{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wf extends al{constructor(){super(new rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sf extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new wf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _f extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function ec(o,t,e,n){const i=bf(n);switch(e){case ah:return o*t;case lh:return o*t;case ch:return o*t*2;case Yr:return o*t/i.components*i.byteLength;case $r:return o*t/i.components*i.byteLength;case hh:return o*t*2/i.components*i.byteLength;case Zr:return o*t*2/i.components*i.byteLength;case rh:return o*t*3/i.components*i.byteLength;case An:return o*t*4/i.components*i.byteLength;case Jr:return o*t*4/i.components*i.byteLength;case Oo:case Bo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Go:case Ho:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case hr:case dr:return Math.max(o,16)*Math.max(t,8)/4;case cr:case ur:return Math.max(o,8)*Math.max(t,8)/2;case fr:case pr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case mr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case gr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case vr:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case xr:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Mr:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case yr:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case wr:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Sr:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case _r:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case br:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Er:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Ar:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Cr:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Rr:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Pr:case Lr:return Math.ceil(o/4)*Math.ceil(t/4)*16;case uh:case Dr:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ir:case Fr:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bf(o){switch(o){case Kn:case ih:return{byteLength:1,components:1};case Vs:case sh:case Qs:return{byteLength:2,components:1};case Xr:case qr:return{byteLength:2,components:4};case Ai:case Vr:case Ln:return{byteLength:4,components:1};case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fh(){let o=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Tf(o){const t=new WeakMap;function e(r,l){const c=r.array,u=r.usage,h=c.byteLength,p=o.createBuffer();o.bindBuffer(l,p),o.bufferData(l,c,u),r.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,l,c){const u=l.array,h=l.updateRanges;if(o.bindBuffer(c,r),h.length===0)o.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];o.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(o.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=t.get(r);(!u||u.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:s,update:a}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,bp=`struct PhysicalMaterial {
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
}`,Tp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Ef,alphahash_pars_fragment:Af,alphamap_fragment:Cf,alphamap_pars_fragment:Rf,alphatest_fragment:Pf,alphatest_pars_fragment:Lf,aomap_fragment:Df,aomap_pars_fragment:If,batching_pars_vertex:Ff,batching_vertex:Nf,begin_vertex:Uf,beginnormal_vertex:kf,bsdfs:zf,iridescence_fragment:Of,bumpmap_pars_fragment:Bf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Vf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:Yf,color_vertex:$f,common:Zf,cube_uv_reflection_fragment:Jf,defaultnormal_vertex:Kf,displacementmap_pars_vertex:jf,displacementmap_vertex:Qf,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:op,envmap_pars_fragment:ap,envmap_pars_vertex:rp,envmap_physical_pars_fragment:xp,envmap_vertex:lp,fog_vertex:cp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:vp,lights_toon_fragment:Mp,lights_toon_pars_fragment:yp,lights_phong_fragment:wp,lights_phong_pars_fragment:Sp,lights_physical_fragment:_p,lights_physical_pars_fragment:bp,lights_fragment_begin:Tp,lights_fragment_maps:Ep,lights_fragment_end:Ap,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:Ip,map_particle_fragment:Fp,map_particle_pars_fragment:Np,metalnessmap_fragment:Up,metalnessmap_pars_fragment:kp,morphinstance_vertex:zp,morphcolor_vertex:Op,morphnormal_vertex:Bp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Hp,normal_fragment_begin:Wp,normal_fragment_maps:Vp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:v0,tonemapping_pars_fragment:x0,transmission_fragment:M0,transmission_pars_fragment:y0,uv_pars_fragment:w0,uv_pars_vertex:S0,uv_vertex:_0,worldpos_vertex:b0,background_vert:T0,background_frag:E0,backgroundCube_vert:A0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:P0,depth_vert:L0,depth_frag:D0,distanceRGBA_vert:I0,distanceRGBA_frag:F0,equirect_vert:N0,equirect_frag:U0,linedashed_vert:k0,linedashed_frag:z0,meshbasic_vert:O0,meshbasic_frag:B0,meshlambert_vert:G0,meshlambert_frag:H0,meshmatcap_vert:W0,meshmatcap_frag:V0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:$0,meshphysical_vert:Z0,meshphysical_frag:J0,meshtoon_vert:K0,meshtoon_frag:j0,points_vert:Q0,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Yt={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Rn={basic:{uniforms:rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new q(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:rn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:rn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new q(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:rn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:rn([Yt.points,Yt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:rn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:rn([Yt.common,Yt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:rn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:rn([Yt.sprite,Yt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:rn([Yt.common,Yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:rn([Yt.lights,Yt.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Rn.physical={uniforms:rn([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Lo={r:0,b:0,g:0},vi=new gn,om=new ue;function am(o,t,e,n,i,s,a){const r=new q(0);let l=s===!0?0:1,c,u,h=null,p=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const b=g(M);b===null?d(r,l):b&&b.isColor&&(d(b,1),v=!0);const S=o.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(o.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(M,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===na)?(u===void 0&&(u=new ct(new bt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ms(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),vi.copy(v.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(vi)),u.material.toneMapped=Ce.getTransfer(b.colorSpace)!==Ne,(h!==b||p!==b.version||f!==o.toneMapping)&&(u.material.needsUpdate=!0,h=b,p=b.version,f=o.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ct(new Be(2,2),new on({name:"BackgroundMaterial",uniforms:ms(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(b.colorSpace)!==Ne,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,h=b,p=b.version,f=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,v){M.getRGB(Lo,yh(o)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,v,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,v=1){r.set(M),l=v,d(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(r,l)},render:x,addToRenderList:m,dispose:y}}function rm(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=p(null);let s=i,a=!1;function r(w,T,N,k,W){let O=!1;const H=h(k,N,T);s!==H&&(s=H,c(s.object)),O=f(w,k,N,W),O&&g(w,k,N,W),W!==null&&t.update(W,o.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(w,T,N,k),W!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return o.createVertexArray()}function c(w){return o.bindVertexArray(w)}function u(w){return o.deleteVertexArray(w)}function h(w,T,N){const k=N.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let O=W[T.id];O===void 0&&(O={},W[T.id]=O);let H=O[k];return H===void 0&&(H=p(l()),O[k]=H),H}function p(w){const T=[],N=[],k=[];for(let W=0;W<e;W++)T[W]=0,N[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:k,object:w,attributes:{},index:null}}function f(w,T,N,k){const W=s.attributes,O=T.attributes;let H=0;const nt=N.getAttributes();for(const V in nt)if(nt[V].location>=0){const j=W[V];let Z=O[V];if(Z===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),j===void 0||j.attribute!==Z||Z&&j.data!==Z.data)return!0;H++}return s.attributesNum!==H||s.index!==k}function g(w,T,N,k){const W={},O=T.attributes;let H=0;const nt=N.getAttributes();for(const V in nt)if(nt[V].location>=0){let j=O[V];j===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const Z={};Z.attribute=j,j&&j.data&&(Z.data=j.data),W[V]=Z,H++}s.attributes=W,s.attributesNum=H,s.index=k}function x(){const w=s.newAttributes;for(let T=0,N=w.length;T<N;T++)w[T]=0}function m(w){d(w,0)}function d(w,T){const N=s.newAttributes,k=s.enabledAttributes,W=s.attributeDivisors;N[w]=1,k[w]===0&&(o.enableVertexAttribArray(w),k[w]=1),W[w]!==T&&(o.vertexAttribDivisor(w,T),W[w]=T)}function y(){const w=s.newAttributes,T=s.enabledAttributes;for(let N=0,k=T.length;N<k;N++)T[N]!==w[N]&&(o.disableVertexAttribArray(N),T[N]=0)}function M(w,T,N,k,W,O,H){H===!0?o.vertexAttribIPointer(w,T,N,W,O):o.vertexAttribPointer(w,T,N,k,W,O)}function v(w,T,N,k){x();const W=k.attributes,O=N.getAttributes(),H=T.defaultAttributeValues;for(const nt in O){const V=O[nt];if(V.location>=0){let it=W[nt];if(it===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(it=w.instanceColor)),it!==void 0){const j=it.normalized,Z=it.itemSize,at=t.get(it);if(at===void 0)continue;const _t=at.buffer,D=at.type,X=at.bytesPerElement,tt=D===o.INT||D===o.UNSIGNED_INT||it.gpuType===Vr;if(it.isInterleavedBufferAttribute){const ot=it.data,ut=ot.stride,wt=it.offset;if(ot.isInstancedInterleavedBuffer){for(let Rt=0;Rt<V.locationSize;Rt++)d(V.location+Rt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Rt=0;Rt<V.locationSize;Rt++)m(V.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,_t);for(let Rt=0;Rt<V.locationSize;Rt++)M(V.location+Rt,Z/V.locationSize,D,j,ut*X,(wt+Z/V.locationSize*Rt)*X,tt)}else{if(it.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)d(V.location+ot,it.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ot=0;ot<V.locationSize;ot++)m(V.location+ot);o.bindBuffer(o.ARRAY_BUFFER,_t);for(let ot=0;ot<V.locationSize;ot++)M(V.location+ot,Z/V.locationSize,D,j,Z*X,Z/V.locationSize*ot*X,tt)}}else if(H!==void 0){const j=H[nt];if(j!==void 0)switch(j.length){case 2:o.vertexAttrib2fv(V.location,j);break;case 3:o.vertexAttrib3fv(V.location,j);break;case 4:o.vertexAttrib4fv(V.location,j);break;default:o.vertexAttrib1fv(V.location,j)}}}}y()}function b(){R();for(const w in n){const T=n[w];for(const N in T){const k=T[N];for(const W in k)u(k[W].object),delete k[W];delete T[N]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const T=n[w.id];for(const N in T){const k=T[N];for(const W in k)u(k[W].object),delete k[W];delete T[N]}delete n[w.id]}function E(w){for(const T in n){const N=n[T];if(N[w.id]===void 0)continue;const k=N[w.id];for(const W in k)u(k[W].object),delete k[W];delete N[w.id]}}function R(){_(),a=!0,s!==i&&(s=i,c(s.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:R,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function lm(o,t,e){let n;function i(c){n=c}function s(c,u){o.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(o.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function r(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,p){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*p[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function cm(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==An&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(E){const R=E===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ln&&!R)}function l(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),d=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),v=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function hm(o){const t=this;let e=null,n=0,i=!1,s=!1;const a=new wi,r=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||n!==0||i;return i=p,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=o.get(h);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{const y=s?0:n,M=y*4;let v=d.clippingState||null;l.value=v,v=u(g,p,M,f);for(let b=0;b!==M;++b)v[b]=e[b];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const d=f+x*4,y=p.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(h[M]).applyMatrix4(y,r),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function um(o){let t=new WeakMap;function e(a,r){return r===ar?a.mapping=us:r===rr&&(a.mapping=ds),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===ar||r===rr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Md(l.height);return c.fromEquirectangularTexture(o,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const os=4,nc=[.125,.215,.35,.446,.526,.582],bi=20,Oa=new rl,ic=new q;let Ba=null,Ga=0,Ha=0,Wa=!1;const Si=(1+Math.sqrt(5))/2,ts=1/Si,sc=[new F(-Si,ts,0),new F(Si,ts,0),new F(-ts,0,Si),new F(ts,0,Si),new F(0,Si,-ts),new F(0,Si,ts),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],dm=new F;class oc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:r=dm}=s;Ba=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,Ga,Ha),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Qs,format:An,colorSpace:fs,depthBuffer:!1},i=ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(s)),this._blurMaterial=pm(s,t,e)}return i}_compileMaterial(t){const e=new ct(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,i,s){const l=new un(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(ic),h.toneMapping=ri,h.autoClear=!1;const g=new Fi({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new ct(new bt,g);let m=!1;const d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,m=!0):(g.color.copy(ic),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));const v=this._cubeSize;Do(i,M*v,y>2?v:0,v,v),h.setRenderTarget(i),m&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=p,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===us||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rc());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Do(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=sc[(i-s-1)%sc.length];this._blur(t,s-1,s,a,r)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ct(this._lodPlanes[i],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const d=[];let y=0;for(let E=0;E<bi;++E){const R=E/x,_=Math.exp(-R*R/2);d.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const v=this._sizeLods[i],b=3*v*(i>M-os?i-M+os:0),S=4*(this._cubeSize-v);Do(e,b,S,3*v,2*v),l.setRenderTarget(e),l.render(h,Oa)}}function fm(o){const t=[],e=[],n=[];let i=o;const s=o-os+1+nc.length;for(let a=0;a<s;a++){const r=Math.pow(2,i);e.push(r);let l=1/r;a>o-os?l=nc[a-o+os-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*f),M=new Float32Array(m*g*f),v=new Float32Array(d*g*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,R=S>2?0:-1,_=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(_,x*g*S),M.set(p,m*g*S);const w=[S,S,S,S,S,S];v.set(w,d*g*S)}const b=new ke;b.setAttribute("position",new ce(y,x)),b.setAttribute("uv",new ce(M,m)),b.setAttribute("faceIndex",new ce(v,d)),t.push(b),i>os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ac(o,t,e){const n=new Ci(o,t,e);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function pm(o,t,e){const n=new Float32Array(bi),i=new F(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ll(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function rc(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function lc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}function mm(o){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===ar||l===rr,u=l===us||l===ds;if(c||u){let h=t.get(r);const p=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new oc(o)),h=c?e.fromEquirectangular(r,h):e.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new oc(o)),h=c?e.fromEquirectangular(r):e.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),r.addEventListener("dispose",s),h.texture):null}}}return r}function i(r){let l=0;const c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function gm(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function vm(o,t,e,n){const i={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];const f=s.get(p);f&&(t.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(h,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const f in p)t.update(p[f],o.ARRAY_BUFFER)}function c(h){const p=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let M=0,v=y.length;M<v;M+=3){const b=y[M+0],S=y[M+1],E=y[M+2];p.push(b,S,S,E,E,b)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const b=M+0,S=M+1,E=M+2;p.push(b,S,S,E,E,b)}}else return;const m=new(ph(p)?Mh:xh)(p,1);m.version=x;const d=s.get(h);d&&t.remove(d),s.set(h,m)}function u(h){const p=s.get(h);if(p){const f=h.index;f!==null&&p.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:r,update:l,getWireframeAttribute:u}}function xm(o,t,e){let n;function i(p){n=p}let s,a;function r(p){s=p.type,a=p.bytesPerElement}function l(p,f){o.drawElements(n,f,s,p*a),e.update(f,n,1)}function c(p,f,g){g!==0&&(o.drawElementsInstanced(n,f,s,p*a,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function h(p,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*x[y];e.update(d,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Mm(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,r){switch(e.calls++,a){case o.TRIANGLES:e.triangles+=r*(s/3);break;case o.LINES:e.lines+=r*(s/2);break;case o.LINE_STRIP:e.lines+=r*(s-1);break;case o.LINE_LOOP:e.lines+=r*s;break;case o.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ym(o,t,e){const n=new WeakMap,i=new Ue;function s(a,r,l){const c=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(r);if(p===void 0||p.count!==h){let _=function(){E.dispose(),n.delete(r),r.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();const f=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],d=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=r.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*b*4*h),E=new mh(S,v,b,h);E.type=Ln,E.needsUpdate=!0;const R=M*4;for(let w=0;w<h;w++){const T=m[w],N=d[w],k=y[w],W=v*b*4*w;for(let O=0;O<T.count;O++){const H=O*R;f===!0&&(i.fromBufferAttribute(T,O),S[W+H+0]=i.x,S[W+H+1]=i.y,S[W+H+2]=i.z,S[W+H+3]=0),g===!0&&(i.fromBufferAttribute(N,O),S[W+H+4]=i.x,S[W+H+5]=i.y,S[W+H+6]=i.z,S[W+H+7]=0),x===!0&&(i.fromBufferAttribute(k,O),S[W+H+8]=i.x,S[W+H+9]=i.y,S[W+H+10]=i.z,S[W+H+11]=k.itemSize===4?i.w:1)}}p={count:h,texture:E,size:new Bt(v,b)},n.set(r,p),r.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=r.morphTargetsRelative?1:1-f;l.getUniforms().setValue(o,"morphTargetBaseInfluence",g),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",p.size)}return{update:s}}function wm(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return h}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Nh=new tn,cc=new Th(1,1),Uh=new mh,kh=new nd,zh=new Sh,hc=[],uc=[],dc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function Ms(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=hc[i];if(s===void 0&&(s=new Float32Array(i),hc[i]=s),t!==0){n.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,o[a].toArray(s,r)}return s}function Ye(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function $e(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function aa(o,t){let e=uc[t];e===void 0&&(e=new Int32Array(t),uc[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Sm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function _m(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;o.uniform2fv(this.addr,t),$e(e,t)}}function bm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;o.uniform3fv(this.addr,t),$e(e,t)}}function Tm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;o.uniform4fv(this.addr,t),$e(e,t)}}function Em(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;pc.set(n),o.uniformMatrix2fv(this.addr,!1,pc),$e(e,n)}}function Am(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;fc.set(n),o.uniformMatrix3fv(this.addr,!1,fc),$e(e,n)}}function Cm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;dc.set(n),o.uniformMatrix4fv(this.addr,!1,dc),$e(e,n)}}function Rm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Pm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;o.uniform2iv(this.addr,t),$e(e,t)}}function Lm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;o.uniform3iv(this.addr,t),$e(e,t)}}function Dm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;o.uniform4iv(this.addr,t),$e(e,t)}}function Im(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Fm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;o.uniform2uiv(this.addr,t),$e(e,t)}}function Nm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;o.uniform3uiv(this.addr,t),$e(e,t)}}function Um(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;o.uniform4uiv(this.addr,t),$e(e,t)}}function km(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(cc.compareFunction=fh,s=cc):s=Nh,e.setTexture2D(t||s,i)}function zm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||kh,i)}function Om(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||zh,i)}function Bm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Uh,i)}function Gm(o){switch(o){case 5126:return Sm;case 35664:return _m;case 35665:return bm;case 35666:return Tm;case 35674:return Em;case 35675:return Am;case 35676:return Cm;case 5124:case 35670:return Rm;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Im;case 36294:return Fm;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}function Hm(o,t){o.uniform1fv(this.addr,t)}function Wm(o,t){const e=Ms(t,this.size,2);o.uniform2fv(this.addr,e)}function Vm(o,t){const e=Ms(t,this.size,3);o.uniform3fv(this.addr,e)}function Xm(o,t){const e=Ms(t,this.size,4);o.uniform4fv(this.addr,e)}function qm(o,t){const e=Ms(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function Ym(o,t){const e=Ms(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function $m(o,t){const e=Ms(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Zm(o,t){o.uniform1iv(this.addr,t)}function Jm(o,t){o.uniform2iv(this.addr,t)}function Km(o,t){o.uniform3iv(this.addr,t)}function jm(o,t){o.uniform4iv(this.addr,t)}function Qm(o,t){o.uniform1uiv(this.addr,t)}function tg(o,t){o.uniform2uiv(this.addr,t)}function eg(o,t){o.uniform3uiv(this.addr,t)}function ng(o,t){o.uniform4uiv(this.addr,t)}function ig(o,t,e){const n=this.cache,i=t.length,s=aa(e,i);Ye(n,s)||(o.uniform1iv(this.addr,s),$e(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Nh,s[a])}function sg(o,t,e){const n=this.cache,i=t.length,s=aa(e,i);Ye(n,s)||(o.uniform1iv(this.addr,s),$e(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||kh,s[a])}function og(o,t,e){const n=this.cache,i=t.length,s=aa(e,i);Ye(n,s)||(o.uniform1iv(this.addr,s),$e(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||zh,s[a])}function ag(o,t,e){const n=this.cache,i=t.length,s=aa(e,i);Ye(n,s)||(o.uniform1iv(this.addr,s),$e(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Uh,s[a])}function rg(o){switch(o){case 5126:return Hm;case 35664:return Wm;case 35665:return Vm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return Km;case 35669:case 35673:return jm;case 5125:return Qm;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return ag}}class lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gm(e.type)}}class cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}}class hg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const r=i[s];r.setValue(t,e[r.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function mc(o,t){o.seq.push(t),o.map[t.id]=t}function ug(o,t,e){const n=o.name,i=n.length;for(Va.lastIndex=0;;){const s=Va.exec(n),a=Va.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){mc(e,c===void 0?new lg(r,o,t):new cg(r,o,t));break}else{let h=e.map[r];h===void 0&&(h=new hg(r),mc(e,h)),e=h}}}class Xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);ug(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const r=e[s],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function gc(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const dg=37297;let fg=0;function pg(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const vc=new xe;function mg(o){Ce._getMatrix(vc,Ce.workingColorSpace,o);const t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(o)){case $o:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function xc(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+pg(o.getShaderSource(t),a)}else return i}function gg(o,t){const e=mg(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vg(o,t){let e;switch(t){case pu:e="Linear";break;case mu:e="Reinhard";break;case gu:e="Cineon";break;case eh:e="ACESFilmic";break;case xu:e="AgX";break;case Mu:e="Neutral";break;case vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Io=new F;function xg(){Ce.getLuminanceCoefficients(Io);const o=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function yg(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wg(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:o.getAttribLocation(t,a),locationSize:r}}return e}function ks(o){return o!==""}function Mc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gr(o){return o.replace(Sg,bg)}const _g=new Map;function bg(o,t){let e=ye[t];if(e===void 0){const n=_g.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gr(e)}const Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(o){return o.replace(Tg,Eg)}function Eg(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Sc(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function Ag(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Wr?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Cg(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case us:case ds:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rg(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function Pg(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case du:t="ENVMAP_BLENDING_MIX";break;case fu:t="ENVMAP_BLENDING_ADD";break}return t}function Lg(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dg(o,t,e,n){const i=o.getContext(),s=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=Ag(e),c=Cg(e),u=Rg(e),h=Pg(e),p=Lg(e),f=Mg(e),g=yg(s),x=i.createProgram();let m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),d.length>0&&(d+=`
`)):(m=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),d=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ye.tonemapping_pars_fragment:"",e.toneMapping!==ri?vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=Gr(a),a=Mc(a,e),a=yc(a,e),r=Gr(r),r=Mc(r,e),r=yc(r,e),a=wc(a),r=wc(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=y+m+a,v=y+d+r,b=gc(i,i.VERTEX_SHADER,M),S=gc(i,i.FRAGMENT_SHADER,v);i.attachShader(x,b),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(T){if(o.debug.checkShaderErrors){const N=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(b).trim(),W=i.getShaderInfoLog(S).trim();let O=!0,H=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,x,b,S);else{const nt=xc(i,b,"vertex"),V=xc(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+nt+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||W==="")&&(H=!1);H&&(T.diagnostics={runnable:O,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:d}})}i.deleteShader(b),i.deleteShader(S),R=new Xo(i,x),_=wg(i,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,dg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}let Ig=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ng(t),e.set(t,n)),n}}class Ng{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}}function Ug(o,t,e,n,i,s,a){const r=new gh,l=new Fg,c=new Set,u=[],h=i.logarithmicDepthBuffer,p=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,w,T,N,k){const W=N.fog,O=k.geometry,H=_.isMeshStandardMaterial?N.environment:null,nt=(_.isMeshStandardMaterial?e:t).get(_.envMap||H),V=nt&&nt.mapping===na?nt.image.height:null,it=g[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=j!==void 0?j.length:0;let at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let _t,D,X,tt;if(it){const we=Rn[it];_t=we.vertexShader,D=we.fragmentShader}else _t=_.vertexShader,D=_.fragmentShader,l.update(_),X=l.getVertexShaderID(_),tt=l.getFragmentShaderID(_);const ot=o.getRenderTarget(),ut=o.state.buffers.depth.getReversed(),wt=k.isInstancedMesh===!0,Rt=k.isBatchedMesh===!0,Lt=!!_.map,rt=!!_.matcap,It=!!nt,U=!!_.aoMap,Ft=!!_.lightMap,pt=!!_.bumpMap,mt=!!_.normalMap,lt=!!_.displacementMap,St=!!_.emissiveMap,ft=!!_.metalnessMap,P=!!_.roughnessMap,A=_.anisotropy>0,I=_.clearcoat>0,L=_.dispersion>0,G=_.iridescence>0,B=_.sheen>0,$=_.transmission>0,K=A&&!!_.anisotropyMap,dt=I&&!!_.clearcoatMap,Ot=I&&!!_.clearcoatNormalMap,vt=I&&!!_.clearcoatRoughnessMap,At=G&&!!_.iridescenceMap,kt=G&&!!_.iridescenceThicknessMap,Gt=B&&!!_.sheenColorMap,Ut=B&&!!_.sheenRoughnessMap,oe=!!_.specularMap,le=!!_.specularColorMap,fe=!!_.specularIntensityMap,Q=$&&!!_.transmissionMap,Wt=$&&!!_.thicknessMap,xt=!!_.gradientMap,Tt=!!_.alphaMap,$t=_.alphaTest>0,Ct=!!_.alphaHash,Kt=!!_.extensions;let Ee=ri;_.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ee=o.toneMapping);const Ae={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:D,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&k._colorsTexture!==null,instancing:wt,instancingColor:wt&&k.instanceColor!==null,instancingMorph:wt&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ot===null?o.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:fs,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:rt,envMap:It,envMapMode:It&&nt.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:Ft,bumpMap:pt,normalMap:mt,displacementMap:p&&lt,emissiveMap:St,normalMapObjectSpace:mt&&_.normalMapType===_u,normalMapTangentSpace:mt&&_.normalMapType===dh,metalnessMap:ft,roughnessMap:P,anisotropy:A,anisotropyMap:K,clearcoat:I,clearcoatMap:dt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:vt,dispersion:L,iridescence:G,iridescenceMap:At,iridescenceThicknessMap:kt,sheen:B,sheenColorMap:Gt,sheenRoughnessMap:Ut,specularMap:oe,specularColorMap:le,specularIntensityMap:fe,transmission:$,transmissionMap:Q,thicknessMap:Wt,gradientMap:xt,opaque:_.transparent===!1&&_.blending===as&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:$t,alphaHash:Ct,combine:_.combine,mapUv:Lt&&x(_.map.channel),aoMapUv:U&&x(_.aoMap.channel),lightMapUv:Ft&&x(_.lightMap.channel),bumpMapUv:pt&&x(_.bumpMap.channel),normalMapUv:mt&&x(_.normalMap.channel),displacementMapUv:lt&&x(_.displacementMap.channel),emissiveMapUv:St&&x(_.emissiveMap.channel),metalnessMapUv:ft&&x(_.metalnessMap.channel),roughnessMapUv:P&&x(_.roughnessMap.channel),anisotropyMapUv:K&&x(_.anisotropyMap.channel),clearcoatMapUv:dt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(_.sheenRoughnessMap.channel),specularMapUv:oe&&x(_.specularMap.channel),specularColorMapUv:le&&x(_.specularColorMap.channel),specularIntensityMapUv:fe&&x(_.specularIntensityMap.channel),transmissionMapUv:Q&&x(_.transmissionMap.channel),thicknessMapUv:Wt&&x(_.thicknessMap.channel),alphaMapUv:Tt&&x(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(mt||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(Lt||Tt),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ut,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:at,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:o.shadowMap.enabled&&T.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&Ce.getTransfer(_.map.colorSpace)===Ne,decodeVideoTextureEmissive:St&&_.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(_.emissiveMap.colorSpace)===Ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function d(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)w.push(T),w.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(y(w,_),M(w,_),w.push(o.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function y(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function M(_,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reverseDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),_.push(r.mask)}function v(_){const w=g[_.type];let T;if(w){const N=Rn[w];T=md.clone(N.uniforms)}else T=_.uniforms;return T}function b(_,w){let T;for(let N=0,k=u.length;N<k;N++){const W=u[N];if(W.cacheKey===w){T=W,++T.usedTimes;break}}return T===void 0&&(T=new Dg(o,w,_,s),u.push(T)),T}function S(_){if(--_.usedTimes===0){const w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),_.destroy()}}function E(_){l.remove(_)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:R}}function kg(){let o=new WeakMap;function t(a){return o.has(a)}function e(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function n(a){o.delete(a)}function i(a,r,l){o.get(a)[r]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function zg(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function _c(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function bc(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(h,p,f,g,x,m){let d=o[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},o[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),t++,d}function r(h,p,f,g,x,m){const d=a(h,p,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):e.push(d)}function l(h,p,f,g,x,m){const d=a(h,p,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):e.unshift(d)}function c(h,p){e.length>1&&e.sort(h||zg),n.length>1&&n.sort(p||_c),i.length>1&&i.sort(p||_c)}function u(){for(let h=t,p=o.length;h<p;h++){const f=o[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:r,unshift:l,finish:u,sort:c}}function Og(){let o=new WeakMap;function t(n,i){const s=o.get(n);let a;return s===void 0?(a=new bc,o.set(n,[a])):i>=s.length?(a=new bc,s.push(a)):a=s[i],a}function e(){o=new WeakMap}return{get:t,dispose:e}}function Bg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new q};break;case"SpotLight":e={position:new F,direction:new F,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new q,groundColor:new q};break;case"RectAreaLight":e={color:new q,position:new F,halfWidth:new F,halfHeight:new F};break}return o[t.id]=e,e}}}function Gg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let Hg=0;function Wg(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function Vg(o){const t=new Bg,e=Gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const i=new F,s=new ue,a=new ue;function r(c){let u=0,h=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,y=0,M=0,v=0,b=0,S=0,E=0;c.sort(Wg);for(let _=0,w=c.length;_<w;_++){const T=c[_],N=T.color,k=T.intensity,W=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=N.r*k,h+=N.g*k,p+=N.b*k;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],k);E++}else if(T.isDirectionalLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const nt=T.shadow,V=e.get(T);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=H,f++}else if(T.isSpotLight){const H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(N).multiplyScalar(k),H.distance=W,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[x]=H;const nt=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,nt.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[x]=nt.matrix,T.castShadow){const V=e.get(T);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=O,v++}x++}else if(T.isRectAreaLight){const H=t.get(T);H.color.copy(N).multiplyScalar(k),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=H,m++}else if(T.isPointLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){const nt=T.shadow,V=e.get(T);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=H,g++}else if(T.isHemisphereLight){const H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(k),H.groundColor.copy(T.groundColor).multiplyScalar(k),n.hemi[d]=H,d++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=E,n.version=Hg++)}function l(c,u){let h=0,p=0,f=0,g=0,x=0;const m=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const M=c[d];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:r,setupView:l,state:n}}function Tc(o){const t=new Vg(o),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function r(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:a}}function Xg(o){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let r;return a===void 0?(r=new Tc(o),t.set(i,[r])):s>=a.length?(r=new Tc(o),a.push(r)):r=a[s],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function $g(o,t,e){let n=new el;const i=new Bt,s=new Bt,a=new Ue,r=new uf({depthPacking:Su}),l=new df,c={},u=e.maxTextureSize,h={[Jn]:ln,[ln]:Jn,[ze]:ze},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ct(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let d=this.type;this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const _=o.getRenderTarget(),w=o.getActiveCubeFace(),T=o.getActiveMipmapLevel(),N=o.state;N.setBlending(ai),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=d!==qn&&this.type===qn,W=d===qn&&this.type!==qn;for(let O=0,H=S.length;O<H;O++){const nt=S[O],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const it=V.getFrameExtents();if(i.multiply(it),s.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/it.x),i.x=s.x*it.x,V.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/it.y),i.y=s.y*it.y,V.mapSize.y=s.y)),V.map===null||k===!0||W===!0){const Z=this.type!==qn?{minFilter:mn,magFilter:mn}:{};V.map!==null&&V.map.dispose(),V.map=new Ci(i.x,i.y,Z),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}o.setRenderTarget(V.map),o.clear();const j=V.getViewportCount();for(let Z=0;Z<j;Z++){const at=V.getViewport(Z);a.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),N.viewport(a),V.updateMatrices(nt,Z),n=V.getFrustum(),v(E,R,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===qn&&y(V,R),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,o.setRenderTarget(_,w,T)};function y(S,E){const R=t.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ci(i.x,i.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,o.setRenderTarget(S.mapPass),o.clear(),o.renderBufferDirect(E,null,R,p,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,o.setRenderTarget(S.map),o.clear(),o.renderBufferDirect(E,null,R,f,x,null)}function M(S,E,R,_){let w=null;const T=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)w=T;else if(w=R.isPointLight===!0?l:r,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=w.uuid,k=E.uuid;let W=c[N];W===void 0&&(W={},c[N]=W);let O=W[k];O===void 0&&(O=w.clone(),W[k]=O,E.addEventListener("dispose",b)),w=O}if(w.visible=E.visible,w.wireframe=E.wireframe,_===qn?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:h[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=o.properties.get(w);N.light=R}return w}function v(S,E,R,_,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===qn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const k=t.update(S),W=S.material;if(Array.isArray(W)){const O=k.groups;for(let H=0,nt=O.length;H<nt;H++){const V=O[H],it=W[V.materialIndex];if(it&&it.visible){const j=M(S,it,_,w);S.onBeforeShadow(o,S,E,R,k,j,V),o.renderBufferDirect(R,null,k,j,S,V),S.onAfterShadow(o,S,E,R,k,j,V)}}}else if(W.visible){const O=M(S,W,_,w);S.onBeforeShadow(o,S,E,R,k,O,null),o.renderBufferDirect(R,null,k,O,S,null),S.onAfterShadow(o,S,E,R,k,O,null)}}const N=S.children;for(let k=0,W=N.length;k<W;k++)v(N[k],E,R,_,w)}function b(S){S.target.removeEventListener("dispose",b);for(const R in c){const _=c[R],w=S.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}const Zg={[Qa]:tr,[er]:sr,[nr]:or,[hs]:ir,[tr]:Qa,[sr]:er,[or]:nr,[ir]:hs};function Jg(o,t){function e(){let Q=!1;const Wt=new Ue;let xt=null;const Tt=new Ue(0,0,0,0);return{setMask:function($t){xt!==$t&&!Q&&(o.colorMask($t,$t,$t,$t),xt=$t)},setLocked:function($t){Q=$t},setClear:function($t,Ct,Kt,Ee,Ae){Ae===!0&&($t*=Ee,Ct*=Ee,Kt*=Ee),Wt.set($t,Ct,Kt,Ee),Tt.equals(Wt)===!1&&(o.clearColor($t,Ct,Kt,Ee),Tt.copy(Wt))},reset:function(){Q=!1,xt=null,Tt.set(-1,0,0,0)}}}function n(){let Q=!1,Wt=!1,xt=null,Tt=null,$t=null;return{setReversed:function(Ct){if(Wt!==Ct){const Kt=t.get("EXT_clip_control");Ct?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Wt=Ct;const Ee=$t;$t=null,this.setClear(Ee)}},getReversed:function(){return Wt},setTest:function(Ct){Ct?ot(o.DEPTH_TEST):ut(o.DEPTH_TEST)},setMask:function(Ct){xt!==Ct&&!Q&&(o.depthMask(Ct),xt=Ct)},setFunc:function(Ct){if(Wt&&(Ct=Zg[Ct]),Tt!==Ct){switch(Ct){case Qa:o.depthFunc(o.NEVER);break;case tr:o.depthFunc(o.ALWAYS);break;case er:o.depthFunc(o.LESS);break;case hs:o.depthFunc(o.LEQUAL);break;case nr:o.depthFunc(o.EQUAL);break;case ir:o.depthFunc(o.GEQUAL);break;case sr:o.depthFunc(o.GREATER);break;case or:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Tt=Ct}},setLocked:function(Ct){Q=Ct},setClear:function(Ct){$t!==Ct&&(Wt&&(Ct=1-Ct),o.clearDepth(Ct),$t=Ct)},reset:function(){Q=!1,xt=null,Tt=null,$t=null,Wt=!1}}}function i(){let Q=!1,Wt=null,xt=null,Tt=null,$t=null,Ct=null,Kt=null,Ee=null,Ae=null;return{setTest:function(we){Q||(we?ot(o.STENCIL_TEST):ut(o.STENCIL_TEST))},setMask:function(we){Wt!==we&&!Q&&(o.stencilMask(we),Wt=we)},setFunc:function(we,Ze,Je){(xt!==we||Tt!==Ze||$t!==Je)&&(o.stencilFunc(we,Ze,Je),xt=we,Tt=Ze,$t=Je)},setOp:function(we,Ze,Je){(Ct!==we||Kt!==Ze||Ee!==Je)&&(o.stencilOp(we,Ze,Je),Ct=we,Kt=Ze,Ee=Je)},setLocked:function(we){Q=we},setClear:function(we){Ae!==we&&(o.clearStencil(we),Ae=we)},reset:function(){Q=!1,Wt=null,xt=null,Tt=null,$t=null,Ct=null,Kt=null,Ee=null,Ae=null}}}const s=new e,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,y=null,M=null,v=null,b=null,S=null,E=new q(0,0,0),R=0,_=!1,w=null,T=null,N=null,k=null,W=null;const O=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,nt=0;const V=o.getParameter(o.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=nt>=2);let it=null,j={};const Z=o.getParameter(o.SCISSOR_BOX),at=o.getParameter(o.VIEWPORT),_t=new Ue().fromArray(Z),D=new Ue().fromArray(at);function X(Q,Wt,xt,Tt){const $t=new Uint8Array(4),Ct=o.createTexture();o.bindTexture(Q,Ct),o.texParameteri(Q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<xt;Kt++)Q===o.TEXTURE_3D||Q===o.TEXTURE_2D_ARRAY?o.texImage3D(Wt,0,o.RGBA,1,1,Tt,0,o.RGBA,o.UNSIGNED_BYTE,$t):o.texImage2D(Wt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,$t);return Ct}const tt={};tt[o.TEXTURE_2D]=X(o.TEXTURE_2D,o.TEXTURE_2D,1),tt[o.TEXTURE_CUBE_MAP]=X(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[o.TEXTURE_2D_ARRAY]=X(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),tt[o.TEXTURE_3D]=X(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),ot(o.DEPTH_TEST),a.setFunc(hs),pt(!1),mt(fl),ot(o.CULL_FACE),U(ai);function ot(Q){u[Q]!==!0&&(o.enable(Q),u[Q]=!0)}function ut(Q){u[Q]!==!1&&(o.disable(Q),u[Q]=!1)}function wt(Q,Wt){return h[Q]!==Wt?(o.bindFramebuffer(Q,Wt),h[Q]=Wt,Q===o.DRAW_FRAMEBUFFER&&(h[o.FRAMEBUFFER]=Wt),Q===o.FRAMEBUFFER&&(h[o.DRAW_FRAMEBUFFER]=Wt),!0):!1}function Rt(Q,Wt){let xt=f,Tt=!1;if(Q){xt=p.get(Wt),xt===void 0&&(xt=[],p.set(Wt,xt));const $t=Q.textures;if(xt.length!==$t.length||xt[0]!==o.COLOR_ATTACHMENT0){for(let Ct=0,Kt=$t.length;Ct<Kt;Ct++)xt[Ct]=o.COLOR_ATTACHMENT0+Ct;xt.length=$t.length,Tt=!0}}else xt[0]!==o.BACK&&(xt[0]=o.BACK,Tt=!0);Tt&&o.drawBuffers(xt)}function Lt(Q){return g!==Q?(o.useProgram(Q),g=Q,!0):!1}const rt={[_i]:o.FUNC_ADD,[Zh]:o.FUNC_SUBTRACT,[Jh]:o.FUNC_REVERSE_SUBTRACT};rt[Kh]=o.MIN,rt[jh]=o.MAX;const It={[Qh]:o.ZERO,[tu]:o.ONE,[eu]:o.SRC_COLOR,[Ka]:o.SRC_ALPHA,[ru]:o.SRC_ALPHA_SATURATE,[ou]:o.DST_COLOR,[iu]:o.DST_ALPHA,[nu]:o.ONE_MINUS_SRC_COLOR,[ja]:o.ONE_MINUS_SRC_ALPHA,[au]:o.ONE_MINUS_DST_COLOR,[su]:o.ONE_MINUS_DST_ALPHA,[lu]:o.CONSTANT_COLOR,[cu]:o.ONE_MINUS_CONSTANT_COLOR,[hu]:o.CONSTANT_ALPHA,[uu]:o.ONE_MINUS_CONSTANT_ALPHA};function U(Q,Wt,xt,Tt,$t,Ct,Kt,Ee,Ae,we){if(Q===ai){x===!0&&(ut(o.BLEND),x=!1);return}if(x===!1&&(ot(o.BLEND),x=!0),Q!==$h){if(Q!==m||we!==_){if((d!==_i||v!==_i)&&(o.blendEquation(o.FUNC_ADD),d=_i,v=_i),we)switch(Q){case as:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cs:o.blendFunc(o.ONE,o.ONE);break;case pl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ml:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case as:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cs:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case pl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ml:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}y=null,M=null,b=null,S=null,E.set(0,0,0),R=0,m=Q,_=we}return}$t=$t||Wt,Ct=Ct||xt,Kt=Kt||Tt,(Wt!==d||$t!==v)&&(o.blendEquationSeparate(rt[Wt],rt[$t]),d=Wt,v=$t),(xt!==y||Tt!==M||Ct!==b||Kt!==S)&&(o.blendFuncSeparate(It[xt],It[Tt],It[Ct],It[Kt]),y=xt,M=Tt,b=Ct,S=Kt),(Ee.equals(E)===!1||Ae!==R)&&(o.blendColor(Ee.r,Ee.g,Ee.b,Ae),E.copy(Ee),R=Ae),m=Q,_=!1}function Ft(Q,Wt){Q.side===ze?ut(o.CULL_FACE):ot(o.CULL_FACE);let xt=Q.side===ln;Wt&&(xt=!xt),pt(xt),Q.blending===as&&Q.transparent===!1?U(ai):U(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),a.setFunc(Q.depthFunc),a.setTest(Q.depthTest),a.setMask(Q.depthWrite),s.setMask(Q.colorWrite);const Tt=Q.stencilWrite;r.setTest(Tt),Tt&&(r.setMask(Q.stencilWriteMask),r.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),r.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),St(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?ot(o.SAMPLE_ALPHA_TO_COVERAGE):ut(o.SAMPLE_ALPHA_TO_COVERAGE)}function pt(Q){w!==Q&&(Q?o.frontFace(o.CW):o.frontFace(o.CCW),w=Q)}function mt(Q){Q!==Xh?(ot(o.CULL_FACE),Q!==T&&(Q===fl?o.cullFace(o.BACK):Q===qh?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ut(o.CULL_FACE),T=Q}function lt(Q){Q!==N&&(H&&o.lineWidth(Q),N=Q)}function St(Q,Wt,xt){Q?(ot(o.POLYGON_OFFSET_FILL),(k!==Wt||W!==xt)&&(o.polygonOffset(Wt,xt),k=Wt,W=xt)):ut(o.POLYGON_OFFSET_FILL)}function ft(Q){Q?ot(o.SCISSOR_TEST):ut(o.SCISSOR_TEST)}function P(Q){Q===void 0&&(Q=o.TEXTURE0+O-1),it!==Q&&(o.activeTexture(Q),it=Q)}function A(Q,Wt,xt){xt===void 0&&(it===null?xt=o.TEXTURE0+O-1:xt=it);let Tt=j[xt];Tt===void 0&&(Tt={type:void 0,texture:void 0},j[xt]=Tt),(Tt.type!==Q||Tt.texture!==Wt)&&(it!==xt&&(o.activeTexture(xt),it=xt),o.bindTexture(Q,Wt||tt[Q]),Tt.type=Q,Tt.texture=Wt)}function I(){const Q=j[it];Q!==void 0&&Q.type!==void 0&&(o.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function L(){try{o.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function G(){try{o.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function B(){try{o.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $(){try{o.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function K(){try{o.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function dt(){try{o.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ot(){try{o.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function vt(){try{o.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function At(){try{o.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function kt(){try{o.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Gt(Q){_t.equals(Q)===!1&&(o.scissor(Q.x,Q.y,Q.z,Q.w),_t.copy(Q))}function Ut(Q){D.equals(Q)===!1&&(o.viewport(Q.x,Q.y,Q.z,Q.w),D.copy(Q))}function oe(Q,Wt){let xt=c.get(Wt);xt===void 0&&(xt=new WeakMap,c.set(Wt,xt));let Tt=xt.get(Q);Tt===void 0&&(Tt=o.getUniformBlockIndex(Wt,Q.name),xt.set(Q,Tt))}function le(Q,Wt){const Tt=c.get(Wt).get(Q);l.get(Wt)!==Tt&&(o.uniformBlockBinding(Wt,Tt,Q.__bindingPointIndex),l.set(Wt,Tt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),u={},it=null,j={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,y=null,M=null,v=null,b=null,S=null,E=new q(0,0,0),R=0,_=!1,w=null,T=null,N=null,k=null,W=null,_t.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:ot,disable:ut,bindFramebuffer:wt,drawBuffers:Rt,useProgram:Lt,setBlending:U,setMaterial:Ft,setFlipSided:pt,setCullFace:mt,setLineWidth:lt,setPolygonOffset:St,setScissorTest:ft,activeTexture:P,bindTexture:A,unbindTexture:I,compressedTexImage2D:L,compressedTexImage3D:G,texImage2D:At,texImage3D:kt,updateUBOMapping:oe,uniformBlockBinding:le,texStorage2D:Ot,texStorage3D:vt,texSubImage2D:B,texSubImage3D:$,compressedTexSubImage2D:K,compressedTexSubImage3D:dt,scissor:Gt,viewport:Ut,reset:fe}}function Kg(o,t,e,n,i,s,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap;let h;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return f?new OffscreenCanvas(P,A):$s("canvas")}function x(P,A,I){let L=1;const G=ft(P);if((G.width>I||G.height>I)&&(L=I/Math.max(G.width,G.height)),L<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const B=Math.floor(L*G.width),$=Math.floor(L*G.height);h===void 0&&(h=g(B,$));const K=A?g(B,$):h;return K.width=B,K.height=$,K.getContext("2d").drawImage(P,0,0,B,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+B+"x"+$+")."),K}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){o.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(P,A,I,L,G=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let B=A;if(A===o.RED&&(I===o.FLOAT&&(B=o.R32F),I===o.HALF_FLOAT&&(B=o.R16F),I===o.UNSIGNED_BYTE&&(B=o.R8)),A===o.RED_INTEGER&&(I===o.UNSIGNED_BYTE&&(B=o.R8UI),I===o.UNSIGNED_SHORT&&(B=o.R16UI),I===o.UNSIGNED_INT&&(B=o.R32UI),I===o.BYTE&&(B=o.R8I),I===o.SHORT&&(B=o.R16I),I===o.INT&&(B=o.R32I)),A===o.RG&&(I===o.FLOAT&&(B=o.RG32F),I===o.HALF_FLOAT&&(B=o.RG16F),I===o.UNSIGNED_BYTE&&(B=o.RG8)),A===o.RG_INTEGER&&(I===o.UNSIGNED_BYTE&&(B=o.RG8UI),I===o.UNSIGNED_SHORT&&(B=o.RG16UI),I===o.UNSIGNED_INT&&(B=o.RG32UI),I===o.BYTE&&(B=o.RG8I),I===o.SHORT&&(B=o.RG16I),I===o.INT&&(B=o.RG32I)),A===o.RGB_INTEGER&&(I===o.UNSIGNED_BYTE&&(B=o.RGB8UI),I===o.UNSIGNED_SHORT&&(B=o.RGB16UI),I===o.UNSIGNED_INT&&(B=o.RGB32UI),I===o.BYTE&&(B=o.RGB8I),I===o.SHORT&&(B=o.RGB16I),I===o.INT&&(B=o.RGB32I)),A===o.RGBA_INTEGER&&(I===o.UNSIGNED_BYTE&&(B=o.RGBA8UI),I===o.UNSIGNED_SHORT&&(B=o.RGBA16UI),I===o.UNSIGNED_INT&&(B=o.RGBA32UI),I===o.BYTE&&(B=o.RGBA8I),I===o.SHORT&&(B=o.RGBA16I),I===o.INT&&(B=o.RGBA32I)),A===o.RGB&&I===o.UNSIGNED_INT_5_9_9_9_REV&&(B=o.RGB9_E5),A===o.RGBA){const $=G?$o:Ce.getTransfer(L);I===o.FLOAT&&(B=o.RGBA32F),I===o.HALF_FLOAT&&(B=o.RGBA16F),I===o.UNSIGNED_BYTE&&(B=$===Ne?o.SRGB8_ALPHA8:o.RGBA8),I===o.UNSIGNED_SHORT_4_4_4_4&&(B=o.RGBA4),I===o.UNSIGNED_SHORT_5_5_5_1&&(B=o.RGB5_A1)}return(B===o.R16F||B===o.R32F||B===o.RG16F||B===o.RG32F||B===o.RGBA16F||B===o.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function v(P,A){let I;return P?A===null||A===Ai||A===Xs?I=o.DEPTH24_STENCIL8:A===Ln?I=o.DEPTH32F_STENCIL8:A===Vs&&(I=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ai||A===Xs?I=o.DEPTH_COMPONENT24:A===Ln?I=o.DEPTH_COMPONENT32F:A===Vs&&(I=o.DEPTH_COMPONENT16),I}function b(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){const A=P.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&u.delete(A)}function E(P){const A=P.target;A.removeEventListener("dispose",E),w(A)}function R(P){const A=n.get(P);if(A.__webglInit===void 0)return;const I=P.source,L=p.get(I);if(L){const G=L[A.__cacheKey];G.usedTimes--,G.usedTimes===0&&_(P),Object.keys(L).length===0&&p.delete(I)}n.remove(P)}function _(P){const A=n.get(P);o.deleteTexture(A.__webglTexture);const I=P.source,L=p.get(I);delete L[A.__cacheKey],a.memory.textures--}function w(P){const A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(A.__webglFramebuffer[L]))for(let G=0;G<A.__webglFramebuffer[L].length;G++)o.deleteFramebuffer(A.__webglFramebuffer[L][G]);else o.deleteFramebuffer(A.__webglFramebuffer[L]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[L])}else{if(Array.isArray(A.__webglFramebuffer))for(let L=0;L<A.__webglFramebuffer.length;L++)o.deleteFramebuffer(A.__webglFramebuffer[L]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let L=0;L<A.__webglColorRenderbuffer.length;L++)A.__webglColorRenderbuffer[L]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[L]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const I=P.textures;for(let L=0,G=I.length;L<G;L++){const B=n.get(I[L]);B.__webglTexture&&(o.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(I[L])}n.remove(P)}let T=0;function N(){T=0}function k(){const P=T;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),T+=1,P}function W(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function O(P,A){const I=n.get(P);if(P.isVideoTexture&&lt(P),P.isRenderTargetTexture===!1&&P.version>0&&I.__version!==P.version){const L=P.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(I,P,A);return}}e.bindTexture(o.TEXTURE_2D,I.__webglTexture,o.TEXTURE0+A)}function H(P,A){const I=n.get(P);if(P.version>0&&I.__version!==P.version){D(I,P,A);return}e.bindTexture(o.TEXTURE_2D_ARRAY,I.__webglTexture,o.TEXTURE0+A)}function nt(P,A){const I=n.get(P);if(P.version>0&&I.__version!==P.version){D(I,P,A);return}e.bindTexture(o.TEXTURE_3D,I.__webglTexture,o.TEXTURE0+A)}function V(P,A){const I=n.get(P);if(P.version>0&&I.__version!==P.version){X(I,P,A);return}e.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+A)}const it={[Ti]:o.REPEAT,[Ei]:o.CLAMP_TO_EDGE,[lr]:o.MIRRORED_REPEAT},j={[mn]:o.NEAREST,[yu]:o.NEAREST_MIPMAP_NEAREST,[eo]:o.NEAREST_MIPMAP_LINEAR,[En]:o.LINEAR,[ha]:o.LINEAR_MIPMAP_NEAREST,[oi]:o.LINEAR_MIPMAP_LINEAR},Z={[bu]:o.NEVER,[Pu]:o.ALWAYS,[Tu]:o.LESS,[fh]:o.LEQUAL,[Eu]:o.EQUAL,[Ru]:o.GEQUAL,[Au]:o.GREATER,[Cu]:o.NOTEQUAL};function at(P,A){if(A.type===Ln&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===En||A.magFilter===ha||A.magFilter===eo||A.magFilter===oi||A.minFilter===En||A.minFilter===ha||A.minFilter===eo||A.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,it[A.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,it[A.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,it[A.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,j[A.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,j[A.minFilter]),A.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Z[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==eo&&A.minFilter!==oi||A.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function _t(P,A){let I=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",S));const L=A.source;let G=p.get(L);G===void 0&&(G={},p.set(L,G));const B=W(A);if(B!==P.__cacheKey){G[B]===void 0&&(G[B]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,I=!0),G[B].usedTimes++;const $=G[P.__cacheKey];$!==void 0&&(G[P.__cacheKey].usedTimes--,$.usedTimes===0&&_(A)),P.__cacheKey=B,P.__webglTexture=G[B].texture}return I}function D(P,A,I){let L=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(L=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(L=o.TEXTURE_3D);const G=_t(P,A),B=A.source;e.bindTexture(L,P.__webglTexture,o.TEXTURE0+I);const $=n.get(B);if(B.version!==$.__version||G===!0){e.activeTexture(o.TEXTURE0+I);const K=Ce.getPrimaries(Ce.workingColorSpace),dt=A.colorSpace===Pn?null:Ce.getPrimaries(A.colorSpace),Ot=A.colorSpace===Pn||K===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let vt=x(A.image,!1,i.maxTextureSize);vt=St(A,vt);const At=s.convert(A.format,A.colorSpace),kt=s.convert(A.type);let Gt=M(A.internalFormat,At,kt,A.colorSpace,A.isVideoTexture);at(L,A);let Ut;const oe=A.mipmaps,le=A.isVideoTexture!==!0,fe=$.__version===void 0||G===!0,Q=B.dataReady,Wt=b(A,vt);if(A.isDepthTexture)Gt=v(A.format===Ys,A.type),fe&&(le?e.texStorage2D(o.TEXTURE_2D,1,Gt,vt.width,vt.height):e.texImage2D(o.TEXTURE_2D,0,Gt,vt.width,vt.height,0,At,kt,null));else if(A.isDataTexture)if(oe.length>0){le&&fe&&e.texStorage2D(o.TEXTURE_2D,Wt,Gt,oe[0].width,oe[0].height);for(let xt=0,Tt=oe.length;xt<Tt;xt++)Ut=oe[xt],le?Q&&e.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,At,kt,Ut.data):e.texImage2D(o.TEXTURE_2D,xt,Gt,Ut.width,Ut.height,0,At,kt,Ut.data);A.generateMipmaps=!1}else le?(fe&&e.texStorage2D(o.TEXTURE_2D,Wt,Gt,vt.width,vt.height),Q&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,vt.width,vt.height,At,kt,vt.data)):e.texImage2D(o.TEXTURE_2D,0,Gt,vt.width,vt.height,0,At,kt,vt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,Gt,oe[0].width,oe[0].height,vt.depth);for(let xt=0,Tt=oe.length;xt<Tt;xt++)if(Ut=oe[xt],A.format!==An)if(At!==null)if(le){if(Q)if(A.layerUpdates.size>0){const $t=ec(Ut.width,Ut.height,A.format,A.type);for(const Ct of A.layerUpdates){const Kt=Ut.data.subarray(Ct*$t/Ut.data.BYTES_PER_ELEMENT,(Ct+1)*$t/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,Ct,Ut.width,Ut.height,1,At,Kt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ut.width,Ut.height,vt.depth,At,Ut.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,xt,Gt,Ut.width,Ut.height,vt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Q&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ut.width,Ut.height,vt.depth,At,kt,Ut.data):e.texImage3D(o.TEXTURE_2D_ARRAY,xt,Gt,Ut.width,Ut.height,vt.depth,0,At,kt,Ut.data)}else{le&&fe&&e.texStorage2D(o.TEXTURE_2D,Wt,Gt,oe[0].width,oe[0].height);for(let xt=0,Tt=oe.length;xt<Tt;xt++)Ut=oe[xt],A.format!==An?At!==null?le?Q&&e.compressedTexSubImage2D(o.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,At,Ut.data):e.compressedTexImage2D(o.TEXTURE_2D,xt,Gt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Q&&e.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,At,kt,Ut.data):e.texImage2D(o.TEXTURE_2D,xt,Gt,Ut.width,Ut.height,0,At,kt,Ut.data)}else if(A.isDataArrayTexture)if(le){if(fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,Gt,vt.width,vt.height,vt.depth),Q)if(A.layerUpdates.size>0){const xt=ec(vt.width,vt.height,A.format,A.type);for(const Tt of A.layerUpdates){const $t=vt.data.subarray(Tt*xt/vt.data.BYTES_PER_ELEMENT,(Tt+1)*xt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Tt,vt.width,vt.height,1,At,kt,$t)}A.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,At,kt,vt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Gt,vt.width,vt.height,vt.depth,0,At,kt,vt.data);else if(A.isData3DTexture)le?(fe&&e.texStorage3D(o.TEXTURE_3D,Wt,Gt,vt.width,vt.height,vt.depth),Q&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,At,kt,vt.data)):e.texImage3D(o.TEXTURE_3D,0,Gt,vt.width,vt.height,vt.depth,0,At,kt,vt.data);else if(A.isFramebufferTexture){if(fe)if(le)e.texStorage2D(o.TEXTURE_2D,Wt,Gt,vt.width,vt.height);else{let xt=vt.width,Tt=vt.height;for(let $t=0;$t<Wt;$t++)e.texImage2D(o.TEXTURE_2D,$t,Gt,xt,Tt,0,At,kt,null),xt>>=1,Tt>>=1}}else if(oe.length>0){if(le&&fe){const xt=ft(oe[0]);e.texStorage2D(o.TEXTURE_2D,Wt,Gt,xt.width,xt.height)}for(let xt=0,Tt=oe.length;xt<Tt;xt++)Ut=oe[xt],le?Q&&e.texSubImage2D(o.TEXTURE_2D,xt,0,0,At,kt,Ut):e.texImage2D(o.TEXTURE_2D,xt,Gt,At,kt,Ut);A.generateMipmaps=!1}else if(le){if(fe){const xt=ft(vt);e.texStorage2D(o.TEXTURE_2D,Wt,Gt,xt.width,xt.height)}Q&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,At,kt,vt)}else e.texImage2D(o.TEXTURE_2D,0,Gt,At,kt,vt);m(A)&&d(L),$.__version=B.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function X(P,A,I){if(A.image.length!==6)return;const L=_t(P,A),G=A.source;e.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+I);const B=n.get(G);if(G.version!==B.__version||L===!0){e.activeTexture(o.TEXTURE0+I);const $=Ce.getPrimaries(Ce.workingColorSpace),K=A.colorSpace===Pn?null:Ce.getPrimaries(A.colorSpace),dt=A.colorSpace===Pn||$===K?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Ot=A.isCompressedTexture||A.image[0].isCompressedTexture,vt=A.image[0]&&A.image[0].isDataTexture,At=[];for(let Tt=0;Tt<6;Tt++)!Ot&&!vt?At[Tt]=x(A.image[Tt],!0,i.maxCubemapSize):At[Tt]=vt?A.image[Tt].image:A.image[Tt],At[Tt]=St(A,At[Tt]);const kt=At[0],Gt=s.convert(A.format,A.colorSpace),Ut=s.convert(A.type),oe=M(A.internalFormat,Gt,Ut,A.colorSpace),le=A.isVideoTexture!==!0,fe=B.__version===void 0||L===!0,Q=G.dataReady;let Wt=b(A,kt);at(o.TEXTURE_CUBE_MAP,A);let xt;if(Ot){le&&fe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,oe,kt.width,kt.height);for(let Tt=0;Tt<6;Tt++){xt=At[Tt].mipmaps;for(let $t=0;$t<xt.length;$t++){const Ct=xt[$t];A.format!==An?Gt!==null?le?Q&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Ct.width,Ct.height,Gt,Ct.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,oe,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Q&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Ct.width,Ct.height,Gt,Ut,Ct.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,oe,Ct.width,Ct.height,0,Gt,Ut,Ct.data)}}}else{if(xt=A.mipmaps,le&&fe){xt.length>0&&Wt++;const Tt=ft(At[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,oe,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(vt){le?Q&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,At[Tt].width,At[Tt].height,Gt,Ut,At[Tt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,oe,At[Tt].width,At[Tt].height,0,Gt,Ut,At[Tt].data);for(let $t=0;$t<xt.length;$t++){const Kt=xt[$t].image[Tt].image;le?Q&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,Kt.width,Kt.height,Gt,Ut,Kt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,oe,Kt.width,Kt.height,0,Gt,Ut,Kt.data)}}else{le?Q&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Gt,Ut,At[Tt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,oe,Gt,Ut,At[Tt]);for(let $t=0;$t<xt.length;$t++){const Ct=xt[$t];le?Q&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,Gt,Ut,Ct.image[Tt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,oe,Gt,Ut,Ct.image[Tt])}}}m(A)&&d(o.TEXTURE_CUBE_MAP),B.__version=G.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function tt(P,A,I,L,G,B){const $=s.convert(I.format,I.colorSpace),K=s.convert(I.type),dt=M(I.internalFormat,$,K,I.colorSpace),Ot=n.get(A),vt=n.get(I);if(vt.__renderTarget=A,!Ot.__hasExternalTextures){const At=Math.max(1,A.width>>B),kt=Math.max(1,A.height>>B);G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?e.texImage3D(G,B,dt,At,kt,A.depth,0,$,K,null):e.texImage2D(G,B,dt,At,kt,0,$,K,null)}e.bindFramebuffer(o.FRAMEBUFFER,P),mt(A)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,L,G,vt.__webglTexture,0,pt(A)):(G===o.TEXTURE_2D||G>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,L,G,vt.__webglTexture,B),e.bindFramebuffer(o.FRAMEBUFFER,null)}function ot(P,A,I){if(o.bindRenderbuffer(o.RENDERBUFFER,P),A.depthBuffer){const L=A.depthTexture,G=L&&L.isDepthTexture?L.type:null,B=v(A.stencilBuffer,G),$=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,K=pt(A);mt(A)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,K,B,A.width,A.height):I?o.renderbufferStorageMultisample(o.RENDERBUFFER,K,B,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,B,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,$,o.RENDERBUFFER,P)}else{const L=A.textures;for(let G=0;G<L.length;G++){const B=L[G],$=s.convert(B.format,B.colorSpace),K=s.convert(B.type),dt=M(B.internalFormat,$,K,B.colorSpace),Ot=pt(A);I&&mt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,dt,A.width,A.height):mt(A)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,dt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,dt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ut(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const L=n.get(A.depthTexture);L.__renderTarget=A,(!L.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);const G=L.__webglTexture,B=pt(A);if(A.depthTexture.format===qs)mt(A)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,G,0,B):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,G,0);else if(A.depthTexture.format===Ys)mt(A)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,G,0,B):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function wt(P){const A=n.get(P),I=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const L=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),L){const G=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,L.removeEventListener("dispose",G)};L.addEventListener("dispose",G),A.__depthDisposeCallback=G}A.__boundDepthTexture=L}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ut(A.__webglFramebuffer,P)}else if(I){A.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[L]),A.__webglDepthbuffer[L]===void 0)A.__webglDepthbuffer[L]=o.createRenderbuffer(),ot(A.__webglDepthbuffer[L],P,!1);else{const G=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,B=A.__webglDepthbuffer[L];o.bindRenderbuffer(o.RENDERBUFFER,B),o.framebufferRenderbuffer(o.FRAMEBUFFER,G,o.RENDERBUFFER,B)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ot(A.__webglDepthbuffer,P,!1);else{const L=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,G=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,G),o.framebufferRenderbuffer(o.FRAMEBUFFER,L,o.RENDERBUFFER,G)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Rt(P,A,I){const L=n.get(P);A!==void 0&&tt(L.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),I!==void 0&&wt(P)}function Lt(P){const A=P.texture,I=n.get(P),L=n.get(A);P.addEventListener("dispose",E);const G=P.textures,B=P.isWebGLCubeRenderTarget===!0,$=G.length>1;if($||(L.__webglTexture===void 0&&(L.__webglTexture=o.createTexture()),L.__version=A.version,a.memory.textures++),B){I.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps&&A.mipmaps.length>0){I.__webglFramebuffer[K]=[];for(let dt=0;dt<A.mipmaps.length;dt++)I.__webglFramebuffer[K][dt]=o.createFramebuffer()}else I.__webglFramebuffer[K]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){I.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)I.__webglFramebuffer[K]=o.createFramebuffer()}else I.__webglFramebuffer=o.createFramebuffer();if($)for(let K=0,dt=G.length;K<dt;K++){const Ot=n.get(G[K]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=o.createTexture(),a.memory.textures++)}if(P.samples>0&&mt(P)===!1){I.__webglMultisampledFramebuffer=o.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let K=0;K<G.length;K++){const dt=G[K];I.__webglColorRenderbuffer[K]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,I.__webglColorRenderbuffer[K]);const Ot=s.convert(dt.format,dt.colorSpace),vt=s.convert(dt.type),At=M(dt.internalFormat,Ot,vt,dt.colorSpace,P.isXRRenderTarget===!0),kt=pt(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,kt,At,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+K,o.RENDERBUFFER,I.__webglColorRenderbuffer[K])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(I.__webglDepthRenderbuffer=o.createRenderbuffer(),ot(I.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(B){e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture),at(o.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps&&A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)tt(I.__webglFramebuffer[K][dt],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt);else tt(I.__webglFramebuffer[K],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(A)&&d(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($){for(let K=0,dt=G.length;K<dt;K++){const Ot=G[K],vt=n.get(Ot);e.bindTexture(o.TEXTURE_2D,vt.__webglTexture),at(o.TEXTURE_2D,Ot),tt(I.__webglFramebuffer,P,Ot,o.COLOR_ATTACHMENT0+K,o.TEXTURE_2D,0),m(Ot)&&d(o.TEXTURE_2D)}e.unbindTexture()}else{let K=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(K,L.__webglTexture),at(K,A),A.mipmaps&&A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)tt(I.__webglFramebuffer[dt],P,A,o.COLOR_ATTACHMENT0,K,dt);else tt(I.__webglFramebuffer,P,A,o.COLOR_ATTACHMENT0,K,0);m(A)&&d(K),e.unbindTexture()}P.depthBuffer&&wt(P)}function rt(P){const A=P.textures;for(let I=0,L=A.length;I<L;I++){const G=A[I];if(m(G)){const B=y(P),$=n.get(G).__webglTexture;e.bindTexture(B,$),d(B),e.unbindTexture()}}}const It=[],U=[];function Ft(P){if(P.samples>0){if(mt(P)===!1){const A=P.textures,I=P.width,L=P.height;let G=o.COLOR_BUFFER_BIT;const B=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,$=n.get(P),K=A.length>1;if(K)for(let dt=0;dt<A.length;dt++)e.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,$.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let dt=0;dt<A.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(G|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(G|=o.STENCIL_BUFFER_BIT)),K){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,$.__webglColorRenderbuffer[dt]);const Ot=n.get(A[dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ot,0)}o.blitFramebuffer(0,0,I,L,0,0,I,L,G,o.NEAREST),l===!0&&(It.length=0,U.length=0,It.push(o.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(It.push(B),U.push(B),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,U)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<A.length;dt++){e.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,$.__webglColorRenderbuffer[dt]);const Ot=n.get(A[dt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,$.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.TEXTURE_2D,Ot,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const A=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function pt(P){return Math.min(i.maxSamples,P.samples)}function mt(P){const A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function lt(P){const A=a.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function St(P,A){const I=P.colorSpace,L=P.format,G=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||I!==fs&&I!==Pn&&(Ce.getTransfer(I)===Ne?(L!==An||G!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),A}function ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=Rt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=mt}function jg(o,t){function e(n,i=Pn){let s;const a=Ce.getTransfer(i);if(n===Kn)return o.UNSIGNED_BYTE;if(n===Xr)return o.UNSIGNED_SHORT_4_4_4_4;if(n===qr)return o.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return o.BYTE;if(n===sh)return o.SHORT;if(n===Vs)return o.UNSIGNED_SHORT;if(n===Vr)return o.INT;if(n===Ai)return o.UNSIGNED_INT;if(n===Ln)return o.FLOAT;if(n===Qs)return o.HALF_FLOAT;if(n===ah)return o.ALPHA;if(n===rh)return o.RGB;if(n===An)return o.RGBA;if(n===lh)return o.LUMINANCE;if(n===ch)return o.LUMINANCE_ALPHA;if(n===qs)return o.DEPTH_COMPONENT;if(n===Ys)return o.DEPTH_STENCIL;if(n===Yr)return o.RED;if(n===$r)return o.RED_INTEGER;if(n===hh)return o.RG;if(n===Zr)return o.RG_INTEGER;if(n===Jr)return o.RGBA_INTEGER;if(n===Oo||n===Bo||n===Go||n===Ho)if(a===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cr||n===hr||n===ur||n===dr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===cr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ur)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fr||n===pr||n===mr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fr||n===pr)return a===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gr||n===vr||n===xr||n===Mr||n===yr||n===wr||n===Sr||n===_r||n===br||n===Tr||n===Er||n===Ar||n===Cr||n===Rr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_r)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===br)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Er)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ar)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rr)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Pr||n===Lr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Wo)return a===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===Dr||n===Ir||n===Fr)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ir)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`;class ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new tn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:Qg,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nv extends xs{constructor(t,e){super();const n=this;let i=null,s=1,a=null,r="local-floor",l=1,c=null,u=null,h=null,p=null,f=null,g=null;const x=new ev,m=e.getContextAttributes();let d=null,y=null;const M=[],v=[],b=new Bt;let S=null;const E=new un;E.viewport=new Ue;const R=new un;R.viewport=new Ue;const _=[E,R],w=new _f;let T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let X=M[D];return X===void 0&&(X=new Pa,M[D]=X),X.getTargetRaySpace()},this.getControllerGrip=function(D){let X=M[D];return X===void 0&&(X=new Pa,M[D]=X),X.getGripSpace()},this.getHand=function(D){let X=M[D];return X===void 0&&(X=new Pa,M[D]=X),X.getHandSpace()};function k(D){const X=v.indexOf(D.inputSource);if(X===-1)return;const tt=M[X];tt!==void 0&&(tt.update(D.inputSource,D.frame,c||a),tt.dispatchEvent({type:D.type,data:D.inputSource}))}function W(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",O);for(let D=0;D<M.length;D++){const X=v[D];X!==null&&(v[D]=null,M[D].disconnect(X))}T=null,N=null,x.reset(),t.setRenderTarget(d),f=null,p=null,h=null,i=null,y=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){s=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",W),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ot=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Ys:qs,ot=m.stencil?Xs:Ai);const wt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};h=new XRWebGLBinding(i,e),p=h.createProjectionLayer(wt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Ci(p.textureWidth,p.textureHeight,{format:An,type:Kn,depthTexture:new Th(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ci(f.framebufferWidth,f.framebufferHeight,{format:An,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),_t.setContext(i),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(D){for(let X=0;X<D.removed.length;X++){const tt=D.removed[X],ot=v.indexOf(tt);ot>=0&&(v[ot]=null,M[ot].disconnect(tt))}for(let X=0;X<D.added.length;X++){const tt=D.added[X];let ot=v.indexOf(tt);if(ot===-1){for(let wt=0;wt<M.length;wt++)if(wt>=v.length){v.push(tt),ot=wt;break}else if(v[wt]===null){v[wt]=tt,ot=wt;break}if(ot===-1)break}const ut=M[ot];ut&&ut.connect(tt)}}const H=new F,nt=new F;function V(D,X,tt){H.setFromMatrixPosition(X.matrixWorld),nt.setFromMatrixPosition(tt.matrixWorld);const ot=H.distanceTo(nt),ut=X.projectionMatrix.elements,wt=tt.projectionMatrix.elements,Rt=ut[14]/(ut[10]-1),Lt=ut[14]/(ut[10]+1),rt=(ut[9]+1)/ut[5],It=(ut[9]-1)/ut[5],U=(ut[8]-1)/ut[0],Ft=(wt[8]+1)/wt[0],pt=Rt*U,mt=Rt*Ft,lt=ot/(-U+Ft),St=lt*-U;if(X.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(St),D.translateZ(lt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ut[10]===-1)D.projectionMatrix.copy(X.projectionMatrix),D.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const ft=Rt+lt,P=Lt+lt,A=pt-St,I=mt+(ot-St),L=rt*Lt/P*ft,G=It*Lt/P*ft;D.projectionMatrix.makePerspective(A,I,L,G,ft,P),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function it(D,X){X===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(X.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let X=D.near,tt=D.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),w.near=R.near=E.near=X,w.far=R.far=E.far=tt,(T!==w.near||N!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),T=w.near,N=w.far),E.layers.mask=D.layers.mask|2,R.layers.mask=D.layers.mask|4,w.layers.mask=E.layers.mask|R.layers.mask;const ot=D.parent,ut=w.cameras;it(w,ot);for(let wt=0;wt<ut.length;wt++)it(ut[wt],ot);ut.length===2?V(w,E,R):w.projectionMatrix.copy(E.projectionMatrix),j(D,w,ot)};function j(D,X,tt){tt===null?D.matrix.copy(X.matrixWorld):(D.matrix.copy(tt.matrixWorld),D.matrix.invert(),D.matrix.multiply(X.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(X.projectionMatrix),D.projectionMatrixInverse.copy(X.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=ps*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(D){l=D,p!==null&&(p.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Z=null;function at(D,X){if(u=X.getViewerPose(c||a),g=X,u!==null){const tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;tt.length!==w.cameras.length&&(w.cameras.length=0,ot=!0);for(let Rt=0;Rt<tt.length;Rt++){const Lt=tt[Rt];let rt=null;if(f!==null)rt=f.getViewport(Lt);else{const U=h.getViewSubImage(p,Lt);rt=U.viewport,Rt===0&&(t.setRenderTargetTextures(y,U.colorTexture,U.depthStencilTexture),t.setRenderTarget(y))}let It=_[Rt];It===void 0&&(It=new un,It.layers.enable(Rt),It.viewport=new Ue,_[Rt]=It),It.matrix.fromArray(Lt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Lt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(rt.x,rt.y,rt.width,rt.height),Rt===0&&(w.matrix.copy(It.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ot===!0&&w.cameras.push(It)}const ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Rt=h.getDepthInformation(tt[0]);Rt&&Rt.isValid&&Rt.texture&&x.init(t,Rt,i.renderState)}}for(let tt=0;tt<M.length;tt++){const ot=v[tt],ut=M[tt];ot!==null&&ut!==void 0&&ut.update(ot,X,c||a)}Z&&Z(D,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}const _t=new Fh;_t.setAnimationLoop(at),this.setAnimationLoop=function(D){Z=D},this.dispose=function(){}}}const xi=new gn,iv=new ue;function sv(o,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,yh(o)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,y,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&r(m,d)):d.isPointsMaterial?l(m,d,y,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,xi.copy(v),xi.x*=-1,xi.y*=-1,xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(xi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function r(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ov(o,t,e,n){let i={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=i[y.id];v===void 0&&(g(y),v=u(y),i[y.id]=v,y.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(y,b);const S=t.render.frame;s[y.id]!==S&&(p(y),s[y.id]=S)}function u(y){const M=h();y.__bindingPointIndex=M;const v=o.createBuffer(),b=y.__size,S=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,v),o.bufferData(o.UNIFORM_BUFFER,b,S),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,v),v}function h(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=i[y.id],v=y.uniforms,b=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let S=0,E=v.length;S<E;S++){const R=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,w=R.length;_<w;_++){const T=R[_];if(f(T,S,_,b)===!0){const N=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let W=0;for(let O=0;O<k.length;O++){const H=k[O],nt=x(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,o.bufferSubData(o.UNIFORM_BUFFER,N+W,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,N,T.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(y,M,v,b){const S=y.value,E=M+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{const R=b[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(y){const M=y.uniforms;let v=0;const b=16;for(let E=0,R=M.length;E<R;E++){const _=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,T=_.length;w<T;w++){const N=_[w],k=Array.isArray(N.value)?N.value:[N.value];for(let W=0,O=k.length;W<O;W++){const H=k[W],nt=x(H),V=v%b,it=V%nt.boundary,j=V+it;v+=it,j!==0&&b-j<nt.storage&&(v+=b-j),N.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=nt.storage}}}const S=v%b;return S>0&&(v+=b-S),y.__size=v,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function d(){for(const y in i)o.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:d}}class av{constructor(t={}){const{canvas:e=Yu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=Qe;let S=0,E=0,R=null,_=-1,w=null;const T=new Ue,N=new Ue;let k=null;const W=new q(0);let O=0,H=e.width,nt=e.height,V=1,it=null,j=null;const Z=new Ue(0,0,H,nt),at=new Ue(0,0,H,nt);let _t=!1;const D=new el;let X=!1,tt=!1;const ot=new ue,ut=new ue,wt=new F,Rt=new Ue,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function It(){return R===null?V:1}let U=n;function Ft(C,z){return e.getContext(C,z)}try{const C={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hr}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),U===null){const z="webgl2";if(U=Ft(z,C),U===null)throw Ft(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let pt,mt,lt,St,ft,P,A,I,L,G,B,$,K,dt,Ot,vt,At,kt,Gt,Ut,oe,le,fe,Q;function Wt(){pt=new gm(U),pt.init(),le=new jg(U,pt),mt=new cm(U,pt,t,le),lt=new Jg(U,pt),mt.reverseDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),St=new Mm(U),ft=new kg,P=new Kg(U,pt,lt,ft,mt,le,St),A=new um(v),I=new mm(v),L=new Tf(U),fe=new rm(U,L),G=new vm(U,L,St,fe),B=new wm(U,G,L,St),Gt=new ym(U,mt,P),vt=new hm(ft),$=new Ug(v,A,I,pt,mt,fe,vt),K=new sv(v,ft),dt=new Og,Ot=new Xg(pt),kt=new am(v,A,I,lt,B,f,l),At=new $g(v,B,mt),Q=new ov(U,St,mt,lt),Ut=new lm(U,pt,St),oe=new xm(U,pt,St),St.programs=$.programs,v.capabilities=mt,v.extensions=pt,v.properties=ft,v.renderLists=dt,v.shadowMap=At,v.state=lt,v.info=St}Wt();const xt=new nv(v,U);this.xr=xt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(H,nt,!1))},this.getSize=function(C){return C.set(H,nt)},this.setSize=function(C,z,J=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,nt=z,e.width=Math.floor(C*V),e.height=Math.floor(z*V),J===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(H*V,nt*V).floor()},this.setDrawingBufferSize=function(C,z,J){H=C,nt=z,V=J,e.width=Math.floor(C*J),e.height=Math.floor(z*J),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,z,J,et){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,z,J,et),lt.viewport(T.copy(Z).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,z,J,et){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,z,J,et),lt.scissor(N.copy(at).multiplyScalar(V).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(C){lt.setScissorTest(_t=C)},this.setOpaqueSort=function(C){it=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,J=!0){let et=0;if(C){let Y=!1;if(R!==null){const ht=R.texture.format;Y=ht===Jr||ht===Zr||ht===$r}if(Y){const ht=R.texture.type,Et=ht===Kn||ht===Ai||ht===Vs||ht===Xs||ht===Xr||ht===qr,Pt=kt.getClearColor(),Dt=kt.getClearAlpha(),Xt=Pt.r,Zt=Pt.g,gt=Pt.b;Et?(g[0]=Xt,g[1]=Zt,g[2]=gt,g[3]=Dt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Xt,x[1]=Zt,x[2]=gt,x[3]=Dt,U.clearBufferiv(U.COLOR,0,x))}else et|=U.COLOR_BUFFER_BIT}z&&(et|=U.DEPTH_BUFFER_BIT),J&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),kt.dispose(),dt.dispose(),Ot.dispose(),ft.dispose(),A.dispose(),I.dispose(),B.dispose(),fe.dispose(),Q.dispose(),$.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",ci),xt.removeEventListener("sessionend",Ni),Mn.stop()};function Tt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function $t(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=St.autoReset,z=At.enabled,J=At.autoUpdate,et=At.needsUpdate,Y=At.type;Wt(),St.autoReset=C,At.enabled=z,At.autoUpdate=J,At.needsUpdate=et,At.type=Y}function Ct(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Kt(C){const z=C.target;z.removeEventListener("dispose",Kt),Ee(z)}function Ee(C){Ae(C),ft.remove(C)}function Ae(C){const z=ft.get(C).programs;z!==void 0&&(z.forEach(function(J){$.releaseProgram(J)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,J,et,Y,ht){z===null&&(z=Lt);const Et=Y.isMesh&&Y.matrixWorld.determinant()<0,Pt=qt(C,z,J,et,Y);lt.setMaterial(et,Et);let Dt=J.index,Xt=1;if(et.wireframe===!0){if(Dt=G.getWireframeAttribute(J),Dt===void 0)return;Xt=2}const Zt=J.drawRange,gt=J.attributes.position;let Mt=Zt.start*Xt,Jt=(Zt.start+Zt.count)*Xt;ht!==null&&(Mt=Math.max(Mt,ht.start*Xt),Jt=Math.min(Jt,(ht.start+ht.count)*Xt)),Dt!==null?(Mt=Math.max(Mt,0),Jt=Math.min(Jt,Dt.count)):gt!=null&&(Mt=Math.max(Mt,0),Jt=Math.min(Jt,gt.count));const Qt=Jt-Mt;if(Qt<0||Qt===1/0)return;fe.setup(Y,et,Pt,J,Dt);let yt,ne=Ut;if(Dt!==null&&(yt=L.get(Dt),ne=oe,ne.setIndex(yt)),Y.isMesh)et.wireframe===!0?(lt.setLineWidth(et.wireframeLinewidth*It()),ne.setMode(U.LINES)):ne.setMode(U.TRIANGLES);else if(Y.isLine){let Ht=et.linewidth;Ht===void 0&&(Ht=1),lt.setLineWidth(Ht*It()),Y.isLineSegments?ne.setMode(U.LINES):Y.isLineLoop?ne.setMode(U.LINE_LOOP):ne.setMode(U.LINE_STRIP)}else Y.isPoints?ne.setMode(U.POINTS):Y.isSprite&&ne.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))ne.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ht=Y._multiDrawStarts,re=Y._multiDrawCounts,ie=Y._multiDrawCount,me=Dt?L.get(Dt).bytesPerElement:1,Le=ft.get(et).currentProgram.getUniforms();for(let ve=0;ve<ie;ve++)Le.setValue(U,"_gl_DrawID",ve),ne.render(Ht[ve]/me,re[ve])}else if(Y.isInstancedMesh)ne.renderInstances(Mt,Qt,Y.count);else if(J.isInstancedBufferGeometry){const Ht=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,re=Math.min(J.instanceCount,Ht);ne.renderInstances(Mt,Qt,re)}else ne.render(Mt,Qt)};function we(C,z,J){C.transparent===!0&&C.side===ze&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,zn(C,z,J),C.side=Jn,C.needsUpdate=!0,zn(C,z,J),C.side=ze):zn(C,z,J)}this.compile=function(C,z,J=null){J===null&&(J=C),d=Ot.get(J),d.init(z),M.push(d),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),C!==J&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();const et=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ht=Y.material;if(ht)if(Array.isArray(ht))for(let Et=0;Et<ht.length;Et++){const Pt=ht[Et];we(Pt,J,Y),et.add(Pt)}else we(ht,J,Y),et.add(ht)}),d=M.pop(),et},this.compileAsync=function(C,z,J=null){const et=this.compile(C,z,J);return new Promise(Y=>{function ht(){if(et.forEach(function(Et){ft.get(Et).currentProgram.isReady()&&et.delete(Et)}),et.size===0){Y(C);return}setTimeout(ht,10)}pt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ze=null;function Je(C){Ze&&Ze(C)}function ci(){Mn.stop()}function Ni(){Mn.start()}const Mn=new Fh;Mn.setAnimationLoop(Je),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(C){Ze=C,xt.setAnimationLoop(C),C===null?Mn.stop():Mn.start()},xt.addEventListener("sessionstart",ci),xt.addEventListener("sessionend",Ni),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(z),z=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,R),d=Ot.get(C,M.length),d.init(z),M.push(d),ut.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),D.setFromProjectionMatrix(ut),tt=this.localClippingEnabled,X=vt.init(this.clippingPlanes,tt),m=dt.get(C,y.length),m.init(),y.push(m),xt.enabled===!0&&xt.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&jn(ht,z,-1/0,v.sortObjects)}jn(C,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(it,j),rt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,rt&&kt.addToRenderList(m,C),this.info.render.frame++,X===!0&&vt.beginShadows();const J=d.state.shadowsArray;At.render(J,C,z),X===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=m.opaque,Y=m.transmissive;if(d.setupLights(),z.isArrayCamera){const ht=z.cameras;if(Y.length>0)for(let Et=0,Pt=ht.length;Et<Pt;Et++){const Dt=ht[Et];kn(et,Y,C,Dt)}rt&&kt.render(C);for(let Et=0,Pt=ht.length;Et<Pt;Et++){const Dt=ht[Et];Un(m,C,Dt,Dt.viewport)}}else Y.length>0&&kn(et,Y,C,z),rt&&kt.render(C),Un(m,C,z);R!==null&&E===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,z),fe.resetDefaultState(),_=-1,w=null,M.pop(),M.length>0?(d=M[M.length-1],X===!0&&vt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function jn(C,z,J,et){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||D.intersectsSprite(C)){et&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const Et=B.update(C),Pt=C.material;Pt.visible&&m.push(C,Et,Pt,J,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||D.intersectsObject(C))){const Et=B.update(C),Pt=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Rt.copy(Et.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Pt)){const Dt=Et.groups;for(let Xt=0,Zt=Dt.length;Xt<Zt;Xt++){const gt=Dt[Xt],Mt=Pt[gt.materialIndex];Mt&&Mt.visible&&m.push(C,Et,Mt,J,Rt.z,gt)}}else Pt.visible&&m.push(C,Et,Pt,J,Rt.z,null)}}const ht=C.children;for(let Et=0,Pt=ht.length;Et<Pt;Et++)jn(ht[Et],z,J,et)}function Un(C,z,J,et){const Y=C.opaque,ht=C.transmissive,Et=C.transparent;d.setupLightsView(J),X===!0&&vt.setGlobalState(v.clippingPlanes,J),et&&lt.viewport(T.copy(et)),Y.length>0&&cn(Y,z,J),ht.length>0&&cn(ht,z,J),Et.length>0&&cn(Et,z,J),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function kn(C,z,J,et){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[et.id]===void 0&&(d.state.transmissionRenderTarget[et.id]=new Ci(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Qs:Kn,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const ht=d.state.transmissionRenderTarget[et.id],Et=et.viewport||T;ht.setSize(Et.z*v.transmissionResolutionScale,Et.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(W),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),rt&&kt.render(J);const Dt=v.toneMapping;v.toneMapping=ri;const Xt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),d.setupLightsView(et),X===!0&&vt.setGlobalState(v.clippingPlanes,et),cn(C,J,et),P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let gt=0,Mt=z.length;gt<Mt;gt++){const Jt=z[gt],Qt=Jt.object,yt=Jt.geometry,ne=Jt.material,Ht=Jt.group;if(ne.side===ze&&Qt.layers.test(et.layers)){const re=ne.side;ne.side=ln,ne.needsUpdate=!0,hi(Qt,J,et,yt,ne,Ht),ne.side=re,ne.needsUpdate=!0,Zt=!0}}Zt===!0&&(P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht))}v.setRenderTarget(Pt),v.setClearColor(W,O),Xt!==void 0&&(et.viewport=Xt),v.toneMapping=Dt}function cn(C,z,J){const et=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,ht=C.length;Y<ht;Y++){const Et=C[Y],Pt=Et.object,Dt=Et.geometry,Xt=Et.group;let Zt=Et.material;Zt.allowOverride===!0&&et!==null&&(Zt=et),Pt.layers.test(J.layers)&&hi(Pt,z,J,Dt,Zt,Xt)}}function hi(C,z,J,et,Y,ht){C.onBeforeRender(v,z,J,et,Y,ht),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(v,z,J,et,C,ht),Y.transparent===!0&&Y.side===ze&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,v.renderBufferDirect(J,z,et,Y,C,ht),Y.side=Jn,Y.needsUpdate=!0,v.renderBufferDirect(J,z,et,Y,C,ht),Y.side=ze):v.renderBufferDirect(J,z,et,Y,C,ht),C.onAfterRender(v,z,J,et,Y,ht)}function zn(C,z,J){z.isScene!==!0&&(z=Lt);const et=ft.get(C),Y=d.state.lights,ht=d.state.shadowsArray,Et=Y.state.version,Pt=$.getParameters(C,Y.state,ht,z,J),Dt=$.getProgramCacheKey(Pt);let Xt=et.programs;et.environment=C.isMeshStandardMaterial?z.environment:null,et.fog=z.fog,et.envMap=(C.isMeshStandardMaterial?I:A).get(C.envMap||et.environment),et.envMapRotation=et.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",Kt),Xt=new Map,et.programs=Xt);let Zt=Xt.get(Dt);if(Zt!==void 0){if(et.currentProgram===Zt&&et.lightsStateVersion===Et)return ui(C,Pt),Zt}else Pt.uniforms=$.getUniforms(C),C.onBeforeCompile(Pt,v),Zt=$.acquireProgram(Pt,Dt),Xt.set(Dt,Zt),et.uniforms=Pt.uniforms;const gt=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(gt.clippingPlanes=vt.uniform),ui(C,Pt),et.needsLights=ae(C),et.lightsStateVersion=Et,et.needsLights&&(gt.ambientLightColor.value=Y.state.ambient,gt.lightProbe.value=Y.state.probe,gt.directionalLights.value=Y.state.directional,gt.directionalLightShadows.value=Y.state.directionalShadow,gt.spotLights.value=Y.state.spot,gt.spotLightShadows.value=Y.state.spotShadow,gt.rectAreaLights.value=Y.state.rectArea,gt.ltc_1.value=Y.state.rectAreaLTC1,gt.ltc_2.value=Y.state.rectAreaLTC2,gt.pointLights.value=Y.state.point,gt.pointLightShadows.value=Y.state.pointShadow,gt.hemisphereLights.value=Y.state.hemi,gt.directionalShadowMap.value=Y.state.directionalShadowMap,gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,gt.spotShadowMap.value=Y.state.spotShadowMap,gt.spotLightMatrix.value=Y.state.spotLightMatrix,gt.spotLightMap.value=Y.state.spotLightMap,gt.pointShadowMap.value=Y.state.pointShadowMap,gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=Zt,et.uniformsList=null,Zt}function On(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Xo.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function ui(C,z){const J=ft.get(C);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function qt(C,z,J,et,Y){z.isScene!==!0&&(z=Lt),P.resetTextureUnits();const ht=z.fog,Et=et.isMeshStandardMaterial?z.environment:null,Pt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fs,Dt=(et.isMeshStandardMaterial?I:A).get(et.envMap||Et),Xt=et.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),gt=!!J.morphAttributes.position,Mt=!!J.morphAttributes.normal,Jt=!!J.morphAttributes.color;let Qt=ri;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Qt=v.toneMapping);const yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ne=yt!==void 0?yt.length:0,Ht=ft.get(et),re=d.state.lights;if(X===!0&&(tt===!0||C!==w)){const be=C===w&&et.id===_;vt.setState(et,C,be)}let ie=!1;et.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==re.state.version||Ht.outputColorSpace!==Pt||Y.isBatchedMesh&&Ht.batching===!1||!Y.isBatchedMesh&&Ht.batching===!0||Y.isBatchedMesh&&Ht.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ht.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ht.instancing===!1||!Y.isInstancedMesh&&Ht.instancing===!0||Y.isSkinnedMesh&&Ht.skinning===!1||!Y.isSkinnedMesh&&Ht.skinning===!0||Y.isInstancedMesh&&Ht.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ht.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ht.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ht.instancingMorph===!1&&Y.morphTexture!==null||Ht.envMap!==Dt||et.fog===!0&&Ht.fog!==ht||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==vt.numPlanes||Ht.numIntersection!==vt.numIntersection)||Ht.vertexAlphas!==Xt||Ht.vertexTangents!==Zt||Ht.morphTargets!==gt||Ht.morphNormals!==Mt||Ht.morphColors!==Jt||Ht.toneMapping!==Qt||Ht.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Ht.__version=et.version);let me=Ht.currentProgram;ie===!0&&(me=zn(et,z,Y));let Le=!1,ve=!1,De=!1;const pe=me.getUniforms(),Te=Ht.uniforms;if(lt.useProgram(me.program)&&(Le=!0,ve=!0,De=!0),et.id!==_&&(_=et.id,ve=!0),Le||w!==C){lt.buffers.depth.getReversed()?(ot.copy(C.projectionMatrix),Zu(ot),Ju(ot),pe.setValue(U,"projectionMatrix",ot)):pe.setValue(U,"projectionMatrix",C.projectionMatrix),pe.setValue(U,"viewMatrix",C.matrixWorldInverse);const Pe=pe.map.cameraPosition;Pe!==void 0&&Pe.setValue(U,wt.setFromMatrixPosition(C.matrixWorld)),mt.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&pe.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,ve=!0,De=!0)}if(Y.isSkinnedMesh){pe.setOptional(U,Y,"bindMatrix"),pe.setOptional(U,Y,"bindMatrixInverse");const be=Y.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),pe.setValue(U,"boneTexture",be.boneTexture,P))}Y.isBatchedMesh&&(pe.setOptional(U,Y,"batchingTexture"),pe.setValue(U,"batchingTexture",Y._matricesTexture,P),pe.setOptional(U,Y,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",Y._indirectTexture,P),pe.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",Y._colorsTexture,P));const ge=J.morphAttributes;if((ge.position!==void 0||ge.normal!==void 0||ge.color!==void 0)&&Gt.update(Y,J,me),(ve||Ht.receiveShadow!==Y.receiveShadow)&&(Ht.receiveShadow=Y.receiveShadow,pe.setValue(U,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Te.envMap.value=Dt,Te.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&z.environment!==null&&(Te.envMapIntensity.value=z.environmentIntensity),ve&&(pe.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&ee(Te,De),ht&&et.fog===!0&&K.refreshFogUniforms(Te,ht),K.refreshMaterialUniforms(Te,et,V,nt,d.state.transmissionRenderTarget[C.id]),Xo.upload(U,On(Ht),Te,P)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Xo.upload(U,On(Ht),Te,P),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&pe.setValue(U,"center",Y.center),pe.setValue(U,"modelViewMatrix",Y.modelViewMatrix),pe.setValue(U,"normalMatrix",Y.normalMatrix),pe.setValue(U,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const be=et.uniformsGroups;for(let Pe=0,Ke=be.length;Pe<Ke;Pe++){const qe=be[Pe];Q.update(qe,me),Q.bind(qe,me)}}return me}function ee(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function ae(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,z,J){const et=ft.get(C);et.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ft.get(C.texture).__webglTexture=z,ft.get(C.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:J,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){const J=ft.get(C);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0};const se=U.createFramebuffer();this.setRenderTarget=function(C,z=0,J=0){R=C,S=z,E=J;let et=!0,Y=null,ht=!1,Et=!1;if(C){const Dt=ft.get(C);if(Dt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(U.FRAMEBUFFER,null),et=!1;else if(Dt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Dt.__hasExternalTextures)P.rebindTextures(C,ft.get(C.texture).__webglTexture,ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const gt=C.depthTexture;if(Dt.__boundDepthTexture!==gt){if(gt!==null&&ft.has(gt)&&(C.width!==gt.image.width||C.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Et=!0);const Zt=ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?Y=Zt[z][J]:Y=Zt[z],ht=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?Y=ft.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?Y=Zt[J]:Y=Zt,T.copy(C.viewport),N.copy(C.scissor),k=C.scissorTest}else T.copy(Z).multiplyScalar(V).floor(),N.copy(at).multiplyScalar(V).floor(),k=_t;if(J!==0&&(Y=se),lt.bindFramebuffer(U.FRAMEBUFFER,Y)&&et&&lt.drawBuffers(C,Y),lt.viewport(T),lt.scissor(N),lt.setScissorTest(k),ht){const Dt=ft.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Dt.__webglTexture,J)}else if(Et){const Dt=ft.get(C.texture),Xt=z;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.__webglTexture,J,Xt)}else if(C!==null&&J!==0){const Dt=ft.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(C,z,J,et,Y,ht,Et){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){lt.bindFramebuffer(U.FRAMEBUFFER,Pt);try{const Dt=C.texture,Xt=Dt.format,Zt=Dt.type;if(!mt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-et&&J>=0&&J<=C.height-Y&&U.readPixels(z,J,et,Y,le.convert(Xt),le.convert(Zt),ht)}finally{const Dt=R!==null?ft.get(R).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,z,J,et,Y,ht,Et){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt)if(z>=0&&z<=C.width-et&&J>=0&&J<=C.height-Y){lt.bindFramebuffer(U.FRAMEBUFFER,Pt);const Dt=C.texture,Xt=Dt.format,Zt=Dt.type;if(!mt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(z,J,et,Y,le.convert(Xt),le.convert(Zt),0);const Mt=R!==null?ft.get(R).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,Mt);const Jt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $u(U,Jt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(gt),U.deleteSync(Jt),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,J=0){const et=Math.pow(2,-J),Y=Math.floor(C.image.width*et),ht=Math.floor(C.image.height*et),Et=z!==null?z.x:0,Pt=z!==null?z.y:0;P.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Et,Pt,Y,ht),lt.unbindTexture()};const he=U.createFramebuffer(),jt=U.createFramebuffer();this.copyTextureToTexture=function(C,z,J=null,et=null,Y=0,ht=null){ht===null&&(Y!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=Y,Y=0):ht=0);let Et,Pt,Dt,Xt,Zt,gt,Mt,Jt,Qt;const yt=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(J!==null)Et=J.max.x-J.min.x,Pt=J.max.y-J.min.y,Dt=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,Zt=J.min.y,gt=J.isBox3?J.min.z:0;else{const ge=Math.pow(2,-Y);Et=Math.floor(yt.width*ge),Pt=Math.floor(yt.height*ge),C.isDataArrayTexture?Dt=yt.depth:C.isData3DTexture?Dt=Math.floor(yt.depth*ge):Dt=1,Xt=0,Zt=0,gt=0}et!==null?(Mt=et.x,Jt=et.y,Qt=et.z):(Mt=0,Jt=0,Qt=0);const ne=le.convert(z.format),Ht=le.convert(z.type);let re;z.isData3DTexture?(P.setTexture3D(z,0),re=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),re=U.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const ie=U.getParameter(U.UNPACK_ROW_LENGTH),me=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Le=U.getParameter(U.UNPACK_SKIP_PIXELS),ve=U.getParameter(U.UNPACK_SKIP_ROWS),De=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gt);const pe=C.isDataArrayTexture||C.isData3DTexture,Te=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){const ge=ft.get(C),be=ft.get(z),Pe=ft.get(ge.__renderTarget),Ke=ft.get(be.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Pe.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let qe=0;qe<Dt;qe++)pe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(C).__webglTexture,Y,gt+qe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(z).__webglTexture,ht,Qt+qe)),U.blitFramebuffer(Xt,Zt,Et,Pt,Mt,Jt,Et,Pt,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||ft.has(C)){const ge=ft.get(C),be=ft.get(z);lt.bindFramebuffer(U.READ_FRAMEBUFFER,he),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,jt);for(let Pe=0;Pe<Dt;Pe++)pe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ge.__webglTexture,Y,gt+Pe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,Y),Te?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.__webglTexture,ht,Qt+Pe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,ht),Y!==0?U.blitFramebuffer(Xt,Zt,Et,Pt,Mt,Jt,Et,Pt,U.COLOR_BUFFER_BIT,U.NEAREST):Te?U.copyTexSubImage3D(re,ht,Mt,Jt,Qt+Pe,Xt,Zt,Et,Pt):U.copyTexSubImage2D(re,ht,Mt,Jt,Xt,Zt,Et,Pt);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Te?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(re,ht,Mt,Jt,Qt,Et,Pt,Dt,ne,Ht,yt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(re,ht,Mt,Jt,Qt,Et,Pt,Dt,ne,yt.data):U.texSubImage3D(re,ht,Mt,Jt,Qt,Et,Pt,Dt,ne,Ht,yt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,Mt,Jt,Et,Pt,ne,Ht,yt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,Mt,Jt,yt.width,yt.height,ne,yt.data):U.texSubImage2D(U.TEXTURE_2D,ht,Mt,Jt,Et,Pt,ne,Ht,yt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ie),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),U.pixelStorei(U.UNPACK_SKIP_ROWS,ve),U.pixelStorei(U.UNPACK_SKIP_IMAGES,De),ht===0&&z.generateMipmaps&&U.generateMipmap(re),lt.unbindTexture()},this.copyTextureToTexture3D=function(C,z,J=null,et=null,Y=0){return Vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,J,et,Y)},this.initRenderTarget=function(C){ft.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),lt.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,lt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}function ra(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function la(o){let t=o>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function rv(){const o=["WULING","HEHUAN","CHILAI","TAROKO","YUSHAN","NANHU","BILU","SYUESHAN"],t=o[Math.floor(Math.random()*o.length)],e=2800+Math.floor(Math.random()*820);return`${t}-${e}`}const es=.8,ns=.6;class qo{perm=new Uint8Array(512);valTable=new Float32Array(256);constructor(t){const e=la(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i,this.valTable[i]=e()*2-1;for(let i=255;i>0;i--){const s=Math.floor(e()*(i+1)),a=n[i];n[i]=n[s],n[s]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,s=i<4?e:n,a=i<4?n:e;return((i&1)!==0?-s:s)+((i&2)!==0?-2*a:2*a)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),s=t-n,a=e-i,r=n&255,l=i&255,c=this.fade(s),u=this.fade(a),h=this.perm,p=h[h[r]+l],f=h[h[r]+l+1],g=h[h[r+1]+l],x=h[h[r+1]+l+1],m=this.lerp(this.grad(p,s,a),this.grad(g,s-1,a),c),d=this.lerp(this.grad(f,s,a-1),this.grad(x,s-1,a-1),c);return this.lerp(m,d,u)*.48}valueWithDeriv(t,e,n){const i=Math.floor(t),s=Math.floor(e),a=t-i,r=e-s,l=i&255,c=s&255,u=this.perm,h=this.valTable,p=h[u[u[l]+c]],f=h[u[u[l+1]+c]],g=h[u[u[l]+c+1]],x=h[u[u[l+1]+c+1]],m=a*a*a*(a*(a*6-15)+10),d=r*r*r*(r*(r*6-15)+10),y=30*a*a*(a*(a-2)+1),M=30*r*r*(r*(r-2)+1),v=p,b=f-p,S=g-p,E=p-f-g+x,R=v+b*m+S*d+E*m*d,_=y*(b+E*d),w=M*(S+E*m);return n?(n.v=R,n.dx=_,n.dy=w,n):{v:R,dx:_,dy:w}}fbm(t,e,n=4,i=2.03,s=.5){let a=0,r=.5,l=0,c=t,u=e;for(let h=0;h<n;h++){a+=r*this.sample(c,u),l+=r;const p=(es*c-ns*u)*i,f=(ns*c+es*u)*i;c=p,u=f,r*=s}return a/l}iqMountainFbm(t,e,n=5,i=.85){let s=0,a=.52,r=0,l=0,c=0,u=t,h=e;const p={v:0,dx:0,dy:0};for(let f=0;f<n;f++){this.valueWithDeriv(u,h,p),l+=p.dx,c+=p.dy;const g=1/(1+i*(l*l+c*c));s+=a*(p.v*.5+.5)*g,r+=a;const x=(es*u-ns*h)*2.04+3.17,m=(ns*u+es*h)*2.04-5.41;u=x,h=m,a*=.49}return st(s/(r||1),0,1)}swissRidged(t,e,n=5,i=.16){let s=0,a=.54,r=0,l=1,c=0,u=0,h=t,p=e;const f={v:0,dx:0,dy:0};for(let g=0;g<n;g++){this.valueWithDeriv(h+i*c,p+i*u,f);const x=Math.abs(f.v);let m=1-x;m=m*m;const d=f.v>=0?1:-1,y=-2*(1-x)*d*a;c+=f.dx*y,u+=f.dy*y;const M=m*l;s+=M*a,r+=a,l=st(M*1.9,.12,1);const v=(es*h-ns*p)*2.06-2.31,b=(ns*h+es*p)*2.06+4.83;h=v,p=b,a*=.48}return st(s/(r||1),0,1)}ridged(t,e,n=4){let i=0,s=.5,a=1,r=1,l=0;for(let c=0;c<n;c++){let u=1-Math.abs(this.sample(t*a,e*a));u=u*u*r,r=Math.min(1,Math.max(0,u*1.85)),i+=u*s,l+=s,a*=2.06,s*=.48}return i/l}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,s=t+n,a=e+i,r=this.swissRidged(s*.0022,a*.0022,4,.18),l=this.iqMountainFbm(s*.0055+4.3,a*.0055-2.9,3,.9),c=Math.abs(this.sample(s*.0135+1.7,a*.0135-3.4)),u=Math.abs(this.sample(s*.027-6.1,a*.027+8.2)),h=Vt(.28,0,c)*.72+Vt(.22,0,u)*.28,p=this.fbm(s*.032,a*.032,3),f=this.fbm(t*.0095-31.2,e*.0095+14.6,3),g=Vt(.36,.62,f);return{height:r*.72+l*.34-h*.22+p*.08,gully:h,screeScar:g,strata:p}}}function st(o,t,e){return o<t?t:o>e?e:o}function Vt(o,t,e){const n=st((e-o)/(t-o),0,1);return n*n*(3-2*n)}function Nt(o,t,e){return o+(t-o)*e}class lv{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;screechFilter=null;screechGain=null;nitroFilter=null;nitroGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;lastHornAt=0;shedPillarPhase=0;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,s=e.createBuffer(1,i,e.sampleRate),a=s.getChannelData(0);let r=0,l=0,c=0,u=0,h=0,p=0,f=0;for(let w=0;w<i;w++){const T=Math.random()*2-1;r=.99886*r+T*.0555179,l=.99332*l+T*.0750759,c=.969*c+T*.153852,u=.8665*u+T*.3104856,h=.55*h+T*.5329522,p=-.7616*p-T*.016898,a[w]=(r+l+c+u+h+p+f+T*.5362)*.045,f=T*.115926}const g=()=>{const w=e.createBufferSource();return w.buffer=s,w.loop=!0,w.start(),w},x=g();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,x.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const m=g();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,m.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const d=g();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,d.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const y=g();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,y.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain);const M=g();this.screechFilter=e.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1750,this.screechFilter.Q.value=7.5,this.screechGain=e.createGain(),this.screechGain.gain.value=0,M.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.ambientGain);const v=g();this.nitroFilter=e.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=680,this.nitroFilter.Q.value=1.3,this.nitroGain=e.createGain(),this.nitroGain.gain.value=0,v.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const b=e.createGain();b.gain.value=.36;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(S),S.connect(b),b.connect(this.delayNode),S.connect(this.musicGain);const E=this.chords[0];this.padOscs=E.map((w,T)=>{const N=e.createOscillator();N.type=T%2===0?"sine":"triangle",N.frequency.value=w,N.detune.value=(T-1.5)*4.5;const k=e.createGain();return k.gain.value=T===0?.35:.22,N.connect(k),k.connect(this.padFilter),N.start(),N});const R=e.currentTime,_=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,_),R+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,s){if(this.muted=t,this.musicEnabled=e,this.masterVol=st(n,0,1),this.ambientVol=st(i,0,1),this.musicVol=st(s,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const a=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,a,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,a,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,a,.25)}update(t,e,n,i,s,a=0,r=0,l=0,c=0,u=0,h=0,p=5.6){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const f=this.ctx.currentTime,g=st(e/120,0,1.2),x=Math.max(0,e/3.6),m=st((i-2550)/700,0,1),d=st(u,0,1),y=st(Math.max(r,d*.4),0,1),M=1-st(Math.max(r,d*.72),0,1)*.88,v=st((h-.2)/.8,0,1);if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let b=62+g*92+n*16,S=1.5,E=180+g*420+n*180,R=.065+g*.055+n*.04;this.vehicleType==="moto"?(b=115+g*195+n*24,S=1.498,E=340+g*680,R=.055+g*.05+n*.03):this.vehicleType==="coach"&&(b=44+g*58+n*12,S=2,E=135+g*220+n*95,R=.075+g*.05+n*.035),this.engOscA.frequency.setTargetAtTime(b,f,.08),this.engOscB.frequency.setTargetAtTime(b*S,f,.08),this.engFilter.frequency.setTargetAtTime(E*(1+y*.35),f,.1),this.engFilter.Q.setTargetAtTime(1.6+y*2.4,f,.14),this.engGain.gain.setTargetAtTime(R*(1+y*.32),f,.1)}if(this.tireFilter&&this.tireGain){const b=(140+g*320+y*160)*(1-v*.35),S=g*(.34+y*.2)*(1-v*.32);this.tireFilter.frequency.setTargetAtTime(b,f,.12),this.tireFilter.Q.setTargetAtTime(.85+y*1.4,f,.14),this.tireGain.gain.setTargetAtTime(st(S,0,.52),f,.12)}if(this.windFilter&&this.windGain){let b=0;d>.05&&x>1&&(this.shedPillarPhase+=x/Math.max(3.5,p)*t*Math.PI*2,b=Math.sin(this.shedPillarPhase)*d*st(x/22,.25,1));const S=(340+g*520+m*260)*(1+b*.14),E=(.04+m*.085+g*g*.2)*M*(1+b*.18);this.windFilter.frequency.setTargetAtTime(S,f,.12),this.windGain.gain.setTargetAtTime(Math.max(0,E),f,.12)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(s*.38*M,f,.24),this.creekFilter&&this.creekGain){const b=780+a*640+Math.sin(f*1.4)*65,S=(.065+a*.28)*M;this.creekFilter.frequency.setTargetAtTime(b,f,.16),this.creekGain.gain.setTargetAtTime(S,f,.18)}if(this.screechFilter&&this.screechGain){const b=st(l,0,1),S=1480+b*640+Math.sin(f*24)*95;this.screechFilter.frequency.setTargetAtTime(S,f,.06),this.screechGain.gain.setTargetAtTime(b*.26*(1+r*.3),f,.06)}if(this.nitroFilter&&this.nitroGain){const b=st(c,0,1.35);this.nitroFilter.frequency.setTargetAtTime(520+b*680,f,.08),this.nitroGain.gain.setTargetAtTime(b*.22,f,.08)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const S=this.chords[this.chordIndex];for(let E=0;E<this.padOscs.length;E++)this.padOscs[E].frequency.setTargetAtTime(S[E],f,1.6)}const b=480+Math.sin(f*.22)*180+m*220;this.padFilter.frequency.setTargetAtTime(b,f,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}playHorn(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;if(t-this.lastHornAt<1.1)return;this.lastHornAt=t;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=980,e.Q.value=1.4;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.16,t+.025),n.gain.setValueAtTime(.16,t+.24),n.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(n),n.connect(this.ambientGain);for(const i of[415.3,523.25]){const s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.value=i,s.connect(e),s.start(t),s.stop(t+.38)}}playBoostIgnition(t){if(!this.ctx||!this.ambientGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cww"||t==="nitro"?"sawtooth":"triangle";const i=t==="cww"?180:t==="nitro"?150:210,s=t==="cww"?880:t==="nitro"?660:t==="super_mini"?540:420,a=t==="cww"||t==="nitro"?.45:.26;n.frequency.setValueAtTime(i,e),n.frequency.exponentialRampToValueAtTime(s,e+a*.72);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(600,e),r.frequency.exponentialRampToValueAtTime(2800,e+a*.65);const l=this.ctx.createGain(),c=t==="cww"?.17:t==="nitro"?.14:.1;l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(c,e+.03),l.gain.exponentialRampToValueAtTime(1e-4,e+a),n.connect(r),r.connect(l),l.connect(this.ambientGain),n.start(e),n.stop(e+a+.04)}playNitroCharged(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;[880,1318.5].forEach((n,i)=>{const s=this.ctx.createOscillator();s.type="sine",s.frequency.value=n;const a=this.ctx.createGain(),r=t+i*.07;a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.11,r+.015),a.gain.exponentialRampToValueAtTime(1e-4,r+.28),s.connect(a),a.connect(this.ambientGain),s.start(r),s.stop(r+.3)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class cv{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}triggerTouchNitro(){}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMap();break;case"KeyN":this.callbacks.onToggleMute();break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("Space");const s=!1,a=!1;Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake);const l=(navigator.getGamepads?navigator.getGamepads():[]).find(c=>c&&c.connected);if(l){const u=Math.abs(l.axes[0]??0)>.14?l.axes[0]:0;Math.abs(u)>Math.abs(n)&&(n=u);const h=l.buttons[7]?.value??0,p=l.buttons[6]?.value??0;h>t&&(t=h),p>e&&(e=p),l.buttons[0]?.pressed&&(i=!0);const f=(g,x)=>{const m=!!l.buttons[g]?.pressed;m&&!this.prevGamepadButtons[g]&&(this.callbacks.onFirstInteraction(),x()),this.prevGamepadButtons[g]=m};f(3,()=>this.callbacks.onCycleCamera()),f(2,()=>this.callbacks.onToggleAutosteer()),f(1,()=>this.callbacks.onCycleHeadlights())}return{throttle:t,brake:e,steer:n,handbrake:i,drift:s,nitro:a}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const In=`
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
`;function hv(o=2800){const i=new Float32Array(o*2*3),s=new Float32Array(o*2*3);let a=51337;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let p=0;p<o;p++){const f=(r()-.5)*68,g=(r()-.5)*44,x=(r()-.5)*68,m=.72+r()*.65,d=r(),y=p*6;i[y]=f,i[y+1]=g,i[y+2]=x,i[y+3]=f,i[y+4]=g,i[y+5]=x,s[y]=m,s[y+1]=0,s[y+2]=d,s[y+3]=m,s[y+4]=1,s[y+5]=d}const l=new ke;l.setAttribute("position",new ce(i,3)),l.setAttribute("aRainSeed",new ce(s,3));const c={uTime:{value:0},uOpacity:{value:0},uColor:{value:new q("#cfe0ec")},uWindVec:{value:new F(-4.2,-36,-2.5)}},u=new on({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
    `}),h=new Cd(l,u);return h.frustumCulled=!1,h.visible=!1,h.renderOrder=10,{mesh:h,uniforms:c,dispose:()=>{l.dispose(),u.dispose()}}}function Ec(o=2e3){const i=new Float32Array(o*3),s=new Float32Array(o*4);let a=88173;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let p=0;p<o;p++)i[p*3]=(r()-.5)*62,i[p*3+1]=(r()-.5)*38,i[p*3+2]=(r()-.5)*62,s[p*4]=.7+r()*.6,s[p*4+1]=2.6+r()*3.8,s[p*4+2]=r()*Math.PI*2,s[p*4+3]=.9+r()*1.9;const l=new ke;l.setAttribute("position",new ce(i,3)),l.setAttribute("aSnowSeed",new ce(s,4));const c={uTime:{value:0},uOpacity:{value:0},uColor:{value:new q("#eef5fb")},uWindVec:{value:new F(-1.8,-4,-.9)},uPointScale:{value:36}},u=new on({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
    `}),h=new Pd(l,u);return h.frustumCulled=!1,h.visible=!1,h.renderOrder=11,{mesh:h,uniforms:c,dispose:()=>{l.dispose(),u.dispose()}}}function uv(){const o=new _h,t=new rl(-1,1,1,-1,0,1),e={uTime:{value:0},uRainIntensity:{value:0},uSnowIntensity:{value:0},uMistIntensity:{value:0},uSpeedFactor:{value:.4},uAspect:{value:16/9},uFogTint:{value:new q("#9ab0be")},uHeadlightGlow:{value:0}},n=new Be(2,2),i=new on({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`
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

      ${In}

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
    `}),s=new ct(n,i);return o.add(s),{scene:o,camera:t,uniforms:e,dispose:()=>{n.dispose(),i.dispose()}}}const js=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],ss={low:{id:"low",label:"流暢",maxDpr:1,shadowMapSize:512,shadowsEnabled:!1,chunksAhead:8,chunksBehind:2,treeMultiplier:.48,grassMultiplier:.42,cloudPuffs:18,terrainCols:28,terrainRows:12,snowFlakes:900,snowShedShadows:!1},balanced:{id:"balanced",label:"平衡",maxDpr:1.25,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:10,chunksBehind:2,treeMultiplier:.85,grassMultiplier:.8,cloudPuffs:28,terrainCols:36,terrainRows:14,snowFlakes:2e3,snowShedShadows:!0},ultra:{id:"ultra",label:"極致",maxDpr:1.5,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:13,chunksBehind:3,treeMultiplier:1.15,grassMultiplier:1.15,cloudPuffs:44,terrainCols:44,terrainRows:18,snowFlakes:3400,snowShedShadows:!0}};class dv{mode="chase";baseFov=62;currentPos=new F;currentLook=new F;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;smoothedShedBlend=0;tmpPos=new F;tmpLook=new F;tmpUp=new F(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=st(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=st(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=st(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=st(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,s){const a=Math.min(t,.05),r=Math.abs(s.speedMs)*3.6,l=st((r-45)*.085,0,9),c=(s.nitroTimer>.01?11.5:0)+(s.miniBoostTimer>.01?5.5:0)+(s.cwwBoostActive?4.5:0),u=this.mode==="orbit"?0:l+c,h=this.baseFov+u;if(Math.abs(n.fov-h)>.02&&(n.fov=Nt(n.fov,h,1-Math.exp(-7.5*a)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const b=Math.exp(-3.2*a);this.chaseGlanceYaw*=b,this.chaseGlancePitch*=b}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const b=Math.sin(e*26)*.0022*st(r/80,0,1);this.tmpPos.y+=b,i.bodyGroup.localToWorld(this.tmpPos);const S=st(s.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+S,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const E=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new F(0,0,1),s.bodyRoll*E),this.tmpUp.applyQuaternion(s.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const b=st(s.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(b,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const f=s.roadSample.tunnelFactor>.05||s.roadSample.portalDist>-16?1:0,g=s.roadSample.snowShedFactor>.05?1:0;this.smoothedTunnelBlend=Nt(this.smoothedTunnelBlend,f,1-Math.exp(-5.5*a)),this.smoothedShedBlend=Nt(this.smoothedShedBlend,g,1-Math.exp(-5.5*a));const x=Math.max(this.smoothedTunnelBlend,this.smoothedShedBlend),m=Nt(4.9,4.75,this.smoothedShedBlend);if(this.mode==="orbit"){const b=s.position.clone().add(new F(0,i.type==="coach"?1.85:.95,0)),S=-s.roadSample.heading+this.orbitYaw,E=Nt(this.orbitDistance,Math.min(this.orbitDistance,6.4),x),R=Nt(this.orbitPitch,Math.min(this.orbitPitch,.24),x),_=Math.cos(R)*E,w=Math.sin(R)*E;if(this.tmpPos.set(b.x+Math.sin(S)*_,b.y+w,b.z+Math.cos(S)*_),x>.15){const T=s.roadSample.position.y+Math.min(4.85,m);this.tmpPos.y>T&&(this.tmpPos.y=Nt(this.tmpPos.y,T,x))}if(this.tmpLook.copy(b),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const T=1-Math.exp(-10*a);this.currentPos.lerp(this.tmpPos,T),this.currentLook.lerp(this.tmpLook,T)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const d=i.chaseOffset.clone(),y=(s.nitroTimer>.01?.95:0)+(s.cwwBoostActive?.45:0);if(d.z+=y,x>.01){const b=i.type==="coach"?4.2:2.35,S=i.type==="coach"?9.6:6.2;d.y=Nt(d.y,Math.min(d.y,b),x),d.z=Nt(d.z,Math.min(d.z,S),x)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const b=d.length(),S=Math.asin(st(d.y/b,-.9,.9)),E=st(S+this.chaseGlancePitch,.08,Nt(.95,.25,x));d.set(Math.sin(this.chaseGlanceYaw)*Math.cos(E)*b,Math.sin(E)*b,Math.cos(this.chaseGlanceYaw)*Math.cos(E)*b)}const M=st(-s.roadSample.curvature*58,-1.35,1.35)*(1-x*.78),v=st(-s.driftSlipAngle*2.15,-1.35,1.35)*(1-x*.72);if(d.x+=M+v,s.nitroTimer>.01||s.miniBoostTimer>.01){const b=s.cwwBoostActive?.052:s.nitroTimer>.01?.036:.02;d.x+=Math.sin(e*58)*b,d.y+=Math.cos(e*73)*b*.7}if(this.tmpPos.copy(d).applyQuaternion(s.travelQuaternion).add(s.position),x>.2){const b=s.roadSample.position.y+m;this.tmpPos.y>b&&(this.tmpPos.y=Nt(this.tmpPos.y,b,x))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=st(s.roadSample.curvature*140,-3,3)+s.driftSlipAngle*2.2,this.tmpLook.applyQuaternion(s.travelQuaternion).add(s.position),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const b=1-Math.exp(-8.5*a),S=1-Math.exp(-11*a);this.currentPos.lerp(this.tmpPos,b),this.currentLook.lerp(this.tmpLook,S)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}function Ac(o,t,e){const n=js.find(i=>i.id===t)??js[0];return o==="moto"?pv(n,e):o==="coach"?mv(n,e):fv(n,e)}function cl(o){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new Re(t);n.colorSpace=Qe;let i="";const s=(a,r,l,c,u)=>{const h=Math.round(a),p=Math.round(r),f=Math.round(c*12),g=`${h}|${p}|${l?1:0}|${f}|${u?1:0}`;if(g===i)return;i=g,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const x=(m,d,y,M,v)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(m,d,y,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=v,e.beginPath(),e.arc(m,d,y,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,M)))),e.stroke()};x(118,102,54,a/145,o),x(394,102,54,.18+c*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(h),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(p),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),l?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=u?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(u?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return s(0,3e3,!0,.3,!1),{texture:n,update:s}}function Oh(o,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(o,128,52);const s=new Re(n);return s.colorSpace=Qe,s}function ea(o,t,e,n){const i=new de,s=new Se(o,o,t,24);s.rotateZ(Math.PI*.5);const a=new ct(s,e);a.castShadow=!0;const r=new Se(o*.64,o*.64,t+.015,16);r.rotateZ(Math.PI*.5);const l=new ct(r,n),c=new bt(t+.024,o*1.12,o*.14);for(let u=0;u<3;u++){const h=new ct(c,e);h.rotation.x=u/3*Math.PI,i.add(h)}return i.add(a,l),i}function hl(o,t,e,n,i){const s=new Mf(16773590,0,110,Math.PI*.27,.58,1.35);s.position.set(0,1.05,-1.8);const a=new Ge;a.position.set(0,-1.4,-28),o.add(s,a),s.target=a;const r=new Be(n*.85,i*.72);r.rotateX(-Math.PI*.5);const l=new Fi({map:t.headlightBeam,color:new q("#ffe8be"),transparent:!0,opacity:0,blending:cs,depthWrite:!1}),c=new ct(r,l);c.position.set(0,.22,-i*.36-1.55),c.renderOrder=4,o.add(c);const u=new Ko({map:t.lightGlow,color:new q("#fff2d4"),transparent:!0,opacity:0,blending:cs,depthWrite:!1});for(const h of e){const p=new Ns(u);p.position.copy(h),p.scale.set(.85,.85,.85),o.add(p)}return{spot:s,beamMat:l,spriteMat:u,dispose:()=>{r.dispose(),l.dispose(),u.dispose()}}}function fv(o,t){const e=new de,n=new de,i=new de,s=new de;e.add(n),n.add(i,s);const a=new zt({color:new q(o.hex),metalness:o.metalness,roughness:o.roughness}),r=new zt({color:"#171b1f",roughness:.55,metalness:.25}),l=new zt({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),c=new zt({color:"#1d2023",roughness:.86,metalness:.05}),u=new zt({color:"#cfd5dc",roughness:.26,metalness:.84}),h=new zt({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),p=new zt({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),f=new gs;f.moveTo(-2.06,.34),f.lineTo(-2.12,.88),f.quadraticCurveTo(-1.85,.96,-1.1,.95),f.lineTo(.88,.92),f.quadraticCurveTo(1.6,.84,2.08,.64),f.quadraticCurveTo(2.18,.52,2.12,.32),f.lineTo(-2.06,.34);const g=new Pi(f,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});g.translate(0,0,-.86),g.rotateY(Math.PI*.5);const x=new ct(g,a);x.castShadow=!0,x.receiveShadow=!0,i.add(x);const m=new gs;m.moveTo(-1.62,.92),m.quadraticCurveTo(-.88,1.35,-.15,1.36),m.quadraticCurveTo(.38,1.34,.86,.92),m.lineTo(-1.62,.92);const d=new Pi(m,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});d.translate(0,0,-.62),d.rotateY(Math.PI*.5);const y=new ct(d,a);y.castShadow=!0,i.add(y);const M=new ct(new bt(1.44,.28,.24),r);M.position.set(0,.38,2.14);const v=new ct(new bt(1.82,.18,3.85),r);v.position.set(0,.32,.02),i.add(M,v);const b=new ct(new Be(1.12,.62),l);b.position.set(0,1.15,1.26),b.rotation.x=-.96,i.add(b);const S=new ct(new Be(1.16,.68),l);S.position.set(0,1.14,-.62),S.rotation.x=-.88,S.rotation.y=Math.PI,i.add(S);for(const ot of[-1,1]){const ut=new ct(new Be(1.52,.29),l);ut.position.set(ot*.725,1.12,.18),ut.rotation.y=ot*Math.PI*.5,i.add(ut)}for(const ot of[-1,1]){const ut=new ct(new bt(.22,.055,.12),r);ut.position.set(ot*.94,.96,-.52);const wt=new ct(new bt(.18,.11,.15),a);wt.position.set(ot*1.03,.98,-.5),i.add(ut,wt)}for(const ot of[-1,1]){const ut=new ct(new bt(.42,.085,.12),h);ut.position.set(ot*.64,.68,-2.14),ut.rotation.y=ot*-.18,i.add(ut)}const E=new ct(new bt(1.66,.14,.08),r);E.position.set(0,.82,2.2),i.add(E);for(const ot of[-1,1]){const ut=new ct(new bt(.52,.085,.05),p);ut.position.set(ot*.54,.82,2.23),i.add(ut)}const R=new ct(new Se(.055,.055,.03,16),u);R.rotation.x=Math.PI*.5,R.position.set(0,.82,2.24),i.add(R);const _=Oh("TW-3275","#f5d238","#15181c"),w=new zt({map:_,roughness:.42}),T=new ct(new Be(.54,.19),w);T.position.set(0,.57,2.245),i.add(T);const N=[],k=[],W=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const ot of W){const ut=new de;ut.position.set(ot.x,.35,ot.z);const wt=ea(.35,.24,c,u);ut.add(wt),n.add(ut),ot.front&&N.push(ut),k.push(wt)}const O=cl("#5bc4f5"),H=new zt({color:"#15191d",roughness:.78}),nt=new ct(new bt(1.56,.34,.52),H);nt.position.set(0,.82,-.78),s.add(nt);const V=new ct(new bt(1.52,.06,1.05),a);V.position.set(0,.85,-1.55),V.rotation.x=.08,s.add(V);const it=new Fi({map:O.texture}),j=new ct(new Be(.42,.155),it);j.position.set(-.34,.95,-.62),j.rotation.x=-.18,s.add(j);const Z=new de;Z.position.set(-.34,.92,-.36),Z.rotation.x=-.34;const at=new ct(new to(.165,.02,10,28),r),_t=new ct(new Se(.05,.05,.035,14),r);_t.rotation.x=Math.PI*.5;const D=new ct(new bt(.3,.028,.02),u),X=new ct(new bt(.032,.14,.02),u);X.position.y=-.08,Z.add(at,_t,D,X),s.add(Z);for(const ot of[-1,1]){const ut=new ct(new bt(.065,.58,.075),r);ut.position.set(ot*.74,1.15,-.58),ut.rotation.x=.62,ut.rotation.z=ot*.14,s.add(ut)}s.visible=!1;const tt=hl(n,t,[new F(-.64,.66,-2.2),new F(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:Z,frontWheelPivots:N,spinningWheels:k,cockpitAnchor:new F(-.34,1.13,.04),hoodAnchor:new F(0,1.14,-.92),chaseOffset:new F(0,2.25,5.75),chaseLookOffset:new F(0,1.05,-8),halfWidth:1.02,setPaint:ot=>{a.color.set(ot.hex),a.metalness=ot.metalness,a.roughness=ot.roughness},setLights:(ot,ut,wt)=>{const Rt=ot?1:0,Lt=Math.max(0,(wt-.32)/.68);h.emissiveIntensity=ot?2.1:.2,tt.spot.intensity=Rt*(10+Lt*54),tt.beamMat.opacity=Rt*Lt*.16,tt.spriteMat.opacity=Rt*(.18+Lt*.42),p.emissiveIntensity=ut?2.8:ot?.95+Lt*.75:.22},updateDashboard:O.update,setCockpitViewMode:ot=>{s.visible=ot,i.visible=!ot},dispose:()=>{tt.dispose(),O.texture.dispose(),_.dispose()}}}function pv(o,t){const e=new de,n=new de,i=new de,s=new de;e.add(n),n.add(i,s);const a=new zt({color:new q(o.hex),metalness:o.metalness,roughness:o.roughness}),r=new zt({color:"#14181c",roughness:.48,metalness:.35}),l=new zt({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),c=new zt({color:"#1b1e21",roughness:.86}),u=new zt({color:"#d7dce2",roughness:.28,metalness:.82}),h=new zt({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),p=new zt({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),f=new gs;f.moveTo(-.96,.46),f.lineTo(-1.08,.96),f.quadraticCurveTo(-.68,1.06,-.12,1.38),f.quadraticCurveTo(.48,1.44,.92,.96),f.quadraticCurveTo(1.22,.72,1.15,.44),f.lineTo(-.96,.46);const g=new Pi(f,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});g.translate(0,0,-.22),g.rotateY(Math.PI*.5);const x=g.attributes.position;for(let it=0;it<x.count;it++){const j=x.getZ(it);if(j>.2){const Z=1-Math.min(.42,(j-.2)*.36);x.setX(it,x.getX(it)*Z)}}g.computeVertexNormals();const m=new ct(g,a);m.castShadow=!0,i.add(m);const d=new Li(.42,18,14);d.scale(.88,1.04,1.52);const y=new ct(d,l);y.position.set(0,1.18,-.16),i.add(y);const M=new ct(new bt(.3,.1,.08),h);M.position.set(0,.76,-1.24);const v=new ct(new bt(.24,.46,.08),r);v.position.set(0,.76,1.15);const b=new ct(new bt(.22,.1,.05),p);b.position.set(0,.94,1.19),i.add(M,v,b);const S=new de;S.position.set(0,.34,-.84);const E=ea(.34,.19,c,u);S.add(E);const R=ea(.35,.24,c,u);R.position.set(0,.35,.82),n.add(S,R);const _=cl("#38c7f4"),w=new zt({color:"#252c34",roughness:.45,metalness:.38}),T=new ct(new bt(.76,.24,.22),w);T.position.set(0,.995,-.88),T.rotation.x=-.24,s.add(T);const N=new ct(new bt(.72,.032,.18),w);N.position.set(0,1.115,-.84),N.rotation.x=-.14,s.add(N);const k=new Fi({map:_.texture}),W=new ct(new Be(.56,.21),k);W.position.set(0,1.03,-.755),W.rotation.x=-.2,s.add(W);const O=new zt({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const it of[-1,1]){const j=new ct(new bt(.32,.032,.045),w);j.position.set(it*.46,.99,-.82),j.rotation.z=it*.34;const Z=new ct(new bt(.19,.105,.038),w);Z.position.set(it*.62,1.075,-.8),Z.rotation.y=it*-.18;const at=new ct(new Be(.16,.08),O);at.position.set(it*.62,1.075,-.778),at.rotation.y=it*-.18,s.add(j,Z,at)}const H=new de;H.position.set(0,.84,-.64);const nt=new ct(new Se(.018,.018,.56,10),w);nt.rotation.z=Math.PI*.5,H.add(nt),s.add(H),s.visible=!1;const V=hl(n,t,[new F(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:H,frontWheelPivots:[S],spinningWheels:[E,R],cockpitAnchor:new F(0,1.21,-.1),hoodAnchor:new F(0,1.12,-.85),chaseOffset:new F(0,1.85,4.35),chaseLookOffset:new F(0,.92,-8),halfWidth:.62,setPaint:it=>{a.color.set(it.hex),a.metalness=it.metalness,a.roughness=it.roughness},setLights:(it,j,Z)=>{const at=it?1:0,_t=Math.max(0,(Z-.32)/.68);h.emissiveIntensity=it?2.2:.2,V.spot.intensity=at*(12+_t*56),V.beamMat.opacity=at*_t*.16,V.spriteMat.opacity=at*(.2+_t*.42),p.emissiveIntensity=j?2.8:it?1+_t*.7:.22},updateDashboard:_.update,setCockpitViewMode:it=>{s.visible=it,i.visible=!it},dispose:()=>{V.dispose(),_.texture.dispose()}}}function mv(o,t){const e=new de,n=new de,i=new de,s=new de;e.add(n),n.add(i,s);const a=new zt({color:new q(o.hex),metalness:o.metalness*.7,roughness:o.roughness+.06}),r=new zt({color:"#1a1f24",roughness:.55}),l=new zt({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),c=new zt({color:"#1d2023",roughness:.88}),u=new zt({color:"#cfd6dc",roughness:.3,metalness:.8}),h=new zt({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),p=new zt({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),f=new gs;f.moveTo(-4.7,.5),f.lineTo(-4.75,3.15),f.quadraticCurveTo(-4.65,3.35,-4.35,3.35),f.lineTo(3.95,3.35),f.quadraticCurveTo(4.65,3.32,4.78,2.55),f.lineTo(4.85,.85),f.quadraticCurveTo(4.82,.5,4.5,.5),f.lineTo(-4.7,.5);const g=new Pi(f,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});g.translate(0,0,-1.13),g.rotateY(Math.PI*.5);const x=new ct(g,a);x.castShadow=!0,x.receiveShadow=!0,i.add(x);const m=new ct(new bt(1.5,.24,3.2),a);m.position.set(0,3.52,-.4),i.add(m);const d=new ct(new bt(2.34,1.85,.18),l);d.position.set(0,2.22,-4.84),d.rotation.x=.08;const y=new ct(new bt(2.54,1.28,7.6),l);y.position.set(0,2.38,-.2);const M=new ct(new bt(2.42,.26,9.2),r);M.position.set(0,.52,0),i.add(d,y,M);for(const j of[-1,1]){const Z=new ct(new bt(.16,.42,.18),r);Z.position.set(j*1.42,2.35,-4.75);const at=new ct(new bt(.28,.06,.08),r);at.position.set(j*1.32,2.52,-4.7),i.add(Z,at)}for(const j of[-1,1]){const Z=new ct(new bt(.45,.14,.1),h);Z.position.set(j*.84,.92,-4.92);const at=new ct(new bt(.42,.22,.08),p);at.position.set(j*.92,1.15,4.84),i.add(Z,at)}const v=Oh("KKB-3275","#f3f4f2","#171c22"),b=new zt({map:v,roughness:.45}),S=new ct(new Be(.62,.22),b);S.position.set(0,.88,4.86),i.add(S);const E=[],R=[],_=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const j of _){const Z=new de;Z.position.set(j.x,.5,j.z);const at=ea(.5,.34,c,u);Z.add(at),n.add(Z),j.front&&E.push(Z),R.push(at)}const w=cl("#e8a825"),T=new zt({color:"#1b2024",roughness:.78}),N=new ct(new bt(2.32,.38,.72),T);N.position.set(0,1.72,-4.42),s.add(N);const k=new Fi({map:w.texture}),W=new ct(new Be(.48,.18),k);W.position.set(-.62,1.92,-4.34),W.rotation.x=-.35,s.add(W);const O=new de;O.position.set(-.62,1.88,-3.96),O.rotation.x=-.78;const H=new ct(new to(.22,.022,10,28),r),nt=new ct(new bt(.42,.032,.02),r);O.add(H,nt),s.add(O);const V=new ct(new bt(2.38,.18,.36),r);V.position.set(0,2.86,-4.45),s.add(V);for(const j of[-1,1]){const Z=new ct(new bt(.09,1.25,.09),r);Z.position.set(j*1.14,2.34,-4.46),s.add(Z)}s.visible=!1;const it=hl(n,t,[new F(-.84,.92,-5),new F(.84,.92,-5)],9.2,44);return it.spot.position.set(0,1.25,-4.6),it.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:O,frontWheelPivots:E,spinningWheels:R,cockpitAnchor:new F(-.62,2.32,-3.55),hoodAnchor:new F(0,2.1,-4.85),chaseOffset:new F(0,4.1,10.6),chaseLookOffset:new F(0,1.9,-10),halfWidth:1.28,setPaint:j=>{a.color.set(j.hex),a.metalness=j.metalness*.7,a.roughness=j.roughness+.06},setLights:(j,Z,at)=>{const _t=j?1:0,D=Math.max(0,(at-.32)/.68);h.emissiveIntensity=j?2.1:.2,it.spot.intensity=_t*(14+D*62),it.beamMat.opacity=_t*D*.18,it.spriteMat.opacity=_t*(.2+D*.42),p.emissiveIntensity=Z?2.8:j?1+D*.7:.22,l.emissiveIntensity=j?.12+D*.36:0},updateDashboard:w.update,setCockpitViewMode:j=>{s.visible=j,i.visible=!j},dispose:()=>{it.dispose(),w.texture.dispose(),v.dispose()}}}const dn=2320,Cc=Math.cos(.35),Rc=Math.sin(.35),Pc=.8,Lc=.6,Dc=["南湖大山","中央尖山","奇萊北峰","合歡主峰","奇萊主山","畢祿山","屏風山","合歡北峰","石門山","志佳陽大山","無明山","鈴鳴山","閂山","審馬陣山","巴巴山","馬比杉山","雪山東峰","品田山","桃山","池有山","白姑大山","能高主峰","守城大山","合歡東峰"];class Bh{noise;warpNoise;detailNoise;seedInt;constructor(t){this.seedInt=ra(t),this.noise=new qo(this.seedInt),this.warpNoise=new qo(this.seedInt^1798476197),this.detailNoise=new qo(this.seedInt^739982445)}evalMusgraveMountain(t,e){let n=0,i=.54,s=0,a=1,r=t,l=e,c=0,u=0,h=0,p=0;for(let d=0;d<6;d++){const y=st(this.noise.sample(r,l)*1.48,-1,1);let M=1-Math.abs(y);M=M*M;const v=M*a;n+=v*i,s+=i,d<2?(c+=M*i,u+=i):(h+=v*i,p+=i),a=st(v*1.72+.16,.16,1);const b=(Pc*r-Lc*l)*2.08+7.13,S=(Lc*r+Pc*l)*2.08-4.37;r=b,l=S,i*=.51}const f=st(n/s,0,1),g=st(c/u,0,1),x=st(h/p,0,1),m=st(1-g,0,1);return{ridge:f,macroRidge:g,fineSpurs:x,valleyTrough:m}}sampleFast(t,e){const n=t*Cc-e*Rc,i=t*Rc+e*Cc,s=this.warpNoise.fbm(n*52e-5+4.7,i*44e-5-8.3,3)*380,a=this.warpNoise.fbm(n*44e-5-13.1,i*52e-5+6.9,3)*380,r=n+s,l=i+a,c=this.warpNoise.fbm(r*.00165-6.2,l*.00165+11.4,2)*84,u=this.warpNoise.fbm(r*.00165+15.8,l*.00165-5.3,2)*84,h=r+c,p=l+u,f=this.detailNoise.fbm(t*28e-5+4.3,e*28e-5-7.1,3),g=this.detailNoise.fbm(t*24e-5-14.2,e*24e-5+9.6,3),x=st(.5+f*.72,0,1),m=Vt(.06,.5,g+(.48-x)*.28),d=Vt(-.04,.45,x-.34-g*.25),y=Vt(.45,.9,1-x)*(1-m*.65),M=this.evalMusgraveMountain(h*.00138,p*86e-5),v=this.evalMusgraveMountain(h*.00172+19.4,p*.00148-11.7),b=this.detailNoise.iqMountainFbm(h*.0012-5.4,p*.0012+8.9,4,1.05),S=M.ridge*.76+v.ridge*.16+b*.14,E=M.macroRidge*.78+v.macroRidge*.22,R=Nt(185,110,y)+d*42+this.detailNoise.fbm(t*38e-5-7.1,e*38e-5+5.2,2)*28,_=Math.pow(st(S,0,1.15),1.18),w=Nt(395,495,x)*Nt(1,1.08,m),T=Vt(.68,.96,M.valleyTrough),N=Vt(.72,.96,1-M.fineSpurs)*Vt(.25,.78,M.valleyTrough),k=T*54+N*26,W=Math.max(0,_*w-k),O=Vt(.48,.18,S)*Vt(.56,.86,M.valleyTrough),H=(1-st(M.valleyTrough,0,1))*520,nt=this.detailNoise.fbm(h*.00105+19.7,p*.00105-14.3,2),V=st(Vt(.032,.004,Math.abs(nt))*Vt(.46,.78,M.valleyTrough)*Vt(.46,.16,S),0,1),it=this.detailNoise.sample(h*.0032-8.4,p*.0032+12.6),j=st(Vt(.026,.003,Math.abs(it))*Vt(.32,.76,M.valleyTrough)*Vt(.24,.58,S)*(.55+m*.45),0,1),Z=st(Math.max(V,j*.55),0,1),at=V*4.5+j*1.4,_t=y*Vt(.42,.78,O)*(1-V*.6),D=R+W-at,X=st(E*.6+M.fineSpurs*.4,0,1),tt=this.detailNoise.fbm(h*.0022+13.7,p*.0022-9.4,3),ot=Vt(355,515,D)*Vt(.46,.78,S)*Vt(-.18,.28,tt),ut=Vt(.1,.42,tt)*N*Vt(245,420,D),wt=st(ot*1+ut*.9,0,1);return{y:D,streamMask:Z,waterfallMask:j,uFactor:y,alluvialFloorMask:_t,ridgeMask:X,gorgeFactor:m,alpineGrassFactor:d,screeMask:wt,majorValleyDistM:H,valleyFloorY:R}}evalDendriticGully(t,e,n,i,s,a){const r=Math.hypot(n,i),l=Vt(.16,.48,r)*(1-s*.94)*(1-a*.8);let c=0,u=0;if(l>.01&&r>.02){const p=-n/r,f=-i/r,g=-f,x=p,m=t*g+e*x,d=t*p+e*f,y=this.noise.fbm(t*.0105+3.1,e*.0105-5.7,2)*22,M=(m+y)*.092+Math.sin(d*.02)*.85,v=1-Math.abs(Math.sin(M)),b=Math.pow(1-v,1.55),S=this.noise.fbm(t*.023-11.2,e*.023+8.4,2)*9.5,E=(m*2+d*.45+S)*.105,R=1-Math.abs(Math.sin(E)),_=Math.pow(1-R,1.7)*(.35+.65*b);u=st((b*.66+_*.34)*l,0,1),c=(b*4.2+_*1.8)*l}const h=this.noise.fbm(t*.022,e*.022,2)*(1+.8*(1-s));return{depth:c,gullyMask:u,fineMicro:h}}sample(t,e){const n=this.sampleFast(t,e),i=14,s=this.sampleFast(t+i,e).y,a=this.sampleFast(t,e+i).y,r=(s-n.y)/i,l=(a-n.y)/i,c=this.evalDendriticGully(t,e,r,l,n.alluvialFloorMask,n.streamMask);return{...n,y:n.y-c.depth+c.fineMicro,gullyMask:c.gullyMask}}sampleHeight(t,e){return this.sampleFast(t,e).y}getPeaksInBounds(t,e,n,i){const s=[],r=Math.floor(t/480)-1,l=Math.floor(e/480)+1,c=Math.floor(n/480)-1,u=Math.floor(i/480)+1;for(let h=c;h<=u;h++)for(let p=r;p<=l;p++){let f=(p+.5)*480,g=(h+.5)*480,x=-1e9;for(let b=-180;b<=180;b+=90)for(let S=-180;S<=180;S+=90){const E=f+S,R=g+b,_=this.sampleFast(E,R).y;_>x&&(x=_,f=E,g=R)}let m=!0;for(let b=0;b<8;b++){const S=b/8*Math.PI*2;if(this.sampleFast(f+Math.cos(S)*110,g+Math.sin(S)*110).y>x-2.5){m=!1;break}}if(!m||f<t||f>e||g<n||g>i)continue;const d=Math.round(dn+x);if(d<2700)continue;let y=!1;for(const b of s)if(Math.hypot(b.x-f,b.z-g)<340){y=!0;break}if(y)continue;const M=Math.abs(Math.imul(p,73856093)^Math.imul(h,19349663)^this.seedInt),v=Dc[M%Dc.length];s.push({id:`${p},${h}`,name:v,x:f,z:g,altitudeMeters:d})}return s}}const gv=7.4,Ve=gv*.5,Yn=Ve*.5,Yo=[{code:"台14甲",label:"合歡山公路",mapColor:"#38bdf8",shieldColor:"#1b5da3"},{code:"台8線",label:"中橫公路",mapColor:"#f59e0b",shieldColor:"#1b5da3"},{code:"台7甲",label:"中橫宜蘭支線",mapColor:"#34d399",shieldColor:"#1b5da3"},{code:"台21線",label:"新中橫公路",mapColor:"#fb7185",shieldColor:"#1b5da3"},{code:"投89線",label:"力行產業道路",mapColor:"#a78bfa",shieldColor:"#2d7a4f"}],Is=["大禹嶺","梨山","武嶺","昆陽","碧綠神木","慈恩","思源埡口","松雪樓","翠峰","鳶峰","關原","洛韶","福壽山","小風口","克難關","合歡溪口","天祥","華岡","梅峰","德基","佳陽","新白楊","金馬隧道口","武陵口"],Ic=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","關原隧道","匡廬隧道","金馬隧道","衡山隧道","翠峰隧道","雲嶺隧道","白楊隧道","奇萊隧道"],Fe=6,vv=new F(0,1,0),Fo=256;function is(o){let t=o;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class xv{id;route;destinationName;startJunctionId;endJunctionId;branchSide;corridorHeading;length;minS;nodes;tunnels;snowSheds;slopeProtections;landmarks;turnouts;minX;maxX;minZ;maxZ;startOffsetNodes;constructor(t){this.id=t.id,this.route=t.route,this.destinationName=t.destinationName,this.startJunctionId=t.startJunctionId,this.endJunctionId=t.endJunctionId,this.branchSide=t.branchSide,this.corridorHeading=t.corridorHeading,this.nodes=t.nodes,this.startOffsetNodes=t.startOffsetNodes,this.tunnels=t.tunnels,this.snowSheds=t.snowSheds,this.slopeProtections=t.slopeProtections,this.landmarks=t.landmarks,this.turnouts=t.turnouts,this.minS=-t.startOffsetNodes*Fe,this.length=(t.nodes.length-1-t.startOffsetNodes)*Fe;let e=1/0,n=-1/0,i=1/0,s=-1/0;for(const a of t.nodes)a.x<e&&(e=a.x),a.x>n&&(n=a.x),a.z<i&&(i=a.z),a.z>s&&(s=a.z);this.minX=e,this.maxX=n,this.minZ=i,this.maxZ=s}getHalfWidthAt(t){const e=this.length-t;if(e>=0&&e<42){const n=Vt(42,0,e);return Ve+n*1.45}if(this.branchSide!=="root"&&t>=0&&t<24){const n=Vt(24,0,t);return Ve+n*.7}return Ve}getTurnoutExtrasAt(t){let e=0,n=0;for(let i=0;i<this.turnouts.length;i++){const s=this.turnouts[i];if(t<s.sStart||t>s.sEnd)continue;let a=0;t<s.sCoreStart?a=Vt(s.sStart,s.sCoreStart,t):t<=s.sCoreEnd?a=1:a=Vt(s.sEnd,s.sCoreEnd,t);const r=a*s.extraWidth;s.side<0?e=Math.max(e,r):n=Math.max(n,r)}return{left:e,right:n}}sample(t,e){const n=st(t,this.minS,this.length),i=n/Fe+this.startOffsetNodes,s=st(Math.floor(i),0,this.nodes.length-2),a=s+1,r=st(i-s,0,1),l=this.nodes[s],c=this.nodes[a],u=this.nodes[Math.max(0,s-1)],h=this.nodes[Math.min(this.nodes.length-1,a+1)],p=r*r,f=p*r,g=No(u.x,l.x,c.x,h.x,r,p,f),x=No(u.y,l.y,c.y,h.y,r,p,f),m=No(u.z,l.z,c.z,h.z,r,p,f),d=Xa(u.x,l.x,c.x,h.x,r,p),y=Xa(u.y,l.y,c.y,h.y,r,p),M=Xa(u.z,l.z,c.z,h.z,r,p),v=Math.hypot(d,M)||1,b=Math.hypot(d,y,M)||1,S=Math.atan2(d,-M),E=st(y/v,-.098,.098),R=No(u.curvature,l.curvature,c.curvature,h.curvature,r,p,f),_=Nt(l.cliffSide,c.cliffSide,r),w=Nt(l.terrainY,c.terrainY,r),T=Nt(l.bridgeFactor,c.bridgeFactor,r),N=Nt(l.tunnelFactor,c.tunnelFactor,r),k=Nt(l.portalDist,c.portalDist,r),W=Nt(l.uFactor,c.uFactor,r),O=e??{edgeId:this.id,s:n,position:new F,tangent:new F,right:new F,up:new F,heading:0,curvature:0,grade:0,altitudeMeters:dn,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,snowShedFactor:0,snowShedCliffSide:0,snowShedPillarSpacing:5.6,turnoutExtraLeft:0,turnoutExtraRight:0,uFactor:0,halfWidth:Ve};O.edgeId=this.id,O.s=n,O.position.set(g,x,m),O.tangent.set(d/b,y/b,M/b),O.right.crossVectors(O.tangent,vv).normalize(),O.up.crossVectors(O.right,O.tangent).normalize();const H=st(-R*2.2,-.055,.055);if(Math.abs(H)>1e-4){const V=Math.cos(H),it=Math.sin(H),j=O.right.x,Z=O.right.y,at=O.right.z,_t=O.up.x,D=O.up.y,X=O.up.z;O.right.set(j*V+_t*it,Z*V+D*it,at*V+X*it).normalize(),O.up.set(_t*V-j*it,D*V-Z*it,X*V-at*it).normalize()}O.heading=S,O.curvature=R,O.grade=E,O.altitudeMeters=dn+x,O.cliffSide=_,O.bankAngle=H,O.terrainY=w,O.bridgeFactor=T,O.bridgeClearance=Math.max(0,x-w),O.tunnelFactor=N,O.portalDist=k,O.snowShedFactor=0,O.snowShedCliffSide=0,O.snowShedPillarSpacing=5.6;for(let V=0;V<this.snowSheds.length;V++){const it=this.snowSheds[V];if(n>=it.sEnter&&n<=it.sExit){const j=Vt(0,4,n-it.sEnter),Z=Vt(0,4,it.sExit-n);O.snowShedFactor=Math.min(j,Z),O.snowShedCliffSide=it.cliffSide,O.snowShedPillarSpacing=it.pillarSpacing;break}}const nt=this.getTurnoutExtrasAt(n);return O.turnoutExtraLeft=nt.left,O.turnoutExtraRight=nt.right,O.uFactor=W,O.halfWidth=this.getHalfWidthAt(n),O}}class Fc{tectonic;edges=new Map;junctions=new Map;rootEdgeId=0;rng;windingNoise;spatialGrid=new Map;globalSpineHeading=.25;nextEdgeId=0;nextJunctionId=1;nextTunnelId=1;nextSnowShedId=1;nextLandmarkId=1;nextTurnoutId=1;junctionNameCursor=0;version=1;constructor(t){this.tectonic=new Bh(t);const e=ra(t);this.rng=la(e^1367130551),this.windingNoise=new qo(e^49734321),this.initNetwork()}getGraphVersion(){return this.version}getEdge(t){return this.edges.get(t)??this.edges.get(this.rootEdgeId)}getJunction(t){return this.junctions.get(t)}getAllLandmarks(){const t=[];for(const e of this.edges.values())for(let n=0;n<e.landmarks.length;n++)t.push(e.landmarks[n]);return t}getLandmarkById(t){for(const e of this.edges.values())for(let n=0;n<e.landmarks.length;n++)if(e.landmarks[n].id===t)return e.landmarks[n]}sample(t,e,n){return this.getEdge(t).sample(e,n)}indexEdgeSpatial(t){for(let e=0;e<t.nodes.length;e+=6){const n=t.nodes[e],i=Math.floor(n.x/Fo),s=Math.floor(n.z/Fo),a=`${i},${s}`;let r=this.spatialGrid.get(a);r||(r=[],this.spatialGrid.set(a,r)),r.push({x:n.x,z:n.z,edgeId:t.id,junctionA:t.startJunctionId,junctionB:t.endJunctionId})}}initNetwork(){let t=0,e=0,n=.28,i=1/0;for(let u=-360;u<=360;u+=60)for(let h=-360;h<=360;h+=60){const p=this.tectonic.sampleFast(h,u),f=this.tectonic.sampleHeight(h-26,u),g=this.tectonic.sampleHeight(h+26,u),x=this.tectonic.sampleHeight(h,u-26),m=this.tectonic.sampleHeight(h,u+26),d=(g-f)/52,y=(m-x)/52,M=Math.hypot(d,y),v=Math.abs(M-.46)*260,b=p.y-p.valleyFloorY,S=Math.abs(b-115)*1.35,E=p.streamMask*700+p.waterfallMask*500+p.alluvialFloorMask*240,R=M>.05?Math.atan2(-y,-d):.28,_=v+S+E;_<i&&(i=_,t=h,e=u,n=R)}this.globalSpineHeading=n;const a=this.tectonic.sample(t,e).y+.4,r=this.pickJunctionName(),l=this.buildSmoothEdge({id:this.nextEdgeId++,route:Yo[0],destinationName:r,startJunctionId:null,branchSide:"root",startX:t,startY:a,startZ:e,startHeading:n,corridorHeading:n,startGrade:.012,targetLength:6240,backLeadNodes:24,initialTurnBias:0,depth:0});this.edges.set(l.id,l),this.indexEdgeSpatial(l);const c=this.junctions.get(l.endJunctionId);c&&this.expandJunction(c.id)}pickJunctionName(){const t=this.junctionNameCursor++;if(t<Is.length)return Is[t];const e=Is[t%Is.length],n=Math.floor(t/Is.length)+1;return`${e} ${n}號口`}pickChildRoutes(t){const e=Yo.filter(i=>i.code!==t.code),n=e[Math.floor(this.rng()*e.length)];return this.rng()<.5?[t,n]:[n,t]}ensureExpandedAround(t,e,n=2e3,i=1){let s=0;const a=n*n;if(e!==void 0){const l=this.edges.get(e);if(l){const c=this.junctions.get(l.endJunctionId);c&&!c.expanded&&(c.x-t.x)**2+(c.z-t.z)**2<=a&&(this.expandJunction(c.id),s++)}}if(s>=i)return!0;const r=[];for(const l of this.junctions.values()){if(l.expanded)continue;const c=l.x-t.x,u=l.z-t.z,h=c*c+u*u;h<=a&&r.push({id:l.id,dSq:h})}r.sort((l,c)=>l.dSq-c.dSq);for(const l of r){if(s>=i)break;this.expandJunction(l.id),s++}return s>0}expandJunction(t){const e=this.junctions.get(t);if(!e||e.expanded)return;e.expanded=!0;const i=(e.parentEdgeId!==null?this.edges.get(e.parentEdgeId):void 0)?.route??Yo[0],[s,a]=this.pickChildRoutes(i),r=-(.52+this.rng()*.16),l=.52+this.rng()*.16,c=y=>{const M=is(y-this.globalSpineHeading);return this.globalSpineHeading+st(M,-1.24,1.24)},u=c(e.corridorHeading-(.34+this.rng()*.18)),h=c(e.corridorHeading+(.34+this.rng()*.18)),p=7200+Math.floor(this.rng()*400)*Fe,f=7200+Math.floor(this.rng()*400)*Fe,g=this.pickJunctionName(),x=this.pickJunctionName(),m=this.buildSmoothEdge({id:this.nextEdgeId++,route:s,destinationName:g,startJunctionId:e.id,branchSide:"left",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:u,startGrade:e.grade,targetLength:p,backLeadNodes:0,initialTurnBias:r,depth:e.depth+1});this.edges.set(m.id,m),this.indexEdgeSpatial(m),e.leftEdgeId=m.id;const d=this.buildSmoothEdge({id:this.nextEdgeId++,route:a,destinationName:x,startJunctionId:e.id,branchSide:"right",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:h,startGrade:e.grade,targetLength:f,backLeadNodes:0,initialTurnBias:l,depth:e.depth+1});this.edges.set(d.id,d),this.indexEdgeSpatial(d),e.rightEdgeId=d.id,this.version++}sampleRoadRepulsion(t,e,n){let i=0;const s=240,a=Math.floor(t/Fo),r=Math.floor(e/Fo),l=n!==null?this.junctions.get(n):void 0;for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++){const h=this.spatialGrid.get(`${a+u},${r+c}`);if(h)for(let p=0;p<h.length;p++){const f=h[p];if(l&&(f.junctionB===l.id||f.junctionA===l.id)&&Math.hypot(f.x-l.x,f.z-l.z)<160)continue;const g=Math.hypot(t-f.x,e-f.z);if(g<s){const x=1-g/s;i+=x*x*320}}}return i}buildSmoothEdge(t){const i=Math.max(80,Math.round(t.targetLength/Fe)),s=[],a=[],r=Math.cos(t.corridorHeading),l=Math.sin(t.corridorHeading);if(t.backLeadNodes>0){const I=[];let L=t.startX,G=t.startY,B=t.startZ,$=0;const K=Math.sin(t.startHeading),dt=Math.cos(t.startHeading),Ot=dt,vt=K;for(let At=1;At<=t.backLeadNodes;At++){L-=K*Fe,B+=dt*Fe;const kt=this.tectonic.sampleFast(L,B),Gt=st((kt.y+.4-G)/38,-.068,.068);$=Nt($,Gt,.25),G+=$*Fe;const Ut=this.tectonic.sampleHeight(L-Ot*24,B-vt*24),oe=this.tectonic.sampleHeight(L+Ot*24,B+vt*24);I.push({s:-At*Fe,x:L,y:G,z:B,terrainY:kt.y,heading:t.startHeading,curvature:0,grade:-$,cliffSide:st((Ut-oe)/11,-1,1),bridgeFactor:Vt(2.8,5,G-kt.y),tunnelFactor:0,portalDist:-999,uFactor:kt.uFactor})}I.reverse(),s.push(...I)}const c=this.tectonic.sampleFast(t.startX,t.startZ),u=Math.cos(t.startHeading),h=Math.sin(t.startHeading),p=st((this.tectonic.sampleHeight(t.startX-u*24,t.startZ-h*24)-this.tectonic.sampleHeight(t.startX+u*24,t.startZ+h*24))/11,-1,1);s.push({s:0,x:t.startX,y:t.startY,z:t.startZ,terrainY:c.y,heading:t.startHeading,curvature:0,grade:st(t.startGrade,-.052,.052),cliffSide:p,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:c.uFactor});const f=t.branchSide==="right"?-1:1,g=t.branchSide==="root"?0:12,x=t.startHeading+t.initialTurnBias,m=10,d=[];let y=1850+this.rng()*950;for(;y<t.targetLength-1100;)d.push(y),y+=3500+this.rng()*1400;let M=t.startHeading,v=this.rng()*Math.PI*2,b=0;for(let I=1;I<=i;I++){const L=s[s.length-1],G=I*Fe;L.terrainY-L.y>9.5?b++:b=0;const B=this.windingNoise.fbm(L.x*72e-5+3.7,L.z*72e-5-8.1,2),$=Vt(-.32,.34,B),K=Nt(.024,.056,$),dt=Nt(.0028,.0072,$);let Ot=L.curvature,vt=L.heading;if(I<=g){const Un=I/g,kn=Nt(t.startHeading,x,Vt(0,1,Un)),cn=st(is(kn-L.heading)/22,-.022,.022);Ot=st(L.curvature+st(cn-L.curvature,-.0024,.0024),-.022,.022),vt=L.heading+(L.curvature+Ot)*.5*Fe}else if(I>i-m)Ot=Nt(L.curvature,0,.34),vt=L.heading+(L.curvature+Ot)*.5*Fe;else{if(I%2===1||I===g+1){let cn=!1;for(let C=0;C<d.length;C++){const z=d[C];if(G>=z&&G<=z+135){cn=!0;break}}const hi=Nt(.011,.028,$);v+=hi*(Fe*2);const zn=Math.sin(v)*Nt(.45,1.32,$)+this.windingNoise.sample(G*.0048,t.id*7.3)*Nt(.28,.65,$),On=L.x-t.startX,ui=L.z-t.startZ,qt=On*r+ui*l,ee=st(-qt/1350,-.48,.48),ae=t.corridorHeading+ee+zn,se=b>40;let he=L.heading,jt=1/0;for(let C=-5;C<=5;C++){const z=C*.24,J=L.heading+z,et=Math.sin(J),Y=Math.cos(J),ht=Math.abs(is(J-t.corridorHeading));if(ht>2.02)continue;const Et=L.x+et*30,Pt=L.z-Y*30,Dt=L.x+et*72,Xt=L.z-Y*72,Zt=this.tectonic.sampleFast(Et,Pt),gt=this.tectonic.sampleFast(Dt,Xt),Mt=gt.valleyFloorY+Nt(115,78,gt.uFactor)+gt.alpineGrassFactor*55,Jt=se?9.5:cn?.45:6.2,Qt=Math.max(0,Zt.y-(L.y+3.4))*Jt,yt=Math.max(0,gt.y-(L.y+7.2))*(Jt*.52),ne=Math.max(0,L.y-2.6-Zt.y),Ht=Math.max(0,L.y-4.8-gt.y),re=ne*11.5+ne*ne*.45,ie=Ht*5.8+Ht*Ht*.16,me=Math.abs(Zt.y-L.y)*(cn&&!se?.32:2.15),Le=Math.abs(gt.y-Nt(L.y,Mt,.18))*.85,ve=Zt.streamMask*260+gt.streamMask*140+Zt.waterfallMask*220+Zt.alluvialFloorMask*160,De=Y,pe=et,Te=this.tectonic.sampleHeight(Et-De*18,Pt-pe*18),ge=this.tectonic.sampleHeight(Et+De*18,Pt+pe*18),be=Math.abs(Te-ge),Pe=(Te-ge)*f>3?-22:0,Ke=Math.max(Te,ge)>Zt.y+3.5?-34:28,qe=(be>5.5?-28:be<1.8?22:0)+Pe+Ke,di=Math.abs(is(J-ae)),ca=Math.max(0,ht-.72)**2*85+ht*ht*14+di*di*Nt(36,78,$),ws=!se&&cn&&gt.y-L.y>11&&gt.y-L.y<42?-75:0,Wh=I>20?this.sampleRoadRepulsion(Dt,Xt,t.startJunctionId):0,Vh=z*z*Nt(30,8,$),dl=Qt+yt+re+ie+me+Le+ve+qe+ca+ws+Wh+Vh;dl<jt&&(jt=dl,he=J)}M=he}const Un=is(M-L.heading),kn=st(Un/Nt(26,14.5,$),-K,K);Ot=st(L.curvature+st(kn-L.curvature,-dt,dt),-K,K),vt=L.heading+(L.curvature+Ot)*.5*Fe}const At=(L.heading+vt)*.5,kt=L.x+Math.sin(At)*Fe,Gt=L.z-Math.cos(At)*Fe,Ut=this.tectonic.sampleFast(kt,Gt),oe=Ut.y,le=Math.cos(vt),fe=Math.sin(vt),Q=this.tectonic.sampleHeight(kt-le*24,Gt-fe*24),Wt=this.tectonic.sampleHeight(kt+le*24,Gt+fe*24),xt=st((Q-Wt)/11,-1,1),Tt=Nt(L.cliffSide,xt,.14),$t=this.tectonic.sampleHeight(kt+Math.sin(vt)*26,Gt-Math.cos(vt)*26),Ct=this.tectonic.sampleHeight(kt+Math.sin(vt)*56,Gt-Math.cos(vt)*56),Kt=Vt(i-16,i,I),Ee=Nt(oe*.68+$t*.24+Ct*.08+.35,oe+.35,Kt*.8),Ae=st((Ee-L.y)/56,-.052,.052),we=st(L.grade+st(Ae-L.grade,-.0042,.0042),-.052,.052),Ze=L.y+we*Fe,Je=st(Math.min(Ze,oe+4.8),90,820),ci=Je-oe,Mn=I>10&&I<i-10?Vt(2.8,4.6,ci):0,jn=Nt(L.bridgeFactor,Mn,.28);s.push({s:G,x:kt,y:Je,z:Gt,terrainY:oe,heading:vt,curvature:Ot,grade:we,cliffSide:Tt,bridgeFactor:jn,tunnelFactor:0,portalDist:-999,uFactor:Ut.uFactor})}const S=t.backLeadNodes+(t.branchSide==="root"?1:2),E=s.length-3;if(E-S>6){const I=new Float64Array(s.length),L=new Float64Array(s.length),G=new Float64Array(s.length);for(let B=0;B<2;B++){for(let $=S;$<=E;$++){const K=s[$-1],dt=s[$],Ot=s[$+1];I[$]=K.x*.2+dt.x*.6+Ot.x*.2,L[$]=K.y*.24+dt.y*.52+Ot.y*.24,G[$]=K.z*.2+dt.z*.6+Ot.z*.2}for(let $=S;$<=E;$++)s[$].x=I[$],s[$].y=L[$],s[$].z=G[$]}}for(let I=S;I<=E;I++){const L=s[I],G=this.tectonic.sampleHeight(L.x,L.z);L.terrainY=G,L.y>G+5&&(L.y=G+5)}const R=.052*Fe;for(let I=0;I<22;I++){for(let L=S;L<=E;L++)s[L].y>s[L-1].y+R&&(s[L].y=s[L-1].y+R);for(let L=E;L>=S;L--)s[L].y>s[L+1].y+R&&(s[L].y=s[L+1].y+R)}if(E-S>6){const I=new Float64Array(s.length);for(let L=0;L<8;L++){for(let G=S;G<=E;G++)I[G]=Math.min(s[G].terrainY+5.2,s[G-1].y*.25+s[G].y*.5+s[G+1].y*.25);for(let G=S;G<=E;G++)s[G].y=I[G]}}for(let I=1;I<s.length-1;I++){const L=s[I-1],G=s[I],B=s[I+1],$=B.x-L.x,K=B.y-L.y,dt=B.z-L.z,Ot=Math.hypot($,dt)||1;G.heading=Math.atan2($,-dt),G.grade=st(K/Ot,-.062,.062),G.terrainY=this.tectonic.sampleHeight(G.x,G.z);const vt=I-t.backLeadNodes,At=vt<10||vt>i-10;G.bridgeFactor=At?0:Vt(2.9,4.7,G.y-G.terrainY)}const _=s[s.length-1],w=s[s.length-2];_.heading=Math.atan2(_.x-w.x,-(_.z-w.z)),_.grade=st((_.y-w.y)/(Math.hypot(_.x-w.x,_.z-w.z)||1),-.062,.062),_.terrainY=this.tectonic.sampleHeight(_.x,_.z),_.bridgeFactor=0;for(let I=1;I<s.length-1;I++){const L=s[I-1],G=s[I],B=s[I+1],$=is(B.heading-L.heading),K=Math.hypot(B.x-L.x,B.z-L.z)||Fe*2;G.curvature=st($/K,-.056,.056)}const T=t.backLeadNodes+45,N=s.length-36;let k=-1,W=0,O=-999;for(let I=T;I<=N;I++){const L=s[I],G=L.terrainY-L.y;if(G>=13.5&&I>O+225)k<0?(k=I,W=G):G>W&&(W=G);else if(k>=0){const B=I-1;if(B-k>=13&&W>=19){const K=s[k].s,dt=s[B].s,Ot=this.nextTunnelId++,vt=Ic[(Ot-1)%Ic.length];a.push({id:Ot,edgeId:t.id,name:vt,sEnter:K,sExit:dt,length:dt-K}),O=B;for(let At=Math.max(t.backLeadNodes+6,k-6);At<=Math.min(s.length-8,B+6);At++){const kt=s[At];if(At>=k&&At<=B)kt.tunnelFactor=1,kt.bridgeFactor=0,kt.portalDist=Math.min(kt.s-K,dt-kt.s);else if(kt.tunnelFactor<.5){const Ut=-Math.min(Math.abs(kt.s-K),Math.abs(dt-kt.s));Ut>kt.portalDist&&(kt.portalDist=Ut)}}}k=-1,W=0}}for(let I=0;I<2;I++)for(let L=t.backLeadNodes+2;L<s.length-2;L++)s[L].tunnelFactor>.5||(s[L].bridgeFactor=s[L-1].bridgeFactor*.25+s[L].bridgeFactor*.5+s[L+1].bridgeFactor*.25);const H=[],nt=[],V=(I,L,G=0)=>{for(let B=0;B<L.length;B++)if(I>=L[B].sEnter-G&&I<=L[B].sExit+G)return!0;return!1},it=(I,L)=>{const G=Math.cos(I.heading)*L,B=Math.sin(I.heading)*L;return this.tectonic.sampleHeight(I.x+G*20,I.z+B*20)-I.y},j=(I,L,G)=>{if(I<100||L>t.targetLength-100||L-I<42)return!1;for(const K of a)if(K.id!==G&&L>K.sEnter-24&&I<K.sExit+24)return!1;for(const K of H)if(L>K.sEnter-180&&I<K.sExit+180)return!1;const B=st(Math.round(I/Fe)+t.backLeadNodes,0,s.length-1),$=st(Math.round(L/Fe)+t.backLeadNodes,0,s.length-1);for(let K=B;K<=$;K+=2)if(s[K].bridgeFactor>.05)return!1;return!0};for(let I=0;I<a.length;I++){const L=a[I];if(t.id===0&&I===0||this.rng()<.72){const B=Math.round((48+this.rng()*28)/6)*6,$=L.sEnter-B,K=L.sEnter;if(j($,K,L.id)){const dt=st(Math.round(($+K)*.5/Fe)+t.backLeadNodes,0,s.length-1),Ot=s[dt].cliffSide>=0?-1:1;H.push({id:this.nextSnowShedId++,sEnter:$,sExit:K,length:B,cliffSide:Ot,pillarSpacing:5+this.rng()*1.4,adjacentToTunnel:!0,portalSide:"enter",tunnelName:L.name,tunnelLength:L.length}),L.shedOnEnter=!0}}if(this.rng()<.42){const B=Math.round((48+this.rng()*26)/6)*6,$=L.sExit,K=L.sExit+B;if(j($,K,L.id)){const dt=st(Math.round(($+K)*.5/Fe)+t.backLeadNodes,0,s.length-1),Ot=s[dt].cliffSide>=0?-1:1;H.push({id:this.nextSnowShedId++,sEnter:$,sExit:K,length:B,cliffSide:Ot,pillarSpacing:5+this.rng()*1.4,adjacentToTunnel:!0,portalSide:"exit",tunnelName:L.name,tunnelLength:L.length}),L.shedOnExit=!0}}}const Z=3;let at=0,_t=-1,D=-1;const X=t.id===0?180:320,tt=t.targetLength-220;for(let I=t.backLeadNodes;I<s.length-16;I++){const L=s[I];if(L.s<X||L.s>tt||at>=Z){_t=-1;continue}const G=L.cliffSide>=0?-1:1;if(L.bridgeFactor<.05&&L.tunnelFactor<.05&&!V(L.s,a,110)&&!V(L.s,H,240)&&it(L,G)>=6&&(_t<0||G===D)){_t<0&&(_t=I,D=G);const $=L.s-s[_t].s;if($>=138||t.id===0&&at===0&&$>=66){const K=st($,48,150),dt=s[_t].s,Ot=dt+K;(t.id===0&&at===0||this.rng()<.52)&&j(dt,Ot)&&(H.push({id:this.nextSnowShedId++,sEnter:dt,sExit:Ot,length:K,cliffSide:D,pillarSpacing:5+this.rng()*1.4,adjacentToTunnel:!1,portalSide:"none"}),at++),_t=-1}}else{if(_t>=0){const $=s[_t].s,K=L.s-Fe,dt=K-$;if(dt>=54&&j($,K)&&(t.id===0&&at===0||this.rng()<.44)){const Ot=Math.min(dt,144);H.push({id:this.nextSnowShedId++,sEnter:$,sExit:$+Ot,length:Ot,cliffSide:D,pillarSpacing:5+this.rng()*1.4,adjacentToTunnel:!1,portalSide:"none"}),at++}}_t=-1}}H.sort((I,L)=>I.sEnter-L.sEnter);let ot=-1,ut=-1,wt=0;const Rt=10;for(let I=t.backLeadNodes;I<s.length-14;I++){const L=s[I];if(nt.length>=Rt||L.s<80||L.s>t.targetLength-110){ot=-1;continue}const G=L.cliffSide>=0?-1:1;if(L.bridgeFactor<.08&&L.tunnelFactor<.05&&!V(L.s,a,18)&&!V(L.s,H,12)&&it(L,G)>=5.2&&(ot<0||G===ut))ot<0&&(ot=I,ut=G),L.s-s[ot].s>=78&&(nt.push({sStart:s[ot].s,sEnd:L.s,cliffSide:ut,kind:wt%2===0?"shotcrete_grid":"rockfall_net"}),wt++,ot=-1);else{if(ot>=0){const $=s[ot].s,K=L.s-Fe;K-$>=36&&(nt.push({sStart:$,sEnd:K,cliffSide:ut,kind:wt%2===0?"shotcrete_grid":"rockfall_net"}),wt++)}ot=-1}}const Lt=[],rt=[],It=["松嶺山莊","合歡避難小屋","翠峰山屋","奇萊驛站","雲嵐山莊"],U=["昆陽觀景台","碧綠雲海台","鳶峰遠眺台","合歡溪谷台","稜線視野台"],Ft=(I,L)=>{if(I<145||L>t.targetLength-145)return!1;for(const $ of a)if(L>$.sEnter-120&&I<$.sExit+120)return!1;for(const $ of H)if(L>$.sEnter-32&&I<$.sExit+32)return!1;for(const $ of rt)if(L>$.sStart-460&&I<$.sEnd+460)return!1;const G=st(Math.round(I/Fe)+t.backLeadNodes,0,s.length-1),B=st(Math.round(L/Fe)+t.backLeadNodes,0,s.length-1);for(let $=G;$<=B;$+=2)if(s[$].bridgeFactor>.08)return!1;return!0},pt=(I,L,G)=>{const B=s[I],$=L==="alpine_lodge"?42:34,K=B.s-$*.5,dt=B.s+$*.5,Ot=K-18,vt=dt+18;if(!Ft(Ot,vt))return;const At=Math.round(dn+B.y),Gt=B.cliffSide>=0?1:-1,Ut=L==="alpine_lodge"?4:L==="wuling_arch"?4.2:3.6,oe=this.nextLandmarkId++,le=this.nextTurnoutId++;let fe="";L==="wuling_arch"?fe=At>=3240?"武嶺雲境牌樓":`雲嶺 ${At} 牌樓`:L==="alpine_lodge"?fe=It[(oe-1)%It.length]:fe=U[(oe-1)%U.length];const Q=Math.cos(B.heading),Wt=Math.sin(B.heading),xt=Ve+Ut+3.6;Lt.push({id:oe,edgeId:t.id,s:B.s,kind:L,name:fe,side:Gt,worldX:B.x+Q*Gt*xt,worldY:B.y,worldZ:B.z+Wt*Gt*xt,altitudeMeters:At,hasTurnout:!0,turnoutSide:Gt,turnoutExtraWidth:Ut,routeCode:t.route.code}),rt.push({id:le,sStart:Ot,sCoreStart:K,sCoreEnd:dt,sEnd:vt,side:Gt,extraWidth:Ut,landmarkId:oe})};if(t.id===0){let I=-1,L=-1/0,G=-1,B=-1/0;for(let K=t.backLeadNodes+28;K<s.length-30;K++){const dt=s[K];if(!Ft(dt.s-35,dt.s+35))continue;const Ot=dn+dt.y;Math.abs(dt.grade)<.06&&Ot>=2950&&dt.y>L&&(L=dt.y,I=K),Math.abs(dt.grade)<.075&&dt.y>B&&(B=dt.y,G=K)}const $=I>=0?I:G;$>=0&&pt($,"wuling_arch")}const mt=2,lt=[Math.round(t.backLeadNodes+i*(.24+this.rng()*.14)),Math.round(t.backLeadNodes+i*(.62+this.rng()*.14))];for(const I of lt){if(Lt.length>=mt)break;for(let L=0;L<=40;L+=4){const G=st(I+(L%8===0?L:-L),t.backLeadNodes+28,s.length-28),B=s[G];if(!Ft(B.s-39,B.s+39)||Math.abs(B.grade)>.068)continue;const $=dn+B.y;let K="scenic_overlook";$>=2950&&Math.abs(B.grade)<.06&&this.rng()<.55?K="wuling_arch":$>=2550&&$<=3050&&this.rng()<.52&&(K="alpine_lodge"),pt(G,K);break}}const St=1+(this.rng()<.65?1:0);let ft=0;for(let I=0;I<18&&ft<St;I++){const L=st(t.backLeadNodes+40+Math.floor(this.rng()*(i-80)),t.backLeadNodes+30,s.length-30),G=s[L],B=28+Math.round(this.rng()*14),$=G.s-B*.5-18,K=G.s+B*.5+18;if(!Ft($,K))continue;const dt=G.cliffSide>=0?1:-1;rt.push({id:this.nextTurnoutId++,sStart:$,sCoreStart:$+18,sCoreEnd:K-18,sEnd:K,side:dt,extraWidth:3.2+this.rng()*.8,landmarkId:null}),ft++}rt.sort((I,L)=>I.sStart-L.sStart),Lt.sort((I,L)=>I.s-L.s);const P=this.nextJunctionId++,A={id:P,name:t.destinationName,x:_.x,y:_.y,z:_.z,inHeading:_.heading,corridorHeading:t.corridorHeading,grade:_.grade,altitudeMeters:dn+_.y,parentEdgeId:t.id,leftEdgeId:null,rightEdgeId:null,expanded:!1,depth:t.depth+1};return this.junctions.set(P,A),new xv({id:t.id,route:t.route,destinationName:t.destinationName,startJunctionId:t.startJunctionId,endJunctionId:P,branchSide:t.branchSide,corridorHeading:t.corridorHeading,nodes:s,startOffsetNodes:t.backLeadNodes,tunnels:a,snowSheds:H,slopeProtections:nt,landmarks:Lt,turnouts:rt})}getSegmentsForTileBounds(t,e,n,i,s=64){const a=[],r=t-s,l=e+s,c=n-s,u=i+s;for(const h of this.edges.values()){if(h.maxX<r||h.minX>l||h.maxZ<c||h.minZ>u)continue;const p=h.nodes;for(let f=0;f<p.length-1;f++){const g=p[f],x=p[f+1],m=Math.min(g.x,x.x);if(Math.max(g.x,x.x)<r||m>l)continue;const y=Math.min(g.z,x.z);if(Math.max(g.z,x.z)<c||y>u)continue;const v=(g.s+x.s)*.5,b=h.getTurnoutExtrasAt(g.s),S=h.getTurnoutExtrasAt(x.s);let E=0,R=0;for(let _=0;_<h.landmarks.length;_++){const w=h.landmarks[_];if(Math.abs(v-w.s)<=14){const T=w.kind==="alpine_lodge"?9.5:8.2;w.side<0?E=Math.max(E,T):R=Math.max(R,T)}}a.push({x0:g.x,y0:g.y,z0:g.z,x1:x.x,y1:x.y,z1:x.z,isBridge0:g.bridgeFactor,isBridge1:x.bridgeFactor,isTunnel0:g.tunnelFactor,isTunnel1:x.tunnelFactor,portalDist0:g.portalDist,portalDist1:x.portalDist,halfWidth:h.getHalfWidthAt(v),extraLeft0:b.left,extraLeft1:S.left,extraRight0:b.right,extraRight1:S.right,padLeft:E,padRight:R})}}return a}getTunnelPortalsForTileBounds(t,e,n,i,s=68){const a=[],r=t-s,l=e+s,c=n-s,u=i+s;for(const h of this.edges.values())if(h.tunnels.length!==0&&!(h.maxX<r||h.minX>l||h.maxZ<c||h.minZ>u))for(const p of h.tunnels){const f=h.sample(p.sEnter);if(f.position.x>=r&&f.position.x<=l&&f.position.z>=c&&f.position.z<=u){const x=Math.hypot(f.tangent.x,f.tangent.z)||1,m=f.tangent.x/x,d=f.tangent.z/x;a.push({x:f.position.x,y:f.position.y,z:f.position.z,dirX:m,dirZ:d,rightX:-d,rightZ:m,halfWidth:f.halfWidth,tunnelLength:p.length})}const g=h.sample(p.sExit);if(g.position.x>=r&&g.position.x<=l&&g.position.z>=c&&g.position.z<=u){const x=Math.hypot(g.tangent.x,g.tangent.z)||1,m=-g.tangent.x/x,d=-g.tangent.z/x;a.push({x:g.position.x,y:g.position.y,z:g.position.z,dirX:m,dirZ:d,rightX:-d,rightZ:m,halfWidth:g.halfWidth,tunnelLength:p.length})}}return a}findNavigationPlan(t,e){const n=this.edges.get(t),i=this.junctions.get(e);if(!n||!i)return null;if(n.endJunctionId===e)return{targetJunctionId:e,targetName:i.name,edgeIds:new Set([t]),turnsByJunction:new Map};const s=[{edgeId:t,parent:null,viaJunctionId:null,turn:null}],a=new Set([t]);for(;s.length>0;){const r=s.shift(),l=this.edges.get(r.edgeId);if(!l)continue;if(l.endJunctionId===e){const u=new Set,h=new Map;let p=r;for(;p;)u.add(p.edgeId),p.viaJunctionId!==null&&p.turn!==null&&h.set(p.viaJunctionId,p.turn),p=p.parent;return{targetJunctionId:e,targetName:i.name,edgeIds:u,turnsByJunction:h}}const c=this.junctions.get(l.endJunctionId);!c||!c.expanded||(c.leftEdgeId!==null&&!a.has(c.leftEdgeId)&&(a.add(c.leftEdgeId),s.push({edgeId:c.leftEdgeId,parent:r,viaJunctionId:c.id,turn:"left"})),c.rightEdgeId!==null&&!a.has(c.rightEdgeId)&&(a.add(c.rightEdgeId),s.push({edgeId:c.rightEdgeId,parent:r,viaJunctionId:c.id,turn:"right"})))}return null}findNavigationPlanToLandmark(t,e){const n=this.getLandmarkById(e);if(!n)return null;if(t===n.edgeId)return{targetJunctionId:-1,targetName:n.name,edgeIds:new Set([t]),turnsByJunction:new Map,targetLandmarkId:n.id,targetEdgeId:n.edgeId,targetS:n.s};const i=this.edges.get(n.edgeId);if(!i||i.startJunctionId===null)return null;const s=this.findNavigationPlan(t,i.startJunctionId);if(!s)return null;const a=this.junctions.get(i.startJunctionId);if(!a)return null;const r=a.leftEdgeId===n.edgeId?"left":a.rightEdgeId===n.edgeId?"right":null;return r?(s.edgeIds.add(n.edgeId),s.turnsByJunction.set(a.id,r),s.targetName=n.name,s.targetLandmarkId=n.id,s.targetEdgeId=n.edgeId,s.targetS=n.s,s):null}getUpcomingFork(t,e,n,i=240){const s=this.getEdge(t),a=s.length-e;if(a<-5||a>i)return null;const r=this.junctions.get(s.endJunctionId);if(!r||(r.expanded||this.expandJunction(r.id),r.leftEdgeId===null||r.rightEdgeId===null))return null;const l=this.edges.get(r.leftEdgeId),c=this.edges.get(r.rightEdgeId);return{junctionId:r.id,junctionName:r.name,distanceMeters:Math.max(0,a),leftEdgeId:l.id,leftRouteCode:l.route.code,leftDestName:l.destinationName,rightEdgeId:c.id,rightRouteCode:c.route.code,rightDestName:c.destinationName,selectedBranch:n}}sampleAhead(t,e,n,i,s){let a=this.getEdge(t),r=e+n,l=0;for(;r>a.length&&l<3;){const c=this.junctions.get(a.endJunctionId);if(!c)break;c.expanded||this.expandJunction(c.id);const u=i==="left"?c.leftEdgeId:c.rightEdgeId;if(u===null)break;r-=a.length,a=this.getEdge(u),l++}return a.sample(r,s)}getUpcomingCurve(t,e,n,i=240,s=20){const a=this.sample(t,e),r=Math.cos(a.heading),l=Math.sin(a.heading),c=[],u=this.sample(t,e);for(let h=0;h<s;h++){const p=h/(s-1)*i;this.sampleAhead(t,e,p,n,u);const f=u.position.x-a.position.x,g=u.position.z-a.position.z,x=f*r+g*l,m=f*l-g*r;c.push({x:st(x/115,-1,1),y:st(m/i,0,1)})}return c}}function No(o,t,e,n,i,s,a){return .5*(2*t+(-o+e)*i+(2*o-5*t+4*e-n)*s+(-o+3*t-3*e+n)*a)}function Xa(o,t,e,n,i,s){return .5*(-o+e+2*(2*o-5*t+4*e-n)*i+3*(-o+3*t-3*e+n)*s)}const Nc={coupe:{maxSpeedMs:138/3.6,accel:10.5,brakeDecel:20,drag:.0032,steerRate:2.15,maxBodyRoll:.075,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02,halfLength:2.3,driftYawBonus:1.48,driftSlipMax:.58},moto:{maxSpeedMs:146/3.6,accel:12.6,brakeDecel:22,drag:.0029,steerRate:2.48,maxBodyRoll:.46,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62,halfLength:1.2,driftYawBonus:1.56,driftSlipMax:.52},coach:{maxSpeedMs:106/3.6,accel:6.8,brakeDecel:14.5,drag:.0039,steerRate:1.65,maxBodyRoll:.095,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28,halfLength:4.8,driftYawBonus:1.38,driftSlipMax:.44}};class Mv{state;spec;speedHistory=[];manualSteerHold=0;overtakingActive=!1;overtakeTargetId=-1;grazeCooldown=0;constructor(t,e){this.spec=Nc[e];const n=t.sample(t.rootEdgeId,0);this.state={edgeId:t.rootEdgeId,roadS:0,selectedBranch:Math.random()<.5?"left":"right",lateralOffset:Yn,headingOffset:0,speedMs:62/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new F,quaternion:new sn,travelQuaternion:new sn,forward:new F(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:62,throttleApplied:.35,brakingApplied:!1,isDrifting:!1,driftDir:0,driftSlipAngle:0,driftDuration:0,driftIntensity:0,driftTier:0,nitroCharge:0,nitroCount:0,nitroTimer:0,miniBoostTimer:0,cwwBoostActive:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=Nc[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs+22)}teleportTo(t,e,n,i){const s=t.getEdge(e);this.state.edgeId=s.id,this.state.roadS=st(n,s.minS,Math.max(0,s.length-12)),this.state.lateralOffset=i?.lateralOffset??Yn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.speedMs=i?.stop?0:Math.max(this.state.speedMs,56/3.6),this.overtakingActive=!1,this.overtakeTargetId=-1,this.syncWorldPose(t)}resetToRoad(t,e=!1){this.state.lateralOffset=Yn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.nitroTimer=0,this.state.miniBoostTimer=0,this.state.cwwBoostActive=!1,this.overtakingActive=!1,this.overtakeTargetId=-1,e?(this.state.edgeId=t.rootEdgeId,this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=62/3.6,this.state.nitroCount=0,this.state.nitroCharge=0,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,42/3.6),this.syncWorldPose(t)}update(t,e,n,i,s,a,r){const l=Math.min(t,.05),c=this.state,u=this.spec;let h=!1,p=null,f=!1,g=!1,x=null,m=!1;this.grazeCooldown=Math.max(0,this.grazeCooldown-l);const d=e.getEdge(c.edgeId),y=d.endJunctionId,M=d.length-c.roadS;if(a){const rt=a.turnsByJunction.get(y);rt&&(c.selectedBranch=rt)}i&&Math.abs(n.steer)>.15?(this.manualSteerHold+=l,this.manualSteerHold>.16&&(h=!0,i=!1,this.manualSteerHold=0,this.overtakingActive=!1)):this.manualSteerHold=0;const v=d.sample(c.roadS);c.nitroTimer=0,c.miniBoostTimer=0,c.cwwBoostActive=!1,c.isDrifting=!1,c.driftDir=0,c.driftSlipAngle=0,c.driftDuration=0,c.driftIntensity=0,c.driftTier=0;let b=0,S=n.throttle,E=n.brake;if(i){c.isDrifting=!1,c.driftDir=0,c.driftDuration=0,c.driftTier=0;const rt=e.sampleAhead(c.edgeId,c.roadS,14,c.selectedBranch),It=e.sampleAhead(c.edgeId,c.roadS,30,c.selectedBranch),U=e.sampleAhead(c.edgeId,c.roadS,62,c.selectedBranch),Ft=Math.max(Math.abs(v.curvature),Math.abs(rt.curvature),Math.abs(It.curvature),Math.abs(U.curvature)*.85),pt=st(128/(1+Ft*48),32,u.maxSpeedMs*3.6);let mt=Math.min(s,pt,u.maxSpeedMs*3.6)/3.6,lt=Yn+st(It.curvature*10,-.24,.24);const St=r?r.findLeadVehicle(c.edgeId,c.roadS,54):null;if(this.overtakingActive){const B=r&&Ft<.018&&M>100&&v.tunnelFactor<.1&&r.isLeftLaneClearForOvertake(c.edgeId,c.roadS,16,130);let $=!1;if(r){for(const K of r.getAgents())if(K.id===this.overtakeTargetId&&K.edgeId===c.edgeId){c.roadS<K.roadS+K.halfLength+12&&($=!0);break}}!B||!$?(this.overtakingActive=!1,this.overtakeTargetId=-1):lt=-Yn*.92}else if(St&&St.gapMeters<48)if(r&&St.gapMeters<34&&St.agent.speedMs<mt-2.2&&Ft<.012&&M>180&&v.tunnelFactor<.1&&r.isLeftLaneClearForOvertake(c.edgeId,c.roadS,24,165))this.overtakingActive=!0,this.overtakeTargetId=St.agent.id,lt=-Yn*.92;else{const $=u.halfLength+16;if(St.gapMeters<$)mt=Math.min(mt,Math.max(0,St.agent.speedMs-3.5));else{const K=st((St.gapMeters-$)/28,0,1);mt=Math.min(mt,Nt(St.agent.speedMs,mt,K))}}const ft=!this.overtakingActive&&M<55?(c.selectedBranch==="left"?-1.45:.65)*(1-M/55):0,A=lt+ft-c.lateralOffset,L=st(A*.11,-.32,.32)-c.headingOffset,G=(v.curvature*.65+rt.curvature*.35)*21;if(b=st(L*2.2+G,-1,1),n.throttle>.05)S=n.throttle,E=0;else if(n.brake>.05)S=0,E=n.brake;else{const B=mt-c.speedMs;B>.35?(S=st(B*.26,0,.85),E=0):B<-.5?(S=0,E=st(-B*.18,0,.72)):(S=.08,E=0)}}else b=n.steer;const R=1-Math.exp(-(i?8.5:11)*l);c.steerAngle=Nt(c.steerAngle,b,R);const _=c.speedMs,w=u.maxSpeedMs,T=S,N=st(c.speedMs/w,0,1.1),k=T*u.accel*(1-.5*N*N),W=-9.81*v.grade*.32,O=-u.drag*c.speedMs*Math.abs(c.speedMs)-.14*Math.sign(c.speedMs),H=n.handbrake?u.brakeDecel*.72:0,nt=E*u.brakeDecel+H;let V=k+W+O;c.speedMs>.05?(V-=nt,c.speedMs=Math.max(0,c.speedMs+V*l)):E>.2&&!i?c.speedMs=st(c.speedMs-E*5.2*l,-8,w):c.speedMs=Math.max(0,c.speedMs+Math.max(0,k)*l),c.speedMs=st(c.speedMs,-8,w);const it=Math.abs(c.speedMs),j=st(it/5.5,0,1)*(1-.28*st(N,0,1)),Z=c.steerAngle*u.steerRate*j*Math.sign(c.speedMs||1),at=c.speedMs*Math.cos(c.headingOffset)*l,_t=c.speedMs*Math.sin(c.headingOffset)*l;if(c.roadS+=at,c.lateralOffset+=_t,c.headingOffset+=(Z-v.curvature*c.speedMs)*l,c.headingOffset=st(c.headingOffset,-.88,.88),!i&&!c.isDrifting&&Math.abs(n.steer)<.05&&it>4&&(c.headingOffset*=Math.exp(-1.15*l)),c.roadS>=d.length){const rt=e.getJunction(d.endJunctionId);if(rt){rt.expanded||e.expandJunction(rt.id),a&&a.targetJunctionId===rt.id&&(f=!0);let It=c.selectedBranch;i||(It=c.lateralOffset+c.headingOffset*6.5<.15?"left":"right");const U=It==="left"?rt.leftEdgeId:rt.rightEdgeId;if(U!==null){const Ft=c.roadS-d.length;c.edgeId=U,c.roadS=Ft,this.overtakingActive=!1,this.overtakeTargetId=-1,c.selectedBranch=Math.random()<.5?"left":"right",c.lateralOffset=st(c.lateralOffset,-2.5,2.5),p=e.getEdge(U)}else c.roadS=d.length}}else if(c.roadS<d.minS)if(d.startJunctionId!==null){const rt=e.getJunction(d.startJunctionId);if(rt&&rt.parentEdgeId!==null){const It=e.getEdge(rt.parentEdgeId);c.edgeId=It.id,c.roadS=Math.max(It.minS,It.length+(c.roadS-d.minS))}else c.roadS=d.minS}else c.roadS=d.minS;a&&a.targetLandmarkId!==void 0&&a.targetEdgeId===c.edgeId&&a.targetS!==void 0&&Math.abs(c.roadS-a.targetS)<28&&(f=!0);const D=e.sample(c.edgeId,c.roadS),X=-(D.halfWidth+D.turnoutExtraLeft-u.halfWidth+.25),tt=D.halfWidth+D.turnoutExtraRight-u.halfWidth+.25;if(c.lateralOffset>tt?(c.lateralOffset=tt,c.headingOffset>0&&(c.headingOffset*=.2),c.speedMs*=Math.max(.9,1-.35*l)):c.lateralOffset<X&&(c.lateralOffset=X,c.headingOffset<0&&(c.headingOffset*=.2),c.speedMs*=Math.max(.9,1-.35*l)),this.syncWorldPose(e),r&&this.grazeCooldown<=0){const rt=r.checkPlayerGraze(c.position,c.roadSample.right,u.halfWidth,u.halfLength);rt&&rt.hit&&(g=!0,this.grazeCooldown=.65,c.lateralOffset=st(c.lateralOffset+rt.pushLatSign*.95,X,tt),c.headingOffset=st(c.headingOffset+rt.pushLatSign*.08,-.5,.5),c.speedMs=rt.sameDir?Math.min(c.speedMs*.78,rt.otherSpeedMs):Math.max(5,c.speedMs*.64),this.syncWorldPose(e))}const ot=(c.speedMs-_)/l,ut=c.speedMs*Z,wt=st(ot*.004,-.045,.048),Rt=u.isLeaningMoto?st(-ut*.038,-u.maxBodyRoll,u.maxBodyRoll):st(ut*.01,-u.maxBodyRoll,u.maxBodyRoll),Lt=1-Math.exp(-8.5*l);for(c.bodyPitch=Nt(c.bodyPitch,wt,Lt),c.bodyRoll=Nt(c.bodyRoll,Rt,Lt),c.wheelSpin+=c.speedMs/u.wheelRadius*l,c.odometerMeters+=Math.abs(at),c.throttleApplied=T,c.brakingApplied=E>.12||n.handbrake,this.speedHistory.push({s:c.odometerMeters,speedMs:c.speedMs});this.speedHistory.length>2&&c.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let rt=0;const It=Math.max(1,Math.floor(this.speedHistory.length/40));let U=0;for(let Ft=0;Ft<this.speedHistory.length;Ft+=It)rt+=this.speedHistory[Ft].speedMs,U++;c.avg5kmKmh=rt/Math.max(1,U)*3.6}return{disengagedAutosteer:h,enteredEdge:p,arrivedAtTarget:f,collidedWithTraffic:g,triggeredBoost:x,bankedNitroCanister:m}}syncWorldPose(t){const e=this.state,n=t.sample(e.edgeId,e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=Math.atan(n.grade),s=n.heading+e.headingOffset,a=new gn(i,-s,n.bankAngle,"YXZ");e.travelQuaternion.setFromEuler(a);const r=s+e.driftSlipAngle,l=new gn(i,-r,n.bankAngle,"YXZ");e.quaternion.setFromEuler(l),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}function yv(){const o={uTime:{value:0},uZenith:{value:new q("#1f5fc2")},uMidSky:{value:new q("#64a2e3")},uHorizon:{value:new q("#bedaf0")},uSunDir:{value:new F(.3,.5,-.8)},uSunColor:{value:new q("#fff5df")},uCloudTint:{value:new q("#ffffff")},uCloudCover:{value:.45},uRainFactor:{value:0},uFogFactor:{value:0},uSnowFactor:{value:0},uStarOpacity:{value:0}};return{material:new on({side:ln,depthWrite:!1,fog:!1,uniforms:o,vertexShader:`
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

      ${In}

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
    `}),uniforms:o}}const Gh={dawn:6,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},Mi=[{hour:0,zenith:new q("#04070f"),midSky:new q("#0b1322"),horizon:new q("#182334"),sunColor:new q("#8eb0d8"),fogColor:new q("#101926"),cloudTop:new q("#303d52"),cloudShadow:new q("#131b28"),hemiSky:new q("#2a3e5e"),hemiGround:new q("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new q("#263245")},{hour:5.1,zenith:new q("#111d36"),midSky:new q("#2c3c5c"),horizon:new q("#9c6b64"),sunColor:new q("#ffaa70"),fogColor:new q("#4a4c62"),cloudTop:new q("#b58d82"),cloudShadow:new q("#363e54"),hemiSky:new q("#5a6a8c"),hemiGround:new q("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new q("#d89c7f")},{hour:6,zenith:new q("#215294"),midSky:new q("#649cd2"),horizon:new q("#ecc69e"),sunColor:new q("#ffd8a2"),fogColor:new q("#b6cde0"),cloudTop:new q("#fff2de"),cloudShadow:new q("#6680a2"),hemiSky:new q("#8bb8e6"),hemiGround:new q("#1e2c22"),sunIntensity:3.75,hemiIntensity:.72,exposure:1.02,sunElevationDeg:14.5,sunAzimuthDeg:64,starOpacity:0,skyCloudTint:new q("#ffe8ca")},{hour:9.2,zenith:new q("#1f5cb4"),midSky:new q("#66a0dc"),horizon:new q("#c2ddf0"),sunColor:new q("#fff2d8"),fogColor:new q("#a6c8e0"),cloudTop:new q("#fafaf7"),cloudShadow:new q("#7490ac"),hemiSky:new q("#8ec0ea"),hemiGround:new q("#223020"),sunIntensity:3.55,hemiIntensity:.8,exposure:1,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new q("#ffffff")},{hour:12.6,zenith:new q("#1b58bc"),midSky:new q("#5c9cde"),horizon:new q("#bedaf0"),sunColor:new q("#fff8eb"),fogColor:new q("#a2c4df"),cloudTop:new q("#fcfcfa"),cloudShadow:new q("#7692ae"),hemiSky:new q("#92c2ec"),hemiGround:new q("#253420"),sunIntensity:3.45,hemiIntensity:.86,exposure:.98,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new q("#ffffff")},{hour:17.85,zenith:new q("#26345c"),midSky:new q("#845a66"),horizon:new q("#f48c58"),sunColor:new q("#ff9652"),fogColor:new q("#c8866c"),cloudTop:new q("#ffc296"),cloudShadow:new q("#484460"),hemiSky:new q("#9ea2c4"),hemiGround:new q("#262220"),sunIntensity:3.6,hemiIntensity:.66,exposure:1.04,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new q("#ffaa7e")},{hour:18.65,zenith:new q("#232542"),midSky:new q("#4c476b"),horizon:new q("#8c718c"),sunColor:new q("#b69cc8"),fogColor:new q("#5a5272"),cloudTop:new q("#887c9b"),cloudShadow:new q("#322f4a"),hemiSky:new q("#6a628a"),hemiGround:new q("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new q("#997f9c")},{hour:22.5,zenith:new q("#050812"),midSky:new q("#0c1424"),horizon:new q("#192536"),sunColor:new q("#90b2da"),fogColor:new q("#111a28"),cloudTop:new q("#324056"),cloudShadow:new q("#141c29"),hemiSky:new q("#2d4264"),hemiGround:new q("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new q("#283549")},{hour:24,zenith:new q("#04070f"),midSky:new q("#0b1322"),horizon:new q("#182334"),sunColor:new q("#8eb0d8"),fogColor:new q("#101926"),cloudTop:new q("#303d52"),cloudShadow:new q("#131b28"),hemiSky:new q("#2a3e5e"),hemiGround:new q("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new q("#263245")}],Uo=530,wv=-200,Sv=430;function Uc(o){const t=Math.sin(o*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function qa(o){const t=Math.floor(o),e=o-t,n=e*e*(3-2*e);return Nt(Uc(t),Uc(t+1),n)}class _v{skyMesh;sunLight;hemiLight;fog;skyMaterial;skyUniforms;out={sunDir:new F(.4,.6,-.6),sunColor:new q("#fff4df"),skyColor:new q("#9bc5ee"),groundBounceColor:new q("#425236"),cloudTopColor:new q,cloudShadowColor:new q,horizonFogColor:new q,fogDensity:55e-5,mistBaseY:420,mistBandStrength:.45,cloudBandIntensity:.65,nightFactor:0,fogFactor:0,rainFactor:0,cloudSeaWeight:0,snowFactor:0,snowAccumulation:0,snowLineWorldY:Uo,frostRoughnessBoost:0,activeWeatherLabel:"晴朗通透",autoHeadlightsNeeded:!1};curClearWeight=1;curCloudSeaWeight=0;curFogWeight=0;curRainWeight=0;curSnowWeight=0;curSnowAccumulation=0;curSnowLineY=Uo;curFrostBoost=0;weatherClock=0;cZenith=new q;cMid=new q;cHorizon=new q;cSun=new q;cFog=new q;cSkyCloud=new q;cHemiSky=new q;cHemiGround=new q;cTaiwanRainSky=new q("#30404c");cTaiwanRainMist=new q("#4d606c");cTaiwanFogMist=new q("#6a7e8a");cTaiwanSnowSky=new q("#5a6d7f");cTaiwanSnowMist=new q("#97aab9");cNightFog=new q("#0e1622");constructor(t,e){const n=new Li(9500,44,26),{material:i,uniforms:s}=yv();this.skyMaterial=i,this.skyUniforms=s,this.skyMesh=new ct(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new Sf(16770748,3.6),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=310;const a=92;this.sunLight.shadow.camera.left=-a,this.sunLight.shadow.camera.right=a,this.sunLight.shadow.camera.top=a,this.sunLight.shadow.camera.bottom=-a,this.sunLight.shadow.bias=-35e-5,this.sunLight.shadow.normalBias=.048,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new vf(10208750,5069371,.95),t.add(this.hemiLight),this.fog=new tl(11127523,55e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,s,a,r=!1,l=!1,c=2640){const u=(n%24+24)%24;let h=Mi[0],p=Mi[1];for(let P=0;P<Mi.length-1;P++)if(u>=Mi[P].hour&&u<=Mi[P+1].hour){h=Mi[P],p=Mi[P+1];break}const f=Math.max(.001,p.hour-h.hour),g=Vt(0,1,(u-h.hour)/f);let x=i==="clear"?1:0,m=i==="cloudsea"?1:0,d=i==="fog"?1:0,y=i==="rain"?1:0,M=i==="snow"?1:0;if(r){this.weatherClock+=t*.0045;const P=qa(this.weatherClock*1+3.1),A=qa(this.weatherClock*1.7+17.4),I=qa(this.weatherClock*2.3+41.9),L=Math.exp(-(((u-6.75)/2.2)**2)),G=Math.exp(-(((u-11.25)/2.6)**2)),B=Math.exp(-(((u-15.75)/2.3)**2));let $=.25+G*1.35+P*.65,K=.22+L*1.45+A*.65,dt=.12+B*.95+Math.max(0,I-.35)*.95,Ot=.08+B*.85+Math.max(0,P+I-1.05)*1.1;const vt=l?1:Vt(2780,2920,c);let At=Ot*(1-vt),kt=Ot*vt;const Gt=Math.max(.001,$+K+dt+At+kt);x=$/Gt,m=K/Gt,d=dt/Gt,y=At/Gt,M=kt/Gt}const v=r?1-Math.exp(-Math.min(t,.1)*.35):1-Math.exp(-2.2*Math.min(t,.1));this.curClearWeight=Nt(this.curClearWeight,x,v),this.curCloudSeaWeight=Nt(this.curCloudSeaWeight,m,v),this.curFogWeight=Nt(this.curFogWeight,d,v),this.curRainWeight=Nt(this.curRainWeight,y,v),this.curSnowWeight=Nt(this.curSnowWeight,M,v);let b=this.curSnowWeight,S=0,E=Uo,R=0;if(l){E=Nt(wv,Sv,st(this.curRainWeight*1.25,0,1));const P=this.curClearWeight*.88+this.curCloudSeaWeight*.85+this.curFogWeight*.85+this.curRainWeight*.55+this.curSnowWeight*1;S=r?Math.max(.78,P):st(P,.52,1),b=st(this.curSnowWeight+this.curRainWeight*.25,0,1),R=st(.32+this.curFogWeight*.28+this.curSnowWeight*.38,0,.85)}else E=Uo,S=st(this.curSnowWeight*.86,0,.9),b=this.curSnowWeight,R=st(this.curSnowWeight*.55,0,.65);const _=1-Math.exp(-Math.min(t,.1)*1.85);this.curSnowAccumulation=Nt(this.curSnowAccumulation,S,_),this.curSnowLineY=Nt(this.curSnowLineY,E,_),this.curFrostBoost=Nt(this.curFrostBoost,R,_);let w="晴朗通透";const T=Math.max(this.curClearWeight,this.curCloudSeaWeight,this.curFogWeight,this.curRainWeight,this.curSnowWeight);l?this.curSnowWeight===T&&this.curSnowWeight>.22?w="暴雪銀白":this.curRainWeight===T&&this.curRainWeight>.22?w="高海拔雨夾雪":this.curFogWeight===T&&this.curFogWeight>.22?w="霧淞濃霧":this.curCloudSeaWeight===T&&this.curCloudSeaWeight>.22?w="雲海殘雪":w="高山晴雪":this.curSnowWeight===T&&this.curSnowWeight>.22?w="高海拔飄雪":this.curRainWeight===T&&this.curRainWeight>.22?w="高山細雨":this.curFogWeight===T&&this.curFogWeight>.22?w="午後濃霧":this.curCloudSeaWeight===T&&this.curCloudSeaWeight>.22?w="雲海山嵐":w="晴朗通透",this.cZenith.copy(h.zenith).lerp(p.zenith,g),this.cMid.copy(h.midSky).lerp(p.midSky,g),this.cHorizon.copy(h.horizon).lerp(p.horizon,g),this.cSun.copy(h.sunColor).lerp(p.sunColor,g),this.cFog.copy(h.fogColor).lerp(p.fogColor,g),this.cSkyCloud.copy(h.skyCloudTint).lerp(p.skyCloudTint,g),this.cHemiSky.copy(h.hemiSky).lerp(p.hemiSky,g),this.cHemiGround.copy(h.hemiGround).lerp(p.hemiGround,g),this.out.cloudTopColor.copy(h.cloudTop).lerp(p.cloudTop,g),this.out.cloudShadowColor.copy(h.cloudShadow).lerp(p.cloudShadow,g);const N=rs.degToRad(Nt(h.sunElevationDeg,p.sunElevationDeg,g)),k=rs.degToRad(Nt(h.sunAzimuthDeg,p.sunAzimuthDeg,g)),W=Nt(h.starOpacity,p.starOpacity,g),O=st(Vt(8,-8,rs.radToDeg(N)),0,1),H=this.curRainWeight,nt=this.curFogWeight,V=this.curSnowWeight,it=st(nt*.8+H*.92+V*.78,0,.96),j=this.cTaiwanRainSky.clone().lerp(this.cNightFog,O*.88),Z=this.cTaiwanSnowSky.clone().lerp(this.cNightFog,O*.88),at=this.cTaiwanRainMist.clone().lerp(this.cNightFog,O*.88),_t=this.cTaiwanFogMist.clone().lerp(this.cNightFog,O*.88),D=this.cTaiwanSnowMist.clone().lerp(this.cNightFog,O*.88),X=Math.max(.001,H+nt+V),tt=j.clone().multiplyScalar((H+nt*.65)/X).add(Z.clone().multiplyScalar((V+nt*.35)/X)),ot=at.clone().multiplyScalar(H/X).add(_t.clone().multiplyScalar(nt/X)).add(D.clone().multiplyScalar(V/X));this.cZenith.lerp(tt,it*.88),this.cMid.lerp(ot,it*.84),this.cHorizon.lerp(ot,it*.9),this.cFog.lerp(ot,it*.92),this.cHemiSky.lerp(ot,it*.76),this.out.cloudTopColor.lerp(ot.clone().multiplyScalar(1.04),it*.85),this.out.cloudShadowColor.lerp(tt.clone().multiplyScalar(.78),it*.85);const ut=N>-.05?Math.max(.08,N):.62;this.out.sunDir.set(Math.sin(k)*Math.cos(ut),Math.sin(ut),-Math.cos(k)*Math.cos(ut)).normalize(),this.skyMesh.position.copy(s);const wt=this.skyUniforms;wt.uTime.value=e,wt.uZenith.value.copy(this.cZenith),wt.uMidSky.value.copy(this.cMid),wt.uHorizon.value.copy(this.cHorizon),wt.uSunDir.value.set(Math.sin(k)*Math.cos(N),Math.sin(N),-Math.cos(k)*Math.cos(N)),wt.uSunColor.value.copy(this.cSun),wt.uCloudTint.value.copy(this.cSkyCloud),wt.uCloudCover.value=st(.32+this.curCloudSeaWeight*.28+nt*.55+H*.65+V*.58,.22,.98),wt.uRainFactor.value=H,wt.uFogFactor.value=nt,wt.uSnowFactor.value=V,wt.uStarOpacity.value=W*(1-it*.9);const Rt=1-H*.72-nt*.62-V*.52;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=Nt(h.sunIntensity,p.sunIntensity,g)*Math.max(.22,Rt);const Lt=184/Math.max(512,this.sunLight.shadow.mapSize.width),rt=Math.max(.25,Lt*2),It=Math.round(s.x/rt)*rt,U=Math.round(s.y/rt)*rt,Ft=Math.round(s.z/rt)*rt;this.sunLight.target.position.set(It,U,Ft),this.sunLight.position.set(It+this.out.sunDir.x*165,U+this.out.sunDir.y*165,Ft+this.out.sunDir.z*165),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=Nt(h.hemiIntensity,p.hemiIntensity,g)*(1+H*.55+nt*.42+V*.46+this.curSnowAccumulation*.14);const pt=17e-5+this.curCloudSeaWeight*25e-5+H*.00198+nt*.00505+V*.00145+O*38e-5;this.fog.color.copy(this.cFog),this.fog.density=pt;const mt=s.y-Nt(175,-24,st(H*.85+nt*1+V*.65,0,1))-this.curCloudSeaWeight*46,lt=st(.06+this.curCloudSeaWeight*.56+H*.72+nt*.92+V*.52,.04,1),St=st(.12+this.curCloudSeaWeight*.78+H*.72+nt*.74+V*.64,.1,1),ft=this.curSnowAccumulation*(1-it*.65)*(1-O)*.09;return a.toneMappingExposure=Nt(h.exposure,p.exposure,g)*(1-H*.14-nt*.08-V*.05-ft),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.groundBounceColor.copy(this.cHemiGround),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=pt,this.out.mistBaseY=mt,this.out.mistBandStrength=lt,this.out.cloudBandIntensity=St,this.out.nightFactor=O,this.out.fogFactor=nt,this.out.rainFactor=H,this.out.cloudSeaWeight=this.curCloudSeaWeight,this.out.snowFactor=b>.001||this.curSnowWeight>.001?st(b,0,1):0,this.out.snowAccumulation=this.curSnowAccumulation,this.out.snowLineWorldY=this.curSnowLineY,this.out.frostRoughnessBoost=this.curFrostBoost,this.out.activeWeatherLabel=w,this.out.autoHeadlightsNeeded=O>.44||nt>.42||H>.44||V>.45,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function bv(o){return{firBoughAlpha:kc(o,4201,{baseR:32,baseG:54,baseB:28,tipR:58,tipG:82,tipB:42,needleLen:19,count:820}),cypressScaleAlpha:kc(o,1091,{baseR:30,baseG:50,baseB:26,tipR:54,tipG:78,tipB:38,needleLen:15,count:900}),pineNeedleTuftAlpha:Tv(o,2137),broadleafCanopyAlpha:Fs(o,7731,{dark:[28,46,20],mid:[54,78,34],light:[86,106,48],leafW:7.5,leafH:15.5,count:820,accentProb:0}),mapleLeafAlpha:Fs(o,3307,{dark:[36,46,22],mid:[68,72,34],light:[106,82,46],leafW:8,leafH:14.5,count:780,accentProb:.24,accentCol:[118,66,42]}),beechGoldenLeafAlpha:Fs(o,4423,{dark:[38,52,22],mid:[74,88,38],light:[114,114,52],leafW:7.2,leafH:15,count:800,accentProb:.18,accentCol:[122,114,54]}),rhododendronBloomAlpha:Fs(o,5519,{dark:[24,42,20],mid:[44,68,30],light:[72,94,44],leafW:6.8,leafH:15.2,count:880,accentProb:.035,accentCol:[198,194,184],accentRadius:3.5}),fernFrondAlpha:Ev(o,6103),giantAroidLeafAlpha:Av(o,8821),yushanCaneMatAlpha:zc(o,6683,!1),miscanthusPlumeAlpha:zc(o,9183,!0),alpineWildflowerAlpha:Fs(o,7919,{dark:[32,50,22],mid:[58,82,36],light:[92,110,50],leafW:6.2,leafH:13.5,count:760,accentProb:.025,accentCol:[204,204,188],accentRadius:2.8})}}function ys(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Fs(o,t,e){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.scale(.5,.5);const r=ys(t),l=[{x:256,y:258,rx:148,ry:138},{x:162,y:274,rx:108,ry:98},{x:350,y:268,rx:108,ry:100},{x:214,y:162,rx:104,ry:94},{x:304,y:170,rx:102,ry:92},{x:256,y:344,rx:118,ry:88}];a.strokeStyle="rgba(42, 34, 24, 0.85)",a.lineWidth=5,a.lineCap="round",a.beginPath(),a.moveTo(256,468),a.lineTo(256,175),a.moveTo(256,330),a.lineTo(155,250),a.moveTo(256,315),a.lineTo(356,242),a.stroke();const c=[{frac:.34,col:e.dark,radScale:.82,sizeScale:1.15},{frac:.42,col:e.mid,radScale:.96,sizeScale:1},{frac:.24,col:e.light,radScale:1.04,sizeScale:.88}];for(let u=0;u<c.length;u++){const h=c[u],p=Math.round(e.count*h.frac);for(let f=0;f<p;f++){const g=l[Math.floor(r()*l.length)],x=r()*Math.PI*2,m=Math.pow(r(),.58)*h.radScale,d=g.x+Math.cos(x)*g.rx*m,y=g.y+Math.sin(x)*g.ry*m;if(d<16||d>496||y<16||y>496)continue;const M=.84+r()*.32,v=1.08-y/512*.22,b=u===2&&e.accentCol&&r()<e.accentProb;if(b&&e.accentRadius&&e.accentCol){a.fillStyle=`rgb(${e.accentCol[0]},${e.accentCol[1]},${e.accentCol[2]})`,a.beginPath(),a.arc(d,y,e.accentRadius*(.75+r()*.5),0,Math.PI*2),a.fill();continue}const S=b&&e.accentCol?e.accentCol:h.col,E=Math.min(255,Math.round(S[0]*M*v)),R=Math.min(255,Math.round(S[1]*M*v)),_=Math.min(255,Math.round(S[2]*M*v)),w=e.leafW*h.sizeScale*(.7+r()*.65),T=e.leafH*h.sizeScale*(.72+r()*.62),N=Math.atan2(y-280,d-256)+(r()-.5)*1.5;a.save(),a.translate(d,y),a.rotate(N),a.fillStyle=`rgb(${E},${R},${_})`,a.beginPath(),a.moveTo(0,-T*.55),a.quadraticCurveTo(w*.85,-T*.06,0,T*.55),a.quadraticCurveTo(-w*.85,-T*.06,0,-T*.55),a.fill(),a.restore()}}return o(new Re(s),!0,!1)}function kc(o,t,e){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.scale(.5,.5);const r=ys(t),l=[{x:256,y:260,rx:152,ry:122},{x:165,y:280,rx:108,ry:88},{x:348,y:276,rx:108,ry:88},{x:256,y:174,rx:112,ry:86},{x:256,y:340,rx:116,ry:78}];for(let c=0;c<e.count;c++){const u=l[Math.floor(r()*l.length)],h=r()*Math.PI*2,p=Math.pow(r(),.56),f=u.x+Math.cos(h)*u.rx*p,g=u.y+Math.sin(h)*u.ry*p;if(f<20||f>492||g<20||g>492)continue;const x=c/e.count,m=1.08-g/512*.24,d=(.72+x*.42)*m*(.86+r()*.28),y=Math.min(255,Math.round((e.baseR+(e.tipR-e.baseR)*x)*d)),M=Math.min(255,Math.round((e.baseG+(e.tipG-e.baseG)*x)*d)),v=Math.min(255,Math.round((e.baseB+(e.tipB-e.baseB)*x)*d)),b=Math.atan2(g-270,f-256)+(r()-.5)*.9;a.strokeStyle=`rgb(${y},${M},${v})`,a.lineWidth=2.6+r()*1.6,a.lineCap="round";for(let S=-1;S<=1;S++){const E=b+S*.45,R=e.needleLen*(.72+r()*.55);a.beginPath(),a.moveTo(f,g),a.lineTo(f+Math.cos(E)*R,g+Math.sin(E)*R),a.stroke()}}return o(new Re(s),!0,!1)}function Tv(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=ys(t),a=[{x:256,y:245,r:108},{x:164,y:274,r:88},{x:348,y:268,r:90},{x:215,y:176,r:84},{x:302,y:184,r:82},{x:256,y:325,r:84}];for(let r=0;r<a.length;r++){const l=a[r];for(let c=0;c<95;c++){const u=c/95*Math.PI*2+(s()-.5)*.22,h=s()*l.r*.35,p=l.r*(.48+s()*.52),f=l.x+Math.cos(u)*h,g=l.y+Math.sin(u)*h,x=(.7+c/95*.35)*(.85+s()*.3);i.strokeStyle=`rgb(${Math.round(38*x)},${Math.round(62*x)},${Math.round(30*x)})`,i.lineWidth=2+s()*1.4,i.lineCap="round",i.beginPath(),i.moveTo(f,g),i.lineTo(f+Math.cos(u)*p,g+Math.sin(u)*p),i.stroke()}}return o(new Re(n),!0,!1)}function Ev(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=ys(t);for(let a=0;a<7;a++){const r=(a/6-.5)*2.15+(s()-.5)*.16,l=290+(1-Math.abs(r)*.32)*135,c=256+r*18,u=492,h=c+Math.sin(r)*l,p=u-Math.cos(r*.72)*l,f=(c+h)*.5+r*22,g=(u+p)*.5-38,x=.74+a%3*.14;i.strokeStyle=`rgb(${Math.round(44*x)},${Math.round(68*x)},${Math.round(28*x)})`,i.lineWidth=3.2,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(f,g,h,p),i.stroke();const m=18;for(let d=2;d<m;d++){const y=d/(m-1),M=1-y,v=M*M*c+2*M*y*f+y*y*h,b=M*M*u+2*M*y*g+y*y*p,S=2*M*(f-c)+2*y*(h-f),E=2*M*(g-u)+2*y*(p-g),R=Math.atan2(E,S),_=(1-Math.pow(y,1.35))*56*Math.sin(Math.min(1,y*2.4)*Math.PI*.5)+7;for(const w of[-1,1]){const T=R+w*1.15,N=Math.round((42+y*22)*x),k=Math.round((70+y*28)*x),W=Math.round((28+y*14)*x);i.fillStyle=`rgb(${N},${k},${W})`,i.save(),i.translate(v,b),i.rotate(T),i.beginPath(),i.ellipse(_*.45,0,_*.5,4.8*(1-y*.4),0,0,Math.PI*2),i.fill(),i.restore()}}}return o(new Re(n),!0,!1)}function Av(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=ys(t);for(let a=0;a<32;a++){const r=(s()-.5)*1.9,l=120+s()*215,c=256+Math.sin(r)*l*.85,u=468-Math.cos(r*.7)*l,h=r*.85+(s()-.5)*.5,p=22+s()*18,f=44+s()*32,g=.62+a/32*.45,x=Math.round((34+s()*14)*g),m=Math.round((58+s()*22)*g),d=Math.round((26+s()*10)*g);i.strokeStyle=`rgb(${Math.round(x*.8)},${Math.round(m*.8)},${Math.round(d*.8)})`,i.lineWidth=3.5,i.beginPath(),i.moveTo(256+(s()-.5)*35,504),i.quadraticCurveTo((256+c)*.5,(504+u)*.5,c,u),i.stroke(),i.save(),i.translate(c,u),i.rotate(h),i.fillStyle=`rgb(${x},${m},${d})`,i.beginPath(),i.moveTo(0,-f*.55),i.quadraticCurveTo(p*.9,-f*.05,0,f*.55),i.quadraticCurveTo(-p*.9,-f*.05,0,-f*.55),i.fill(),i.restore()}return o(new Re(n),!0,!1)}function zc(o,t,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.clearRect(0,0,256,256),s.scale(.5,.5);const a=ys(t),r=e?125:155;for(let l=0;l<r;l++){const c=256+(a()-.5)*260,u=(a()-.5)*240,h=165+a()*255,p=2.6+a()*3.4,f=.72+a()*.42,g=s.createLinearGradient(c,508,c+u,508-h);g.addColorStop(0,`rgb(${Math.round(36*f)},${Math.round(54*f)},${Math.round(24*f)})`),g.addColorStop(.6,e?`rgb(${Math.round(78*f)},${Math.round(92*f)},${Math.round(48*f)})`:`rgb(${Math.round(62*f)},${Math.round(86*f)},${Math.round(38*f)})`),g.addColorStop(1,e?`rgb(${Math.round(138*f)},${Math.round(136*f)},${Math.round(102*f)})`:`rgb(${Math.round(94*f)},${Math.round(108*f)},${Math.round(56*f)})`),s.strokeStyle=g,s.lineWidth=p,s.lineCap="round",s.beginPath(),s.moveTo(c,510),s.quadraticCurveTo(c+u*.36,510-h*.66,c+u,510-h),s.stroke()}if(e){const l=[{bx:195,tx:148,ty:112},{bx:248,tx:238,ty:68},{bx:294,tx:332,ty:94},{bx:336,tx:386,ty:132}];for(const c of l){s.strokeStyle="#7b7c54",s.lineWidth=2.6,s.beginPath(),s.moveTo(c.bx,508),s.quadraticCurveTo((c.bx+c.tx)*.5,290,c.tx,c.ty+66),s.stroke();for(let u=0;u<30;u++){const h=(a()-.5)*1.1,p=38+a()*54,f=c.ty+64-a()*24,g=c.tx+Math.sin(h)*p,x=f-Math.cos(h)*p*.85,m=Math.round(168+a()*44);s.strokeStyle=`rgba(${m}, ${Math.round(m*.96)}, ${Math.round(m*.84)}, ${.46+a()*.36})`,s.lineWidth=1.5+a()*1.6,s.beginPath(),s.moveTo(c.tx,f),s.quadraticCurveTo(c.tx+Math.sin(h)*p*.5,f-p*.55,g,x),s.stroke()}}}return o(new Re(i),!0,!1)}function Cv(o){const t=[],e=new Map,n=new Map,i=new Map,s=new Map,a=new Map,r=new Map,l=(G,B=!0,$=!1)=>(G.colorSpace=B?Qe:Pn,G.anisotropy=Math.min(16,o),$&&(G.wrapS=Ti,G.wrapT=Ti),G.needsUpdate=!0,t.push(G),G),{roadColor:c,roadRoughness:u,roadBump:h}=Rv(l),p=Pv(l),f=Nv(l),g=Uv(l),x=Dv(l),m=Fv(l),d=Oc(l,1),y=Oc(l,-1),M=zv(l),v=Xv(l),b=qv(l),S=Yv(l),E=Gv(l),R=Vv(l),_=Hv(l),w=Wv(l),{firBoughAlpha:T,cypressScaleAlpha:N,pineNeedleTuftAlpha:k,broadleafCanopyAlpha:W,mapleLeafAlpha:O,beechGoldenLeafAlpha:H,rhododendronBloomAlpha:nt,fernFrondAlpha:V,giantAroidLeafAlpha:it,yushanCaneMatAlpha:j,miscanthusPlumeAlpha:Z,alpineWildflowerAlpha:at}=bv(l),_t=new gf,D="/mountain/",X=(G,B)=>{const $=_t.load(`${D}assets/textures/${G}`);return $.colorSpace=B?Qe:Pn,$.wrapS=Ti,$.wrapT=Ti,$.anisotropy=Math.min(16,o),$.generateMipmaps=!0,$.minFilter=oi,$.magFilter=En,t.push($),$},tt=G=>({diff:X(`${G}_diff.jpg`,!0),nor:X(`${G}_nor.jpg`,!1),rough:X(`${G}_rough.jpg`,!1)}),ot=tt("cliff_rock"),ut=tt("pale_scree"),wt=tt("forest_moss"),Rt=tt("alpine_grass"),Lt=tt("cypress_bark"),rt=tt("hinoki_bark"),It=tt("pine_bark"),U=tt("hardwood_bark"),Ft=tt("asphalt"),pt=tt("concrete_moss");return{roadColor:c,roadRoughness:u,roadBump:h,roadStencil14A:p,terrainDetail:f,retainingWall:g,tunnelLiner:x,tunnelClearanceSign:m,chevronRight:d,chevronLeft:y,goreChevron:M,shotcreteGrid:v,rockfallNet:b,snowChainSign:S,getWulingArchPlaqueTexture:(G,B)=>{const $=`arch:${G}:${B}`,K=r.get($);if(K)return K;const dt=$v(l,G,B);return r.set($,dt),dt},getLodgeSignTexture:(G,B)=>{const $=`lodge:${G}:${B}`,K=r.get($);if(K)return K;const dt=Zv(l,G,B);return r.set($,dt),dt},getOverlookBoardTexture:(G,B)=>{const $=`overlook:${G}:${B}`,K=r.get($);if(K)return K;const dt=Jv(l,G,B);return r.set($,dt),dt},cloudPuff:E,mistWispAlpha:R,lightGlow:_,headlightBeam:w,firBoughAlpha:T,cypressScaleAlpha:N,pineNeedleTuftAlpha:k,broadleafCanopyAlpha:W,mapleLeafAlpha:O,beechGoldenLeafAlpha:H,rhododendronBloomAlpha:nt,fernFrondAlpha:V,giantAroidLeafAlpha:it,yushanCaneMatAlpha:j,miscanthusPlumeAlpha:Z,alpineWildflowerAlpha:at,pbrCliffRock:ot,pbrPaleScree:ut,pbrForestMoss:wt,pbrAlpineGrass:Rt,pbrCypressBark:Lt,pbrHinokiBark:rt,pbrPineBark:It,pbrHardwoodBark:U,pbrAsphalt:Ft,pbrConcreteMoss:pt,getKmSignTexture:(G,B="台14甲")=>{const $=`${B}:${G}`,K=e.get($);if(K)return K;const dt=kv(l,G,B);return e.set($,dt),dt},getAltitudeSignTexture:G=>{const B=n.get(G);if(B)return B;const $=Bv(l,G);return n.set(G,$),$},getBridgePlaqueTexture:G=>{const B=i.get(G);if(B)return B;const $=Lv(l,G);return i.set(G,$),$},getTunnelPlaqueTexture:(G,B)=>{const $=`${G}:${Math.round(B)}`,K=s.get($);if(K)return K;const dt=Iv(l,G,Math.round(B));return s.set($,dt),dt},getForkGantryTexture:(G,B,$,K,dt)=>{const Ot=`${G}|${B}|${$}|${K}|${dt}`,vt=a.get(Ot);if(vt)return vt;const At=Ov(l,G,B,$,K,dt);return a.set(Ot,At),At},dispose:()=>{for(const G of t)G.dispose()}}}function Rv(o){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const l=r.getContext("2d");i.fillStyle="#6c7278",i.fillRect(0,0,512,512),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,512),l.fillStyle="#808080",l.fillRect(0,0,512,512);const c=i.createLinearGradient(0,0,26,0);c.addColorStop(0,"rgba(98, 92, 82, 0.55)"),c.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=c,i.fillRect(0,0,26,512);const u=i.createLinearGradient(512,0,486,0);u.addColorStop(0,"rgba(98, 92, 82, 0.55)"),u.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=u,i.fillRect(486,0,26,512);const h=d=>{const y=i.createLinearGradient(d-42,0,d+42,0);y.addColorStop(0,"rgba(20, 22, 26, 0)"),y.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),y.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=y,i.fillRect(d-42,0,84,512);const M=a.createLinearGradient(d-38,0,d+38,0);M.addColorStop(0,"rgba(155, 155, 155, 0)"),M.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),M.addColorStop(1,"rgba(155, 155, 155, 0)"),a.fillStyle=M,a.fillRect(d-38,0,76,512)};h(512*.22),h(512*.36),h(512*.64),h(512*.78);let p=1337;const f=()=>(p=p*1664525+1013904223>>>0,p/4294967296),g=i.getImageData(0,0,512,512),x=l.getImageData(0,0,512,512),m=a.getImageData(0,0,512,512);for(let d=0;d<g.data.length;d+=4){const y=(f()-.5)*28,M=(f()-.5)*14;g.data[d]=Math.min(255,Math.max(0,g.data[d]+y)),g.data[d+1]=Math.min(255,Math.max(0,g.data[d+1]+y)),g.data[d+2]=Math.min(255,Math.max(0,g.data[d+2]+y));const v=Math.min(255,Math.max(0,128+y*2.1+M));x.data[d]=v,x.data[d+1]=v,x.data[d+2]=v;const b=Math.min(255,Math.max(95,m.data[d]+y*.9));m.data[d]=b,m.data[d+1]=b,m.data[d+2]=b}i.putImageData(g,0,0),l.putImageData(x,0,0),a.putImageData(m,0,0),i.fillStyle="rgba(232, 235, 232, 0.9)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let d=0;d<6;d++){i.beginPath();let y=f()*512,M=f()*512;i.moveTo(y,M);for(let v=0;v<5;v++)y+=(f()-.5)*48,M+=f()*32,i.lineTo(y,M);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let d=0;d<240;d++){const y=f()<.5?245+f()*22:f()<.5?24+f()*8:480+f()*8,M=f()*512;i.fillRect(y,M,1+f()*2,1+f()*3)}return a.fillStyle="rgba(130, 130, 130, 0.6)",a.fillRect(24,0,8,512),a.fillRect(480,0,8,512),a.fillRect(512*.5-11,0,7,512),a.fillRect(512*.5+4,0,7,512),{roadColor:o(new Re(n),!0,!0),roadRoughness:o(new Re(s),!1,!0),roadBump:o(new Re(r),!1,!0)}}function Pv(o){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let s=0;s<n.length;s++)e.save(),e.translate(128,i[s]),e.scale(1,1.48),e.font=n[s]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[s],0,0),e.fillText(n[s],0,0),e.restore();return e.restore(),o(new Re(t),!0,!1)}function Lv(o,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),o(new Re(e),!0,!1)}function Dv(o){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,"rgba(20, 22, 24, 0)"),s.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),s.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=s,i.fillRect(0,0,512,512);let a=9187;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let c=0;c<160;c++){const u=r()*512,h=r()*512,p=8+r()*26;i.fillStyle=c%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(u,h,p,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let c=0;c<512;c+=128)i.beginPath(),i.moveTo(c,0),i.lineTo(c,512),i.stroke();const l=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,l),i.fillRect(0,512-l,512,l),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let c=0;c<512;c+=32)i.beginPath(),i.moveTo(c,0),i.lineTo(c,l),i.moveTo(c,512-l),i.lineTo(c,512),i.stroke();for(let c=26;c<l;c+=26)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.moveTo(0,512-c),i.lineTo(512,512-c),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,l-7,512,7),i.fillRect(0,512-l,512,7),o(new Re(n),!0,!0)}function Iv(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),o(new Re(n),!0,!1)}function Fv(o){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),o(new Re(t),!0,!1)}function Nv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let s=4201;const a=()=>(s=s*1664525+1013904223>>>0,s/4294967296);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const u=(l*256+c)*4,h=Math.sin(l/256*Math.PI*16+Math.sin(c/256*Math.PI*4)*1.4)*20,p=(a()-.5)*44,f=Math.min(255,Math.max(0,128+h+p));i.data[u]=f,i.data[u+1]=f,i.data[u+2]=f,i.data[u+3]=255}n.putImageData(i,0,0);const r=o(new Re(e),!1,!0);return r.repeat.set(8,8),r}function Uv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let s=0;s<42;s++){const a=s*59%256,r=s*83%256,l=18+s%24;n.fillStyle=s%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(a,r,l,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[s,a]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(s,a,5.5,0,Math.PI*2),n.fill();const i=o(new Re(e),!0,!0);return i.repeat.set(2,1),i}function Oc(o,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),o(new Re(e),!0,!1)}function kv(o,t,e="台14甲"){const n=document.createElement("canvas");n.width=256,n.height=384;const i=n.getContext("2d");i.fillStyle="#eef1ee",i.fillRect(0,0,256,384),i.strokeStyle="#1d6b45",i.lineWidth=14,i.strokeRect(10,10,236,364);const s=e.startsWith("投");i.fillStyle=s?"#2a7b4f":"#1b5da3",i.beginPath(),i.moveTo(56,44),i.lineTo(200,44),i.lineTo(212,74),i.quadraticCurveTo(212,165,128,196),i.quadraticCurveTo(44,165,44,74),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=5,i.stroke();const a=e.slice(0,1),r=e.slice(1).replace("線","");return i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 32px "Noto Sans TC", sans-serif',i.fillText(a,128,86),i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(r,128,142),i.fillStyle="#1a2024",i.font='700 78px "Barlow Semi Condensed", sans-serif',i.fillText(`${t}K`,128,286),i.fillStyle="#4e5b61",i.font='600 24px "Noto Sans TC", sans-serif',i.fillText("中央山脈公路",128,342),o(new Re(n),!0,!1)}function zv(o){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#f2b818",e.fillRect(0,0,256,256),e.strokeStyle="#181a1c",e.lineWidth=10,e.strokeRect(8,8,240,240),e.fillStyle="#16181a";for(let n=32;n<240;n+=64)e.beginPath(),e.moveTo(128,n),e.lineTo(232,n+54),e.lineTo(232,n+82),e.lineTo(128,n+28),e.lineTo(24,n+82),e.lineTo(24,n+54),e.closePath(),e.fill();return o(new Re(t),!0,!1)}function Ov(o,t,e,n,i,s){const l=document.createElement("canvas");l.width=1024,l.height=288;const c=l.getContext("2d");c.fillStyle="#146441",c.fillRect(0,0,1024,288),c.strokeStyle="#f2f6f3",c.lineWidth=10,c.strokeRect(10,10,1004,268),c.fillStyle="rgba(255, 255, 255, 0.42)",c.fillRect(1024*.5-2,74,4,190),c.fillStyle="rgba(10, 38, 24, 0.48)",c.fillRect(15,15,994,56),c.fillStyle="#f7d874",c.textAlign="center",c.textBaseline="middle",c.font='700 32px "Noto Sans TC", sans-serif',c.fillText(`前方岔路 · ${t}`,1024*.5,44);const u=(h,p,f,g)=>{c.fillStyle=f.startsWith("投")?"#26784b":"#1b5da3",c.strokeStyle="#ffffff",c.lineWidth=4,c.beginPath(),c.roundRect(h-196,102,136,62,14),c.fill(),c.stroke(),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle",c.font='700 34px "Noto Sans TC", sans-serif',c.fillText(f,h-128,135),c.textAlign="left",c.font='700 52px "Noto Sans TC", sans-serif',c.fillText(g,h-42,136),c.fillStyle="#ffffff",c.textAlign="center",c.font='700 56px "Noto Sans TC", sans-serif',c.fillText(p,h,224)};return u(1024*.25,"↖ 左線",e,n),u(1024*.75,"右線 ↗",i,s),o(new Re(l),!0,!1)}function Bv(o,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),o(new Re(e),!0,!1)}function Gv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const s of i){const a=n.createRadialGradient(s.x,s.y,s.r*.1,s.x,s.y,s.r);a.addColorStop(0,`rgba(255, 255, 255, ${s.a})`),a.addColorStop(.55,`rgba(250, 252, 255, ${s.a*.55})`),a.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=a,n.fillRect(0,0,256,256)}return o(new Re(e),!0,!1)}function Hv(o){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),o(new Re(e),!0,!1)}function Wv(o){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),s=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return s.addColorStop(0,"rgba(255, 248, 228, 0.95)"),s.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),s.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),s.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=s,i.fillRect(0,0,256,512),i.restore(),o(new Re(n),!0,!1)}function Vv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);let i=8821;const s=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<22;a++){const r=s()*Math.PI*2,l=s()*58,c=128+Math.cos(r)*l*1.25,u=128+Math.sin(r)*l*.68,h=34+s()*56,p=.09+s()*.14,f=n.createRadialGradient(c,u,h*.08,c,u,h);f.addColorStop(0,`rgba(242, 248, 252, ${p})`),f.addColorStop(.5,`rgba(226, 236, 244, ${p*.48})`),f.addColorStop(1,"rgba(220, 232, 240, 0)"),n.fillStyle=f,n.fillRect(0,0,256,256)}return o(new Re(e),!0,!1)}function Xv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#5c625c",n.fillRect(0,0,256,256);for(let i=0;i<600;i++){const s=i*73%256,a=i*137%256,r=72+i*29%44;n.fillStyle=`rgba(${r}, ${r+5}, ${r-2}, 0.25)`,n.fillRect(s,a,6,6)}n.fillStyle="rgba(54, 72, 48, 0.34)";for(let i=0;i<2;i++)for(let s=0;s<2;s++)n.fillRect(s*128+16,i*128+16,96,26);n.fillStyle="#9aa09a";for(let i=0;i<=2;i++){const s=i*128;n.fillRect(s-12,0,24,256),n.fillRect(0,s-12,256,24)}n.strokeStyle="rgba(28, 32, 30, 0.42)",n.lineWidth=3;for(let i=0;i<2;i++)for(let s=0;s<2;s++)n.strokeRect(s*128+13,i*128+13,102,102),n.fillStyle="#2d3330",n.beginPath(),n.arc(s*128+64,i*128+86,5.5,0,Math.PI*2),n.fill();return o(new Re(e),!0,!0)}function qv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256),n.strokeStyle="#9aa5ad",n.lineWidth=4.2;const i=32;for(let s=-256;s<=256*2;s+=i)n.beginPath(),n.moveTo(s,0),n.lineTo(s+256,256),n.stroke(),n.beginPath(),n.moveTo(s,256),n.lineTo(s+256,0),n.stroke();n.strokeStyle="#6c7780",n.lineWidth=7;for(const s of[64,192])n.beginPath(),n.moveTo(0,s),n.lineTo(256,s),n.stroke();return o(new Re(e),!0,!0)}function Yv(o){const t=document.createElement("canvas");t.width=512,t.height=384;const e=t.getContext("2d");e.fillStyle="#e8a825",e.fillRect(0,0,512,384),e.strokeStyle="#14181b",e.lineWidth=18,e.strokeRect(20,20,472,344),e.save(),e.translate(256,86),e.strokeStyle="#14181b",e.lineWidth=7,e.lineCap="round";for(let n=0;n<3;n++)e.save(),e.rotate(n*Math.PI/3),e.beginPath(),e.moveTo(0,-32),e.lineTo(0,32),e.stroke(),e.restore();return e.restore(),e.fillStyle="#14181b",e.textAlign="center",e.textBaseline="middle",e.font='800 58px "Noto Sans TC", sans-serif',e.fillText("加掛雪鏈路段",256,194),e.font='700 40px "Noto Sans TC", sans-serif',e.fillText("路面結冰 · 請減速慢行",256,276),o(new Re(t),!0,!1)}function $v(o,t,e){const n=document.createElement("canvas");n.width=768,n.height=256;const i=n.getContext("2d");return i.fillStyle="#242c2a",i.fillRect(0,0,768,256),i.strokeStyle="#d4a345",i.lineWidth=10,i.strokeRect(14,14,740,228),i.strokeStyle="#e8a825",i.lineWidth=5,i.beginPath(),i.moveTo(294,58),i.lineTo(340,34),i.lineTo(384,56),i.lineTo(426,28),i.lineTo(474,58),i.stroke(),i.fillStyle="#f2f4f2",i.textAlign="center",i.textBaseline="middle",i.font='700 58px "Noto Sans TC", sans-serif',i.fillText(t,384,122),i.fillStyle="#f5c242",i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(`海拔 ${e} M · 台14甲線`,384,192),o(new Re(n),!0,!1)}function Zv(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=192;const i=n.getContext("2d");return i.fillStyle="#4b3626",i.fillRect(0,0,512,192),i.strokeStyle="#a8845d",i.lineWidth=10,i.strokeRect(10,10,492,172),i.fillStyle="#f6efe4",i.textAlign="center",i.textBaseline="middle",i.font='700 56px "Noto Sans TC", sans-serif',i.fillText(t,256,82),i.fillStyle="#e8c488",i.font='600 34px "Barlow Semi Condensed", sans-serif',i.fillText(`ELEV. ${e} M`,256,140),o(new Re(n),!0,!1)}function Jv(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=320;const i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,320);return s.addColorStop(0,"#1e3346"),s.addColorStop(1,"#142028"),i.fillStyle=s,i.fillRect(0,0,512,320),i.strokeStyle="#a8b4ba",i.lineWidth=8,i.strokeRect(12,12,488,296),i.strokeStyle="#e8a825",i.lineWidth=4,i.beginPath(),i.moveTo(42,200),i.lineTo(135,138),i.lineTo(198,168),i.lineTo(278,92),i.lineTo(356,152),i.lineTo(418,124),i.lineTo(470,200),i.stroke(),i.fillStyle="#f2f4f2",i.textAlign="left",i.font='700 38px "Noto Sans TC", sans-serif',i.fillText(t,38,62),i.fillStyle="#a8b4ba",i.font='600 24px "Barlow Semi Condensed", sans-serif',i.fillText(`中央山脈展望 · 海拔 ${e} M`,38,256),i.fillStyle="#f5c242",i.font='500 20px "Noto Sans TC", sans-serif',i.fillText("合歡主峰 / 奇萊北峰 / 雲海稜線",38,286),o(new Re(n),!0,!1)}const Bc=["#e8ecef","#48525c","#1f364d","#8c2c2c","#2a4a3a","#a89f91","#22262b"];function Kv(o,t,e){const n=new de,i=new de;n.add(i);const s=[],a=[],r=[],l=R=>(s.push(R),R),c=R=>(a.push(R),R),u=c(new zt({color:"#1b1e21",roughness:.88,metalness:.08})),h=c(new zt({color:"#b4bcc2",roughness:.35,metalness:.72})),p=c(new zt({color:"#18242c",roughness:.14,metalness:.75})),f=c(new zt({color:"#24292e",roughness:.7,metalness:.25})),g=c(new zt({color:"#fff8e8",emissive:"#ffebb8",emissiveIntensity:.35,roughness:.18})),x=c(new zt({color:"#6b1212",emissive:"#ff1f1f",emissiveIntensity:.25,roughness:.28})),m=c(new Ko({map:e.lightGlow,color:"#fff2cc",transparent:!0,opacity:0,depthWrite:!1,blending:cs})),d=c(new Ko({map:e.lightGlow,color:"#ff2b2b",transparent:!0,opacity:0,depthWrite:!1,blending:cs})),y=(R,_,w,T,N)=>{const k=new de;k.position.set(R,_,w);const W=l(new Se(T,T,N,12));W.rotateZ(Math.PI*.5);const O=new ct(W,u),H=l(new Se(T*.54,T*.54,N+.02,8));H.rotateZ(Math.PI*.5);const nt=new ct(H,h);k.add(O,nt),n.add(k),r.push(k)},M=(R,_,w,T,N,k,W)=>{const O=l(new bt(k,W,.08)),H=l(new bt(k*1.15,W*.9,.08));for(const nt of[-1,1]){const V=new ct(O,g);V.position.set(nt*R,_,w),i.add(V);const it=new Ns(m);it.position.set(nt*R,_,w-.14),it.scale.set(1.5,1.5,1),i.add(it);const j=new ct(H,x);j.position.set(nt*R,T,N),i.add(j);const Z=new Ns(d);Z.position.set(nt*R,T,N+.14),Z.scale.set(1,1,1),i.add(Z)}};let v=.95,b=2.25,S=.34;if(o==="truck"){v=.88,b=2.15,S=.32;const R=c(new zt({color:"#1b64c4",roughness:.34,metalness:.32})),_=c(new zt({color:"#2c5ca0",roughness:.48,metalness:.42})),w=c(new zt({color:"#d67e28",roughness:.78})),T=c(new zt({color:"#78a852",roughness:.86})),N=c(new zt({color:"#2b5848",roughness:.82})),k=new ct(l(new bt(1.62,1.38,1.35)),R);k.position.set(0,1.02,-1.25),k.castShadow=!0,i.add(k);const W=new ct(l(new bt(1.48,.56,.08)),p);W.position.set(0,1.34,-1.91),W.rotation.x=.14,i.add(W);for(const V of[-1,1]){const it=new ct(l(new bt(.06,.46,.78)),p);it.position.set(V*.8,1.34,-1.28),i.add(it)}const O=new ct(l(new bt(1.68,.22,2.55)),f);O.position.set(0,.66,.68),i.add(O);const H=new ct(l(new bt(1.68,.42,2.52)),_);H.position.set(0,.92,.68),H.castShadow=!0,i.add(H);const nt=new ct(l(new bt(1.58,1.05,.08)),f);if(nt.position.set(0,1.48,-.52),i.add(nt),t%2===0)for(let V=0;V<2;V++)for(let it=-1;it<=1;it+=2){const j=new ct(l(new bt(.68,.52,.85)),w);j.position.set(it*.38,1.28,.12+V*1.02),i.add(j);const Z=new ct(l(new sa(.28,0)),T);Z.scale.set(1.15,.7,1.25),Z.position.set(it*.38,1.56,.12+V*1.02),i.add(Z)}else{const V=new ct(l(new bt(1.52,.88,2.25)),N);V.position.set(0,1.42,.68),i.add(V)}y(-.76,S,-1.22,S,.22),y(.76,S,-1.22,S,.22),y(-.76,S,1.18,S,.24),y(.76,S,1.18,S,.24),M(.58,.72,-1.94,.66,1.96,.26,.16)}else if(o==="moto"){v=.5,b=1.15,S=.32;const R=c(new zt({color:t%2===0?"#c93b2b":"#2c689c",roughness:.26,metalness:.58})),_=c(new zt({color:"#242a30",roughness:.75})),w=c(new zt({color:"#e8ecef",roughness:.22,metalness:.3})),T=new ct(l(new bt(.46,.52,1.55)),R);T.position.set(0,.68,0),T.castShadow=!0,i.add(T);const N=new ct(l(new bt(.44,.42,.48)),R);N.position.set(0,.92,-.64),N.rotation.x=.45,i.add(N);const k=new ct(l(new bt(.46,.66,.34)),_);k.position.set(0,1.24,.08),k.rotation.x=-.35,i.add(k);const W=new ct(l(new Li(.18,10,8)),w);W.position.set(0,1.62,-.06),i.add(W),y(0,S,-.74,S,.14),y(0,S,.72,S,.18);const O=new ct(l(new bt(.24,.14,.08)),g);O.position.set(0,.88,-.9),i.add(O);const H=new Ns(m);H.position.set(0,.88,-1.04),H.scale.set(1.4,1.4,1),i.add(H);const nt=new ct(l(new bt(.22,.1,.08)),x);nt.position.set(0,.84,.84),i.add(nt);const V=new Ns(d);V.position.set(0,.84,.94),V.scale.set(.85,.85,1),i.add(V)}else if(o==="bus"){v=1.22,b=4.55,S=.46;const R=c(new zt({color:"#ecefed",roughness:.32,metalness:.25})),_=c(new zt({color:t%2===0?"#1d6b52":"#d48224",roughness:.35,metalness:.35})),w=new ct(l(new bt(2.38,1.32,8.8)),R);w.position.set(0,1.18,0),w.castShadow=!0,i.add(w);const T=new ct(l(new bt(2.41,.32,8.82)),_);T.position.set(0,1.45,0),i.add(T);const N=new ct(l(new bt(2.34,1.15,8.58)),p);N.position.set(0,2.38,0),i.add(N);const k=new ct(l(new bt(2.34,.26,8.7)),R);k.position.set(0,3.04,0),i.add(k);const W=new ct(l(new bt(1.5,.28,2.6)),R);W.position.set(0,3.24,-.4),i.add(W),y(-1.12,S,-2.85,S,.3),y(1.12,S,-2.85,S,.3),y(-1.12,S,2.65,S,.34),y(1.12,S,2.65,S,.34),M(.88,.88,-4.42,1.05,4.42,.34,.2)}else{v=.94,b=2.22,S=.34;const R=Bc[Math.abs(t)%Bc.length],_=c(new zt({color:R,roughness:.26,metalness:.48})),w=new ct(l(new bt(1.84,.64,4.35)),_);w.position.set(0,.66,0),w.castShadow=!0,i.add(w);const T=t%3===0,N=T?2.48:2.02,k=T?.62:.52,W=new ct(l(new bt(1.58,k,N)),p);W.position.set(0,1+k*.42,T?.36:.16),i.add(W);const O=new ct(l(new bt(1.54,.08,N-.12)),_);O.position.set(0,1+k*.92,T?.36:.16),i.add(O);const H=new ct(l(new bt(1.86,.22,.2)),f);H.position.set(0,.42,-2.14),i.add(H),y(-.88,S,-1.32,S,.24),y(.88,S,-1.32,S,.24),y(-.88,S,1.32,S,.24),y(.88,S,1.32,S,.24),M(.68,.76,-2.18,.82,2.18,.34,.14)}return{kind:o,root:n,bodyGroup:i,wheels:r,halfWidth:v,halfLength:b,wheelRadius:S,setLights:(R,_,w)=>{g.emissiveIntensity=R?2.8+w*1.4:.28,m.opacity=R?.52+w*.38:0,x.emissiveIntensity=_?3.8:R?1.35:.22,d.opacity=_?.58+w*.26:R?.22+w*.24:0},dispose:()=>{for(const R of s)R.dispose();for(const R of a)R.dispose()}}}const Gc={off:0,light:6,medium:12,busy:20};class jv{root=new de;textures;density;agents=[];nextAgentId=1;spawnCooldown=0;tmpSample={edgeId:0,s:0,position:new F,tangent:new F,right:new F,up:new F,heading:0,curvature:0,grade:0,altitudeMeters:2500,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,snowShedFactor:0,snowShedCliffSide:0,snowShedPillarSpacing:5.6,turnoutExtraLeft:0,turnoutExtraRight:0,uFactor:0,halfWidth:3.7};tmpEuler=new gn(0,0,0,"YXZ");constructor(t,e="medium"){this.textures=t,this.density=e}setDensity(t){this.density=t;const e=Gc[t];for(;this.agents.length>e;){const n=this.agents.pop();this.root.remove(n.rig.root),n.rig.dispose()}}clearAll(){for(const t of this.agents)this.root.remove(t.rig.root),t.rig.dispose();this.agents=[]}getAgents(){return this.agents}pickVehicleProfile(t){const e=(t*2654435761>>>0)/4294967296;return e<.44?{kind:"sedan",speedKmh:52+t%16}:e<.72?{kind:"truck",speedKmh:40+t%12}:e<.88?{kind:"moto",speedKmh:58+t%16}:{kind:"bus",speedKmh:38+t%10}}spawnTrafficAgent(t,e,n,i,s){let r=t.getEdge(e).id,l;if(s){const x=i===1?75+Math.random()*340:120+Math.random()*380;l=n+x}else i===1?l=Math.random()<.82?n+230+Math.random()*190:n-(120+Math.random()*80):l=n+260+Math.random()*200;const c=t.getEdge(r);if(l>c.length-12){const x=t.getJunction(c.endJunctionId);if(x&&x.expanded){const m=Math.random()<.5?x.leftEdgeId:x.rightEdgeId;if(m!==null)l=Math.max(20,l-c.length),r=m;else return}else return}else if(l<c.minS+10)return;if(r===e&&Math.abs(l-n)<42)return;for(let x=0;x<this.agents.length;x++){const m=this.agents[x];if(m.edgeId===r&&m.direction===i&&Math.abs(m.roadS-l)<38)return}const u=this.nextAgentId++,h=this.pickVehicleProfile(u),p=Kv(h.kind,u,this.textures),f=h.speedKmh/3.6,g={id:u,kind:h.kind,edgeId:r,roadS:l,direction:i,lateralOffset:i===1?Yn:-Yn,baseSpeedMs:f,speedMs:f,wheelSpin:0,bodyRoll:0,braking:!1,position:new F,halfWidth:p.halfWidth,halfLength:p.halfLength,rig:p};this.syncAgentTransform(t,g,!1,0),this.root.add(p.root),this.agents.push(g)}update(t,e,n,i,s,a,r){const l=Math.min(t,.05),c=Gc[this.density];if(c!==0){if(this.spawnCooldown-=l,this.agents.length<c&&this.spawnCooldown<=0){const u=this.agents.length===0,h=u?Math.min(c,8):1;for(let p=0;p<h;p++){const f=(this.nextAgentId+p)%2===0?-1:1;this.spawnTrafficAgent(e,n,i,f,u)}this.spawnCooldown=.55}for(let u=this.agents.length-1;u>=0;u--){const h=this.agents[u],p=e.getEdge(h.edgeId);p.sample(h.roadS,this.tmpSample);const f=st(h.roadS+h.direction*26,p.minS,p.length),g=Math.abs(p.sample(f).curvature),x=Math.max(Math.abs(this.tmpSample.curvature),g);let m=Math.min(h.baseSpeedMs,112/(1+x*46)/3.6);for(let S=0;S<this.agents.length;S++){if(u===S)continue;const E=this.agents[S];if(E.edgeId!==h.edgeId||E.direction!==h.direction)continue;const R=(E.roadS-h.roadS)*h.direction,_=h.halfLength+E.halfLength+16;if(R>0&&R<_+24){const w=Math.max(0,E.speedMs-(R<_?4.5:.8));w<m&&(m=w)}}if(h.edgeId===n&&h.direction===1){const S=i-h.roadS;S>0&&S<h.halfLength+24&&(m=Math.min(m,S<h.halfLength+12?2.5:10))}const d=h.speedMs,y=m>h.speedMs?4.2:9.5;h.speedMs=Nt(h.speedMs,m,1-Math.exp(-y*l)),h.braking=m<d-.8||(h.speedMs-d)/l<-1.4,h.roadS+=h.direction*h.speedMs*l,h.wheelSpin+=h.speedMs/h.rig.wheelRadius*l;const M=this.tmpSample.curvature*h.direction,v=h.kind==="moto"?st(-M*h.speedMs*h.speedMs*.055,-.4,.4):st(M*h.speedMs*h.speedMs*.012,-.075,.075);h.bodyRoll=Nt(h.bodyRoll,v,1-Math.exp(-6.5*l));let b=!1;if(h.direction===1&&h.roadS>=p.length){const S=e.getJunction(p.endJunctionId);if(S&&S.expanded){const E=(h.id%2===0?S.leftEdgeId:S.rightEdgeId)??S.leftEdgeId??S.rightEdgeId;E!==null?(h.roadS-=p.length,h.edgeId=E):b=!0}else b=!0}else if(h.direction===-1&&h.roadS<p.minS)if(p.startJunctionId!==null){const S=e.getJunction(p.startJunctionId);if(S&&S.parentEdgeId!==null){const E=e.getEdge(S.parentEdgeId);h.edgeId=E.id,h.roadS=E.length+(h.roadS-p.minS)}else b=!0}else b=!0;b||(this.syncAgentTransform(e,h,a,r),h.position.distanceToSquared(s)>540*540&&(b=!0)),b&&(this.root.remove(h.rig.root),h.rig.dispose(),this.agents.splice(u,1))}}}syncAgentTransform(t,e,n,i){const s=t.sample(e.edgeId,e.roadS,this.tmpSample);e.position.copy(s.position).addScaledVector(s.right,e.lateralOffset).addScaledVector(s.up,.05),e.rig.root.position.copy(e.position);const a=e.direction===1?s.heading:s.heading+Math.PI,r=Math.atan(s.grade*e.direction),l=s.bankAngle*e.direction;this.tmpEuler.set(r,-a,l,"YXZ"),e.rig.root.quaternion.setFromEuler(this.tmpEuler),e.rig.bodyGroup.rotation.z=e.bodyRoll;for(let u=0;u<e.rig.wheels.length;u++)e.rig.wheels[u].rotation.x=-e.wheelSpin;const c=s.tunnelFactor>.1||s.portalDist>-20&&s.portalDist<0;e.rig.setLights(n||c,e.braking,Math.max(i,c?.9:0))}findLeadVehicle(t,e,n=56){let i=null,s=n;for(let a=0;a<this.agents.length;a++){const r=this.agents[a];if(r.edgeId!==t||r.direction!==1)continue;const l=r.roadS-e-r.halfLength;l>-1.5&&l<s&&(s=l,i=r)}return i?{agent:i,gapMeters:Math.max(0,s)}:null}isLeftLaneClearForOvertake(t,e,n=24,i=155){for(let s=0;s<this.agents.length;s++){const a=this.agents[s];if(a.edgeId!==t)continue;const r=a.roadS-e;if(a.direction===-1&&r>-n&&r<i)return!1}return!0}checkPlayerGraze(t,e,n,i){for(let s=0;s<this.agents.length;s++){const a=this.agents[s],r=t.x-a.position.x,l=t.y-a.position.y,c=t.z-a.position.z;if(Math.abs(l)>3.5)continue;const u=r*r+c*c,h=Math.max(n+a.halfWidth,(i+a.halfLength)*.56);if(u<h*h)return{hit:!0,pushLatSign:r*e.x+c*e.z>=0?1:-1,otherSpeedMs:a.speedMs,sameDir:a.direction===1}}return null}dispose(){this.clearAll()}}function Hc(){const o={uTime:{value:0},uColor:{value:new q("#c8d8e2")},uShadowColor:{value:new q("#6a7e8e")},uSunDir:{value:new F(.4,.5,-.6)},uOpacity:{value:.45},uFogColor:{value:new q("#8ea4b4")},uFogDensity:{value:.0012}};return{material:new on({transparent:!0,depthWrite:!1,side:ze,uniforms:o,vertexShader:`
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
      uniform float uOpacity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSeed;

      ${In}

      void main() {
        vec2 centered = vUv * 2.0 - 1.0;
        float radial = length(vec2(centered.x * 0.92, centered.y * 1.15));
        float softMask = smoothstep(1.0, 0.14, radial);
        if (softMask < 0.01) discard;

        // Smooth deterministic drift anchored to static per-instance vSeed (ZERO flicker!)
        vec2 driftUv = vUv * vec2(2.4, 2.0) + vec2(uTime * (0.032 + vSeed * 0.022), -uTime * 0.020) + vec2(vSeed * 19.3, vSeed * 7.1);
        float n1 = wVNoise(driftUv);
        float n2 = wVNoise(driftUv * 2.1 - vec2(uTime * 0.04, uTime * 0.015));
        float cloudShape = smoothstep(0.24, 0.78, n1 * 0.65 + n2 * 0.35);

        float camDist = length(vWorldPos - cameraPosition);
        float nearFade = smoothstep(10.0, 34.0, camDist);
        float farFade = 1.0 - smoothstep(420.0, 980.0, camDist);

        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        float forwardMie = pow(max(dot(viewDir, normalize(uSunDir)), 0.0), 4.0) * 0.22;
        float topLit = smoothstep(0.08, 0.92, vUv.y * 0.65 + n1 * 0.42);
        vec3 col = mix(uShadowColor, uColor, topLit) + uColor * forwardMie;

        float fogAmt = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist * 0.55);
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.85));

        float alpha = softMask * cloudShape * nearFade * farFade * uOpacity;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}function Qv(){const o={uTime:{value:0},uWorldOffset:{value:new Bt},uSunDir:{value:new F(.4,.5,-.6)},uTopColor:{value:new q("#f7f4ee")},uShadowColor:{value:new q("#7f95ad")},uFogColor:{value:new q("#b6cce0")},uOpacity:{value:.9}};return{material:new on({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
      uniform float uTime;
      uniform vec2 uWorldOffset;
      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vDist;
      varying float vBillow;

      ${In}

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

      ${In}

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
    `}),uniforms:o}}class t1{root=new de;tectonic;material;rings=[];innerClearRadius=520;constructor(t,e,n=580){this.tectonic=t,this.material=e,this.innerClearRadius=n,this.initRings()}setTectonicField(t){this.tectonic=t;for(const e of this.rings)e.snapX=Number.NaN,e.snapZ=Number.NaN}setInnerClearRadius(t){Math.abs(t-this.innerClearRadius)<10||(this.innerClearRadius=t,this.disposeRings(),this.initRings())}initRings(){const e=[{gridCells:88,cellSize:52,holeHalfCells:Math.max(8,Math.floor((this.innerClearRadius-75)/52)),overlapSinkMeters:3.4},{gridCells:88,cellSize:110,holeHalfCells:20,overlapSinkMeters:5.5},{gridCells:84,cellSize:206,holeHalfCells:22,overlapSinkMeters:9}];for(let n=0;n<e.length;n++){const i=e[n],s=this.createRing(i.gridCells,i.cellSize,i.holeHalfCells,i.overlapSinkMeters,n);this.rings.push(s),this.root.add(s.mesh)}}createRing(t,e,n,i,s){const a=t+1,r=a*a,l=new Float32Array(r*3),c=new Float32Array(r*3),u=new Float32Array(r*3),h=new Float32Array(r*3),p=[],f=t/2,g=f-n,x=f+n;for(let y=0;y<t;y++){const M=y*a,v=(y+1)*a;for(let b=0;b<t;b++){if(b>=g&&b<x&&y>=g&&y<x)continue;const S=M+b,E=M+b+1,R=v+b,_=v+b+1;p.push(S,R,E,E,R,_)}}const m=new ke;m.setAttribute("position",new ce(l,3)),m.setAttribute("normal",new ce(c,3)),m.setAttribute("aBiome",new ce(u,3)),m.setAttribute("aOcc",new ce(h,3)),m.setIndex(p);const d=new ct(m,this.material);return d.frustumCulled=!1,d.receiveShadow=!1,d.castShadow=!1,d.renderOrder=-s,{gridCells:t,cellSize:e,holeHalfCells:n,overlapSinkMeters:i,snapX:Number.NaN,snapZ:Number.NaN,mesh:d,geometry:m,positions:l,normals:c,biomeData:u,occData:h}}update(t,e=!1){for(let n=0;n<this.rings.length;n++){const i=this.rings[n],s=i.cellSize*2,a=Math.round(t.x/s)*s,r=Math.round(t.z/s)*s;if((a!==i.snapX||r!==i.snapZ)&&(this.rebuildRing(i,a,r),!e))return}}rebuildRing(t,e,n){t.snapX=e,t.snapZ=n;const i=t.gridCells+1,s=t.gridCells/2,a=s*t.cellSize,r=s-t.holeHalfCells,l=s+t.holeHalfCells,c=t.holeHalfCells*t.cellSize,u=t.positions,h=t.normals,p=t.biomeData,f=t.occData,g=new Float32Array(i*i);for(let m=0;m<i;m++){const d=n-a+m*t.cellSize,y=m*i,M=m>r&&m<l;for(let v=0;v<i;v++){const b=y+v,S=e-a+v*t.cellSize;if(v>r&&v<l&&M){u[b*3]=S,u[b*3+1]=-200,u[b*3+2]=d;continue}const R=this.tectonic.sampleFast(S,d);let _=R.y;const w=Math.max(Math.abs(S-e),Math.abs(d-n)),T=1-Vt(c,c+t.cellSize*2.5,w);_-=T*t.overlapSinkMeters,((v===r||v===l)&&m>=r&&m<=l||(m===r||m===l)&&v>=r&&v<=l)&&(_-=t.overlapSinkMeters*1.8),g[b]=_,u[b*3]=S,u[b*3+1]=_,u[b*3+2]=d;const k=dn+R.y;p[b*3]=st((k-2400)/580,0,1.2),p[b*3+1]=R.alpineGrassFactor,p[b*3+2]=R.screeMask}}const x=t.cellSize*2;for(let m=0;m<i;m++){const d=m*i,y=Math.max(0,m-1),M=Math.min(i-1,m+1);for(let v=0;v<i;v++){const b=d+v;if(v>r&&v<l&&m>r&&m<l){h[b*3]=0,h[b*3+1]=1,h[b*3+2]=0;continue}const S=Math.max(0,v-1),E=Math.min(i-1,v+1),R=S>r&&S<l&&m>r&&m<l?g[b]:g[d+S],_=E>r&&E<l&&m>r&&m<l?g[b]:g[d+E],w=v>r&&v<l&&y>r&&y<l?g[b]:g[y*i+v],T=v>r&&v<l&&M>r&&M<l?g[b]:g[M*i+v],N=(_-R)/x,k=(T-w)/x,W=1/Math.sqrt(N*N+1+k*k);h[b*3]=-N*W,h[b*3+1]=W,h[b*3+2]=-k*W;const O=g[b];let H=0,nt=0,V=0,it=0;for(let Z=1;Z<=6;Z++){const at=Z*t.cellSize;if(v+Z<i&&!(v+Z>r&&v+Z<l&&m>r&&m<l)){const _t=(g[d+v+Z]-O)/at;_t>H&&(H=_t)}if(v-Z>=0&&!(v-Z>r&&v-Z<l&&m>r&&m<l)){const _t=(g[d+v-Z]-O)/at;_t>nt&&(nt=_t)}if(m+Z<i&&!(v>r&&v<l&&m+Z>r&&m+Z<l)){const _t=(g[(m+Z)*i+v]-O)/at;_t>it&&(it=_t)}if(m-Z>=0&&!(v>r&&v<l&&m-Z>r&&m-Z<l)){const _t=(g[(m-Z)*i+v]-O)/at;_t>V&&(V=_t)}}const j=st(1-(H+nt+V+it)*.22,.36,1);f[b*3]=j,f[b*3+1]=st(H,0,1.8),f[b*3+2]=st(nt,0,1.8)}}t.geometry.attributes.position.needsUpdate=!0,t.geometry.attributes.normal.needsUpdate=!0,t.geometry.attributes.aBiome.needsUpdate=!0,t.geometry.attributes.aOcc.needsUpdate=!0}disposeRings(){for(const t of this.rings)this.root.remove(t.mesh),t.geometry.dispose();this.rings=[]}dispose(){this.disposeRings()}}const Ws=80,Wc=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class e1{key;edgeId;chunkIndex;sStart;sEnd;centerPos;group=new de;ownedGeometries=[];ownedMaterials=[];snowChainSigns=[];constructor(t,e,n,i,s,a=!0){this.edgeId=t.id,this.chunkIndex=e,this.key=`${t.id}:${e}`,this.sStart=Math.max(t.minS,e*Ws),this.sEnd=Math.min(t.length,(e+1)*Ws);const r=t.sample((this.sStart+this.sEnd)*.5);this.centerPos=r.position.clone(),!(this.sEnd-this.sStart<1)&&(this.buildRoadRibbon(t,n),this.buildTurnoutAprons(t,n),this.buildTunnels(t,n,i),this.buildSnowSheds(t,n,i,a),this.buildSlopeProtections(t,n,s),this.buildBarriersAndBridges(t,n,i),this.buildTaiwanRoadProps(t,n,i),this.buildLandmarks(t,n,i))}setSnowSignsVisible(t){for(let e=0;e<this.snowChainSigns.length;e++)this.snowChainSigns[e].visible=t}getOpenIntervals(t,e=-1e9,n=.6){const i=Math.max(this.sStart,e);if(this.sEnd-i<1.2)return[];let s=[[i,this.sEnd]];const a=[...t.tunnels,...t.snowSheds];for(const r of a){const l=r.sEnter-n,c=r.sExit+n;if(c<=i||l>=this.sEnd)continue;const u=[];for(const[h,p]of s)c<=h||l>=p?u.push([h,p]):(h<l&&u.push([h,l]),c<p&&u.push([c,p]));s=u}return s.filter(([r,l])=>l-r>=1.4)}buildRoadRibbon(t,e){const n=this.sEnd-this.sStart,i=Math.max(6,Math.ceil(n/2)),s=4,a=(i+1)*s,r=new Float32Array(a*3),l=new Float32Array(a*2),c=new Float32Array(a),u=[],h=t.sample(this.sStart);for(let g=0;g<=i;g++){const x=Nt(this.sStart,this.sEnd,g/i);t.sample(x,h);const m=x/16,d=h.halfWidth,y=d+.65,M=t.branchSide==="right"&&x<38?(1-x/38)*.015:0,v=[-y,-d,d,y],b=[-.26+M,.05+M,.05+M,-.26+M],S=[0,.03,.97,1];for(let E=0;E<s;E++){const R=g*s+E,_=v[E],w=b[E];r[R*3]=h.position.x+h.right.x*_+h.up.x*w,r[R*3+1]=h.position.y+h.right.y*_+h.up.y*w,r[R*3+2]=h.position.z+h.right.z*_+h.up.z*w,l[R*2]=S[E],l[R*2+1]=m,c[R]=_}if(g<i){const E=g*s,R=(g+1)*s;for(let _=0;_<s-1;_++){const w=E+_,T=E+_+1,N=R+_,k=R+_+1;u.push(w,T,N,T,k,N)}}}const p=new ke;p.setAttribute("position",new ce(r,3)),p.setAttribute("uv",new ce(l,2)),p.setAttribute("aLaneLat",new ce(c,1)),p.setIndex(u),p.computeVertexNormals(),this.ownedGeometries.push(p);const f=new ct(p,e.roadMaterial);if(f.receiveShadow=!0,this.group.add(f),t.route.code==="台14甲"&&this.chunkIndex>=0&&this.chunkIndex%2===0){const g=this.sStart+Math.min(28,n*.5);g>42&&g<t.length-30&&t.sample(g).tunnelFactor<.1&&this.placeRoadStencil14A(t,g,e)}}buildTurnoutAprons(t,e){const n=t.sample(this.sStart);for(const i of t.turnouts){if(i.sEnd<this.sStart-1||i.sStart>this.sEnd+1)continue;const s=Math.max(this.sStart,i.sStart),a=Math.min(this.sEnd,i.sEnd);if(a-s<1)continue;const r=Math.max(4,Math.ceil((a-s)/2.2)),l=3,c=(r+1)*l,u=new Float32Array(c*3),h=new Float32Array(c*2),p=new Float32Array(c),f=[];for(let v=0;v<=r;v++){const b=Nt(s,a,v/r);t.sample(b,n);const S=i.side<0?n.turnoutExtraLeft:n.turnoutExtraRight,E=i.side*(n.halfWidth-.08),R=i.side*(n.halfWidth+Math.max(.08,S)),_=i.side*(n.halfWidth+Math.max(.08,S)+.55),w=i.side>0?[E,R,_]:[_,R,E],T=i.side>0?[.048,.048,-.26]:[-.26,.048,.048],N=i.side>0?[.16,.34,.38]:[.62,.66,.84],k=b/16;for(let W=0;W<l;W++){const O=v*l+W,H=w[W],nt=T[W];u[O*3]=n.position.x+n.right.x*H+n.up.x*nt,u[O*3+1]=n.position.y+n.right.y*H+n.up.y*nt,u[O*3+2]=n.position.z+n.right.z*H+n.up.z*nt,h[O*2]=N[W],h[O*2+1]=k,p[O]=H}if(v<r){const W=v*l,O=(v+1)*l;for(let H=0;H<l-1;H++){const nt=W+H,V=W+H+1,it=O+H,j=O+H+1;f.push(nt,V,it,V,j,it)}}}const g=new ke;g.setAttribute("position",new ce(u,3)),g.setAttribute("uv",new ce(h,2)),g.setAttribute("aLaneLat",new ce(p,1)),g.setIndex(f),g.computeVertexNormals(),this.ownedGeometries.push(g);const x=new ct(g,e.roadMaterial);x.receiveShadow=!0,this.group.add(x);const m=new bt(.14,.02,1.55);this.ownedGeometries.push(m);const d=[],y=new sn,M=new F(1,1,1);for(let v=Math.ceil(s/3.4)*3.4;v<=a-.5;v+=3.4){if(t.sample(v,n),(i.side<0?n.turnoutExtraLeft:n.turnoutExtraRight)<.25)continue;const S=v<i.sCoreStart||v>i.sCoreEnd,E=i.side*(n.halfWidth+.04),R=n.position.clone().addScaledVector(n.right,E).addScaledVector(n.up,.068),_=new ue().makeBasis(n.right,n.up,n.tangent.clone().negate());if(y.setFromRotationMatrix(_),S){const w=v<i.sCoreStart?-.22*i.side:.22*i.side;y.multiply(new sn().setFromAxisAngle(new F(0,1,0),w))}d.push(new ue().compose(R,y,M))}if(d.length>0){const v=new hn(m,e.turnoutGuideStripeMaterial,d.length);for(let b=0;b<d.length;b++)v.setMatrixAt(b,d[b]);v.instanceMatrix.needsUpdate=!0,this.group.add(v)}}}buildLandmarks(t,e,n){const i=new F(0,1,0);for(const s of t.landmarks){if(s.s<this.sStart||s.s>=this.sEnd)continue;const a=t.sample(s.s),r=a.halfWidth+s.turnoutExtraWidth+(s.kind==="alpine_lodge"?3.9:3.2),l=a.position.clone().addScaledVector(a.right,s.side*r),c=a.right.clone().multiplyScalar(-s.side);c.y=0,c.normalize();const u=c.clone().negate(),h=new F().crossVectors(i,u).normalize(),p=new de;p.position.set(l.x,a.position.y,l.z),p.quaternion.setFromRotationMatrix(new ue().makeBasis(h,i,c)),s.kind==="wuling_arch"?this.buildWulingArchModel(p,s,e,n):s.kind==="alpine_lodge"?this.buildAlpineLodgeModel(p,s,e,n):this.buildScenicOverlookModel(p,s,e,n),this.group.add(p)}}buildWulingArchModel(t,e,n,i){const s=new bt(12.2,3.6,5.4),a=new bt(11.6,.28,4.8),r=new bt(11.6,.88,.28),l=new bt(.28,.88,4.6),c=new bt(.76,4.6,.76),u=new bt(7.8,.82,.92),h=new bt(8.8,.34,2.05),p=new bt(4.9,1.56,.14),f=new Se(.08,.1,1.35,8),g=new bt(.28,.28,.28);this.ownedGeometries.push(s,a,r,l,c,u,h,p,f,g);const x=new ct(s,n.washedAggregateMaterial);x.position.set(0,-1.78,-.35),x.receiveShadow=!0;const m=new ct(a,n.cypressTimberMaterial);m.position.set(0,.12,-.35),m.receiveShadow=!0;const d=new ct(r,n.washedAggregateMaterial);d.position.set(0,.62,-2.65);const y=new ct(l,n.washedAggregateMaterial);y.position.set(-5.65,.62,-.35);const M=new ct(l,n.washedAggregateMaterial);M.position.set(5.65,.62,-.35);const v=new ct(c,n.washedAggregateMaterial);v.position.set(-3.1,2.48,-.2),v.castShadow=!0;const b=new ct(c,n.washedAggregateMaterial);b.position.set(3.1,2.48,-.2),b.castShadow=!0;const S=new ct(u,n.cypressTimberMaterial);S.position.set(0,4.55,-.2),S.castShadow=!0;const E=new ct(h,n.lodgeRoofMaterial);E.position.set(0,5.1,-.2),E.castShadow=!0;const R=i.getWulingArchPlaqueTexture(e.name,e.altitudeMeters),_=new zt({map:R,emissiveMap:R,emissive:new q("#ffe09c"),emissiveIntensity:.22,roughness:.44});this.ownedMaterials.push(_);const w=new ct(p,_);w.position.set(0,3.65,.26);const T=new ct(p,_);T.position.set(0,3.65,-.66),T.rotation.y=Math.PI;for(const N of[-4.6,4.6]){const k=new ct(f,n.overlookDarkMetalMaterial);k.position.set(N,.9,1.55);const W=new ct(g,n.lodgeWindowMaterial);W.position.set(N,1.65,1.55),t.add(k,W)}t.add(x,m,d,y,M,v,b,S,E,w,T)}buildAlpineLodgeModel(t,e,n,i){const s=new bt(10.8,3.8,6.8),a=new bt(10.4,.26,1.9),r=new bt(9.4,3.45,5.2),l=new bt(10.6,.26,3.85),c=new bt(1.15,2.2,.14),u=new bt(1.32,.96,.12),h=new bt(.18,2.65,.18),p=new bt(3.4,1.24,.12);this.ownedGeometries.push(s,a,r,l,c,u,h,p);const f=new ct(s,n.washedAggregateMaterial);f.position.set(0,-1.85,-.7);const g=new ct(a,n.cypressTimberMaterial);g.position.set(0,.14,2.05);const x=new ct(r,n.cypressTimberMaterial);x.position.set(0,1.82,-1.1),x.castShadow=!0,x.receiveShadow=!0;const m=new ct(l,n.lodgeRoofMaterial);m.rotation.x=.44,m.position.set(0,4.18,.55),m.castShadow=!0;const d=new ct(l,n.lodgeRoofMaterial);d.rotation.x=-.44,d.position.set(0,4.18,-2.75),d.castShadow=!0;const y=new ct(c,n.overlookDarkMetalMaterial);y.position.set(-1.6,1.25,1.54);for(const S of[.85,2.9]){const E=new ct(u,n.lodgeWindowMaterial);E.position.set(S,2.02,1.54);const R=new ct(u,n.lodgeWindowMaterial);R.position.set(S-2.4,2.02,-3.74),t.add(E,R)}for(const S of[-4.4,-.2,4.4]){const E=new ct(h,n.overlookDarkMetalMaterial);E.position.set(S,1.55,2.75),t.add(E)}const M=i.getLodgeSignTexture(e.name,e.altitudeMeters),v=new zt({map:M,emissiveMap:M,emissive:new q("#ffdca0"),emissiveIntensity:.16,roughness:.5});this.ownedMaterials.push(v);const b=new ct(p,v);b.position.set(1.4,3.32,1.62),t.add(f,g,x,m,d,y,b)}buildScenicOverlookModel(t,e,n,i){const s=new bt(10.6,.34,4.6),a=new Se(.28,.36,4.6,8),r=new bt(.14,1.05,.14),l=new bt(10.6,.12,.16),c=new bt(.16,.12,4.6),u=new Se(.05,.055,1.45,6),h=new bt(2.1,1.3,.08),p=new Se(.06,.11,1.25,8),f=new Se(.09,.075,.44,10);this.ownedGeometries.push(s,a,r,l,c,u,h,p,f);const g=new ct(s,n.cypressTimberMaterial);g.position.set(0,.05,-.35),g.receiveShadow=!0,g.castShadow=!0,t.add(g);for(const _ of[-4.4,0,4.4]){const w=new ct(a,n.washedAggregateMaterial);w.position.set(_,-2.35,-1.9),t.add(w)}for(let _=-5.1;_<=5.15;_+=2.55){const w=new ct(r,n.cypressTimberMaterial);w.position.set(_,.65,-2.55),t.add(w)}const x=new ct(l,n.cypressTimberMaterial);x.position.set(0,1.15,-2.55);const m=new ct(c,n.cypressTimberMaterial);m.position.set(-5.2,1.15,-.35);const d=new ct(c,n.cypressTimberMaterial);d.position.set(5.2,1.15,-.35);const y=i.getOverlookBoardTexture(e.name,e.altitudeMeters),M=new zt({map:y,roughness:.45});this.ownedMaterials.push(M);const v=new ct(u,n.overlookDarkMetalMaterial);v.position.set(-2.9,.85,-1.65);const b=new ct(u,n.overlookDarkMetalMaterial);b.position.set(-1.3,.85,-1.65);const S=new ct(h,M);S.position.set(-2.1,1.38,-1.62),S.rotation.x=-.36;const E=new ct(p,n.overlookDarkMetalMaterial);E.position.set(2.4,.78,-1.7);const R=new ct(f,n.overlookDarkMetalMaterial);R.rotation.x=Math.PI*.5,R.position.set(2.4,1.46,-1.78),t.add(x,m,d,v,b,S,E,R)}buildTunnels(t,e,n){const i=t.sample(this.sStart),s=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],a=12;for(let l=1;l<a;l++){const c=Math.PI-l/a*Math.PI;s.push({u:Math.cos(c)*4.35,y:2.55+Math.sin(c)*3.45})}s.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const r=s.map(l=>{const c=Math.max(0,l.y-2.55),u=Math.hypot(l.u,c)||1;return{u:l.u+l.u/u*.62,y:l.y<=0?-.55:l.y+c/u*.62}});for(const l of t.tunnels){if(l.sExit<this.sStart-2||l.sEnter>this.sEnd+2)continue;const c=Math.max(this.sStart,l.sEnter-.6),u=Math.min(this.sEnd,l.sExit+.6);if(u-c>=1){const h=Math.max(4,Math.ceil((u-c)/3.2));this.buildRangeExtrudedRibbon(t,c,u,h,0,s,e.tunnelLinerMaterial,.085),this.buildRangeExtrudedRibbon(t,c,u,h,0,r,e.tunnelLightFixtureMaterial,.06);for(const x of[-1,1])this.buildRangeExtrudedRibbon(t,c,u,h,0,[{u:x*(Ve+.02),y:-.15},{u:x*(Ve+.05),y:.34},{u:x*4.38,y:.34},{u:x*4.38,y:-.15}],e.concreteCurbMaterial);const p=Math.ceil((c+4)/14)*14,f=[],g=[];for(let x=p;x<=u-3;x+=14){t.sample(x,i);const m=i.tangent.clone().negate(),d=new ue().makeBasis(i.right,i.up,m),y=i.position.clone().addScaledVector(i.up,5.82);f.push({pos:y,basis:d});for(const M of[-1,1]){const v=i.position.clone().addScaledVector(i.right,M*4.24).addScaledVector(i.up,1.18);g.push(d.clone().setPosition(v))}}if(f.length>0){const x=new bt(.42,.14,2.35),m=new bt(.32,.06,2.15);this.ownedGeometries.push(x,m);const d=new hn(x,e.tunnelLightFixtureMaterial,f.length),y=new hn(m,e.tunnelLightEmissiveMaterial,f.length);for(let M=0;M<f.length;M++){const v=f[M];d.setMatrixAt(M,v.basis.clone().setPosition(v.pos));const b=v.pos.clone().add(new F(0,-.075,0));y.setMatrixAt(M,v.basis.clone().setPosition(b))}d.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(d,y)}if(g.length>0){const x=new bt(.06,.28,.72);this.ownedGeometries.push(x);const m=new hn(x,e.tunnelMarkerMaterial,g.length);for(let d=0;d<g.length;d++)m.setMatrixAt(d,g[d]);m.instanceMatrix.needsUpdate=!0,this.group.add(m)}}l.sEnter>=this.sStart&&l.sEnter<this.sEnd&&this.placeTunnelPortal(t,l.name,l.length,l.sEnter,!0,!!l.shedOnEnter,e,n),l.sExit>=this.sStart&&l.sExit<this.sEnd&&this.placeTunnelPortal(t,l.name,l.length,l.sExit,!1,!!l.shedOnExit,e,n)}}placeTunnelPortal(t,e,n,i,s,a,r,l){const c=t.sample(i),u=new de;u.position.copy(c.position);const h=s?c.right.clone():c.right.clone().negate(),p=c.up.clone(),f=s?c.tangent.clone().negate():c.tangent.clone(),g=new ue().makeBasis(h,p,f);u.quaternion.setFromRotationMatrix(g);const x=new gs;x.moveTo(-9.8,-4.6),x.lineTo(9.8,-4.6),x.lineTo(8.8,5.4),x.lineTo(6.6,8.6),x.lineTo(-6.6,8.6),x.lineTo(-8.8,5.4),x.closePath();const m=new zr;m.moveTo(-4.35,-4.6),m.lineTo(-4.35,2.55);const d=18;for(let w=1;w<=d;w++){const T=Math.PI-w/d*Math.PI;m.lineTo(Math.cos(T)*4.35,2.55+Math.sin(T)*3.45)}m.lineTo(4.35,-4.6),m.closePath(),x.holes.push(m);const y=new Pi(x,{depth:13.5,bevelEnabled:!1,curveSegments:14});y.translate(0,0,-13),this.ownedGeometries.push(y);const M=new ct(y,r.tunnelPortalMaterial);M.receiveShadow=!0,M.castShadow=!0,u.add(M);const v=new bt(13.8,1.35,14);this.ownedGeometries.push(v);const b=new ct(v,r.bridgeConcreteMaterial);b.position.set(0,8.55,-6.2),b.castShadow=!0,b.receiveShadow=!0,u.add(b);const S=new bt(12.4,2.2,8.8);this.ownedGeometries.push(S);const E=new ct(S,r.bridgeConcreteMaterial);if(E.position.set(0,-1.16,3.6),u.add(E),a){const w=new bt(10.6,1.05,1.8);this.ownedGeometries.push(w);const T=new ct(w,r.bridgeConcreteMaterial);T.position.set(0,6.42,.72),T.castShadow=!0,T.receiveShadow=!0,u.add(T)}else{const w=new bt(4.6,6.2,5.4);this.ownedGeometries.push(w);for(const T of[-1,1]){const N=new ct(w,r.tunnelPortalMaterial);N.position.set(T*6.85,1.4,2),N.rotation.y=T*-.22,N.castShadow=!0,N.receiveShadow=!0,u.add(N)}}const R=new to(4.38,.22,8,20,Math.PI);this.ownedGeometries.push(R);const _=new ct(R,r.bridgeConcreteMaterial);if(_.position.set(0,2.55,.26),u.add(_),!a){const w=l.getTunnelPlaqueTexture(e,n),T=new zt({map:w,emissiveMap:w,emissive:new q("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(T);const N=new bt(3.85,1.02,.14);this.ownedGeometries.push(N);const k=new ct(N,T);k.position.set(-.85,7.15,.42),u.add(k);const W=new bt(1.56,.88,.14);this.ownedGeometries.push(W);const O=new ct(W,r.tunnelClearanceMaterial);O.position.set(2.65,7.15,.42),u.add(O)}this.group.add(u)}buildSnowSheds(t,e,n,i){const s=t.sample(this.sStart);for(const a of t.snowSheds){if(a.sExit<this.sStart-1||a.sEnter>this.sEnd+1)continue;const r=Math.max(this.sStart,a.sEnter),l=Math.min(this.sEnd,a.sExit);if(l-r<.8)continue;const c=Math.max(4,Math.ceil((l-r)/3.4)),u=a.cliffSide,h=-u,p=Ve+.58,f=Ve+.48;this.buildRangeExtrudedRibbon(t,r,l,c,0,[{u:u*-.4,y:-1.2},{u:u*-.35,y:6.45},{u:u*.5,y:6.45},{u:u*.65,y:-1.2}],e.tunnelPortalMaterial,.12,u,p),this.buildRangeExtrudedRibbon(t,r,l,c,0,[{u:h*-.22,y:-.55},{u:h*-.18,y:.96},{u:h*.3,y:.96},{u:h*.36,y:-.8}],e.concreteCurbMaterial,.14,h,f),this.buildRangeExtrudedRibbon(t,r,l,c,0,[{u:h*-.34,y:4.92},{u:h*-.34,y:5.88},{u:h*.44,y:5.88},{u:h*.44,y:4.92}],e.bridgeConcreteMaterial,.12,h,f);const g=u*(Ve+1.15),x=h*(Ve+.98),m=u<0?[{u:g,y:6.1},{u:x,y:5.3},{u:x,y:5.88},{u:g,y:6.72}]:[{u:x,y:5.3},{u:g,y:6.1},{u:g,y:6.72},{u:x,y:5.88}],d=this.buildRangeExtrudedRibbon(t,r,l,c,0,m,e.tunnelPortalMaterial,.11);d.castShadow=i;const y=u<0?[{u:g,y:6.76},{u:x,y:5.92}]:[{u:x,y:5.92},{u:g,y:6.76}];this.buildRangeExtrudedRibbon(t,r,l,c,0,y,e.snowShedRoofCapMaterial,.09);const M=Math.max(0,Math.ceil((r-a.sEnter)/a.pillarSpacing)),v=[],b=[],S=new ue,E=new ue,R=new F,_=new sn,w=new F(1,1,1);for(let T=M;;T++){const N=a.sEnter+1.2+T*a.pillarSpacing;if(N>a.sExit-.8||N>l+.2)break;if(N<r-.2)continue;t.sample(N,s);const k=s.tangent.clone().negate();S.makeBasis(s.right,s.up,k),_.setFromRotationMatrix(S),R.copy(s.position).addScaledVector(s.right,h*(s.halfWidth+.56)).addScaledVector(s.up,2.7);const W=new ue().compose(R,_,w);v.push(W);const O=s.position.clone().addScaledVector(s.right,h*(s.halfWidth+.08)).addScaledVector(s.up,4.92);E.makeRotationZ(h*.72);const H=new ue().compose(O,_,w).multiply(E);b.push(H)}if(v.length>0){const T=new bt(.65,5.9,.85),N=new bt(.38,1.35,.56);this.ownedGeometries.push(T,N);const k=new hn(T,e.bridgeConcreteMaterial,v.length),W=new hn(N,e.bridgeConcreteMaterial,b.length);k.castShadow=i,k.receiveShadow=!0,W.castShadow=i,W.receiveShadow=!0;for(let O=0;O<v.length;O++)k.setMatrixAt(O,v[O]),W.setMatrixAt(O,b[O]);k.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0,this.group.add(k,W)}if(a.adjacentToTunnel&&a.tunnelName&&a.tunnelLength){const T=a.portalSide==="enter"?a.sEnter:a.sExit,N=a.portalSide==="enter";T>=this.sStart&&T<this.sEnd&&this.placeSnowShedOuterHeader(t,a,T,N,e,n)}}}placeSnowShedOuterHeader(t,e,n,i,s,a){const r=t.sample(n),l=new de;l.position.copy(r.position);const c=i?r.right.clone():r.right.clone().negate(),u=i?r.tangent.clone().negate():r.tangent.clone();l.quaternion.setFromRotationMatrix(new ue().makeBasis(c,r.up.clone(),u));const h=new bt(Ve*2+2.4,1.35,.85);this.ownedGeometries.push(h);const p=new ct(h,s.bridgeConcreteMaterial);p.position.set(0,6.28,.08),l.add(p);const f=a.getTunnelPlaqueTexture(e.tunnelName,e.tunnelLength),g=new zt({map:f,emissiveMap:f,emissive:new q("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(g);const x=new bt(3.6,.96,.14),m=new bt(1.48,.82,.14);this.ownedGeometries.push(x,m);const d=new ct(x,g);d.position.set(-.85,6.32,.56);const y=new ct(m,s.tunnelClearanceMaterial);y.position.set(2.35,6.32,.56),l.add(d,y),this.group.add(l)}buildSlopeProtections(t,e,n){const i=t.sample(this.sStart);for(const s of t.slopeProtections){if(s.sEnd<this.sStart-1||s.sStart>this.sEnd+1)continue;const a=Math.max(this.sStart,s.sStart),r=Math.min(this.sEnd,s.sEnd);if(r-a<2)continue;const l=Math.max(2,Math.ceil((r-a)/6)),c=(l+1)*2,u=new Float32Array(c*3),h=new Float32Array(c*2),p=[],f=s.cliffSide,g=s.kind==="rockfall_net",x=[],m=g?new bt(.16,1,.16):null;m&&this.ownedGeometries.push(m);for(let v=0;v<=l;v++){const b=Nt(a,r,v/l);t.sample(b,i);const S=i.halfWidth+(g?2.18:2.38),E=f*S,R=i.right.x*f,_=i.right.z*f,w=n.sampleHeight(i.position.x+R*(S+7.5),i.position.z+_*(S+7.5)),T=n.sampleHeight(i.position.x+R*(S+13.5),i.position.z+_*(S+13.5)),N=Math.max(w,T*.85+w*.15)-i.position.y,k=st(N,5.4,15.5),W=f*(S+k*.44),O=v*2,H=O+1;if(u[O*3]=i.position.x+i.right.x*E+i.up.x*-.65,u[O*3+1]=i.position.y+i.right.y*E+i.up.y*-.65,u[O*3+2]=i.position.z+i.right.z*E+i.up.z*-.65,h[O*2]=b*.22,h[O*2+1]=0,u[H*3]=i.position.x+i.right.x*W+i.up.x*k,u[H*3+1]=i.position.y+i.right.y*W+i.up.y*k,u[H*3+2]=i.position.z+i.right.z*W+i.up.z*k,h[H*2]=b*.22,h[H*2+1]=k*.24,v<l&&p.push(O,H,O+2,H,H+2,O+2),g&&(v===0||v===l||v%1===0)){const nt=(E+W)*.5,V=(k-.65)*.5,it=i.position.clone().addScaledVector(i.right,nt).addScaledVector(i.up,V),j=Math.hypot(W-E,k+.65),Z=Math.atan2(W-E,k+.65),at=new sn().setFromRotationMatrix(new ue().makeBasis(i.right,i.up,i.tangent.clone().negate()));at.multiply(new sn().setFromAxisAngle(new F(0,0,1),-Z)),x.push(new ue().compose(it,at,new F(1,j,1)))}}const d=new ke;d.setAttribute("position",new ce(u,3)),d.setAttribute("uv",new ce(h,2)),d.setIndex(p),d.computeVertexNormals(),this.ownedGeometries.push(d);const y=g?e.rockfallNetMaterial:e.shotcreteGridMaterial,M=new ct(d,y);if(M.receiveShadow=!0,this.group.add(M),m&&x.length>0){const v=new hn(m,e.guardrailPostMaterial,x.length);for(let b=0;b<x.length;b++)v.setMatrixAt(b,x[b]);v.instanceMatrix.needsUpdate=!0,this.group.add(v)}}}placeRoadStencil14A(t,e,n){const l=new Float32Array(42),c=new Float32Array(28),u=[],h=t.sample(e);for(let g=0;g<=6;g++){const x=g/6,m=e-8.4*.5+x*8.4;t.sample(m,h);for(let d=0;d<2;d++){const y=Yn+(d===0?-1.12:1.12),M=g*2+d;l[M*3]=h.position.x+h.right.x*y+h.up.x*.075,l[M*3+1]=h.position.y+h.right.y*y+h.up.y*.075,l[M*3+2]=h.position.z+h.right.z*y+h.up.z*.075,c[M*2]=d,c[M*2+1]=x}if(g<6){const d=g*2,y=(g+1)*2;u.push(d,d+1,y,d+1,y+1,y)}}const p=new ke;p.setAttribute("position",new ce(l,3)),p.setAttribute("uv",new ce(c,2)),p.setIndex(u),p.computeVertexNormals(),this.ownedGeometries.push(p);const f=new ct(p,n.roadStencilMaterial);f.receiveShadow=!0,this.group.add(f)}buildBarriersAndBridges(t,e,n){const s=t.sample((this.sStart+this.sEnd)*.5).cliffSide>=0?1:-1,a=-s,r=t.branchSide==="left"?1:t.branchSide==="right"?-1:0,l=s===r?48:-1e9,c=a===r?48:-1e9,u=this.getOpenIntervals(t,l,.4),h=this.getOpenIntervals(t,c,.4),p=t.sample(this.sStart);let f=-1,g=-1;for(let d=this.sStart;d<=this.sEnd;d+=4)t.sample(d,p),p.bridgeFactor>.35&&p.tunnelFactor<.1&&d>34&&d<t.length-20&&(f<0&&(f=d),g=d);if(f>=0&&g-f>=8){const d=Math.max(4,Math.ceil((g-f)/4));this.buildRangeExtrudedRibbon(t,f,g,d,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:Ve+.42,y:-1.25},{u:Ve+.55,y:-.02}],e.bridgeConcreteMaterial);for(const y of[-1,1])this.buildRangeExtrudedRibbon(t,f,g,d,y*(Ve+.38),[{u:-.16*y,y:-.2},{u:-.14*y,y:.94},{u:.16*y,y:.94},{u:.18*y,y:-.2}],e.bridgeConcreteMaterial);for(let y=f+6;y<g-3;y+=14){t.sample(y,p);const M=st(p.bridgeClearance+3.2,4,9.2),v=new Se(.54,.68,M,10);this.ownedGeometries.push(v);for(const b of[-1,1]){const S=new ct(v,e.bridgeConcreteMaterial);S.position.copy(p.position).addScaledVector(p.right,b*2.45).addScaledVector(p.up,-M*.5-.6),this.group.add(S)}}if(f>this.sStart+2){const y=Math.abs(Math.floor((t.id*7+f)/120)),M=Wc[y%Wc.length],v=n.getBridgePlaqueTexture(M),b=new zt({map:v,roughness:.45});this.ownedMaterials.push(b),t.sample(f+1.5,p);const S=new de;S.position.copy(p.position).addScaledVector(p.right,Ve+.65).addScaledVector(p.up,1.32),S.rotation.y=-p.heading-.12;const E=new bt(1.18,.42,.06),R=new Se(.04,.04,.6,6);this.ownedGeometries.push(E,R);const _=new ct(E,b),w=new ct(R,e.signPostMaterial);w.position.set(0,-.35,-.04),S.add(_,w),this.group.add(S)}}for(const[d,y]of u){const M=Math.max(2,Math.ceil((y-d)/4.2));this.buildRangeExtrudedRibbon(t,d,y,M,0,[{u:-.22*s,y:-.24},{u:-.2*s,y:.14},{u:.24*s,y:.14},{u:.34*s,y:-.45}],e.concreteCurbMaterial,.14,s,.42),this.buildRangeExtrudedRibbon(t,d,y,M,0,[{u:-.05*s,y:.46},{u:-.05*s,y:.78},{u:.05*s,y:.78},{u:.05*s,y:.46}],e.guardrailSteelMaterial,.14,s,.42)}for(const[d,y]of h){const M=Math.max(2,Math.ceil((y-d)/4.2));this.buildRangeExtrudedRibbon(t,d,y,M,0,[{u:-.22*a,y:-.26},{u:-.18*a,y:.24},{u:.26*a,y:.24},{u:.65*a,y:.1},{u:.95*a,y:.36},{u:1.05*a,y:-.32}],e.concreteCurbMaterial,.14,a,.44)}const m=[];for(let d=this.sStart+2;d<this.sEnd;d+=4){if(d<l||(t.sample(d,p),p.bridgeFactor>.35||p.tunnelFactor>.15||p.snowShedFactor>.02))continue;const y=s>0?p.turnoutExtraRight:p.turnoutExtraLeft,M=(p.halfWidth+y+.42)*s;m.push({pos:p.position.clone().addScaledVector(p.right,M+.06*s),heading:p.heading})}if(m.length>0){const d=new bt(.1,.92,.1),y=new Se(.062,.062,.032,10);y.rotateX(Math.PI*.5),this.ownedGeometries.push(d,y);const M=new hn(d,e.guardrailPostMaterial,m.length),v=new hn(y,e.guardrailDiscMaterial,m.length),b=new ue,S=new sn,E=new F(1,1,1),R=new F(0,1,0),_=new F;for(let w=0;w<m.length;w++){const T=m[w];S.setFromAxisAngle(R,-T.heading),_.copy(T.pos).setY(T.pos.y+.38),b.compose(_,S,E),M.setMatrixAt(w,b),_.copy(T.pos).setY(T.pos.y+.91),E.setScalar(w%2===0?1:.001),b.compose(_,S,E),v.setMatrixAt(w,b),E.setScalar(1)}M.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,this.group.add(M,v)}}buildRangeExtrudedRibbon(t,e,n,i,s,a,r,l=.14,c=0,u=0){const h=a.length,p=(i+1)*h,f=new Float32Array(p*3),g=new Float32Array(p*2),x=[],m=t.sample(e);for(let M=0;M<=i;M++){const v=Nt(e,n,M/i);t.sample(v,m);const b=c>0?m.turnoutExtraRight:c<0?m.turnoutExtraLeft:0,S=c!==0?(m.halfWidth+b+u)*c:s;for(let E=0;E<h;E++){const R=M*h+E,_=S+a[E].u,w=a[E].y;f[R*3]=m.position.x+m.right.x*_+m.up.x*w,f[R*3+1]=m.position.y+m.right.y*_+m.up.y*w,f[R*3+2]=m.position.z+m.right.z*_+m.up.z*w,g[R*2]=v*l,g[R*2+1]=E/(h-1)}if(M<i){const E=M*h,R=(M+1)*h;for(let _=0;_<h-1;_++){const w=E+_,T=E+_+1,N=R+_,k=R+_+1;x.push(w,T,N,T,k,N)}}}const d=new ke;d.setAttribute("position",new ce(f,3)),d.setAttribute("uv",new ce(g,2)),d.setIndex(x),d.computeVertexNormals(),this.ownedGeometries.push(d);const y=new ct(d,r);return y.receiveShadow=!0,this.group.add(y),y}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),s=new ue,a=new sn,r=new F,l=new F(1,1,1),c=new F(0,1,0),u=10,h=[];for(let d=this.sStart+5;d<this.sEnd;d+=u)t.branchSide!=="root"&&d<22||h.push(d);if(h.length>0){const d=new hn(e.catEyeGeometry,e.catEyeAmberMaterial,h.length),y=new hn(e.catEyeGeometry,e.catEyeWhiteMaterial,h.length*2);for(let M=0;M<h.length;M++)t.sample(h[M],i),a.setFromAxisAngle(c,-i.heading),r.copy(i.position).addScaledVector(i.up,.068),s.compose(r,a,l),d.setMatrixAt(M,s),r.copy(i.position).addScaledVector(i.right,-3.45).addScaledVector(i.up,.068),s.compose(r,a,l),y.setMatrixAt(M*2,s),r.copy(i.position).addScaledVector(i.right,Ve-.25).addScaledVector(i.up,.068),s.compose(r,a,l),y.setMatrixAt(M*2+1,s);d.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(d,y)}const p=t.branchSide==="left"?1:t.branchSide==="right"?-1:0;let f=!1;for(let d=this.sStart+10;d<this.sEnd;d+=18){if(d<42||d>t.length-36||(t.sample(d,i),i.tunnelFactor>.1||i.snowShedFactor>.02||Math.abs(i.portalDist)<6))continue;const y=Math.abs(i.curvature);if(y>.011){const M=i.curvature>0?-1:1;if(d<56&&M===p)continue;const v=i.position.clone().addScaledVector(i.right,M*(i.halfWidth+.78)),b=new de;b.position.copy(v),b.rotation.y=-i.heading+M*.14;const S=new Se(.036,.036,1.85,6),E=new bt(.62,.82,.045);this.ownedGeometries.push(S,E);const R=new ct(S,e.signPostMaterial);R.position.set(0,.92,-.045);const _=new ct(E,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);_.position.set(0,1.62,0),b.add(R,_),this.group.add(b),!f&&y>.022&&(f=!0,this.placeConvexMirror(i,M,e))}}if(this.chunkIndex>=0&&this.chunkIndex%4===1){const d=this.sStart+Math.min(36,(this.sEnd-this.sStart)*.5);if(d>48&&d<t.length-45&&(t.sample(d,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>8)){const y=12+(t.id*5+this.chunkIndex)%88;this.placeKmSign(i,y,t.route.code,e,n)}}const g=t.sample(this.sStart),x=t.sample(this.sEnd),m=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const d of m)if(g.altitudeMeters<d&&x.altitudeMeters>=d||g.altitudeMeters>d&&x.altitudeMeters<=d){const y=st((d-g.altitudeMeters)/(x.altitudeMeters-g.altitudeMeters||1),.15,.85),M=Nt(this.sStart,this.sEnd,y);M>45&&M<t.length-45&&(t.sample(M,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,d,e,n));break}if(this.chunkIndex>=0&&this.chunkIndex%5===2){const d=this.sStart+Math.min(24,(this.sEnd-this.sStart)*.5);d>46&&d<t.length-46&&(t.sample(d,i),i.altitudeMeters>=2750&&i.bridgeFactor<.2&&i.tunnelFactor<.05&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>10&&this.placeSnowChainWarningSign(i,e))}}placeSnowChainWarningSign(t,e){const n=new de;n.visible=!1,n.position.copy(t.position).addScaledVector(t.right,t.halfWidth+.98),n.rotation.y=-t.heading-.16;const i=new Se(.045,.05,2.35,6),s=new bt(1.48,1.12,.06);this.ownedGeometries.push(i,s);const a=new ct(i,e.signPostMaterial);a.position.set(-.48,1.18,-.05);const r=new ct(i,e.signPostMaterial);r.position.set(.48,1.18,-.05);const l=new ct(s,e.snowChainSignMaterial);l.position.set(0,2.15,0),n.add(a,r,l),this.snowChainSigns.push(n),this.group.add(n)}placeConvexMirror(t,e,n){const i=new de;i.position.copy(t.position).addScaledVector(t.right,e*(Ve+.92)),i.rotation.y=-t.heading+e*.42;const s=new Se(.05,.055,3.1,8),a=new Li(.46,14,10,0,Math.PI*2,0,Math.PI*.56),r=new Li(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(s,a,r);const l=new ct(s,n.signPostMaterial);l.position.y=1.55;const c=new ct(a,n.mirrorHoodMaterial);c.rotation.x=Math.PI*.5,c.position.set(0,2.75,.02);const u=new ct(r,n.mirrorGlassMaterial);u.rotation.x=Math.PI*.5,u.position.set(0,2.75,.06),i.add(l,c,u),this.group.add(i)}placeKmSign(t,e,n,i,s){const a=new de;a.position.copy(t.position).addScaledVector(t.right,Ve+.85),a.rotation.y=-t.heading-.12;const r=new Se(.04,.04,1.9,6),l=new bt(.68,1.02,.05);this.ownedGeometries.push(r,l);const c=new zt({map:s.getKmSignTexture(e,n),roughness:.48,metalness:.08});this.ownedMaterials.push(c);const u=new ct(r,i.signPostMaterial);u.position.set(0,.95,-.055);const h=new ct(l,c);h.position.set(0,1.72,0),a.add(u,h),this.group.add(a)}placeAltitudeMilestoneSign(t,e,n,i){const s=t.cliffSide>=0?-1:1,a=new de;a.position.copy(t.position).addScaledVector(t.right,s*(Ve+1.05)),a.rotation.y=-t.heading+s*.18;const r=new Se(.06,.065,2.5,6),l=new bt(2.15,1.08,.09);this.ownedGeometries.push(r,l);const c=new zt({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(c);const u=new ct(r,n.signPostMaterial);u.position.set(-.78,1.25,-.06);const h=new ct(r,n.signPostMaterial);h.position.set(.78,1.25,-.06);const p=new ct(l,c);p.position.set(0,2.25,0),a.add(u,h,p),this.group.add(a)}dispose(){for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let Vc="",ko=null;function n1(o){return ko&&Vc===o||(Vc=o,ko=new Bh(o)),ko}function i1(o){const t=[];let e=0;for(let n=-o;n<=o;n++)for(let i=-o;i<=o;i++){const s=Math.sqrt(i*i+n*n);if(s<=o){const a=Math.max(.01,1-s/(o+.15));t.push({dx:i,dz:n,w:a}),e+=a}}for(const n of t)n.w/=e;return t}const Xc=i1(2);function Hh(o){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:s,droplets:a,thermalIterations:r,seed:l,roadSegments:c,tunnelPortals:u}=o,h=n1(l),p=n/(i-1),f=i+s*2,g=f*f,x=t*n-s*p,m=e*n-s*p,d=new Float32Array(g),y=new Float32Array(g),M=new Float32Array(g),v=new Float32Array(g),b=new Float32Array(g),S=new Float32Array(g),E=new Float32Array(g),R=new Float32Array(g),_=new Float32Array(g),w=new Float32Array(g),T=new Float32Array(g);for(let qt=0;qt<f;qt++){const ee=m+qt*p,ae=qt*f;for(let se=0;se<f;se++){const he=x+se*p,jt=h.sampleFast(he,ee),C=ae+se;T[C]=jt.y,M[C]=jt.streamMask,v[C]=jt.waterfallMask,b[C]=jt.alluvialFloorMask,S[C]=jt.alpineGrassFactor,E[C]=jt.gorgeFactor,R[C]=jt.screeMask}}const N=3,k=2*N*p;for(let qt=0;qt<f;qt++){const ee=m+qt*p,ae=qt*f,se=Math.max(0,qt-N),he=Math.min(f-1,qt+N),jt=Math.max(1,he-se)*p;for(let C=0;C<f;C++){const z=x+C*p,J=Math.max(0,C-N),et=Math.min(f-1,C+N),Y=Math.max(1,et-J)*p,ht=ae+C,Et=(T[ae+et]-T[ae+J])/(Y||k),Pt=(T[he*f+C]-T[se*f+C])/(jt||k),Dt=h.evalDendriticGully(z,ee,Et,Pt,b[ht],M[ht]),Xt=T[ht]-Dt.depth+Dt.fineMicro;d[ht]=Xt,y[ht]=Xt,_[ht]=Dt.gullyMask*.95}}const W=ra(`${l}:${t}:${e}:erosion3`),O=la(W),H=44,nt=.14,V=3.6,it=.03,j=.21,Z=.26,at=.024,_t=4.2,D=2.8;for(let qt=0;qt<a;qt++){let ee=3+O()*(f-7),ae=3+O()*(f-7),se=0,he=0,jt=1,C=1,z=0;for(let J=0;J<H;J++){const et=Math.floor(ee),Y=Math.floor(ae);if(et<2||et>=f-3||Y<2||Y>=f-3)break;const ht=ee-et,Et=ae-Y,Pt=Y*f+et,Dt=d[Pt],Xt=d[Pt+1],Zt=d[Pt+f],gt=d[Pt+f+1],Mt=(Xt-Dt)*(1-Et)+(gt-Zt)*Et,Jt=(Zt-Dt)*(1-ht)+(gt-Xt)*ht,Qt=Dt*(1-ht)*(1-Et)+Xt*ht*(1-Et)+Zt*(1-ht)*Et+gt*ht*Et;se=se*nt-Mt*(1-nt),he=he*nt-Jt*(1-nt);const yt=Math.sqrt(se*se+he*he);if(yt<1e-5){const ge=O()*Math.PI*2;se=Math.cos(ge),he=Math.sin(ge)}else se/=yt,he/=yt;const ne=ee+se,Ht=ae+he,re=Math.floor(ne),ie=Math.floor(Ht);if(re<2||re>=f-3||ie<2||ie>=f-3)break;const me=ne-re,Le=Ht-ie,ve=ie*f+re,pe=d[ve]*(1-me)*(1-Le)+d[ve+1]*me*(1-Le)+d[ve+f]*(1-me)*Le+d[ve+f+1]*me*Le-Qt,Te=Math.max(-pe*jt*C*V,it);if(z>Te||pe>0){const ge=pe>0?Math.min(pe,z):(z-Te)*Z;z-=ge;const be=(1-ht)*(1-Et),Pe=ht*(1-Et),Ke=(1-ht)*Et,qe=ht*Et;d[Pt]+=ge*be,d[Pt+1]+=ge*Pe,d[Pt+f]+=ge*Ke,d[Pt+f+1]+=ge*qe,w[Pt]+=ge*be,w[Pt+1]+=ge*Pe,w[Pt+f]+=ge*Ke,w[Pt+f+1]+=ge*qe}else{const ge=1-b[Pt]*.72,be=Math.min((Te-z)*j,-pe*.8,D)*ge;for(let Pe=0;Pe<Xc.length;Pe++){const Ke=Xc[Pe],qe=(Y+Ke.dz)*f+(et+Ke.dx),di=be*Ke.w;d[qe]-=di,_[qe]+=di}z+=be}jt=Math.sqrt(Math.max(.05,jt*jt+Math.max(-2.5,-pe)*_t)),C*=1-at,ee=ne,ae=Ht}}const X=p*1.38,tt=.28,ot=new Float32Array(g);for(let qt=0;qt<r;qt++){ot.set(d);for(let ee=2;ee<f-2;ee++){const ae=ee*f;for(let se=2;se<f-2;se++){const he=ae+se,jt=d[he];let C=0,z=0;const J=he-1,et=he+1,Y=he-f,ht=he+f,Et=jt-d[J],Pt=jt-d[et],Dt=jt-d[Y],Xt=jt-d[ht];if(Et>X&&(z+=Et-X,Et>C&&(C=Et)),Pt>X&&(z+=Pt-X,Pt>C&&(C=Pt)),Dt>X&&(z+=Dt-X,Dt>C&&(C=Dt)),Xt>X&&(z+=Xt-X,Xt>C&&(C=Xt)),z>.001){const Zt=tt*(C-X);if(ot[he]-=Zt,_[he]+=Zt*.42,Et>X){const gt=Zt*((Et-X)/z);ot[J]+=gt,w[J]+=gt*.48}if(Pt>X){const gt=Zt*((Pt-X)/z);ot[et]+=gt,w[et]+=gt*.48}if(Dt>X){const gt=Zt*((Dt-X)/z);ot[Y]+=gt,w[Y]+=gt*.48}if(Xt>X){const gt=Zt*((Xt-X)/z);ot[ht]+=gt,w[ht]+=gt*.48}}}}d.set(ot)}const ut=8;for(let qt=0;qt<i;qt++){const ee=Math.min(qt,i-1-qt),ae=Vt(0,ut,ee),he=(qt+s)*f;for(let jt=0;jt<i;jt++){const C=Math.min(jt,i-1-jt),z=ae*Vt(0,ut,C);if(z<.999){const J=he+(jt+s);d[J]=Nt(y[J],d[J],z)}}}const wt=new Float32Array(g),Rt=new Int32Array(g).fill(-1),Lt=new Float32Array(g),rt=new Float32Array(g),It=new Float32Array(g);wt.fill(1);const U=new Int32Array(g);for(let qt=0;qt<g;qt++)U[qt]=qt;U.sort((qt,ee)=>d[ee]-d[qt]);const Ft=[-1,0,1,-1,1,-1,0,1],pt=[-1,-1,-1,0,0,1,1,1],mt=[1.4142,1,1.4142,1,1,1.4142,1,1.4142];for(let qt=0;qt<g;qt++){const ee=U[qt],ae=Math.floor(ee/f),se=ee-ae*f;if(se===0||se===f-1||ae===0||ae===f-1)continue;const he=d[ee];let jt=0,C=-1,z=0,J=-1;for(let et=0;et<8;et++){const Y=(ae+pt[et])*f+(se+Ft[et]),ht=he-d[Y];if(ht>0){const Et=ht/mt[et];Et>jt&&(jt=Et,C=Y,z=Ft[et]/mt[et],J=pt[et]/mt[et])}}C!==-1?(Rt[ee]=C,wt[C]+=wt[ee]+M[ee]*2.2,rt[ee]=z,It[ee]=J):(rt[ee]=0,It[ee]=-1)}for(let qt=1;qt<i-1;qt++){const ee=Math.min(qt,i-1-qt),ae=Vt(0,6,ee),he=(qt+s)*f;for(let jt=1;jt<i-1;jt++){const C=Math.min(jt,i-1-jt),z=ae*Vt(0,6,C),J=he+(jt+s),et=wt[J];if(et>=34){const Y=st((et-34)/140*1.15+.35,.35,1.55)*z;d[J]-=Y,_[J]+=Y*.55}}}const lt=new Float32Array(g),St=new Uint8Array(g),ft=new Uint8Array(g);if(c.length>0)for(let ae=1;ae<f-1;ae++){const se=m+ae*p,he=ae*f;for(let jt=1;jt<f-1;jt++){const C=x+jt*p,z=he+jt;let J=!1;if(u.length>0){for(let Qt=0;Qt<u.length;Qt++){const yt=u[Qt],ne=C-yt.x,Ht=se-yt.z;if(ne*ne+Ht*Ht>324)continue;const re=ne*yt.dirX+Ht*yt.dirZ,ie=Math.abs(ne*yt.rightX+Ht*yt.rightZ);if(re>=-.45&&re<=5.2&&ie<=yt.halfWidth+.75){St[z]=1,d[z]=Math.max(d[z],yt.y+7.4),ft[z]=1,J=!0;break}}if(!J)for(let Qt=0;Qt<u.length;Qt++){const yt=u[Qt],ne=C-yt.x,Ht=se-yt.z;if(ne*ne+Ht*Ht>1156)continue;const re=ne*yt.dirX+Ht*yt.dirZ,ie=Math.abs(ne*yt.rightX+Ht*yt.rightZ);if(re>3.2&&re<=22&&ie<=yt.halfWidth+11.5){const me=d[z],Le=Vt(3.2,20,re),ve=Vt(yt.halfWidth+1.2,yt.halfWidth+11.5,ie),De=Math.max(Le,ve),pe=Math.min(yt.y+8.1,Math.max(me,yt.y+7.2));d[z]=Nt(pe,Math.max(me,yt.y+7),De),ft[z]=1,J=!0;break}if(re>=-6&&re<=5.5&&ie>yt.halfWidth+.75&&ie<=yt.halfWidth+11){const me=d[z],Le=Vt(yt.halfWidth+.8,yt.halfWidth+10.5,ie),ve=Vt(-5.5,4.5,re),De=Math.min(me+1.4,Nt(yt.y-.25,yt.y+7.4,ve));d[z]=Nt(Math.max(De,yt.y-.35),me,Le),lt[z]=Math.max(lt[z],(1-Le)*.72),ft[z]=1,J=!0;break}}}if(J)continue;let et=1156,Y=0,ht=0,Et=0,Pt=-999,Dt=3.7,Xt=0,Zt=0,gt=0,Mt=0,Jt=0;for(let Qt=0;Qt<c.length;Qt++){const yt=c[Qt],Ht=34+Math.max(yt.extraLeft0??0,yt.extraLeft1??0,yt.extraRight0??0,yt.extraRight1??0,yt.padLeft??0,yt.padRight??0),re=Math.min(yt.x0,yt.x1)-Ht,ie=Math.max(yt.x0,yt.x1)+Ht;if(C<re||C>ie)continue;const me=Math.min(yt.z0,yt.z1)-Ht,Le=Math.max(yt.z0,yt.z1)+Ht;if(se<me||se>Le)continue;const ve=yt.x1-yt.x0,De=yt.z1-yt.z0,pe=ve*ve+De*De||1,Te=st(((C-yt.x0)*ve+(se-yt.z0)*De)/pe,0,1),ge=yt.x0+ve*Te,be=yt.z0+De*Te,Pe=(C-ge)*(C-ge)+(se-be)*(se-be);Pe<et&&(et=Pe,Y=Nt(yt.y0,yt.y1,Te),ht=Nt(yt.isBridge0,yt.isBridge1,Te),Et=Nt(yt.isTunnel0,yt.isTunnel1,Te),Pt=Nt(yt.portalDist0,yt.portalDist1,Te),Dt=yt.halfWidth,Xt=Nt(yt.extraLeft0??0,yt.extraLeft1??0,Te),Zt=Nt(yt.extraRight0??0,yt.extraRight1??0,Te),gt=yt.padLeft??0,Mt=yt.padRight??0,Jt=(C-ge)*-De+(se-be)*ve)}if(et<1156){const Qt=Math.sqrt(et),yt=d[z],ne=Jt<0?Xt+gt:Jt>0?Zt+Mt:0,Ht=Dt+ne;if(Et>.35){if(Pt>=-.4&&Pt<=5&&Qt<=Dt+.72){St[z]=1,d[z]=Math.max(yt,Y+8.6),ft[z]=1;continue}if(Qt<Dt+6.2&&yt<Y+8.2){const me=Vt(Dt+1.6,Dt+6.2,Qt);d[z]=Nt(Y+8.2,yt,me),ft[z]=1}continue}if(ht>.35&&yt<Y-1.5)continue;const re=yt>Y-.15,ie=re?Ht+2.35:Ht+1.65;if(Qt<=Ht+9.5&&ht<.35&&(ft[z]=1),Qt<=ie){const me=Y-.34,Le=Math.max(0,yt-me);d[z]=ht>.35?Math.min(yt,me):me,lt[z]=st(Le*.32,0,1),ht<.35&&(ft[z]=1)}else{const me=Qt-ie,Le=Y-.34,ve=Math.max(0,yt-Le),De=Math.max(8,34-Math.max(0,ie-8)),pe=re?st(13+Math.max(0,ve-5.5)*1.12,13,De):14.5,Te=Vt(0,pe,me),ge=re?Math.pow(Te,1.24):Math.pow(Te,.86);let be=Nt(Le,yt,ge);if(re&&me>1.2&&ve>1){const Pe=Vt(1.2,4.5,me)*(1-Vt(pe*.65,pe,me)),Ke=Math.sin(C*.29+se*.17)*Math.cos(C*.13-se*.31)*.85+Math.sin(C*.67-se*.53)*.42;be+=Ke*Pe*Math.min(2.2,ve*.18)}d[z]=ht>.35?Math.min(yt,be):be,re&&yt-be>.25&&(lt[z]=st((1-Te*.88)*Vt(.35,3.8,ve),0,1),lt[z]>.12&&ht<.35&&(ft[z]=1))}}}}const P=36,A=Math.max(2,s-3),I=Math.min(f-3,s+i+2),L=t*n,G=L+n,B=e*n,$=B+n,K=new Uint8Array(g),dt=new Uint16Array(g);for(let qt=A;qt<=I;qt++){const ee=qt*f;for(let ae=A;ae<=I;ae++){const se=ee+ae;ft[se]||St[se]||wt[se]>=P&&(K[se]=1)}}for(let qt=A;qt<=I;qt++){const ee=qt*f;for(let ae=A;ae<=I;ae++){const se=ee+ae;if(!K[se])continue;const he=Rt[se];he!==-1&&K[he]&&dt[he]++}}const Ot=(qt,ee)=>{const ae=st((qt-x)/p,1,f-2.001),se=st((ee-m)/p,1,f-2.001),he=Math.floor(ae),jt=Math.floor(se),C=ae-he,z=se-jt,J=jt*f+he;return d[J]*(1-C)*(1-z)+d[J+1]*C*(1-z)+d[J+f]*(1-C)*z+d[J+f+1]*C*z},vt=new Uint8Array(g),At=[],kt=[],Gt=[],Ut=[],oe=[];let le=0;const fe=[];for(let qt=0;qt<g;qt++){const ee=U[qt];K[ee]&&dt[ee]===0&&fe.push(ee)}const Q=qt=>{const ee=[];let ae=qt,se=!1,he=!1;for(;ae!==-1&&ee.length<180;){const gt=Math.floor(ae/f),Mt=ae-gt*f;if(Mt<A||Mt>I||gt<A||gt>I||ft[ae]||St[ae])break;const Jt=x+Mt*p,Qt=m+gt*p;if(Jt>=L-4&&Jt<=G+4&&Qt>=B-4&&Qt<=$+4&&(he=!0),ee.push({x:Jt,z:Qt,acc:wt[ae],idx:ae}),vt[ae]){se=!0;break}vt[ae]=1;const yt=Rt[ae];if(yt===-1||!K[yt])break;ae=yt}if(!he||ee.length<5)return;for(let gt=0;gt<ee.length;gt++){const Mt=ee[gt].idx,Jt=st(80+Math.sqrt(ee[gt].acc)*14,90,260);Lt[Mt]=Math.max(Lt[Mt],Jt);const Qt=Math.floor(Mt/f),yt=Mt-Qt*f;yt>1&&yt<f-2&&Qt>1&&Qt<f-2&&(Lt[Mt-1]=Math.max(Lt[Mt-1],Jt*.52),Lt[Mt+1]=Math.max(Lt[Mt+1],Jt*.52),Lt[Mt-f]=Math.max(Lt[Mt-f],Jt*.52),Lt[Mt+f]=Math.max(Lt[Mt+f],Jt*.52))}const jt=ee.length,C=new Float64Array(jt),z=new Float64Array(jt),J=new Float64Array(jt);for(let gt=0;gt<jt;gt++)C[gt]=ee[gt].x,z[gt]=ee[gt].z,J[gt]=ee[gt].acc;const et=new Float64Array(jt),Y=new Float64Array(jt);for(let gt=0;gt<3;gt++){et[0]=C[0],Y[0]=z[0],et[jt-1]=C[jt-1],Y[jt-1]=z[jt-1];for(let Mt=1;Mt<jt-1;Mt++)et[Mt]=C[Mt-1]*.25+C[Mt]*.5+C[Mt+1]*.25,Y[Mt]=z[Mt-1]*.25+z[Mt]*.5+z[Mt+1]*.25;C.set(et),z.set(Y)}const ht=[];let Et=0;for(let gt=0;gt<jt;gt++){const Mt=C[gt],Jt=z[gt];if(ht.length>0){const Qt=ht[ht.length-1];Et+=Math.hypot(Mt-Qt.x,Jt-Qt.z)}if(ht.push({x:Mt,y:Ot(Mt,Jt),z:Jt,acc:J[gt],dist:Et,slope:0,halfW:1.8}),gt<jt-1){const Qt=(C[gt]+C[gt+1])*.5,yt=(z[gt]+z[gt+1])*.5,ne=(J[gt]+J[gt+1])*.5;Et+=Math.hypot(Qt-Mt,yt-Jt),ht.push({x:Qt,y:Ot(Qt,yt),z:yt,acc:ne,dist:Et,slope:0,halfW:1.8})}}const Pt=Math.max(1,ht[ht.length-1].dist);for(let gt=0;gt<ht.length;gt++){const Mt=ht[gt];if(gt>0){Mt.y=Math.min(Mt.y,ht[gt-1].y-.01);const Qt=Math.max(.5,Mt.dist-ht[gt-1].dist);Mt.slope=st((ht[gt-1].y-Mt.y)/Qt,0,1.2)}const Jt=st(1.35+Math.sqrt(Mt.acc)*.13,1.45,4.3);Mt.halfW=Jt*Nt(1,.56,Vt(.18,.65,Mt.slope))}ht.length>1&&(ht[0].slope=ht[1].slope);for(let gt=0;gt<2;gt++)for(let Mt=1;Mt<ht.length-1;Mt++)ht[Mt].slope=ht[Mt-1].slope*.25+ht[Mt].slope*.5+ht[Mt+1].slope*.25;const Dt=ht[0].x>L+4&&ht[0].x<G-4&&ht[0].z>B+4&&ht[0].z<$-4,Xt=!se&&ht[ht.length-1].x>L+4&&ht[ht.length-1].x<G-4&&ht[ht.length-1].z>B+4&&ht[ht.length-1].z<$-4,Zt=le;for(let gt=0;gt<ht.length;gt++){const Mt=ht[gt],Jt=ht[Math.max(0,gt-1)],Qt=ht[Math.min(ht.length-1,gt+1)];let yt=Qt.x-Jt.x,ne=Qt.z-Jt.z;const Ht=Math.hypot(yt,ne)||1;yt/=Ht,ne/=Ht;const re=-ne,ie=yt,me=Ot(Mt.x-re*Mt.halfW,Mt.z-ie*Mt.halfW),Le=Ot(Mt.x+re*Mt.halfW,Mt.z+ie*Mt.halfW),ve=Math.abs(me-Le),De=ve>2.2?Mt.halfW*st(2.2/ve,.45,1):Mt.halfW,pe=Math.min(Mt.y+.28,Math.min(me,Le)+.48),Te=pe-.16,ge=st(Mt.slope*.85,0,.72),be=Math.sqrt(Math.max(.2,1-ge*ge)),Pe=yt*ge,Ke=ne*ge,qe=st((Mt.acc-P)/220,.12,1),di=Dt?Vt(0,Math.min(10,Pt*.35),Mt.dist):1,ca=Xt?Vt(Pt,Pt-Math.min(10,Pt*.35),Mt.dist):1,ws=di*ca;At.push(Mt.x-re*De,Te,Mt.z-ie*De),kt.push(Pe,be,Ke),Gt.push(0,Mt.dist),Ut.push(Mt.slope,qe,ws),At.push(Mt.x,pe+.04,Mt.z),kt.push(Pe,be,Ke),Gt.push(.5,Mt.dist),Ut.push(Mt.slope,qe,ws),At.push(Mt.x+re*De,Te,Mt.z+ie*De),kt.push(Pe,be,Ke),Gt.push(1,Mt.dist),Ut.push(Mt.slope,qe,ws),le+=3}for(let gt=0;gt<ht.length-1;gt++){const Mt=Zt+gt*3,Jt=Mt+3;oe.push(Mt,Jt,Mt+1,Mt+1,Jt,Jt+1),oe.push(Mt+1,Jt+1,Mt+2,Mt+2,Jt+1,Jt+2)}};for(let qt=0;qt<fe.length;qt++)vt[fe[qt]]||Q(fe[qt]);for(let qt=0;qt<g;qt++){const ee=U[qt];K[ee]&&!vt[ee]&&Q(ee)}const Wt=new Float32Array(At),xt=new Float32Array(kt),Tt=new Float32Array(Gt),$t=new Float32Array(Ut),Ct=new Uint32Array(oe),Kt=i*i,Ee=new Float32Array(Kt),Ae=new Float32Array(Kt*3),we=new Float32Array(Kt),Ze=new Float32Array(Kt),Je=new Float32Array(Kt),ci=new Float32Array(Kt),Ni=new Float32Array(Kt),Mn=new Float32Array(Kt),jn=new Float32Array(Kt),Un=new Float32Array(Kt),kn=new Float32Array(Kt),cn=new Float32Array(Kt),hi=new Float32Array(Kt),zn=new Uint8Array(Kt),On=new Float32Array(Kt*3),ui=p*2;for(let qt=0;qt<i;qt++){const ee=qt+s,ae=ee*f,se=qt*i,he=m+ee*p;for(let jt=0;jt<i;jt++){const C=jt+s,z=ae+C,J=se+jt,et=d[z],Y=x+C*p;Ee[J]=et,we[J]=_[z],Ze[J]=w[z],Je[J]=Lt[z],ci[J]=rt[z],Ni[J]=It[z],Mn[J]=lt[z],jn[J]=b[z],Un[J]=S[z],kn[J]=E[z],cn[J]=R[z],hi[J]=v[z],zn[J]=St[z];const ht=(d[z+1]-d[z-1])/ui,Et=(d[z+f]-d[z-f])/ui,Pt=1/Math.sqrt(ht*ht+1+Et*Et);Ae[J*3]=-ht*Pt,Ae[J*3+1]=Pt,Ae[J*3+2]=-Et*Pt;let Dt=0,Xt=0,Zt=0,gt=0;for(let re=2;re<=10;re+=2){const ie=re*p,me=(d[z+re]-et)/ie,Le=(d[z-re]-et)/ie,ve=(d[z+re*f]-et)/ie,De=(d[z-re*f]-et)/ie;me>Dt&&(Dt=me),Le>Xt&&(Xt=Le),ve>gt&&(gt=ve),De>Zt&&(Zt=De)}const Mt=(h.sampleHeight(Y+135,he-45)-et)/142,Jt=(h.sampleHeight(Y+290,he-95)-et)/305,Qt=(h.sampleHeight(Y-135,he-45)-et)/142,yt=(h.sampleHeight(Y-290,he-95)-et)/305;Mt>Dt&&(Dt=Mt),Jt>Dt&&(Dt=Jt),Qt>Xt&&(Xt=Qt),yt>Xt&&(Xt=yt);const ne=(Dt+Xt+Zt+gt)*.25,Ht=st(1-ne*.68-lt[z]*.14,.38,1);On[J*3]=Ht,On[J*3+1]=st(Dt,0,1.8),On[J*3+2]=st(Xt,0,1.8)}}return{jobId:o.jobId,tx:t,tz:e,gridVerts:i,heights:Ee,normals:Ae,erosion:we,sediment:Ze,flow:Je,flowDirX:ci,flowDirZ:Ni,roadCut:Mn,alluvialFloor:jn,alpineGrass:Un,gorgeMask:kn,screeMask:cn,waterfall:hi,tunnelHole:zn,terrainOcc:On,streamPos:Wt,streamNorm:xt,streamUv:Tt,streamData:$t,streamIdx:Ct}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=o=>{const t=Hh(o.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.alpineGrass.buffer,t.gorgeMask.buffer,t.screeMask.buffer,t.waterfall.buffer,t.tunnelHole.buffer,t.terrainOcc.buffer,t.streamPos.buffer,t.streamNorm.buffer,t.streamUv.buffer,t.streamData.buffer,t.streamIdx.buffer])});const We=256,yi=73,s1=11,qc=74,o1=new q("#272b27"),a1=new q("#3f423b"),r1=new q("#5c6058"),l1=new q("#4a493c"),Yc=new q("#1f3418"),c1=new q("#20351a"),$c=new q("#283e1f"),Zc=new q("#344b24"),Jc=new q("#43592a"),h1=new q("#5a6834"),u1=new q("#3c5228"),d1=new q("#595e58"),f1=new q("#2d3334"),Kc=["redCypress","hinokiCypress","taiwanFir","taiwanHemlock","taiwanPine","taiwanSpruce","redMaple","taiwanBeech","alpineOak","taiwanAlder","treeFern","yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"],p1=new Set(["yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"]);class m1{root=new de;assets;network;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];jobCounter=1;generationEpoch=1;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.network=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){for(let e=0;e<2;e++){const n=new Worker(new URL("/mountain/assets/ErosionWorker-Czwi5PHZ.js",import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}}getDropletCount(){return this.quality.id==="ultra"?7500:this.quality.id==="low"?3200:5200}getTileRadius(){return this.quality.id==="ultra"?3:2}updateTileLOD(t){const e=this.quality.id==="low"?185:this.quality.id==="ultra"?320:225,n=this.quality.id==="low"?195:this.quality.id==="ultra"?350:235,i=this.quality.id==="low"?360:this.quality.id==="ultra"?680:450,s=e*e,a=n*n,r=i*i;for(const l of this.tiles.values()){const c=l.centerX-t.x,u=l.centerZ-t.z,h=c*c+u*u;l.understoryGroup.visible=h<=s,l.trunkGroup.visible=h<=a,l.canopyGroup.visible=h<=r}}getCoverageRadiusMeters(){return(this.getTileRadius()+.5)*We}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.network=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/We),n=Math.floor(t.z/We),i=`${e},${n}`;if(!this.tiles.has(i)){const s=this.createTileRequest(e,n,Math.min(this.getDropletCount(),4200)),a=Hh(s);this.mountTileFromResponse(a)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/We),i=Math.floor(t.z/We);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const s=this.getTileRadius(),a=s+1;for(const[r,l]of this.tiles.entries())(Math.abs(l.tx-n)>a||Math.abs(l.tz-i)>a)&&(this.disposeTile(l),this.tiles.delete(r));this.pendingQueue=this.pendingQueue.filter(r=>{const l=Math.abs(r.request.tx-n)<=s&&Math.abs(r.request.tz-i)<=s;return l||this.inflightKeys.delete(r.key),l});for(let r=-s;r<=s;r++)for(let l=-s;l<=s;l++){const c=n+l,u=i+r,h=`${c},${u}`;if(this.tiles.has(h)||this.inflightKeys.has(h))continue;this.inflightKeys.add(h);const p=this.createTileRequest(c,u,this.getDropletCount()),f=l*l+r*r;this.pendingQueue.push({key:h,request:p,distSq:f})}this.pendingQueue.sort((r,l)=>r.distSq-l.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*We,s=i+We,a=e*We,r=a+We,l=this.network.getSegmentsForTileBounds(i,s,a,r,78),c=this.network.getTunnelPortalsForTileBounds(i,s,a,r,78);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:We,gridVerts:yi,padCells:s1,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:l,tunnelPortals:c}}pumpWorkerQueue(){for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0,this.workers[t].postMessage(e.request)}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/We),i=Math.floor(e/We),s=this.tiles.get(`${n},${i}`);if(!s)return 0;const a=We/(yi-1),r=st(Math.round((t-n*We)/a),0,yi-1),l=st(Math.round((e-i*We)/a),0,yi-1);let c=0;for(let u=-20;u<=20;u+=5){const h=st(l+u,0,yi-1);for(let p=-20;p<=20;p+=5){const f=st(r+p,0,yi-1),g=s.flow[h*yi+f];g>c&&(c=g)}}return Vt(qc,250,c)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:s,normals:a,erosion:r,sediment:l,flow:c,roadCut:u,alluvialFloor:h,alpineGrass:p,gorgeMask:f,screeMask:g,waterfall:x,tunnelHole:m,terrainOcc:d,streamPos:y,streamNorm:M,streamUv:v,streamData:b,streamIdx:S}=t,E=`${e},${n}`,R=new de,_=new de,w=new de,T=new de;R.add(_,w,T);const N=[],k=We/(i-1),W=e*We,O=n*We,H=la(ra(`${this.seed}:${e}:${n}:flora18`)),nt=i*i,V=new Float32Array(nt*3),it=new Float32Array(nt*2),j=[];for(let ut=0;ut<i;ut++){const wt=O+ut*k,Rt=ut*i;for(let Lt=0;Lt<i;Lt++){const rt=Rt+Lt,It=W+Lt*k;V[rt*3]=It,V[rt*3+1]=s[rt],V[rt*3+2]=wt,it[rt*2]=Lt/(i-1),it[rt*2+1]=ut/(i-1)}}for(let ut=0;ut<i-1;ut++){const wt=ut*i,Rt=(ut+1)*i;for(let Lt=0;Lt<i-1;Lt++){const rt=wt+Lt,It=wt+Lt+1,U=Rt+Lt,Ft=Rt+Lt+1;m[rt]||m[It]||m[U]||m[Ft]||j.push(rt,U,It,It,U,Ft)}}const Z=new ke;Z.setAttribute("position",new ce(V,3)),Z.setAttribute("normal",new ce(a,3)),Z.setAttribute("uv",new ce(it,2)),Z.setAttribute("aTerrainOcc",new ce(d,3)),Z.setIndex(j);const at=Z.attributes.normal,_t=new Float32Array(nt*3),D=new q,X=new q;for(let ut=0;ut<nt;ut++){const wt=s[ut],Rt=at.getY(ut),Lt=1-st(Rt,0,1),rt=dn+wt,It=r[ut],U=l[ut],Ft=c[ut],pt=u[ut],mt=h[ut],lt=p[ut],St=f[ut],ft=g[ut],P=rt+lt*125-St*75;if(P<2620){const B=Vt(2380,2620,P);D.copy(c1).lerp($c,B)}else if(P<2820){const B=Vt(2620,2820,P);D.copy($c).lerp(Zc,B*.85)}else if(P<2940){const B=Vt(2820,2940,P);D.copy(Zc).lerp(Jc,B)}else{const B=Vt(2940,3120,P);D.copy(Jc).lerp(h1,.3+B*.65)}if(mt>.05){D.lerp(u1,mt*.68);const B=mt*Vt(28,95,Ft+U*35);D.lerp(d1,B*.62)}const A=st(Vt(.18,1.15,U)*.44+Vt(.32,.9,It)*.34,0,.68);D.lerp(Yc,A);const I=st(Vt(.34-St*.04,.64,Lt)*.78+Vt(1.4,3.4,It)*.24+pt*.45+ft*.48,0,.88);X.copy(o1).lerp(a1,st(.25+(1-pt)*.35,0,.72));const L=Vt(1.3,3.4,It)*Vt(.22,.5,Lt);X.lerp(l1,L*.35),ft>.16&&rt>2760&&X.lerp(r1,st(ft*.65,0,.65)),pt>.08&&X.lerp(Yc,st(.32+Rt*.55,.25,.65)),D.lerp(X,I);const G=Vt(55,130,Ft);D.lerp(f1,G*.85),_t[ut*3]=D.r,_t[ut*3+1]=D.g,_t[ut*3+2]=D.b}Z.setAttribute("color",new ce(_t,3)),N.push(Z);const tt=new ct(Z,this.assets.terrainMaterial);if(tt.castShadow=this.quality.shadowsEnabled,tt.receiveShadow=!0,R.add(tt),S.length>0){const ut=new ke;ut.setAttribute("position",new ce(y,3)),ut.setAttribute("normal",new ce(M,3)),ut.setAttribute("uv",new ce(v,2)),ut.setAttribute("aStreamData",new ce(b,3)),ut.setIndex(new ce(S,1)),ut.computeBoundingSphere(),N.push(ut);const wt=new ct(ut,this.assets.streamMaterial);wt.renderOrder=1,R.add(wt)}const ot=this.network.getSegmentsForTileBounds(W,W+We,O,O+We,18);this.scatterRichTaiwanEcology(R,_,w,T,W,O,k,i,s,r,c,u,h,p,f,g,x,at,ot,H),this.root.add(R),this.tiles.set(E,{key:E,tx:e,tz:n,centerX:W+We*.5,centerZ:O+We*.5,group:R,canopyGroup:_,trunkGroup:w,understoryGroup:T,heights:s,flow:c,geometries:N})}scatterRichTaiwanEcology(t,e,n,i,s,a,r,l,c,u,h,p,f,g,x,m,d,y,M,v){const b=new Map;for(const j of Kc)b.set(j,[]);const S=(j,Z)=>{b.get(j).push(Z)},E=[],R=[],_=[],w=[],T=(j,Z)=>{const at=st(Math.floor(j),0,l-2),_t=st(Math.floor(Z),0,l-2),D=j-at,X=Z-_t,tt=_t*l+at,ot=tt+1,ut=tt+l,wt=ut+1,Rt=c[tt]*(1-D)*(1-X)+c[ot]*D*(1-X)+c[ut]*(1-D)*X+c[wt]*D*X,Lt=Math.min(c[tt],c[ot],c[ut],c[wt]),rt=y.getY(tt)*(1-D)*(1-X)+y.getY(ot)*D*(1-X)+y.getY(ut)*(1-D)*X+y.getY(wt)*D*X,It=Math.max(u[tt],u[ot],u[ut],u[wt]),U=Math.max(h[tt],h[ot],h[ut],h[wt]),Ft=Math.max(p[tt],p[ot],p[ut],p[wt]),pt=Math.max(f[tt],f[ot],f[ut],f[wt]),mt=Math.max(g[tt],g[ot],g[ut],g[wt]),lt=Math.max(x[tt],x[ot],x[ut],x[wt]),St=Math.max(m[tt],m[ot],m[ut],m[wt]),ft=Math.max(d[tt],d[ot],d[ut],d[wt]);return{h:Rt,minH:Lt,slope:1-st(rt,0,1),er:It,fl:U,cut:Ft,alluvial:pt,grassP:mt,gorgeP:lt,scree:St,wf:ft}},N=(j,Z,at)=>{for(let _t=0;_t<M.length;_t++){const D=M[_t],X=Math.max(at,D.halfWidth+at-3.7),tt=Math.min(D.x0,D.x1)-X-4,ot=Math.max(D.x0,D.x1)+X+4;if(j<tt||j>ot)continue;const ut=Math.min(D.z0,D.z1)-X-4,wt=Math.max(D.z0,D.z1)+X+4;if(Z<ut||Z>wt)continue;const Rt=D.x1-D.x0,Lt=D.z1-D.z0,rt=Rt*Rt+Lt*Lt||1,It=st(((j-D.x0)*Rt+(Z-D.z0)*Lt)/rt,0,1),U=Nt(D.isTunnel0,D.isTunnel1,It),Ft=Nt(D.portalDist0,D.portalDist1,It);if(U>.5&&Ft>16)continue;const pt=D.x0+Rt*It,mt=D.z0+Lt*It,lt=U>.5?X+6.5:X;if((j-pt)*(j-pt)+(Z-mt)*(Z-mt)<lt*lt)return!0}return!1},k=Math.round(3950*this.quality.treeMultiplier),W=M.length>0?Math.round(950*this.quality.treeMultiplier):0,O=k+W;for(let j=0;j<O;j++){let Z,at;const _t=j>=k;if(_t){const Ut=M[Math.floor(v()*M.length)],oe=v(),le=v()*Math.PI*2,fe=14+v()*58,Q=Nt(Ut.x0,Ut.x1,oe)+Math.cos(le)*fe,Wt=Nt(Ut.z0,Ut.z1,oe)+Math.sin(le)*fe;if(Z=(Q-s)/r,at=(Wt-a)/r,Z<1||Z>l-3||at<1||at>l-3)continue}else Z=1+v()*(l-3),at=1+v()*(l-3);const D=s+Z*r,X=a+at*r;if(N(D,X,11.8))continue;const tt=T(Z,at);if(tt.fl>88||tt.slope>.65||tt.cut>.65||tt.alluvial>.58&&v()<.58)continue;const ot=dn+tt.h;if(tt.scree>.65&&ot>2820&&v()>.25)continue;const ut=Nt(3120,2940,tt.grassP),wt=1-Vt(ut-150,ut+95,ot);if(v()>wt)continue;const Rt=Vt(2580,2880,ot),Lt=1-Vt(2540,2780,ot),rt=st(Vt(18,78,tt.fl)+tt.wf*.8+(1-Rt)*.25,0,1),It=Lt*(tt.slope<.48?.95:.32),U=Nt(1.55,.78,Rt),Ft=Nt(.55,2.25,Rt),pt=Nt(.48,1.58,Rt)*(.75+Vt(.18,.52,tt.slope)*.85),mt=.68+Vt(.16,.48,tt.scree+tt.grassP*.45)*.95,lt=.78*(.6+rt*.7),St=Nt(2.75,1,Rt)*(_t?1.25:1),ft=.7*(1-Math.abs(Rt-.45)*.9),P=.34*Nt(1,.5,Rt),A=1.05+(tt.cut>.12?.85:0),I=Lt*rt*.75,L=It+U+Ft+pt+mt+lt+St+ft+P+A+I;let G=v()*L,B="alpineOak";(G-=It)<=0?B="redCypress":(G-=U)<=0?B="hinokiCypress":(G-=Ft)<=0?B="taiwanFir":(G-=pt)<=0?B="taiwanHemlock":(G-=mt)<=0?B="taiwanPine":(G-=lt)<=0?B="taiwanSpruce":(G-=St)<=0?B="alpineOak":(G-=ft)<=0?B="taiwanBeech":(G-=P)<=0?B="redMaple":(G-=A)<=0?B="taiwanAlder":B="treeFern",B==="redCypress"&&N(D,X,15)&&(B="alpineOak");const $=Nt(1.18,.78,Vt(2420,2980,ot)),K=(.78+v()*.56)*$,dt=.84+v()*.26,Ot=(v()-.5)*.08;let vt=K*(.94+v()*.28),At=K*(.88+v()*.34),kt=.95;const Gt=new q(dt*(.96+Ot),dt*1,dt*(.94-Ot*.5));switch(B){case"redCypress":vt=K*(.88+v()*.36),At=K*(.88+v()*.38),kt=1.2;break;case"taiwanHemlock":case"taiwanPine":vt=K*(.98+v()*.32),At=K*(.85+v()*.28);break;case"taiwanSpruce":vt=K*(.88+v()*.24),At=K*(.94+v()*.32);break;case"alpineOak":vt=K*(1.02+v()*.36),At=K*(.86+v()*.32);break;case"treeFern":vt=(.78+v()*.46)*Nt(1.08,.78,Rt),At=(.76+v()*.48)*Nt(1.08,.78,Rt),kt=.55;break}S(B,{pos:new F(D,tt.minH-kt,X),rotY:v()*Math.PI*2,sx:vt,sy:At,tint:Gt})}const H=Math.round(3150*this.quality.grassMultiplier);for(let j=0;j<H;j++){let Z,at;const _t=M.length>0&&j<H*.34;if(_t){const lt=M[Math.floor(v()*M.length)],St=v(),ft=v()*Math.PI*2,P=9+v()*55,A=Nt(lt.x0,lt.x1,St)+Math.cos(ft)*P,I=Nt(lt.z0,lt.z1,St)+Math.sin(ft)*P;if(Z=(A-s)/r,at=(I-a)/r,Z<1||Z>l-3||at<1||at>l-3)continue}else Z=1+v()*(l-3),at=1+v()*(l-3);const D=s+Z*r,X=a+at*r;if(N(D,X,7.2))continue;const tt=T(Z,at);if(tt.fl>98||tt.slope>.78)continue;const ot=dn+tt.h,ut=Vt(2640,2920,ot),wt=st(1-ut*.65+tt.wf*.9+Vt(15,78,tt.fl)*.6,.25,1.4),Rt=1.05+ut*1.15,Lt=1.65+(_t?.65:0),rt=wt*(1.55+(tt.cut>.12?1.15:0)),It=wt*(1-ut*.6)*.85,U=Rt+Lt+rt+It;let Ft=v()*U;const pt=.85+v()*.25,mt=new q(pt*.96,pt*1,pt*.94);if((Ft-=Rt)<=0){const lt=.72+v()*.92;S("yushanJuniper",{pos:new F(D,tt.minH-.45,X),rotY:v()*Math.PI*2,sx:lt*(.92+v()*.36),sy:lt*(.76+v()*.36),tint:mt})}else if((Ft-=Lt)<=0){const lt=.78+v()*.96;S("alpineRhododendron",{pos:new F(D,tt.minH-.45,X),rotY:v()*Math.PI*2,sx:lt*(.95+v()*.38),sy:lt*(.82+v()*.36),tint:mt})}else if((Ft-=rt)<=0){const lt=.76+v()*1.02;S("ravineFern",{pos:new F(D,tt.minH-.25,X),rotY:v()*Math.PI*2,sx:lt*(.92+v()*.36),sy:lt*(.8+v()*.38),tint:mt})}else{const lt=.72+v()*.88;S("giantAroid",{pos:new F(D,tt.minH-.26,X),rotY:v()*Math.PI*2,sx:lt*(.9+v()*.34),sy:lt*(.84+v()*.34),tint:mt})}}const nt=Math.round(3100*this.quality.grassMultiplier);for(let j=0;j<nt;j++){let Z,at;if(M.length>0&&j<nt*.26){const Ft=M[Math.floor(v()*M.length)],pt=v(),mt=v()*Math.PI*2,lt=7+v()*52,St=Nt(Ft.x0,Ft.x1,pt)+Math.cos(mt)*lt,ft=Nt(Ft.z0,Ft.z1,pt)+Math.sin(mt)*lt;if(Z=(St-s)/r,at=(ft-a)/r,Z<1||Z>l-3||at<1||at>l-3)continue}else Z=1+v()*(l-3),at=1+v()*(l-3);const D=s+Z*r,X=a+at*r;if(N(D,X,5.2))continue;const tt=T(Z,at);if(tt.fl>88||tt.slope>.78)continue;const ot=dn+tt.h,ut=st(Vt(2660,2960,ot)+tt.grassP*.45,0,1),wt=.85+v()*.25,Rt=new q(wt*.96,wt*1,wt*.94),Lt=1.75+ut*1.1,rt=1.25+ut*.95;let U=v()*(Lt+rt+.45);if((U-=Lt)<=0){const Ft=.76+v()*.86;S("yushanCane",{pos:new F(D,tt.minH-.22,X),rotY:v()*Math.PI*2,sx:Ft*(.95+v()*.42),sy:Ft*(.72+v()*.36),tint:Rt})}else if((U-=rt)<=0){const Ft=.74+v()*.82;S("alpineMiscanthus",{pos:new F(D,tt.minH-.2,X),rotY:v()*Math.PI*2,sx:Ft*(.92+v()*.38),sy:Ft*(.76+v()*.36),tint:Rt})}else{const Ft=.7+v()*.72;S("alpineWildflower",{pos:new F(D,tt.minH-.22,X),rotY:v()*Math.PI*2,sx:Ft*(.92+v()*.34),sy:Ft*(.74+v()*.32),tint:Rt})}}const V=Math.round(125*this.quality.treeMultiplier);for(let j=0;j<V;j++){const Z=1+v()*(l-3),at=1+v()*(l-3),_t=s+Z*r,D=a+at*r;if(N(_t,D,6.2))continue;const X=T(Z,at);if(X.er<.35&&X.gorgeP<.42&&X.scree<.25||X.slope>.46)continue;const tt=.55+v()*1.4,ot=X.scree>.25?.94+v()*.26:.74+v()*.32;E.push({pos:new F(_t,X.minH-tt*.42,D),rotY:v()*Math.PI*2,sx:tt*(.85+v()*.48),sy:tt*(.58+v()*.42),tint:new q(ot*1.02,ot,ot*.98)})}let it=0;for(let j=2;j<l-2;j+=2)for(let Z=2;Z<l-2;Z+=2){const at=j*l+Z,_t=h[at],D=d[at],X=1-st(y.getY(at),0,1);if(D>.32&&X>.24&&it<14&&v()<.25){const It=s+Z*r,U=a+j*r;N(It,U,8)||(it++,w.push({pos:new F(It,c[at]+4.5,U),rotY:v()*Math.PI*2,sx:.75+v()*.95,sy:.75+v()*.95,tint:new q(1,1,1)}))}if(_t<qc||v()>.34)continue;const tt=Z+(v()-.5),ot=j+(v()-.5),ut=s+tt*r,wt=a+ot*r;if(N(ut,wt,6.5))continue;const Rt=T(tt,ot);if(Rt.slope>.36)continue;const Lt=.55+v()*1.15,rt=.8+v()*.28;R.push({pos:new F(ut,Rt.minH-Lt*.38,wt),rotY:v()*Math.PI*2,sx:Lt*(.85+v()*.45),sy:Lt*(.52+v()*.36),tint:new q(rt,rt*1.02,rt*1.05)})}if(v()<.16)for(let j=0;j<18;j++){const Z=6+v()*(l-12),at=6+v()*(l-12),_t=s+Z*r,D=a+at*r;if(N(_t,D,22))continue;const X=T(Z,at);if(dn+X.h>2740&&X.slope<.16&&X.fl<35&&X.scree<.25){_.push({pos:new F(_t,X.minH+.1,D),rotY:v()*Math.PI*2,sx:1,sy:1,tint:new q(1,1,1)});break}}for(const j of Kc){const Z=b.get(j);if(Z.length===0)continue;const at=this.assets.floraCatalog[j],_t=p1.has(j)?i:e;at.trunkGeo&&at.trunkMat&&this.addInstanced(n,at.trunkGeo,at.trunkMat,Z,this.quality.shadowsEnabled,!1),this.addInstanced(_t,at.foliageGeo,at.foliageMat,Z,!1,at.useFoliageTint)}if(this.addInstanced(i,this.assets.boulderGeometry,this.assets.boulderMaterial,E,this.quality.shadowsEnabled,!0),this.addInstanced(i,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,R,!1,!0),this.addInstanced(t,this.assets.cabinGeometry,this.assets.cabinMaterial,_,this.quality.shadowsEnabled,!1),w.length>0){const j=this.addInstanced(i,this.assets.waterfallSprayGeometry,this.assets.waterfallSprayMaterial,w,!1,!1);j&&(j.renderOrder=3)}}addInstanced(t,e,n,i,s,a){if(i.length===0)return null;const r=new hn(e,n,i.length),l=new ue,c=new sn,u=new F,h=new F(0,1,0);for(let p=0;p<i.length;p++){const f=i[p];c.setFromAxisAngle(h,f.rotY),u.set(f.sx,f.sy,f.sx),l.compose(f.pos,c,u),r.setMatrixAt(p,l),a&&r.setColorAt(p,f.tint)}return r.instanceMatrix.needsUpdate=!0,a&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r.frustumCulled=!0,r.castShadow=s,r.receiveShadow=!1,t.add(r),r}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function g1(){const o={uTime:{value:0},uSunDir:{value:new F(.4,.55,-.6)},uSunColor:{value:new q("#ffd8a2")},uSkyColor:{value:new q("#649cd2")},uGroundBounce:{value:new q("#1e2c22")},uFogColor:{value:new q("#b6cde0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0},uNightFactor:{value:0},uCloudBandY:{value:490},uCloudBandIntensity:{value:.15},uCloudTopColor:{value:new q("#fff2de")},uSnowAccumulation:{value:0},uSnowLineY:{value:530}};return{material:new on({uniforms:o,side:Jn,depthWrite:!0,vertexShader:`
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

      ${In}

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

        // 2. Central Taiwan Mountain Palette
        vec3 colDeepForest  = vec3(0.056, 0.118, 0.058);
        vec3 colMidForest   = vec3(0.112, 0.205, 0.088);
        vec3 colAlpineSage  = vec3(0.202, 0.272, 0.122);
        vec3 colSummitGold  = vec3(0.295, 0.330, 0.165);
        vec3 colSlateCliff  = vec3(0.165, 0.175, 0.168);
        vec3 colScreePale   = vec3(0.365, 0.372, 0.352);

        float macroPatch = wVNoise(vWorldPos.xz * 0.0042) * 0.68 + n0 * 0.32;
        float treelineShift = (macroPatch - 0.5) * 0.22 + grassProv * 0.24 - screeMask * 0.20;
        float grassMask = smoothstep(0.56, 0.86, altNorm + treelineShift) * (1.0 - smoothstep(0.36, 0.60, slope));

        vec3 forestCol = mix(colDeepForest, colMidForest, smoothstep(0.10, 0.68, altNorm + macroPatch * 0.28)) * (0.88 + 0.24 * n0);
        vec3 meadowCol = mix(colAlpineSage, colSummitGold, smoothstep(0.34, 0.86, macroPatch + altNorm * 0.22));
        vec3 albedo = mix(forestCol, meadowCol, grassMask);

        float screeReveal = clamp(screeMask * 0.52 * smoothstep(0.34, 0.78, n0), 0.0, 0.68);
        float cliffRock = smoothstep(0.42, 0.68, slope) * (0.45 + 0.55 * n0);
        float rockMask = clamp(max(cliffRock, screeReveal), 0.0, 0.82);
        vec3 rockCol = mix(colSlateCliff, colScreePale, clamp(screeReveal * 0.85 + smoothstep(0.75, 0.98, altNorm) * 0.26, 0.0, 0.82));
        albedo = mix(albedo, rockCol, rockMask);
        albedo *= mix(1.0, 0.68, uRainFactor);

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

        // Crisp cool alpine shadow ambient vs. bold warm golden sunlit faces (5:1 contrast!)
        vec3 coolShadowSky = mix(uGroundBounce * 0.85, uSkyColor * vec3(0.72, 0.86, 1.10), N.y * 0.5 + 0.5);
        vec3 hemi = coolShadowSky * mix(0.42, 0.62, uRainFactor) * skyAO;
        vec3 direct = uSunColor * (NdotL * 1.18 + pow(NdotL, 3.0) * 0.22) * sunStrength;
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

        // 5. Layered Mountain-Blue Aerial Perspective + Warm Sun Scattering at 06:00 Sunrise
        float hBelow = max(0.0, (uMistBaseY + 125.0) - vWorldPos.y);
        float valleyBand = clamp(hBelow / 175.0, 0.0, 1.0);
        float distFog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist * 0.78);
        float valleyFog = (1.0 - exp(-dist * 0.0020 * uMistBandStrength)) * valleyBand * valleyBand;

        float clearDepthHaze = (1.0 - exp(-dist * 0.00016)) * (1.0 - uRainFactor * 0.8);
        float mistAmt = clamp(max(max(distFog, valleyFog * 0.82), clearDepthHaze * 0.56), 0.0, 0.94);

        float sunAlign = pow(max(dot(viewDir, sunDir), 0.0), 4.0) * (1.0 - uRainFactor * 0.85) * (1.0 - uNightFactor);
        vec3 mountainBlueHaze = mix(uFogColor, uSkyColor * 0.80, 0.38 * (1.0 - uRainFactor * 0.75));
        vec3 aerialTint = mix(mountainBlueHaze, uSunColor * 0.94, sunAlign * 0.34);

        float farEdgeFade = smoothstep(6800.0, 8450.0, dist);
        float finalFog = clamp(max(mistAmt, farEdgeFade), 0.0, 1.0);

        vec3 finalCol = mix(lit, aerialTint, finalFog);
        gl_FragColor = vec4(finalCol, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}function v1(o,t,e){const n=`wuling-foliage-v7-lightshadow-${e.swayStrength.toFixed(3)}-${e.swayHeightScale.toFixed(2)}-${e.sssStrength.toFixed(3)}`;o.customProgramCacheKey=()=>n,o.onBeforeCompile=i=>{i.uniforms.uTime=t.uTime,i.uniforms.uRainFactor=t.uRainFactor,i.uniforms.uFogFactor=t.uFogFactor,i.uniforms.uSunDir=t.uSunDir,i.uniforms.uSunColor=t.uSunColor,i.uniforms.uMistBaseY=t.uMistBaseY,i.uniforms.uMistBandStrength=t.uMistBandStrength,i.uniforms.uMistColor=t.uMistColor,i.uniforms.uFogDensity=t.uFogDensity,i.uniforms.uSnowAccumulation=t.uSnowAccumulation,i.uniforms.uSnowLineY=t.uSnowLineY;const s=e.swayStrength.toFixed(4),a=(1/Math.max(.25,e.swayHeightScale)).toFixed(4),r=e.sssStrength.toFixed(4);i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
         ${In}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
           // Unified single-pass display-space height + distance mist matching terrain 1:1
           float fmDist = length(vFolWorldPos - cameraPosition);
           float fhBelow = max(0.0, (uMistBaseY + 125.0) - vFolWorldPos.y);
           float fBand = clamp(fhBelow / 175.0, 0.0, 1.0);
           float fDistFog = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
           float fValFog = (1.0 - exp(-fmDist * 0.0020 * uMistBandStrength)) * fBand * fBand;
           float fUnified = clamp(max(fDistFog, fValFog * 0.82), 0.0, 0.94);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fUnified);
         #endif`)}}function x1(o){const t={uTime:{value:0},uSunDir:{value:new F(.85,.25,-.45)},uRainFactor:{value:0},uFogFactor:{value:0},uMistBaseY:{value:320},uMistBandStrength:{value:.12},uMistColor:{value:new q("#b6cde0")},uFogDensity:{value:18e-5},uSnowAccumulation:{value:0},uSnowLineY:{value:530},uCliffDiff:{value:o.pbrCliffRock.diff},uCliffNor:{value:o.pbrCliffRock.nor},uMossDiff:{value:o.pbrForestMoss.diff},uMossNor:{value:o.pbrForestMoss.nor},uGrassDiff:{value:o.pbrAlpineGrass.diff},uGrassNor:{value:o.pbrAlpineGrass.nor},uPaleScreeDiff:{value:o.pbrPaleScree.diff}},e=new zt({vertexColors:!0,roughness:.97,metalness:0,flatShading:!1});return e.customProgramCacheKey=()=>"wuling-terrain-v6-lightshadow",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uMistBaseY=t.uMistBaseY,n.uniforms.uMistBandStrength=t.uMistBandStrength,n.uniforms.uMistColor=t.uMistColor,n.uniforms.uFogDensity=t.uFogDensity,n.uniforms.uSnowAccumulation=t.uSnowAccumulation,n.uniforms.uSnowLineY=t.uSnowLineY,n.uniforms.uCliffDiff=t.uCliffDiff,n.uniforms.uCliffNor=t.uCliffNor,n.uniforms.uMossDiff=t.uMossDiff,n.uniforms.uMossNor=t.uMossNor,n.uniforms.uGrassDiff=t.uGrassDiff,n.uniforms.uGrassNor=t.uGrassNor,n.uniforms.uPaleScreeDiff=t.uPaleScreeDiff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         ${In}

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
           float tDist = length(vGeoWorldPos - cameraPosition);
           float hBelow = max(0.0, (uMistBaseY + 125.0) - vGeoWorldPos.y);
           float valleyBand = clamp(hBelow / 175.0, 0.0, 1.0);
           float distFog = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
           float valleyFog = (1.0 - exp(-tDist * 0.0020 * uMistBandStrength)) * valleyBand * valleyBand;
           float unifiedFog = clamp(max(distFog, valleyFog * 0.82), 0.0, 0.94);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, unifiedFog);
         #endif`)},{material:e,uniforms:t}}function M1(){const o={uTime:{value:0},uSunDir:{value:new F(.4,.6,-.6)},uSunColor:{value:new q("#ffe4be")},uSkyColor:{value:new q("#6ca2d4")},uFogColor:{value:new q("#b8cee0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0}};return{material:new on({transparent:!0,depthWrite:!1,side:ze,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:o,vertexShader:`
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

      ${In}

      void main() {
        float downSlope = vStreamData.x;
        float fluxNorm = vStreamData.y;
        float endFade = vStreamData.z;

        // Soft organic feathered banks (u = 0 left bank, 0.5 center, 1.0 right bank) -> ZERO blocky edges!
        float edgeWave = (wVNoise(vec2(vUv.y * 0.35, 2.7)) - 0.5) * 0.12;
        float u = clamp(vUv.x + edgeWave, 0.0, 1.0);
        float bankMask = smoothstep(0.0, 0.24, u) * smoothstep(1.0, 0.76, u);
        float shapeAlpha = bankMask * endFade;
        if (shapeAlpha < 0.015) discard;

        // Smooth continuous flow strictly along downstream vUv.y!
        float speed = mix(2.2, 6.2, smoothstep(0.05, 0.55, downSlope)) * (1.0 + uRainFactor * 0.3);
        vec2 fUv1 = vec2(u * 2.6, vUv.y * 0.24 - uTime * speed * 0.42);
        vec2 fUv2 = vec2(u * 5.2 + 3.1, vUv.y * 0.52 - uTime * speed * 0.68);
        float r1 = wVNoise(fUv1);
        float r2 = wVNoise(fUv2);
        float ripple = r1 * 0.62 + r2 * 0.38;

        // Perturb water normal gently for crisp sunlit alpine creek sparkles
        vec3 N = normalize(vNormal);
        vec3 pN = normalize(N + vec3((r1 - 0.5) * 0.28, 0.0, (r2 - 0.5) * 0.28));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 sunDir = normalize(uSunDir);
        float fresnel = pow(1.0 - max(dot(pN, viewDir), 0.0), 3.0);
        vec3 halfVec = normalize(sunDir + viewDir);
        float spec = pow(max(dot(pN, halfVec), 0.0), 72.0) * 1.15;

        float lightLevel = clamp(uSunDir.y * 1.45 + 0.44, 0.18, 1.0);
        float centerDepth = smoothstep(0.0, 0.45, min(u, 1.0 - u)) * (0.45 + 0.55 * fluxNorm);

        // Authentic crystal-clear Taiwanese mountain creek jade-emerald-turquoise tones
        vec3 shallowCreek = vec3(0.14, 0.42, 0.40) * lightLevel;
        vec3 deepCreek    = vec3(0.04, 0.20, 0.24) * lightLevel;
        vec3 waterCol = mix(shallowCreek, deepCreek, centerDepth);
        waterCol = mix(waterCol, uSkyColor * (0.45 + 0.40 * lightLevel), clamp(fresnel * 0.50, 0.0, 0.62));

        // Subtle delicate bubbly rapids & silk cascade foam (strictly capped — NEVER glaring solid white slabs!)
        float bankBubble = (1.0 - smoothstep(0.12, 0.36, min(u, 1.0 - u))) * smoothstep(0.42, 0.78, ripple) * 0.36;
        float rapidStreak = smoothstep(0.14, 0.48, downSlope) * smoothstep(0.36, 0.76, ripple) * 0.62;
        float cascadeSilk = smoothstep(0.38, 0.78, downSlope) * (0.35 + 0.45 * smoothstep(0.28, 0.72, r2));
        float totalFoam = clamp(bankBubble + rapidStreak + cascadeSilk, 0.0, 0.78);

        vec3 foamTint = mix(uFogColor * 0.78, vec3(0.76, 0.84, 0.86) * (0.72 + 0.28 * lightLevel), lightLevel);
        vec3 finalCol = mix(waterCol, foamTint, totalFoam);
        finalCol += uSunColor * spec * (1.0 - totalFoam * 0.45) * lightLevel;

        // Translucent natural water alpha (feathers softly into rocky banks!)
        float alpha = clamp(mix(0.68, 0.90, max(centerDepth * 0.75, totalFoam)) * shapeAlpha, 0.0, 0.92);

        // Fast zero-noise analytical mist matching terrain & sky
        float wDist = length(vWorldPos - cameraPosition);
        float hBelow = max(0.0, (uMistBaseY + 125.0) - vWorldPos.y);
        float valleyBand = clamp(hBelow / 175.0, 0.0, 1.0);
        float distFog = 1.0 - exp(-uFogDensity * uFogDensity * wDist * wDist * 0.78);
        float valleyFog = (1.0 - exp(-wDist * 0.0020 * uMistBandStrength)) * valleyBand * valleyBand;
        float mistAmt = clamp(max(distFog, valleyFog * 0.82), 0.0, 0.92);
        finalCol = mix(finalCol, uFogColor, mistAmt);

        gl_FragColor = vec4(finalCol, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:o}}function y1(o){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSkyColor:{value:new q("#7ca6c8")},uSunDir:{value:new F(.4,.5,-.6)},uSunColor:{value:new q("#fff2dc")},uHeadlightPos:{value:new F},uHeadlightDir:{value:new F(0,0,-1)},uHeadlightOn:{value:0},uAsphaltMicro:{value:o.pbrAsphalt.diff},uSnowAccumulation:{value:0},uSnowLineY:{value:530},uFrostRoughnessBoost:{value:0}},e=new zt({map:o.roadColor,roughnessMap:o.roadRoughness,bumpMap:o.roadBump,bumpScale:.032,roughness:.9,metalness:.02});return e.customProgramCacheKey=()=>"wuling-wet-asphalt-v4-snow",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uSkyColor=t.uSkyColor,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uSunColor=t.uSunColor,n.uniforms.uHeadlightPos=t.uHeadlightPos,n.uniforms.uHeadlightDir=t.uHeadlightDir,n.uniforms.uHeadlightOn=t.uHeadlightOn,n.uniforms.uAsphaltMicro=t.uAsphaltMicro,n.uniforms.uSnowAccumulation=t.uSnowAccumulation,n.uniforms.uSnowLineY=t.uSnowLineY,n.uniforms.uFrostRoughnessBoost=t.uFrostRoughnessBoost,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
         attribute float aLaneLat;
         varying vec3 vRoadWorldPos;
         varying vec3 vRoadWorldNormal;
         varying float vLaneLat;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vRoadWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vRoadWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
         vLaneLat = aLaneLat;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
         varying vec3 vRoadWorldPos;
         varying vec3 vRoadWorldNormal;
         varying float vLaneLat;
         ${In}

         float puddleRipplesFast(vec2 wp, float t) {
           vec2 p = wp * 1.4;
           vec2 cell = floor(p);
           vec2 local = fract(p) - 0.5;
           float rnd = wHash21(cell);
           float phase = fract(t * (1.1 + rnd * 0.45) + rnd * 6.28);
           vec2 center = (vec2(wHash21(cell + 17.3), wHash21(cell + 43.1)) - 0.5) * 0.44;
           float d = length(local - center);
           return sin((d - phase * 0.42) * 34.0) * exp(-d * 8.5) * (1.0 - phase) * smoothstep(0.0, 0.08, phase);
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         // Crisp CC0 weathered aggregate tarmac grain over road markings
         vec3 microGrain = texture2D(uAsphaltMicro, vRoadWorldPos.xz * 0.17).rgb;
         float grainLuma = dot(microGrain, vec3(0.333));
         diffuseColor.rgb *= mix(0.86, 1.14, grainLuma);

         float roadWet = clamp(uRainFactor * 0.96 + uFogFactor * 0.20, 0.0, 1.0);
         float puddleMask = 0.0;
         if (uRainFactor > 0.02) {
           float pNoise = wVNoise(vRoadWorldPos.xz * 0.14 + vec2(3.1, -4.7));
           puddleMask = smoothstep(0.46, 0.72, pNoise) * uRainFactor;
         }

         if (roadWet > 0.01) {
           diffuseColor.rgb *= mix(1.0, 0.50, roadWet);
           vec3 viewDirW = normalize(cameraPosition - vRoadWorldPos);
           float fresnel = pow(1.0 - max(dot(normalize(vRoadWorldNormal), viewDirW), 0.0), 4.0);
           float rip = puddleMask > 0.05 ? puddleRipplesFast(vRoadWorldPos.xz, uTime) : 0.0;
           vec3 skyRefl = uSkyColor * (0.28 + 0.16 * clamp(rip * 2.0 + 0.5, 0.0, 1.1));
           diffuseColor.rgb = mix(diffuseColor.rgb, skyRefl, clamp(fresnel * (roadWet * 0.18 + puddleMask * 0.24), 0.0, 0.30));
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
           // Slightly darken damp tracks for contrast next to bright frost
           diffuseColor.rgb *= mix(1.0, 0.76, inWheelRut * rSnowAlt * uSnowAccumulation);
           vec3 frostSnow = mix(vec3(0.64, 0.72, 0.80), vec3(0.75, 0.82, 0.89), rNoise);
           diffuseColor.rgb = mix(diffuseColor.rgb, frostSnow, snowMask);
         }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         float rWet2 = clamp(uRainFactor + uFogFactor * 0.18, 0.0, 1.0);
         float pMask2 = uRainFactor > 0.02 ? smoothstep(0.46, 0.72, wVNoise(vRoadWorldPos.xz * 0.14 + vec2(3.1, -4.7))) * uRainFactor : 0.0;
         float roadRough = clamp(mix(max(roughnessFactor, 0.84), mix(0.42, 0.16, pMask2), rWet2), 0.14, 0.96);
         if (uSnowAccumulation > 0.005 || uFrostRoughnessBoost > 0.005) {
           float rfAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoadWorldPos.y);
           float rfShoulder = smoothstep(2.55, 3.6, abs(vLaneLat));
           float rfMask = clamp(rfShoulder * rfAlt * uSnowAccumulation, 0.0, 1.0);
           float icyRut = clamp((1.0 - rfShoulder) * uFrostRoughnessBoost * rfAlt, 0.0, 0.65);
           roadRough = mix(roadRough, 0.86, rfMask);
           roadRough = mix(roadRough, 0.34, icyRut);
         }
         roughnessFactor = roadRough;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
         // Drifting overhead cloud shadows gliding naturally across the mountain highway!
         vec2 rCloudUv = vRoadWorldPos.xz * 0.0021 + vec2(uTime * 0.0085, -uTime * 0.0045);
         float rCloudField = wVNoise(rCloudUv) * 0.68 + wVNoise(rCloudUv * 2.15 + 4.3) * 0.32;
         float rCloudShadow = mix(1.0 - 0.34 * (1.0 - uRainFactor * 0.85), 1.0, smoothstep(0.30, 0.72, rCloudField));
         reflectedLight.directDiffuse *= rCloudShadow;
         reflectedLight.indirectDiffuse *= mix(vec3(0.86, 0.93, 1.06), vec3(1.0), rCloudShadow);

         // Prevent dry asphalt from catching harsh low-sun white mirror glare; unlock sheen only when wet
         float roadSpecGate = mix(0.20, 0.72, uRainFactor) * rCloudShadow;
         reflectedLight.directSpecular *= roadSpecGate;
         reflectedLight.indirectSpecular *= roadSpecGate;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
             totalEmissiveRadiance += vec3(1.0, 0.92, 0.75) * beam * wetGlint * uRainFactor * 0.13;
           }
         }`)},{material:e,uniforms:t}}function w1(o){const{material:t,uniforms:e}=y1(o),{material:n,uniforms:i}=x1(o),{material:s,uniforms:a}=g1(),{material:r,uniforms:l}=M1(),c={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSunDir:{value:new F(.4,.6,-.6)},uSunColor:{value:new q("#fff4df")},uMistBaseY:{value:360},uMistBandStrength:{value:.45},uMistColor:{value:new q("#9ab2c2")},uFogDensity:{value:8e-4},uSnowAccumulation:{value:0},uSnowLineY:{value:530}},u=[],h=[],p=Ct=>(u.push(Ct),Ct),f=Ct=>(h.push(Ct),Ct),g=f(new zt({map:o.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),x=f(new zt({color:new q("#a4a8a4"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new Bt(.45,.45),roughnessMap:o.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:ze})),m=f(new zt({color:new q("#b4b8b2"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new Bt(.55,.55),roughnessMap:o.pbrConcreteMoss.rough,roughness:.88,metalness:.03,side:ze})),d=f(new zt({map:o.tunnelLiner,roughness:.84,metalness:.04,side:ze})),y=f(new zt({color:new q("#9ea59d"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new Bt(.85,.85),roughnessMap:o.pbrConcreteMoss.rough,roughness:.92,metalness:.02,side:ze})),M=f(new zt({color:"#282e32",roughness:.55,metalness:.5})),v=f(new zt({color:"#fff5dc",emissive:"#ffda8c",emissiveIntensity:3.2,roughness:.2})),b=f(new zt({color:"#d2f4e2",emissive:"#34d399",emissiveIntensity:1.5,roughness:.25})),S=f(new zt({map:o.tunnelClearanceSign,emissiveMap:o.tunnelClearanceSign,emissive:"#ffe082",emissiveIntensity:.28,roughness:.42})),E=f(new zt({color:"#c2cacf",roughness:.36,metalness:.64,side:ze})),R=f(new zt({color:"#70787e",roughness:.6,metalness:.5})),_=f(new zt({color:"#f59e1d",emissive:"#ffaa1e",emissiveIntensity:.25,roughness:.25,metalness:.15})),w=(Ct,Kt)=>f(new zt({map:Ct.diff,normalMap:Ct.nor,normalScale:new Bt(1,1),roughnessMap:Ct.rough,color:new q(Kt),roughness:.94,metalness:0})),T=w(o.pbrCypressBark,"#9c8372"),N=w(o.pbrHinokiBark,"#a68d76"),k=w(o.pbrPineBark,"#8f7562"),W=w(o.pbrHardwoodBark,"#9a9086"),O=w(o.pbrCypressBark,"#524438"),H=(Ct,Kt,Ee,Ae,we,Ze="#ffffff")=>{const Je=f(new zt({map:Ct,color:new q(Ze),vertexColors:!0,alphaTest:Kt,side:ze,roughness:.9,metalness:0}));return v1(Je,c,{swayStrength:Ee,swayHeightScale:Ae,sssStrength:we}),Je},nt=H(o.cypressScaleAlpha,.36,.14,14,.18),V=H(o.firBoughAlpha,.36,.13,12,.18),it=H(o.firBoughAlpha,.36,.12,14,.16,"#dbe8dc"),j=H(o.pineNeedleTuftAlpha,.34,.15,11,.2),Z=H(o.broadleafCanopyAlpha,.36,.16,9.5,.22),at=H(o.broadleafCanopyAlpha,.36,.18,8.5,.24,"#e2ebd2"),_t=H(o.mapleLeafAlpha,.36,.17,9,.24),D=H(o.beechGoldenLeafAlpha,.36,.16,9.5,.24),X=H(o.rhododendronBloomAlpha,.36,.1,2.4,.2),tt=H(o.fernFrondAlpha,.34,.12,1.8,.28),ot=H(o.giantAroidLeafAlpha,.34,.11,1.6,.24),ut=H(o.yushanCaneMatAlpha,.32,.18,1.4,.28),wt=H(o.miscanthusPlumeAlpha,.3,.22,1.9,.3),Rt=H(o.alpineWildflowerAlpha,.34,.12,1.4,.22),Lt=H(o.cypressScaleAlpha,.36,.08,2.2,.18,"#dce6d4"),rt={redCypress:{id:"redCypress",trunkGeo:p(S1()),trunkMat:T,foliageGeo:p(_1()),foliageMat:nt,castShadow:!0,useFoliageTint:!0},hinokiCypress:{id:"hinokiCypress",trunkGeo:p(b1()),trunkMat:N,foliageGeo:p(T1()),foliageMat:nt,castShadow:!0,useFoliageTint:!0},taiwanFir:{id:"taiwanFir",trunkGeo:p(E1()),trunkMat:N,foliageGeo:p(A1()),foliageMat:V,castShadow:!0,useFoliageTint:!0},taiwanHemlock:{id:"taiwanHemlock",trunkGeo:p(C1()),trunkMat:k,foliageGeo:p(R1()),foliageMat:V,castShadow:!0,useFoliageTint:!0},taiwanPine:{id:"taiwanPine",trunkGeo:p(P1()),trunkMat:k,foliageGeo:p(L1()),foliageMat:j,castShadow:!0,useFoliageTint:!0},taiwanSpruce:{id:"taiwanSpruce",trunkGeo:p(D1()),trunkMat:N,foliageGeo:p(I1()),foliageMat:it,castShadow:!0,useFoliageTint:!0},redMaple:{id:"redMaple",trunkGeo:p(Ya(5,.24)),trunkMat:W,foliageGeo:p(zo(4.4,5.4)),foliageMat:_t,castShadow:!1,useFoliageTint:!0},taiwanBeech:{id:"taiwanBeech",trunkGeo:p(Ya(5.6,.28)),trunkMat:W,foliageGeo:p(zo(4.9,6.2)),foliageMat:D,castShadow:!1,useFoliageTint:!0},alpineOak:{id:"alpineOak",trunkGeo:p(Ya(5.8,.34)),trunkMat:W,foliageGeo:p(zo(5.2,6.4)),foliageMat:Z,castShadow:!0,useFoliageTint:!0},taiwanAlder:{id:"taiwanAlder",trunkGeo:p(F1()),trunkMat:W,foliageGeo:p(zo(3.8,5.8)),foliageMat:at,castShadow:!1,useFoliageTint:!0},treeFern:{id:"treeFern",trunkGeo:p(N1()),trunkMat:O,foliageGeo:p(U1()),foliageMat:tt,castShadow:!1,useFoliageTint:!0},yushanJuniper:{id:"yushanJuniper",trunkGeo:null,trunkMat:null,foliageGeo:p(k1()),foliageMat:Lt,castShadow:!1,useFoliageTint:!0},alpineRhododendron:{id:"alpineRhododendron",trunkGeo:null,trunkMat:null,foliageGeo:p(z1()),foliageMat:X,castShadow:!1,useFoliageTint:!0},ravineFern:{id:"ravineFern",trunkGeo:null,trunkMat:null,foliageGeo:p(O1()),foliageMat:tt,castShadow:!1,useFoliageTint:!0},giantAroid:{id:"giantAroid",trunkGeo:null,trunkMat:null,foliageGeo:p(B1()),foliageMat:ot,castShadow:!1,useFoliageTint:!0},yushanCane:{id:"yushanCane",trunkGeo:null,trunkMat:null,foliageGeo:p($a(1.75,1.32)),foliageMat:ut,castShadow:!1,useFoliageTint:!0},alpineMiscanthus:{id:"alpineMiscanthus",trunkGeo:null,trunkMat:null,foliageGeo:p($a(1.85,1.88)),foliageMat:wt,castShadow:!1,useFoliageTint:!0},alpineWildflower:{id:"alpineWildflower",trunkGeo:null,trunkMat:null,foliageGeo:p($a(1.25,1.02)),foliageMat:Rt,castShadow:!1,useFoliageTint:!0}},It=p(G1()),U=f(new zt({vertexColors:!0,map:o.pbrPaleScree.diff,normalMap:o.pbrPaleScree.nor,normalScale:new Bt(.85,.85),roughness:.9,metalness:.05,flatShading:!0})),Ft=p(H1()),pt=f(new zt({vertexColors:!0,map:o.pbrCliffRock.diff,roughness:.36,metalness:.12,flatShading:!1})),mt=p(W1()),lt=f(new zt({vertexColors:!0,roughness:.84,metalness:.12})),St=p(new Be(18,16)),ft=f(new Fi({map:o.mistWispAlpha,color:new q("#dfebf2"),transparent:!0,opacity:.42,depthWrite:!1,side:ze})),P=p(new bt(.16,.045,.18)),A=f(new zt({color:"#f4b420",emissive:"#ffaa14",emissiveIntensity:.15,roughness:.3,metalness:.2})),I=f(new zt({color:"#eef2f0",emissive:"#e6f2ff",emissiveIntensity:.12,roughness:.3,metalness:.2})),L=f(new zt({map:o.chevronRight,emissiveMap:o.chevronRight,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),G=f(new zt({map:o.chevronLeft,emissiveMap:o.chevronLeft,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),B=f(new zt({map:o.goreChevron,emissiveMap:o.goreChevron,emissive:"#ffd044",emissiveIntensity:.14,roughness:.4,metalness:.1})),$=f(new zt({color:"#8c9498",roughness:.55,metalness:.55})),K=f(new zt({color:"#e65d1e",emissive:"#ff7226",emissiveIntensity:.1,roughness:.4})),dt=f(new zt({color:"#e85f1c",roughness:.45,metalness:.12})),Ot=f(new zt({color:"#c8d4dc",roughness:.08,metalness:.92})),vt=f(new zt({map:o.shotcreteGrid,roughness:.92,metalness:.02,side:ze})),At=f(new zt({map:o.rockfallNet,alphaTest:.28,transparent:!0,roughness:.45,metalness:.65,side:ze})),kt=f(new zt({map:o.snowChainSign,emissiveMap:o.snowChainSign,emissive:"#ffd260",emissiveIntensity:.08,roughness:.4,metalness:.1})),Gt={uSnowAccumulation:{value:0},uSnowLineY:{value:530}},Ut=f(new zt({color:new q("#868d89"),map:o.pbrConcreteMoss.diff,roughness:.9,metalness:.02,side:ze}));Ut.customProgramCacheKey=()=>"wuling-snow-roof-cap-v1",Ut.onBeforeCompile=Ct=>{Ct.uniforms.uSnowAccumulation=Gt.uSnowAccumulation,Ct.uniforms.uSnowLineY=Gt.uSnowLineY,Ct.vertexShader=Ct.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCapWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCapWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Ct.fragmentShader=Ct.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnowAccumulation;
uniform float uSnowLineY;
varying vec3 vCapWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
         if (uSnowAccumulation > 0.01) {
           float capAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vCapWorldPos.y);
           float capAmt = clamp(capAlt * uSnowAccumulation * 0.95, 0.0, 0.94);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.83, 0.90), capAmt);
         }`)};const oe=f(new zt({color:new q("#c2c4be"),map:o.pbrConcreteMoss.diff,roughness:.9,metalness:.02,side:ze})),le=f(new zt({color:new q("#8e6442"),map:o.pbrHinokiBark.diff,roughness:.85,metalness:.02})),fe=f(new zt({color:new q("#273b44"),roughness:.56,metalness:.32,side:ze}));fe.customProgramCacheKey=()=>"wuling-lodge-roof-snow-v1",fe.onBeforeCompile=Ct=>{Ct.uniforms.uSnowAccumulation=Gt.uSnowAccumulation,Ct.uniforms.uSnowLineY=Gt.uSnowLineY,Ct.vertexShader=Ct.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoofWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vRoofWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Ct.fragmentShader=Ct.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnowAccumulation;
uniform float uSnowLineY;
varying vec3 vRoofWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
         if (uSnowAccumulation > 0.01) {
           float rAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoofWorldPos.y);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.83, 0.90), clamp(rAlt * uSnowAccumulation * 0.9, 0.0, 0.9));
         }`)};const Q=f(new zt({color:new q("#34424c"),emissive:new q("#ffc470"),emissiveIntensity:.14,roughness:.25,metalness:.2})),Wt=f(new zt({color:new q("#343c42"),roughness:.44,metalness:.65})),xt=f(new zt({color:new q("#e8edf0"),roughness:.72,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Tt=[T,N,k,W,O];return{roadMaterial:t,wetAsphaltUniforms:e,roadStencilMaterial:g,terrainMaterial:n,terrainUniforms:i,distantMountainMaterial:s,distantMountainUniforms:a,concreteCurbMaterial:x,bridgeConcreteMaterial:m,tunnelLinerMaterial:d,tunnelPortalMaterial:y,tunnelLightFixtureMaterial:M,tunnelLightEmissiveMaterial:v,tunnelMarkerMaterial:b,tunnelClearanceMaterial:S,guardrailSteelMaterial:E,guardrailPostMaterial:R,guardrailDiscMaterial:_,streamMaterial:r,streamUniforms:l,floraCatalog:rt,boulderGeometry:It,boulderMaterial:U,riverBoulderGeometry:Ft,riverBoulderMaterial:pt,cabinGeometry:mt,cabinMaterial:lt,waterfallSprayGeometry:St,waterfallSprayMaterial:ft,catEyeAmberMaterial:A,catEyeWhiteMaterial:I,catEyeGeometry:P,chevronRightMaterial:L,chevronLeftMaterial:G,goreChevronMaterial:B,signPostMaterial:$,delineatorMaterial:K,mirrorHoodMaterial:dt,mirrorGlassMaterial:Ot,shotcreteGridMaterial:vt,rockfallNetMaterial:At,snowChainSignMaterial:kt,snowShedRoofCapMaterial:Ut,washedAggregateMaterial:oe,cypressTimberMaterial:le,lodgeRoofMaterial:fe,lodgeWindowMaterial:Q,overlookDarkMetalMaterial:Wt,turnoutGuideStripeMaterial:xt,snowRoofUniforms:Gt,foliageUniforms:c,setReflectorGlow:(Ct,Kt,Ee)=>{const Ae=Math.max(Ct,Kt*.65,Ee*.52);A.emissiveIntensity=.14+Ae*2.5,I.emissiveIntensity=.12+Ae*2,_.emissiveIntensity=.22+Ae*2.2,L.emissiveIntensity=.08+Ae*.78,G.emissiveIntensity=.08+Ae*.78,B.emissiveIntensity=.14+Ae*.9,K.emissiveIntensity=.08+Ae*.9,kt.emissiveIntensity=.08+Ae*.55,Q.emissiveIntensity=.12+Math.max(Ct*2.2,Kt*.9,Ee*.65),y.roughness=.92-Ee*.36,U.roughness=.9-Ee*.44;for(const we of Tt)we.roughness=.94-Ee*.34},dispose:()=>{t.dispose(),n.dispose(),s.dispose(),r.dispose();for(const Ct of u)Ct.dispose();for(const Ct of h)Ct.dispose()}}}function Nn(o){let t=0;const e=o.map(l=>{const c=l.index?l.toNonIndexed():l.clone();if(!c.attributes.uv){const u=c.attributes.position.count;c.setAttribute("uv",new ce(new Float32Array(u*2),2))}return c.computeVertexNormals(),t+=c.attributes.position.count,l.dispose(),c}),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*2);let a=0;for(const l of e){const c=l.attributes.position,u=l.attributes.normal,h=l.attributes.uv;for(let p=0;p<c.count;p++){const f=(a+p)*3,g=(a+p)*2;n[f]=c.getX(p),n[f+1]=c.getY(p),n[f+2]=c.getZ(p),i[f]=u.getX(p),i[f+1]=u.getY(p),i[f+2]=u.getZ(p),s[g]=h.getX(p),s[g+1]=h.getY(p)}a+=c.count,l.dispose()}const r=new ke;return r.setAttribute("position",new ce(n,3)),r.setAttribute("normal",new ce(i,3)),r.setAttribute("uv",new ce(s,2)),r}function ul(o){let t=0;const e=o.map(({geo:c,color:u})=>{const h=c.index?c.toNonIndexed():c.clone();return t+=h.attributes.position.count,c.dispose(),{g:h,color:u}}),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t*2);let r=0;for(const{g:c,color:u}of e){c.computeVertexNormals();const h=c.attributes.position,p=c.attributes.normal,f=c.attributes.uv;for(let g=0;g<h.count;g++){const x=(r+g)*3,m=(r+g)*2,d=h.getY(g),y=p.getY(g);n[x]=h.getX(g),n[x+1]=d,n[x+2]=h.getZ(g),i[x]=p.getX(g),i[x+1]=y,i[x+2]=p.getZ(g),f&&(a[m]=f.getX(g),a[m+1]=f.getY(g));const M=.84+Math.max(0,y)*.16+Math.min(.14,Math.max(0,d*.012));s[x]=Math.min(1,u.r*M),s[x+1]=Math.min(1,u.g*M),s[x+2]=Math.min(1,u.b*M)}r+=h.count,c.dispose()}const l=new ke;return l.setAttribute("position",new ce(n,3)),l.setAttribute("normal",new ce(i,3)),l.setAttribute("color",new ce(s,3)),l.setAttribute("uv",new ce(a,2)),l}function xn(o,t,e,n=.56,i=.44){const s=Nn(o),a=s.attributes.position,r=s.attributes.normal,l=new Float32Array(a.count*3),c=1/Math.max(.5,e);for(let u=0;u<a.count;u++){const h=a.getX(u),p=a.getY(u),f=a.getZ(u),g=h,x=(p-t)*.85,m=f;let d=g,y=x+e*i,M=m;const v=Math.hypot(d,y,M)||1;d/=v,y/=v,M/=v,r.setXYZ(u,d,y,M);const b=Math.min(1,Math.hypot(g,x,m)*c),S=Math.min(1,Math.max(0,(p-(t-e*.9))/(e*1.85))),E=Math.min(1.06,n+(1-n)*(b*.55+S*.45));l[u*3]=E,l[u*3+1]=E,l[u*3+2]=E}return s.setAttribute("color",new ce(l,3)),s}function vn(o,t,e,n,i,s,a){const r=i*1.16,l=s*1.12;for(let c=0;c<2;c++){const u=new Be(r,l);u.rotateX(c===0?.22:-.22),u.rotateY(a+c*1.57),u.translate(t,e,n),o.push(u)}}function S1(){const o=[],t=new Se(.55,1.15,10.5,6);t.translate(0,3.6,0),o.push(t);const e=new Se(.2,.55,8.2,5);return e.rotateZ(.03),e.translate(.12,12.2,.04),o.push(e),Nn(o)}function _1(){const o=[];return[{x:0,y:7.6,z:0,w:6.8,h:5.4},{x:2.3,y:9.2,z:1.5,w:5.4,h:4.5},{x:-2.2,y:9.6,z:1.2,w:5.4,h:4.5},{x:.2,y:11.4,z:-2.2,w:5.4,h:4.5},{x:.1,y:14.8,z:.1,w:5.8,h:5}].forEach((e,n)=>vn(o,e.x,e.y,e.z,e.w,e.h,n*1.17)),xn(o,11,6.2,.54,.48)}function b1(){const o=new Se(.1,.36,11.5,5);return o.translate(0,4.4,0),Nn([o])}function T1(){const o=[];return[{x:0,y:4.4,z:0,w:5.8,h:5},{x:1.2,y:6,z:.8,w:4.5,h:4.2},{x:-1.1,y:6.4,z:-.8,w:4.5,h:4.2},{x:0,y:8.8,z:0,w:4.4,h:4.4},{x:0,y:12.2,z:0,w:3.1,h:3.6}].forEach((e,n)=>vn(o,e.x,e.y,e.z,e.w,e.h,n*.93)),xn(o,8,5.2,.54,.5)}function E1(){const o=new Se(.08,.3,10.2,5);return o.translate(0,3.8,0),Nn([o])}function A1(){const o=[];return[{x:0,y:3.8,z:0,w:5.6,h:4.4},{x:1.2,y:5.4,z:-.9,w:4.2,h:3.8},{x:-1.2,y:5.8,z:.9,w:4.2,h:3.8},{x:0,y:8.2,z:0,w:4.2,h:3.8},{x:0,y:10.8,z:0,w:2.9,h:3.2}].forEach((e,n)=>vn(o,e.x,e.y,e.z,e.w,e.h,n*1.29)),xn(o,7.2,4.6,.54,.48)}function C1(){const o=[],t=new Se(.24,.44,5.4,6);t.rotateZ(.16),t.translate(.32,1.6,0),o.push(t);const e=new Se(.14,.24,4.8,6);return e.rotateZ(-.14),e.rotateX(.08),e.translate(.55,6.2,.2),o.push(e),Nn(o)}function R1(){const o=[];return[{x:1.9,y:6.2,z:.9,w:4.6,h:3.4},{x:-1.5,y:7,z:1.3,w:4.4,h:3.4},{x:.3,y:7.4,z:-1.8,w:4.6,h:3.4},{x:.4,y:8.8,z:.2,w:5.4,h:3.8}].forEach((e,n)=>vn(o,e.x,e.y,e.z,e.w,e.h,n*1.41)),xn(o,7.4,4.2,.56,.52)}function P1(){const o=[],t=new Se(.22,.38,6,6);t.rotateZ(-.13),t.translate(-.28,2,0),o.push(t);const e=new Se(.1,.22,4.8,6);return e.rotateZ(.2),e.translate(-.1,6.8,.1),o.push(e),Nn(o)}function L1(){const o=[];return[{x:1.7,y:6.8,z:1.2,w:4.4,h:3.4},{x:-1.8,y:7.4,z:.7,w:4.4,h:3.4},{x:.2,y:8.2,z:-1.7,w:4.4,h:3.4},{x:.1,y:9.4,z:.1,w:5,h:3.8}].forEach((e,n)=>vn(o,e.x,e.y,e.z,e.w,e.h,n*1.07)),xn(o,8,4,.58,.5)}function D1(){const o=new Se(.06,.28,12.2,6);return o.translate(0,4.8,0),Nn([o])}function I1(){const o=[];return[{x:0,y:3.2,z:0,w:4.4,h:4},{x:.8,y:5.6,z:.5,w:3.8,h:3.6},{x:-.7,y:6,z:-.6,w:3.8,h:3.6},{x:0,y:8.6,z:0,w:3.4,h:3.4},{x:0,y:11,z:0,w:2.6,h:3},{x:0,y:13,z:0,w:1.9,h:2.6}].forEach((e,n)=>vn(o,e.x,e.y,e.z,e.w,e.h,n*.87)),xn(o,7.6,4.8,.54,.48)}function Ya(o,t){const e=[],n=o*.72,i=new Se(t*.48,t,n,6);i.translate(0,n*.5-1.1,0),e.push(i);for(let s=0;s<3;s++){const a=s/3*Math.PI*2+.5,r=new Se(t*.22,t*.44,n*.56,5);r.translate(0,n*.28,0),r.rotateX(.58),r.rotateY(a),r.translate(0,n*.62-.5,0),e.push(r)}return Nn(e)}function F1(){const o=[];for(let t=0;t<2;t++){const e=new Se(.08,.17,6.2,5);e.rotateZ(t===0?.08:-.1),e.translate(t===0?.22:-.24,2.1,0),o.push(e)}return Nn(o)}function zo(o,t){const e=[],n=t*.78,i=o*1.28;return[{x:0,y:n,z:0,w:i,h:i*.92},{x:i*.34,y:n-.85,z:i*.22,w:i*.86,h:i*.8},{x:-i*.34,y:n-.8,z:-i*.2,w:i*.86,h:i*.8},{x:-.1,y:n+1.35,z:.1,w:i*.84,h:i*.78}].forEach((a,r)=>vn(e,a.x,a.y,a.z,a.w,a.h,r*1.13)),xn(e,n+.1,i*.68,.56,.46)}function N1(){const o=new Se(.13,.24,4.4,6);return o.rotateZ(.06),o.translate(.1,1.4,0),Nn([o])}function U1(){const o=[];return vn(o,.2,3.65,0,4.2,2.35,.2),vn(o,.2,4.05,0,3.6,2,1.3),xn(o,3.7,2.2,.62,.55)}function k1(){const o=[];return vn(o,0,1.15,0,3.25,2.45,.2),vn(o,.85,.9,.45,2.55,1.95,1.25),xn(o,1,1.9,.58,.5)}function z1(){const o=[];return vn(o,0,1.35,0,3.55,2.85,.15),vn(o,.9,1.08,.5,2.75,2.3,1.1),xn(o,1.2,2.05,.58,.48)}function O1(){const o=[];for(let t=0;t<2;t++){const e=new Be(2.35,1.75);e.translate(0,.74,0),e.rotateX(.16),e.rotateY(t*1.57+.2),o.push(e)}return xn(o,.75,1.35,.66,.65)}function B1(){const o=[];for(let t=0;t<2;t++){const e=new Be(2.25,1.95);e.translate(0,.84,0),e.rotateX(.14),e.rotateY(t*1.57+.4),o.push(e)}return xn(o,.85,1.35,.62,.6)}function $a(o,t){const e=[],n=o*1.24,i=t*1.1;for(let s=0;s<2;s++){const a=new Be(n,i,1,1);a.translate(0,i*.46,0),a.rotateY(s*1.57+.18),e.push(a)}return xn(e,i*.45,Math.max(n,i)*.62,.68,.85)}function G1(){const o=[],t=new sa(1,1);t.scale(1.28,.76,1.05);const e=t.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),s=e.getY(n),a=e.getZ(n),r=.85+.3*Math.sin(i*5.2+a*3.8+s*4.1);e.setXYZ(n,i*r,s*(.9+.16*Math.cos(i*4)),a*r)}return t.computeVertexNormals(),o.push({geo:t,color:new q("#8e918c")}),ul(o)}function H1(){const o=[],t=new sl(1,1);return t.scale(1.25,.56,1.04),o.push({geo:t,color:new q("#3a4246")}),ul(o)}function W1(){const o=[],t=new q("#8c7450"),e=new q("#52422d"),n=new q("#28443c"),i=new q("#6b706d"),s=new bt(8.6,2.6,6.2);s.translate(0,-.5,0),o.push({geo:s,color:i});const a=new bt(8.2,3.1,5.8);a.translate(0,2.2,0),o.push({geo:a,color:t});const r=new bt(9.2,.24,3.8);r.rotateX(.32),r.translate(0,4.2,-1.65),o.push({geo:r,color:n});const l=new bt(9.2,.24,3.8);l.rotateX(-.32),l.translate(0,4.2,1.65),o.push({geo:l,color:n});const c=new bt(1.2,2.1,.15);c.translate(-1.4,1.75,2.95),o.push({geo:c,color:e});for(const u of[1.2,2.8]){const h=new bt(1.05,.88,.14);h.translate(u,2.3,2.95),o.push({geo:h,color:new q("#263238")})}return ul(o)}class V1{root=new de;network;assets;tileManager;distantLOD;textures;quality;roadChunks=new Map;junctionVisuals=new Map;lastStreamX=Number.NaN;lastStreamZ=Number.NaN;lastStreamGraphVer=-1;lastSnowSignsVisible=!1;cloudSeaMesh;cloudSeaMaterial;cloudSeaUniforms;valleyMistMesh=null;valleyMistMat;valleyMistUniforms;valleyMistSeeds=[];forestMistMesh=null;forestMistMat;forestMistUniforms;forestMistSeeds=[];rainSystem;snowSystem;tunnelLightNear;tunnelLightAhead;tmpMat=new ue;tmpQuat=new sn;tmpPos=new F;tmpScale=new F;yAxis=new F(0,1,0);constructor(t,e,n){this.textures=e,this.quality=n,this.network=new Fc(t),this.assets=w1(e),this.tileManager=new m1(t,this.network,this.assets,n),this.root.add(this.tileManager.root),this.distantLOD=new t1(this.network.tectonic,this.assets.distantMountainMaterial,this.tileManager.getCoverageRadiusMeters()),this.root.add(this.distantLOD.root);const{mesh:i,material:s,uniforms:a}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=s,this.cloudSeaUniforms=a,this.root.add(this.cloudSeaMesh);const r=Hc();this.valleyMistMat=r.material,this.valleyMistUniforms=r.uniforms;const l=Hc();this.forestMistMat=l.material,this.forestMistUniforms=l.uniforms,this.rebuildMistSystems(n.cloudPuffs);const c=n.id==="low"?1400:n.id==="ultra"?3600:2600;this.rainSystem=hv(c),this.root.add(this.rainSystem.mesh),this.snowSystem=Ec(n.snowFlakes),this.root.add(this.snowSystem.mesh),this.tunnelLightNear=new tc(16767126,0,44,1.35),this.tunnelLightAhead=new tc(16767126,0,52,1.35),this.root.add(this.tunnelLightNear,this.tunnelLightAhead);const u=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(u),this.distantLOD.update(u,!0),this.updateStreaming(this.network.rootEdgeId,0,u,!0)}resetSeed(t){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.network=new Fc(t),this.lastStreamX=Number.NaN,this.lastStreamZ=Number.NaN,this.lastStreamGraphVer=-1,this.tileManager.resetWorld(t,this.network),this.distantLOD.setTectonicField(this.network.tectonic);const e=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(e),this.distantLOD.update(e,!0),this.updateStreaming(this.network.rootEdgeId,0,e,!0)}teleportPrime(t,e,n){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.primeAround(n),this.distantLOD.update(n,!0),this.updateStreaming(t,e,n,!0)}setQuality(t,e,n,i){const s=t.cloudPuffs!==this.quality.cloudPuffs,a=t.snowFlakes!==this.quality.snowFlakes,r=t.snowShedShadows!==this.quality.snowShedShadows;this.quality=t,s&&this.rebuildMistSystems(t.cloudPuffs),a&&(this.root.remove(this.snowSystem.mesh),this.snowSystem.dispose(),this.snowSystem=Ec(t.snowFlakes),this.root.add(this.snowSystem.mesh)),r&&this.clearAllRoadChunks(),this.tileManager.setQuality(t,i),this.distantLOD.setInnerClearRadius(this.tileManager.getCoverageRadiusMeters()),this.distantLOD.update(i,!0),this.updateStreaming(e,n,i,!0)}updateStreaming(t,e,n,i=!1){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.updateStreaming(n,i),this.tileManager.updateTileLOD(n),this.distantLOD.update(n,!1);const s=this.network.getGraphVersion();if(!i&&s===this.lastStreamGraphVer){const h=n.x-this.lastStreamX,p=n.z-this.lastStreamZ;if(h*h+p*p<576)return}this.lastStreamX=n.x,this.lastStreamZ=n.z,this.lastStreamGraphVer=s;const a=this.quality.id==="ultra"?620:this.quality.id==="low"?380:460,r=a+140,l=a*a,c=r*r;for(const[h,p]of this.roadChunks.entries()){const f=p.centerPos.x-n.x,g=p.centerPos.z-n.z;f*f+g*g>c&&(this.root.remove(p.group),p.dispose(),this.roadChunks.delete(h))}const u=this.network.sample(t,0);for(const h of this.network.edges.values()){if(n.x<h.minX-a||n.x>h.maxX+a||n.z<h.minZ-a||n.z>h.maxZ+a)continue;const p=Math.floor(h.minS/Ws),f=Math.ceil(h.length/Ws)-1;for(let g=p;g<=f;g++){const x=`${h.id}:${g}`;if(this.roadChunks.has(x))continue;const m=Math.min(h.length,Math.max(h.minS,(g+.5)*Ws));h.sample(m,u);const d=u.position.x-n.x,y=u.position.z-n.z;if(d*d+y*y<=l){const M=new e1(h,g,this.assets,this.textures,this.network.tectonic,this.quality.snowShedShadows);M.setSnowSignsVisible(this.lastSnowSignsVisible),this.roadChunks.set(x,M),this.root.add(M.group)}}}for(const[h,p]of this.junctionVisuals.entries()){const f=this.network.getJunction(h);(!f||(f.x-n.x)**2+(f.z-n.z)**2>c)&&(this.disposeJunctionVisual(p),this.junctionVisuals.delete(h))}for(const h of this.network.junctions.values())if(!(!h.expanded||this.junctionVisuals.has(h.id))&&(h.x-n.x)**2+(h.z-n.z)**2<=l){const p=this.buildJunctionVisual(h);p&&(this.junctionVisuals.set(h.id,p),this.root.add(p.group))}}buildJunctionVisual(t){if(t.parentEdgeId===null||t.leftEdgeId===null||t.rightEdgeId===null)return null;const e=this.network.edges.get(t.parentEdgeId),n=this.network.edges.get(t.leftEdgeId),i=this.network.edges.get(t.rightEdgeId);if(!e||!n||!i)return null;const s=new de,a=[],r=[],l=Math.max(20,e.length-64),c=e.sample(l);if(c.tunnelFactor<.1){const E=new de;E.position.copy(c.position);const R=new ue().makeBasis(c.right,c.up,c.tangent.clone().negate());E.quaternion.setFromRotationMatrix(R);const _=c.halfWidth+1.1,w=new Se(.14,.17,7.8,8),T=new bt(_*2+.6,.28,.28),N=new bt(6.6,1.88,.14);a.push(w,T,N);const k=new ct(w,this.assets.signPostMaterial);k.position.set(-_,3.4,0);const W=new ct(w,this.assets.signPostMaterial);W.position.set(_,3.4,0);const O=new ct(T,this.assets.signPostMaterial);O.position.set(0,6.55,0);const H=this.textures.getForkGantryTexture(t.name,n.route.code,n.destinationName,i.route.code,i.destinationName),nt=new zt({map:H,emissiveMap:H,emissive:new q("#d8f8e8"),emissiveIntensity:.28,roughness:.42});r.push(nt);const V=new ct(N,nt);V.position.set(0,6.55,.18),E.add(k,W,O,V),s.add(E)}const u=n.sample(36),h=i.sample(36),p=u.position.clone().lerp(h.position,.5),f=u.tangent.clone().add(h.tangent).normalize(),g=new F().crossVectors(f,new F(0,1,0)).normalize(),x=new F().crossVectors(g,f).normalize(),m=new de;m.position.copy(p),m.quaternion.setFromRotationMatrix(new ue().makeBasis(g,x,f.clone().negate()));const d=new Se(.55,.95,.44,6),y=new Se(.055,.06,2.25,8),M=new bt(.98,.98,.08);a.push(d,y,M);const v=new ct(d,this.assets.concreteCurbMaterial);v.position.set(0,.12,0);const b=new ct(y,this.assets.signPostMaterial);b.position.set(0,1.1,-.05);const S=new ct(M,this.assets.goreChevronMaterial);return S.position.set(0,1.98,.02),m.add(v,b,S),s.add(m),{junctionId:t.id,group:s,geometries:a,materials:r}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,s,a,r,l,c,u,h,p,f=0){const g=st(Math.max(r,f),0,1),x=s.rainFactor*(1-g*.92),m=s.snowFactor*(1-g*.92);this.assets.setReflectorGlow(Math.max(s.nightFactor,r*.85),s.fogFactor,x);const d=r>.02;if(this.tunnelLightNear.visible=d,this.tunnelLightAhead.visible=d,d){const O=this.network.sample(l,c+5),H=this.network.sample(l,c+26);this.tunnelLightNear.position.copy(O.position).addScaledVector(O.up,5.1),this.tunnelLightAhead.position.copy(H.position).addScaledVector(H.up,5.1),this.tunnelLightNear.intensity=r*28,this.tunnelLightAhead.intensity=r*24}const y=this.assets.terrainUniforms;y.uTime.value=e,y.uSunDir.value.copy(s.sunDir),y.uRainFactor.value=s.rainFactor,y.uFogFactor.value=s.fogFactor,y.uMistBaseY.value=s.mistBaseY,y.uMistBandStrength.value=s.mistBandStrength,y.uMistColor.value.copy(s.horizonFogColor),y.uFogDensity.value=s.fogDensity,y.uSnowAccumulation.value=s.snowAccumulation,y.uSnowLineY.value=s.snowLineWorldY;const M=this.assets.distantMountainUniforms;M.uTime.value=e,M.uSunDir.value.copy(s.sunDir),M.uSunColor.value.copy(s.sunColor),M.uSkyColor.value.copy(s.skyColor),M.uGroundBounce.value.copy(s.groundBounceColor),M.uFogColor.value.copy(s.horizonFogColor),M.uFogDensity.value=s.fogDensity,M.uMistBaseY.value=s.mistBaseY,M.uMistBandStrength.value=s.mistBandStrength,M.uRainFactor.value=s.rainFactor,M.uNightFactor.value=s.nightFactor,M.uCloudBandY.value=n.y-Nt(68,-22,st(s.rainFactor+s.fogFactor+s.snowFactor*.65,0,1)),M.uCloudBandIntensity.value=s.cloudBandIntensity,M.uCloudTopColor.value.copy(s.cloudTopColor),M.uSnowAccumulation.value=s.snowAccumulation,M.uSnowLineY.value=s.snowLineWorldY;const v=this.assets.wetAsphaltUniforms;v.uTime.value=e,v.uRainFactor.value=x,v.uFogFactor.value=s.fogFactor*(1-g*.9),v.uSkyColor.value.copy(s.skyColor),v.uSunDir.value.copy(s.sunDir),v.uSunColor.value.copy(s.sunColor),v.uHeadlightPos.value.copy(u),v.uHeadlightDir.value.copy(h),v.uHeadlightOn.value=p?1:0,v.uSnowAccumulation.value=s.snowAccumulation*(1-g*.78),v.uSnowLineY.value=s.snowLineWorldY,v.uFrostRoughnessBoost.value=s.frostRoughnessBoost*(1-g*.8);const b=this.assets.streamUniforms;b.uTime.value=e,b.uSunDir.value.copy(s.sunDir),b.uSunColor.value.copy(s.sunColor),b.uSkyColor.value.copy(s.skyColor),b.uFogColor.value.copy(s.horizonFogColor),b.uFogDensity.value=s.fogDensity,b.uMistBaseY.value=s.mistBaseY,b.uMistBandStrength.value=s.mistBandStrength,b.uRainFactor.value=s.rainFactor;const S=this.assets.foliageUniforms;S.uTime.value=e,S.uRainFactor.value=s.rainFactor,S.uFogFactor.value=s.fogFactor,S.uSunDir.value.copy(s.sunDir),S.uSunColor.value.copy(s.sunColor),S.uMistBaseY.value=s.mistBaseY,S.uMistBandStrength.value=s.mistBandStrength,S.uMistColor.value.copy(s.horizonFogColor),S.uFogDensity.value=s.fogDensity,S.uSnowAccumulation.value=s.snowAccumulation,S.uSnowLineY.value=s.snowLineWorldY,this.assets.snowRoofUniforms.uSnowAccumulation.value=s.snowAccumulation,this.assets.snowRoofUniforms.uSnowLineY.value=s.snowLineWorldY;const E=s.snowAccumulation>.25;if(E!==this.lastSnowSignsVisible){this.lastSnowSignsVisible=E;for(const O of this.roadChunks.values())O.setSnowSignsVisible(E)}this.assets.waterfallSprayMaterial.color.copy(s.cloudTopColor),this.assets.waterfallSprayMaterial.opacity=.34+s.rainFactor*.24+s.fogFactor*.14;const R=st(s.cloudSeaWeight*.9+s.fogFactor*.82+s.rainFactor*.7+s.snowFactor*.62,0,.92);if(this.cloudSeaMesh.visible=R>.015,this.cloudSeaMesh.visible){const O=Math.max(.001,s.cloudSeaWeight+s.fogFactor+s.rainFactor+s.snowFactor),H=(s.cloudSeaWeight*88+s.fogFactor*34+s.rainFactor*62+s.snowFactor*72)/O,nt=n.y-H;this.cloudSeaMesh.position.set(n.x,rs.lerp(this.cloudSeaMesh.position.y,nt,Math.min(1,t*1.4)),n.z);const V=this.cloudSeaUniforms;V.uTime.value=e,V.uWorldOffset.value.set(n.x,n.z),V.uSunDir.value.copy(s.sunDir),V.uTopColor.value.copy(s.cloudTopColor),V.uShadowColor.value.copy(s.cloudShadowColor),V.uFogColor.value.copy(s.horizonFogColor),V.uOpacity.value=R}const _=s.rainFactor*.5+s.fogFactor*.58+s.cloudSeaWeight*.4+s.snowFactor*.34,w=st(_,0,.62)*(1-g*.88),T=Math.max(.001,s.rainFactor+s.fogFactor+s.cloudSeaWeight+s.snowFactor),N=(s.rainFactor*22+s.fogFactor*8+s.cloudSeaWeight*95+s.snowFactor*54)/T;this.updateMistLayer(this.valleyMistMesh,this.valleyMistUniforms,this.valleyMistSeeds,e,n,i,s,w,1150,n.y-N);const k=s.rainFactor*.36+s.fogFactor*.46+s.cloudSeaWeight*.08+s.snowFactor*.24,W=st(k,0,.48)*(1-g*.92);if(this.updateMistLayer(this.forestMistMesh,this.forestMistUniforms,this.forestMistSeeds,e,n,i,s,W,360,n.y+8),this.rainSystem.mesh.visible=x>.02,this.rainSystem.mesh.visible){this.rainSystem.mesh.position.copy(i),this.rainSystem.uniforms.uTime.value=e,this.rainSystem.uniforms.uOpacity.value=x*.54,this.rainSystem.uniforms.uColor.value.copy(s.cloudTopColor).lerp(new q("#dbe9f4"),.4);const O=Math.sin(e*.38)*3.8-5.2;this.rainSystem.uniforms.uWindVec.value.set(O,-38,-3.2)}if(this.snowSystem.mesh.visible=m>.02,this.snowSystem.mesh.visible){this.snowSystem.mesh.position.copy(i),this.snowSystem.uniforms.uTime.value=e,this.snowSystem.uniforms.uOpacity.value=st(m*.88,0,.92),this.snowSystem.uniforms.uColor.value.copy(s.cloudTopColor).lerp(new q("#f4f9ff"),.65);const O=Math.sin(e*.26)*1.4-1.6,H=Math.cos(e*.21)*.9-.5;this.snowSystem.uniforms.uWindVec.value.set(O,-4,H)}}updateMistLayer(t,e,n,i,s,a,r,l,c,u){if(t&&(t.visible=l>.015,!!t.visible)){e.uTime.value=i,e.uColor.value.copy(r.cloudTopColor),e.uShadowColor.value.copy(r.cloudShadowColor),e.uSunDir.value.copy(r.sunDir),e.uOpacity.value=l,e.uFogColor.value.copy(r.horizonFogColor),e.uFogDensity.value=r.fogDensity;for(let h=0;h<n.length;h++){const p=n[h],f=p.x+i*p.speedX,g=p.z+i*p.speedZ,x=f+Math.round((s.x-f)/c)*c,m=g+Math.round((s.z-g)/c)*c,d=Math.sin(i*p.liftSpeed+p.phase)*12,y=u+p.y+d;this.tmpPos.set(x,y,m);const M=Math.atan2(a.x-x,a.z-m);this.tmpQuat.setFromAxisAngle(this.yAxis,M),this.tmpScale.set(p.scaleX,p.scaleY,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(h,this.tmpMat)}t.instanceMatrix.needsUpdate=!0}}createCloudSeaBlanket(){const t=new Be(12800,12800,40,40);t.rotateX(-Math.PI*.5);const{material:e,uniforms:n}=Qv(),i=new ct(t,e);return i.position.y=320,i.renderOrder=2,{mesh:i,material:e,uniforms:n}}rebuildMistSystems(t){this.valleyMistMesh&&(this.root.remove(this.valleyMistMesh),this.valleyMistMesh.geometry.dispose(),this.valleyMistMesh=null),this.forestMistMesh&&(this.root.remove(this.forestMistMesh),this.forestMistMesh.geometry.dispose(),this.forestMistMesh=null);const e=Math.max(16,Math.round(t*.82)),n=Math.max(10,Math.round(t*.45)),i=new Be(1,1),s=new Float32Array(e);this.valleyMistSeeds=[];for(let l=0;l<e;l++)s[l]=Math.random(),this.valleyMistSeeds.push({x:(Math.random()-.5)*1150,y:(Math.random()-.45)*130,z:(Math.random()-.5)*1150,scaleX:190+Math.random()*260,scaleY:72+Math.random()*96,speedX:3.5+Math.random()*6.5,speedZ:1.5+Math.random()*4.5,liftSpeed:.14+Math.random()*.16,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});i.setAttribute("aMistSeed",new jo(s,1)),this.valleyMistMesh=new hn(i,this.valleyMistMat,e),this.valleyMistMesh.frustumCulled=!1,this.valleyMistMesh.renderOrder=4,this.root.add(this.valleyMistMesh);const a=new Be(1,1),r=new Float32Array(n);this.forestMistSeeds=[];for(let l=0;l<n;l++)r[l]=Math.random(),this.forestMistSeeds.push({x:(Math.random()-.5)*360,y:(Math.random()-.35)*44,z:(Math.random()-.5)*360,scaleX:62+Math.random()*78,scaleY:26+Math.random()*34,speedX:4.5+Math.random()*7.5,speedZ:2+Math.random()*5,liftSpeed:.22+Math.random()*.2,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});a.setAttribute("aMistSeed",new jo(r,1)),this.forestMistMesh=new hn(a,this.forestMistMat,n),this.forestMistMesh.frustumCulled=!1,this.forestMistMesh.renderOrder=5,this.root.add(this.forestMistMesh)}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}disposeJunctionVisual(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose();for(const e of t.materials)e.dispose()}clearAllJunctionVisuals(){for(const t of this.junctionVisuals.values())this.disposeJunctionVisual(t);this.junctionVisuals.clear()}dispose(){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.tileManager.dispose(),this.distantLOD.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.valleyMistMesh&&this.valleyMistMesh.geometry.dispose(),this.valleyMistMat.dispose(),this.forestMistMesh&&this.forestMistMesh.geometry.dispose(),this.forestMistMat.dispose(),this.rainSystem.dispose(),this.snowSystem.dispose()}}const Me=(o,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o}</svg>`,te={brandCrest:(o=20)=>Me('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',o),scene:()=>Me('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>Me('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>Me('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>Me('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>Me('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>Me('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>Me('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>Me('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>Me('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>Me('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>Me('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(o=16)=>Me('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',o),shuffle:(o=16)=>Me('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',o),reset:(o=16)=>Me('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',o),close:(o=18)=>Me('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',o),sunrise:(o=16)=>Me('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',o),sun:(o=16)=>Me('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',o),sunset:(o=16)=>Me('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',o),twilight:(o=16)=>Me('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',o),stars:(o=16)=>Me('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',o),cloudSea:(o=16)=>Me('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',o),fog:(o=16)=>Me('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',o),rain:(o=16)=>Me('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',o),snow:(o=16)=>Me('<path d="M12 2v20"/><path d="M2 12h20"/><path d="M4.9 4.9l14.2 14.2"/><path d="M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5"/><path d="M9.5 19.5L12 17l2.5 2.5"/>',o),music:(o=16)=>Me('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',o),minus:(o=14)=>Me('<path d="M5 12h14"/>',o),plus:(o=14)=>Me('<path d="M12 5v14"/><path d="M5 12h14"/>',o),chevronLeft:(o=20)=>Me('<path d="M15 18l-6-6 6-6"/>',o),chevronRight:(o=20)=>Me('<path d="M9 18l6-6-6-6"/>',o),map:(o=18)=>Me('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',o),forkLeft:(o=16)=>Me('<path d="M16 19v-6.5a4 4 0 0 0-1.2-2.8L9 4"/><path d="M9 9.5V4h5.5"/>',o),forkRight:(o=16)=>Me('<path d="M8 19v-6.5a4 4 0 0 1 1.2-2.8L15 4"/><path d="M15 9.5V4H9.5"/>',o),locate:(o=16)=>Me('<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',o),teleport:(o=15)=>Me('<path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',o),navRoute:(o=15)=>Me('<path d="M3 11l19-8-8 19-2.8-8.2L3 11z"/>',o),menu:(o=18)=>Me('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',o),download:(o=17)=>Me('<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/>',o),bolt:(o=17)=>Me('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',o),drift:(o=17)=>Me('<path d="M4 18c2-5 6-8 12-9"/><path d="M9 19c1.5-3.5 4.5-6 9-6.8"/><path d="M15 5l4 3-3.5 3.5"/>',o)},jc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class X1{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;pwaInstallReady=!1;pwaInstalled=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elLandmarkHint;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elInstallDockBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elMlSpeed;elMlUnit;elMobileMenuBtn;elTimeSliderVal=null;elTimeSliderInput=null;elWeatherStateVal=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.pwaInstalled=window.matchMedia("(display-mode: standalone)").matches||!!window.navigator.standalone,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}setPwaInstallState(t,e=!1){this.pwaInstallReady=t,this.pwaInstalled=e||this.pwaInstalled,this.elInstallDockBtn.classList.toggle("pwa-ready",t&&!this.pwaInstalled),this.elInstallDockBtn.classList.toggle("hidden-pwa",this.pwaInstalled),(this.activeDrawer==="menu"||this.activeDrawer==="settings")&&this.renderDrawer()}mountSkeleton(){this.root.innerHTML=`
      <div class="hud-scrim"></div>

      <div class="hud-entry-cue" id="hud-entry-cue">
        <div class="entry-title-row">
          <span class="entry-route-shield">台14甲</span>
          <span class="entry-name">雲嶺 3275</span>
        </div>
        <div class="entry-hint">自動巡航中 · WASD / 方向鍵手動駕駛 · M 地形地圖 · C 切換鏡頭</div>
      </div>

      <div class="hud-toast" id="hud-toast" role="status"></div>

      <!-- Mobile Landscape Minimal Top Bar: Menu Button + Compact Speed Pill ONLY! -->
      <div class="mobile-landscape-bar" id="mobile-landscape-bar">
        <button type="button" class="ml-menu-btn" id="btn-mobile-menu" aria-label="展開選單" aria-expanded="false">
          ${te.menu(18)}
          <span>選單</span>
        </button>

        <div class="ml-telemetry-pill">
          <div class="ml-speed-group">
            <span class="ml-speed-val" id="ml-speed">62</span>
            <span class="ml-speed-unit" id="ml-speed-unit">KM/H</span>
          </div>
          <!-- [DRIFT SYSTEM DISABLED / COMMENTED OUT]
          <div class="ml-nitro-wrap">...</div>
          <span class="drift-status-badge" id="ml-drift-badge" data-state="idle"></span>
          -->
        </div>
      </div>

      <button type="button" class="hud-restore-pill" id="btn-restore-hud" aria-label="顯示介面">
        ${te.eye()}
        <span>顯示介面 (H)</span>
      </button>

      <!-- Touch Controls: Clean Left/Right + Brake/Gas ONLY (Drift/N2O commented out!) -->
      <div class="touch-controls-layer ${this.settings.touchControlsVisible?"":"hidden"}" id="touch-layer">
        <div class="touch-cluster touch-steer-cluster">
          <button type="button" class="touch-btn touch-steer-btn" id="touch-left" aria-label="左轉">${te.chevronLeft(26)}</button>
          <button type="button" class="touch-btn touch-steer-btn" id="touch-right" aria-label="右轉">${te.chevronRight(26)}</button>
        </div>
        <div class="touch-right-pad">
          <!-- [DRIFT SYSTEM DISABLED / COMMENTED OUT]
          <div class="touch-cluster touch-arcade-row">
            <button type="button" class="touch-btn touch-drift-btn" id="touch-drift">漂移</button>
            <button type="button" class="touch-btn touch-nitro-btn" id="touch-nitro">N2O</button>
          </div>
          -->
          <div class="touch-cluster touch-pedal-row">
            <button type="button" class="touch-btn touch-brake-btn" id="touch-brake" aria-label="煞車">煞車</button>
            <button type="button" class="touch-btn touch-gas-btn" id="touch-gas" aria-label="油門">油門</button>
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

          <!-- Bottom-Center: Live Upcoming Curve + [ AUTOSTEER ] -->
          <div class="telemetry-center">
            <!-- [DRIFT SYSTEM DISABLED / COMMENTED OUT]
            <div class="nitro-hud-strip">...</div>
            -->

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
                ${te.minus()}
              </button>
              <button type="button" class="autosteer-pill active" id="btn-autosteer" aria-pressed="true" title="切換自動駕駛 (E)">
                AUTOSTEER
              </button>
              <button type="button" class="cruise-nudge-btn" id="btn-cruise-up" aria-label="提高巡航時速" title="提高巡航速 (+)">
                ${te.plus()}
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
                ${te.headlight(14)}
                <span>自動頭燈</span>
              </button>
              <button type="button" class="status-micro-btn" id="chip-camera" title="切換鏡頭 (C)">
                ${te.camera()}
                <span>追尾視角</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Minimal Navigation Dock (Desktop & Portrait) -->
        <nav class="dock-row" aria-label="模擬器控制列">
          <div class="dock-brand">
            ${te.brandCrest(18)}
            <span class="dock-brand-name">雲嶺 3275</span>
            <span class="dock-brand-seed" id="hud-brand-seed">WULING-3275</span>
          </div>

          <div class="dock-tabs">
            <button type="button" class="dock-tab-btn" data-tab="scene" aria-expanded="false">
              ${te.scene()}<span>場景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="vehicle" aria-expanded="false">
              ${te.vehicle()}<span>載具</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="camera" aria-expanded="false">
              ${te.camera()}<span>鏡頭</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="audio" aria-expanded="false">
              ${te.music(18)}<span>聲景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="settings" aria-expanded="false">
              ${te.settings()}<span>設定</span>
            </button>
          </div>

          <div class="dock-actions">
            <button type="button" class="icon-action-btn ${this.pwaInstalled?"hidden-pwa":""}" id="btn-install-pwa" aria-label="下載安裝 App" title="安裝桌面／手機 App (PWA)">
              ${te.download()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-open-map" aria-label="開啟互動地形地圖" title="地形公路地圖 (M)">
              ${te.map()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-mute" aria-label="靜音或開啟音效" title="靜音 / 開啟 (N)">
              ${te.audio()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-hide-hud" aria-label="純淨攝影模式" title="隱藏介面 (H)">
              ${te.eyeOff()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-help" aria-label="操作快捷鍵" title="操作指南 (?)">
              ${te.help()}
            </button>
          </div>
        </nav>
      </div>
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elLandmarkHint=this.root.querySelector("#hud-landmark-hint"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elInstallDockBtn=this.root.querySelector("#btn-install-pwa"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.elMlSpeed=this.root.querySelector("#ml-speed"),this.elMlUnit=this.root.querySelector("#ml-speed-unit"),this.elMobileMenuBtn=this.root.querySelector("#btn-mobile-menu"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elMobileMenuBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer?this.closeDrawer():this.toggleDrawer("menu")}),this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.elInstallDockBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.root.querySelector("#btn-open-map").addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const n=(this.tRight?1:0)-(this.tLeft?1:0);this.actions.onTouchInput(n,this.tGas?1:0,this.tBrake?1:0,!1)},e=(n,i)=>{const s=this.root.querySelector(n);if(!s)return;const a=r=>{r&&this.actions.onUserInteraction(),s.classList.toggle("pressed",r),i(r),t()};s.addEventListener("pointerdown",r=>{r.preventDefault();try{s.setPointerCapture(r.pointerId)}catch{}a(!0)}),s.addEventListener("pointerup",()=>a(!1)),s.addEventListener("pointercancel",()=>a(!1))};e("#touch-left",n=>this.tLeft=n),e("#touch-right",n=>this.tRight=n),e("#touch-gas",n=>this.tGas=n),e("#touch-brake",n=>this.tBrake=n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(n=>{const i=n.dataset.tab===this.activeDrawer;n.setAttribute("aria-expanded",i?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help");const e=this.activeDrawer!==null;this.elMobileMenuBtn.setAttribute("aria-expanded",e?"true":"false"),this.elMobileMenuBtn.classList.toggle("active",e)}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?te.audioMuted():te.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=jc[t.cameraMode]);const n=t.speedUnit==="mph"?"MPH":"KM/H";this.elSpeedUnit.textContent=n,this.elMlUnit.textContent=n,this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1,s=t.speedKmh*i;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const a=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${a}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),t.nearbyLandmarkName?(this.elLandmarkHint.textContent!==t.nearbyLandmarkName&&(this.elLandmarkHint.textContent=t.nearbyLandmarkName),this.elLandmarkHint.classList.remove("hidden")):this.elLandmarkHint.classList.add("hidden"),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=s.toFixed(1),this.elMlSpeed.textContent=String(Math.round(s)),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const r=this.elHeadlightChip.querySelector("span");if(r){const l=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";r.textContent=l}if(t.upcomingCurvePoints.length>1){let l="";for(let c=0;c<t.upcomingCurvePoints.length;c++){const u=t.upcomingCurvePoints[c],h=(u.x*42).toFixed(1),p=(-u.y*52).toFixed(1);l+=c===0?`M ${h} ${p}`:` L ${h} ${p}`}this.elCurvePath.setAttribute("d",l)}if(this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=Za(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="scene"&&this.settings.autoWeatherCycle&&this.elWeatherStateVal){const l=`微氣候演變中 · ${t.resolvedWeatherName}`;this.elWeatherStateVal.textContent!==l&&(this.elWeatherStateVal.textContent=l)}this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elWeatherStateVal=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="menu"){t="雲嶺 3275 · 駕駛選單";const i=this.settings.headlightMode==="auto"?"車燈：自動":this.settings.headlightMode==="on"?"車燈：常亮":"車燈：關閉";e=`
        <div class="control-group">
          <div class="control-row-head"><span>快速駕駛操作</span></div>
          <div class="choice-grid choice-grid-3">
            <button type="button" class="choice-btn ${this.settings.autosteer?"selected":""}" id="menu-autosteer">
              ${te.bolt(16)}
              <span>${this.settings.autosteer?"自動巡航 ON":"手動駕駛"}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-open-map">
              ${te.map(16)}
              <span>地形地圖</span>
            </button>
            <button type="button" class="choice-btn" id="menu-cycle-cam">
              ${te.camera()}
              <span>${jc[this.settings.cameraMode]}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-cycle-hl">
              ${te.headlight(16)}
              <span>${i}</span>
            </button>
            <button type="button" class="choice-btn ${this.settings.audioMuted?"selected":""}" id="menu-toggle-mute">
              ${this.settings.audioMuted?te.audioMuted():te.audio()}
              <span>${this.settings.audioMuted?"已靜音":"聲景開啟"}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-reset-road">
              ${te.reset(16)}
              <span>回正車道</span>
            </button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>完整功能面板</span></div>
          <div class="choice-grid choice-grid-3">
            <button type="button" class="choice-btn" data-menu-nav="scene">${te.scene()}<span>場景天候</span></button>
            <button type="button" class="choice-btn" data-menu-nav="vehicle">${te.vehicle()}<span>載具烤漆</span></button>
            <button type="button" class="choice-btn" data-menu-nav="camera">${te.camera()}<span>鏡頭視野</span></button>
            <button type="button" class="choice-btn" data-menu-nav="audio">${te.music(16)}<span>聲景音樂</span></button>
            <button type="button" class="choice-btn" data-menu-nav="settings">${te.settings()}<span>畫質設定</span></button>
            <button type="button" class="choice-btn" data-menu-nav="help">${te.help()}<span>操作指南</span></button>
          </div>
        </div>

        ${this.pwaInstalled?"":`<button type="button" class="action-pill-btn primary" id="menu-install-pwa" style="width:100%">
                 ${te.download()}<span>${this.pwaInstallReady?"下載安裝「雲嶺 3275」App":"安裝至主畫面（PWA App）"}</span>
               </button>`}
      `}else if(this.activeDrawer==="scene"){t="高山場景與天象";const i=[{id:"dawn",label:"晨曦雲海",icon:te.sunrise()},{id:"noon",label:"晴朗高山",icon:te.sun()},{id:"sunset",label:"金紅夕陽",icon:te.sunset()},{id:"twilight",label:"紫暮藍調",icon:te.twilight()},{id:"night",label:"暗空星空",icon:te.stars()}],s=[{id:"clear",label:"晴朗",icon:te.sun()},{id:"cloudsea",label:"雲海",icon:te.cloudSea()},{id:"fog",label:"濃霧",icon:te.fog()},{id:"rain",label:"山雨",icon:te.rain()},{id:"snow",label:"降雪",icon:te.snow()}],a=[{id:"off",label:"關閉"},{id:"light",label:"稀疏"},{id:"medium",label:"適中"},{id:"busy",label:"繁忙"}];e=`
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
            <span class="control-val-mono" id="drawer-time-val">${Za(this.settings.timeOfDay)}</span>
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
            <input type="text" class="seed-input" id="seed-input" value="${q1(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
            <button type="submit" class="action-pill-btn primary">套用路段</button>
            <button type="button" class="action-pill-btn" id="btn-random-seed" title="隨機生成全新台灣山道">
              ${te.shuffle()}<span>換條山路</span>
            </button>
          </form>
        </div>
      `}else if(this.activeDrawer==="vehicle"){t="載具與塗裝";const i=[{id:"coupe",label:"雲嶺 GT 跑車",sub:"流線雙門 · 靈敏操控",icon:te.vehicle()},{id:"moto",label:"稜線流線重機",sub:"動態傾角 · 景觀座艙",icon:te.moto()},{id:"coach",label:"合歡觀光巴士",sub:"沉穩巡航 · 高空視野",icon:te.coach()}],s=[{id:"auto",label:"自動感應"},{id:"on",label:"頭燈常亮"},{id:"off",label:"關閉頭燈"}];e=`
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
            ${js.map(a=>`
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
            ${te.reset()}<span>回正至右側車道（R）</span>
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
                <span>${ss[a].label}</span>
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
            <span class="toggle-desc">手機橫屏會自動常駐左右轉向與煞車、油門鍵</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-touch" aria-checked="${this.settings.touchControlsVisible?"true":"false"}" aria-label="顯示螢幕觸控按鍵"></button>
        </div>

        ${this.pwaInstalled?'<div style="font-size:12px;color:var(--fir-sage);text-align:center">已安裝為獨立 PWA 應用程式</div>':`<button type="button" class="action-pill-btn primary" id="settings-install-pwa" style="width:100%">
                 ${te.download()}<span>${this.pwaInstallReady?"下載安裝「雲嶺 3275」應用程式 (PWA)":"安裝至手機／桌面（PWA）"}</span>
               </button>`}
      `}else this.activeDrawer==="help"&&(t="操作快捷鍵指南",e=`
        <div class="shortcut-list">
          ${[["油門 / 煞車倒車","W S / ↑ ↓"],["左右轉向","A D / ← →"],["手煞車","Space"],["開啟互動地形地圖","M"],["自動巡航開關","E"],["增減巡航目標速","+ - / Q Z"],["切換四種鏡頭","C"],["切換車燈模式","L"],["隱藏介面攝影模式","H"],["回正至右側車道","R"],["快速切換五段天色 / 靜音","1–5 / N"]].map(([s,a])=>`<div class="shortcut-item"><span>${s}</span><kbd class="keycap">${a}</kbd></div>`).join("")}
        </div>
        <div style="font-size:12px;color:var(--mist-dim);line-height:1.55">
          遇見山路岔口時，手動模式可自由駛入左或右線，自動巡航則會自行選擇探索路線；可隨時按 <kbd class="keycap">M</kbd> 打開地形圖設定導航或傳送。
        </div>
      `);const n=this.activeDrawer!=="menu";this.elDrawerAnchor.innerHTML=`
      <div class="drawer-surface">
        <div class="drawer-header">
          <div class="drawer-title-wrap">
            ${n?`<button type="button" class="drawer-back-btn" id="drawer-back-menu" aria-label="返回選單">${te.chevronLeft(16)}<span>選單</span></button>`:""}
            <h2 class="drawer-title">${t}</h2>
          </div>
          <button type="button" class="drawer-close-btn" id="drawer-close" aria-label="關閉面板">
            ${te.close()}
          </button>
        </div>
        <div class="drawer-body">${e}</div>
      </div>
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.elDrawerAnchor.querySelector("#drawer-back-menu")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer="menu",this.renderDrawer()}),this.activeDrawer==="menu")this.elDrawerAnchor.querySelector("#menu-autosteer")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elDrawerAnchor.querySelector("#menu-open-map")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elDrawerAnchor.querySelector("#menu-cycle-cam")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.elDrawerAnchor.querySelector("#menu-cycle-hl")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elDrawerAnchor.querySelector("#menu-toggle-mute")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#menu-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad(),this.closeDrawer()}),this.elDrawerAnchor.querySelector("#menu-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.elDrawerAnchor.querySelectorAll("[data-menu-nav]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer=t.dataset.menuNav,this.renderDrawer()})});else if(this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=Za(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elWeatherStateVal=this.elDrawerAnchor.querySelector("#drawer-weather-state"),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelector("#switch-snowscenery")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleSnowScenery()}),this.elDrawerAnchor.querySelector("#switch-autoweather")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoWeatherCycle()}),this.elDrawerAnchor.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectTrafficDensity(t.dataset.traffic)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),s=this.elDrawerAnchor.querySelector("#vol-ambient-val"),a=this.elDrawerAnchor.querySelector("#vol-music-val"),r=()=>{this.actions.onUserInteraction();const l=Number(t?.value??this.settings.masterVolume),c=Number(e?.value??this.settings.ambientVolume),u=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(l*100)}%`),s&&(s.textContent=`${Math.round(c*100)}%`),a&&(a.textContent=`${Math.round(u*100)}%`),this.actions.onSetVolumes(l,c,u)};t?.addEventListener("input",r),e?.addEventListener("input",r),n?.addEventListener("input",r)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}),this.elDrawerAnchor.querySelector("#settings-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}))}}function Za(o){const t=(o%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function q1(o){return o.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Ja(o){let t="dawn",e=1/0;for(const[n,i]of Object.entries(Gh)){const s=Math.min(Math.abs(o-i),24-Math.abs(o-i));s<e&&(e=s,t=n)}return t}const Cn=1024,Xn=96;class Y1{host;callbacks;network;isOpen=!1;reliefCache=new Map;maxCacheTiles=84;trail=[];minimapWrap;minimapCanvas;minimapCtx;elMiniRouteBadge;elMiniDestText;modalOverlay;fullCanvas;fullCtx;elFullMeta;elScaleLabel;elScaleBar;elClearNavBtn;elPopup;viewCenterX=0;viewCenterZ=0;zoomPxPerMeter=.085;isPanning=!1;panMoved=!1;panStartX=0;panStartY=0;panOriginWorldX=0;panOriginWorldZ=0;selectedJunctionId=null;hoveredJunctionId=null;selectedLandmarkId=null;hoveredLandmarkId=null;vehX=0;vehZ=0;vehHeading=0;activeEdgeId=0;navPlan=null;constructor(t,e,n){this.host=t,this.network=e,this.callbacks=n,this.mountDOM(),this.bindEvents()}resetNetwork(t){this.network=t,this.reliefCache.clear(),this.trail=[],this.selectedJunctionId=null,this.hoveredJunctionId=null,this.selectedLandmarkId=null,this.hoveredLandmarkId=null,this.navPlan=null,this.hidePopup()}setHudHidden(t){this.minimapWrap.classList.toggle("hidden-for-photo",t),t&&this.isOpen&&this.close()}open(){this.isOpen||(this.isOpen=!0,this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.add("open"),this.resizeFullCanvas(),this.renderFullMap(4))}close(){this.isOpen&&(this.isOpen=!1,this.isPanning=!1,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.remove("open"))}toggle(){this.isOpen?this.close():this.open()}mountDOM(){const t=document.createElement("div");t.className="map-system-root",t.innerHTML=`
      <!-- Top-Right Compact Live Topographic Minimap -->
      <div class="minimap-card" id="minimap-card" role="button" tabindex="0" aria-label="開啟完整地形公路地圖 (M)" title="點擊或按 M 開啟完整地形地圖">
        <canvas class="minimap-canvas" id="minimap-canvas" width="336" height="336"></canvas>
        <div class="minimap-compass">N</div>
        <div class="minimap-header-pill">
          <span class="mini-route-badge" id="mini-route-badge">台14甲</span>
          <span class="mini-dest-text" id="mini-dest-text">往 大禹嶺</span>
        </div>
        <div class="minimap-footer-hint">
          ${te.map(12)}
          <span>地形地圖 · M</span>
        </div>
      </div>

      <!-- Full-Screen Interactive Google-Maps-Terrain Style Modal -->
      <div class="map-modal-overlay" id="map-modal-overlay" role="dialog" aria-modal="true" aria-label="中央山脈互動地形公路地圖">
        <div class="map-modal-surface">
          <div class="map-modal-topbar">
            <div class="map-title-group">
              ${te.map(18)}
              <div>
                <h2 class="map-modal-title">中央山脈地形與岔路導覽圖</h2>
                <div class="map-modal-meta" id="map-full-meta">拖曳平移 · 滾輪縮放 · 點擊任一岔路口可導航或傳送</div>
              </div>
            </div>
            <div class="map-top-actions">
              <button type="button" class="map-ctrl-btn accent hidden" id="btn-map-clear-nav">取消導航</button>
              <button type="button" class="map-ctrl-btn" id="btn-map-recenter" title="回到車輛位置">
                ${te.locate(15)}<span>回到車輛</span>
              </button>
              <button type="button" class="map-close-btn" id="btn-map-close" aria-label="關閉地圖 (Esc)">
                ${te.close(18)}
              </button>
            </div>
          </div>

          <div class="map-canvas-stage" id="map-canvas-stage">
            <canvas class="map-full-canvas" id="map-full-canvas"></canvas>

            <!-- Floating Junction Action Popover -->
            <div class="map-junction-popup hidden" id="map-junction-popup"></div>

            <!-- Zoom Controls -->
            <div class="map-zoom-stack">
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-in" aria-label="放大地圖">${te.plus(16)}</button>
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-out" aria-label="縮小地圖">${te.minus(16)}</button>
            </div>

            <!-- Bottom-Left Legend + Scale Bar -->
            <div class="map-bottom-legend">
              <div class="map-legend-items">
                ${Yo.map(e=>`<span class="map-legend-chip"><i style="background:${e.mapColor}"></i>${e.code}</span>`).join("")}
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
    `,this.host.appendChild(t),this.minimapWrap=t.querySelector("#minimap-card"),this.minimapCanvas=t.querySelector("#minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.elMiniRouteBadge=t.querySelector("#mini-route-badge"),this.elMiniDestText=t.querySelector("#mini-dest-text"),this.modalOverlay=t.querySelector("#map-modal-overlay"),this.fullCanvas=t.querySelector("#map-full-canvas"),this.fullCtx=this.fullCanvas.getContext("2d"),this.elFullMeta=t.querySelector("#map-full-meta"),this.elScaleLabel=t.querySelector("#map-scale-label"),this.elScaleBar=t.querySelector("#map-scale-bar"),this.elClearNavBtn=t.querySelector("#btn-map-clear-nav"),this.elPopup=t.querySelector("#map-junction-popup")}bindEvents(){this.minimapWrap.addEventListener("click",()=>{this.callbacks.onUserInteraction(),this.open()}),this.minimapWrap.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open())}),this.modalOverlay.querySelector("#btn-map-close").addEventListener("click",()=>this.close()),this.modalOverlay.addEventListener("click",t=>{t.target===this.modalOverlay&&this.close()}),this.modalOverlay.querySelector("#btn-map-recenter").addEventListener("click",()=>{this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.renderFullMap(4)}),this.elClearNavBtn.addEventListener("click",()=>{this.callbacks.onClearNavTarget(),this.hidePopup()}),this.modalOverlay.querySelector("#btn-map-zoom-in").addEventListener("click",()=>{this.zoomPxPerMeter=st(this.zoomPxPerMeter*1.32,.032,1.15),this.renderFullMap(3)}),this.modalOverlay.querySelector("#btn-map-zoom-out").addEventListener("click",()=>{this.zoomPxPerMeter=st(this.zoomPxPerMeter/1.32,.032,1.15),this.renderFullMap(3)}),this.fullCanvas.addEventListener("pointerdown",t=>{t.button===0&&(this.fullCanvas.setPointerCapture(t.pointerId),this.isPanning=!0,this.panMoved=!1,this.panStartX=t.clientX,this.panStartY=t.clientY,this.panOriginWorldX=this.viewCenterX,this.panOriginWorldZ=this.viewCenterZ)}),this.fullCanvas.addEventListener("pointermove",t=>{const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(this.isPanning){const s=t.clientX-this.panStartX,a=t.clientY-this.panStartY;Math.hypot(s,a)>4&&(this.panMoved=!0,this.hidePopup()),this.viewCenterX=this.panOriginWorldX-s/this.zoomPxPerMeter,this.viewCenterZ=this.panOriginWorldZ-a/this.zoomPxPerMeter,this.renderFullMap(2)}else{const s=this.hitTestJunction(n,i),a=s?null:this.hitTestLandmark(n,i),r=s?s.id:null,l=a?a.id:null;(r!==this.hoveredJunctionId||l!==this.hoveredLandmarkId)&&(this.hoveredJunctionId=r,this.hoveredLandmarkId=l,this.fullCanvas.style.cursor=s||a?"pointer":"grab")}}),this.fullCanvas.addEventListener("pointerup",t=>{if(this.isPanning&&(this.isPanning=!1,!this.panMoved)){const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,s=this.hitTestJunction(n,i);if(s)this.showJunctionPopup(s,n,i);else{const a=this.hitTestLandmark(n,i);a?this.showLandmarkPopup(a,n,i):this.hidePopup()}}}),this.fullCanvas.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.18:1/1.18;this.zoomPxPerMeter=st(this.zoomPxPerMeter*e,.032,1.15),this.hidePopup(),this.renderFullMap(3)},{passive:!1}),window.addEventListener("resize",()=>{this.isOpen&&(this.resizeFullCanvas(),this.renderFullMap(2))})}resizeFullCanvas(){const t=this.fullCanvas.parentElement;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.fullCanvas.width=Math.round(n*e),this.fullCanvas.height=Math.round(i*e),this.fullCtx.setTransform(e,0,0,e,0,0)}worldToScreenFull(t,e){const n=this.fullCanvas.clientWidth||800,i=this.fullCanvas.clientHeight||540;return{sx:n*.5+(t-this.viewCenterX)*this.zoomPxPerMeter,sy:i*.5+(e-this.viewCenterZ)*this.zoomPxPerMeter}}hitTestJunction(t,e){let n=null,i=20;for(const s of this.network.junctions.values()){const a=this.worldToScreenFull(s.x,s.z),r=Math.hypot(a.sx-t,a.sy-e);r<i&&(i=r,n=s)}return n}hitTestLandmark(t,e){let n=null,i=20;for(const s of this.network.getAllLandmarks()){const a=this.worldToScreenFull(s.worldX,s.worldZ),r=Math.hypot(a.sx-t,a.sy-e);r<i&&(i=r,n=s)}return n}hidePopup(){this.selectedJunctionId=null,this.selectedLandmarkId=null,this.elPopup.classList.add("hidden")}showLandmarkPopup(t,e,n){this.selectedJunctionId=null,this.selectedLandmarkId=t.id;const i=this.fullCanvas.clientWidth||800,s=this.fullCanvas.clientHeight||540,a=(Math.hypot(t.worldX-this.vehX,t.worldZ-this.vehZ)/1e3).toFixed(2),r=t.kind==="wuling_arch"?"經典牌樓":t.kind==="alpine_lodge"?"高山山莊":"景觀觀景台",l=this.network.findNavigationPlanToLandmark(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${t.altitudeMeters}M · ${a}KM</span>
      </div>
      <div class="popup-branches">
        <span>${t.routeCode} · ${r}</span>
      </div>
      <div class="popup-actions">
        ${l?`<button type="button" class="popup-btn primary" id="popup-lm-nav">${te.navRoute(14)}<span>設為導航目標</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-lm-tp">${te.teleport(14)}<span>傳送至此停靠點</span></button>
      </div>
    `;const c=st(e+16,14,Math.max(14,i-246)),u=st(n-36,14,Math.max(14,s-140));this.elPopup.style.left=`${c}px`,this.elPopup.style.top=`${u}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-lm-nav")?.addEventListener("click",()=>{this.callbacks.onSelectLandmarkNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-lm-tp")?.addEventListener("click",()=>{this.callbacks.onTeleportToLandmark(t),this.close()})}showJunctionPopup(t,e,n){this.selectedJunctionId=t.id;const i=this.fullCanvas.clientWidth||800,s=this.fullCanvas.clientHeight||540;t.expanded||this.network.expandJunction(t.id);const a=t.leftEdgeId!==null?this.network.edges.get(t.leftEdgeId):null,r=t.rightEdgeId!==null?this.network.edges.get(t.rightEdgeId):null,l=(Math.hypot(t.x-this.vehX,t.z-this.vehZ)/1e3).toFixed(2),c=this.network.findNavigationPlan(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${Math.round(t.altitudeMeters)}M · ${l}KM</span>
      </div>
      ${a&&r?`<div class="popup-branches">
               <span>↖ ${a.route.code} 往 ${a.destinationName}</span>
               <span>↗ ${r.route.code} 往 ${r.destinationName}</span>
             </div>`:""}
      <div class="popup-actions">
        ${c?`<button type="button" class="popup-btn primary" id="popup-nav-btn">${te.navRoute(14)}<span>導航至此</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-tp-btn">${te.teleport(14)}<span>傳送至此</span></button>
      </div>
    `;const u=st(e+16,14,Math.max(14,i-236)),h=st(n-36,14,Math.max(14,s-140));this.elPopup.style.left=`${u}px`,this.elPopup.style.top=`${h}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-nav-btn")?.addEventListener("click",()=>{this.callbacks.onSelectNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-tp-btn")?.addEventListener("click",()=>{if(t.parentEdgeId!==null){const p=this.network.getEdge(t.parentEdgeId);this.callbacks.onTeleportToEdge(p.id,Math.max(0,p.length-68),t.name)}else t.leftEdgeId!==null&&this.callbacks.onTeleportToEdge(t.leftEdgeId,12,t.name);this.close()})}getOrBuildReliefTile(t,e,n){const i=`${t},${e}`,s=this.reliefCache.get(i);if(s)return s;if(n.remaining<=0)return null;if(n.remaining--,this.reliefCache.size>=this.maxCacheTiles){const w=this.reliefCache.keys().next().value;w&&this.reliefCache.delete(w)}const a=document.createElement("canvas");a.width=Xn,a.height=Xn;const r=a.getContext("2d"),l=r.createImageData(Xn,Xn),c=l.data,u=t*Cn,h=e*Cn,p=Cn/Xn,f=Xn+2,g=new Float32Array(f*f),x=new Float32Array(f*f),m=new Float32Array(f*f),d=new Float32Array(f*f),y=this.network.tectonic;for(let w=0;w<f;w++){const T=h+(w-1)*p,N=w*f;for(let k=0;k<f;k++){const W=u+(k-1)*p,O=y.sampleFast(W,T);g[N+k]=O.y,x[N+k]=O.streamMask,m[N+k]=O.alluvialFloorMask,d[N+k]=O.screeMask}}const M=-.62,v=.72,b=-.52,S=Math.hypot(M,v,b),E=M/S,R=v/S,_=b/S;for(let w=0;w<Xn;w++){const T=(w+1)*f;for(let N=0;N<Xn;N++){const k=T+(N+1),W=g[k],O=(g[k+1]-g[k-1])/(p*2),H=(g[k+f]-g[k-f])/(p*2),nt=2.35,V=-O*nt,it=1,j=-H*nt,Z=Math.hypot(V,it,j),at=st((V*E+it*R+j*_)/Z*1.18,.3,1.28),_t=dn+W,D=st((_t-2420)/560,0,1);let X=46+D*56,tt=88+D*58,ot=56+D*42;const ut=m[k];ut>.08&&(X+=ut*18,tt+=ut*24,ot+=ut*12);const wt=d[k];if(wt>.14){const U=st((wt-.14)/.65,0,.88);X=X*(1-U)+196*U,tt=tt*(1-U)+199*U,ot=ot*(1-U)+192*U}X*=at,tt*=at,ot*=at;const Rt=Math.abs((_t%30+30)%30-15);Math.abs((_t%120+120)%120-60)>57.2?(X*=.82,tt*=.84,ot*=.82):Rt>13.7&&(X*=.92,tt*=.93,ot*=.92);const rt=x[k];if(rt>.22){const U=st((rt-.22)/.55,0,1);X=X*(1-U)+84*U,tt=tt*(1-U)+174*U,ot=ot*(1-U)+224*U}const It=(w*Xn+N)*4;c[It]=st(Math.round(X),0,255),c[It+1]=st(Math.round(tt),0,255),c[It+2]=st(Math.round(ot),0,255),c[It+3]=255}}return r.putImageData(l,0,0),this.reliefCache.set(i,a),a}update(t,e,n,i,s){this.vehX=t,this.vehZ=e,this.vehHeading=n,this.activeEdgeId=i,this.navPlan=s;const a=this.trail[this.trail.length-1];(!a||Math.hypot(t-a.x,e-a.z)>=14)&&(this.trail.push({x:t,z:e}),this.trail.length>900&&this.trail.shift());const r=this.network.getEdge(i);this.elMiniRouteBadge.textContent=r.route.code,this.elMiniRouteBadge.style.backgroundColor=r.route.shieldColor,this.elMiniDestText.textContent=s?`導航 → ${s.targetName}`:`往 ${r.destinationName}`,this.elClearNavBtn.classList.toggle("hidden",!s),this.renderMinimap(),this.isOpen&&this.renderFullMap(2)}renderMinimap(){const t=this.minimapCtx,e=this.minimapCanvas.width,n=e*.5,i=.22;t.clearRect(0,0,e,e),t.fillStyle="#2e4138",t.fillRect(0,0,e,e);const s={remaining:1},a=n/i;if(this.drawReliefTiles(t,e,e,this.vehX,this.vehZ,i,s),this.drawRoadGraph(t,e,e,this.vehX,this.vehZ,i,!1),this.trail.length>1){t.save(),t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=2.4,t.setLineDash([4,4]),t.beginPath();let r=!1;for(const l of this.trail){if(Math.abs(l.x-this.vehX)>a*1.1||Math.abs(l.z-this.vehZ)>a*1.1)continue;const c=n+(l.x-this.vehX)*i,u=n+(l.z-this.vehZ)*i;r?t.lineTo(c,u):(t.moveTo(c,u),r=!0)}t.stroke(),t.restore()}for(const r of this.network.junctions.values()){const l=n+(r.x-this.vehX)*i,c=n+(r.z-this.vehZ)*i;if(l<-12||l>e+12||c<-12||c>e+12)continue;const u=this.navPlan?.targetJunctionId===r.id;t.fillStyle=u?"#fbbf24":"#f8fafc",t.strokeStyle="#0f172a",t.lineWidth=2.2,t.beginPath(),t.arc(l,c,u?6.5:4.5,0,Math.PI*2),t.fill(),t.stroke()}for(const r of this.network.getAllLandmarks()){const l=n+(r.worldX-this.vehX)*i,c=n+(r.worldZ-this.vehZ)*i;l<-12||l>e+12||c<-12||c>e+12||(t.fillStyle="#e8a825",t.strokeStyle="#11161a",t.lineWidth=1.6,t.beginPath(),t.moveTo(l,c-4.5),t.lineTo(l+4.5,c),t.lineTo(l,c+4.5),t.lineTo(l-4.5,c),t.closePath(),t.fill(),t.stroke())}this.drawVehicleArrow(t,n,n,this.vehHeading,1)}renderFullMap(t){const e=this.fullCanvas.clientWidth,n=this.fullCanvas.clientHeight;if(e<10||n<10)return;const i=this.fullCtx,s=this.zoomPxPerMeter;i.clearRect(0,0,e,n),i.fillStyle="#293a32",i.fillRect(0,0,e,n);const a={remaining:t};this.drawReliefTiles(i,e,n,this.viewCenterX,this.viewCenterZ,s,a);const r=e*.5/s,l=n*.5/s,c=this.network.tectonic.getPeaksInBounds(this.viewCenterX-r-120,this.viewCenterX+r+120,this.viewCenterZ-l-120,this.viewCenterZ+l+120);i.save(),i.textAlign="center";for(const x of c){const m=e*.5+(x.x-this.viewCenterX)*s,d=n*.5+(x.z-this.viewCenterZ)*s;m<-40||m>e+40||d<-30||d>n+30||(i.fillStyle="#1f2d26",i.strokeStyle="rgba(240, 248, 242, 0.85)",i.lineWidth=1.4,i.beginPath(),i.moveTo(m,d-6.5),i.lineTo(m-5.5,d+4.5),i.lineTo(m+5.5,d+4.5),i.closePath(),i.fill(),i.stroke(),s>=.13&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.lineWidth=3,i.strokeStyle="rgba(15, 24, 20, 0.82)",i.strokeText(`${x.name}`,m,d+18),i.fillStyle="#e7f2ea",i.fillText(`${x.name}`,m,d+18),i.font='600 10px "Barlow Semi Condensed", sans-serif',i.strokeText(`${x.altitudeMeters}M`,m,d+30),i.fillStyle="#b9d4c4",i.fillText(`${x.altitudeMeters}M`,m,d+30)))}if(i.restore(),this.drawRoadGraph(i,e,n,this.viewCenterX,this.viewCenterZ,s,!0),this.trail.length>1){i.save(),i.strokeStyle="rgba(255, 255, 255, 0.55)",i.lineWidth=2.2,i.setLineDash([5,5]),i.beginPath();for(let x=0;x<this.trail.length;x++){const m=e*.5+(this.trail[x].x-this.viewCenterX)*s,d=n*.5+(this.trail[x].z-this.viewCenterZ)*s;x===0?i.moveTo(m,d):i.lineTo(m,d)}i.stroke(),i.restore()}i.save();for(const x of this.network.junctions.values()){const m=e*.5+(x.x-this.viewCenterX)*s,d=n*.5+(x.z-this.viewCenterZ)*s;if(m<-60||m>e+60||d<-40||d>n+40)continue;const y=this.selectedJunctionId===x.id,M=this.hoveredJunctionId===x.id,v=this.navPlan?.targetJunctionId===x.id,b=v||y?7.5:M?6.5:x.expanded?5.2:4.2;(v||y)&&(i.fillStyle="rgba(245, 178, 42, 0.28)",i.beginPath(),i.arc(m,d,b+6,0,Math.PI*2),i.fill()),i.fillStyle=v?"#fbbf24":y?"#38bdf8":x.expanded?"#ffffff":"#cbd5e1",i.strokeStyle="#0f172a",i.lineWidth=2.2,i.beginPath(),i.arc(m,d,b,0,Math.PI*2),i.fill(),i.stroke(),(s>=.12||v||y||M)&&(i.font='700 12px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3.2,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(x.name,m+10,d),i.fillStyle=v?"#fde68a":"#ffffff",i.fillText(x.name,m+10,d))}i.restore(),i.save();for(const x of this.network.getAllLandmarks()){const m=e*.5+(x.worldX-this.viewCenterX)*s,d=n*.5+(x.worldZ-this.viewCenterZ)*s;if(m<-60||m>e+60||d<-40||d>n+40)continue;const y=this.selectedLandmarkId===x.id,M=this.hoveredLandmarkId===x.id,v=this.navPlan?.targetLandmarkId===x.id;(y||M||v)&&(i.fillStyle="rgba(232, 168, 37, 0.28)",i.beginPath(),i.arc(m,d,12,0,Math.PI*2),i.fill()),i.strokeStyle="#11161a",i.lineWidth=2,i.fillStyle=v?"#f5c242":x.kind==="wuling_arch"?"#e8a825":"#f2f4f2",x.kind==="wuling_arch"?(i.beginPath(),i.moveTo(m,d-8),i.lineTo(m+8,d),i.lineTo(m,d+8),i.lineTo(m-8,d),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#11161a",i.beginPath(),i.moveTo(m,d-3),i.lineTo(m+3,d+2.5),i.lineTo(m-3,d+2.5),i.closePath(),i.fill()):x.kind==="alpine_lodge"?(i.beginPath(),i.moveTo(m,d-7.5),i.lineTo(m+7.5,d+1),i.lineTo(m+5,d+1),i.lineTo(m+5,d+7),i.lineTo(m-5,d+7),i.lineTo(m-5,d+1),i.lineTo(m-7.5,d+1),i.closePath(),i.fill(),i.stroke()):(i.beginPath(),i.moveTo(m,d+6),i.arc(m,d+6,11,-Math.PI*.78,-Math.PI*.22),i.closePath(),i.fill(),i.stroke()),(s>=.08||y||M||v)&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(x.name,m+12,d),i.fillStyle="#f5c242",i.fillText(x.name,m+12,d))}i.restore();const u=this.worldToScreenFull(this.vehX,this.vehZ);u.sx>-20&&u.sx<e+20&&u.sy>-20&&u.sy<n+20&&this.drawVehicleArrow(i,u.sx,u.sy,this.vehHeading,1.15);const h=s>.55?200:s>.25?500:s>.13?1e3:2e3;this.elScaleLabel.textContent=h>=1e3?`${h/1e3} KM`:`${h} M`,this.elScaleBar.style.width=`${Math.round(h*s)}px`;const p=this.network.edges.size,f=this.network.junctions.size,g=this.navPlan?` · 導航中：前往 ${this.navPlan.targetName}`:"";this.elFullMeta.textContent=`已探勘 ${p} 條山道、${f} 處岔路口${g}（點擊節點可導航或傳送）`}drawReliefTiles(t,e,n,i,s,a,r){const l=e*.5/a,c=n*.5/a,u=Math.floor((i-l)/Cn),h=Math.floor((i+l)/Cn),p=Math.floor((s-c)/Cn),f=Math.floor((s+c)/Cn),g=Cn*a+.8;t.imageSmoothingEnabled=!0;for(let x=p;x<=f;x++)for(let m=u;m<=h;m++){const d=this.getOrBuildReliefTile(m,x,r);if(!d)continue;const y=e*.5+(m*Cn-i)*a,M=n*.5+(x*Cn-s)*a;t.drawImage(d,y,M,g,g)}}drawRoadGraph(t,e,n,i,s,a,r){const l=e*.5/a+120,c=n*.5/a+120,u=i-l,h=i+l,p=s-c,f=s+c,g=[];for(const d of this.network.edges.values())d.maxX<u||d.minX>h||d.maxZ<p||d.minZ>f||g.push(d);t.save(),t.lineCap="round",t.lineJoin="round";const x=(d,y,M,v=!1)=>{t.strokeStyle=M,t.lineWidth=y,t.setLineDash(v?[6,5]:[]),t.beginPath();for(let S=0;S<d.nodes.length;S+=2){const E=d.nodes[S],R=e*.5+(E.x-i)*a,_=n*.5+(E.z-s)*a;S===0?t.moveTo(R,_):t.lineTo(R,_)}const b=d.nodes[d.nodes.length-1];t.lineTo(e*.5+(b.x-i)*a,n*.5+(b.z-s)*a),t.stroke()},m=r?st(a*16,3,6.2):4.2;for(const d of g)x(d,m+2.6,"rgba(12, 18, 22, 0.85)");for(const d of g){const y=this.navPlan?.edgeIds.has(d.id)??!1,M=d.id===this.activeEdgeId;x(d,y||M?m+1:m,y?"#fbbf24":d.route.mapColor);for(const v of d.tunnels){t.strokeStyle="#0f172a",t.lineWidth=Math.max(2,m-1.4),t.setLineDash([4,4]),t.beginPath();const b=Math.max(4,Math.ceil(v.length/18));for(let S=0;S<=b;S++){const E=v.sEnter+S/b*v.length,R=d.sample(E).position,_=e*.5+(R.x-i)*a,w=n*.5+(R.z-s)*a;S===0?t.moveTo(_,w):t.lineTo(_,w)}t.stroke()}}if(t.setLineDash([]),r&&a>=.14){t.textAlign="center",t.textBaseline="middle";for(const d of g){const y=d.sample(d.length*.5).position,M=e*.5+(y.x-i)*a,v=n*.5+(y.z-s)*a;if(!(M<24||M>e-24||v<24||v>n-24)&&(t.fillStyle=d.route.shieldColor,t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.roundRect(M-22,v-9.5,44,19,6),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font='700 10.5px "Noto Sans TC", sans-serif',t.fillText(d.route.code,M,v+.5),a>=.24))for(const b of d.tunnels){const S=d.sample((b.sEnter+b.sExit)*.5).position,E=e*.5+(S.x-i)*a,R=n*.5+(S.z-s)*a-13;t.font='600 10px "Noto Sans TC", sans-serif',t.lineWidth=2.6,t.strokeStyle="rgba(12, 18, 22, 0.88)",t.strokeText(b.name,E,R),t.fillStyle="#d1fae5",t.fillText(b.name,E,R)}}}t.restore()}drawVehicleArrow(t,e,n,i,s){t.save(),t.translate(e,n),t.rotate(i),t.scale(s,s),t.fillStyle="rgba(245, 178, 42, 0.28)",t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill(),t.fillStyle="#fbbf24",t.strokeStyle="#0b1014",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-10.5),t.lineTo(7.5,8),t.lineTo(0,4.5),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}const $1={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},Z1={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨",snow:"高山降雪"},J1={off:"關閉",light:"稀疏",medium:"適中",busy:"繁忙"},K1={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},Qc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function j1(o){return o<2600?{id:"fir",name:"中海拔紅檜扁柏霧林帶"}:o<2800?{id:"juniper",name:"台灣冷杉與鐵杉帶"}:{id:"bamboo",name:"玉山箭竹與裸岩稜線"}}function Q1(){const o=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!o||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0,n={seed:"HEHUAN-3069",lightingPreset:Ja(15),weatherPreset:"clear",autoWeatherCycle:!1,snowScenery:!1,timeOfDay:15,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:js[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,trafficDensity:"light",quality:"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e&&window.innerWidth<900,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};Ce.enabled=!0;const i=new av({canvas:o,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=Qe,i.toneMapping=eh,i.toneMappingExposure=1.04,i.shadowMap.enabled=ss[n.quality].shadowsEnabled,i.shadowMap.type=Wr;let s=1,a=0;const r=()=>{const D=ss[n.quality],X=st(Math.min(window.devicePixelRatio||1,D.maxDpr)*s,.75,D.maxDpr);i.setPixelRatio(X),i.setSize(window.innerWidth,window.innerHeight,!1)};r();const l=new _h,c=new un(n.cameraFov,window.innerWidth/window.innerHeight,.14,12e3),u=Cv(i.capabilities.getMaxAnisotropy()),h=new V1(n.seed,u,ss[n.quality]);l.add(h.root);const p=new jv(u,n.trafficDensity);l.add(p.root);const f=new _v(l,ss[n.quality]),g=uv(),x=new lv;x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume);const m=new Mv(h.network,n.vehicleType);let d=Ac(n.vehicleType,n.vehiclePaintId,u);l.add(d.root);const y=new dv;y.baseFov=n.cameraFov,y.setMode(n.cameraMode,d);let M=null;if("serviceWorker"in navigator){const D="/mountain/";window.addEventListener("load",()=>{navigator.serviceWorker.register(`${D}sw.js`).catch(()=>{})})}let v=null;const b=D=>{D!==n.vehicleType&&(n.vehicleType=D,l.remove(d.root),d.dispose(),d=Ac(D,n.vehiclePaintId,u),l.add(d.root),m.setVehicleType(D),x.setVehicleType(D),y.setMode(n.cameraMode,d),T.syncSettingsUI(n),T.showToast(`已切換載具：${K1[D]}`))},S=()=>{T.dismissEntryCue(),x.unlock()},E=D=>{n.lightingPreset=D,n.timeOfDay=Gh[D],n.autoTimeCycle=!1,T.syncSettingsUI(n),T.showToast(`天色：${$1[D]}`)},R=D=>{n.weatherPreset=D,n.autoWeatherCycle=!1,T.syncSettingsUI(n),T.showToast(`氣候：${Z1[D]}`)},_=D=>{n.trafficDensity=D,p.setDensity(D),T.syncSettingsUI(n),T.showToast(`山道車流：${J1[D]}`)},w=D=>{n.seed=D,v=null,p.clearAll(),h.resetSeed(D),m.resetToRoad(h.network,!0),N.resetNetwork(h.network),y.snapToTarget(),T.syncSettingsUI(n),T.showToast(`已生成全新中央山脈路網：${D}`)},T=new X1(t,n,{onSelectLightingPreset:E,onSelectWeatherPreset:R,onToggleAutoWeatherCycle:()=>{n.autoWeatherCycle=!n.autoWeatherCycle,T.syncSettingsUI(n),T.showToast(n.autoWeatherCycle?"動態天氣演變：開啟":"動態天氣演變：關閉")},onToggleSnowScenery:()=>{n.snowScenery=!n.snowScenery,T.syncSettingsUI(n),T.showToast(n.snowScenery?"冬雪地景：開啟（滿山積雪與霧淞）":"冬雪地景：關閉")},onSelectTrafficDensity:_,onSetTimeOfDay:D=>{n.timeOfDay=D,n.autoTimeCycle=!1,n.lightingPreset=Ja(D)},onToggleAutoTimeCycle:()=>{n.autoTimeCycle=!n.autoTimeCycle,T.syncSettingsUI(n),T.showToast(n.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:w,onRandomizeSeed:()=>w(rv()),onSelectVehicle:b,onSelectPaint:D=>{const X=js.find(tt=>tt.id===D);X&&(n.vehiclePaintId=D,d.setPaint(X),T.syncSettingsUI(n))},onSelectHeadlightMode:D=>{n.headlightMode=D,T.syncSettingsUI(n);const X=D==="auto"?"自動感應":D==="on"?"常亮":"關閉";T.showToast(`車燈：${X}`)},onResetRoad:()=>{m.resetToRoad(h.network,!1),y.snapToTarget(),T.showToast("已回正至右側車道")},onSelectCamera:D=>{n.cameraMode=D,y.setMode(D,d),T.syncSettingsUI(n),T.showToast(`鏡頭：${Qc[D]}`)},onSetFov:D=>{n.cameraFov=D,y.baseFov=D},onToggleAutosteer:()=>{n.autosteer=!n.autosteer,T.syncSettingsUI(n),T.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:D=>{n.cruiseTargetKmh=st(n.cruiseTargetKmh+D,35,125),T.syncSettingsUI(n)},onToggleMap:()=>{T.closeDrawer(),N.toggle()},onToggleHudHidden:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&T.closeDrawer(),N.setHudHidden(n.hudHidden),T.syncSettingsUI(n)},onToggleMute:()=>{n.audioMuted=!n.audioMuted,x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),T.syncSettingsUI(n),T.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{n.musicEnabled=!n.musicEnabled,x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),T.syncSettingsUI(n)},onSetVolumes:(D,X,tt)=>{n.masterVolume=D,n.ambientVolume=X,n.musicVolume=tt,x.setVolumes(n.audioMuted,n.musicEnabled,D,X,tt)},onSelectQuality:D=>{n.quality=D;const X=ss[D];i.shadowMap.enabled=X.shadowsEnabled,s=1,r(),f.applyQuality(X),h.setQuality(X,m.state.edgeId,m.state.roadS,m.state.position),T.syncSettingsUI(n),T.showToast(`畫質預設：${X.label}`)},onSelectSpeedUnit:D=>{n.speedUnit=D,T.syncSettingsUI(n)},onToggleTouchControls:()=>{n.touchControlsVisible=!n.touchControlsVisible,T.syncSettingsUI(n)},onTouchInput:(D,X,tt,ot)=>{W.touchSteer=D,W.touchThrottle=X,W.touchBrake=tt},onTriggerNitro:()=>{W.triggerTouchNitro()},onInstallApp:()=>{if(M){const D=M;M=null,D.prompt().then(async()=>{(await D.userChoice).outcome==="accepted"?(T.setPwaInstallState(!1,!0),T.showToast("正在安裝「雲嶺 3275」至裝置！")):T.setPwaInstallState(!1,!1)})}else{const D=/iphone|ipad|ipod/i.test(navigator.userAgent);T.showToast(D?"請點擊 Safari 下方「分享」→「加入主畫面」安裝 App":"請點擊瀏覽器網址列或選單的「安裝應用程式 / 加入主畫面」")}},onUserInteraction:S});window.addEventListener("beforeinstallprompt",D=>{D.preventDefault(),M=D,T.setPwaInstallState(!0,!1)}),window.addEventListener("appinstalled",()=>{M=null,T.setPwaInstallState(!1,!0),T.showToast("已成功安裝「雲嶺 3275」App！")});const N=new Y1(t,h.network,{onSelectNavTarget:D=>{const X=h.network.findNavigationPlan(m.state.edgeId,D);X?(v=X,T.showToast(`導航已設定：前往 ${X.targetName}`)):T.showToast("此路口位於已過路段，請直接點擊「傳送至此」")},onSelectLandmarkNavTarget:D=>{const X=h.network.findNavigationPlanToLandmark(m.state.edgeId,D);X?(v=X,T.showToast(`導航已設定：前往地標「${X.targetName}」`)):T.showToast("此地標位於已過路段，請直接點擊「傳送至此停靠點」")},onClearNavTarget:()=>{v=null,T.showToast("已取消導航路線")},onTeleportToEdge:(D,X,tt)=>{v=null,p.clearAll(),m.teleportTo(h.network,D,X),h.teleportPrime(D,X,m.state.position),y.snapToTarget(),T.showToast(`已傳送至：${tt}`)},onTeleportToLandmark:D=>{v=null,p.clearAll(),n.autosteer=!1;const X=D.turnoutSide*(3.7+Math.min(2.6,D.turnoutExtraWidth*.65));m.teleportTo(h.network,D.edgeId,Math.max(0,D.s-8),{lateralOffset:X,stop:!0}),h.teleportPrime(D.edgeId,m.state.roadS,m.state.position),y.snapToTarget(),T.syncSettingsUI(n),T.showToast(`已停靠於「${D.name}」避車彎（按 W 出發）`)},onUserInteraction:S}),k=["dawn","noon","sunset","twilight","night"],W=new cv(o,{onToggleAutosteer:()=>{n.autosteer=!n.autosteer,T.syncSettingsUI(n),T.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const D=y.cycleMode(d);n.cameraMode=D,T.syncSettingsUI(n),T.showToast(`鏡頭：${Qc[D]}`)},onCycleHeadlights:()=>{const D=["auto","on","off"],X=D[(D.indexOf(n.headlightMode)+1)%D.length];n.headlightMode=X,T.syncSettingsUI(n);const tt=X==="auto"?"自動感應":X==="on"?"常亮":"關閉";T.showToast(`車燈：${tt}`)},onToggleHud:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&T.closeDrawer(),N.setHudHidden(n.hudHidden),T.syncSettingsUI(n)},onResetRoad:()=>{m.resetToRoad(h.network,!1),y.snapToTarget(),T.showToast("已回正至右側車道")},onAdjustCruise:D=>{n.cruiseTargetKmh=st(n.cruiseTargetKmh+D,35,125),T.syncSettingsUI(n)},onToggleMap:()=>{T.closeDrawer(),N.toggle()},onToggleMute:()=>{n.audioMuted=!n.audioMuted,x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),T.syncSettingsUI(n),T.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleHelp:()=>{N.isOpen&&N.close(),T.toggleDrawer("help")},onCloseDrawer:()=>{N.isOpen&&N.close(),T.closeDrawer()},onQuickLightingPreset:D=>{D>=0&&D<k.length&&E(k[D])},onPointerDrag:(D,X)=>y.onPointerDrag(D,X),onPointerUp:()=>y.onPointerUp(),onWheel:D=>y.onWheel(D),onFirstInteraction:S});window.addEventListener("resize",()=>{c.aspect=window.innerWidth/window.innerHeight,c.updateProjectionMatrix(),r()});let O=performance.now(),H=0,nt=60,V=0,it=0,j=0,Z=-1;const at={speedKmh:62,avg5kmKmh:62,odometerKm:0,altitudeMeters:2640,gradePercent:0,zoneName:"台灣冷杉與鐵杉帶",zoneId:"juniper",autosteer:n.autosteer,cruiseTargetKmh:n.cruiseTargetKmh,headlightsActive:!1,cameraMode:n.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,routeCode:"台14甲",routeDest:"大禹嶺",upcomingFork:null,navTargetName:null,nearbyLandmarkName:null,inTurnout:!1,snowShedFactor:0,resolvedWeatherName:"晴朗通透",fps:60,isDrifting:!1,driftTier:0,nitroCharge:.35,nitroCount:1,nitroActive:!1,miniBoostActive:!1,cwwBoostActive:!1},_t=D=>{requestAnimationFrame(_t);const X=(D-O)*.001;O=D;const tt=Math.min(Math.max(X,.001),.05);H+=tt,X>.001&&(nt=nt*.92+1/X*.08),a+=tt,a>1.6&&(a=0,nt<47&&s>.76?(s=Math.max(.75,s-.12),r()):nt>57&&s<1&&(s=Math.min(1,s+.08),r())),n.autoTimeCycle&&(n.timeOfDay=(n.timeOfDay+tt*.22)%24,n.lightingPreset=Ja(n.timeOfDay));const ot=N.isOpen?{throttle:0,brake:0,steer:0,handbrake:!1,drift:!1,nitro:!1}:W.getDrivingInput(),{disengagedAutosteer:ut,enteredEdge:wt,arrivedAtTarget:Rt,collidedWithTraffic:Lt}=m.update(tt,h.network,ot,n.autosteer,n.cruiseTargetKmh,v,p);ut&&(n.autosteer=!1,T.syncSettingsUI(n),T.showToast("已切換為手動駕駛")),Lt&&x.playHorn(),Rt&&v?(T.showToast(`已抵達導航點：${v.targetName}`),v=null):wt&&(T.showToast(`駛入 ${wt.route.code} · 往 ${wt.destinationName}`),v&&!v.edgeIds.has(wt.id)&&(v=h.network.findNavigationPlan(wt.id,v.targetJunctionId)));const rt=m.state,It=h.network.getEdge(rt.edgeId),U=rt.roadSample.tunnelFactor>.25?1:0;if(it=rs.lerp(it,U,1-Math.exp(-6.5*tt)),j=rs.lerp(j,rt.roadSample.snowShedFactor,1-Math.exp(-6.5*tt)),U>.5){for(const dt of It.tunnels)if(rt.roadS>=dt.sEnter-2&&rt.roadS<=dt.sExit&&dt.id!==Z){Z=dt.id,T.showToast(`進入 ${dt.name}（${Math.round(dt.length)}M）`);break}}h.updateStreaming(rt.edgeId,rt.roadS,rt.position);const Ft=f.update(tt,H,n.timeOfDay,n.weatherPreset,rt.position,i,n.autoWeatherCycle,n.snowScenery,rt.roadSample.altitudeMeters);d.root.position.copy(rt.position),d.root.quaternion.copy(rt.quaternion),d.bodyGroup.rotation.set(rt.bodyPitch,0,rt.bodyRoll);const pt=-rt.steerAngle*.42;for(const dt of d.frontWheelPivots)dt.rotation.y=pt;for(const dt of d.spinningWheels)dt.rotation.x=-rt.wheelSpin;d.steeringWheel&&(d.steeringWheel.rotation.z=-rt.steerAngle*1.45);const mt=it>.08||rt.roadSample.portalDist>-24&&rt.roadSample.portalDist<0,lt=n.headlightMode==="on"||n.headlightMode==="auto"&&(Ft.autoHeadlightsNeeded||mt);d.setLights(lt,rt.brakingApplied,Math.max(Ft.nightFactor,it*.92));const St=Math.abs(rt.speedMs)*3.6;n.cameraMode==="cockpit"&&d.updateDashboard(St,rt.roadSample.altitudeMeters,n.autosteer,rt.throttleApplied,lt),y.update(tt,H,c,d,rt);const ft=Math.max(Ft.nightFactor,Ft.fogFactor*.85,Ft.rainFactor*.72);p.update(tt,h.network,rt.edgeId,rt.roadS,rt.position,Ft.autoHeadlightsNeeded,ft),h.updateEnvironment(tt,H,rt.position,c.position,Ft,n.weatherPreset,it,rt.edgeId,rt.roadS,rt.position,rt.forward,lt,j);const P=h.getWaterAudioIntensity(rt.position,rt.roadSample.bridgeFactor),A=rt.cwwBoostActive?1.35:rt.nitroTimer>.01?1:rt.miniBoostTimer>.01?.62:0;x.update(tt,St,rt.throttleApplied,rt.roadSample.altitudeMeters,Ft.rainFactor,P,it,rt.driftIntensity,A,j,Ft.snowAccumulation,rt.roadSample.snowShedPillarSpacing),i.render(l,c);const L=1-Math.max(it,j)*.95,G=n.cameraMode==="cockpit"||n.cameraMode==="hood",B=Ft.rainFactor*L*(n.cameraMode==="cockpit"?1:.48),$=Ft.snowFactor*L*(n.cameraMode==="cockpit"?1:.52),K=Math.max(Ft.fogFactor,Ft.rainFactor*.65,Ft.snowFactor*.45)*L;if(G&&n.quality!=="low"&&(B>.03||$>.03||K>.12)){const dt=g.uniforms;dt.uTime.value=H,dt.uRainIntensity.value=B,dt.uSnowIntensity.value=$,dt.uMistIntensity.value=K,dt.uSpeedFactor.value=st(St/90,0,1.2),dt.uAspect.value=window.innerWidth/Math.max(1,window.innerHeight),dt.uFogTint.value.copy(Ft.horizonFogColor),dt.uHeadlightGlow.value=lt?1:0,i.autoClear=!1,i.clearDepth(),i.render(g.scene,g.camera),i.autoClear=!0}if(V++,V%3===0){const dt=j1(rt.roadSample.altitudeMeters);at.speedKmh=St,at.avg5kmKmh=rt.avg5kmKmh,at.odometerKm=rt.odometerMeters/1e3,at.altitudeMeters=rt.roadSample.altitudeMeters,at.gradePercent=rt.roadSample.grade*100,at.zoneName=dt.name,at.zoneId=dt.id,at.autosteer=n.autosteer,at.cruiseTargetKmh=n.cruiseTargetKmh,at.headlightsActive=lt,at.cameraMode=n.cameraMode,at.steeringAngle=rt.steerAngle,at.throttle=rt.throttleApplied,at.brake=rt.brakingApplied?1:0,at.upcomingCurvePoints=h.network.getUpcomingCurve(rt.edgeId,rt.roadS,rt.selectedBranch,240,18),at.roadS=rt.roadS,at.routeCode=It.route.code,at.routeDest=It.destinationName;let Ot=null,vt=120;for(const At of It.landmarks){const kt=Math.abs(At.s-rt.roadS);kt<=vt&&(vt=kt,Ot=`${At.name} · ${At.altitudeMeters}M`)}at.nearbyLandmarkName=Ot,at.inTurnout=rt.roadSample.turnoutExtraLeft>.25||rt.roadSample.turnoutExtraRight>.25,at.upcomingFork=null,at.navTargetName=v?.targetName??null,at.snowShedFactor=j,at.resolvedWeatherName=Ft.activeWeatherLabel,at.fps=nt,at.isDrifting=rt.isDrifting,at.driftTier=rt.driftTier,at.nitroCharge=rt.nitroCharge,at.nitroCount=rt.nitroCount,at.nitroActive=rt.nitroTimer>.01,at.miniBoostActive=rt.miniBoostTimer>.01,at.cwwBoostActive=rt.cwwBoostActive,T.updateTelemetry(at,n.timeOfDay),(V%6===0||N.isOpen)&&N.update(rt.position.x,rt.position.z,rt.roadSample.heading+rt.headingOffset,rt.edgeId,v)}};requestAnimationFrame(_t)}Q1();
