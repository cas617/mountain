(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ua="175",Ih=0,ol=1,Fh=2,ka=1,Nh=2,Xn=3,Zn=0,rn=1,$e=2,ai=0,ss=1,rs=2,rl=3,al=4,Uh=5,Si=100,kh=101,Oh=102,zh=103,Bh=104,Gh=200,Hh=201,Vh=202,Wh=203,qr=204,Yr=205,Xh=206,qh=207,Yh=208,$h=209,Zh=210,Jh=211,Kh=212,jh=213,Qh=214,$r=0,Zr=1,Jr=2,as=3,Kr=4,jr=5,Qr=6,ta=7,Hc=0,tu=1,eu=2,li=0,nu=1,iu=2,su=3,Vc=4,ou=5,ru=6,au=7,Wc=300,ls=301,cs=302,ea=303,na=304,jo=306,bi=1e3,Ti=1001,ia=1002,fn=1003,lu=1004,to=1005,En=1006,rr=1007,ri=1008,Jn=1009,Xc=1010,qc=1011,Hs=1012,Oa=1013,Ei=1014,In=1015,Ks=1016,za=1017,Ba=1018,Vs=1020,Yc=35902,$c=1021,Zc=1022,An=1023,Jc=1024,Kc=1025,Ws=1026,Xs=1027,Ga=1028,Ha=1029,jc=1030,Va=1031,Wa=1033,No=33776,Uo=33777,ko=33778,Oo=33779,sa=35840,oa=35841,ra=35842,aa=35843,la=36196,ca=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,va=37814,xa=37815,Ma=37816,ya=37817,_a=37818,Sa=37819,wa=37820,ba=37821,zo=36492,Ta=36494,Ea=36495,Qc=36283,Aa=36284,Ca=36285,Ra=36286,cu=3200,hu=3201,th=0,uu=1,Ln="",Je="srgb",hs="srgb-linear",Wo="linear",Ee="srgb",Fi=7680,ll=519,du=512,fu=513,pu=514,eh=515,mu=516,gu=517,vu=518,xu=519,Pa=35044,cl="300 es",Yn=2e3,Xo=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const Ns=Math.PI/180,us=180/Math.PI;function Fn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Xa(s,t){return(s%t+t)%t}function Mu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function yu(s,t,e){return s!==t?(e-s)/(t-s):0}function Us(s,t,e){return(1-e)*s+e*t}function _u(s,t,e,n){return Us(s,t,1-Math.exp(-e*n))}function Su(s,t=1){return t-Math.abs(Xa(s,t*2)-t)}function wu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Tu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Eu(s,t){return s+Math.random()*(t-s)}function Au(s){return s*(.5-Math.random())}function Cu(s){s!==void 0&&(hl=s);let t=hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ru(s){return s*Ns}function Pu(s){return s*us}function Du(s){return(s&s-1)===0&&s!==0}function Lu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Iu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Fu(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),u=r((t+n)/2),h=o((t-n)/2),p=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*u,c*h,c*p,a*l);break;case"YZY":s.set(c*p,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*p,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ks={DEG2RAD:Ns,RAD2DEG:us,generateUUID:Fn,clamp:ge,euclideanModulo:Xa,mapLinear:Mu,inverseLerp:yu,lerp:Us,damp:_u,pingpong:Su,smoothstep:wu,smootherstep:bu,randInt:Tu,randFloat:Eu,randFloatSpread:Au,seededRandom:Cu,degToRad:Ru,radToDeg:Pu,isPowerOfTwo:Du,ceilPowerOfTwo:Lu,floorPowerOfTwo:Iu,setQuaternionFromProperEuler:Fu,normalize:Te,denormalize:bn};class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,i,o,r,a,c,l){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],x=i[0],m=i[3],d=i[6],M=i[1],y=i[4],v=i[7],C=i[2],S=i[5],R=i[8];return o[0]=r*x+a*M+c*C,o[3]=r*m+a*y+c*S,o[6]=r*d+a*v+c*R,o[1]=l*x+u*M+h*C,o[4]=l*m+u*y+h*S,o[7]=l*d+u*v+h*R,o[2]=p*x+f*M+g*C,o[5]=p*m+f*y+g*S,o[8]=p*d+f*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,p=a*c-u*o,f=l*o-r*c,g=e*h+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(i*l-u*n)*x,t[2]=(a*n-i*r)*x,t[3]=p*x,t[4]=(u*e-i*c)*x,t[5]=(i*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ar.makeScale(t,e)),this}rotate(t){return this.premultiply(ar.makeRotation(-t)),this}translate(t,e){return this.premultiply(ar.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ar=new de;function nh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nu(){const s=qs("canvas");return s.style.display="block",s}const ul={};function Bo(s){s in ul||(ul[s]=!0,console.warn(s))}function Uu(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function ku(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ou(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const dl=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){const s={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ee&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ee&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?Wo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hs]:{primaries:t,whitePoint:n,transfer:Wo,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}const ye=zu();function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ni;class Bu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=qs("canvas")),Ni.width=t.width,Ni.height=t.height;const i=Ni.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=$n(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gu=0;class qa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(lr(i[r].image)):o.push(lr(i[r]))}else o=lr(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function lr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hu=0;class Ke extends ms{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Ti,i=Ti,o=En,r=ri,a=An,c=Jn,l=Ke.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Fn(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Wc;Ke.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,i=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,C=(d+1)/2,S=(u+p)/4,R=(h+x)/4,A=(g+m)/4;return y>v&&y>C?y<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(y),i=S/n,o=R/n):v>C?v<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(v),n=S/i,o=A/i):C<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(C),n=R/o,i=A/o),this.set(n,i,o,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(p-u)/M,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vu extends ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new qa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Vu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ih extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wu extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const p=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==p||l!==f||u!==g){let m=1-a;const d=c*p+l*f+u*g+h*x,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const C=Math.sqrt(y),S=Math.atan2(C,d*M);m=Math.sin(m*S)/C,a=Math.sin(a*S)/C}const v=a*M;if(c=c*m+p*v,l=l*m+f*v,u=u*m+g*v,h=h*m+x*v,m===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=o[r],p=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*h+c*f-l*p,t[e+1]=c*g+u*p+l*h-a*f,t[e+2]=l*g+u*f+a*p-c*h,t[e+3]=u*g-a*h-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(o/2),p=c(n/2),f=c(i/2),g=c(o/2);switch(r){case"XYZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"YZX":this._x=p*u*h+l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h-p*f*g;break;case"XZY":this._x=p*u*h-l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-i)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+i*l-o*c,this._y=i*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-i*a,this._w=r*u-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=r*h+this._w*p,this._x=n*h+this._x*p,this._y=i*h+this._y*p,this._z=o*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),u=2*(a*e-o*i),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=i+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cr.copy(this).projectOnVector(t),this.sub(cr)}reflect(t){return this.sub(cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cr=new L,pl=new Cn;class Di{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,_n):_n.fromBufferAttribute(o,r),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),no.subVectors(this.max,Ms),Ui.subVectors(t.a,Ms),ki.subVectors(t.b,Ms),Oi.subVectors(t.c,Ms),ti.subVectors(ki,Ui),ei.subVectors(Oi,ki),di.subVectors(Ui,Oi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-di.z,di.y,ti.z,0,-ti.x,ei.z,0,-ei.x,di.z,0,-di.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-di.y,di.x,0];return!hr(e,Ui,ki,Oi,no)||(e=[1,0,0,0,1,0,0,0,1],!hr(e,Ui,ki,Oi,no))?!1:(io.crossVectors(ti,ei),e=[io.x,io.y,io.z],hr(e,Ui,ki,Oi,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new L,new L,new L,new L,new L,new L,new L,new L],_n=new L,eo=new Di,Ui=new L,ki=new L,Oi=new L,ti=new L,ei=new L,di=new L,Ms=new L,no=new L,io=new L,fi=new L;function hr(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){fi.fromArray(s,o);const a=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),u=n.dot(fi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Xu=new Di,ys=new L,ur=new L;class gs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(ur)),this.expandByPoint(ys.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new L,dr=new L,so=new L,ni=new L,fr=new L,oo=new L,pr=new L;class sh{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){dr.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(dr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(so),a=ni.dot(this.direction),c=-ni.dot(so),l=ni.lengthSq(),u=Math.abs(1-r*r);let h,p,f,g;if(u>0)if(h=r*c-a,p=r*a-c,g=o*u,h>=0)if(p>=-g)if(p<=g){const x=1/u;h*=x,p*=x,f=h*(h+r*p+2*a)+p*(r*h+p+2*c)+l}else p=o,h=Math.max(0,-(r*p+a)),f=-h*h+p*(p+2*c)+l;else p=-o,h=Math.max(0,-(r*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-r*o+a)),p=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-o,-c),o),f=p*(p+2*c)+l):(h=Math.max(0,-(r*o+a)),p=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+p*(p+2*c)+l);else p=r>0?-o:o,h=Math.max(0,-(r*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(dr).addScaledVector(so,p),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),u>=0?(o=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(o=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,o){fr.subVectors(e,t),oo.subVectors(n,t),pr.crossVectors(fr,oo);let r=this.direction.dot(pr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ni.subVectors(this.origin,t);const c=a*this.direction.dot(oo.crossVectors(ni,oo));if(c<0)return null;const l=a*this.direction.dot(fr.cross(ni));if(l<0||c+l>r)return null;const u=-a*ni.dot(pr);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,i,o,r,a,c,l,u,h,p,f,g,x,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,u,h,p,f,g,x,m)}set(t,e,n,i,o,r,a,c,l,u,h,p,f,g,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/zi.setFromMatrixColumn(t,0).length(),o=1/zi.setFromMatrixColumn(t,1).length(),r=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const p=r*u,f=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*u,f=c*h,g=l*u,x=l*h;e[0]=p+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=x+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*u,f=c*h,g=l*u,x=l*h;e[0]=p-x*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=x-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*u,f=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=p*l+x,e[1]=c*h,e[5]=x*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-p*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=p-x*h}else if(t.order==="XZY"){const p=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+x,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=x*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qu,t,Yu)}lookAt(t,e,n){const i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ii.crossVectors(n,un),ii.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ii.crossVectors(n,un)),ii.normalize(),ro.crossVectors(un,ii),i[0]=ii.x,i[4]=ro.x,i[8]=un.x,i[1]=ii.y,i[5]=ro.y,i[9]=un.y,i[2]=ii.z,i[6]=ro.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],M=n[3],y=n[7],v=n[11],C=n[15],S=i[0],R=i[4],A=i[8],w=i[12],_=i[1],E=i[5],N=i[9],z=i[13],X=i[2],V=i[6],H=i[10],rt=i[14],k=i[3],U=i[7],B=i[11],O=i[15];return o[0]=r*S+a*_+c*X+l*k,o[4]=r*R+a*E+c*V+l*U,o[8]=r*A+a*N+c*H+l*B,o[12]=r*w+a*z+c*rt+l*O,o[1]=u*S+h*_+p*X+f*k,o[5]=u*R+h*E+p*V+f*U,o[9]=u*A+h*N+p*H+f*B,o[13]=u*w+h*z+p*rt+f*O,o[2]=g*S+x*_+m*X+d*k,o[6]=g*R+x*E+m*V+d*U,o[10]=g*A+x*N+m*H+d*B,o[14]=g*w+x*z+m*rt+d*O,o[3]=M*S+y*_+v*X+C*k,o[7]=M*R+y*E+v*V+C*U,o[11]=M*A+y*N+v*H+C*B,o[15]=M*w+y*z+v*rt+C*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],f=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+o*c*h-i*l*h-o*a*p+n*l*p+i*a*f-n*c*f)+x*(+e*c*f-e*l*p+o*r*p-i*r*f+i*l*u-o*c*u)+m*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*u-n*l*u)+d*(-i*a*u-e*c*h+e*a*p+i*r*h-n*r*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],f=t[11],g=t[12],x=t[13],m=t[14],d=t[15],M=h*m*l-x*p*l+x*c*f-a*m*f-h*c*d+a*p*d,y=g*p*l-u*m*l-g*c*f+r*m*f+u*c*d-r*p*d,v=u*x*l-g*h*l+g*a*f-r*x*f-u*a*d+r*h*d,C=g*h*c-u*x*c-g*a*p+r*x*p+u*a*m-r*h*m,S=e*M+n*y+i*v+o*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/S;return t[0]=M*R,t[1]=(x*p*o-h*m*o-x*i*f+n*m*f+h*i*d-n*p*d)*R,t[2]=(a*m*o-x*c*o+x*i*l-n*m*l-a*i*d+n*c*d)*R,t[3]=(h*c*o-a*p*o-h*i*l+n*p*l+a*i*f-n*c*f)*R,t[4]=y*R,t[5]=(u*m*o-g*p*o+g*i*f-e*m*f-u*i*d+e*p*d)*R,t[6]=(g*c*o-r*m*o-g*i*l+e*m*l+r*i*d-e*c*d)*R,t[7]=(r*p*o-u*c*o+u*i*l-e*p*l-r*i*f+e*c*f)*R,t[8]=v*R,t[9]=(g*h*o-u*x*o-g*n*f+e*x*f+u*n*d-e*h*d)*R,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*d+e*a*d)*R,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*f-e*a*f)*R,t[12]=C*R,t[13]=(u*x*i-g*h*i+g*n*p-e*x*p-u*n*m+e*h*m)*R,t[14]=(g*a*i-r*x*i-g*n*c+e*x*c+r*n*m-e*a*m)*R,t[15]=(r*h*i-u*a*i+u*n*c-e*h*c-r*n*p+e*a*p)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*r,0,l*c-i*a,u*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,p=o*l,f=o*u,g=o*h,x=r*u,m=r*h,d=a*h,M=c*l,y=c*u,v=c*h,C=n.x,S=n.y,R=n.z;return i[0]=(1-(x+d))*C,i[1]=(f+v)*C,i[2]=(g-y)*C,i[3]=0,i[4]=(f-v)*S,i[5]=(1-(p+d))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(g+y)*R,i[9]=(m-M)*R,i[10]=(1-(p+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=zi.set(i[0],i[1],i[2]).length();const r=zi.set(i[4],i[5],i[6]).length(),a=zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],Sn.copy(this);const l=1/o,u=1/r,h=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,e.setFromRotationMatrix(Sn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Yn){const c=this.elements,l=2*o/(e-t),u=2*o/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i);let f,g;if(a===Yn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Xo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Yn){const c=this.elements,l=1/(e-t),u=1/(n-i),h=1/(r-o),p=(e+t)*l,f=(n+i)*u;let g,x;if(a===Yn)g=(r+o)*h,x=-2*h;else if(a===Xo)g=o*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new L,Sn=new xe,qu=new L(0,0,0),Yu=new L(1,1,1),ii=new L,ro=new L,un=new L,ml=new xe,gl=new Cn;class pn{constructor(t=0,e=0,n=0,i=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class oh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $u=0;const vl=new L,Bi=new Cn,Gn=new xe,ao=new L,_s=new L,Zu=new L,Ju=new Cn,xl=new L(1,0,0),Ml=new L(0,1,0),yl=new L(0,0,1),_l={type:"added"},Ku={type:"removed"},Gi={type:"childadded",child:null},mr={type:"childremoved",child:null};class ze extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new L,e=new pn,n=new Cn,i=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new de}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(xl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(_s,ao,this.up):Gn.lookAt(ao,_s,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_l),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ku),mr.child=t,this.dispatchEvent(mr),mr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_l),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),p=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ze.DEFAULT_UP=new L(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new L,Hn=new L,gr=new L,Vn=new L,Hi=new L,Vi=new L,Sl=new L,vr=new L,xr=new L,Mr=new L,yr=new Ae,_r=new Ae,Sr=new Ae;class xn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){wn.subVectors(i,e),Hn.subVectors(n,e),gr.subVectors(t,e);const r=wn.dot(wn),a=wn.dot(Hn),c=wn.dot(gr),l=Hn.dot(Hn),u=Hn.dot(gr),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const p=1/h,f=(l*c-a*u)*p,g=(r*u-a*c)*p;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Vn.x),c.addScaledVector(r,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return yr.setScalar(0),_r.setScalar(0),Sr.setScalar(0),yr.fromBufferAttribute(t,e),_r.fromBufferAttribute(t,n),Sr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(yr,o.x),r.addScaledVector(_r,o.y),r.addScaledVector(Sr,o.z),r}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Hn.subVectors(t,e),wn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),wn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Hi.subVectors(i,n),Vi.subVectors(o,n),vr.subVectors(t,n);const c=Hi.dot(vr),l=Vi.dot(vr);if(c<=0&&l<=0)return e.copy(n);xr.subVectors(t,i);const u=Hi.dot(xr),h=Vi.dot(xr);if(u>=0&&h<=u)return e.copy(i);const p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Hi,r);Mr.subVectors(t,o);const f=Hi.dot(Mr),g=Vi.dot(Mr);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Sl.subVectors(o,i),a=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(Sl,a);const d=1/(m+x+p);return r=x*d,a=p*d,e.copy(n).addScaledVector(Hi,r).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},lo={h:0,s:0,l:0};function wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class W{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=Xa(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=wr(r,o,t+1/3),this.g=wr(r,o,t),this.b=wr(r,o,t-1/3)}return ye.toWorkingColorSpace(this,i),this}setStyle(t,e=Je){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ye.fromWorkingColorSpace(en.copy(this),t),Math.round(ge(en.r*255,0,255))*65536+Math.round(ge(en.g*255,0,255))*256+Math.round(ge(en.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(en.copy(this),e);const n=en.r,i=en.g,o=en.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(i-o)/h+(i<o?6:0);break;case i:c=(o-n)/h+2;break;case o:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Je){ye.fromWorkingColorSpace(en.copy(this),t);const e=en.r,n=en.g,i=en.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(lo);const n=Us(si.h,lo.h,e),i=Us(si.s,lo.s,e),o=Us(si.l,lo.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new W;W.NAMES=rh;let ju=0;class Li extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=ss,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=Yr,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Yr&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ii extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new L,co=new Rt;let Qu=0;class ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),o=Te(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class ah extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lh extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ne extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let td=0;const vn=new xe,br=new ze,Wi=new L,dn=new Di,Ss=new Di,Ye=new L;class Ue extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?lh:ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new de().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return br.lookAt(t),br.updateMatrix(),this.applyMatrix4(br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];dn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(dn.min,Ss.min),dn.expandByPoint(Ye),Ye.addVectors(dn.max,Ss.max),dn.expandByPoint(Ye)):(dn.expandByPoint(Ss.min),dn.expandByPoint(Ss.max))}dn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Ye.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(Wi.fromBufferAttribute(t,l),Ye.add(Wi)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new L,c[A]=new L;const l=new L,u=new L,h=new L,p=new Rt,f=new Rt,g=new Rt,x=new L,m=new L;function d(A,w,_){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),p.fromBufferAttribute(o,A),f.fromBufferAttribute(o,w),g.fromBufferAttribute(o,_),u.sub(l),h.sub(l),f.sub(p),g.sub(p);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(E),a[A].add(x),a[w].add(x),a[_].add(x),c[A].add(m),c[w].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,w=M.length;A<w;++A){const _=M[A],E=_.start,N=_.count;for(let z=E,X=E+N;z<X;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new L,v=new L,C=new L,S=new L;function R(A){C.fromBufferAttribute(i,A),S.copy(C);const w=a[A];y.copy(w),y.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(S,w);const E=v.dot(c[A])<0?-1:1;r.setXYZW(A,y.x,y.y,y.z,E)}for(let A=0,w=M.length;A<w;++A){const _=M[A],E=_.start,N=_.count;for(let z=E,X=E+N;z<X;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const i=new L,o=new L,r=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),u.subVectors(r,o),h.subVectors(i,o),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,o),h.subVectors(i,o),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let d=0;d<u;d++)p[g++]=l[f++]}return new ue(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const p=l[u],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new xe,pi=new sh,ho=new gs,bl=new L,uo=new L,fo=new L,po=new L,Tr=new L,mo=new L,Tl=new L,go=new L;class vt extends ze{constructor(t=new Ue,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){mo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(Tr.fromBufferAttribute(h,t),r?mo.addScaledVector(Tr,u):mo.addScaledVector(Tr.sub(e),u))}e.add(mo)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(o),pi.copy(t.ray).recast(t.near),!(ho.containsPoint(pi.origin)===!1&&(pi.intersectSphere(ho,bl)===null||pi.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(wl.copy(o).invert(),pi.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=r[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,C=y;v<C;v+=3){const S=a.getX(v),R=a.getX(v+1),A=a.getX(v+2);i=vo(this,d,t,n,l,u,h,S,R,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){const M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=vo(this,r,t,n,l,u,h,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=r[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,C=y;v<C;v+=3){const S=v,R=v+1,A=v+2;i=vo(this,d,t,n,l,u,h,S,R,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){const M=m,y=m+1,v=m+2;i=vo(this,r,t,n,l,u,h,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function ed(s,t,e,n,i,o,r,a){let c;if(t.side===rn?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===Zn,a),c===null)return null;go.copy(a),go.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(go);return l<e.near||l>e.far?null:{distance:l,point:go.clone(),object:s}}function vo(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,uo),s.getVertexPosition(c,fo),s.getVertexPosition(l,po);const u=ed(s,t,e,n,uo,fo,po,Tl);if(u){const h=new L;xn.getBarycoord(Tl,uo,fo,po,h),i&&(u.uv=xn.getInterpolatedAttribute(i,a,c,l,h,new Rt)),o&&(u.uv1=xn.getInterpolatedAttribute(o,a,c,l,h,new Rt)),r&&(u.normal=xn.getInterpolatedAttribute(r,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new L,materialIndex:0};xn.getNormal(uo,fo,po,p.normal),u.face=p,u.barycoord=h}return u}class Ft extends Ue{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2));function g(x,m,d,M,y,v,C,S,R,A,w){const _=v/R,E=C/A,N=v/2,z=C/2,X=S/2,V=R+1,H=A+1;let rt=0,k=0;const U=new L;for(let B=0;B<H;B++){const O=B*E-z;for(let et=0;et<V;et++){const q=et*_-N;U[x]=q*M,U[m]=O*y,U[d]=X,l.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[d]=S>0?1:-1,u.push(U.x,U.y,U.z),h.push(et/R),h.push(1-B/A),rt+=1}}for(let B=0;B<A;B++)for(let O=0;O<R;O++){const et=p+O+V*B,q=p+O+V*(B+1),F=p+(O+1)+V*(B+1),G=p+(O+1)+V*B;c.push(et,q,G),c.push(q,F,G),k+=6}a.addGroup(f,k,w),f+=k,p+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function sn(s){const t={};for(let e=0;e<s.length;e++){const n=ds(s[e]);for(const i in n)t[i]=n[i]}return t}function nd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ch(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const id={clone:ds,merge:sn};var sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hh extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new L,El=new Rt,Al=new Rt;class hn extends hh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,El,Al),e.subVectors(Al,El)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,qi=1;class rd extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new hn(Xi,qi,t,e);i.layers=this.layers,this.add(i);const o=new hn(Xi,qi,t,e);o.layers=this.layers,this.add(o);const r=new hn(Xi,qi,t,e);r.layers=this.layers,this.add(r);const a=new hn(Xi,qi,t,e);a.layers=this.layers,this.add(a);const c=new hn(Xi,qi,t,e);c.layers=this.layers,this.add(c);const l=new hn(Xi,qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uh extends Ke{constructor(t=[],e=ls,n,i,o,r,a,c,l,u){super(t,e,n,i,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ad extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new uh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ft(5,5,5),o=new an({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ai});o.uniforms.tEquirect.value=e;const r=new vt(i,o),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=En),new rd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class he extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ld={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ld)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ya{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new W(t),this.density=e}clone(){return new Ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class dh extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new L;class qo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),o=Te(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yo extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new W(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yi;const ws=new L,$i=new L,Zi=new L,Ji=new Rt,bs=new Rt,fh=new xe,xo=new L,Ts=new L,Mo=new L,Cl=new Rt,Ar=new Rt,Rl=new Rt;class Ls extends ze{constructor(t=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cd(e,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new qo(n,3,0,!1)),Yi.setAttribute("uv",new qo(n,2,3,!1))}this.geometry=Yi,this.material=t,this.center=new Rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$i.setFromMatrixScale(this.matrixWorld),fh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$i.multiplyScalar(-Zi.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;yo(xo.set(-.5,-.5,0),Zi,r,$i,i,o),yo(Ts.set(.5,-.5,0),Zi,r,$i,i,o),yo(Mo.set(.5,.5,0),Zi,r,$i,i,o),Cl.set(0,0),Ar.set(1,0),Rl.set(1,1);let a=t.ray.intersectTriangle(xo,Ts,Mo,!1,ws);if(a===null&&(yo(Ts.set(-.5,.5,0),Zi,r,$i,i,o),Ar.set(0,1),a=t.ray.intersectTriangle(xo,Mo,Ts,!1,ws),a===null))return;const c=t.ray.origin.distanceTo(ws);c<t.near||c>t.far||e.push({distance:c,point:ws.clone(),uv:xn.getInterpolation(ws,xo,Ts,Mo,Cl,Ar,Rl,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function yo(s,t,e,n,i,o){Ji.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(bs.x=o*Ji.x-i*Ji.y,bs.y=i*Ji.x+o*Ji.y):bs.copy(Ji),s.copy(t),s.x+=bs.x,s.y+=bs.y,s.applyMatrix4(fh)}class hd extends Ke{constructor(t=null,e=1,n=1,i,o,r,a,c,l=fn,u=fn,h,p){super(null,r,a,c,l,u,i,o,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $o extends ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ki=new xe,Pl=new xe,_o=[],Dl=new Di,ud=new xe,Es=new vt,As=new gs;class Pn extends vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ud)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Dl.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),As.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(As)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),t.ray.intersectsSphere(As)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Ki),Pl.multiplyMatrices(n,Ki),Es.matrixWorld=Pl,Es.raycast(t,_o);for(let r=0,a=_o.length;r<a;r++){const c=_o[r];c.instanceId=o,c.object=this,e.push(c)}_o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hd(new Float32Array(i*this.count),i,this.count,Ga,In));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Cr=new L,dd=new L,fd=new de;class yi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Cr.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Cr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fd.getNormalMatrix(t),i=this.coplanarPoint(Cr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new gs,So=new L;class $a{constructor(t=new yi,e=new yi,n=new yi,i=new yi,o=new yi,r=new yi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],c=i[3],l=i[4],u=i[5],h=i[6],p=i[7],f=i[8],g=i[9],x=i[10],m=i[11],d=i[12],M=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-o,p-l,m-f,v-d).normalize(),n[1].setComponents(c+o,p+l,m+f,v+d).normalize(),n[2].setComponents(c+r,p+u,m+g,v+M).normalize(),n[3].setComponents(c-r,p-u,m-g,v-M).normalize(),n[4].setComponents(c-a,p-h,m-x,v-y).normalize(),e===Yn)n[5].setComponents(c+a,p+h,m+x,v+y).normalize();else if(e===Xo)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(So.x=i.normal.x>0?t.max.x:t.min.x,So.y=i.normal.y>0?t.max.y:t.min.y,So.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pd extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new W(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Zo=new L,Jo=new L,Ll=new xe,Cs=new sh,wo=new gs,Rr=new L,Il=new L;class md extends ze{constructor(t=new Ue,e=new pd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Zo.fromBufferAttribute(e,i-1),Jo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Jo);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=o,t.ray.intersectsSphere(wo)===!1)return;Ll.copy(i).invert(),Cs.copy(t.ray).applyMatrix4(Ll);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=l){const d=u.getX(x),M=u.getX(x+1),y=bo(this,t,Cs,c,d,M,x);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),d=bo(this,t,Cs,c,x,m,g-1);d&&e.push(d)}}else{const f=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=l){const d=bo(this,t,Cs,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){const x=bo(this,t,Cs,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function bo(s,t,e,n,i,o,r){const a=s.geometry.attributes.position;if(Zo.fromBufferAttribute(a,i),Jo.fromBufferAttribute(a,o),e.distanceSqToSegment(Zo,Jo,Rr,Il)>n)return;Rr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Rr);if(!(l<t.near||l>t.far))return{distance:l,point:Il.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Fl=new L,Nl=new L;class gd extends md{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Fl.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fl.distanceTo(Nl);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ce extends Ke{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ph extends Ke{constructor(t,e,n=Ei,i,o,r,a=fn,c=fn,l,u=Ws){if(u!==Ws&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const u=n[i],p=n[i+1]-u,f=(r-u)/p;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new Rt:new L);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],o=[],r=[],a=new L,c=new xe;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new L)}o[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ge(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(ge(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Za extends Un{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vd extends Za{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ja(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let p=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;p*=u,f*=u,i(r,a,p,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const To=new L,Pr=new Ja,Dr=new Ja,Lr=new Ja;class xd extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%o]:(To.subVectors(i[0],i[1]).add(i[0]),l=To);const h=i[a%o],p=i[(a+1)%o];if(this.closed||a+2<o?u=i[(a+2)%o]:(To.subVectors(i[o-1],i[o-2]).add(i[o-1]),u=To),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Pr.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,x,m),Dr.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,x,m),Lr.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Pr.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),Dr.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),Lr.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(Pr.calc(c),Dr.calc(c),Lr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ul(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function Md(s,t){const e=1-s;return e*e*t}function yd(s,t){return 2*(1-s)*s*t}function _d(s,t){return s*s*t}function Os(s,t,e,n){return Md(s,t)+yd(s,e)+_d(s,n)}function Sd(s,t){const e=1-s;return e*e*e*t}function wd(s,t){const e=1-s;return 3*e*e*s*t}function bd(s,t){return 3*(1-s)*s*s*t}function Td(s,t){return s*s*s*t}function zs(s,t,e,n,i){return Sd(s,t)+wd(s,e)+bd(s,n)+Td(s,i)}class mh extends Un{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zs(t,i.x,o.x,r.x,a.x),zs(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends Un{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zs(t,i.x,o.x,r.x,a.x),zs(t,i.y,o.y,r.y,a.y),zs(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gh extends Un{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ad extends Un{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends Un{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Os(t,i.x,o.x,r.x),Os(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cd extends Un{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Os(t,i.x,o.x,r.x),Os(t,i.y,o.y,r.y),Os(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],u=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ul(a,c.x,l.x,u.x,h.x),Ul(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}}var Da=Object.freeze({__proto__:null,ArcCurve:vd,CatmullRomCurve3:xd,CubicBezierCurve:mh,CubicBezierCurve3:Ed,EllipseCurve:Za,LineCurve:gh,LineCurve3:Ad,QuadraticBezierCurve:vh,QuadraticBezierCurve3:Cd,SplineCurve:xh});class Rd extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Da[i.type]().fromJSON(i))}return this}}class La extends Rd{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gh(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new vh(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new mh(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i),new Rt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new Za(t,e,n,i,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Se extends Ue{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const u=[],h=[],p=[],f=[];let g=0;const x=[],m=n/2;let d=0;M(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(f,2));function M(){const v=new L,C=new L;let S=0;const R=(e-t)/n;for(let A=0;A<=o;A++){const w=[],_=A/o,E=_*(e-t)+t;for(let N=0;N<=i;N++){const z=N/i,X=z*c+a,V=Math.sin(X),H=Math.cos(X);C.x=E*V,C.y=-_*n+m,C.z=E*H,h.push(C.x,C.y,C.z),v.set(V,R,H).normalize(),p.push(v.x,v.y,v.z),f.push(z,1-_),w.push(g++)}x.push(w)}for(let A=0;A<i;A++)for(let w=0;w<o;w++){const _=x[w][A],E=x[w+1][A],N=x[w+1][A+1],z=x[w][A+1];(t>0||w!==0)&&(u.push(_,E,z),S+=3),(e>0||w!==o-1)&&(u.push(E,N,z),S+=3)}l.addGroup(d,S,0),d+=S}function y(v){const C=g,S=new Rt,R=new L;let A=0;const w=v===!0?t:e,_=v===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,m*_,0),p.push(0,_,0),f.push(.5,.5),g++;const E=g;for(let N=0;N<=i;N++){const X=N/i*c+a,V=Math.cos(X),H=Math.sin(X);R.x=w*H,R.y=m*_,R.z=w*V,h.push(R.x,R.y,R.z),p.push(0,_,0),S.x=V*.5+.5,S.y=H*.5*_+.5,f.push(S.x,S.y),g++}for(let N=0;N<i;N++){const z=C+N,X=E+N;v===!0?u.push(X,X+1,z):u.push(X+1,X,z),A+=3}l.addGroup(d,A,v===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qo extends Ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),u(),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(o.slice(),3)),this.setAttribute("uv",new Ne(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new L,v=new L,C=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],v),f(e[S+2],C),c(y,v,C,M)}function c(M,y,v,C){const S=C+1,R=[];for(let A=0;A<=S;A++){R[A]=[];const w=M.clone().lerp(v,A/S),_=y.clone().lerp(v,A/S),E=S-A;for(let N=0;N<=E;N++)N===0&&A===S?R[A][N]=w:R[A][N]=w.clone().lerp(_,N/E)}for(let A=0;A<S;A++)for(let w=0;w<2*(S-A)-1;w++){const _=Math.floor(w/2);w%2===0?(p(R[A][_+1]),p(R[A+1][_]),p(R[A][_])):(p(R[A][_+1]),p(R[A+1][_+1]),p(R[A+1][_]))}}function l(M){const y=new L;for(let v=0;v<o.length;v+=3)y.x=o[v+0],y.y=o[v+1],y.z=o[v+2],y.normalize().multiplyScalar(M),o[v+0]=y.x,o[v+1]=y.y,o[v+2]=y.z}function u(){const M=new L;for(let y=0;y<o.length;y+=3){M.x=o[y+0],M.y=o[y+1],M.z=o[y+2];const v=m(M)/2/Math.PI+.5,C=d(M)/Math.PI+.5;r.push(v,1-C)}g(),h()}function h(){for(let M=0;M<r.length;M+=6){const y=r[M+0],v=r[M+2],C=r[M+4],S=Math.max(y,v,C),R=Math.min(y,v,C);S>.9&&R<.1&&(y<.2&&(r[M+0]+=1),v<.2&&(r[M+2]+=1),C<.2&&(r[M+4]+=1))}}function p(M){o.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const M=new L,y=new L,v=new L,C=new L,S=new Rt,R=new Rt,A=new Rt;for(let w=0,_=0;w<o.length;w+=9,_+=6){M.set(o[w+0],o[w+1],o[w+2]),y.set(o[w+3],o[w+4],o[w+5]),v.set(o[w+6],o[w+7],o[w+8]),S.set(r[_+0],r[_+1]),R.set(r[_+2],r[_+3]),A.set(r[_+4],r[_+5]),C.copy(M).add(y).add(v).divideScalar(3);const E=m(C);x(S,_+0,M,E),x(R,_+2,y,E),x(A,_+4,v,E)}}function x(M,y,v,C){C<0&&M.x===1&&(r[y]=M.x-1),v.x===0&&v.z===0&&(r[y]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.vertices,t.indices,t.radius,t.details)}}class tr extends Qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tr(t.radius,t.detail)}}class fs extends La{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new La().fromJSON(i))}return this}}function Pd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Mh(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=Nd(s,t,o,e)),s.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let p=e;p<i;p+=e){const f=s[p],g=s[p+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ys(o,r,e,a,c,l,0),r}function Mh(s,t,e,n,i){let o;if(i===qd(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=kl(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=kl(r/n|0,s[r],s[r+1],o);return o&&ps(o,o.next)&&(Zs(o),o=o.next),o}function Ci(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ps(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Bd(s,n,i,o);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(o?Ld(s,n,i,o):Dd(s)){t.push(c.i,s.i,l.i),Zs(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=Id(Ci(s),t),Ys(s,t,e,n,i,o,2)):r===2&&Fd(s,t,e,n,i,o):Ys(Ci(s),t,e,n,i,o,1);break}}}function Dd(s){const t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(i,o,r),h=Math.min(a,c,l),p=Math.max(i,o,r),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&Is(i,a,o,c,r,l,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ld(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Ie(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,u=i.y,h=o.y,p=r.y,f=Math.min(a,c,l),g=Math.min(u,h,p),x=Math.max(a,c,l),m=Math.max(u,h,p),d=Ia(f,g,t,e,n),M=Ia(x,m,t,e,n);let y=s.prevZ,v=s.nextZ;for(;y&&y.z>=d&&v&&v.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&Is(a,u,c,h,l,p,y.x,y.y)&&Ie(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Is(a,u,c,h,l,p,v.x,v.y)&&Ie(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&Is(a,u,c,h,l,p,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Is(a,u,c,h,l,p,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Id(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ps(n,i)&&_h(n,e,e.next,i)&&$s(n,i)&&$s(i,n)&&(t.push(n.i,e.i,i.i),Zs(e),Zs(e.next),e=s=i),e=e.next}while(e!==s);return Ci(e)}function Fd(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Vd(r,a)){let c=Sh(r,a);r=Ci(r,r.next),c=Ci(c,c.next),Ys(r,t,e,n,i,o,0),Ys(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Nd(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=Mh(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Hd(l))}i.sort(Ud);for(let o=0;o<i.length;o++)e=kd(i[o],e);return e}function Ud(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function kd(s,t){const e=Od(s,t);if(!e)return t;const n=Sh(e,s);return Ci(n,n.next),Ci(e,e.next)}function Od(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(ps(s,e))return e;do{if(ps(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>o&&(o=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&yh(i<l?n:o,i,c,l,i<l?o:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);$s(e,s)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&zd(r,e)))&&(r=e,u=h)}e=e.next}while(e!==a);return r}function zd(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function Bd(s,t,e,n){let i=s;do i.z===0&&(i.z=Ia(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Gd(i)}function Gd(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function Ia(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Hd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function yh(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function Is(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&yh(s,t,e,n,i,o,r,a)}function Vd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Wd(s,t)&&($s(s,t)&&$s(t,s)&&Xd(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||ps(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ps(s,t){return s.x===t.x&&s.y===t.y}function _h(s,t,e,n){const i=Ao(Ie(s,t,e)),o=Ao(Ie(s,t,n)),r=Ao(Ie(e,n,s)),a=Ao(Ie(e,n,t));return!!(i!==o&&r!==a||i===0&&Eo(s,e,t)||o===0&&Eo(s,n,t)||r===0&&Eo(e,s,n)||a===0&&Eo(e,t,n))}function Eo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ao(s){return s>0?1:s<0?-1:0}function Wd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&_h(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function $s(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function Xd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Sh(s,t){const e=Fa(s.i,s.x,s.y),n=Fa(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function kl(s,t,e,n){const i=Fa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qd(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Yd{static triangulate(t,e,n=2){return Pd(t,e,n)}}class Bs{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Ol(t),zl(n,t);let r=t.length;e.forEach(Ol);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,zl(n,e[c]);const a=Yd.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Ol(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ri extends Ue{constructor(t=new fs([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Ne(i,3)),this.setAttribute("uv",new Ne(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:$d;let y,v=!1,C,S,R,A;d&&(y=d.getSpacedPoints(u),v=!0,p=!1,C=d.computeFrenetFrames(u,!1),S=new L,R=new L,A=new L),p||(m=0,f=0,g=0,x=0);const w=a.extractPoints(l);let _=w.shape;const E=w.holes;if(!Bs.isClockWise(_)){_=_.reverse();for(let dt=0,ft=E.length;dt<ft;dt++){const $=E[dt];Bs.isClockWise($)&&(E[dt]=$.reverse())}}function z(dt){const $=10000000000000001e-36;let xt=dt[0];for(let ot=1;ot<=dt.length;ot++){const P=ot%dt.length,b=dt[P],J=b.x-xt.x,ht=b.y-xt.y,ct=J*J+ht*ht,j=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(xt.x),Math.abs(xt.y)),zt=$*j*j;if(ct<=zt){dt.splice(P,1),ot--;continue}xt=b}}z(_),E.forEach(z);const X=E.length,V=_;for(let dt=0;dt<X;dt++){const ft=E[dt];_=_.concat(ft)}function H(dt,ft,$){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(ft,$)}const rt=_.length;function k(dt,ft,$){let xt,ot,P;const b=dt.x-ft.x,J=dt.y-ft.y,ht=$.x-dt.x,ct=$.y-dt.y,j=b*b+J*J,zt=b*ct-J*ht;if(Math.abs(zt)>Number.EPSILON){const bt=Math.sqrt(j),Bt=Math.sqrt(ht*ht+ct*ct),ae=ft.x-J/bt,wt=ft.y+b/bt,Dt=$.x-ct/Bt,Gt=$.y+ht/Bt,Zt=((Dt-ae)*ct-(Gt-wt)*ht)/(b*ct-J*ht);xt=ae+b*Zt-dt.x,ot=wt+J*Zt-dt.y;const Lt=xt*xt+ot*ot;if(Lt<=2)return new Rt(xt,ot);P=Math.sqrt(Lt/2)}else{let bt=!1;b>Number.EPSILON?ht>Number.EPSILON&&(bt=!0):b<-Number.EPSILON?ht<-Number.EPSILON&&(bt=!0):Math.sign(J)===Math.sign(ct)&&(bt=!0),bt?(xt=-J,ot=b,P=Math.sqrt(j)):(xt=b,ot=J,P=Math.sqrt(j/2))}return new Rt(xt/P,ot/P)}const U=[];for(let dt=0,ft=V.length,$=ft-1,xt=dt+1;dt<ft;dt++,$++,xt++)$===ft&&($=0),xt===ft&&(xt=0),U[dt]=k(V[dt],V[$],V[xt]);const B=[];let O,et=U.concat();for(let dt=0,ft=X;dt<ft;dt++){const $=E[dt];O=[];for(let xt=0,ot=$.length,P=ot-1,b=xt+1;xt<ot;xt++,P++,b++)P===ot&&(P=0),b===ot&&(b=0),O[xt]=k($[xt],$[P],$[b]);B.push(O),et=et.concat(O)}const q=[],F=[];for(let dt=0;dt<m;dt++){const ft=dt/m,$=f*Math.cos(ft*Math.PI/2),xt=g*Math.sin(ft*Math.PI/2)+x;for(let ot=0,P=V.length;ot<P;ot++){const b=H(V[ot],U[ot],xt);tt(b.x,b.y,-$),ft==0&&q.push(b)}for(let ot=0,P=X;ot<P;ot++){const b=E[ot];O=B[ot];const J=[];for(let ht=0,ct=b.length;ht<ct;ht++){const j=H(b[ht],O[ht],xt);tt(j.x,j.y,-$),ft==0&&J.push(j)}ft==0&&F.push(J)}}const G=Bs.triangulateShape(q,F),st=G.length,it=g+x;for(let dt=0;dt<rt;dt++){const ft=p?H(_[dt],et[dt],it):_[dt];v?(R.copy(C.normals[0]).multiplyScalar(ft.x),S.copy(C.binormals[0]).multiplyScalar(ft.y),A.copy(y[0]).add(R).add(S),tt(A.x,A.y,A.z)):tt(ft.x,ft.y,0)}for(let dt=1;dt<=u;dt++)for(let ft=0;ft<rt;ft++){const $=p?H(_[ft],et[ft],it):_[ft];v?(R.copy(C.normals[dt]).multiplyScalar($.x),S.copy(C.binormals[dt]).multiplyScalar($.y),A.copy(y[dt]).add(R).add(S),tt(A.x,A.y,A.z)):tt($.x,$.y,h/u*dt)}for(let dt=m-1;dt>=0;dt--){const ft=dt/m,$=f*Math.cos(ft*Math.PI/2),xt=g*Math.sin(ft*Math.PI/2)+x;for(let ot=0,P=V.length;ot<P;ot++){const b=H(V[ot],U[ot],xt);tt(b.x,b.y,h+$)}for(let ot=0,P=E.length;ot<P;ot++){const b=E[ot];O=B[ot];for(let J=0,ht=b.length;J<ht;J++){const ct=H(b[J],O[J],xt);v?tt(ct.x,ct.y+y[u-1].y,y[u-1].x+$):tt(ct.x,ct.y,h+$)}}}nt(),St();function nt(){const dt=i.length/3;if(p){let ft=0,$=rt*ft;for(let xt=0;xt<st;xt++){const ot=G[xt];Pt(ot[2]+$,ot[1]+$,ot[0]+$)}ft=u+m*2,$=rt*ft;for(let xt=0;xt<st;xt++){const ot=G[xt];Pt(ot[0]+$,ot[1]+$,ot[2]+$)}}else{for(let ft=0;ft<st;ft++){const $=G[ft];Pt($[2],$[1],$[0])}for(let ft=0;ft<st;ft++){const $=G[ft];Pt($[0]+rt*u,$[1]+rt*u,$[2]+rt*u)}}n.addGroup(dt,i.length/3-dt,0)}function St(){const dt=i.length/3;let ft=0;Mt(V,ft),ft+=V.length;for(let $=0,xt=E.length;$<xt;$++){const ot=E[$];Mt(ot,ft),ft+=ot.length}n.addGroup(dt,i.length/3-dt,1)}function Mt(dt,ft){let $=dt.length;for(;--$>=0;){const xt=$;let ot=$-1;ot<0&&(ot=dt.length-1);for(let P=0,b=u+m*2;P<b;P++){const J=rt*P,ht=rt*(P+1),ct=ft+xt+J,j=ft+ot+J,zt=ft+ot+ht,bt=ft+xt+ht;Ct(ct,j,zt,bt)}}}function tt(dt,ft,$){c.push(dt),c.push(ft),c.push($)}function Pt(dt,ft,$){D(dt),D(ft),D($);const xt=i.length/3,ot=M.generateTopUV(n,i,xt-3,xt-2,xt-1);$t(ot[0]),$t(ot[1]),$t(ot[2])}function Ct(dt,ft,$,xt){D(dt),D(ft),D(xt),D(ft),D($),D(xt);const ot=i.length/3,P=M.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);$t(P[0]),$t(P[1]),$t(P[3]),$t(P[1]),$t(P[2]),$t(P[3])}function D(dt){i.push(c[dt*3+0]),i.push(c[dt*3+1]),i.push(c[dt*3+2])}function $t(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zd(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Da[i.type]().fromJSON(i)),new Ri(n,t.options)}}const $d={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new Rt(o,r),new Rt(a,c),new Rt(l,u)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[o*3],m=t[o*3+1],d=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Rt(r,1-c),new Rt(l,1-h),new Rt(p,1-g),new Rt(x,1-d)]:[new Rt(a,1-c),new Rt(u,1-h),new Rt(f,1-g),new Rt(m,1-d)]}};function Zd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ka extends Qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class Fe extends Ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=t/a,p=e/c,f=[],g=[],x=[],m=[];for(let d=0;d<u;d++){const M=d*p-r;for(let y=0;y<l;y++){const v=y*h-o;g.push(v,-M,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const y=M+l*d,v=M+l*(d+1),C=M+1+l*(d+1),S=M+1+l*d;f.push(y,v,S),f.push(v,C,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pi extends Ue{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new L,p=new L,f=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const M=[],y=d/n;let v=0;d===0&&r===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const S=C/e;h.x=-t*Math.cos(i+S*o)*Math.sin(r+y*a),h.y=t*Math.cos(r+y*a),h.z=t*Math.sin(i+S*o)*Math.sin(r+y*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),m.push(S+v,1-y),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const y=u[d][M+1],v=u[d][M],C=u[d+1][M],S=u[d+1][M+1];(d!==0||r>0)&&f.push(y,v,S),(d!==n-1||c<Math.PI)&&f.push(v,C,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class js extends Ue{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],u=new L,h=new L,p=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*o,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,d=(i+1)*(f-1)+g,M=(i+1)*f+g;r.push(x,m,M),r.push(m,d,M)}this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ht extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jd extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kd extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bl={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class jd{constructor(t,e,n){const i=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&i.onStart!==void 0&&i.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,i.onProgress!==void 0&&i.onProgress(u,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Qd=new jd;class ja{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ja.DEFAULT_MATERIAL_NAME="__DEFAULT";class tf extends ja{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Bl.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=qs("img");function c(){u(),Bl.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){u(),i&&i(h),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class ef extends ja{constructor(t){super(t)}load(t,e,n,i){const o=new Ke,r=new tf(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class er extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new W(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nf extends er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ir=new xe,Gl=new L,Hl=new L;class Qa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Hl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hl),e.updateMatrixWorld(),Ir.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ir),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ir)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sf extends Qa{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=us*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class of extends er{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new sf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Vl=new xe,Rs=new L,Fr=new L;class rf extends Qa{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rs),Fr.copy(n.position),Fr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fr),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Vl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl)}}class Wl extends er{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tl extends hh{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class af extends Qa{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lf extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new af}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cf extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Xl(s,t,e,n){const i=hf(n);switch(e){case $c:return s*t;case Jc:return s*t;case Kc:return s*t*2;case Ga:return s*t/i.components*i.byteLength;case Ha:return s*t/i.components*i.byteLength;case jc:return s*t*2/i.components*i.byteLength;case Va:return s*t*2/i.components*i.byteLength;case Zc:return s*t*3/i.components*i.byteLength;case An:return s*t*4/i.components*i.byteLength;case Wa:return s*t*4/i.components*i.byteLength;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:case aa:return Math.max(s,16)*Math.max(t,8)/4;case sa:case ra:return Math.max(s,8)*Math.max(t,8)/2;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zo:case Ta:case Ea:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Qc:case Aa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ca:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hf(s){switch(s){case Jn:case Xc:return{byteLength:1,components:1};case Hs:case qc:case Ks:return{byteLength:2,components:1};case za:case Ba:return{byteLength:2,components:4};case Ei:case Oa:case In:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ua}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ua);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wh(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function uf(s){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,hp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,O0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:Mf,batching_pars_vertex:yf,batching_vertex:_f,begin_vertex:Sf,beginnormal_vertex:wf,bsdfs:bf,iridescence_fragment:Tf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Pf,color_fragment:Df,color_pars_fragment:Lf,color_pars_vertex:If,color_vertex:Ff,common:Nf,cube_uv_reflection_fragment:Uf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Of,displacementmap_vertex:zf,emissivemap_fragment:Bf,emissivemap_pars_fragment:Gf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sp,envmap_vertex:$f,fog_vertex:Zf,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:op,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:vp,map_fragment:xp,map_pars_fragment:Mp,map_particle_fragment:yp,map_particle_pars_fragment:_p,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:bp,morphcolor_vertex:Tp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Ap,morphtarget_vertex:Cp,normal_fragment_begin:Rp,normal_fragment_maps:Pp,normal_pars_fragment:Dp,normal_pars_vertex:Lp,normal_vertex:Ip,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Op,opaque_fragment:zp,packing:Bp,premultiplied_alpha_fragment:Gp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:$p,shadowmap_vertex:Zp,shadowmask_pars_fragment:Jp,skinbase_vertex:Kp,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:t0,specularmap_fragment:e0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:s0,transmission_fragment:o0,transmission_pars_fragment:r0,uv_pars_fragment:a0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:v0,depth_frag:x0,distanceRGBA_vert:M0,distanceRGBA_frag:y0,equirect_vert:_0,equirect_frag:S0,linedashed_vert:w0,linedashed_frag:b0,meshbasic_vert:T0,meshbasic_frag:E0,meshlambert_vert:A0,meshlambert_frag:C0,meshmatcap_vert:R0,meshmatcap_frag:P0,meshnormal_vert:D0,meshnormal_frag:L0,meshphong_vert:I0,meshphong_frag:F0,meshphysical_vert:N0,meshphysical_frag:U0,meshtoon_vert:k0,meshtoon_frag:O0,points_vert:z0,points_frag:B0,shadow_vert:G0,shadow_frag:H0,sprite_vert:V0,sprite_frag:W0},Wt={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Dn={basic:{uniforms:sn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:sn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new W(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:sn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:sn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:sn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new W(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:sn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:sn([Wt.points,Wt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:sn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:sn([Wt.common,Wt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:sn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:sn([Wt.sprite,Wt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:sn([Wt.common,Wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:sn([Wt.lights,Wt.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Dn.physical={uniforms:sn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Co={r:0,b:0,g:0},gi=new pn,X0=new xe;function q0(s,t,e,n,i,o,r){const a=new W(0);let c=o===!0?0:1,l,u,h=null,p=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const C=g(y);C===null?d(a,c):C&&C.isColor&&(d(C,1),v=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===jo)?(u===void 0&&(u=new vt(new Ft(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ds(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),gi.copy(v.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(gi)),u.material.toneMapped=ye.getTransfer(C.colorSpace)!==Ee,(h!==C||p!==C.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=C,p=C.version,f=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new vt(new Fe(2,2),new an({name:"BackgroundMaterial",uniforms:ds(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ye.getTransfer(C.colorSpace)!==Ee,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||p!==C.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=C,p=C.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(Co,ch(s)),n.buffers.color.setClear(Co.r,Co.g,Co.b,v,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:x,addToRenderList:m,dispose:M}}function Y0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let o=i,r=!1;function a(_,E,N,z,X){let V=!1;const H=h(z,N,E);o!==H&&(o=H,l(o.object)),V=f(_,z,N,X),V&&g(_,z,N,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,v(_,E,N,z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function u(_){return s.deleteVertexArray(_)}function h(_,E,N){const z=N.wireframe===!0;let X=n[_.id];X===void 0&&(X={},n[_.id]=X);let V=X[E.id];V===void 0&&(V={},X[E.id]=V);let H=V[z];return H===void 0&&(H=p(c()),V[z]=H),H}function p(_){const E=[],N=[],z=[];for(let X=0;X<e;X++)E[X]=0,N[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,E,N,z){const X=o.attributes,V=E.attributes;let H=0;const rt=N.getAttributes();for(const k in rt)if(rt[k].location>=0){const B=X[k];let O=V[k];if(O===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(O=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(O=_.instanceColor)),B===void 0||B.attribute!==O||O&&B.data!==O.data)return!0;H++}return o.attributesNum!==H||o.index!==z}function g(_,E,N,z){const X={},V=E.attributes;let H=0;const rt=N.getAttributes();for(const k in rt)if(rt[k].location>=0){let B=V[k];B===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(B=_.instanceColor));const O={};O.attribute=B,B&&B.data&&(O.data=B.data),X[k]=O,H++}o.attributes=X,o.attributesNum=H,o.index=z}function x(){const _=o.newAttributes;for(let E=0,N=_.length;E<N;E++)_[E]=0}function m(_){d(_,0)}function d(_,E){const N=o.newAttributes,z=o.enabledAttributes,X=o.attributeDivisors;N[_]=1,z[_]===0&&(s.enableVertexAttribArray(_),z[_]=1),X[_]!==E&&(s.vertexAttribDivisor(_,E),X[_]=E)}function M(){const _=o.newAttributes,E=o.enabledAttributes;for(let N=0,z=E.length;N<z;N++)E[N]!==_[N]&&(s.disableVertexAttribArray(N),E[N]=0)}function y(_,E,N,z,X,V,H){H===!0?s.vertexAttribIPointer(_,E,N,X,V):s.vertexAttribPointer(_,E,N,z,X,V)}function v(_,E,N,z){x();const X=z.attributes,V=N.getAttributes(),H=E.defaultAttributeValues;for(const rt in V){const k=V[rt];if(k.location>=0){let U=X[rt];if(U===void 0&&(rt==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),rt==="instanceColor"&&_.instanceColor&&(U=_.instanceColor)),U!==void 0){const B=U.normalized,O=U.itemSize,et=t.get(U);if(et===void 0)continue;const q=et.buffer,F=et.type,G=et.bytesPerElement,st=F===s.INT||F===s.UNSIGNED_INT||U.gpuType===Oa;if(U.isInterleavedBufferAttribute){const it=U.data,nt=it.stride,St=U.offset;if(it.isInstancedInterleavedBuffer){for(let Mt=0;Mt<k.locationSize;Mt++)d(k.location+Mt,it.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Mt=0;Mt<k.locationSize;Mt++)m(k.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Mt=0;Mt<k.locationSize;Mt++)y(k.location+Mt,O/k.locationSize,F,B,nt*G,(St+O/k.locationSize*Mt)*G,st)}else{if(U.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)d(k.location+it,U.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let it=0;it<k.locationSize;it++)m(k.location+it);s.bindBuffer(s.ARRAY_BUFFER,q);for(let it=0;it<k.locationSize;it++)y(k.location+it,O/k.locationSize,F,B,O*G,O/k.locationSize*it*G,st)}}else if(H!==void 0){const B=H[rt];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(k.location,B);break;case 3:s.vertexAttrib3fv(k.location,B);break;case 4:s.vertexAttrib4fv(k.location,B);break;default:s.vertexAttrib1fv(k.location,B)}}}}M()}function C(){A();for(const _ in n){const E=n[_];for(const N in E){const z=E[N];for(const X in z)u(z[X].object),delete z[X];delete E[N]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;const E=n[_.id];for(const N in E){const z=E[N];for(const X in z)u(z[X].object),delete z[X];delete E[N]}delete n[_.id]}function R(_){for(const E in n){const N=n[E];if(N[_.id]===void 0)continue;const z=N[_.id];for(const X in z)u(z[X].object),delete z[X];delete N[_.id]}}function A(){w(),r=!0,o!==i&&(o=i,l(o.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function $0(s,t,e){let n;function i(l){n=l}function o(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,p){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*p[x];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Z0(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==An&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const A=R===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Jn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!A)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:C,maxSamples:S}}function J0(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new yi,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||n!==0||i;return i=p,n=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||g===null||g.length===0||o&&!m)o?u(null):l();else{const M=o?0:n,y=M*4;let v=d.clippingState||null;c.value=v,v=u(g,p,y,f);for(let C=0;C!==y;++C)v[C]=e[C];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const d=f+x*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=f;y!==x;++y,v+=4)r.copy(h[y]).applyMatrix4(M,a),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function K0(s){let t=new WeakMap;function e(r,a){return a===ea?r.mapping=ls:a===na&&(r.mapping=cs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ea||a===na)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new ad(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const is=4,ql=[.125,.215,.35,.446,.526,.582],wi=20,Nr=new tl,Yl=new W;let Ur=null,kr=0,Or=0,zr=!1;const _i=(1+Math.sqrt(5))/2,ji=1/_i,$l=[new L(-_i,ji,0),new L(_i,ji,0),new L(-ji,0,_i),new L(ji,0,_i),new L(0,_i,-ji),new L(0,_i,ji),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],j0=new L;class Zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=j0}=o;Ur=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Or=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ur,kr,Or),this._renderer.xr.enabled=zr,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ur=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Or=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ks,format:An,colorSpace:hs,depthBuffer:!1},i=Jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(o)),this._blurMaterial=tm(o,t,e)}return i}_compileMaterial(t){const e=new vt(this._lodPlanes[0],t);this._renderer.compile(e,Nr)}_sceneToCubeUV(t,e,n,i,o){const c=new hn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(Yl),h.toneMapping=li,h.autoClear=!1;const g=new Ii({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),x=new vt(new Ft,g);let m=!1;const d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,m=!0):(g.color.copy(Yl),m=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[M],o.y,o.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[M],o.z)):(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[M]));const v=this._cubeSize;Ro(i,y*v,M>2?v:0,v,v),h.setRenderTarget(i),m&&h.render(x,c),h.render(t,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=p,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ls||t.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new vt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Nr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=$l[(i-o-1)%$l.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new vt(this._lodPlanes[i],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*wi-1),x=o/g,m=isFinite(o)?1+Math.floor(u*x):wi;m>wi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const d=[];let M=0;for(let R=0;R<wi;++R){const A=R/x,w=Math.exp(-A*A/2);d.push(w),R===0?M+=w:R<m&&(M+=2*w)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;const v=this._sizeLods[i],C=3*v*(i>y-is?i-y+is:0),S=4*(this._cubeSize-v);Ro(e,C,S,3*v,2*v),c.setRenderTarget(e),c.render(h,Nr)}}function Q0(s){const t=[],e=[],n=[];let i=s;const o=s-is+1+ql.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-is?c=ql[r-s+is-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,d=1,M=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(d*g*f);for(let S=0;S<f;S++){const R=S%3*2/3-1,A=S>2?0:-1,w=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];M.set(w,x*g*S),y.set(p,m*g*S);const _=[S,S,S,S,S,S];v.set(_,d*g*S)}const C=new Ue;C.setAttribute("position",new ue(M,x)),C.setAttribute("uv",new ue(y,m)),C.setAttribute("faceIndex",new ue(v,d)),t.push(C),i>is&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jl(s,t,e){const n=new Ai(s,t,e);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function tm(s,t,e){const n=new Float32Array(wi),i=new L(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:el(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Kl(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function jl(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function em(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ea||c===na,u=c===ls||c===cs;if(l||u){let h=t.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Zl(s)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Zl(s)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function nm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Bo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function im(s,t,e,n){const i={},o=new WeakMap;function r(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete i[p.id];const f=o.get(p);f&&(t.remove(f),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return i[p.id]===!0||(p.addEventListener("dispose",r),i[p.id]=!0,e.memory.geometries++),p}function c(h){const p=h.attributes;for(const f in p)t.update(p[f],s.ARRAY_BUFFER)}function l(h){const p=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let y=0,v=M.length;y<v;y+=3){const C=M[y+0],S=M[y+1],R=M[y+2];p.push(C,S,S,R,R,C)}}else if(g!==void 0){const M=g.array;x=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const C=y+0,S=y+1,R=y+2;p.push(C,S,S,R,R,C)}}else return;const m=new(nh(p)?lh:ah)(p,1);m.version=x;const d=o.get(h);d&&t.remove(d),o.set(h,m)}function u(h){const p=o.get(h);if(p){const f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function sm(s,t,e){let n;function i(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,f){s.drawElements(n,f,o,p*r),e.update(f,n,1)}function l(p,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,p*r,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function h(p,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/r,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,p,0,x,0,g);let d=0;for(let M=0;M<g;M++)d+=f[M]*x[M];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function om(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rm(s,t,e){const n=new WeakMap,i=new Ae;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*C*4*h),R=new ih(S,v,C,h);R.type=In,R.needsUpdate=!0;const A=y*4;for(let _=0;_<h;_++){const E=m[_],N=d[_],z=M[_],X=v*C*4*_;for(let V=0;V<E.count;V++){const H=V*A;f===!0&&(i.fromBufferAttribute(E,V),S[X+H+0]=i.x,S[X+H+1]=i.y,S[X+H+2]=i.z,S[X+H+3]=0),g===!0&&(i.fromBufferAttribute(N,V),S[X+H+4]=i.x,S[X+H+5]=i.y,S[X+H+6]=i.z,S[X+H+7]=0),x===!0&&(i.fromBufferAttribute(z,V),S[X+H+8]=i.x,S[X+H+9]=i.y,S[X+H+10]=i.z,S[X+H+11]=z.itemSize===4?i.w:1)}}p={count:h,texture:R,size:new Rt(v,C)},n.set(a,p),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:o}}function am(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return h}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const bh=new Ke,Ql=new ph(1,1),Th=new ih,Eh=new Wu,Ah=new uh,tc=[],ec=[],nc=new Float32Array(16),ic=new Float32Array(9),sc=new Float32Array(4);function vs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=tc[i];if(o===void 0&&(o=new Float32Array(i),tc[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function nr(s,t){let e=ec[t];e===void 0&&(e=new Int32Array(t),ec[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function lm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;sc.set(n),s.uniformMatrix2fv(this.addr,!1,sc),We(e,n)}}function fm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;ic.set(n),s.uniformMatrix3fv(this.addr,!1,ic),We(e,n)}}function pm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;nc.set(n),s.uniformMatrix4fv(this.addr,!1,nc),We(e,n)}}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function Mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function Sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function wm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Ql.compareFunction=eh,o=Ql):o=bh,e.setTexture2D(t||o,i)}function bm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Eh,i)}function Tm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ah,i)}function Em(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Th,i)}function Am(s){switch(s){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return Mm;case 36294:return ym;case 36295:return _m;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}function Cm(s,t){s.uniform1fv(this.addr,t)}function Rm(s,t){const e=vs(t,this.size,2);s.uniform2fv(this.addr,e)}function Pm(s,t){const e=vs(t,this.size,3);s.uniform3fv(this.addr,e)}function Dm(s,t){const e=vs(t,this.size,4);s.uniform4fv(this.addr,e)}function Lm(s,t){const e=vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Im(s,t){const e=vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Fm(s,t){const e=vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Nm(s,t){s.uniform1iv(this.addr,t)}function Um(s,t){s.uniform2iv(this.addr,t)}function km(s,t){s.uniform3iv(this.addr,t)}function Om(s,t){s.uniform4iv(this.addr,t)}function zm(s,t){s.uniform1uiv(this.addr,t)}function Bm(s,t){s.uniform2uiv(this.addr,t)}function Gm(s,t){s.uniform3uiv(this.addr,t)}function Hm(s,t){s.uniform4uiv(this.addr,t)}function Vm(s,t,e){const n=this.cache,i=t.length,o=nr(e,i);Ve(n,o)||(s.uniform1iv(this.addr,o),We(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||bh,o[r])}function Wm(s,t,e){const n=this.cache,i=t.length,o=nr(e,i);Ve(n,o)||(s.uniform1iv(this.addr,o),We(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Eh,o[r])}function Xm(s,t,e){const n=this.cache,i=t.length,o=nr(e,i);Ve(n,o)||(s.uniform1iv(this.addr,o),We(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Ah,o[r])}function qm(s,t,e){const n=this.cache,i=t.length,o=nr(e,i);Ve(n,o)||(s.uniform1iv(this.addr,o),We(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Th,o[r])}function Ym(s){switch(s){case 5126:return Cm;case 35664:return Rm;case 35665:return Pm;case 35666:return Dm;case 35674:return Lm;case 35675:return Im;case 35676:return Fm;case 5124:case 35670:return Nm;case 35667:case 35671:return Um;case 35668:case 35672:return km;case 35669:case 35673:return Om;case 5125:return zm;case 36294:return Bm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}}class Jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Br=/(\w+)(\])?(\[|\.)?/g;function oc(s,t){s.seq.push(t),s.map[t.id]=t}function Km(s,t,e){const n=s.name,i=n.length;for(Br.lastIndex=0;;){const o=Br.exec(n),r=Br.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){oc(e,l===void 0?new $m(a,s,t):new Zm(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Jm(a),oc(e,h)),e=h}}}class Go{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);Km(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function rc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const jm=37297;let Qm=0;function tg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const ac=new de;function eg(s){ye._getMatrix(ac,ye.workingColorSpace,s);const t=`mat3( ${ac.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case Wo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function lc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+tg(s.getShaderSource(t),r)}else return i}function ng(s,t){const e=eg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ig(s,t){let e;switch(t){case nu:e="Linear";break;case iu:e="Reinhard";break;case su:e="Cineon";break;case Vc:e="ACESFilmic";break;case ru:e="AgX";break;case au:e="Neutral";break;case ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Po=new L;function sg(){ye.getLuminanceCoefficients(Po);const s=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function rg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Fs(s){return s!==""}function cc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(s){return s.replace(lg,hg)}const cg=new Map;function hg(s,t){let e=fe[t];if(e===void 0){const n=cg.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Na(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(s){return s.replace(ug,dg)}function dg(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function dc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ka?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function pg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function gg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case tu:t="ENVMAP_BLENDING_MIX";break;case eu:t="ENVMAP_BLENDING_ADD";break}return t}function vg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xg(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=fg(e),l=pg(e),u=mg(e),h=gg(e),p=vg(e),f=og(e),g=rg(o),x=i.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),d.length>0&&(d+=`
`)):(m=[dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),d=[dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?fe.tonemapping_pars_fragment:"",e.toneMapping!==li?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),r=Na(r),r=cc(r,e),r=hc(r,e),a=Na(a),a=cc(a,e),a=hc(a,e),r=uc(r),a=uc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=M+m+r,v=M+d+a,C=rc(i,i.VERTEX_SHADER,y),S=rc(i,i.FRAGMENT_SHADER,v);i.attachShader(x,C),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(E){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(C).trim(),X=i.getShaderInfoLog(S).trim();let V=!0,H=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,S);else{const rt=lc(i,C,"vertex"),k=lc(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+rt+`
`+k)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||X==="")&&(H=!1);H&&(E.diagnostics={runnable:V,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:d}})}i.deleteShader(C),i.deleteShader(S),A=new Go(i,x),w=ag(i,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,jm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=S,this}let Mg=0;class yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _g(t),e.set(t,n)),n}}class _g{constructor(t){this.id=Mg++,this.code=t,this.usedTimes=0}}function Sg(s,t,e,n,i,o,r){const a=new oh,c=new yg,l=new Set,u=[],h=i.logarithmicDepthBuffer,p=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,E,N,z){const X=N.fog,V=z.geometry,H=w.isMeshStandardMaterial?N.environment:null,rt=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),k=rt&&rt.mapping===jo?rt.image.height:null,U=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const B=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,O=B!==void 0?B.length:0;let et=0;V.morphAttributes.position!==void 0&&(et=1),V.morphAttributes.normal!==void 0&&(et=2),V.morphAttributes.color!==void 0&&(et=3);let q,F,G,st;if(U){const ve=Dn[U];q=ve.vertexShader,F=ve.fragmentShader}else q=w.vertexShader,F=w.fragmentShader,c.update(w),G=c.getVertexShaderID(w),st=c.getFragmentShaderID(w);const it=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),St=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,tt=!!w.map,Pt=!!w.matcap,Ct=!!rt,D=!!w.aoMap,$t=!!w.lightMap,dt=!!w.bumpMap,ft=!!w.normalMap,$=!!w.displacementMap,xt=!!w.emissiveMap,ot=!!w.metalnessMap,P=!!w.roughnessMap,b=w.anisotropy>0,J=w.clearcoat>0,ht=w.dispersion>0,ct=w.iridescence>0,j=w.sheen>0,zt=w.transmission>0,bt=b&&!!w.anisotropyMap,Bt=J&&!!w.clearcoatMap,ae=J&&!!w.clearcoatNormalMap,wt=J&&!!w.clearcoatRoughnessMap,Dt=ct&&!!w.iridescenceMap,Gt=ct&&!!w.iridescenceThicknessMap,Zt=j&&!!w.sheenColorMap,Lt=j&&!!w.sheenRoughnessMap,se=!!w.specularMap,oe=!!w.specularColorMap,me=!!w.specularIntensityMap,K=zt&&!!w.transmissionMap,kt=zt&&!!w.thicknessMap,gt=!!w.gradientMap,yt=!!w.alphaMap,Ot=w.alphaTest>0,Ut=!!w.alphaHash,Jt=!!w.extensions;let be=li;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(be=s.toneMapping);const Pe={shaderID:U,shaderType:w.type,shaderName:w.name,vertexShader:q,fragmentShader:F,defines:w.defines,customVertexShaderID:G,customFragmentShaderID:st,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&z._colorsTexture!==null,instancing:St,instancingColor:St&&z.instanceColor!==null,instancingMorph:St&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:hs,alphaToCoverage:!!w.alphaToCoverage,map:tt,matcap:Pt,envMap:Ct,envMapMode:Ct&&rt.mapping,envMapCubeUVHeight:k,aoMap:D,lightMap:$t,bumpMap:dt,normalMap:ft,displacementMap:p&&$,emissiveMap:xt,normalMapObjectSpace:ft&&w.normalMapType===uu,normalMapTangentSpace:ft&&w.normalMapType===th,metalnessMap:ot,roughnessMap:P,anisotropy:b,anisotropyMap:bt,clearcoat:J,clearcoatMap:Bt,clearcoatNormalMap:ae,clearcoatRoughnessMap:wt,dispersion:ht,iridescence:ct,iridescenceMap:Dt,iridescenceThicknessMap:Gt,sheen:j,sheenColorMap:Zt,sheenRoughnessMap:Lt,specularMap:se,specularColorMap:oe,specularIntensityMap:me,transmission:zt,transmissionMap:K,thicknessMap:kt,gradientMap:gt,opaque:w.transparent===!1&&w.blending===ss&&w.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ot,alphaHash:Ut,combine:w.combine,mapUv:tt&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:$t&&x(w.lightMap.channel),bumpMapUv:dt&&x(w.bumpMap.channel),normalMapUv:ft&&x(w.normalMap.channel),displacementMapUv:$&&x(w.displacementMap.channel),emissiveMapUv:xt&&x(w.emissiveMap.channel),metalnessMapUv:ot&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:bt&&x(w.anisotropyMap.channel),clearcoatMapUv:Bt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(w.sheenRoughnessMap.channel),specularMapUv:se&&x(w.specularMap.channel),specularColorMapUv:oe&&x(w.specularColorMap.channel),specularIntensityMapUv:me&&x(w.specularIntensityMap.channel),transmissionMapUv:K&&x(w.transmissionMap.channel),thicknessMapUv:kt&&x(w.thicknessMap.channel),alphaMapUv:yt&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ft||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(tt||yt),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:nt,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:et,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:tt&&w.map.isVideoTexture===!0&&ye.getTransfer(w.map.colorSpace)===Ee,decodeVideoTextureEmissive:xt&&w.emissiveMap.isVideoTexture===!0&&ye.getTransfer(w.emissiveMap.colorSpace)===Ee,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===$e,flipSided:w.side===rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Jt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&w.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function d(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const E in w.defines)_.push(E),_.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(M(_,w),y(_,w),_.push(s.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function M(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const _=g[w.type];let E;if(_){const N=Dn[_];E=id.clone(N.uniforms)}else E=w.uniforms;return E}function C(w,_){let E;for(let N=0,z=u.length;N<z;N++){const X=u[N];if(X.cacheKey===_){E=X,++E.usedTimes;break}}return E===void 0&&(E=new xg(s,_,w,o),u.push(E)),E}function S(w){if(--w.usedTimes===0){const _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function R(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:C,releaseProgram:S,releaseShaderCache:R,programs:u,dispose:A}}function wg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function bg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function fc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function pc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(h,p,f,g,x,m){let d=s[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),t++,d}function a(h,p,f,g,x,m){const d=r(h,p,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):e.push(d)}function c(h,p,f,g,x,m){const d=r(h,p,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):e.unshift(d)}function l(h,p){e.length>1&&e.sort(h||bg),n.length>1&&n.sort(p||fc),i.length>1&&i.sort(p||fc)}function u(){for(let h=t,p=s.length;h<p;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:u,sort:l}}function Tg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new pc,s.set(n,[r])):i>=o.length?(r=new pc,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Eg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new W};break;case"SpotLight":e={position:new L,direction:new L,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new W,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new W,groundColor:new W};break;case"RectAreaLight":e={color:new W,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Ag(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Cg=0;function Rg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Pg(s){const t=new Eg,e=Ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,o=new xe,r=new xe;function a(l){let u=0,h=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,M=0,y=0,v=0,C=0,S=0,R=0;l.sort(Rg);for(let w=0,_=l.length;w<_;w++){const E=l[w],N=E.color,z=E.intensity,X=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=N.r*z,h+=N.g*z,p+=N.b*z;else if(E.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(E.sh.coefficients[H],z);R++}else if(E.isDirectionalLight){const H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const rt=E.shadow,k=e.get(E);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=E.shadow.matrix,M++}n.directional[f]=H,f++}else if(E.isSpotLight){const H=t.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(N).multiplyScalar(z),H.distance=X,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[x]=H;const rt=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,rt.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[x]=rt.matrix,E.castShadow){const k=e.get(E);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=V,v++}x++}else if(E.isRectAreaLight){const H=t.get(E);H.color.copy(N).multiplyScalar(z),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=H,m++}else if(E.isPointLight){const H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){const rt=E.shadow,k=e.get(E);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,k.shadowCameraNear=rt.camera.near,k.shadowCameraFar=rt.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=H,g++}else if(E.isHemisphereLight){const H=t.get(E);H.skyColor.copy(E.color).multiplyScalar(z),H.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[d]=H,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==M||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==C||A.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=M,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=C,A.numLightProbes=R,n.version=Cg++)}function c(l,u){let h=0,p=0,f=0,g=0,x=0;const m=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const y=l[d];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(y.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function mc(s){const t=new Pg(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Dg(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new mc(s),t.set(i,[a])):o>=r.length?(a=new mc(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Fg(s,t,e){let n=new $a;const i=new Rt,o=new Rt,r=new Ae,a=new Jd({depthPacking:hu}),c=new Kd,l={},u=e.maxTextureSize,h={[Zn]:rn,[rn]:Zn,[$e]:$e},p=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Lg,fragmentShader:Ig}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new vt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let d=this.type;this.render=function(S,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const w=s.getRenderTarget(),_=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ai),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=d!==Xn&&this.type===Xn,X=d===Xn&&this.type!==Xn;for(let V=0,H=S.length;V<H;V++){const rt=S[V],k=rt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const U=k.getFrameExtents();if(i.multiply(U),o.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(o.x=Math.floor(u/U.x),i.x=o.x*U.x,k.mapSize.x=o.x),i.y>u&&(o.y=Math.floor(u/U.y),i.y=o.y*U.y,k.mapSize.y=o.y)),k.map===null||z===!0||X===!0){const O=this.type!==Xn?{minFilter:fn,magFilter:fn}:{};k.map!==null&&k.map.dispose(),k.map=new Ai(i.x,i.y,O),k.map.texture.name=rt.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const B=k.getViewportCount();for(let O=0;O<B;O++){const et=k.getViewport(O);r.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),N.viewport(r),k.updateMatrices(rt,O),n=k.getFrustum(),v(R,A,k.camera,rt,this.type)}k.isPointLightShadow!==!0&&this.type===Xn&&M(k,A),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(w,_,E)};function M(S,R){const A=t.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ai(i.x,i.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(R,null,A,p,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(R,null,A,f,x,null)}function y(S,R,A,w){let _=null;const E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)_=E;else if(_=A.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=_.uuid,z=R.uuid;let X=l[N];X===void 0&&(X={},l[N]=X);let V=X[z];V===void 0&&(V=_.clone(),X[z]=V,R.addEventListener("dispose",C)),_=V}if(_.visible=R.visible,_.wireframe=R.wireframe,w===Xn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=s.properties.get(_);N.light=A}return _}function v(S,R,A,w,_){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Xn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const z=t.update(S),X=S.material;if(Array.isArray(X)){const V=z.groups;for(let H=0,rt=V.length;H<rt;H++){const k=V[H],U=X[k.materialIndex];if(U&&U.visible){const B=y(S,U,w,_);S.onBeforeShadow(s,S,R,A,z,B,k),s.renderBufferDirect(A,null,z,B,S,k),S.onAfterShadow(s,S,R,A,z,B,k)}}}else if(X.visible){const V=y(S,X,w,_);S.onBeforeShadow(s,S,R,A,z,V,null),s.renderBufferDirect(A,null,z,V,S,null),S.onAfterShadow(s,S,R,A,z,V,null)}}const N=S.children;for(let z=0,X=N.length;z<X;z++)v(N[z],R,A,w,_)}function C(S){S.target.removeEventListener("dispose",C);for(const A in l){const w=l[A],_=S.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const Ng={[$r]:Zr,[Jr]:Qr,[Kr]:ta,[as]:jr,[Zr]:$r,[Qr]:Jr,[ta]:Kr,[jr]:as};function Ug(s,t){function e(){let K=!1;const kt=new Ae;let gt=null;const yt=new Ae(0,0,0,0);return{setMask:function(Ot){gt!==Ot&&!K&&(s.colorMask(Ot,Ot,Ot,Ot),gt=Ot)},setLocked:function(Ot){K=Ot},setClear:function(Ot,Ut,Jt,be,Pe){Pe===!0&&(Ot*=be,Ut*=be,Jt*=be),kt.set(Ot,Ut,Jt,be),yt.equals(kt)===!1&&(s.clearColor(Ot,Ut,Jt,be),yt.copy(kt))},reset:function(){K=!1,gt=null,yt.set(-1,0,0,0)}}}function n(){let K=!1,kt=!1,gt=null,yt=null,Ot=null;return{setReversed:function(Ut){if(kt!==Ut){const Jt=t.get("EXT_clip_control");Ut?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),kt=Ut;const be=Ot;Ot=null,this.setClear(be)}},getReversed:function(){return kt},setTest:function(Ut){Ut?it(s.DEPTH_TEST):nt(s.DEPTH_TEST)},setMask:function(Ut){gt!==Ut&&!K&&(s.depthMask(Ut),gt=Ut)},setFunc:function(Ut){if(kt&&(Ut=Ng[Ut]),yt!==Ut){switch(Ut){case $r:s.depthFunc(s.NEVER);break;case Zr:s.depthFunc(s.ALWAYS);break;case Jr:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case Kr:s.depthFunc(s.EQUAL);break;case jr:s.depthFunc(s.GEQUAL);break;case Qr:s.depthFunc(s.GREATER);break;case ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Ut}},setLocked:function(Ut){K=Ut},setClear:function(Ut){Ot!==Ut&&(kt&&(Ut=1-Ut),s.clearDepth(Ut),Ot=Ut)},reset:function(){K=!1,gt=null,yt=null,Ot=null,kt=!1}}}function i(){let K=!1,kt=null,gt=null,yt=null,Ot=null,Ut=null,Jt=null,be=null,Pe=null;return{setTest:function(ve){K||(ve?it(s.STENCIL_TEST):nt(s.STENCIL_TEST))},setMask:function(ve){kt!==ve&&!K&&(s.stencilMask(ve),kt=ve)},setFunc:function(ve,Xe,je){(gt!==ve||yt!==Xe||Ot!==je)&&(s.stencilFunc(ve,Xe,je),gt=ve,yt=Xe,Ot=je)},setOp:function(ve,Xe,je){(Ut!==ve||Jt!==Xe||be!==je)&&(s.stencilOp(ve,Xe,je),Ut=ve,Jt=Xe,be=je)},setLocked:function(ve){K=ve},setClear:function(ve){Pe!==ve&&(s.clearStencil(ve),Pe=ve)},reset:function(){K=!1,kt=null,gt=null,yt=null,Ot=null,Ut=null,Jt=null,be=null,Pe=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,M=null,y=null,v=null,C=null,S=null,R=new W(0,0,0),A=0,w=!1,_=null,E=null,N=null,z=null,X=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,rt=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=rt>=1):k.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=rt>=2);let U=null,B={};const O=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),q=new Ae().fromArray(O),F=new Ae().fromArray(et);function G(K,kt,gt,yt){const Ot=new Uint8Array(4),Ut=s.createTexture();s.bindTexture(K,Ut),s.texParameteri(K,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(K,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Jt=0;Jt<gt;Jt++)K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?s.texImage3D(kt,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,Ot):s.texImage2D(kt+Jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ot);return Ut}const st={};st[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),it(s.DEPTH_TEST),r.setFunc(as),dt(!1),ft(ol),it(s.CULL_FACE),D(ai);function it(K){u[K]!==!0&&(s.enable(K),u[K]=!0)}function nt(K){u[K]!==!1&&(s.disable(K),u[K]=!1)}function St(K,kt){return h[K]!==kt?(s.bindFramebuffer(K,kt),h[K]=kt,K===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=kt),K===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=kt),!0):!1}function Mt(K,kt){let gt=f,yt=!1;if(K){gt=p.get(kt),gt===void 0&&(gt=[],p.set(kt,gt));const Ot=K.textures;if(gt.length!==Ot.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let Ut=0,Jt=Ot.length;Ut<Jt;Ut++)gt[Ut]=s.COLOR_ATTACHMENT0+Ut;gt.length=Ot.length,yt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(gt)}function tt(K){return g!==K?(s.useProgram(K),g=K,!0):!1}const Pt={[Si]:s.FUNC_ADD,[kh]:s.FUNC_SUBTRACT,[Oh]:s.FUNC_REVERSE_SUBTRACT};Pt[zh]=s.MIN,Pt[Bh]=s.MAX;const Ct={[Gh]:s.ZERO,[Hh]:s.ONE,[Vh]:s.SRC_COLOR,[qr]:s.SRC_ALPHA,[Zh]:s.SRC_ALPHA_SATURATE,[Yh]:s.DST_COLOR,[Xh]:s.DST_ALPHA,[Wh]:s.ONE_MINUS_SRC_COLOR,[Yr]:s.ONE_MINUS_SRC_ALPHA,[$h]:s.ONE_MINUS_DST_COLOR,[qh]:s.ONE_MINUS_DST_ALPHA,[Jh]:s.CONSTANT_COLOR,[Kh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[Qh]:s.ONE_MINUS_CONSTANT_ALPHA};function D(K,kt,gt,yt,Ot,Ut,Jt,be,Pe,ve){if(K===ai){x===!0&&(nt(s.BLEND),x=!1);return}if(x===!1&&(it(s.BLEND),x=!0),K!==Uh){if(K!==m||ve!==w){if((d!==Si||v!==Si)&&(s.blendEquation(s.FUNC_ADD),d=Si,v=Si),ve)switch(K){case ss:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rs:s.blendFunc(s.ONE,s.ONE);break;case rl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case al:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case rl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case al:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}M=null,y=null,C=null,S=null,R.set(0,0,0),A=0,m=K,w=ve}return}Ot=Ot||kt,Ut=Ut||gt,Jt=Jt||yt,(kt!==d||Ot!==v)&&(s.blendEquationSeparate(Pt[kt],Pt[Ot]),d=kt,v=Ot),(gt!==M||yt!==y||Ut!==C||Jt!==S)&&(s.blendFuncSeparate(Ct[gt],Ct[yt],Ct[Ut],Ct[Jt]),M=gt,y=yt,C=Ut,S=Jt),(be.equals(R)===!1||Pe!==A)&&(s.blendColor(be.r,be.g,be.b,Pe),R.copy(be),A=Pe),m=K,w=!1}function $t(K,kt){K.side===$e?nt(s.CULL_FACE):it(s.CULL_FACE);let gt=K.side===rn;kt&&(gt=!gt),dt(gt),K.blending===ss&&K.transparent===!1?D(ai):D(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),r.setFunc(K.depthFunc),r.setTest(K.depthTest),r.setMask(K.depthWrite),o.setMask(K.colorWrite);const yt=K.stencilWrite;a.setTest(yt),yt&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),xt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(K){_!==K&&(K?s.frontFace(s.CW):s.frontFace(s.CCW),_=K)}function ft(K){K!==Ih?(it(s.CULL_FACE),K!==E&&(K===ol?s.cullFace(s.BACK):K===Fh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):nt(s.CULL_FACE),E=K}function $(K){K!==N&&(H&&s.lineWidth(K),N=K)}function xt(K,kt,gt){K?(it(s.POLYGON_OFFSET_FILL),(z!==kt||X!==gt)&&(s.polygonOffset(kt,gt),z=kt,X=gt)):nt(s.POLYGON_OFFSET_FILL)}function ot(K){K?it(s.SCISSOR_TEST):nt(s.SCISSOR_TEST)}function P(K){K===void 0&&(K=s.TEXTURE0+V-1),U!==K&&(s.activeTexture(K),U=K)}function b(K,kt,gt){gt===void 0&&(U===null?gt=s.TEXTURE0+V-1:gt=U);let yt=B[gt];yt===void 0&&(yt={type:void 0,texture:void 0},B[gt]=yt),(yt.type!==K||yt.texture!==kt)&&(U!==gt&&(s.activeTexture(gt),U=gt),s.bindTexture(K,kt||st[K]),yt.type=K,yt.texture=kt)}function J(){const K=B[U];K!==void 0&&K.type!==void 0&&(s.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function ht(){try{s.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function j(){try{s.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function zt(){try{s.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function bt(){try{s.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ae(){try{s.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function wt(){try{s.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Dt(){try{s.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Gt(){try{s.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Zt(K){q.equals(K)===!1&&(s.scissor(K.x,K.y,K.z,K.w),q.copy(K))}function Lt(K){F.equals(K)===!1&&(s.viewport(K.x,K.y,K.z,K.w),F.copy(K))}function se(K,kt){let gt=l.get(kt);gt===void 0&&(gt=new WeakMap,l.set(kt,gt));let yt=gt.get(K);yt===void 0&&(yt=s.getUniformBlockIndex(kt,K.name),gt.set(K,yt))}function oe(K,kt){const yt=l.get(kt).get(K);c.get(kt)!==yt&&(s.uniformBlockBinding(kt,yt,K.__bindingPointIndex),c.set(kt,yt))}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},U=null,B={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,M=null,y=null,v=null,C=null,S=null,R=new W(0,0,0),A=0,w=!1,_=null,E=null,N=null,z=null,X=null,q.set(0,0,s.canvas.width,s.canvas.height),F.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:it,disable:nt,bindFramebuffer:St,drawBuffers:Mt,useProgram:tt,setBlending:D,setMaterial:$t,setFlipSided:dt,setCullFace:ft,setLineWidth:$,setPolygonOffset:xt,setScissorTest:ot,activeTexture:P,bindTexture:b,unbindTexture:J,compressedTexImage2D:ht,compressedTexImage3D:ct,texImage2D:Dt,texImage3D:Gt,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:ae,texStorage3D:wt,texSubImage2D:j,texSubImage3D:zt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Bt,scissor:Zt,viewport:Lt,reset:me}}function kg(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,u=new WeakMap;let h;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):qs("canvas")}function x(P,b,J){let ht=1;const ct=ot(P);if((ct.width>J||ct.height>J)&&(ht=J/Math.max(ct.width,ct.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(ht*ct.width),zt=Math.floor(ht*ct.height);h===void 0&&(h=g(j,zt));const bt=b?g(j,zt):h;return bt.width=j,bt.height=zt,bt.getContext("2d").drawImage(P,0,0,j,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+j+"x"+zt+")."),bt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,b,J,ht,ct=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=b;if(b===s.RED&&(J===s.FLOAT&&(j=s.R32F),J===s.HALF_FLOAT&&(j=s.R16F),J===s.UNSIGNED_BYTE&&(j=s.R8)),b===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(j=s.R8UI),J===s.UNSIGNED_SHORT&&(j=s.R16UI),J===s.UNSIGNED_INT&&(j=s.R32UI),J===s.BYTE&&(j=s.R8I),J===s.SHORT&&(j=s.R16I),J===s.INT&&(j=s.R32I)),b===s.RG&&(J===s.FLOAT&&(j=s.RG32F),J===s.HALF_FLOAT&&(j=s.RG16F),J===s.UNSIGNED_BYTE&&(j=s.RG8)),b===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(j=s.RG8UI),J===s.UNSIGNED_SHORT&&(j=s.RG16UI),J===s.UNSIGNED_INT&&(j=s.RG32UI),J===s.BYTE&&(j=s.RG8I),J===s.SHORT&&(j=s.RG16I),J===s.INT&&(j=s.RG32I)),b===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(j=s.RGB8UI),J===s.UNSIGNED_SHORT&&(j=s.RGB16UI),J===s.UNSIGNED_INT&&(j=s.RGB32UI),J===s.BYTE&&(j=s.RGB8I),J===s.SHORT&&(j=s.RGB16I),J===s.INT&&(j=s.RGB32I)),b===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),J===s.UNSIGNED_INT&&(j=s.RGBA32UI),J===s.BYTE&&(j=s.RGBA8I),J===s.SHORT&&(j=s.RGBA16I),J===s.INT&&(j=s.RGBA32I)),b===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),b===s.RGBA){const zt=ct?Wo:ye.getTransfer(ht);J===s.FLOAT&&(j=s.RGBA32F),J===s.HALF_FLOAT&&(j=s.RGBA16F),J===s.UNSIGNED_BYTE&&(j=zt===Ee?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(P,b){let J;return P?b===null||b===Ei||b===Vs?J=s.DEPTH24_STENCIL8:b===In?J=s.DEPTH32F_STENCIL8:b===Hs&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ei||b===Vs?J=s.DEPTH_COMPONENT24:b===In?J=s.DEPTH_COMPONENT32F:b===Hs&&(J=s.DEPTH_COMPONENT16),J}function C(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==fn&&P.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function S(P){const b=P.target;b.removeEventListener("dispose",S),A(b),b.isVideoTexture&&u.delete(b)}function R(P){const b=P.target;b.removeEventListener("dispose",R),_(b)}function A(P){const b=n.get(P);if(b.__webglInit===void 0)return;const J=P.source,ht=p.get(J);if(ht){const ct=ht[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(P),Object.keys(ht).length===0&&p.delete(J)}n.remove(P)}function w(P){const b=n.get(P);s.deleteTexture(b.__webglTexture);const J=P.source,ht=p.get(J);delete ht[b.__cacheKey],r.memory.textures--}function _(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let ct=0;ct<b.__webglFramebuffer[ht].length;ct++)s.deleteFramebuffer(b.__webglFramebuffer[ht][ct]);else s.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)s.deleteFramebuffer(b.__webglFramebuffer[ht]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const J=P.textures;for(let ht=0,ct=J.length;ht<ct;ht++){const j=n.get(J[ht]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(J[ht])}n.remove(P)}let E=0;function N(){E=0}function z(){const P=E;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),E+=1,P}function X(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function V(P,b){const J=n.get(P);if(P.isVideoTexture&&$(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){const ht=P.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(J,P,b);return}}e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+b)}function H(P,b){const J=n.get(P);if(P.version>0&&J.__version!==P.version){F(J,P,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+b)}function rt(P,b){const J=n.get(P);if(P.version>0&&J.__version!==P.version){F(J,P,b);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+b)}function k(P,b){const J=n.get(P);if(P.version>0&&J.__version!==P.version){G(J,P,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+b)}const U={[bi]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[ia]:s.MIRRORED_REPEAT},B={[fn]:s.NEAREST,[lu]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[En]:s.LINEAR,[rr]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},O={[du]:s.NEVER,[xu]:s.ALWAYS,[fu]:s.LESS,[eh]:s.LEQUAL,[pu]:s.EQUAL,[vu]:s.GEQUAL,[mu]:s.GREATER,[gu]:s.NOTEQUAL};function et(P,b){if(b.type===In&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===En||b.magFilter===rr||b.magFilter===to||b.magFilter===ri||b.minFilter===En||b.minFilter===rr||b.minFilter===to||b.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,U[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,U[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,U[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,B[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,B[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,O[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fn||b.minFilter!==to&&b.minFilter!==ri||b.type===In&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function q(P,b){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",S));const ht=b.source;let ct=p.get(ht);ct===void 0&&(ct={},p.set(ht,ct));const j=X(b);if(j!==P.__cacheKey){ct[j]===void 0&&(ct[j]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,J=!0),ct[j].usedTimes++;const zt=ct[P.__cacheKey];zt!==void 0&&(ct[P.__cacheKey].usedTimes--,zt.usedTimes===0&&w(b)),P.__cacheKey=j,P.__webglTexture=ct[j].texture}return J}function F(P,b,J){let ht=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=s.TEXTURE_3D);const ct=q(P,b),j=b.source;e.bindTexture(ht,P.__webglTexture,s.TEXTURE0+J);const zt=n.get(j);if(j.version!==zt.__version||ct===!0){e.activeTexture(s.TEXTURE0+J);const bt=ye.getPrimaries(ye.workingColorSpace),Bt=b.colorSpace===Ln?null:ye.getPrimaries(b.colorSpace),ae=b.colorSpace===Ln||bt===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let wt=x(b.image,!1,i.maxTextureSize);wt=xt(b,wt);const Dt=o.convert(b.format,b.colorSpace),Gt=o.convert(b.type);let Zt=y(b.internalFormat,Dt,Gt,b.colorSpace,b.isVideoTexture);et(ht,b);let Lt;const se=b.mipmaps,oe=b.isVideoTexture!==!0,me=zt.__version===void 0||ct===!0,K=j.dataReady,kt=C(b,wt);if(b.isDepthTexture)Zt=v(b.format===Xs,b.type),me&&(oe?e.texStorage2D(s.TEXTURE_2D,1,Zt,wt.width,wt.height):e.texImage2D(s.TEXTURE_2D,0,Zt,wt.width,wt.height,0,Dt,Gt,null));else if(b.isDataTexture)if(se.length>0){oe&&me&&e.texStorage2D(s.TEXTURE_2D,kt,Zt,se[0].width,se[0].height);for(let gt=0,yt=se.length;gt<yt;gt++)Lt=se[gt],oe?K&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Lt.width,Lt.height,Dt,Gt,Lt.data):e.texImage2D(s.TEXTURE_2D,gt,Zt,Lt.width,Lt.height,0,Dt,Gt,Lt.data);b.generateMipmaps=!1}else oe?(me&&e.texStorage2D(s.TEXTURE_2D,kt,Zt,wt.width,wt.height),K&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt.width,wt.height,Dt,Gt,wt.data)):e.texImage2D(s.TEXTURE_2D,0,Zt,wt.width,wt.height,0,Dt,Gt,wt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){oe&&me&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Zt,se[0].width,se[0].height,wt.depth);for(let gt=0,yt=se.length;gt<yt;gt++)if(Lt=se[gt],b.format!==An)if(Dt!==null)if(oe){if(K)if(b.layerUpdates.size>0){const Ot=Xl(Lt.width,Lt.height,b.format,b.type);for(const Ut of b.layerUpdates){const Jt=Lt.data.subarray(Ut*Ot/Lt.data.BYTES_PER_ELEMENT,(Ut+1)*Ot/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Ut,Lt.width,Lt.height,1,Dt,Jt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,Lt.width,Lt.height,wt.depth,Dt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,Zt,Lt.width,Lt.height,wt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?K&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,Lt.width,Lt.height,wt.depth,Dt,Gt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,Zt,Lt.width,Lt.height,wt.depth,0,Dt,Gt,Lt.data)}else{oe&&me&&e.texStorage2D(s.TEXTURE_2D,kt,Zt,se[0].width,se[0].height);for(let gt=0,yt=se.length;gt<yt;gt++)Lt=se[gt],b.format!==An?Dt!==null?oe?K&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,Lt.width,Lt.height,Dt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,Zt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?K&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Lt.width,Lt.height,Dt,Gt,Lt.data):e.texImage2D(s.TEXTURE_2D,gt,Zt,Lt.width,Lt.height,0,Dt,Gt,Lt.data)}else if(b.isDataArrayTexture)if(oe){if(me&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Zt,wt.width,wt.height,wt.depth),K)if(b.layerUpdates.size>0){const gt=Xl(wt.width,wt.height,b.format,b.type);for(const yt of b.layerUpdates){const Ot=wt.data.subarray(yt*gt/wt.data.BYTES_PER_ELEMENT,(yt+1)*gt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,yt,wt.width,wt.height,1,Dt,Gt,Ot)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Dt,Gt,wt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Zt,wt.width,wt.height,wt.depth,0,Dt,Gt,wt.data);else if(b.isData3DTexture)oe?(me&&e.texStorage3D(s.TEXTURE_3D,kt,Zt,wt.width,wt.height,wt.depth),K&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Dt,Gt,wt.data)):e.texImage3D(s.TEXTURE_3D,0,Zt,wt.width,wt.height,wt.depth,0,Dt,Gt,wt.data);else if(b.isFramebufferTexture){if(me)if(oe)e.texStorage2D(s.TEXTURE_2D,kt,Zt,wt.width,wt.height);else{let gt=wt.width,yt=wt.height;for(let Ot=0;Ot<kt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,Zt,gt,yt,0,Dt,Gt,null),gt>>=1,yt>>=1}}else if(se.length>0){if(oe&&me){const gt=ot(se[0]);e.texStorage2D(s.TEXTURE_2D,kt,Zt,gt.width,gt.height)}for(let gt=0,yt=se.length;gt<yt;gt++)Lt=se[gt],oe?K&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Dt,Gt,Lt):e.texImage2D(s.TEXTURE_2D,gt,Zt,Dt,Gt,Lt);b.generateMipmaps=!1}else if(oe){if(me){const gt=ot(wt);e.texStorage2D(s.TEXTURE_2D,kt,Zt,gt.width,gt.height)}K&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Dt,Gt,wt)}else e.texImage2D(s.TEXTURE_2D,0,Zt,Dt,Gt,wt);m(b)&&d(ht),zt.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function G(P,b,J){if(b.image.length!==6)return;const ht=q(P,b),ct=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+J);const j=n.get(ct);if(ct.version!==j.__version||ht===!0){e.activeTexture(s.TEXTURE0+J);const zt=ye.getPrimaries(ye.workingColorSpace),bt=b.colorSpace===Ln?null:ye.getPrimaries(b.colorSpace),Bt=b.colorSpace===Ln||zt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const ae=b.isCompressedTexture||b.image[0].isCompressedTexture,wt=b.image[0]&&b.image[0].isDataTexture,Dt=[];for(let yt=0;yt<6;yt++)!ae&&!wt?Dt[yt]=x(b.image[yt],!0,i.maxCubemapSize):Dt[yt]=wt?b.image[yt].image:b.image[yt],Dt[yt]=xt(b,Dt[yt]);const Gt=Dt[0],Zt=o.convert(b.format,b.colorSpace),Lt=o.convert(b.type),se=y(b.internalFormat,Zt,Lt,b.colorSpace),oe=b.isVideoTexture!==!0,me=j.__version===void 0||ht===!0,K=ct.dataReady;let kt=C(b,Gt);et(s.TEXTURE_CUBE_MAP,b);let gt;if(ae){oe&&me&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,se,Gt.width,Gt.height);for(let yt=0;yt<6;yt++){gt=Dt[yt].mipmaps;for(let Ot=0;Ot<gt.length;Ot++){const Ut=gt[Ot];b.format!==An?Zt!==null?oe?K&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot,0,0,Ut.width,Ut.height,Zt,Ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot,se,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot,0,0,Ut.width,Ut.height,Zt,Lt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot,se,Ut.width,Ut.height,0,Zt,Lt,Ut.data)}}}else{if(gt=b.mipmaps,oe&&me){gt.length>0&&kt++;const yt=ot(Dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,se,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){oe?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Dt[yt].width,Dt[yt].height,Zt,Lt,Dt[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,se,Dt[yt].width,Dt[yt].height,0,Zt,Lt,Dt[yt].data);for(let Ot=0;Ot<gt.length;Ot++){const Jt=gt[Ot].image[yt].image;oe?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot+1,0,0,Jt.width,Jt.height,Zt,Lt,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot+1,se,Jt.width,Jt.height,0,Zt,Lt,Jt.data)}}else{oe?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Zt,Lt,Dt[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,se,Zt,Lt,Dt[yt]);for(let Ot=0;Ot<gt.length;Ot++){const Ut=gt[Ot];oe?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot+1,0,0,Zt,Lt,Ut.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot+1,se,Zt,Lt,Ut.image[yt])}}}m(b)&&d(s.TEXTURE_CUBE_MAP),j.__version=ct.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function st(P,b,J,ht,ct,j){const zt=o.convert(J.format,J.colorSpace),bt=o.convert(J.type),Bt=y(J.internalFormat,zt,bt,J.colorSpace),ae=n.get(b),wt=n.get(J);if(wt.__renderTarget=b,!ae.__hasExternalTextures){const Dt=Math.max(1,b.width>>j),Gt=Math.max(1,b.height>>j);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,j,Bt,Dt,Gt,b.depth,0,zt,bt,null):e.texImage2D(ct,j,Bt,Dt,Gt,0,zt,bt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ft(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,ct,wt.__webglTexture,0,dt(b)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,ct,wt.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(P,b,J){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){const ht=b.depthTexture,ct=ht&&ht.isDepthTexture?ht.type:null,j=v(b.stencilBuffer,ct),zt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=dt(b);ft(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt,j,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt,j,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,j,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,zt,s.RENDERBUFFER,P)}else{const ht=b.textures;for(let ct=0;ct<ht.length;ct++){const j=ht[ct],zt=o.convert(j.format,j.colorSpace),bt=o.convert(j.type),Bt=y(j.internalFormat,zt,bt,j.colorSpace),ae=dt(b);J&&ft(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,Bt,b.width,b.height):ft(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,Bt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Bt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function nt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=n.get(b.depthTexture);ht.__renderTarget=b,(!ht.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const ct=ht.__webglTexture,j=dt(b);if(b.depthTexture.format===Ws)ft(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0);else if(b.depthTexture.format===Xs)ft(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function St(P){const b=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const ht=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){const ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",ct)};ht.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=ht}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");nt(b.__webglFramebuffer,P)}else if(J){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=s.createRenderbuffer(),it(b.__webglDepthbuffer[ht],P,!1);else{const ct=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),it(b.__webglDepthbuffer,P,!1);else{const ht=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(P,b,J){const ht=n.get(P);b!==void 0&&st(ht.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&St(P)}function tt(P){const b=P.texture,J=n.get(P),ht=n.get(b);P.addEventListener("dispose",R);const ct=P.textures,j=P.isWebGLCubeRenderTarget===!0,zt=ct.length>1;if(zt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=b.version,r.memory.textures++),j){J.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[bt]=[];for(let Bt=0;Bt<b.mipmaps.length;Bt++)J.__webglFramebuffer[bt][Bt]=s.createFramebuffer()}else J.__webglFramebuffer[bt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let bt=0;bt<b.mipmaps.length;bt++)J.__webglFramebuffer[bt]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(zt)for(let bt=0,Bt=ct.length;bt<Bt;bt++){const ae=n.get(ct[bt]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&ft(P)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let bt=0;bt<ct.length;bt++){const Bt=ct[bt];J.__webglColorRenderbuffer[bt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[bt]);const ae=o.convert(Bt.format,Bt.colorSpace),wt=o.convert(Bt.type),Dt=y(Bt.internalFormat,ae,wt,Bt.colorSpace,P.isXRRenderTarget===!0),Gt=dt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Dt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,J.__webglColorRenderbuffer[bt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),it(J.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),et(s.TEXTURE_CUBE_MAP,b);for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Bt=0;Bt<b.mipmaps.length;Bt++)st(J.__webglFramebuffer[bt][Bt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Bt);else st(J.__webglFramebuffer[bt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(b)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let bt=0,Bt=ct.length;bt<Bt;bt++){const ae=ct[bt],wt=n.get(ae);e.bindTexture(s.TEXTURE_2D,wt.__webglTexture),et(s.TEXTURE_2D,ae),st(J.__webglFramebuffer,P,ae,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,0),m(ae)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let bt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),et(bt,b),b.mipmaps&&b.mipmaps.length>0)for(let Bt=0;Bt<b.mipmaps.length;Bt++)st(J.__webglFramebuffer[Bt],P,b,s.COLOR_ATTACHMENT0,bt,Bt);else st(J.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,bt,0);m(b)&&d(bt),e.unbindTexture()}P.depthBuffer&&St(P)}function Pt(P){const b=P.textures;for(let J=0,ht=b.length;J<ht;J++){const ct=b[J];if(m(ct)){const j=M(P),zt=n.get(ct).__webglTexture;e.bindTexture(j,zt),d(j),e.unbindTexture()}}}const Ct=[],D=[];function $t(P){if(P.samples>0){if(ft(P)===!1){const b=P.textures,J=P.width,ht=P.height;let ct=s.COLOR_BUFFER_BIT;const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=n.get(P),bt=b.length>1;if(bt)for(let Bt=0;Bt<b.length;Bt++)e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Bt=0;Bt<b.length;Bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),bt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Bt]);const ae=n.get(b[Bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,J,ht,0,0,J,ht,ct,s.NEAREST),c===!0&&(Ct.length=0,D.length=0,Ct.push(s.COLOR_ATTACHMENT0+Bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ct.push(j),D.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),bt)for(let Bt=0;Bt<b.length;Bt++){e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Bt]);const ae=n.get(b[Bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.TEXTURE_2D,ae,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function dt(P){return Math.min(i.maxSamples,P.samples)}function ft(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function $(P){const b=r.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function xt(P,b){const J=P.colorSpace,ht=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==hs&&J!==Ln&&(ye.getTransfer(J)===Ee?(ht!==An||ct!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=rt,this.setTextureCube=k,this.rebindTextures=Mt,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=st,this.useMultisampledRTT=ft}function Og(s,t){function e(n,i=Ln){let o;const r=ye.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===za)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return s.BYTE;if(n===qc)return s.SHORT;if(n===Hs)return s.UNSIGNED_SHORT;if(n===Oa)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Ks)return s.HALF_FLOAT;if(n===$c)return s.ALPHA;if(n===Zc)return s.RGB;if(n===An)return s.RGBA;if(n===Jc)return s.LUMINANCE;if(n===Kc)return s.LUMINANCE_ALPHA;if(n===Ws)return s.DEPTH_COMPONENT;if(n===Xs)return s.DEPTH_STENCIL;if(n===Ga)return s.RED;if(n===Ha)return s.RED_INTEGER;if(n===jc)return s.RG;if(n===Va)return s.RG_INTEGER;if(n===Wa)return s.RGBA_INTEGER;if(n===No||n===Uo||n===ko||n===Oo)if(r===Ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===No)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===No)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===oa||n===ra||n===aa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===sa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===la||n===ca)return r===Ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ha)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===xa||n===Ma||n===ya||n===_a||n===Sa||n===wa||n===ba)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ua)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Ta||n===Ea)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===zo)return r===Ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===Aa||n===Ca||n===Ra)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===zo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`;class Gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ke,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new an({vertexShader:zg,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hg extends ms{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,g=null;const x=new Gg,m=e.getContextAttributes();let d=null,M=null;const y=[],v=[],C=new Rt;let S=null;const R=new hn;R.viewport=new Ae;const A=new hn;A.viewport=new Ae;const w=[R,A],_=new cf;let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let G=y[F];return G===void 0&&(G=new Er,y[F]=G),G.getTargetRaySpace()},this.getControllerGrip=function(F){let G=y[F];return G===void 0&&(G=new Er,y[F]=G),G.getGripSpace()},this.getHand=function(F){let G=y[F];return G===void 0&&(G=new Er,y[F]=G),G.getHandSpace()};function z(F){const G=v.indexOf(F.inputSource);if(G===-1)return;const st=y[G];st!==void 0&&(st.update(F.inputSource,F.frame,l||r),st.dispatchEvent({type:F.type,data:F.inputSource}))}function X(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",V);for(let F=0;F<y.length;F++){const G=v[F];G!==null&&(v[F]=null,y[F].disconnect(G))}E=null,N=null,x.reset(),t.setRenderTarget(d),f=null,p=null,h=null,i=null,M=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,it=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Xs:Ws,it=m.stencil?Vs:Ei);const St={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:o};h=new XRWebGLBinding(i,e),p=h.createProjectionLayer(St),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Ai(p.textureWidth,p.textureHeight,{format:An,type:Jn,depthTexture:new ph(p.textureWidth,p.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ai(f.framebufferWidth,f.framebufferHeight,{format:An,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),q.setContext(i),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(F){for(let G=0;G<F.removed.length;G++){const st=F.removed[G],it=v.indexOf(st);it>=0&&(v[it]=null,y[it].disconnect(st))}for(let G=0;G<F.added.length;G++){const st=F.added[G];let it=v.indexOf(st);if(it===-1){for(let St=0;St<y.length;St++)if(St>=v.length){v.push(st),it=St;break}else if(v[St]===null){v[St]=st,it=St;break}if(it===-1)break}const nt=y[it];nt&&nt.connect(st)}}const H=new L,rt=new L;function k(F,G,st){H.setFromMatrixPosition(G.matrixWorld),rt.setFromMatrixPosition(st.matrixWorld);const it=H.distanceTo(rt),nt=G.projectionMatrix.elements,St=st.projectionMatrix.elements,Mt=nt[14]/(nt[10]-1),tt=nt[14]/(nt[10]+1),Pt=(nt[9]+1)/nt[5],Ct=(nt[9]-1)/nt[5],D=(nt[8]-1)/nt[0],$t=(St[8]+1)/St[0],dt=Mt*D,ft=Mt*$t,$=it/(-D+$t),xt=$*-D;if(G.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(xt),F.translateZ($),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),nt[10]===-1)F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const ot=Mt+$,P=tt+$,b=dt-xt,J=ft+(it-xt),ht=Pt*tt/P*ot,ct=Ct*tt/P*ot;F.projectionMatrix.makePerspective(b,J,ht,ct,ot,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function U(F,G){G===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(G.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let G=F.near,st=F.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(st=x.depthFar)),_.near=A.near=R.near=G,_.far=A.far=R.far=st,(E!==_.near||N!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,N=_.far),R.layers.mask=F.layers.mask|2,A.layers.mask=F.layers.mask|4,_.layers.mask=R.layers.mask|A.layers.mask;const it=F.parent,nt=_.cameras;U(_,it);for(let St=0;St<nt.length;St++)U(nt[St],it);nt.length===2?k(_,R,A):_.projectionMatrix.copy(R.projectionMatrix),B(F,_,it)};function B(F,G,st){st===null?F.matrix.copy(G.matrixWorld):(F.matrix.copy(st.matrixWorld),F.matrix.invert(),F.matrix.multiply(G.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=us*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(F){c=F,p!==null&&(p.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let O=null;function et(F,G){if(u=G.getViewerPose(l||r),g=G,u!==null){const st=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;st.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let Mt=0;Mt<st.length;Mt++){const tt=st[Mt];let Pt=null;if(f!==null)Pt=f.getViewport(tt);else{const D=h.getViewSubImage(p,tt);Pt=D.viewport,Mt===0&&(t.setRenderTargetTextures(M,D.colorTexture,D.depthStencilTexture),t.setRenderTarget(M))}let Ct=w[Mt];Ct===void 0&&(Ct=new hn,Ct.layers.enable(Mt),Ct.viewport=new Ae,w[Mt]=Ct),Ct.matrix.fromArray(tt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(tt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Mt===0&&(_.matrix.copy(Ct.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(Ct)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Mt=h.getDepthInformation(st[0]);Mt&&Mt.isValid&&Mt.texture&&x.init(t,Mt,i.renderState)}}for(let st=0;st<y.length;st++){const it=v[st],nt=y[st];it!==null&&nt!==void 0&&nt.update(it,G,l||r)}O&&O(F,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}const q=new wh;q.setAnimationLoop(et),this.setAnimationLoop=function(F){O=F},this.dispose=function(){}}}const vi=new pn,Vg=new xe;function Wg(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ch(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,M,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),h(m,d)):d.isMeshPhongMaterial?(o(m,d),u(m,d)):d.isMeshStandardMaterial?(o(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,v)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),x(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===rn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===rn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,vi.copy(v),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(vi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=i[M.id];v===void 0&&(g(M),v=u(M),i[M.id]=v,M.addEventListener("dispose",m));const C=y.program;n.updateUBOMapping(M,C);const S=t.render.frame;o[M.id]!==S&&(p(M),o[M.id]=S)}function u(M){const y=h();M.__bindingPointIndex=y;const v=s.createBuffer(),C=M.__size,S=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const y=i[M.id],v=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,R=v.length;S<R;S++){const A=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,_=A.length;w<_;w++){const E=A[w];if(f(E,S,w,C)===!0){const N=E.__offset,z=Array.isArray(E.value)?E.value:[E.value];let X=0;for(let V=0;V<z.length;V++){const H=z[V],rt=x(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,N+X,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,X),X+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,y,v,C){const S=M.value,R=y+"_"+v;if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:C[R]=S.clone(),!0;{const A=C[R];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return C[R]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(M){const y=M.uniforms;let v=0;const C=16;for(let R=0,A=y.length;R<A;R++){const w=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,E=w.length;_<E;_++){const N=w[_],z=Array.isArray(N.value)?N.value:[N.value];for(let X=0,V=z.length;X<V;X++){const H=z[X],rt=x(H),k=v%C,U=k%rt.boundary,B=k+U;v+=U,B!==0&&C-B<rt.storage&&(v+=C-B),N.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=rt.storage}}}const S=v%C;return S>0&&(v+=C-S),M.__size=v,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const v=r.indexOf(y.__bindingPointIndex);r.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete o[y.id]}function d(){for(const M in i)s.deleteBuffer(i[M]);r=[],i={},o={}}return{bind:c,update:l,dispose:d}}class qg{constructor(t={}){const{canvas:e=Nu(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let C=!1;this._outputColorSpace=Je;let S=0,R=0,A=null,w=-1,_=null;const E=new Ae,N=new Ae;let z=null;const X=new W(0);let V=0,H=e.width,rt=e.height,k=1,U=null,B=null;const O=new Ae(0,0,H,rt),et=new Ae(0,0,H,rt);let q=!1;const F=new $a;let G=!1,st=!1;const it=new xe,nt=new xe,St=new L,Mt=new Ae,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function Ct(){return A===null?k:1}let D=n;function $t(T,I){return e.getContext(T,I)}try{const T={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ua}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),D===null){const I="webgl2";if(D=$t(I,T),D===null)throw $t(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let dt,ft,$,xt,ot,P,b,J,ht,ct,j,zt,bt,Bt,ae,wt,Dt,Gt,Zt,Lt,se,oe,me,K;function kt(){dt=new nm(D),dt.init(),oe=new Og(D,dt),ft=new Z0(D,dt,t,oe),$=new Ug(D,dt),ft.reverseDepthBuffer&&p&&$.buffers.depth.setReversed(!0),xt=new om(D),ot=new wg,P=new kg(D,dt,$,ot,ft,oe,xt),b=new K0(v),J=new em(v),ht=new uf(D),me=new Y0(D,ht),ct=new im(D,ht,xt,me),j=new am(D,ct,ht,xt),Zt=new rm(D,ft,P),wt=new J0(ot),zt=new Sg(v,b,J,dt,ft,me,wt),bt=new Wg(v,ot),Bt=new Tg,ae=new Dg(dt),Gt=new q0(v,b,J,$,j,f,c),Dt=new Fg(v,j,ft),K=new Xg(D,xt,ft,$),Lt=new $0(D,dt,xt),se=new sm(D,dt,xt),xt.programs=zt.programs,v.capabilities=ft,v.extensions=dt,v.properties=ot,v.renderLists=Bt,v.shadowMap=Dt,v.state=$,v.info=xt}kt();const gt=new Hg(v,D);this.xr=gt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(H,rt,!1))},this.getSize=function(T){return T.set(H,rt)},this.setSize=function(T,I,Z=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,rt=I,e.width=Math.floor(T*k),e.height=Math.floor(I*k),Z===!0&&(e.style.width=T+"px",e.style.height=I+"px"),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(H*k,rt*k).floor()},this.setDrawingBufferSize=function(T,I,Z){H=T,rt=I,k=Z,e.width=Math.floor(T*Z),e.height=Math.floor(I*Z),this.setViewport(0,0,T,I)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(O)},this.setViewport=function(T,I,Z,Q){T.isVector4?O.set(T.x,T.y,T.z,T.w):O.set(T,I,Z,Q),$.viewport(E.copy(O).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,I,Z,Q){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,I,Z,Q),$.scissor(N.copy(et).multiplyScalar(k).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(T){$.setScissorTest(q=T)},this.setOpaqueSort=function(T){U=T},this.setTransparentSort=function(T){B=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(T=!0,I=!0,Z=!0){let Q=0;if(T){let Y=!1;if(A!==null){const at=A.texture.format;Y=at===Wa||at===Va||at===Ha}if(Y){const at=A.texture.type,_t=at===Jn||at===Ei||at===Hs||at===Vs||at===za||at===Ba,Tt=Gt.getClearColor(),Et=Gt.getClearAlpha(),At=Tt.r,mt=Tt.g,ut=Tt.b;_t?(g[0]=At,g[1]=mt,g[2]=ut,g[3]=Et,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=At,x[1]=mt,x[2]=ut,x[3]=Et,D.clearBufferiv(D.COLOR,0,x))}else Q|=D.COLOR_BUFFER_BIT}I&&(Q|=D.DEPTH_BUFFER_BIT),Z&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Gt.dispose(),Bt.dispose(),ae.dispose(),ot.dispose(),b.dispose(),J.dispose(),j.dispose(),me.dispose(),K.dispose(),zt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Kn),gt.removeEventListener("sessionend",jn),qe.stop()};function yt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=xt.autoReset,I=Dt.enabled,Z=Dt.autoUpdate,Q=Dt.needsUpdate,Y=Dt.type;kt(),xt.autoReset=T,Dt.enabled=I,Dt.autoUpdate=Z,Dt.needsUpdate=Q,Dt.type=Y}function Ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){const I=T.target;I.removeEventListener("dispose",Jt),be(I)}function be(T){Pe(T),ot.remove(T)}function Pe(T){const I=ot.get(T).programs;I!==void 0&&(I.forEach(function(Z){zt.releaseProgram(Z)}),T.isShaderMaterial&&zt.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,Z,Q,Y,at){I===null&&(I=tt);const _t=Y.isMesh&&Y.matrixWorld.determinant()<0,Tt=Vt(T,I,Z,Q,Y);$.setMaterial(Q,_t);let Et=Z.index,At=1;if(Q.wireframe===!0){if(Et=ct.getWireframeAttribute(Z),Et===void 0)return;At=2}const mt=Z.drawRange,ut=Z.attributes.position;let pt=mt.start*At,It=(mt.start+mt.count)*At;at!==null&&(pt=Math.max(pt,at.start*At),It=Math.min(It,(at.start+at.count)*At)),Et!==null?(pt=Math.max(pt,0),It=Math.min(It,Et.count)):ut!=null&&(pt=Math.max(pt,0),It=Math.min(It,ut.count));const Qt=It-pt;if(Qt<0||Qt===1/0)return;me.setup(Y,Q,Tt,Z,Et);let jt,ee=Lt;if(Et!==null&&(jt=ht.get(Et),ee=se,ee.setIndex(jt)),Y.isMesh)Q.wireframe===!0?($.setLineWidth(Q.wireframeLinewidth*Ct()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(Y.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),$.setLineWidth(qt*Ct()),Y.isLineSegments?ee.setMode(D.LINES):Y.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else Y.isPoints?ee.setMode(D.POINTS):Y.isSprite&&ee.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const qt=Y._multiDrawStarts,le=Y._multiDrawCounts,re=Y._multiDrawCount,we=Et?ht.get(Et).bytesPerElement:1,ke=ot.get(Q).currentProgram.getUniforms();for(let Re=0;Re<re;Re++)ke.setValue(D,"_gl_DrawID",Re),ee.render(qt[Re]/we,le[Re])}else if(Y.isInstancedMesh)ee.renderInstances(pt,Qt,Y.count);else if(Z.isInstancedBufferGeometry){const qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,le=Math.min(Z.instanceCount,qt);ee.renderInstances(pt,Qt,le)}else ee.render(pt,Qt)};function ve(T,I,Z){T.transparent===!0&&T.side===$e&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,Mn(T,I,Z),T.side=Zn,T.needsUpdate=!0,Mn(T,I,Z),T.side=$e):Mn(T,I,Z)}this.compile=function(T,I,Z=null){Z===null&&(Z=T),d=ae.get(Z),d.init(I),y.push(d),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();const Q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const at=Y.material;if(at)if(Array.isArray(at))for(let _t=0;_t<at.length;_t++){const Tt=at[_t];ve(Tt,Z,Y),Q.add(Tt)}else ve(at,Z,Y),Q.add(at)}),d=y.pop(),Q},this.compileAsync=function(T,I,Z=null){const Q=this.compile(T,I,Z);return new Promise(Y=>{function at(){if(Q.forEach(function(_t){ot.get(_t).currentProgram.isReady()&&Q.delete(_t)}),Q.size===0){Y(T);return}setTimeout(at,10)}dt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Xe=null;function je(T){Xe&&Xe(T)}function Kn(){qe.stop()}function jn(){qe.start()}const qe=new wh;qe.setAnimationLoop(je),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(T){Xe=T,gt.setAnimationLoop(T),T===null?qe.stop():qe.start()},gt.addEventListener("sessionstart",Kn),gt.addEventListener("sessionend",jn),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(I),I=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,I,A),d=ae.get(T,y.length),d.init(I),y.push(d),nt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),F.setFromProjectionMatrix(nt),st=this.localClippingEnabled,G=wt.init(this.clippingPlanes,st),m=Bt.get(T,M.length),m.init(),M.push(m),gt.enabled===!0&&gt.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&Qe(at,I,-1/0,v.sortObjects)}Qe(T,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(U,B),Pt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Pt&&Gt.addToRenderList(m,T),this.info.render.frame++,G===!0&&wt.beginShadows();const Z=d.state.shadowsArray;Dt.render(Z,T,I),G===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,Y=m.transmissive;if(d.setupLights(),I.isArrayCamera){const at=I.cameras;if(Y.length>0)for(let _t=0,Tt=at.length;_t<Tt;_t++){const Et=at[_t];Qn(Q,Y,T,Et)}Pt&&Gt.render(T);for(let _t=0,Tt=at.length;_t<Tt;_t++){const Et=at[_t];ci(m,T,Et,Et.viewport)}}else Y.length>0&&Qn(Q,Y,T,I),Pt&&Gt.render(T),ci(m,T,I);A!==null&&R===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,I),me.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(d=y[y.length-1],G===!0&&wt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Qe(T,I,Z,Q){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||F.intersectsSprite(T)){Q&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);const _t=j.update(T),Tt=T.material;Tt.visible&&m.push(T,_t,Tt,Z,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||F.intersectsObject(T))){const _t=j.update(T),Tt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Mt.copy(_t.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(Tt)){const Et=_t.groups;for(let At=0,mt=Et.length;At<mt;At++){const ut=Et[At],pt=Tt[ut.materialIndex];pt&&pt.visible&&m.push(T,_t,pt,Z,Mt.z,ut)}}else Tt.visible&&m.push(T,_t,Tt,Z,Mt.z,null)}}const at=T.children;for(let _t=0,Tt=at.length;_t<Tt;_t++)Qe(at[_t],I,Z,Q)}function ci(T,I,Z,Q){const Y=T.opaque,at=T.transmissive,_t=T.transparent;d.setupLightsView(Z),G===!0&&wt.setGlobalState(v.clippingPlanes,Z),Q&&$.viewport(E.copy(Q)),Y.length>0&&On(Y,I,Z),at.length>0&&On(at,I,Z),_t.length>0&&On(_t,I,Z),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Qn(T,I,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new Ai(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Ks:Jn,minFilter:ri,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const at=d.state.transmissionRenderTarget[Q.id],_t=Q.viewport||E;at.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);const Tt=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(X),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Pt&&Gt.render(Z);const Et=v.toneMapping;v.toneMapping=li;const At=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),G===!0&&wt.setGlobalState(v.clippingPlanes,Q),On(T,Z,Q),P.updateMultisampleRenderTarget(at),P.updateRenderTargetMipmap(at),dt.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let ut=0,pt=I.length;ut<pt;ut++){const It=I[ut],Qt=It.object,jt=It.geometry,ee=It.material,qt=It.group;if(ee.side===$e&&Qt.layers.test(Q.layers)){const le=ee.side;ee.side=rn,ee.needsUpdate=!0,hi(Qt,Z,Q,jt,ee,qt),ee.side=le,ee.needsUpdate=!0,mt=!0}}mt===!0&&(P.updateMultisampleRenderTarget(at),P.updateRenderTargetMipmap(at))}v.setRenderTarget(Tt),v.setClearColor(X,V),At!==void 0&&(Q.viewport=At),v.toneMapping=Et}function On(T,I,Z){const Q=I.isScene===!0?I.overrideMaterial:null;for(let Y=0,at=T.length;Y<at;Y++){const _t=T[Y],Tt=_t.object,Et=_t.geometry,At=_t.group;let mt=_t.material;mt.allowOverride===!0&&Q!==null&&(mt=Q),Tt.layers.test(Z.layers)&&hi(Tt,I,Z,Et,mt,At)}}function hi(T,I,Z,Q,Y,at){T.onBeforeRender(v,I,Z,Q,Y,at),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(v,I,Z,Q,T,at),Y.transparent===!0&&Y.side===$e&&Y.forceSinglePass===!1?(Y.side=rn,Y.needsUpdate=!0,v.renderBufferDirect(Z,I,Q,Y,T,at),Y.side=Zn,Y.needsUpdate=!0,v.renderBufferDirect(Z,I,Q,Y,T,at),Y.side=$e):v.renderBufferDirect(Z,I,Q,Y,T,at),T.onAfterRender(v,I,Z,Q,Y,at)}function Mn(T,I,Z){I.isScene!==!0&&(I=tt);const Q=ot.get(T),Y=d.state.lights,at=d.state.shadowsArray,_t=Y.state.version,Tt=zt.getParameters(T,Y.state,at,I,Z),Et=zt.getProgramCacheKey(Tt);let At=Q.programs;Q.environment=T.isMeshStandardMaterial?I.environment:null,Q.fog=I.fog,Q.envMap=(T.isMeshStandardMaterial?J:b).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,At===void 0&&(T.addEventListener("dispose",Jt),At=new Map,Q.programs=At);let mt=At.get(Et);if(mt!==void 0){if(Q.currentProgram===mt&&Q.lightsStateVersion===_t)return ui(T,Tt),mt}else Tt.uniforms=zt.getUniforms(T),T.onBeforeCompile(Tt,v),mt=zt.acquireProgram(Tt,Et),At.set(Et,mt),Q.uniforms=Tt.uniforms;const ut=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ut.clippingPlanes=wt.uniform),ui(T,Tt),Q.needsLights=ie(T),Q.lightsStateVersion=_t,Q.needsLights&&(ut.ambientLightColor.value=Y.state.ambient,ut.lightProbe.value=Y.state.probe,ut.directionalLights.value=Y.state.directional,ut.directionalLightShadows.value=Y.state.directionalShadow,ut.spotLights.value=Y.state.spot,ut.spotLightShadows.value=Y.state.spotShadow,ut.rectAreaLights.value=Y.state.rectArea,ut.ltc_1.value=Y.state.rectAreaLTC1,ut.ltc_2.value=Y.state.rectAreaLTC2,ut.pointLights.value=Y.state.point,ut.pointLightShadows.value=Y.state.pointShadow,ut.hemisphereLights.value=Y.state.hemi,ut.directionalShadowMap.value=Y.state.directionalShadowMap,ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ut.spotShadowMap.value=Y.state.spotShadowMap,ut.spotLightMatrix.value=Y.state.spotLightMatrix,ut.spotLightMap.value=Y.state.spotLightMap,ut.pointShadowMap.value=Y.state.pointShadowMap,ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=mt,Q.uniformsList=null,mt}function yn(T){if(T.uniformsList===null){const I=T.currentProgram.getUniforms();T.uniformsList=Go.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function ui(T,I){const Z=ot.get(T);Z.outputColorSpace=I.outputColorSpace,Z.batching=I.batching,Z.batchingColor=I.batchingColor,Z.instancing=I.instancing,Z.instancingColor=I.instancingColor,Z.instancingMorph=I.instancingMorph,Z.skinning=I.skinning,Z.morphTargets=I.morphTargets,Z.morphNormals=I.morphNormals,Z.morphColors=I.morphColors,Z.morphTargetsCount=I.morphTargetsCount,Z.numClippingPlanes=I.numClippingPlanes,Z.numIntersection=I.numClipIntersection,Z.vertexAlphas=I.vertexAlphas,Z.vertexTangents=I.vertexTangents,Z.toneMapping=I.toneMapping}function Vt(T,I,Z,Q,Y){I.isScene!==!0&&(I=tt),P.resetTextureUnits();const at=I.fog,_t=Q.isMeshStandardMaterial?I.environment:null,Tt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hs,Et=(Q.isMeshStandardMaterial?J:b).get(Q.envMap||_t),At=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,mt=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ut=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,It=!!Z.morphAttributes.color;let Qt=li;Q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Qt=v.toneMapping);const jt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ee=jt!==void 0?jt.length:0,qt=ot.get(Q),le=d.state.lights;if(G===!0&&(st===!0||T!==_)){const De=T===_&&Q.id===w;wt.setState(Q,T,De)}let re=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==le.state.version||qt.outputColorSpace!==Tt||Y.isBatchedMesh&&qt.batching===!1||!Y.isBatchedMesh&&qt.batching===!0||Y.isBatchedMesh&&qt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qt.instancing===!1||!Y.isInstancedMesh&&qt.instancing===!0||Y.isSkinnedMesh&&qt.skinning===!1||!Y.isSkinnedMesh&&qt.skinning===!0||Y.isInstancedMesh&&qt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qt.instancingMorph===!1&&Y.morphTexture!==null||qt.envMap!==Et||Q.fog===!0&&qt.fog!==at||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==wt.numPlanes||qt.numIntersection!==wt.numIntersection)||qt.vertexAlphas!==At||qt.vertexTangents!==mt||qt.morphTargets!==ut||qt.morphNormals!==pt||qt.morphColors!==It||qt.toneMapping!==Qt||qt.morphTargetsCount!==ee)&&(re=!0):(re=!0,qt.__version=Q.version);let we=qt.currentProgram;re===!0&&(we=Mn(Q,I,Y));let ke=!1,Re=!1,ln=!1;const Me=we.getUniforms(),He=qt.uniforms;if($.useProgram(we.program)&&(ke=!0,Re=!0,ln=!0),Q.id!==w&&(w=Q.id,Re=!0),ke||_!==T){$.buffers.depth.getReversed()?(it.copy(T.projectionMatrix),ku(it),Ou(it),Me.setValue(D,"projectionMatrix",it)):Me.setValue(D,"projectionMatrix",T.projectionMatrix),Me.setValue(D,"viewMatrix",T.matrixWorldInverse);const Le=Me.map.cameraPosition;Le!==void 0&&Le.setValue(D,St.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,Re=!0,ln=!0)}if(Y.isSkinnedMesh){Me.setOptional(D,Y,"bindMatrix"),Me.setOptional(D,Y,"bindMatrixInverse");const De=Y.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),Me.setValue(D,"boneTexture",De.boneTexture,P))}Y.isBatchedMesh&&(Me.setOptional(D,Y,"batchingTexture"),Me.setValue(D,"batchingTexture",Y._matricesTexture,P),Me.setOptional(D,Y,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",Y._indirectTexture,P),Me.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",Y._colorsTexture,P));const _e=Z.morphAttributes;if((_e.position!==void 0||_e.normal!==void 0||_e.color!==void 0)&&Zt.update(Y,Z,we),(Re||qt.receiveShadow!==Y.receiveShadow)&&(qt.receiveShadow=Y.receiveShadow,Me.setValue(D,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(He.envMap.value=Et,He.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&I.environment!==null&&(He.envMapIntensity.value=I.environmentIntensity),Re&&(Me.setValue(D,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&Kt(He,ln),at&&Q.fog===!0&&bt.refreshFogUniforms(He,at),bt.refreshMaterialUniforms(He,Q,k,rt,d.state.transmissionRenderTarget[T.id]),Go.upload(D,yn(qt),He,P)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Go.upload(D,yn(qt),He,P),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(D,"center",Y.center),Me.setValue(D,"modelViewMatrix",Y.modelViewMatrix),Me.setValue(D,"normalMatrix",Y.normalMatrix),Me.setValue(D,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const De=Q.uniformsGroups;for(let Le=0,cn=De.length;Le<cn;Le++){const Ze=De[Le];K.update(Ze,we),K.bind(Ze,we)}}return we}function Kt(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function ie(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,I,Z){const Q=ot.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ot.get(T.texture).__webglTexture=I,ot.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,I){const Z=ot.get(T);Z.__webglFramebuffer=I,Z.__useDefaultFramebuffer=I===void 0};const ne=D.createFramebuffer();this.setRenderTarget=function(T,I=0,Z=0){A=T,S=I,R=Z;let Q=!0,Y=null,at=!1,_t=!1;if(T){const Et=ot.get(T);if(Et.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(Et.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Et.__hasExternalTextures)P.rebindTextures(T,ot.get(T.texture).__webglTexture,ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ut=T.depthTexture;if(Et.__boundDepthTexture!==ut){if(ut!==null&&ot.has(ut)&&(T.width!==ut.image.width||T.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);const mt=ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(mt[I])?Y=mt[I][Z]:Y=mt[I],at=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?Y=ot.get(T).__webglMultisampledFramebuffer:Array.isArray(mt)?Y=mt[Z]:Y=mt,E.copy(T.viewport),N.copy(T.scissor),z=T.scissorTest}else E.copy(O).multiplyScalar(k).floor(),N.copy(et).multiplyScalar(k).floor(),z=q;if(Z!==0&&(Y=ne),$.bindFramebuffer(D.FRAMEBUFFER,Y)&&Q&&$.drawBuffers(T,Y),$.viewport(E),$.scissor(N),$.setScissorTest(z),at){const Et=ot.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Et.__webglTexture,Z)}else if(_t){const Et=ot.get(T.texture),At=I;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,Z,At)}else if(T!==null&&Z!==0){const Et=ot.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(T,I,Z,Q,Y,at,_t){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt){$.bindFramebuffer(D.FRAMEBUFFER,Tt);try{const Et=T.texture,At=Et.format,mt=Et.type;if(!ft.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-Q&&Z>=0&&Z<=T.height-Y&&D.readPixels(I,Z,Q,Y,oe.convert(At),oe.convert(mt),at)}finally{const Et=A!==null?ot.get(A).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(T,I,Z,Q,Y,at,_t){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt)if(I>=0&&I<=T.width-Q&&Z>=0&&Z<=T.height-Y){$.bindFramebuffer(D.FRAMEBUFFER,Tt);const Et=T.texture,At=Et.format,mt=Et.type;if(!ft.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),D.readPixels(I,Z,Q,Y,oe.convert(At),oe.convert(mt),0);const pt=A!==null?ot.get(A).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,pt);const It=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Uu(D,It,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(ut),D.deleteSync(It),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,I=null,Z=0){const Q=Math.pow(2,-Z),Y=Math.floor(T.image.width*Q),at=Math.floor(T.image.height*Q),_t=I!==null?I.x:0,Tt=I!==null?I.y:0;P.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,_t,Tt,Y,at),$.unbindTexture()};const ce=D.createFramebuffer(),Yt=D.createFramebuffer();this.copyTextureToTexture=function(T,I,Z=null,Q=null,Y=0,at=null){at===null&&(Y!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=Y,Y=0):at=0);let _t,Tt,Et,At,mt,ut,pt,It,Qt;const jt=T.isCompressedTexture?T.mipmaps[at]:T.image;if(Z!==null)_t=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,At=Z.min.x,mt=Z.min.y,ut=Z.isBox3?Z.min.z:0;else{const _e=Math.pow(2,-Y);_t=Math.floor(jt.width*_e),Tt=Math.floor(jt.height*_e),T.isDataArrayTexture?Et=jt.depth:T.isData3DTexture?Et=Math.floor(jt.depth*_e):Et=1,At=0,mt=0,ut=0}Q!==null?(pt=Q.x,It=Q.y,Qt=Q.z):(pt=0,It=0,Qt=0);const ee=oe.convert(I.format),qt=oe.convert(I.type);let le;I.isData3DTexture?(P.setTexture3D(I,0),le=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(P.setTexture2DArray(I,0),le=D.TEXTURE_2D_ARRAY):(P.setTexture2D(I,0),le=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const re=D.getParameter(D.UNPACK_ROW_LENGTH),we=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ke=D.getParameter(D.UNPACK_SKIP_PIXELS),Re=D.getParameter(D.UNPACK_SKIP_ROWS),ln=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,jt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,At),D.pixelStorei(D.UNPACK_SKIP_ROWS,mt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ut);const Me=T.isDataArrayTexture||T.isData3DTexture,He=I.isDataArrayTexture||I.isData3DTexture;if(T.isDepthTexture){const _e=ot.get(T),De=ot.get(I),Le=ot.get(_e.__renderTarget),cn=ot.get(De.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,Le.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let Ze=0;Ze<Et;Ze++)Me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(T).__webglTexture,Y,ut+Ze),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.get(I).__webglTexture,at,Qt+Ze)),D.blitFramebuffer(At,mt,_t,Tt,pt,It,_t,Tt,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||ot.has(T)){const _e=ot.get(T),De=ot.get(I);$.bindFramebuffer(D.READ_FRAMEBUFFER,ce),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yt);for(let Le=0;Le<Et;Le++)Me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.__webglTexture,Y,ut+Le):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,Y),He?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,at,Qt+Le):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,at),Y!==0?D.blitFramebuffer(At,mt,_t,Tt,pt,It,_t,Tt,D.COLOR_BUFFER_BIT,D.NEAREST):He?D.copyTexSubImage3D(le,at,pt,It,Qt+Le,At,mt,_t,Tt):D.copyTexSubImage2D(le,at,pt,It,At,mt,_t,Tt);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else He?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(le,at,pt,It,Qt,_t,Tt,Et,ee,qt,jt.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(le,at,pt,It,Qt,_t,Tt,Et,ee,jt.data):D.texSubImage3D(le,at,pt,It,Qt,_t,Tt,Et,ee,qt,jt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,pt,It,_t,Tt,ee,qt,jt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,pt,It,jt.width,jt.height,ee,jt.data):D.texSubImage2D(D.TEXTURE_2D,at,pt,It,_t,Tt,ee,qt,jt);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,Re),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ln),at===0&&I.generateMipmaps&&D.generateMipmap(le),$.unbindTexture()},this.copyTextureToTexture3D=function(T,I,Z=null,Q=null,Y=0){return Bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,I,Z,Q,Y)},this.initRenderTarget=function(T){ot.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){S=0,R=0,A=null,$.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}function ir(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function sr(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yg(){const s=["WULING","HEHUAN","CHILAI","TAROKO","YUSHAN","NANHU","BILU","SYUESHAN"],t=s[Math.floor(Math.random()*s.length)],e=2800+Math.floor(Math.random()*820);return`${t}-${e}`}const Qi=.8,ts=.6;class Ho{perm=new Uint8Array(512);valTable=new Float32Array(256);constructor(t){const e=sr(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i,this.valTable[i]=e()*2-1;for(let i=255;i>0;i--){const o=Math.floor(e()*(i+1)),r=n[i];n[i]=n[o],n[o]=r}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,o=i<4?e:n,r=i<4?n:e;return((i&1)!==0?-o:o)+((i&2)!==0?-2*r:2*r)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),o=t-n,r=e-i,a=n&255,c=i&255,l=this.fade(o),u=this.fade(r),h=this.perm,p=h[h[a]+c],f=h[h[a]+c+1],g=h[h[a+1]+c],x=h[h[a+1]+c+1],m=this.lerp(this.grad(p,o,r),this.grad(g,o-1,r),l),d=this.lerp(this.grad(f,o,r-1),this.grad(x,o-1,r-1),l);return this.lerp(m,d,u)*.48}valueWithDeriv(t,e,n){const i=Math.floor(t),o=Math.floor(e),r=t-i,a=e-o,c=i&255,l=o&255,u=this.perm,h=this.valTable,p=h[u[u[c]+l]],f=h[u[u[c+1]+l]],g=h[u[u[c]+l+1]],x=h[u[u[c+1]+l+1]],m=r*r*r*(r*(r*6-15)+10),d=a*a*a*(a*(a*6-15)+10),M=30*r*r*(r*(r-2)+1),y=30*a*a*(a*(a-2)+1),v=p,C=f-p,S=g-p,R=p-f-g+x,A=v+C*m+S*d+R*m*d,w=M*(C+R*d),_=y*(S+R*m);return n?(n.v=A,n.dx=w,n.dy=_,n):{v:A,dx:w,dy:_}}fbm(t,e,n=4,i=2.03,o=.5){let r=0,a=.5,c=0,l=t,u=e;for(let h=0;h<n;h++){r+=a*this.sample(l,u),c+=a;const p=(Qi*l-ts*u)*i,f=(ts*l+Qi*u)*i;l=p,u=f,a*=o}return r/c}iqMountainFbm(t,e,n=5,i=.85){let o=0,r=.52,a=0,c=0,l=0,u=t,h=e;const p={v:0,dx:0,dy:0};for(let f=0;f<n;f++){this.valueWithDeriv(u,h,p),c+=p.dx,l+=p.dy;const g=1/(1+i*(c*c+l*l));o+=r*(p.v*.5+.5)*g,a+=r;const x=(Qi*u-ts*h)*2.04+3.17,m=(ts*u+Qi*h)*2.04-5.41;u=x,h=m,r*=.49}return lt(o/(a||1),0,1)}swissRidged(t,e,n=5,i=.16){let o=0,r=.54,a=0,c=1,l=0,u=0,h=t,p=e;const f={v:0,dx:0,dy:0};for(let g=0;g<n;g++){this.valueWithDeriv(h+i*l,p+i*u,f);const x=Math.abs(f.v);let m=1-x;m=m*m;const d=f.v>=0?1:-1,M=-2*(1-x)*d*r;l+=f.dx*M,u+=f.dy*M;const y=m*c;o+=y*r,a+=r,c=lt(y*1.9,.12,1);const v=(Qi*h-ts*p)*2.06-2.31,C=(ts*h+Qi*p)*2.06+4.83;h=v,p=C,r*=.48}return lt(o/(a||1),0,1)}ridged(t,e,n=4){let i=0,o=.5,r=1,a=1,c=0;for(let l=0;l<n;l++){let u=1-Math.abs(this.sample(t*r,e*r));u=u*u*a,a=Math.min(1,Math.max(0,u*1.85)),i+=u*o,c+=o,r*=2.06,o*=.48}return i/c}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,o=t+n,r=e+i,a=this.swissRidged(o*.0022,r*.0022,4,.18),c=this.iqMountainFbm(o*.0055+4.3,r*.0055-2.9,3,.9),l=Math.abs(this.sample(o*.0135+1.7,r*.0135-3.4)),u=Math.abs(this.sample(o*.027-6.1,r*.027+8.2)),h=Xt(.28,0,l)*.72+Xt(.22,0,u)*.28,p=this.fbm(o*.032,r*.032,3),f=this.fbm(t*.0095-31.2,e*.0095+14.6,3),g=Xt(.36,.62,f);return{height:a*.72+c*.34-h*.22+p*.08,gully:h,screeScar:g,strata:p}}}function lt(s,t,e){return s<t?t:s>e?e:s}function Xt(s,t,e){const n=lt((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Nt(s,t,e){return s+(t-s)*e}class $g{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;screechFilter=null;screechGain=null;nitroFilter=null;nitroGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;lastHornAt=0;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,o=e.createBuffer(1,i,e.sampleRate),r=o.getChannelData(0);let a=0,c=0,l=0,u=0,h=0,p=0,f=0;for(let _=0;_<i;_++){const E=Math.random()*2-1;a=.99886*a+E*.0555179,c=.99332*c+E*.0750759,l=.969*l+E*.153852,u=.8665*u+E*.3104856,h=.55*h+E*.5329522,p=-.7616*p-E*.016898,r[_]=(a+c+l+u+h+p+f+E*.5362)*.045,f=E*.115926}const g=()=>{const _=e.createBufferSource();return _.buffer=o,_.loop=!0,_.start(),_},x=g();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,x.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const m=g();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,m.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const d=g();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,d.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const M=g();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,M.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain);const y=g();this.screechFilter=e.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1750,this.screechFilter.Q.value=7.5,this.screechGain=e.createGain(),this.screechGain.gain.value=0,y.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.ambientGain);const v=g();this.nitroFilter=e.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=680,this.nitroFilter.Q.value=1.3,this.nitroGain=e.createGain(),this.nitroGain.gain.value=0,v.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const C=e.createGain();C.gain.value=.36;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(S),S.connect(C),C.connect(this.delayNode),S.connect(this.musicGain);const R=this.chords[0];this.padOscs=R.map((_,E)=>{const N=e.createOscillator();N.type=E%2===0?"sine":"triangle",N.frequency.value=_,N.detune.value=(E-1.5)*4.5;const z=e.createGain();return z.gain.value=E===0?.35:.22,N.connect(z),z.connect(this.padFilter),N.start(),N});const A=e.currentTime,w=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,w),A+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,o){if(this.muted=t,this.musicEnabled=e,this.masterVol=lt(n,0,1),this.ambientVol=lt(i,0,1),this.musicVol=lt(o,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const r=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,r,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,r,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,r,.25)}update(t,e,n,i,o,r=0,a=0,c=0,l=0){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const u=this.ctx.currentTime,h=lt(e/120,0,1.2),p=lt((i-2550)/700,0,1),f=1-lt(a,0,1)*.88;if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let g=62+h*92+n*16,x=1.5,m=180+h*420+n*180,d=.065+h*.055+n*.04;this.vehicleType==="moto"?(g=115+h*195+n*24,x=1.498,m=340+h*680,d=.055+h*.05+n*.03):this.vehicleType==="coach"&&(g=44+h*58+n*12,x=2,m=135+h*220+n*95,d=.075+h*.05+n*.035),this.engOscA.frequency.setTargetAtTime(g,u,.08),this.engOscB.frequency.setTargetAtTime(g*x,u,.08),this.engFilter.frequency.setTargetAtTime(m*(1+a*.35),u,.1),this.engFilter.Q.setTargetAtTime(1.6+a*2.4,u,.14),this.engGain.gain.setTargetAtTime(d*(1+a*.32),u,.1)}if(this.tireFilter&&this.tireGain&&(this.tireFilter.frequency.setTargetAtTime(140+h*320+a*160,u,.12),this.tireFilter.Q.setTargetAtTime(.85+a*1.4,u,.14),this.tireGain.gain.setTargetAtTime(lt(h*(.34+a*.2),0,.52),u,.12)),this.windFilter&&this.windGain){const g=340+h*520+p*260,x=(.04+p*.085+h*h*.2)*f;this.windFilter.frequency.setTargetAtTime(g,u,.2),this.windGain.gain.setTargetAtTime(x,u,.2)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(o*.38*f,u,.24),this.creekFilter&&this.creekGain){const g=780+r*640+Math.sin(u*1.4)*65,x=(.065+r*.28)*f;this.creekFilter.frequency.setTargetAtTime(g,u,.16),this.creekGain.gain.setTargetAtTime(x,u,.18)}if(this.screechFilter&&this.screechGain){const g=lt(c,0,1),x=1480+g*640+Math.sin(u*24)*95;this.screechFilter.frequency.setTargetAtTime(x,u,.06),this.screechGain.gain.setTargetAtTime(g*.26*(1+a*.3),u,.06)}if(this.nitroFilter&&this.nitroGain){const g=lt(l,0,1.35);this.nitroFilter.frequency.setTargetAtTime(520+g*680,u,.08),this.nitroGain.gain.setTargetAtTime(g*.22,u,.08)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const x=this.chords[this.chordIndex];for(let m=0;m<this.padOscs.length;m++)this.padOscs[m].frequency.setTargetAtTime(x[m],u,1.6)}const g=480+Math.sin(u*.22)*180+p*220;this.padFilter.frequency.setTargetAtTime(g,u,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}playHorn(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;if(t-this.lastHornAt<1.1)return;this.lastHornAt=t;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=980,e.Q.value=1.4;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.16,t+.025),n.gain.setValueAtTime(.16,t+.24),n.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(n),n.connect(this.ambientGain);for(const i of[415.3,523.25]){const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.value=i,o.connect(e),o.start(t),o.stop(t+.38)}}playBoostIgnition(t){if(!this.ctx||!this.ambientGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cww"||t==="nitro"?"sawtooth":"triangle";const i=t==="cww"?180:t==="nitro"?150:210,o=t==="cww"?880:t==="nitro"?660:t==="super_mini"?540:420,r=t==="cww"||t==="nitro"?.45:.26;n.frequency.setValueAtTime(i,e),n.frequency.exponentialRampToValueAtTime(o,e+r*.72);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(600,e),a.frequency.exponentialRampToValueAtTime(2800,e+r*.65);const c=this.ctx.createGain(),l=t==="cww"?.17:t==="nitro"?.14:.1;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(l,e+.03),c.gain.exponentialRampToValueAtTime(1e-4,e+r),n.connect(a),a.connect(c),c.connect(this.ambientGain),n.start(e),n.stop(e+r+.04)}playNitroCharged(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;[880,1318.5].forEach((n,i)=>{const o=this.ctx.createOscillator();o.type="sine",o.frequency.value=n;const r=this.ctx.createGain(),a=t+i*.07;r.gain.setValueAtTime(1e-4,a),r.gain.linearRampToValueAtTime(.11,a+.015),r.gain.exponentialRampToValueAtTime(1e-4,a+.28),o.connect(r),r.connect(this.ambientGain),o.start(a),o.stop(a+.3)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class Zg{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}triggerTouchNitro(){}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMap();break;case"KeyN":this.callbacks.onToggleMute();break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("Space");const o=!1,r=!1;Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake);const c=(navigator.getGamepads?navigator.getGamepads():[]).find(l=>l&&l.connected);if(c){const u=Math.abs(c.axes[0]??0)>.14?c.axes[0]:0;Math.abs(u)>Math.abs(n)&&(n=u);const h=c.buttons[7]?.value??0,p=c.buttons[6]?.value??0;h>t&&(t=h),p>e&&(e=p),c.buttons[0]?.pressed&&(i=!0);const f=(g,x)=>{const m=!!c.buttons[g]?.pressed;m&&!this.prevGamepadButtons[g]&&(this.callbacks.onFirstInteraction(),x()),this.prevGamepadButtons[g]=m};f(3,()=>this.callbacks.onCycleCamera()),f(2,()=>this.callbacks.onToggleAutosteer()),f(1,()=>this.callbacks.onCycleHeadlights())}return{throttle:t,brake:e,steer:n,handbrake:i,drift:o,nitro:r}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const Nn=`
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
`;function Jg(s=2800){const i=new Float32Array(s*2*3),o=new Float32Array(s*2*3);let r=51337;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let p=0;p<s;p++){const f=(a()-.5)*68,g=(a()-.5)*44,x=(a()-.5)*68,m=.72+a()*.65,d=a(),M=p*6;i[M]=f,i[M+1]=g,i[M+2]=x,i[M+3]=f,i[M+4]=g,i[M+5]=x,o[M]=m,o[M+1]=0,o[M+2]=d,o[M+3]=m,o[M+4]=1,o[M+5]=d}const c=new Ue;c.setAttribute("position",new ue(i,3)),c.setAttribute("aRainSeed",new ue(o,3));const l={uTime:{value:0},uOpacity:{value:0},uColor:{value:new W("#cfe0ec")},uWindVec:{value:new L(-4.2,-36,-2.5)}},u=new an({transparent:!0,depthWrite:!1,uniforms:l,vertexShader:`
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
    `}),h=new gd(c,u);return h.frustumCulled=!1,h.visible=!1,h.renderOrder=10,{mesh:h,uniforms:l,dispose:()=>{c.dispose(),u.dispose()}}}function Kg(){const s=new dh,t=new tl(-1,1,1,-1,0,1),e={uTime:{value:0},uRainIntensity:{value:0},uMistIntensity:{value:0},uSpeedFactor:{value:.4},uAspect:{value:16/9},uFogTint:{value:new W("#9ab0be")},uHeadlightGlow:{value:0}},n=new Fe(2,2),i=new an({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRainIntensity;
      uniform float uMistIntensity;
      uniform float uSpeedFactor;
      uniform float uAspect;
      uniform vec3 uFogTint;
      uniform float uHeadlightGlow;

      varying vec2 vUv;

      ${Nn}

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

        // Subtle animated wiper sweep arc clearing center glass periodically during rain
        float wiperAngle = sin(uTime * 2.4) * 0.95;
        vec2 pivot = vec2(0.5, -0.18);
        vec2 fromPiv = vUv - pivot;
        float ang = atan(fromPiv.x * uAspect, fromPiv.y);
        float rad = length(vec2(fromPiv.x * uAspect, fromPiv.y));
        float wiperTrail = smoothstep(0.0, 0.45, abs(ang - wiperAngle)) * step(rad, 1.08);
        float glassClear = mix(1.0, 0.38 + 0.62 * wiperTrail, step(rad, 1.06));
        totalDrops *= glassClear;

        // Glass specular rim highlight on raindrops
        vec3 dropCol = mix(uFogTint * 1.18, vec3(0.92, 0.96, 1.0), 0.55);

        // Humid condensation haze hugging windshield corners in thick fog/rain
        float mistAlpha = edgeMist * (uRainIntensity * 0.16 + uMistIntensity * 0.22);

        // Soft warm headlight volumetric scatter glow near lower-center in foggy rain!
        float hlDist = length((vUv - vec2(0.5, 0.18)) * vec2(1.0, 1.6));
        float hlScatter = exp(-hlDist * hlDist * 4.5) * uHeadlightGlow * (uRainIntensity * 0.14 + uMistIntensity * 0.18);

        vec3 col = mix(uFogTint, dropCol, clamp(totalDrops * 1.4, 0.0, 1.0));
        col += vec3(1.0, 0.91, 0.72) * hlScatter;

        float alpha = clamp(totalDrops * 0.42 + mistAlpha + hlScatter * 0.55, 0.0, 0.65);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `}),o=new vt(n,i);return s.add(o),{scene:s,camera:t,uniforms:e,dispose:()=>{n.dispose(),i.dispose()}}}const Js=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],ns={low:{id:"low",label:"流暢",maxDpr:1,shadowMapSize:512,shadowsEnabled:!1,chunksAhead:8,chunksBehind:2,treeMultiplier:.48,grassMultiplier:.42,cloudPuffs:18,terrainCols:28,terrainRows:12},balanced:{id:"balanced",label:"平衡",maxDpr:1.25,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:10,chunksBehind:2,treeMultiplier:.85,grassMultiplier:.8,cloudPuffs:28,terrainCols:36,terrainRows:14},ultra:{id:"ultra",label:"極致",maxDpr:1.5,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:13,chunksBehind:3,treeMultiplier:1.15,grassMultiplier:1.15,cloudPuffs:44,terrainCols:44,terrainRows:18}};class jg{mode="chase";baseFov=62;currentPos=new L;currentLook=new L;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;tmpPos=new L;tmpLook=new L;tmpUp=new L(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=lt(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=lt(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=lt(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=lt(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,o){const r=Math.min(t,.05),a=Math.abs(o.speedMs)*3.6,c=lt((a-45)*.085,0,9),l=(o.nitroTimer>.01?11.5:0)+(o.miniBoostTimer>.01?5.5:0)+(o.cwwBoostActive?4.5:0),u=this.mode==="orbit"?0:c+l,h=this.baseFov+u;if(Math.abs(n.fov-h)>.02&&(n.fov=Nt(n.fov,h,1-Math.exp(-7.5*r)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const M=Math.exp(-3.2*r);this.chaseGlanceYaw*=M,this.chaseGlancePitch*=M}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const M=Math.sin(e*26)*.0022*lt(a/80,0,1);this.tmpPos.y+=M,i.bodyGroup.localToWorld(this.tmpPos);const y=lt(o.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+y,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const v=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new L(0,0,1),o.bodyRoll*v),this.tmpUp.applyQuaternion(o.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const M=lt(o.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(M,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const f=o.roadSample.tunnelFactor>.05||o.roadSample.portalDist>-16?1:0;if(this.smoothedTunnelBlend=Nt(this.smoothedTunnelBlend,f,1-Math.exp(-5.5*r)),this.mode==="orbit"){const M=o.position.clone().add(new L(0,i.type==="coach"?1.85:.95,0)),y=-o.roadSample.heading+this.orbitYaw,v=Nt(this.orbitDistance,Math.min(this.orbitDistance,6.4),this.smoothedTunnelBlend),C=Nt(this.orbitPitch,Math.min(this.orbitPitch,.24),this.smoothedTunnelBlend),S=Math.cos(C)*v,R=Math.sin(C)*v;if(this.tmpPos.set(M.x+Math.sin(y)*S,M.y+R,M.z+Math.cos(y)*S),this.smoothedTunnelBlend>.15){const A=o.roadSample.position.y+4.85;this.tmpPos.y>A&&(this.tmpPos.y=Nt(this.tmpPos.y,A,this.smoothedTunnelBlend))}if(this.tmpLook.copy(M),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const A=1-Math.exp(-10*r);this.currentPos.lerp(this.tmpPos,A),this.currentLook.lerp(this.tmpLook,A)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const g=i.chaseOffset.clone(),x=(o.nitroTimer>.01?.95:0)+(o.cwwBoostActive?.45:0);if(g.z+=x,this.smoothedTunnelBlend>.01){const M=i.type==="coach"?4.2:2.35,y=i.type==="coach"?9.6:6.2;g.y=Nt(g.y,Math.min(g.y,M),this.smoothedTunnelBlend),g.z=Nt(g.z,Math.min(g.z,y),this.smoothedTunnelBlend)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const M=g.length(),y=Math.asin(lt(g.y/M,-.9,.9)),v=lt(y+this.chaseGlancePitch,.08,Nt(.95,.25,this.smoothedTunnelBlend));g.set(Math.sin(this.chaseGlanceYaw)*Math.cos(v)*M,Math.sin(v)*M,Math.cos(this.chaseGlanceYaw)*Math.cos(v)*M)}const m=lt(-o.roadSample.curvature*58,-1.35,1.35)*(1-this.smoothedTunnelBlend*.78),d=lt(-o.driftSlipAngle*2.15,-1.35,1.35)*(1-this.smoothedTunnelBlend*.72);if(g.x+=m+d,o.nitroTimer>.01||o.miniBoostTimer>.01){const M=o.cwwBoostActive?.052:o.nitroTimer>.01?.036:.02;g.x+=Math.sin(e*58)*M,g.y+=Math.cos(e*73)*M*.7}if(this.tmpPos.copy(g).applyQuaternion(o.travelQuaternion).add(o.position),this.smoothedTunnelBlend>.2){const M=o.roadSample.position.y+4.9;this.tmpPos.y>M&&(this.tmpPos.y=Nt(this.tmpPos.y,M,this.smoothedTunnelBlend))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=lt(o.roadSample.curvature*140,-3,3)+o.driftSlipAngle*2.2,this.tmpLook.applyQuaternion(o.travelQuaternion).add(o.position),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const M=1-Math.exp(-8.5*r),y=1-Math.exp(-11*r);this.currentPos.lerp(this.tmpPos,M),this.currentLook.lerp(this.tmpLook,y)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}function gc(s,t,e){const n=Js.find(i=>i.id===t)??Js[0];return s==="moto"?tv(n,e):s==="coach"?ev(n,e):Qg(n,e)}function nl(s){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new Ce(t);n.colorSpace=Je;let i="";const o=(r,a,c,l,u)=>{const h=Math.round(r),p=Math.round(a),f=Math.round(l*12),g=`${h}|${p}|${c?1:0}|${f}|${u?1:0}`;if(g===i)return;i=g,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const x=(m,d,M,y,v)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(m,d,M,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=v,e.beginPath(),e.arc(m,d,M,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,y)))),e.stroke()};x(118,102,54,r/145,s),x(394,102,54,.18+l*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(h),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(p),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),c?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=u?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(u?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return o(0,3e3,!0,.3,!1),{texture:n,update:o}}function Ch(s,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(s,128,52);const o=new Ce(n);return o.colorSpace=Je,o}function Ko(s,t,e,n){const i=new he,o=new Se(s,s,t,24);o.rotateZ(Math.PI*.5);const r=new vt(o,e);r.castShadow=!0;const a=new Se(s*.64,s*.64,t+.015,16);a.rotateZ(Math.PI*.5);const c=new vt(a,n),l=new Ft(t+.024,s*1.12,s*.14);for(let u=0;u<3;u++){const h=new vt(l,e);h.rotation.x=u/3*Math.PI,i.add(h)}return i.add(r,c),i}function il(s,t,e,n,i){const o=new of(16773590,0,110,Math.PI*.27,.58,1.35);o.position.set(0,1.05,-1.8);const r=new ze;r.position.set(0,-1.4,-28),s.add(o,r),o.target=r;const a=new Fe(n*.85,i*.72);a.rotateX(-Math.PI*.5);const c=new Ii({map:t.headlightBeam,color:new W("#ffe8be"),transparent:!0,opacity:0,blending:rs,depthWrite:!1}),l=new vt(a,c);l.position.set(0,.22,-i*.36-1.55),l.renderOrder=4,s.add(l);const u=new Yo({map:t.lightGlow,color:new W("#fff2d4"),transparent:!0,opacity:0,blending:rs,depthWrite:!1});for(const h of e){const p=new Ls(u);p.position.copy(h),p.scale.set(.85,.85,.85),s.add(p)}return{spot:o,beamMat:c,spriteMat:u,dispose:()=>{a.dispose(),c.dispose(),u.dispose()}}}function Qg(s,t){const e=new he,n=new he,i=new he,o=new he;e.add(n),n.add(i,o);const r=new Ht({color:new W(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new Ht({color:"#171b1f",roughness:.55,metalness:.25}),c=new Ht({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),l=new Ht({color:"#1d2023",roughness:.86,metalness:.05}),u=new Ht({color:"#cfd5dc",roughness:.26,metalness:.84}),h=new Ht({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),p=new Ht({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),f=new fs;f.moveTo(-2.06,.34),f.lineTo(-2.12,.88),f.quadraticCurveTo(-1.85,.96,-1.1,.95),f.lineTo(.88,.92),f.quadraticCurveTo(1.6,.84,2.08,.64),f.quadraticCurveTo(2.18,.52,2.12,.32),f.lineTo(-2.06,.34);const g=new Ri(f,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});g.translate(0,0,-.86),g.rotateY(Math.PI*.5);const x=new vt(g,r);x.castShadow=!0,x.receiveShadow=!0,i.add(x);const m=new fs;m.moveTo(-1.62,.92),m.quadraticCurveTo(-.88,1.35,-.15,1.36),m.quadraticCurveTo(.38,1.34,.86,.92),m.lineTo(-1.62,.92);const d=new Ri(m,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});d.translate(0,0,-.62),d.rotateY(Math.PI*.5);const M=new vt(d,r);M.castShadow=!0,i.add(M);const y=new vt(new Ft(1.44,.28,.24),a);y.position.set(0,.38,2.14);const v=new vt(new Ft(1.82,.18,3.85),a);v.position.set(0,.32,.02),i.add(y,v);const C=new vt(new Fe(1.12,.62),c);C.position.set(0,1.15,1.26),C.rotation.x=-.96,i.add(C);const S=new vt(new Fe(1.16,.68),c);S.position.set(0,1.14,-.62),S.rotation.x=-.88,S.rotation.y=Math.PI,i.add(S);for(const it of[-1,1]){const nt=new vt(new Fe(1.52,.29),c);nt.position.set(it*.725,1.12,.18),nt.rotation.y=it*Math.PI*.5,i.add(nt)}for(const it of[-1,1]){const nt=new vt(new Ft(.22,.055,.12),a);nt.position.set(it*.94,.96,-.52);const St=new vt(new Ft(.18,.11,.15),r);St.position.set(it*1.03,.98,-.5),i.add(nt,St)}for(const it of[-1,1]){const nt=new vt(new Ft(.42,.085,.12),h);nt.position.set(it*.64,.68,-2.14),nt.rotation.y=it*-.18,i.add(nt)}const R=new vt(new Ft(1.66,.14,.08),a);R.position.set(0,.82,2.2),i.add(R);for(const it of[-1,1]){const nt=new vt(new Ft(.52,.085,.05),p);nt.position.set(it*.54,.82,2.23),i.add(nt)}const A=new vt(new Se(.055,.055,.03,16),u);A.rotation.x=Math.PI*.5,A.position.set(0,.82,2.24),i.add(A);const w=Ch("TW-3275","#f5d238","#15181c"),_=new Ht({map:w,roughness:.42}),E=new vt(new Fe(.54,.19),_);E.position.set(0,.57,2.245),i.add(E);const N=[],z=[],X=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const it of X){const nt=new he;nt.position.set(it.x,.35,it.z);const St=Ko(.35,.24,l,u);nt.add(St),n.add(nt),it.front&&N.push(nt),z.push(St)}const V=nl("#5bc4f5"),H=new Ht({color:"#15191d",roughness:.78}),rt=new vt(new Ft(1.56,.34,.52),H);rt.position.set(0,.82,-.78),o.add(rt);const k=new vt(new Ft(1.52,.06,1.05),r);k.position.set(0,.85,-1.55),k.rotation.x=.08,o.add(k);const U=new Ii({map:V.texture}),B=new vt(new Fe(.42,.155),U);B.position.set(-.34,.95,-.62),B.rotation.x=-.18,o.add(B);const O=new he;O.position.set(-.34,.92,-.36),O.rotation.x=-.34;const et=new vt(new js(.165,.02,10,28),a),q=new vt(new Se(.05,.05,.035,14),a);q.rotation.x=Math.PI*.5;const F=new vt(new Ft(.3,.028,.02),u),G=new vt(new Ft(.032,.14,.02),u);G.position.y=-.08,O.add(et,q,F,G),o.add(O);for(const it of[-1,1]){const nt=new vt(new Ft(.065,.58,.075),a);nt.position.set(it*.74,1.15,-.58),nt.rotation.x=.62,nt.rotation.z=it*.14,o.add(nt)}o.visible=!1;const st=il(n,t,[new L(-.64,.66,-2.2),new L(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:O,frontWheelPivots:N,spinningWheels:z,cockpitAnchor:new L(-.34,1.13,.04),hoodAnchor:new L(0,1.14,-.92),chaseOffset:new L(0,2.25,5.75),chaseLookOffset:new L(0,1.05,-8),halfWidth:1.02,setPaint:it=>{r.color.set(it.hex),r.metalness=it.metalness,r.roughness=it.roughness},setLights:(it,nt,St)=>{const Mt=it?1:0,tt=Math.max(0,(St-.32)/.68);h.emissiveIntensity=it?2.1:.2,st.spot.intensity=Mt*(10+tt*54),st.beamMat.opacity=Mt*tt*.16,st.spriteMat.opacity=Mt*(.18+tt*.42),p.emissiveIntensity=nt?2.8:it?.95+tt*.75:.22},updateDashboard:V.update,setCockpitViewMode:it=>{o.visible=it,i.visible=!it},dispose:()=>{st.dispose(),V.texture.dispose(),w.dispose()}}}function tv(s,t){const e=new he,n=new he,i=new he,o=new he;e.add(n),n.add(i,o);const r=new Ht({color:new W(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new Ht({color:"#14181c",roughness:.48,metalness:.35}),c=new Ht({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),l=new Ht({color:"#1b1e21",roughness:.86}),u=new Ht({color:"#d7dce2",roughness:.28,metalness:.82}),h=new Ht({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),p=new Ht({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),f=new fs;f.moveTo(-.96,.46),f.lineTo(-1.08,.96),f.quadraticCurveTo(-.68,1.06,-.12,1.38),f.quadraticCurveTo(.48,1.44,.92,.96),f.quadraticCurveTo(1.22,.72,1.15,.44),f.lineTo(-.96,.46);const g=new Ri(f,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});g.translate(0,0,-.22),g.rotateY(Math.PI*.5);const x=g.attributes.position;for(let U=0;U<x.count;U++){const B=x.getZ(U);if(B>.2){const O=1-Math.min(.42,(B-.2)*.36);x.setX(U,x.getX(U)*O)}}g.computeVertexNormals();const m=new vt(g,r);m.castShadow=!0,i.add(m);const d=new Pi(.42,18,14);d.scale(.88,1.04,1.52);const M=new vt(d,c);M.position.set(0,1.18,-.16),i.add(M);const y=new vt(new Ft(.3,.1,.08),h);y.position.set(0,.76,-1.24);const v=new vt(new Ft(.24,.46,.08),a);v.position.set(0,.76,1.15);const C=new vt(new Ft(.22,.1,.05),p);C.position.set(0,.94,1.19),i.add(y,v,C);const S=new he;S.position.set(0,.34,-.84);const R=Ko(.34,.19,l,u);S.add(R);const A=Ko(.35,.24,l,u);A.position.set(0,.35,.82),n.add(S,A);const w=nl("#38c7f4"),_=new Ht({color:"#252c34",roughness:.45,metalness:.38}),E=new vt(new Ft(.76,.24,.22),_);E.position.set(0,.995,-.88),E.rotation.x=-.24,o.add(E);const N=new vt(new Ft(.72,.032,.18),_);N.position.set(0,1.115,-.84),N.rotation.x=-.14,o.add(N);const z=new Ii({map:w.texture}),X=new vt(new Fe(.56,.21),z);X.position.set(0,1.03,-.755),X.rotation.x=-.2,o.add(X);const V=new Ht({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const U of[-1,1]){const B=new vt(new Ft(.32,.032,.045),_);B.position.set(U*.46,.99,-.82),B.rotation.z=U*.34;const O=new vt(new Ft(.19,.105,.038),_);O.position.set(U*.62,1.075,-.8),O.rotation.y=U*-.18;const et=new vt(new Fe(.16,.08),V);et.position.set(U*.62,1.075,-.778),et.rotation.y=U*-.18,o.add(B,O,et)}const H=new he;H.position.set(0,.84,-.64);const rt=new vt(new Se(.018,.018,.56,10),_);rt.rotation.z=Math.PI*.5,H.add(rt),o.add(H),o.visible=!1;const k=il(n,t,[new L(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:H,frontWheelPivots:[S],spinningWheels:[R,A],cockpitAnchor:new L(0,1.21,-.1),hoodAnchor:new L(0,1.12,-.85),chaseOffset:new L(0,1.85,4.35),chaseLookOffset:new L(0,.92,-8),halfWidth:.62,setPaint:U=>{r.color.set(U.hex),r.metalness=U.metalness,r.roughness=U.roughness},setLights:(U,B,O)=>{const et=U?1:0,q=Math.max(0,(O-.32)/.68);h.emissiveIntensity=U?2.2:.2,k.spot.intensity=et*(12+q*56),k.beamMat.opacity=et*q*.16,k.spriteMat.opacity=et*(.2+q*.42),p.emissiveIntensity=B?2.8:U?1+q*.7:.22},updateDashboard:w.update,setCockpitViewMode:U=>{o.visible=U,i.visible=!U},dispose:()=>{k.dispose(),w.texture.dispose()}}}function ev(s,t){const e=new he,n=new he,i=new he,o=new he;e.add(n),n.add(i,o);const r=new Ht({color:new W(s.hex),metalness:s.metalness*.7,roughness:s.roughness+.06}),a=new Ht({color:"#1a1f24",roughness:.55}),c=new Ht({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),l=new Ht({color:"#1d2023",roughness:.88}),u=new Ht({color:"#cfd6dc",roughness:.3,metalness:.8}),h=new Ht({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),p=new Ht({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),f=new fs;f.moveTo(-4.7,.5),f.lineTo(-4.75,3.15),f.quadraticCurveTo(-4.65,3.35,-4.35,3.35),f.lineTo(3.95,3.35),f.quadraticCurveTo(4.65,3.32,4.78,2.55),f.lineTo(4.85,.85),f.quadraticCurveTo(4.82,.5,4.5,.5),f.lineTo(-4.7,.5);const g=new Ri(f,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});g.translate(0,0,-1.13),g.rotateY(Math.PI*.5);const x=new vt(g,r);x.castShadow=!0,x.receiveShadow=!0,i.add(x);const m=new vt(new Ft(1.5,.24,3.2),r);m.position.set(0,3.52,-.4),i.add(m);const d=new vt(new Ft(2.34,1.85,.18),c);d.position.set(0,2.22,-4.84),d.rotation.x=.08;const M=new vt(new Ft(2.54,1.28,7.6),c);M.position.set(0,2.38,-.2);const y=new vt(new Ft(2.42,.26,9.2),a);y.position.set(0,.52,0),i.add(d,M,y);for(const B of[-1,1]){const O=new vt(new Ft(.16,.42,.18),a);O.position.set(B*1.42,2.35,-4.75);const et=new vt(new Ft(.28,.06,.08),a);et.position.set(B*1.32,2.52,-4.7),i.add(O,et)}for(const B of[-1,1]){const O=new vt(new Ft(.45,.14,.1),h);O.position.set(B*.84,.92,-4.92);const et=new vt(new Ft(.42,.22,.08),p);et.position.set(B*.92,1.15,4.84),i.add(O,et)}const v=Ch("KKB-3275","#f3f4f2","#171c22"),C=new Ht({map:v,roughness:.45}),S=new vt(new Fe(.62,.22),C);S.position.set(0,.88,4.86),i.add(S);const R=[],A=[],w=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const B of w){const O=new he;O.position.set(B.x,.5,B.z);const et=Ko(.5,.34,l,u);O.add(et),n.add(O),B.front&&R.push(O),A.push(et)}const _=nl("#e8a825"),E=new Ht({color:"#1b2024",roughness:.78}),N=new vt(new Ft(2.32,.38,.72),E);N.position.set(0,1.72,-4.42),o.add(N);const z=new Ii({map:_.texture}),X=new vt(new Fe(.48,.18),z);X.position.set(-.62,1.92,-4.34),X.rotation.x=-.35,o.add(X);const V=new he;V.position.set(-.62,1.88,-3.96),V.rotation.x=-.78;const H=new vt(new js(.22,.022,10,28),a),rt=new vt(new Ft(.42,.032,.02),a);V.add(H,rt),o.add(V);const k=new vt(new Ft(2.38,.18,.36),a);k.position.set(0,2.86,-4.45),o.add(k);for(const B of[-1,1]){const O=new vt(new Ft(.09,1.25,.09),a);O.position.set(B*1.14,2.34,-4.46),o.add(O)}o.visible=!1;const U=il(n,t,[new L(-.84,.92,-5),new L(.84,.92,-5)],9.2,44);return U.spot.position.set(0,1.25,-4.6),U.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:V,frontWheelPivots:R,spinningWheels:A,cockpitAnchor:new L(-.62,2.32,-3.55),hoodAnchor:new L(0,2.1,-4.85),chaseOffset:new L(0,4.1,10.6),chaseLookOffset:new L(0,1.9,-10),halfWidth:1.28,setPaint:B=>{r.color.set(B.hex),r.metalness=B.metalness*.7,r.roughness=B.roughness+.06},setLights:(B,O,et)=>{const q=B?1:0,F=Math.max(0,(et-.32)/.68);h.emissiveIntensity=B?2.1:.2,U.spot.intensity=q*(14+F*62),U.beamMat.opacity=q*F*.18,U.spriteMat.opacity=q*(.2+F*.42),p.emissiveIntensity=O?2.8:B?1+F*.7:.22,c.emissiveIntensity=B?.12+F*.36:0},updateDashboard:_.update,setCockpitViewMode:B=>{o.visible=B,i.visible=!B},dispose:()=>{U.dispose(),_.texture.dispose(),v.dispose()}}}const Tn=2320,vc=Math.cos(.35),xc=Math.sin(.35),Mc=.8,yc=.6,_c=["南湖大山","中央尖山","奇萊北峰","合歡主峰","奇萊主山","畢祿山","屏風山","合歡北峰","石門山","志佳陽大山","無明山","鈴鳴山","閂山","審馬陣山","巴巴山","馬比杉山","雪山東峰","品田山","桃山","池有山","白姑大山","能高主峰","守城大山","合歡東峰"];class Rh{noise;warpNoise;detailNoise;seedInt;constructor(t){this.seedInt=ir(t),this.noise=new Ho(this.seedInt),this.warpNoise=new Ho(this.seedInt^1798476197),this.detailNoise=new Ho(this.seedInt^739982445)}evalMusgraveMountain(t,e){let n=0,i=.54,o=0,r=1,a=t,c=e,l=0,u=0,h=0,p=0;for(let d=0;d<6;d++){const M=lt(this.noise.sample(a,c)*1.48,-1,1);let y=1-Math.abs(M);y=y*y;const v=y*r;n+=v*i,o+=i,d<2?(l+=y*i,u+=i):(h+=v*i,p+=i),r=lt(v*1.72+.16,.16,1);const C=(Mc*a-yc*c)*2.08+7.13,S=(yc*a+Mc*c)*2.08-4.37;a=C,c=S,i*=.51}const f=lt(n/o,0,1),g=lt(l/u,0,1),x=lt(h/p,0,1),m=lt(1-g,0,1);return{ridge:f,macroRidge:g,fineSpurs:x,valleyTrough:m}}sampleFast(t,e){const n=t*vc-e*xc,i=t*xc+e*vc,o=this.warpNoise.fbm(n*52e-5+4.7,i*44e-5-8.3,3)*380,r=this.warpNoise.fbm(n*44e-5-13.1,i*52e-5+6.9,3)*380,a=n+o,c=i+r,l=this.warpNoise.fbm(a*.00165-6.2,c*.00165+11.4,2)*84,u=this.warpNoise.fbm(a*.00165+15.8,c*.00165-5.3,2)*84,h=a+l,p=c+u,f=this.detailNoise.fbm(t*28e-5+4.3,e*28e-5-7.1,3),g=this.detailNoise.fbm(t*24e-5-14.2,e*24e-5+9.6,3),x=lt(.5+f*.72,0,1),m=Xt(.06,.5,g+(.48-x)*.28),d=Xt(-.04,.45,x-.34-g*.25),M=Xt(.45,.9,1-x)*(1-m*.65),y=this.evalMusgraveMountain(h*.00138,p*86e-5),v=this.evalMusgraveMountain(h*.00172+19.4,p*.00148-11.7),C=this.detailNoise.iqMountainFbm(h*.0012-5.4,p*.0012+8.9,4,1.05),S=y.ridge*.76+v.ridge*.16+C*.14,R=y.macroRidge*.78+v.macroRidge*.22,A=Nt(185,110,M)+d*42+this.detailNoise.fbm(t*38e-5-7.1,e*38e-5+5.2,2)*28,w=Math.pow(lt(S,0,1.15),1.18),_=Nt(395,495,x)*Nt(1,1.08,m),E=Xt(.68,.96,y.valleyTrough),N=Xt(.72,.96,1-y.fineSpurs)*Xt(.25,.78,y.valleyTrough),z=E*54+N*26,X=Math.max(0,w*_-z),V=Xt(.48,.18,S)*Xt(.56,.86,y.valleyTrough),H=(1-lt(y.valleyTrough,0,1))*520,rt=this.detailNoise.fbm(h*.00105+19.7,p*.00105-14.3,2),k=lt(Xt(.032,.004,Math.abs(rt))*Xt(.46,.78,y.valleyTrough)*Xt(.46,.16,S),0,1),U=this.detailNoise.sample(h*.0032-8.4,p*.0032+12.6),B=lt(Xt(.026,.003,Math.abs(U))*Xt(.32,.76,y.valleyTrough)*Xt(.24,.58,S)*(.55+m*.45),0,1),O=lt(Math.max(k,B*.55),0,1),et=k*4.5+B*1.4,q=M*Xt(.42,.78,V)*(1-k*.6),F=A+X-et,G=lt(R*.6+y.fineSpurs*.4,0,1),st=this.detailNoise.fbm(h*.0022+13.7,p*.0022-9.4,3),it=Xt(355,515,F)*Xt(.46,.78,S)*Xt(-.18,.28,st),nt=Xt(.1,.42,st)*N*Xt(245,420,F),St=lt(it*1+nt*.9,0,1);return{y:F,streamMask:O,waterfallMask:B,uFactor:M,alluvialFloorMask:q,ridgeMask:G,gorgeFactor:m,alpineGrassFactor:d,screeMask:St,majorValleyDistM:H,valleyFloorY:A}}evalDendriticGully(t,e,n,i,o,r){const a=Math.hypot(n,i),c=Xt(.16,.48,a)*(1-o*.94)*(1-r*.8);let l=0,u=0;if(c>.01&&a>.02){const p=-n/a,f=-i/a,g=-f,x=p,m=t*g+e*x,d=t*p+e*f,M=this.noise.fbm(t*.0105+3.1,e*.0105-5.7,2)*22,y=(m+M)*.092+Math.sin(d*.02)*.85,v=1-Math.abs(Math.sin(y)),C=Math.pow(1-v,1.55),S=this.noise.fbm(t*.023-11.2,e*.023+8.4,2)*9.5,R=(m*2+d*.45+S)*.105,A=1-Math.abs(Math.sin(R)),w=Math.pow(1-A,1.7)*(.35+.65*C);u=lt((C*.66+w*.34)*c,0,1),l=(C*4.2+w*1.8)*c}const h=this.noise.fbm(t*.022,e*.022,2)*(1+.8*(1-o));return{depth:l,gullyMask:u,fineMicro:h}}sample(t,e){const n=this.sampleFast(t,e),i=14,o=this.sampleFast(t+i,e).y,r=this.sampleFast(t,e+i).y,a=(o-n.y)/i,c=(r-n.y)/i,l=this.evalDendriticGully(t,e,a,c,n.alluvialFloorMask,n.streamMask);return{...n,y:n.y-l.depth+l.fineMicro,gullyMask:l.gullyMask}}sampleHeight(t,e){return this.sampleFast(t,e).y}getPeaksInBounds(t,e,n,i){const o=[],a=Math.floor(t/480)-1,c=Math.floor(e/480)+1,l=Math.floor(n/480)-1,u=Math.floor(i/480)+1;for(let h=l;h<=u;h++)for(let p=a;p<=c;p++){let f=(p+.5)*480,g=(h+.5)*480,x=-1e9;for(let C=-180;C<=180;C+=90)for(let S=-180;S<=180;S+=90){const R=f+S,A=g+C,w=this.sampleFast(R,A).y;w>x&&(x=w,f=R,g=A)}let m=!0;for(let C=0;C<8;C++){const S=C/8*Math.PI*2;if(this.sampleFast(f+Math.cos(S)*110,g+Math.sin(S)*110).y>x-2.5){m=!1;break}}if(!m||f<t||f>e||g<n||g>i)continue;const d=Math.round(Tn+x);if(d<2700)continue;let M=!1;for(const C of o)if(Math.hypot(C.x-f,C.z-g)<340){M=!0;break}if(M)continue;const y=Math.abs(Math.imul(p,73856093)^Math.imul(h,19349663)^this.seedInt),v=_c[y%_c.length];o.push({id:`${p},${h}`,name:v,x:f,z:g,altitudeMeters:d})}return o}}const nv=7.4,on=nv*.5,qn=on*.5,Vo=[{code:"台14甲",label:"合歡山公路",mapColor:"#38bdf8",shieldColor:"#1b5da3"},{code:"台8線",label:"中橫公路",mapColor:"#f59e0b",shieldColor:"#1b5da3"},{code:"台7甲",label:"中橫宜蘭支線",mapColor:"#34d399",shieldColor:"#1b5da3"},{code:"台21線",label:"新中橫公路",mapColor:"#fb7185",shieldColor:"#1b5da3"},{code:"投89線",label:"力行產業道路",mapColor:"#a78bfa",shieldColor:"#2d7a4f"}],Ps=["大禹嶺","梨山","武嶺","昆陽","碧綠神木","慈恩","思源埡口","松雪樓","翠峰","鳶峰","關原","洛韶","福壽山","小風口","克難關","合歡溪口","天祥","華岡","梅峰","德基","佳陽","新白楊","金馬隧道口","武陵口"],Sc=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","關原隧道","匡廬隧道","金馬隧道","衡山隧道","翠峰隧道","雲嶺隧道","白楊隧道","奇萊隧道"],Ge=6,iv=new L(0,1,0),Do=256;function es(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class sv{id;route;destinationName;startJunctionId;endJunctionId;branchSide;corridorHeading;length;minS;nodes;tunnels;minX;maxX;minZ;maxZ;startOffsetNodes;constructor(t){this.id=t.id,this.route=t.route,this.destinationName=t.destinationName,this.startJunctionId=t.startJunctionId,this.endJunctionId=t.endJunctionId,this.branchSide=t.branchSide,this.corridorHeading=t.corridorHeading,this.nodes=t.nodes,this.startOffsetNodes=t.startOffsetNodes,this.tunnels=t.tunnels,this.minS=-t.startOffsetNodes*Ge,this.length=(t.nodes.length-1-t.startOffsetNodes)*Ge;let e=1/0,n=-1/0,i=1/0,o=-1/0;for(const r of t.nodes)r.x<e&&(e=r.x),r.x>n&&(n=r.x),r.z<i&&(i=r.z),r.z>o&&(o=r.z);this.minX=e,this.maxX=n,this.minZ=i,this.maxZ=o}getHalfWidthAt(t){const e=this.length-t;if(e>=0&&e<42){const n=Xt(42,0,e);return on+n*1.45}if(this.branchSide!=="root"&&t>=0&&t<24){const n=Xt(24,0,t);return on+n*.7}return on}sample(t,e){const n=lt(t,this.minS,this.length),i=n/Ge+this.startOffsetNodes,o=lt(Math.floor(i),0,this.nodes.length-2),r=o+1,a=lt(i-o,0,1),c=this.nodes[o],l=this.nodes[r],u=this.nodes[Math.max(0,o-1)],h=this.nodes[Math.min(this.nodes.length-1,r+1)],p=a*a,f=p*a,g=Lo(u.x,c.x,l.x,h.x,a,p,f),x=Lo(u.y,c.y,l.y,h.y,a,p,f),m=Lo(u.z,c.z,l.z,h.z,a,p,f),d=Gr(u.x,c.x,l.x,h.x,a,p),M=Gr(u.y,c.y,l.y,h.y,a,p),y=Gr(u.z,c.z,l.z,h.z,a,p),v=Math.hypot(d,y)||1,C=Math.hypot(d,M,y)||1,S=Math.atan2(d,-y),R=lt(M/v,-.098,.098),A=Lo(u.curvature,c.curvature,l.curvature,h.curvature,a,p,f),w=Nt(c.cliffSide,l.cliffSide,a),_=Nt(c.terrainY,l.terrainY,a),E=Nt(c.bridgeFactor,l.bridgeFactor,a),N=Nt(c.tunnelFactor,l.tunnelFactor,a),z=Nt(c.portalDist,l.portalDist,a),X=Nt(c.uFactor,l.uFactor,a),V=e??{edgeId:this.id,s:n,position:new L,tangent:new L,right:new L,up:new L,heading:0,curvature:0,grade:0,altitudeMeters:Tn,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0,halfWidth:on};V.edgeId=this.id,V.s=n,V.position.set(g,x,m),V.tangent.set(d/C,M/C,y/C),V.right.crossVectors(V.tangent,iv).normalize(),V.up.crossVectors(V.right,V.tangent).normalize();const H=lt(-A*2.2,-.055,.055);if(Math.abs(H)>1e-4){const rt=Math.cos(H),k=Math.sin(H),U=V.right.x,B=V.right.y,O=V.right.z,et=V.up.x,q=V.up.y,F=V.up.z;V.right.set(U*rt+et*k,B*rt+q*k,O*rt+F*k).normalize(),V.up.set(et*rt-U*k,q*rt-B*k,F*rt-O*k).normalize()}return V.heading=S,V.curvature=A,V.grade=R,V.altitudeMeters=Tn+x,V.cliffSide=w,V.bankAngle=H,V.terrainY=_,V.bridgeFactor=E,V.bridgeClearance=Math.max(0,x-_),V.tunnelFactor=N,V.portalDist=z,V.uFactor=X,V.halfWidth=this.getHalfWidthAt(n),V}}class wc{tectonic;edges=new Map;junctions=new Map;rootEdgeId=0;rng;windingNoise;spatialGrid=new Map;globalSpineHeading=.25;nextEdgeId=0;nextJunctionId=1;nextTunnelId=1;junctionNameCursor=0;version=1;constructor(t){this.tectonic=new Rh(t);const e=ir(t);this.rng=sr(e^1367130551),this.windingNoise=new Ho(e^49734321),this.initNetwork()}getGraphVersion(){return this.version}getEdge(t){return this.edges.get(t)??this.edges.get(this.rootEdgeId)}getJunction(t){return this.junctions.get(t)}sample(t,e,n){return this.getEdge(t).sample(e,n)}indexEdgeSpatial(t){for(let e=0;e<t.nodes.length;e+=6){const n=t.nodes[e],i=Math.floor(n.x/Do),o=Math.floor(n.z/Do),r=`${i},${o}`;let a=this.spatialGrid.get(r);a||(a=[],this.spatialGrid.set(r,a)),a.push({x:n.x,z:n.z,edgeId:t.id,junctionA:t.startJunctionId,junctionB:t.endJunctionId})}}initNetwork(){let t=0,e=0,n=.28,i=1/0;for(let u=-360;u<=360;u+=60)for(let h=-360;h<=360;h+=60){const p=this.tectonic.sampleFast(h,u),f=this.tectonic.sampleHeight(h-26,u),g=this.tectonic.sampleHeight(h+26,u),x=this.tectonic.sampleHeight(h,u-26),m=this.tectonic.sampleHeight(h,u+26),d=(g-f)/52,M=(m-x)/52,y=Math.hypot(d,M),v=Math.abs(y-.46)*260,C=p.y-p.valleyFloorY,S=Math.abs(C-115)*1.35,R=p.streamMask*700+p.waterfallMask*500+p.alluvialFloorMask*240,A=y>.05?Math.atan2(-M,-d):.28,w=v+S+R;w<i&&(i=w,t=h,e=u,n=A)}this.globalSpineHeading=n;const r=this.tectonic.sample(t,e).y+.4,a=this.pickJunctionName(),c=this.buildSmoothEdge({id:this.nextEdgeId++,route:Vo[0],destinationName:a,startJunctionId:null,branchSide:"root",startX:t,startY:r,startZ:e,startHeading:n,corridorHeading:n,startGrade:.012,targetLength:6240,backLeadNodes:24,initialTurnBias:0,depth:0});this.edges.set(c.id,c),this.indexEdgeSpatial(c);const l=this.junctions.get(c.endJunctionId);l&&this.expandJunction(l.id)}pickJunctionName(){const t=this.junctionNameCursor++;if(t<Ps.length)return Ps[t];const e=Ps[t%Ps.length],n=Math.floor(t/Ps.length)+1;return`${e} ${n}號口`}pickChildRoutes(t){const e=Vo.filter(i=>i.code!==t.code),n=e[Math.floor(this.rng()*e.length)];return this.rng()<.5?[t,n]:[n,t]}ensureExpandedAround(t,e,n=2e3,i=1){let o=0;const r=n*n;if(e!==void 0){const c=this.edges.get(e);if(c){const l=this.junctions.get(c.endJunctionId);l&&!l.expanded&&(l.x-t.x)**2+(l.z-t.z)**2<=r&&(this.expandJunction(l.id),o++)}}if(o>=i)return!0;const a=[];for(const c of this.junctions.values()){if(c.expanded)continue;const l=c.x-t.x,u=c.z-t.z,h=l*l+u*u;h<=r&&a.push({id:c.id,dSq:h})}a.sort((c,l)=>c.dSq-l.dSq);for(const c of a){if(o>=i)break;this.expandJunction(c.id),o++}return o>0}expandJunction(t){const e=this.junctions.get(t);if(!e||e.expanded)return;e.expanded=!0;const i=(e.parentEdgeId!==null?this.edges.get(e.parentEdgeId):void 0)?.route??Vo[0],[o,r]=this.pickChildRoutes(i),a=-(.52+this.rng()*.16),c=.52+this.rng()*.16,l=M=>{const y=es(M-this.globalSpineHeading);return this.globalSpineHeading+lt(y,-1.24,1.24)},u=l(e.corridorHeading-(.34+this.rng()*.18)),h=l(e.corridorHeading+(.34+this.rng()*.18)),p=7200+Math.floor(this.rng()*400)*Ge,f=7200+Math.floor(this.rng()*400)*Ge,g=this.pickJunctionName(),x=this.pickJunctionName(),m=this.buildSmoothEdge({id:this.nextEdgeId++,route:o,destinationName:g,startJunctionId:e.id,branchSide:"left",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:u,startGrade:e.grade,targetLength:p,backLeadNodes:0,initialTurnBias:a,depth:e.depth+1});this.edges.set(m.id,m),this.indexEdgeSpatial(m),e.leftEdgeId=m.id;const d=this.buildSmoothEdge({id:this.nextEdgeId++,route:r,destinationName:x,startJunctionId:e.id,branchSide:"right",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:h,startGrade:e.grade,targetLength:f,backLeadNodes:0,initialTurnBias:c,depth:e.depth+1});this.edges.set(d.id,d),this.indexEdgeSpatial(d),e.rightEdgeId=d.id,this.version++}sampleRoadRepulsion(t,e,n){let i=0;const o=240,r=Math.floor(t/Do),a=Math.floor(e/Do),c=n!==null?this.junctions.get(n):void 0;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){const h=this.spatialGrid.get(`${r+u},${a+l}`);if(h)for(let p=0;p<h.length;p++){const f=h[p];if(c&&(f.junctionB===c.id||f.junctionA===c.id)&&Math.hypot(f.x-c.x,f.z-c.z)<160)continue;const g=Math.hypot(t-f.x,e-f.z);if(g<o){const x=1-g/o;i+=x*x*320}}}return i}buildSmoothEdge(t){const i=Math.max(80,Math.round(t.targetLength/Ge)),o=[],r=[],a=Math.cos(t.corridorHeading),c=Math.sin(t.corridorHeading);if(t.backLeadNodes>0){const k=[];let U=t.startX,B=t.startY,O=t.startZ,et=0;const q=Math.sin(t.startHeading),F=Math.cos(t.startHeading),G=F,st=q;for(let it=1;it<=t.backLeadNodes;it++){U-=q*Ge,O+=F*Ge;const nt=this.tectonic.sampleFast(U,O),St=lt((nt.y+.4-B)/38,-.068,.068);et=Nt(et,St,.25),B+=et*Ge;const Mt=this.tectonic.sampleHeight(U-G*24,O-st*24),tt=this.tectonic.sampleHeight(U+G*24,O+st*24);k.push({s:-it*Ge,x:U,y:B,z:O,terrainY:nt.y,heading:t.startHeading,curvature:0,grade:-et,cliffSide:lt((Mt-tt)/11,-1,1),bridgeFactor:Xt(2.8,5,B-nt.y),tunnelFactor:0,portalDist:-999,uFactor:nt.uFactor})}k.reverse(),o.push(...k)}const l=this.tectonic.sampleFast(t.startX,t.startZ),u=Math.cos(t.startHeading),h=Math.sin(t.startHeading),p=lt((this.tectonic.sampleHeight(t.startX-u*24,t.startZ-h*24)-this.tectonic.sampleHeight(t.startX+u*24,t.startZ+h*24))/11,-1,1);o.push({s:0,x:t.startX,y:t.startY,z:t.startZ,terrainY:l.y,heading:t.startHeading,curvature:0,grade:lt(t.startGrade,-.052,.052),cliffSide:p,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:l.uFactor});const f=t.branchSide==="right"?-1:1,g=t.branchSide==="root"?0:12,x=t.startHeading+t.initialTurnBias,m=10,d=[];let M=1850+this.rng()*950;for(;M<t.targetLength-1100;)d.push(M),M+=3500+this.rng()*1400;let y=t.startHeading,v=this.rng()*Math.PI*2,C=0;for(let k=1;k<=i;k++){const U=o[o.length-1],B=k*Ge;U.terrainY-U.y>9.5?C++:C=0;const O=this.windingNoise.fbm(U.x*72e-5+3.7,U.z*72e-5-8.1,2),et=Xt(-.32,.34,O),q=Nt(.024,.056,et),F=Nt(.0028,.0072,et);let G=U.curvature,st=U.heading;if(k<=g){const ae=k/g,wt=Nt(t.startHeading,x,Xt(0,1,ae)),Dt=lt(es(wt-U.heading)/22,-.022,.022);G=lt(U.curvature+lt(Dt-U.curvature,-.0024,.0024),-.022,.022),st=U.heading+(U.curvature+G)*.5*Ge}else if(k>i-m)G=Nt(U.curvature,0,.34),st=U.heading+(U.curvature+G)*.5*Ge;else{if(k%2===1||k===g+1){let Dt=!1;for(let Ot=0;Ot<d.length;Ot++){const Ut=d[Ot];if(B>=Ut&&B<=Ut+135){Dt=!0;break}}const Gt=Nt(.011,.028,et);v+=Gt*(Ge*2);const Zt=Math.sin(v)*Nt(.45,1.32,et)+this.windingNoise.sample(B*.0048,t.id*7.3)*Nt(.28,.65,et),Lt=U.x-t.startX,se=U.z-t.startZ,oe=Lt*a+se*c,me=lt(-oe/1350,-.48,.48),K=t.corridorHeading+me+Zt,kt=C>40;let gt=U.heading,yt=1/0;for(let Ot=-5;Ot<=5;Ot++){const Ut=Ot*.24,Jt=U.heading+Ut,be=Math.sin(Jt),Pe=Math.cos(Jt),ve=Math.abs(es(Jt-t.corridorHeading));if(ve>2.02)continue;const Xe=U.x+be*30,je=U.z-Pe*30,Kn=U.x+be*72,jn=U.z-Pe*72,qe=this.tectonic.sampleFast(Xe,je),Qe=this.tectonic.sampleFast(Kn,jn),ci=Qe.valleyFloorY+Nt(115,78,Qe.uFactor)+Qe.alpineGrassFactor*55,Qn=kt?9.5:Dt?.45:6.2,On=Math.max(0,qe.y-(U.y+3.4))*Qn,hi=Math.max(0,Qe.y-(U.y+7.2))*(Qn*.52),Mn=Math.max(0,U.y-2.6-qe.y),yn=Math.max(0,U.y-4.8-Qe.y),ui=Mn*11.5+Mn*Mn*.45,Vt=yn*5.8+yn*yn*.16,Kt=Math.abs(qe.y-U.y)*(Dt&&!kt?.32:2.15),ie=Math.abs(Qe.y-Nt(U.y,ci,.18))*.85,ne=qe.streamMask*260+Qe.streamMask*140+qe.waterfallMask*220+qe.alluvialFloorMask*160,ce=Pe,Yt=be,T=this.tectonic.sampleHeight(Xe-ce*18,je-Yt*18),I=this.tectonic.sampleHeight(Xe+ce*18,je+Yt*18),Z=Math.abs(T-I),Q=(T-I)*f>3?-22:0,Y=Math.max(T,I)>qe.y+3.5?-34:28,at=(Z>5.5?-28:Z<1.8?22:0)+Q+Y,_t=Math.abs(es(Jt-K)),Tt=Math.max(0,ve-.72)**2*85+ve*ve*14+_t*_t*Nt(36,78,et),Et=!kt&&Dt&&Qe.y-U.y>11&&Qe.y-U.y<42?-75:0,At=k>20?this.sampleRoadRepulsion(Kn,jn,t.startJunctionId):0,mt=Ut*Ut*Nt(30,8,et),ut=On+hi+ui+Vt+Kt+ie+ne+at+Tt+Et+At+mt;ut<yt&&(yt=ut,gt=Jt)}y=gt}const ae=es(y-U.heading),wt=lt(ae/Nt(26,14.5,et),-q,q);G=lt(U.curvature+lt(wt-U.curvature,-F,F),-q,q),st=U.heading+(U.curvature+G)*.5*Ge}const it=(U.heading+st)*.5,nt=U.x+Math.sin(it)*Ge,St=U.z-Math.cos(it)*Ge,Mt=this.tectonic.sampleFast(nt,St),tt=Mt.y,Pt=Math.cos(st),Ct=Math.sin(st),D=this.tectonic.sampleHeight(nt-Pt*24,St-Ct*24),$t=this.tectonic.sampleHeight(nt+Pt*24,St+Ct*24),dt=lt((D-$t)/11,-1,1),ft=Nt(U.cliffSide,dt,.14),$=this.tectonic.sampleHeight(nt+Math.sin(st)*26,St-Math.cos(st)*26),xt=this.tectonic.sampleHeight(nt+Math.sin(st)*56,St-Math.cos(st)*56),ot=Xt(i-16,i,k),P=Nt(tt*.68+$*.24+xt*.08+.35,tt+.35,ot*.8),b=lt((P-U.y)/56,-.052,.052),J=lt(U.grade+lt(b-U.grade,-.0042,.0042),-.052,.052),ht=U.y+J*Ge,ct=lt(Math.min(ht,tt+4.8),90,820),j=ct-tt,bt=k>10&&k<i-10?Xt(2.8,4.6,j):0,Bt=Nt(U.bridgeFactor,bt,.28);o.push({s:B,x:nt,y:ct,z:St,terrainY:tt,heading:st,curvature:G,grade:J,cliffSide:ft,bridgeFactor:Bt,tunnelFactor:0,portalDist:-999,uFactor:Mt.uFactor})}const S=t.backLeadNodes+(t.branchSide==="root"?1:2),R=o.length-3;if(R-S>6){const k=new Float64Array(o.length),U=new Float64Array(o.length),B=new Float64Array(o.length);for(let O=0;O<2;O++){for(let et=S;et<=R;et++){const q=o[et-1],F=o[et],G=o[et+1];k[et]=q.x*.2+F.x*.6+G.x*.2,U[et]=q.y*.24+F.y*.52+G.y*.24,B[et]=q.z*.2+F.z*.6+G.z*.2}for(let et=S;et<=R;et++)o[et].x=k[et],o[et].y=U[et],o[et].z=B[et]}}for(let k=S;k<=R;k++){const U=o[k],B=this.tectonic.sampleHeight(U.x,U.z);U.terrainY=B,U.y>B+5&&(U.y=B+5)}const A=.052*Ge;for(let k=0;k<22;k++){for(let U=S;U<=R;U++)o[U].y>o[U-1].y+A&&(o[U].y=o[U-1].y+A);for(let U=R;U>=S;U--)o[U].y>o[U+1].y+A&&(o[U].y=o[U+1].y+A)}if(R-S>6){const k=new Float64Array(o.length);for(let U=0;U<8;U++){for(let B=S;B<=R;B++)k[B]=Math.min(o[B].terrainY+5.2,o[B-1].y*.25+o[B].y*.5+o[B+1].y*.25);for(let B=S;B<=R;B++)o[B].y=k[B]}}for(let k=1;k<o.length-1;k++){const U=o[k-1],B=o[k],O=o[k+1],et=O.x-U.x,q=O.y-U.y,F=O.z-U.z,G=Math.hypot(et,F)||1;B.heading=Math.atan2(et,-F),B.grade=lt(q/G,-.062,.062),B.terrainY=this.tectonic.sampleHeight(B.x,B.z);const st=k-t.backLeadNodes,it=st<10||st>i-10;B.bridgeFactor=it?0:Xt(2.9,4.7,B.y-B.terrainY)}const w=o[o.length-1],_=o[o.length-2];w.heading=Math.atan2(w.x-_.x,-(w.z-_.z)),w.grade=lt((w.y-_.y)/(Math.hypot(w.x-_.x,w.z-_.z)||1),-.062,.062),w.terrainY=this.tectonic.sampleHeight(w.x,w.z),w.bridgeFactor=0;for(let k=1;k<o.length-1;k++){const U=o[k-1],B=o[k],O=o[k+1],et=es(O.heading-U.heading),q=Math.hypot(O.x-U.x,O.z-U.z)||Ge*2;B.curvature=lt(et/q,-.056,.056)}const E=t.backLeadNodes+45,N=o.length-36;let z=-1,X=0,V=-999;for(let k=E;k<=N;k++){const U=o[k],B=U.terrainY-U.y;if(B>=13.5&&k>V+225)z<0?(z=k,X=B):B>X&&(X=B);else if(z>=0){const O=k-1;if(O-z>=13&&X>=19){const q=o[z].s,F=o[O].s,G=this.nextTunnelId++,st=Sc[(G-1)%Sc.length];r.push({id:G,edgeId:t.id,name:st,sEnter:q,sExit:F,length:F-q}),V=O;for(let it=Math.max(t.backLeadNodes+6,z-6);it<=Math.min(o.length-8,O+6);it++){const nt=o[it];if(it>=z&&it<=O)nt.tunnelFactor=1,nt.bridgeFactor=0,nt.portalDist=Math.min(nt.s-q,F-nt.s);else if(nt.tunnelFactor<.5){const Mt=-Math.min(Math.abs(nt.s-q),Math.abs(F-nt.s));Mt>nt.portalDist&&(nt.portalDist=Mt)}}}z=-1,X=0}}for(let k=0;k<2;k++)for(let U=t.backLeadNodes+2;U<o.length-2;U++)o[U].tunnelFactor>.5||(o[U].bridgeFactor=o[U-1].bridgeFactor*.25+o[U].bridgeFactor*.5+o[U+1].bridgeFactor*.25);const H=this.nextJunctionId++,rt={id:H,name:t.destinationName,x:w.x,y:w.y,z:w.z,inHeading:w.heading,corridorHeading:t.corridorHeading,grade:w.grade,altitudeMeters:Tn+w.y,parentEdgeId:t.id,leftEdgeId:null,rightEdgeId:null,expanded:!1,depth:t.depth+1};return this.junctions.set(H,rt),new sv({id:t.id,route:t.route,destinationName:t.destinationName,startJunctionId:t.startJunctionId,endJunctionId:H,branchSide:t.branchSide,corridorHeading:t.corridorHeading,nodes:o,startOffsetNodes:t.backLeadNodes,tunnels:r})}getSegmentsForTileBounds(t,e,n,i,o=64){const r=[],a=t-o,c=e+o,l=n-o,u=i+o;for(const h of this.edges.values()){if(h.maxX<a||h.minX>c||h.maxZ<l||h.minZ>u)continue;const p=h.nodes;for(let f=0;f<p.length-1;f++){const g=p[f],x=p[f+1],m=Math.min(g.x,x.x);if(Math.max(g.x,x.x)<a||m>c)continue;const M=Math.min(g.z,x.z);if(Math.max(g.z,x.z)<l||M>u)continue;const v=(g.s+x.s)*.5;r.push({x0:g.x,y0:g.y,z0:g.z,x1:x.x,y1:x.y,z1:x.z,isBridge0:g.bridgeFactor,isBridge1:x.bridgeFactor,isTunnel0:g.tunnelFactor,isTunnel1:x.tunnelFactor,portalDist0:g.portalDist,portalDist1:x.portalDist,halfWidth:h.getHalfWidthAt(v)})}}return r}getTunnelPortalsForTileBounds(t,e,n,i,o=68){const r=[],a=t-o,c=e+o,l=n-o,u=i+o;for(const h of this.edges.values())if(h.tunnels.length!==0&&!(h.maxX<a||h.minX>c||h.maxZ<l||h.minZ>u))for(const p of h.tunnels){const f=h.sample(p.sEnter);if(f.position.x>=a&&f.position.x<=c&&f.position.z>=l&&f.position.z<=u){const x=Math.hypot(f.tangent.x,f.tangent.z)||1,m=f.tangent.x/x,d=f.tangent.z/x;r.push({x:f.position.x,y:f.position.y,z:f.position.z,dirX:m,dirZ:d,rightX:-d,rightZ:m,halfWidth:f.halfWidth,tunnelLength:p.length})}const g=h.sample(p.sExit);if(g.position.x>=a&&g.position.x<=c&&g.position.z>=l&&g.position.z<=u){const x=Math.hypot(g.tangent.x,g.tangent.z)||1,m=-g.tangent.x/x,d=-g.tangent.z/x;r.push({x:g.position.x,y:g.position.y,z:g.position.z,dirX:m,dirZ:d,rightX:-d,rightZ:m,halfWidth:g.halfWidth,tunnelLength:p.length})}}return r}findNavigationPlan(t,e){const n=this.edges.get(t),i=this.junctions.get(e);if(!n||!i)return null;if(n.endJunctionId===e)return{targetJunctionId:e,targetName:i.name,edgeIds:new Set([t]),turnsByJunction:new Map};const o=[{edgeId:t,parent:null,viaJunctionId:null,turn:null}],r=new Set([t]);for(;o.length>0;){const a=o.shift(),c=this.edges.get(a.edgeId);if(!c)continue;if(c.endJunctionId===e){const u=new Set,h=new Map;let p=a;for(;p;)u.add(p.edgeId),p.viaJunctionId!==null&&p.turn!==null&&h.set(p.viaJunctionId,p.turn),p=p.parent;return{targetJunctionId:e,targetName:i.name,edgeIds:u,turnsByJunction:h}}const l=this.junctions.get(c.endJunctionId);!l||!l.expanded||(l.leftEdgeId!==null&&!r.has(l.leftEdgeId)&&(r.add(l.leftEdgeId),o.push({edgeId:l.leftEdgeId,parent:a,viaJunctionId:l.id,turn:"left"})),l.rightEdgeId!==null&&!r.has(l.rightEdgeId)&&(r.add(l.rightEdgeId),o.push({edgeId:l.rightEdgeId,parent:a,viaJunctionId:l.id,turn:"right"})))}return null}getUpcomingFork(t,e,n,i=240){const o=this.getEdge(t),r=o.length-e;if(r<-5||r>i)return null;const a=this.junctions.get(o.endJunctionId);if(!a||(a.expanded||this.expandJunction(a.id),a.leftEdgeId===null||a.rightEdgeId===null))return null;const c=this.edges.get(a.leftEdgeId),l=this.edges.get(a.rightEdgeId);return{junctionId:a.id,junctionName:a.name,distanceMeters:Math.max(0,r),leftEdgeId:c.id,leftRouteCode:c.route.code,leftDestName:c.destinationName,rightEdgeId:l.id,rightRouteCode:l.route.code,rightDestName:l.destinationName,selectedBranch:n}}sampleAhead(t,e,n,i,o){let r=this.getEdge(t),a=e+n,c=0;for(;a>r.length&&c<3;){const l=this.junctions.get(r.endJunctionId);if(!l)break;l.expanded||this.expandJunction(l.id);const u=i==="left"?l.leftEdgeId:l.rightEdgeId;if(u===null)break;a-=r.length,r=this.getEdge(u),c++}return r.sample(a,o)}getUpcomingCurve(t,e,n,i=240,o=20){const r=this.sample(t,e),a=Math.cos(r.heading),c=Math.sin(r.heading),l=[],u=this.sample(t,e);for(let h=0;h<o;h++){const p=h/(o-1)*i;this.sampleAhead(t,e,p,n,u);const f=u.position.x-r.position.x,g=u.position.z-r.position.z,x=f*a+g*c,m=f*c-g*a;l.push({x:lt(x/115,-1,1),y:lt(m/i,0,1)})}return l}}function Lo(s,t,e,n,i,o,r){return .5*(2*t+(-s+e)*i+(2*s-5*t+4*e-n)*o+(-s+3*t-3*e+n)*r)}function Gr(s,t,e,n,i,o){return .5*(-s+e+2*(2*s-5*t+4*e-n)*i+3*(-s+3*t-3*e+n)*o)}const bc={coupe:{maxSpeedMs:138/3.6,accel:10.5,brakeDecel:20,drag:.0032,steerRate:2.15,maxBodyRoll:.075,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02,halfLength:2.3,driftYawBonus:1.48,driftSlipMax:.58},moto:{maxSpeedMs:146/3.6,accel:12.6,brakeDecel:22,drag:.0029,steerRate:2.48,maxBodyRoll:.46,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62,halfLength:1.2,driftYawBonus:1.56,driftSlipMax:.52},coach:{maxSpeedMs:106/3.6,accel:6.8,brakeDecel:14.5,drag:.0039,steerRate:1.65,maxBodyRoll:.095,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28,halfLength:4.8,driftYawBonus:1.38,driftSlipMax:.44}};class ov{state;spec;speedHistory=[];manualSteerHold=0;overtakingActive=!1;overtakeTargetId=-1;grazeCooldown=0;constructor(t,e){this.spec=bc[e];const n=t.sample(t.rootEdgeId,0);this.state={edgeId:t.rootEdgeId,roadS:0,selectedBranch:Math.random()<.5?"left":"right",lateralOffset:qn,headingOffset:0,speedMs:62/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new L,quaternion:new Cn,travelQuaternion:new Cn,forward:new L(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:62,throttleApplied:.35,brakingApplied:!1,isDrifting:!1,driftDir:0,driftSlipAngle:0,driftDuration:0,driftIntensity:0,driftTier:0,nitroCharge:0,nitroCount:0,nitroTimer:0,miniBoostTimer:0,cwwBoostActive:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=bc[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs+22)}teleportTo(t,e,n){const i=t.getEdge(e);this.state.edgeId=i.id,this.state.roadS=lt(n,i.minS,Math.max(0,i.length-12)),this.state.lateralOffset=qn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.speedMs=Math.max(this.state.speedMs,56/3.6),this.overtakingActive=!1,this.overtakeTargetId=-1,this.syncWorldPose(t)}resetToRoad(t,e=!1){this.state.lateralOffset=qn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.nitroTimer=0,this.state.miniBoostTimer=0,this.state.cwwBoostActive=!1,this.overtakingActive=!1,this.overtakeTargetId=-1,e?(this.state.edgeId=t.rootEdgeId,this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=62/3.6,this.state.nitroCount=0,this.state.nitroCharge=0,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,42/3.6),this.syncWorldPose(t)}update(t,e,n,i,o,r,a){const c=Math.min(t,.05),l=this.state,u=this.spec;let h=!1,p=null,f=!1,g=!1,x=null,m=!1;this.grazeCooldown=Math.max(0,this.grazeCooldown-c);const d=e.getEdge(l.edgeId),M=d.endJunctionId,y=d.length-l.roadS;if(r){const tt=r.turnsByJunction.get(M);tt&&(l.selectedBranch=tt)}i&&Math.abs(n.steer)>.15?(this.manualSteerHold+=c,this.manualSteerHold>.16&&(h=!0,i=!1,this.manualSteerHold=0,this.overtakingActive=!1)):this.manualSteerHold=0;const v=d.sample(l.roadS);l.nitroTimer=0,l.miniBoostTimer=0,l.cwwBoostActive=!1,l.isDrifting=!1,l.driftDir=0,l.driftSlipAngle=0,l.driftDuration=0,l.driftIntensity=0,l.driftTier=0;let C=0,S=n.throttle,R=n.brake;if(i){l.isDrifting=!1,l.driftDir=0,l.driftDuration=0,l.driftTier=0;const tt=e.sampleAhead(l.edgeId,l.roadS,14,l.selectedBranch),Pt=e.sampleAhead(l.edgeId,l.roadS,30,l.selectedBranch),Ct=e.sampleAhead(l.edgeId,l.roadS,62,l.selectedBranch),D=Math.max(Math.abs(v.curvature),Math.abs(tt.curvature),Math.abs(Pt.curvature),Math.abs(Ct.curvature)*.85),$t=lt(128/(1+D*48),32,u.maxSpeedMs*3.6);let dt=Math.min(o,$t,u.maxSpeedMs*3.6)/3.6,ft=qn+lt(Pt.curvature*10,-.24,.24);const $=a?a.findLeadVehicle(l.edgeId,l.roadS,54):null;if(this.overtakingActive){const ct=a&&D<.018&&y>100&&v.tunnelFactor<.1&&a.isLeftLaneClearForOvertake(l.edgeId,l.roadS,16,130);let j=!1;if(a){for(const zt of a.getAgents())if(zt.id===this.overtakeTargetId&&zt.edgeId===l.edgeId){l.roadS<zt.roadS+zt.halfLength+12&&(j=!0);break}}!ct||!j?(this.overtakingActive=!1,this.overtakeTargetId=-1):ft=-qn*.92}else if($&&$.gapMeters<48)if(a&&$.gapMeters<34&&$.agent.speedMs<dt-2.2&&D<.012&&y>180&&v.tunnelFactor<.1&&a.isLeftLaneClearForOvertake(l.edgeId,l.roadS,24,165))this.overtakingActive=!0,this.overtakeTargetId=$.agent.id,ft=-qn*.92;else{const j=u.halfLength+16;if($.gapMeters<j)dt=Math.min(dt,Math.max(0,$.agent.speedMs-3.5));else{const zt=lt(($.gapMeters-j)/28,0,1);dt=Math.min(dt,Nt($.agent.speedMs,dt,zt))}}const xt=!this.overtakingActive&&y<55?(l.selectedBranch==="left"?-1.45:.65)*(1-y/55):0,P=ft+xt-l.lateralOffset,J=lt(P*.11,-.32,.32)-l.headingOffset,ht=(v.curvature*.65+tt.curvature*.35)*21;if(C=lt(J*2.2+ht,-1,1),n.throttle>.05)S=n.throttle,R=0;else if(n.brake>.05)S=0,R=n.brake;else{const ct=dt-l.speedMs;ct>.35?(S=lt(ct*.26,0,.85),R=0):ct<-.5?(S=0,R=lt(-ct*.18,0,.72)):(S=.08,R=0)}}else C=n.steer;const A=1-Math.exp(-(i?8.5:11)*c);l.steerAngle=Nt(l.steerAngle,C,A);const w=l.speedMs,_=u.maxSpeedMs,E=S,N=lt(l.speedMs/_,0,1.1),z=E*u.accel*(1-.5*N*N),X=-9.81*v.grade*.32,V=-u.drag*l.speedMs*Math.abs(l.speedMs)-.14*Math.sign(l.speedMs),H=n.handbrake?u.brakeDecel*.72:0,rt=R*u.brakeDecel+H;let k=z+X+V;l.speedMs>.05?(k-=rt,l.speedMs=Math.max(0,l.speedMs+k*c)):R>.2&&!i?l.speedMs=lt(l.speedMs-R*5.2*c,-8,_):l.speedMs=Math.max(0,l.speedMs+Math.max(0,z)*c),l.speedMs=lt(l.speedMs,-8,_);const U=Math.abs(l.speedMs),B=lt(U/5.5,0,1)*(1-.28*lt(N,0,1)),O=l.steerAngle*u.steerRate*B*Math.sign(l.speedMs||1),et=l.speedMs*Math.cos(l.headingOffset)*c,q=l.speedMs*Math.sin(l.headingOffset)*c;if(l.roadS+=et,l.lateralOffset+=q,l.headingOffset+=(O-v.curvature*l.speedMs)*c,l.headingOffset=lt(l.headingOffset,-.88,.88),!i&&!l.isDrifting&&Math.abs(n.steer)<.05&&U>4&&(l.headingOffset*=Math.exp(-1.15*c)),l.roadS>=d.length){const tt=e.getJunction(d.endJunctionId);if(tt){tt.expanded||e.expandJunction(tt.id),r&&r.targetJunctionId===tt.id&&(f=!0);let Pt=l.selectedBranch;i||(Pt=l.lateralOffset+l.headingOffset*6.5<.15?"left":"right");const Ct=Pt==="left"?tt.leftEdgeId:tt.rightEdgeId;if(Ct!==null){const D=l.roadS-d.length;l.edgeId=Ct,l.roadS=D,this.overtakingActive=!1,this.overtakeTargetId=-1,l.selectedBranch=Math.random()<.5?"left":"right",l.lateralOffset=lt(l.lateralOffset,-2.5,2.5),p=e.getEdge(Ct)}else l.roadS=d.length}}else if(l.roadS<d.minS)if(d.startJunctionId!==null){const tt=e.getJunction(d.startJunctionId);if(tt&&tt.parentEdgeId!==null){const Pt=e.getEdge(tt.parentEdgeId);l.edgeId=Pt.id,l.roadS=Math.max(Pt.minS,Pt.length+(l.roadS-d.minS))}else l.roadS=d.minS}else l.roadS=d.minS;const G=e.sample(l.edgeId,l.roadS).halfWidth-u.halfWidth+.25;if(l.lateralOffset>G?(l.lateralOffset=G,l.headingOffset>0&&(l.headingOffset*=.2),l.speedMs*=Math.max(.9,1-.35*c)):l.lateralOffset<-G&&(l.lateralOffset=-G,l.headingOffset<0&&(l.headingOffset*=.2),l.speedMs*=Math.max(.9,1-.35*c)),this.syncWorldPose(e),a&&this.grazeCooldown<=0){const tt=a.checkPlayerGraze(l.position,l.roadSample.right,u.halfWidth,u.halfLength);tt&&tt.hit&&(g=!0,this.grazeCooldown=.65,l.lateralOffset=lt(l.lateralOffset+tt.pushLatSign*.95,-G,G),l.headingOffset=lt(l.headingOffset+tt.pushLatSign*.08,-.5,.5),l.speedMs=tt.sameDir?Math.min(l.speedMs*.78,tt.otherSpeedMs):Math.max(5,l.speedMs*.64),this.syncWorldPose(e))}const st=(l.speedMs-w)/c,it=l.speedMs*O,nt=lt(st*.004,-.045,.048),St=u.isLeaningMoto?lt(-it*.038,-u.maxBodyRoll,u.maxBodyRoll):lt(it*.01,-u.maxBodyRoll,u.maxBodyRoll),Mt=1-Math.exp(-8.5*c);for(l.bodyPitch=Nt(l.bodyPitch,nt,Mt),l.bodyRoll=Nt(l.bodyRoll,St,Mt),l.wheelSpin+=l.speedMs/u.wheelRadius*c,l.odometerMeters+=Math.abs(et),l.throttleApplied=E,l.brakingApplied=R>.12||n.handbrake,this.speedHistory.push({s:l.odometerMeters,speedMs:l.speedMs});this.speedHistory.length>2&&l.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let tt=0;const Pt=Math.max(1,Math.floor(this.speedHistory.length/40));let Ct=0;for(let D=0;D<this.speedHistory.length;D+=Pt)tt+=this.speedHistory[D].speedMs,Ct++;l.avg5kmKmh=tt/Math.max(1,Ct)*3.6}return{disengagedAutosteer:h,enteredEdge:p,arrivedAtTarget:f,collidedWithTraffic:g,triggeredBoost:x,bankedNitroCanister:m}}syncWorldPose(t){const e=this.state,n=t.sample(e.edgeId,e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=Math.atan(n.grade),o=n.heading+e.headingOffset,r=new pn(i,-o,n.bankAngle,"YXZ");e.travelQuaternion.setFromEuler(r);const a=o+e.driftSlipAngle,c=new pn(i,-a,n.bankAngle,"YXZ");e.quaternion.setFromEuler(c),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}function rv(){const s={uTime:{value:0},uZenith:{value:new W("#1f5fc2")},uMidSky:{value:new W("#64a2e3")},uHorizon:{value:new W("#bedaf0")},uSunDir:{value:new L(.3,.5,-.8)},uSunColor:{value:new W("#fff5df")},uCloudTint:{value:new W("#ffffff")},uCloudCover:{value:.45},uRainFactor:{value:0},uFogFactor:{value:0},uStarOpacity:{value:0}};return{material:new an({side:rn,depthWrite:!1,fog:!1,uniforms:s,vertexShader:`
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
      uniform float uStarOpacity;

      varying vec3 vDir;

      ${Nn}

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

        float overcast = clamp(uRainFactor * 0.92 + uFogFactor * 0.78, 0.0, 1.0);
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
    `}),uniforms:s}}const Ph={dawn:6,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},xi=[{hour:0,zenith:new W("#04070f"),midSky:new W("#0b1322"),horizon:new W("#182334"),sunColor:new W("#8eb0d8"),fogColor:new W("#101926"),cloudTop:new W("#303d52"),cloudShadow:new W("#131b28"),hemiSky:new W("#2a3e5e"),hemiGround:new W("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new W("#263245")},{hour:5.1,zenith:new W("#111d36"),midSky:new W("#2c3c5c"),horizon:new W("#9c6b64"),sunColor:new W("#ffaa70"),fogColor:new W("#4a4c62"),cloudTop:new W("#b58d82"),cloudShadow:new W("#363e54"),hemiSky:new W("#5a6a8c"),hemiGround:new W("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new W("#d89c7f")},{hour:6,zenith:new W("#215294"),midSky:new W("#649cd2"),horizon:new W("#ecc69e"),sunColor:new W("#ffd8a2"),fogColor:new W("#b6cde0"),cloudTop:new W("#fff2de"),cloudShadow:new W("#6680a2"),hemiSky:new W("#8bb8e6"),hemiGround:new W("#1e2c22"),sunIntensity:3.75,hemiIntensity:.72,exposure:1.02,sunElevationDeg:14.5,sunAzimuthDeg:64,starOpacity:0,skyCloudTint:new W("#ffe8ca")},{hour:9.2,zenith:new W("#1f5cb4"),midSky:new W("#66a0dc"),horizon:new W("#c2ddf0"),sunColor:new W("#fff2d8"),fogColor:new W("#a6c8e0"),cloudTop:new W("#fafaf7"),cloudShadow:new W("#7490ac"),hemiSky:new W("#8ec0ea"),hemiGround:new W("#223020"),sunIntensity:3.55,hemiIntensity:.8,exposure:1,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new W("#ffffff")},{hour:12.6,zenith:new W("#1b58bc"),midSky:new W("#5c9cde"),horizon:new W("#bedaf0"),sunColor:new W("#fff8eb"),fogColor:new W("#a2c4df"),cloudTop:new W("#fcfcfa"),cloudShadow:new W("#7692ae"),hemiSky:new W("#92c2ec"),hemiGround:new W("#253420"),sunIntensity:3.45,hemiIntensity:.86,exposure:.98,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new W("#ffffff")},{hour:17.85,zenith:new W("#26345c"),midSky:new W("#845a66"),horizon:new W("#f48c58"),sunColor:new W("#ff9652"),fogColor:new W("#c8866c"),cloudTop:new W("#ffc296"),cloudShadow:new W("#484460"),hemiSky:new W("#9ea2c4"),hemiGround:new W("#262220"),sunIntensity:3.6,hemiIntensity:.66,exposure:1.04,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new W("#ffaa7e")},{hour:18.65,zenith:new W("#232542"),midSky:new W("#4c476b"),horizon:new W("#8c718c"),sunColor:new W("#b69cc8"),fogColor:new W("#5a5272"),cloudTop:new W("#887c9b"),cloudShadow:new W("#322f4a"),hemiSky:new W("#6a628a"),hemiGround:new W("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new W("#997f9c")},{hour:22.5,zenith:new W("#050812"),midSky:new W("#0c1424"),horizon:new W("#192536"),sunColor:new W("#90b2da"),fogColor:new W("#111a28"),cloudTop:new W("#324056"),cloudShadow:new W("#141c29"),hemiSky:new W("#2d4264"),hemiGround:new W("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new W("#283549")},{hour:24,zenith:new W("#04070f"),midSky:new W("#0b1322"),horizon:new W("#182334"),sunColor:new W("#8eb0d8"),fogColor:new W("#101926"),cloudTop:new W("#303d52"),cloudShadow:new W("#131b28"),hemiSky:new W("#2a3e5e"),hemiGround:new W("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new W("#263245")}];class av{skyMesh;sunLight;hemiLight;fog;skyMaterial;skyUniforms;out={sunDir:new L(.4,.6,-.6),sunColor:new W("#fff4df"),skyColor:new W("#9bc5ee"),groundBounceColor:new W("#425236"),cloudTopColor:new W,cloudShadowColor:new W,horizonFogColor:new W,fogDensity:55e-5,mistBaseY:420,mistBandStrength:.45,cloudBandIntensity:.65,nightFactor:0,fogFactor:0,rainFactor:0,autoHeadlightsNeeded:!1};curFogWeight=0;curRainWeight=0;curCloudSeaWeight=1;cZenith=new W;cMid=new W;cHorizon=new W;cSun=new W;cFog=new W;cSkyCloud=new W;cHemiSky=new W;cHemiGround=new W;cTaiwanRainSky=new W("#30404c");cTaiwanRainMist=new W("#4d606c");cTaiwanFogMist=new W("#6a7e8a");cNightFog=new W("#0e1622");constructor(t,e){const n=new Pi(9500,44,26),{material:i,uniforms:o}=rv();this.skyMaterial=i,this.skyUniforms=o,this.skyMesh=new vt(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new lf(16770748,3.6),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=310;const r=92;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-35e-5,this.sunLight.shadow.normalBias=.048,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new nf(10208750,5069371,.95),t.add(this.hemiLight),this.fog=new Ya(11127523,55e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,o,r){const a=(n%24+24)%24;let c=xi[0],l=xi[1];for(let B=0;B<xi.length-1;B++)if(a>=xi[B].hour&&a<=xi[B+1].hour){c=xi[B],l=xi[B+1];break}const u=Math.max(.001,l.hour-c.hour),h=Xt(0,1,(a-c.hour)/u),p=1-Math.exp(-2.2*Math.min(t,.1));this.curFogWeight=Nt(this.curFogWeight,i==="fog"?1:0,p),this.curRainWeight=Nt(this.curRainWeight,i==="rain"?1:0,p),this.curCloudSeaWeight=Nt(this.curCloudSeaWeight,i==="cloudsea"?1:0,p),this.cZenith.copy(c.zenith).lerp(l.zenith,h),this.cMid.copy(c.midSky).lerp(l.midSky,h),this.cHorizon.copy(c.horizon).lerp(l.horizon,h),this.cSun.copy(c.sunColor).lerp(l.sunColor,h),this.cFog.copy(c.fogColor).lerp(l.fogColor,h),this.cSkyCloud.copy(c.skyCloudTint).lerp(l.skyCloudTint,h),this.cHemiSky.copy(c.hemiSky).lerp(l.hemiSky,h),this.cHemiGround.copy(c.hemiGround).lerp(l.hemiGround,h),this.out.cloudTopColor.copy(c.cloudTop).lerp(l.cloudTop,h),this.out.cloudShadowColor.copy(c.cloudShadow).lerp(l.cloudShadow,h);const f=ks.degToRad(Nt(c.sunElevationDeg,l.sunElevationDeg,h)),g=ks.degToRad(Nt(c.sunAzimuthDeg,l.sunAzimuthDeg,h)),x=Nt(c.starOpacity,l.starOpacity,h),m=lt(Xt(8,-8,ks.radToDeg(f)),0,1),d=this.curRainWeight,M=this.curFogWeight,y=lt(M*.8+d*.92,0,.96),v=this.cTaiwanRainSky.clone().lerp(this.cNightFog,m*.88),C=this.cTaiwanRainMist.clone().lerp(this.cNightFog,m*.88),S=this.cTaiwanFogMist.clone().lerp(this.cNightFog,m*.88),R=C.clone().lerp(S,M/Math.max(.001,M+d));this.cZenith.lerp(v,y*.9),this.cMid.lerp(R,y*.86),this.cHorizon.lerp(R,y*.92),this.cFog.lerp(R,y*.94),this.cHemiSky.lerp(R,y*.78),this.out.cloudTopColor.lerp(R.clone().multiplyScalar(1.04),y*.85),this.out.cloudShadowColor.lerp(v.clone().multiplyScalar(.78),y*.85);const A=f>-.05?Math.max(.08,f):.62;this.out.sunDir.set(Math.sin(g)*Math.cos(A),Math.sin(A),-Math.cos(g)*Math.cos(A)).normalize(),this.skyMesh.position.copy(o);const w=this.skyUniforms;w.uTime.value=e,w.uZenith.value.copy(this.cZenith),w.uMidSky.value.copy(this.cMid),w.uHorizon.value.copy(this.cHorizon),w.uSunDir.value.set(Math.sin(g)*Math.cos(f),Math.sin(f),-Math.cos(g)*Math.cos(f)),w.uSunColor.value.copy(this.cSun),w.uCloudTint.value.copy(this.cSkyCloud),w.uCloudCover.value=lt(.32+this.curCloudSeaWeight*.28+M*.55+d*.65,.22,.98),w.uRainFactor.value=d,w.uFogFactor.value=M,w.uStarOpacity.value=x*(1-y*.9);const _=1-d*.72-M*.62;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=Nt(c.sunIntensity,l.sunIntensity,h)*Math.max(.2,_);const E=184/Math.max(512,this.sunLight.shadow.mapSize.width),N=Math.max(.25,E*2),z=Math.round(o.x/N)*N,X=Math.round(o.y/N)*N,V=Math.round(o.z/N)*N;this.sunLight.target.position.set(z,X,V),this.sunLight.position.set(z+this.out.sunDir.x*165,X+this.out.sunDir.y*165,V+this.out.sunDir.z*165),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=Nt(c.hemiIntensity,l.hemiIntensity,h)*(1+d*.55+M*.42);const H=17e-5+this.curCloudSeaWeight*25e-5+d*.00198+M*.00505+m*38e-5;this.fog.color.copy(this.cFog),this.fog.density=H;const rt=o.y-Nt(175,-24,lt(d*.85+M*1,0,1))-this.curCloudSeaWeight*46,k=lt(.06+this.curCloudSeaWeight*.56+d*.72+M*.92,.04,1),U=lt(.12+this.curCloudSeaWeight*.78+d*.72+M*.74,.1,1);return r.toneMappingExposure=Nt(c.exposure,l.exposure,h)*(1-d*.14-M*.08),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.groundBounceColor.copy(this.cHemiGround),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=H,this.out.mistBaseY=rt,this.out.mistBandStrength=k,this.out.cloudBandIntensity=U,this.out.nightFactor=m,this.out.fogFactor=M,this.out.rainFactor=d,this.out.autoHeadlightsNeeded=m>.44||M>.42||d>.44,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function lv(s){return{firBoughAlpha:Tc(s,4201,{baseR:32,baseG:54,baseB:28,tipR:58,tipG:82,tipB:42,needleLen:19,count:820}),cypressScaleAlpha:Tc(s,1091,{baseR:30,baseG:50,baseB:26,tipR:54,tipG:78,tipB:38,needleLen:15,count:900}),pineNeedleTuftAlpha:cv(s,2137),broadleafCanopyAlpha:Ds(s,7731,{dark:[28,46,20],mid:[54,78,34],light:[86,106,48],leafW:7.5,leafH:15.5,count:820,accentProb:0}),mapleLeafAlpha:Ds(s,3307,{dark:[36,46,22],mid:[68,72,34],light:[106,82,46],leafW:8,leafH:14.5,count:780,accentProb:.24,accentCol:[118,66,42]}),beechGoldenLeafAlpha:Ds(s,4423,{dark:[38,52,22],mid:[74,88,38],light:[114,114,52],leafW:7.2,leafH:15,count:800,accentProb:.18,accentCol:[122,114,54]}),rhododendronBloomAlpha:Ds(s,5519,{dark:[24,42,20],mid:[44,68,30],light:[72,94,44],leafW:6.8,leafH:15.2,count:880,accentProb:.035,accentCol:[198,194,184],accentRadius:3.5}),fernFrondAlpha:hv(s,6103),giantAroidLeafAlpha:uv(s,8821),yushanCaneMatAlpha:Ec(s,6683,!1),miscanthusPlumeAlpha:Ec(s,9183,!0),alpineWildflowerAlpha:Ds(s,7919,{dark:[32,50,22],mid:[58,82,36],light:[92,110,50],leafW:6.2,leafH:13.5,count:760,accentProb:.025,accentCol:[204,204,188],accentRadius:2.8})}}function xs(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ds(s,t,e){const o=document.createElement("canvas");o.width=256,o.height=256;const r=o.getContext("2d");r.clearRect(0,0,256,256),r.scale(.5,.5);const a=xs(t),c=[{x:256,y:258,rx:148,ry:138},{x:162,y:274,rx:108,ry:98},{x:350,y:268,rx:108,ry:100},{x:214,y:162,rx:104,ry:94},{x:304,y:170,rx:102,ry:92},{x:256,y:344,rx:118,ry:88}];r.strokeStyle="rgba(42, 34, 24, 0.85)",r.lineWidth=5,r.lineCap="round",r.beginPath(),r.moveTo(256,468),r.lineTo(256,175),r.moveTo(256,330),r.lineTo(155,250),r.moveTo(256,315),r.lineTo(356,242),r.stroke();const l=[{frac:.34,col:e.dark,radScale:.82,sizeScale:1.15},{frac:.42,col:e.mid,radScale:.96,sizeScale:1},{frac:.24,col:e.light,radScale:1.04,sizeScale:.88}];for(let u=0;u<l.length;u++){const h=l[u],p=Math.round(e.count*h.frac);for(let f=0;f<p;f++){const g=c[Math.floor(a()*c.length)],x=a()*Math.PI*2,m=Math.pow(a(),.58)*h.radScale,d=g.x+Math.cos(x)*g.rx*m,M=g.y+Math.sin(x)*g.ry*m;if(d<16||d>496||M<16||M>496)continue;const y=.84+a()*.32,v=1.08-M/512*.22,C=u===2&&e.accentCol&&a()<e.accentProb;if(C&&e.accentRadius&&e.accentCol){r.fillStyle=`rgb(${e.accentCol[0]},${e.accentCol[1]},${e.accentCol[2]})`,r.beginPath(),r.arc(d,M,e.accentRadius*(.75+a()*.5),0,Math.PI*2),r.fill();continue}const S=C&&e.accentCol?e.accentCol:h.col,R=Math.min(255,Math.round(S[0]*y*v)),A=Math.min(255,Math.round(S[1]*y*v)),w=Math.min(255,Math.round(S[2]*y*v)),_=e.leafW*h.sizeScale*(.7+a()*.65),E=e.leafH*h.sizeScale*(.72+a()*.62),N=Math.atan2(M-280,d-256)+(a()-.5)*1.5;r.save(),r.translate(d,M),r.rotate(N),r.fillStyle=`rgb(${R},${A},${w})`,r.beginPath(),r.moveTo(0,-E*.55),r.quadraticCurveTo(_*.85,-E*.06,0,E*.55),r.quadraticCurveTo(-_*.85,-E*.06,0,-E*.55),r.fill(),r.restore()}}return s(new Ce(o),!0,!1)}function Tc(s,t,e){const o=document.createElement("canvas");o.width=256,o.height=256;const r=o.getContext("2d");r.clearRect(0,0,256,256),r.scale(.5,.5);const a=xs(t),c=[{x:256,y:260,rx:152,ry:122},{x:165,y:280,rx:108,ry:88},{x:348,y:276,rx:108,ry:88},{x:256,y:174,rx:112,ry:86},{x:256,y:340,rx:116,ry:78}];for(let l=0;l<e.count;l++){const u=c[Math.floor(a()*c.length)],h=a()*Math.PI*2,p=Math.pow(a(),.56),f=u.x+Math.cos(h)*u.rx*p,g=u.y+Math.sin(h)*u.ry*p;if(f<20||f>492||g<20||g>492)continue;const x=l/e.count,m=1.08-g/512*.24,d=(.72+x*.42)*m*(.86+a()*.28),M=Math.min(255,Math.round((e.baseR+(e.tipR-e.baseR)*x)*d)),y=Math.min(255,Math.round((e.baseG+(e.tipG-e.baseG)*x)*d)),v=Math.min(255,Math.round((e.baseB+(e.tipB-e.baseB)*x)*d)),C=Math.atan2(g-270,f-256)+(a()-.5)*.9;r.strokeStyle=`rgb(${M},${y},${v})`,r.lineWidth=2.6+a()*1.6,r.lineCap="round";for(let S=-1;S<=1;S++){const R=C+S*.45,A=e.needleLen*(.72+a()*.55);r.beginPath(),r.moveTo(f,g),r.lineTo(f+Math.cos(R)*A,g+Math.sin(R)*A),r.stroke()}}return s(new Ce(o),!0,!1)}function cv(s,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const o=xs(t),r=[{x:256,y:245,r:108},{x:164,y:274,r:88},{x:348,y:268,r:90},{x:215,y:176,r:84},{x:302,y:184,r:82},{x:256,y:325,r:84}];for(let a=0;a<r.length;a++){const c=r[a];for(let l=0;l<95;l++){const u=l/95*Math.PI*2+(o()-.5)*.22,h=o()*c.r*.35,p=c.r*(.48+o()*.52),f=c.x+Math.cos(u)*h,g=c.y+Math.sin(u)*h,x=(.7+l/95*.35)*(.85+o()*.3);i.strokeStyle=`rgb(${Math.round(38*x)},${Math.round(62*x)},${Math.round(30*x)})`,i.lineWidth=2+o()*1.4,i.lineCap="round",i.beginPath(),i.moveTo(f,g),i.lineTo(f+Math.cos(u)*p,g+Math.sin(u)*p),i.stroke()}}return s(new Ce(n),!0,!1)}function hv(s,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const o=xs(t);for(let r=0;r<7;r++){const a=(r/6-.5)*2.15+(o()-.5)*.16,c=290+(1-Math.abs(a)*.32)*135,l=256+a*18,u=492,h=l+Math.sin(a)*c,p=u-Math.cos(a*.72)*c,f=(l+h)*.5+a*22,g=(u+p)*.5-38,x=.74+r%3*.14;i.strokeStyle=`rgb(${Math.round(44*x)},${Math.round(68*x)},${Math.round(28*x)})`,i.lineWidth=3.2,i.beginPath(),i.moveTo(l,u),i.quadraticCurveTo(f,g,h,p),i.stroke();const m=18;for(let d=2;d<m;d++){const M=d/(m-1),y=1-M,v=y*y*l+2*y*M*f+M*M*h,C=y*y*u+2*y*M*g+M*M*p,S=2*y*(f-l)+2*M*(h-f),R=2*y*(g-u)+2*M*(p-g),A=Math.atan2(R,S),w=(1-Math.pow(M,1.35))*56*Math.sin(Math.min(1,M*2.4)*Math.PI*.5)+7;for(const _ of[-1,1]){const E=A+_*1.15,N=Math.round((42+M*22)*x),z=Math.round((70+M*28)*x),X=Math.round((28+M*14)*x);i.fillStyle=`rgb(${N},${z},${X})`,i.save(),i.translate(v,C),i.rotate(E),i.beginPath(),i.ellipse(w*.45,0,w*.5,4.8*(1-M*.4),0,0,Math.PI*2),i.fill(),i.restore()}}}return s(new Ce(n),!0,!1)}function uv(s,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const o=xs(t);for(let r=0;r<32;r++){const a=(o()-.5)*1.9,c=120+o()*215,l=256+Math.sin(a)*c*.85,u=468-Math.cos(a*.7)*c,h=a*.85+(o()-.5)*.5,p=22+o()*18,f=44+o()*32,g=.62+r/32*.45,x=Math.round((34+o()*14)*g),m=Math.round((58+o()*22)*g),d=Math.round((26+o()*10)*g);i.strokeStyle=`rgb(${Math.round(x*.8)},${Math.round(m*.8)},${Math.round(d*.8)})`,i.lineWidth=3.5,i.beginPath(),i.moveTo(256+(o()-.5)*35,504),i.quadraticCurveTo((256+l)*.5,(504+u)*.5,l,u),i.stroke(),i.save(),i.translate(l,u),i.rotate(h),i.fillStyle=`rgb(${x},${m},${d})`,i.beginPath(),i.moveTo(0,-f*.55),i.quadraticCurveTo(p*.9,-f*.05,0,f*.55),i.quadraticCurveTo(-p*.9,-f*.05,0,-f*.55),i.fill(),i.restore()}return s(new Ce(n),!0,!1)}function Ec(s,t,e){const i=document.createElement("canvas");i.width=256,i.height=256;const o=i.getContext("2d");o.clearRect(0,0,256,256),o.scale(.5,.5);const r=xs(t),a=e?125:155;for(let c=0;c<a;c++){const l=256+(r()-.5)*260,u=(r()-.5)*240,h=165+r()*255,p=2.6+r()*3.4,f=.72+r()*.42,g=o.createLinearGradient(l,508,l+u,508-h);g.addColorStop(0,`rgb(${Math.round(36*f)},${Math.round(54*f)},${Math.round(24*f)})`),g.addColorStop(.6,e?`rgb(${Math.round(78*f)},${Math.round(92*f)},${Math.round(48*f)})`:`rgb(${Math.round(62*f)},${Math.round(86*f)},${Math.round(38*f)})`),g.addColorStop(1,e?`rgb(${Math.round(138*f)},${Math.round(136*f)},${Math.round(102*f)})`:`rgb(${Math.round(94*f)},${Math.round(108*f)},${Math.round(56*f)})`),o.strokeStyle=g,o.lineWidth=p,o.lineCap="round",o.beginPath(),o.moveTo(l,510),o.quadraticCurveTo(l+u*.36,510-h*.66,l+u,510-h),o.stroke()}if(e){const c=[{bx:195,tx:148,ty:112},{bx:248,tx:238,ty:68},{bx:294,tx:332,ty:94},{bx:336,tx:386,ty:132}];for(const l of c){o.strokeStyle="#7b7c54",o.lineWidth=2.6,o.beginPath(),o.moveTo(l.bx,508),o.quadraticCurveTo((l.bx+l.tx)*.5,290,l.tx,l.ty+66),o.stroke();for(let u=0;u<30;u++){const h=(r()-.5)*1.1,p=38+r()*54,f=l.ty+64-r()*24,g=l.tx+Math.sin(h)*p,x=f-Math.cos(h)*p*.85,m=Math.round(168+r()*44);o.strokeStyle=`rgba(${m}, ${Math.round(m*.96)}, ${Math.round(m*.84)}, ${.46+r()*.36})`,o.lineWidth=1.5+r()*1.6,o.beginPath(),o.moveTo(l.tx,f),o.quadraticCurveTo(l.tx+Math.sin(h)*p*.5,f-p*.55,g,x),o.stroke()}}}return s(new Ce(i),!0,!1)}function dv(s){const t=[],e=new Map,n=new Map,i=new Map,o=new Map,r=new Map,a=($,xt=!0,ot=!1)=>($.colorSpace=xt?Je:Ln,$.anisotropy=Math.min(16,s),ot&&($.wrapS=bi,$.wrapT=bi),$.needsUpdate=!0,t.push($),$),{roadColor:c,roadRoughness:l,roadBump:u}=fv(a),h=pv(a),p=Mv(a),f=yv(a),g=gv(a),x=xv(a),m=Ac(a,1),d=Ac(a,-1),M=Sv(a),y=Tv(a),v=Cv(a),C=Ev(a),S=Av(a),{firBoughAlpha:R,cypressScaleAlpha:A,pineNeedleTuftAlpha:w,broadleafCanopyAlpha:_,mapleLeafAlpha:E,beechGoldenLeafAlpha:N,rhododendronBloomAlpha:z,fernFrondAlpha:X,giantAroidLeafAlpha:V,yushanCaneMatAlpha:H,miscanthusPlumeAlpha:rt,alpineWildflowerAlpha:k}=lv(a),U=new ef,B="/mountain/",O=($,xt)=>{const ot=U.load(`${B}assets/textures/${$}`);return ot.colorSpace=xt?Je:Ln,ot.wrapS=bi,ot.wrapT=bi,ot.anisotropy=Math.min(16,s),ot.generateMipmaps=!0,ot.minFilter=ri,ot.magFilter=En,t.push(ot),ot},et=$=>({diff:O(`${$}_diff.jpg`,!0),nor:O(`${$}_nor.jpg`,!1),rough:O(`${$}_rough.jpg`,!1)}),q=et("cliff_rock"),F=et("pale_scree"),G=et("forest_moss"),st=et("alpine_grass"),it=et("cypress_bark"),nt=et("hinoki_bark"),St=et("pine_bark"),Mt=et("hardwood_bark"),tt=et("asphalt"),Pt=et("concrete_moss");return{roadColor:c,roadRoughness:l,roadBump:u,roadStencil14A:h,terrainDetail:p,retainingWall:f,tunnelLiner:g,tunnelClearanceSign:x,chevronRight:m,chevronLeft:d,goreChevron:M,cloudPuff:y,mistWispAlpha:v,lightGlow:C,headlightBeam:S,firBoughAlpha:R,cypressScaleAlpha:A,pineNeedleTuftAlpha:w,broadleafCanopyAlpha:_,mapleLeafAlpha:E,beechGoldenLeafAlpha:N,rhododendronBloomAlpha:z,fernFrondAlpha:X,giantAroidLeafAlpha:V,yushanCaneMatAlpha:H,miscanthusPlumeAlpha:rt,alpineWildflowerAlpha:k,pbrCliffRock:q,pbrPaleScree:F,pbrForestMoss:G,pbrAlpineGrass:st,pbrCypressBark:it,pbrHinokiBark:nt,pbrPineBark:St,pbrHardwoodBark:Mt,pbrAsphalt:tt,pbrConcreteMoss:Pt,getKmSignTexture:($,xt="台14甲")=>{const ot=`${xt}:${$}`,P=e.get(ot);if(P)return P;const b=_v(a,$,xt);return e.set(ot,b),b},getAltitudeSignTexture:$=>{const xt=n.get($);if(xt)return xt;const ot=bv(a,$);return n.set($,ot),ot},getBridgePlaqueTexture:$=>{const xt=i.get($);if(xt)return xt;const ot=mv(a,$);return i.set($,ot),ot},getTunnelPlaqueTexture:($,xt)=>{const ot=`${$}:${Math.round(xt)}`,P=o.get(ot);if(P)return P;const b=vv(a,$,Math.round(xt));return o.set(ot,b),b},getForkGantryTexture:($,xt,ot,P,b)=>{const J=`${$}|${xt}|${ot}|${P}|${b}`,ht=r.get(J);if(ht)return ht;const ct=wv(a,$,xt,ot,P,b);return r.set(J,ct),ct},dispose:()=>{for(const $ of t)$.dispose()}}}function fv(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=512;const r=o.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const c=a.getContext("2d");i.fillStyle="#6c7278",i.fillRect(0,0,512,512),r.fillStyle="#c8c8c8",r.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);const l=i.createLinearGradient(0,0,26,0);l.addColorStop(0,"rgba(98, 92, 82, 0.55)"),l.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=l,i.fillRect(0,0,26,512);const u=i.createLinearGradient(512,0,486,0);u.addColorStop(0,"rgba(98, 92, 82, 0.55)"),u.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=u,i.fillRect(486,0,26,512);const h=d=>{const M=i.createLinearGradient(d-42,0,d+42,0);M.addColorStop(0,"rgba(20, 22, 26, 0)"),M.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),M.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=M,i.fillRect(d-42,0,84,512);const y=r.createLinearGradient(d-38,0,d+38,0);y.addColorStop(0,"rgba(155, 155, 155, 0)"),y.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),y.addColorStop(1,"rgba(155, 155, 155, 0)"),r.fillStyle=y,r.fillRect(d-38,0,76,512)};h(512*.22),h(512*.36),h(512*.64),h(512*.78);let p=1337;const f=()=>(p=p*1664525+1013904223>>>0,p/4294967296),g=i.getImageData(0,0,512,512),x=c.getImageData(0,0,512,512),m=r.getImageData(0,0,512,512);for(let d=0;d<g.data.length;d+=4){const M=(f()-.5)*28,y=(f()-.5)*14;g.data[d]=Math.min(255,Math.max(0,g.data[d]+M)),g.data[d+1]=Math.min(255,Math.max(0,g.data[d+1]+M)),g.data[d+2]=Math.min(255,Math.max(0,g.data[d+2]+M));const v=Math.min(255,Math.max(0,128+M*2.1+y));x.data[d]=v,x.data[d+1]=v,x.data[d+2]=v;const C=Math.min(255,Math.max(95,m.data[d]+M*.9));m.data[d]=C,m.data[d+1]=C,m.data[d+2]=C}i.putImageData(g,0,0),c.putImageData(x,0,0),r.putImageData(m,0,0),i.fillStyle="rgba(232, 235, 232, 0.9)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let d=0;d<6;d++){i.beginPath();let M=f()*512,y=f()*512;i.moveTo(M,y);for(let v=0;v<5;v++)M+=(f()-.5)*48,y+=f()*32,i.lineTo(M,y);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let d=0;d<240;d++){const M=f()<.5?245+f()*22:f()<.5?24+f()*8:480+f()*8,y=f()*512;i.fillRect(M,y,1+f()*2,1+f()*3)}return r.fillStyle="rgba(130, 130, 130, 0.6)",r.fillRect(24,0,8,512),r.fillRect(480,0,8,512),r.fillRect(512*.5-11,0,7,512),r.fillRect(512*.5+4,0,7,512),{roadColor:s(new Ce(n),!0,!0),roadRoughness:s(new Ce(o),!1,!0),roadBump:s(new Ce(a),!1,!0)}}function pv(s){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let o=0;o<n.length;o++)e.save(),e.translate(128,i[o]),e.scale(1,1.48),e.font=n[o]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[o],0,0),e.fillText(n[o],0,0),e.restore();return e.restore(),s(new Ce(t),!0,!1)}function mv(s,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),s(new Ce(e),!0,!1)}function gv(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const o=i.createLinearGradient(0,0,0,512);o.addColorStop(0,"rgba(20, 22, 24, 0)"),o.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),o.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=o,i.fillRect(0,0,512,512);let r=9187;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let l=0;l<160;l++){const u=a()*512,h=a()*512,p=8+a()*26;i.fillStyle=l%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(u,h,p,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let l=0;l<512;l+=128)i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke();const c=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,c),i.fillRect(0,512-c,512,c),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let l=0;l<512;l+=32)i.beginPath(),i.moveTo(l,0),i.lineTo(l,c),i.moveTo(l,512-c),i.lineTo(l,512),i.stroke();for(let l=26;l<c;l+=26)i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.moveTo(0,512-l),i.lineTo(512,512-l),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,c-7,512,7),i.fillRect(0,512-c,512,7),s(new Ce(n),!0,!0)}function vv(s,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),s(new Ce(n),!0,!1)}function xv(s){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),s(new Ce(t),!0,!1)}function Mv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let o=4201;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<256;c++)for(let l=0;l<256;l++){const u=(c*256+l)*4,h=Math.sin(c/256*Math.PI*16+Math.sin(l/256*Math.PI*4)*1.4)*20,p=(r()-.5)*44,f=Math.min(255,Math.max(0,128+h+p));i.data[u]=f,i.data[u+1]=f,i.data[u+2]=f,i.data[u+3]=255}n.putImageData(i,0,0);const a=s(new Ce(e),!1,!0);return a.repeat.set(8,8),a}function yv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let o=0;o<42;o++){const r=o*59%256,a=o*83%256,c=18+o%24;n.fillStyle=o%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(r,a,c,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[o,r]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(o,r,5.5,0,Math.PI*2),n.fill();const i=s(new Ce(e),!0,!0);return i.repeat.set(2,1),i}function Ac(s,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),s(new Ce(e),!0,!1)}function _v(s,t,e="台14甲"){const n=document.createElement("canvas");n.width=256,n.height=384;const i=n.getContext("2d");i.fillStyle="#eef1ee",i.fillRect(0,0,256,384),i.strokeStyle="#1d6b45",i.lineWidth=14,i.strokeRect(10,10,236,364);const o=e.startsWith("投");i.fillStyle=o?"#2a7b4f":"#1b5da3",i.beginPath(),i.moveTo(56,44),i.lineTo(200,44),i.lineTo(212,74),i.quadraticCurveTo(212,165,128,196),i.quadraticCurveTo(44,165,44,74),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=5,i.stroke();const r=e.slice(0,1),a=e.slice(1).replace("線","");return i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 32px "Noto Sans TC", sans-serif',i.fillText(r,128,86),i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(a,128,142),i.fillStyle="#1a2024",i.font='700 78px "Barlow Semi Condensed", sans-serif',i.fillText(`${t}K`,128,286),i.fillStyle="#4e5b61",i.font='600 24px "Noto Sans TC", sans-serif',i.fillText("中央山脈公路",128,342),s(new Ce(n),!0,!1)}function Sv(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#f2b818",e.fillRect(0,0,256,256),e.strokeStyle="#181a1c",e.lineWidth=10,e.strokeRect(8,8,240,240),e.fillStyle="#16181a";for(let n=32;n<240;n+=64)e.beginPath(),e.moveTo(128,n),e.lineTo(232,n+54),e.lineTo(232,n+82),e.lineTo(128,n+28),e.lineTo(24,n+82),e.lineTo(24,n+54),e.closePath(),e.fill();return s(new Ce(t),!0,!1)}function wv(s,t,e,n,i,o){const c=document.createElement("canvas");c.width=1024,c.height=288;const l=c.getContext("2d");l.fillStyle="#146441",l.fillRect(0,0,1024,288),l.strokeStyle="#f2f6f3",l.lineWidth=10,l.strokeRect(10,10,1004,268),l.fillStyle="rgba(255, 255, 255, 0.42)",l.fillRect(1024*.5-2,74,4,190),l.fillStyle="rgba(10, 38, 24, 0.48)",l.fillRect(15,15,994,56),l.fillStyle="#f7d874",l.textAlign="center",l.textBaseline="middle",l.font='700 32px "Noto Sans TC", sans-serif',l.fillText(`前方岔路 · ${t}`,1024*.5,44);const u=(h,p,f,g)=>{l.fillStyle=f.startsWith("投")?"#26784b":"#1b5da3",l.strokeStyle="#ffffff",l.lineWidth=4,l.beginPath(),l.roundRect(h-196,102,136,62,14),l.fill(),l.stroke(),l.fillStyle="#ffffff",l.textAlign="center",l.textBaseline="middle",l.font='700 34px "Noto Sans TC", sans-serif',l.fillText(f,h-128,135),l.textAlign="left",l.font='700 52px "Noto Sans TC", sans-serif',l.fillText(g,h-42,136),l.fillStyle="#ffffff",l.textAlign="center",l.font='700 56px "Noto Sans TC", sans-serif',l.fillText(p,h,224)};return u(1024*.25,"↖ 左線",e,n),u(1024*.75,"右線 ↗",i,o),s(new Ce(c),!0,!1)}function bv(s,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),s(new Ce(e),!0,!1)}function Tv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const o of i){const r=n.createRadialGradient(o.x,o.y,o.r*.1,o.x,o.y,o.r);r.addColorStop(0,`rgba(255, 255, 255, ${o.a})`),r.addColorStop(.55,`rgba(250, 252, 255, ${o.a*.55})`),r.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}return s(new Ce(e),!0,!1)}function Ev(s){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),s(new Ce(e),!0,!1)}function Av(s){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),o=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return o.addColorStop(0,"rgba(255, 248, 228, 0.95)"),o.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),o.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),o.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=o,i.fillRect(0,0,256,512),i.restore(),s(new Ce(n),!0,!1)}function Cv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);let i=8821;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let r=0;r<22;r++){const a=o()*Math.PI*2,c=o()*58,l=128+Math.cos(a)*c*1.25,u=128+Math.sin(a)*c*.68,h=34+o()*56,p=.09+o()*.14,f=n.createRadialGradient(l,u,h*.08,l,u,h);f.addColorStop(0,`rgba(242, 248, 252, ${p})`),f.addColorStop(.5,`rgba(226, 236, 244, ${p*.48})`),f.addColorStop(1,"rgba(220, 232, 240, 0)"),n.fillStyle=f,n.fillRect(0,0,256,256)}return s(new Ce(e),!0,!1)}const Cc=["#e8ecef","#48525c","#1f364d","#8c2c2c","#2a4a3a","#a89f91","#22262b"];function Rv(s,t,e){const n=new he,i=new he;n.add(i);const o=[],r=[],a=[],c=A=>(o.push(A),A),l=A=>(r.push(A),A),u=l(new Ht({color:"#1b1e21",roughness:.88,metalness:.08})),h=l(new Ht({color:"#b4bcc2",roughness:.35,metalness:.72})),p=l(new Ht({color:"#18242c",roughness:.14,metalness:.75})),f=l(new Ht({color:"#24292e",roughness:.7,metalness:.25})),g=l(new Ht({color:"#fff8e8",emissive:"#ffebb8",emissiveIntensity:.35,roughness:.18})),x=l(new Ht({color:"#6b1212",emissive:"#ff1f1f",emissiveIntensity:.25,roughness:.28})),m=l(new Yo({map:e.lightGlow,color:"#fff2cc",transparent:!0,opacity:0,depthWrite:!1,blending:rs})),d=l(new Yo({map:e.lightGlow,color:"#ff2b2b",transparent:!0,opacity:0,depthWrite:!1,blending:rs})),M=(A,w,_,E,N)=>{const z=new he;z.position.set(A,w,_);const X=c(new Se(E,E,N,12));X.rotateZ(Math.PI*.5);const V=new vt(X,u),H=c(new Se(E*.54,E*.54,N+.02,8));H.rotateZ(Math.PI*.5);const rt=new vt(H,h);z.add(V,rt),n.add(z),a.push(z)},y=(A,w,_,E,N,z,X)=>{const V=c(new Ft(z,X,.08)),H=c(new Ft(z*1.15,X*.9,.08));for(const rt of[-1,1]){const k=new vt(V,g);k.position.set(rt*A,w,_),i.add(k);const U=new Ls(m);U.position.set(rt*A,w,_-.14),U.scale.set(1.5,1.5,1),i.add(U);const B=new vt(H,x);B.position.set(rt*A,E,N),i.add(B);const O=new Ls(d);O.position.set(rt*A,E,N+.14),O.scale.set(1,1,1),i.add(O)}};let v=.95,C=2.25,S=.34;if(s==="truck"){v=.88,C=2.15,S=.32;const A=l(new Ht({color:"#1b64c4",roughness:.34,metalness:.32})),w=l(new Ht({color:"#2c5ca0",roughness:.48,metalness:.42})),_=l(new Ht({color:"#d67e28",roughness:.78})),E=l(new Ht({color:"#78a852",roughness:.86})),N=l(new Ht({color:"#2b5848",roughness:.82})),z=new vt(c(new Ft(1.62,1.38,1.35)),A);z.position.set(0,1.02,-1.25),z.castShadow=!0,i.add(z);const X=new vt(c(new Ft(1.48,.56,.08)),p);X.position.set(0,1.34,-1.91),X.rotation.x=.14,i.add(X);for(const k of[-1,1]){const U=new vt(c(new Ft(.06,.46,.78)),p);U.position.set(k*.8,1.34,-1.28),i.add(U)}const V=new vt(c(new Ft(1.68,.22,2.55)),f);V.position.set(0,.66,.68),i.add(V);const H=new vt(c(new Ft(1.68,.42,2.52)),w);H.position.set(0,.92,.68),H.castShadow=!0,i.add(H);const rt=new vt(c(new Ft(1.58,1.05,.08)),f);if(rt.position.set(0,1.48,-.52),i.add(rt),t%2===0)for(let k=0;k<2;k++)for(let U=-1;U<=1;U+=2){const B=new vt(c(new Ft(.68,.52,.85)),_);B.position.set(U*.38,1.28,.12+k*1.02),i.add(B);const O=new vt(c(new tr(.28,0)),E);O.scale.set(1.15,.7,1.25),O.position.set(U*.38,1.56,.12+k*1.02),i.add(O)}else{const k=new vt(c(new Ft(1.52,.88,2.25)),N);k.position.set(0,1.42,.68),i.add(k)}M(-.76,S,-1.22,S,.22),M(.76,S,-1.22,S,.22),M(-.76,S,1.18,S,.24),M(.76,S,1.18,S,.24),y(.58,.72,-1.94,.66,1.96,.26,.16)}else if(s==="moto"){v=.5,C=1.15,S=.32;const A=l(new Ht({color:t%2===0?"#c93b2b":"#2c689c",roughness:.26,metalness:.58})),w=l(new Ht({color:"#242a30",roughness:.75})),_=l(new Ht({color:"#e8ecef",roughness:.22,metalness:.3})),E=new vt(c(new Ft(.46,.52,1.55)),A);E.position.set(0,.68,0),E.castShadow=!0,i.add(E);const N=new vt(c(new Ft(.44,.42,.48)),A);N.position.set(0,.92,-.64),N.rotation.x=.45,i.add(N);const z=new vt(c(new Ft(.46,.66,.34)),w);z.position.set(0,1.24,.08),z.rotation.x=-.35,i.add(z);const X=new vt(c(new Pi(.18,10,8)),_);X.position.set(0,1.62,-.06),i.add(X),M(0,S,-.74,S,.14),M(0,S,.72,S,.18);const V=new vt(c(new Ft(.24,.14,.08)),g);V.position.set(0,.88,-.9),i.add(V);const H=new Ls(m);H.position.set(0,.88,-1.04),H.scale.set(1.4,1.4,1),i.add(H);const rt=new vt(c(new Ft(.22,.1,.08)),x);rt.position.set(0,.84,.84),i.add(rt);const k=new Ls(d);k.position.set(0,.84,.94),k.scale.set(.85,.85,1),i.add(k)}else if(s==="bus"){v=1.22,C=4.55,S=.46;const A=l(new Ht({color:"#ecefed",roughness:.32,metalness:.25})),w=l(new Ht({color:t%2===0?"#1d6b52":"#d48224",roughness:.35,metalness:.35})),_=new vt(c(new Ft(2.38,1.32,8.8)),A);_.position.set(0,1.18,0),_.castShadow=!0,i.add(_);const E=new vt(c(new Ft(2.41,.32,8.82)),w);E.position.set(0,1.45,0),i.add(E);const N=new vt(c(new Ft(2.34,1.15,8.58)),p);N.position.set(0,2.38,0),i.add(N);const z=new vt(c(new Ft(2.34,.26,8.7)),A);z.position.set(0,3.04,0),i.add(z);const X=new vt(c(new Ft(1.5,.28,2.6)),A);X.position.set(0,3.24,-.4),i.add(X),M(-1.12,S,-2.85,S,.3),M(1.12,S,-2.85,S,.3),M(-1.12,S,2.65,S,.34),M(1.12,S,2.65,S,.34),y(.88,.88,-4.42,1.05,4.42,.34,.2)}else{v=.94,C=2.22,S=.34;const A=Cc[Math.abs(t)%Cc.length],w=l(new Ht({color:A,roughness:.26,metalness:.48})),_=new vt(c(new Ft(1.84,.64,4.35)),w);_.position.set(0,.66,0),_.castShadow=!0,i.add(_);const E=t%3===0,N=E?2.48:2.02,z=E?.62:.52,X=new vt(c(new Ft(1.58,z,N)),p);X.position.set(0,1+z*.42,E?.36:.16),i.add(X);const V=new vt(c(new Ft(1.54,.08,N-.12)),w);V.position.set(0,1+z*.92,E?.36:.16),i.add(V);const H=new vt(c(new Ft(1.86,.22,.2)),f);H.position.set(0,.42,-2.14),i.add(H),M(-.88,S,-1.32,S,.24),M(.88,S,-1.32,S,.24),M(-.88,S,1.32,S,.24),M(.88,S,1.32,S,.24),y(.68,.76,-2.18,.82,2.18,.34,.14)}return{kind:s,root:n,bodyGroup:i,wheels:a,halfWidth:v,halfLength:C,wheelRadius:S,setLights:(A,w,_)=>{g.emissiveIntensity=A?2.8+_*1.4:.28,m.opacity=A?.52+_*.38:0,x.emissiveIntensity=w?3.8:A?1.35:.22,d.opacity=w?.58+_*.26:A?.22+_*.24:0},dispose:()=>{for(const A of o)A.dispose();for(const A of r)A.dispose()}}}const Rc={off:0,light:6,medium:12,busy:20};class Pv{root=new he;textures;density;agents=[];nextAgentId=1;spawnCooldown=0;tmpSample={edgeId:0,s:0,position:new L,tangent:new L,right:new L,up:new L,heading:0,curvature:0,grade:0,altitudeMeters:2500,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0,halfWidth:3.7};tmpEuler=new pn(0,0,0,"YXZ");constructor(t,e="medium"){this.textures=t,this.density=e}setDensity(t){this.density=t;const e=Rc[t];for(;this.agents.length>e;){const n=this.agents.pop();this.root.remove(n.rig.root),n.rig.dispose()}}clearAll(){for(const t of this.agents)this.root.remove(t.rig.root),t.rig.dispose();this.agents=[]}getAgents(){return this.agents}pickVehicleProfile(t){const e=(t*2654435761>>>0)/4294967296;return e<.44?{kind:"sedan",speedKmh:52+t%16}:e<.72?{kind:"truck",speedKmh:40+t%12}:e<.88?{kind:"moto",speedKmh:58+t%16}:{kind:"bus",speedKmh:38+t%10}}spawnTrafficAgent(t,e,n,i,o){let a=t.getEdge(e).id,c;if(o){const x=i===1?75+Math.random()*340:120+Math.random()*380;c=n+x}else i===1?c=Math.random()<.82?n+230+Math.random()*190:n-(120+Math.random()*80):c=n+260+Math.random()*200;const l=t.getEdge(a);if(c>l.length-12){const x=t.getJunction(l.endJunctionId);if(x&&x.expanded){const m=Math.random()<.5?x.leftEdgeId:x.rightEdgeId;if(m!==null)c=Math.max(20,c-l.length),a=m;else return}else return}else if(c<l.minS+10)return;if(a===e&&Math.abs(c-n)<42)return;for(let x=0;x<this.agents.length;x++){const m=this.agents[x];if(m.edgeId===a&&m.direction===i&&Math.abs(m.roadS-c)<38)return}const u=this.nextAgentId++,h=this.pickVehicleProfile(u),p=Rv(h.kind,u,this.textures),f=h.speedKmh/3.6,g={id:u,kind:h.kind,edgeId:a,roadS:c,direction:i,lateralOffset:i===1?qn:-qn,baseSpeedMs:f,speedMs:f,wheelSpin:0,bodyRoll:0,braking:!1,position:new L,halfWidth:p.halfWidth,halfLength:p.halfLength,rig:p};this.syncAgentTransform(t,g,!1,0),this.root.add(p.root),this.agents.push(g)}update(t,e,n,i,o,r,a){const c=Math.min(t,.05),l=Rc[this.density];if(l!==0){if(this.spawnCooldown-=c,this.agents.length<l&&this.spawnCooldown<=0){const u=this.agents.length===0,h=u?Math.min(l,8):1;for(let p=0;p<h;p++){const f=(this.nextAgentId+p)%2===0?-1:1;this.spawnTrafficAgent(e,n,i,f,u)}this.spawnCooldown=.55}for(let u=this.agents.length-1;u>=0;u--){const h=this.agents[u],p=e.getEdge(h.edgeId);p.sample(h.roadS,this.tmpSample);const f=lt(h.roadS+h.direction*26,p.minS,p.length),g=Math.abs(p.sample(f).curvature),x=Math.max(Math.abs(this.tmpSample.curvature),g);let m=Math.min(h.baseSpeedMs,112/(1+x*46)/3.6);for(let S=0;S<this.agents.length;S++){if(u===S)continue;const R=this.agents[S];if(R.edgeId!==h.edgeId||R.direction!==h.direction)continue;const A=(R.roadS-h.roadS)*h.direction,w=h.halfLength+R.halfLength+16;if(A>0&&A<w+24){const _=Math.max(0,R.speedMs-(A<w?4.5:.8));_<m&&(m=_)}}if(h.edgeId===n&&h.direction===1){const S=i-h.roadS;S>0&&S<h.halfLength+24&&(m=Math.min(m,S<h.halfLength+12?2.5:10))}const d=h.speedMs,M=m>h.speedMs?4.2:9.5;h.speedMs=Nt(h.speedMs,m,1-Math.exp(-M*c)),h.braking=m<d-.8||(h.speedMs-d)/c<-1.4,h.roadS+=h.direction*h.speedMs*c,h.wheelSpin+=h.speedMs/h.rig.wheelRadius*c;const y=this.tmpSample.curvature*h.direction,v=h.kind==="moto"?lt(-y*h.speedMs*h.speedMs*.055,-.4,.4):lt(y*h.speedMs*h.speedMs*.012,-.075,.075);h.bodyRoll=Nt(h.bodyRoll,v,1-Math.exp(-6.5*c));let C=!1;if(h.direction===1&&h.roadS>=p.length){const S=e.getJunction(p.endJunctionId);if(S&&S.expanded){const R=(h.id%2===0?S.leftEdgeId:S.rightEdgeId)??S.leftEdgeId??S.rightEdgeId;R!==null?(h.roadS-=p.length,h.edgeId=R):C=!0}else C=!0}else if(h.direction===-1&&h.roadS<p.minS)if(p.startJunctionId!==null){const S=e.getJunction(p.startJunctionId);if(S&&S.parentEdgeId!==null){const R=e.getEdge(S.parentEdgeId);h.edgeId=R.id,h.roadS=R.length+(h.roadS-p.minS)}else C=!0}else C=!0;C||(this.syncAgentTransform(e,h,r,a),h.position.distanceToSquared(o)>540*540&&(C=!0)),C&&(this.root.remove(h.rig.root),h.rig.dispose(),this.agents.splice(u,1))}}}syncAgentTransform(t,e,n,i){const o=t.sample(e.edgeId,e.roadS,this.tmpSample);e.position.copy(o.position).addScaledVector(o.right,e.lateralOffset).addScaledVector(o.up,.05),e.rig.root.position.copy(e.position);const r=e.direction===1?o.heading:o.heading+Math.PI,a=Math.atan(o.grade*e.direction),c=o.bankAngle*e.direction;this.tmpEuler.set(a,-r,c,"YXZ"),e.rig.root.quaternion.setFromEuler(this.tmpEuler),e.rig.bodyGroup.rotation.z=e.bodyRoll;for(let u=0;u<e.rig.wheels.length;u++)e.rig.wheels[u].rotation.x=-e.wheelSpin;const l=o.tunnelFactor>.1||o.portalDist>-20&&o.portalDist<0;e.rig.setLights(n||l,e.braking,Math.max(i,l?.9:0))}findLeadVehicle(t,e,n=56){let i=null,o=n;for(let r=0;r<this.agents.length;r++){const a=this.agents[r];if(a.edgeId!==t||a.direction!==1)continue;const c=a.roadS-e-a.halfLength;c>-1.5&&c<o&&(o=c,i=a)}return i?{agent:i,gapMeters:Math.max(0,o)}:null}isLeftLaneClearForOvertake(t,e,n=24,i=155){for(let o=0;o<this.agents.length;o++){const r=this.agents[o];if(r.edgeId!==t)continue;const a=r.roadS-e;if(r.direction===-1&&a>-n&&a<i)return!1}return!0}checkPlayerGraze(t,e,n,i){for(let o=0;o<this.agents.length;o++){const r=this.agents[o],a=t.x-r.position.x,c=t.y-r.position.y,l=t.z-r.position.z;if(Math.abs(c)>3.5)continue;const u=a*a+l*l,h=Math.max(n+r.halfWidth,(i+r.halfLength)*.56);if(u<h*h)return{hit:!0,pushLatSign:a*e.x+l*e.z>=0?1:-1,otherSpeedMs:r.speedMs,sameDir:r.direction===1}}return null}dispose(){this.clearAll()}}function Pc(){const s={uTime:{value:0},uColor:{value:new W("#c8d8e2")},uShadowColor:{value:new W("#6a7e8e")},uSunDir:{value:new L(.4,.5,-.6)},uOpacity:{value:.45},uFogColor:{value:new W("#8ea4b4")},uFogDensity:{value:.0012}};return{material:new an({transparent:!0,depthWrite:!1,side:$e,uniforms:s,vertexShader:`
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

      ${Nn}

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
    `}),uniforms:s}}function Dv(){const s={uTime:{value:0},uWorldOffset:{value:new Rt},uSunDir:{value:new L(.4,.5,-.6)},uTopColor:{value:new W("#f7f4ee")},uShadowColor:{value:new W("#7f95ad")},uFogColor:{value:new W("#b6cce0")},uOpacity:{value:.9}};return{material:new an({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
      uniform float uTime;
      uniform vec2 uWorldOffset;
      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vDist;
      varying float vBillow;

      ${Nn}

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

      ${Nn}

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
    `}),uniforms:s}}class Lv{root=new he;tectonic;material;rings=[];innerClearRadius=520;constructor(t,e,n=580){this.tectonic=t,this.material=e,this.innerClearRadius=n,this.initRings()}setTectonicField(t){this.tectonic=t;for(const e of this.rings)e.snapX=Number.NaN,e.snapZ=Number.NaN}setInnerClearRadius(t){Math.abs(t-this.innerClearRadius)<10||(this.innerClearRadius=t,this.disposeRings(),this.initRings())}initRings(){const e=[{gridCells:88,cellSize:52,holeHalfCells:Math.max(8,Math.floor((this.innerClearRadius-75)/52)),overlapSinkMeters:3.4},{gridCells:88,cellSize:110,holeHalfCells:20,overlapSinkMeters:5.5},{gridCells:84,cellSize:206,holeHalfCells:22,overlapSinkMeters:9}];for(let n=0;n<e.length;n++){const i=e[n],o=this.createRing(i.gridCells,i.cellSize,i.holeHalfCells,i.overlapSinkMeters,n);this.rings.push(o),this.root.add(o.mesh)}}createRing(t,e,n,i,o){const r=t+1,a=r*r,c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Float32Array(a*3),h=new Float32Array(a*3),p=[],f=t/2,g=f-n,x=f+n;for(let M=0;M<t;M++){const y=M*r,v=(M+1)*r;for(let C=0;C<t;C++){if(C>=g&&C<x&&M>=g&&M<x)continue;const S=y+C,R=y+C+1,A=v+C,w=v+C+1;p.push(S,A,R,R,A,w)}}const m=new Ue;m.setAttribute("position",new ue(c,3)),m.setAttribute("normal",new ue(l,3)),m.setAttribute("aBiome",new ue(u,3)),m.setAttribute("aOcc",new ue(h,3)),m.setIndex(p);const d=new vt(m,this.material);return d.frustumCulled=!1,d.receiveShadow=!1,d.castShadow=!1,d.renderOrder=-o,{gridCells:t,cellSize:e,holeHalfCells:n,overlapSinkMeters:i,snapX:Number.NaN,snapZ:Number.NaN,mesh:d,geometry:m,positions:c,normals:l,biomeData:u,occData:h}}update(t,e=!1){for(let n=0;n<this.rings.length;n++){const i=this.rings[n],o=i.cellSize*2,r=Math.round(t.x/o)*o,a=Math.round(t.z/o)*o;if((r!==i.snapX||a!==i.snapZ)&&(this.rebuildRing(i,r,a),!e))return}}rebuildRing(t,e,n){t.snapX=e,t.snapZ=n;const i=t.gridCells+1,o=t.gridCells/2,r=o*t.cellSize,a=o-t.holeHalfCells,c=o+t.holeHalfCells,l=t.holeHalfCells*t.cellSize,u=t.positions,h=t.normals,p=t.biomeData,f=t.occData,g=new Float32Array(i*i);for(let m=0;m<i;m++){const d=n-r+m*t.cellSize,M=m*i,y=m>a&&m<c;for(let v=0;v<i;v++){const C=M+v,S=e-r+v*t.cellSize;if(v>a&&v<c&&y){u[C*3]=S,u[C*3+1]=-200,u[C*3+2]=d;continue}const A=this.tectonic.sampleFast(S,d);let w=A.y;const _=Math.max(Math.abs(S-e),Math.abs(d-n)),E=1-Xt(l,l+t.cellSize*2.5,_);w-=E*t.overlapSinkMeters,((v===a||v===c)&&m>=a&&m<=c||(m===a||m===c)&&v>=a&&v<=c)&&(w-=t.overlapSinkMeters*1.8),g[C]=w,u[C*3]=S,u[C*3+1]=w,u[C*3+2]=d;const z=Tn+A.y;p[C*3]=lt((z-2400)/580,0,1.2),p[C*3+1]=A.alpineGrassFactor,p[C*3+2]=A.screeMask}}const x=t.cellSize*2;for(let m=0;m<i;m++){const d=m*i,M=Math.max(0,m-1),y=Math.min(i-1,m+1);for(let v=0;v<i;v++){const C=d+v;if(v>a&&v<c&&m>a&&m<c){h[C*3]=0,h[C*3+1]=1,h[C*3+2]=0;continue}const S=Math.max(0,v-1),R=Math.min(i-1,v+1),A=S>a&&S<c&&m>a&&m<c?g[C]:g[d+S],w=R>a&&R<c&&m>a&&m<c?g[C]:g[d+R],_=v>a&&v<c&&M>a&&M<c?g[C]:g[M*i+v],E=v>a&&v<c&&y>a&&y<c?g[C]:g[y*i+v],N=(w-A)/x,z=(E-_)/x,X=1/Math.sqrt(N*N+1+z*z);h[C*3]=-N*X,h[C*3+1]=X,h[C*3+2]=-z*X;const V=g[C];let H=0,rt=0,k=0,U=0;for(let O=1;O<=6;O++){const et=O*t.cellSize;if(v+O<i&&!(v+O>a&&v+O<c&&m>a&&m<c)){const q=(g[d+v+O]-V)/et;q>H&&(H=q)}if(v-O>=0&&!(v-O>a&&v-O<c&&m>a&&m<c)){const q=(g[d+v-O]-V)/et;q>rt&&(rt=q)}if(m+O<i&&!(v>a&&v<c&&m+O>a&&m+O<c)){const q=(g[(m+O)*i+v]-V)/et;q>U&&(U=q)}if(m-O>=0&&!(v>a&&v<c&&m-O>a&&m-O<c)){const q=(g[(m-O)*i+v]-V)/et;q>k&&(k=q)}}const B=lt(1-(H+rt+k+U)*.22,.36,1);f[C*3]=B,f[C*3+1]=lt(H,0,1.8),f[C*3+2]=lt(rt,0,1.8)}}t.geometry.attributes.position.needsUpdate=!0,t.geometry.attributes.normal.needsUpdate=!0,t.geometry.attributes.aBiome.needsUpdate=!0,t.geometry.attributes.aOcc.needsUpdate=!0}disposeRings(){for(const t of this.rings)this.root.remove(t.mesh),t.geometry.dispose();this.rings=[]}dispose(){this.disposeRings()}}const Gs=80,Dc=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class Iv{key;edgeId;chunkIndex;sStart;sEnd;centerPos;group=new he;ownedGeometries=[];ownedMaterials=[];constructor(t,e,n,i){this.edgeId=t.id,this.chunkIndex=e,this.key=`${t.id}:${e}`,this.sStart=Math.max(t.minS,e*Gs),this.sEnd=Math.min(t.length,(e+1)*Gs);const o=t.sample((this.sStart+this.sEnd)*.5);this.centerPos=o.position.clone(),!(this.sEnd-this.sStart<1)&&(this.buildRoadRibbon(t,n),this.buildTunnels(t,n,i),this.buildBarriersAndBridges(t,n,i),this.buildTaiwanRoadProps(t,n,i))}getOpenIntervals(t,e=-1e9,n=.6){const i=Math.max(this.sStart,e);if(this.sEnd-i<1.2)return[];let o=[[i,this.sEnd]];for(const r of t.tunnels){const a=r.sEnter-n,c=r.sExit+n;if(c<=i||a>=this.sEnd)continue;const l=[];for(const[u,h]of o)c<=u||a>=h?l.push([u,h]):(u<a&&l.push([u,a]),c<h&&l.push([c,h]));o=l}return o.filter(([r,a])=>a-r>=1.4)}buildRoadRibbon(t,e){const n=this.sEnd-this.sStart,i=Math.max(6,Math.ceil(n/2)),o=4,r=(i+1)*o,a=new Float32Array(r*3),c=new Float32Array(r*2),l=[],u=t.sample(this.sStart);for(let f=0;f<=i;f++){const g=Nt(this.sStart,this.sEnd,f/i);t.sample(g,u);const x=g/16,m=u.halfWidth,d=m+.65,M=t.branchSide==="right"&&g<38?(1-g/38)*.015:0,y=[-d,-m,m,d],v=[-.26+M,.05+M,.05+M,-.26+M],C=[0,.03,.97,1];for(let S=0;S<o;S++){const R=f*o+S,A=y[S],w=v[S];a[R*3]=u.position.x+u.right.x*A+u.up.x*w,a[R*3+1]=u.position.y+u.right.y*A+u.up.y*w,a[R*3+2]=u.position.z+u.right.z*A+u.up.z*w,c[R*2]=C[S],c[R*2+1]=x}if(f<i){const S=f*o,R=(f+1)*o;for(let A=0;A<o-1;A++){const w=S+A,_=S+A+1,E=R+A,N=R+A+1;l.push(w,_,E,_,N,E)}}}const h=new Ue;h.setAttribute("position",new ue(a,3)),h.setAttribute("uv",new ue(c,2)),h.setIndex(l),h.computeVertexNormals(),this.ownedGeometries.push(h);const p=new vt(h,e.roadMaterial);if(p.receiveShadow=!0,this.group.add(p),t.route.code==="台14甲"&&this.chunkIndex>=0&&this.chunkIndex%2===0){const f=this.sStart+Math.min(28,n*.5);f>42&&f<t.length-30&&t.sample(f).tunnelFactor<.1&&this.placeRoadStencil14A(t,f,e)}}buildTunnels(t,e,n){const i=t.sample(this.sStart),o=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],r=12;for(let c=1;c<r;c++){const l=Math.PI-c/r*Math.PI;o.push({u:Math.cos(l)*4.35,y:2.55+Math.sin(l)*3.45})}o.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const a=o.map(c=>{const l=Math.max(0,c.y-2.55),u=Math.hypot(c.u,l)||1;return{u:c.u+c.u/u*.62,y:c.y<=0?-.55:c.y+l/u*.62}});for(const c of t.tunnels){if(c.sExit<this.sStart-2||c.sEnter>this.sEnd+2)continue;const l=Math.max(this.sStart,c.sEnter-.6),u=Math.min(this.sEnd,c.sExit+.6);if(u-l>=1){const h=Math.max(4,Math.ceil((u-l)/3.2));this.buildRangeExtrudedRibbon(t,l,u,h,0,o,e.tunnelLinerMaterial,.085),this.buildRangeExtrudedRibbon(t,l,u,h,0,a,e.tunnelLightFixtureMaterial,.06);for(const x of[-1,1])this.buildRangeExtrudedRibbon(t,l,u,h,0,[{u:x*(on+.02),y:-.15},{u:x*(on+.05),y:.34},{u:x*4.38,y:.34},{u:x*4.38,y:-.15}],e.concreteCurbMaterial);const p=Math.ceil((l+4)/14)*14,f=[],g=[];for(let x=p;x<=u-3;x+=14){t.sample(x,i);const m=i.tangent.clone().negate(),d=new xe().makeBasis(i.right,i.up,m),M=i.position.clone().addScaledVector(i.up,5.82);f.push({pos:M,basis:d});for(const y of[-1,1]){const v=i.position.clone().addScaledVector(i.right,y*4.24).addScaledVector(i.up,1.18);g.push(d.clone().setPosition(v))}}if(f.length>0){const x=new Ft(.42,.14,2.35),m=new Ft(.32,.06,2.15);this.ownedGeometries.push(x,m);const d=new Pn(x,e.tunnelLightFixtureMaterial,f.length),M=new Pn(m,e.tunnelLightEmissiveMaterial,f.length);for(let y=0;y<f.length;y++){const v=f[y];d.setMatrixAt(y,v.basis.clone().setPosition(v.pos));const C=v.pos.clone().add(new L(0,-.075,0));M.setMatrixAt(y,v.basis.clone().setPosition(C))}d.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,this.group.add(d,M)}if(g.length>0){const x=new Ft(.06,.28,.72);this.ownedGeometries.push(x);const m=new Pn(x,e.tunnelMarkerMaterial,g.length);for(let d=0;d<g.length;d++)m.setMatrixAt(d,g[d]);m.instanceMatrix.needsUpdate=!0,this.group.add(m)}}c.sEnter>=this.sStart&&c.sEnter<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sEnter,!0,e,n),c.sExit>=this.sStart&&c.sExit<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sExit,!1,e,n)}}placeTunnelPortal(t,e,n,i,o,r,a){const c=t.sample(i),l=new he;l.position.copy(c.position);const u=o?c.right.clone():c.right.clone().negate(),h=c.up.clone(),p=o?c.tangent.clone().negate():c.tangent.clone(),f=new xe().makeBasis(u,h,p);l.quaternion.setFromRotationMatrix(f);const g=new fs;g.moveTo(-9.8,-4.6),g.lineTo(9.8,-4.6),g.lineTo(8.8,5.4),g.lineTo(6.6,8.6),g.lineTo(-6.6,8.6),g.lineTo(-8.8,5.4),g.closePath();const x=new La;x.moveTo(-4.35,-4.6),x.lineTo(-4.35,2.55);const m=18;for(let H=1;H<=m;H++){const rt=Math.PI-H/m*Math.PI;x.lineTo(Math.cos(rt)*4.35,2.55+Math.sin(rt)*3.45)}x.lineTo(4.35,-4.6),x.closePath(),g.holes.push(x);const d=new Ri(g,{depth:13.5,bevelEnabled:!1,curveSegments:14});d.translate(0,0,-13),this.ownedGeometries.push(d);const M=new vt(d,r.tunnelPortalMaterial);M.receiveShadow=!0,M.castShadow=!0,l.add(M);const y=new Ft(13.8,1.35,14);this.ownedGeometries.push(y);const v=new vt(y,r.bridgeConcreteMaterial);v.position.set(0,8.55,-6.2),v.castShadow=!0,v.receiveShadow=!0,l.add(v);const C=new Ft(12.4,2.2,8.8);this.ownedGeometries.push(C);const S=new vt(C,r.bridgeConcreteMaterial);S.position.set(0,-1.16,3.6),l.add(S);const R=new Ft(4.6,6.2,5.4);this.ownedGeometries.push(R);for(const H of[-1,1]){const rt=new vt(R,r.tunnelPortalMaterial);rt.position.set(H*6.85,1.4,2),rt.rotation.y=H*-.22,rt.castShadow=!0,rt.receiveShadow=!0,l.add(rt)}const A=new js(4.38,.22,8,20,Math.PI);this.ownedGeometries.push(A);const w=new vt(A,r.bridgeConcreteMaterial);w.position.set(0,2.55,.26),l.add(w);const _=a.getTunnelPlaqueTexture(e,n),E=new Ht({map:_,emissiveMap:_,emissive:new W("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(E);const N=new Ft(3.85,1.02,.14);this.ownedGeometries.push(N);const z=new vt(N,E);z.position.set(-.85,7.15,.42),l.add(z);const X=new Ft(1.56,.88,.14);this.ownedGeometries.push(X);const V=new vt(X,r.tunnelClearanceMaterial);V.position.set(2.65,7.15,.42),l.add(V),this.group.add(l)}placeRoadStencil14A(t,e,n){const c=new Float32Array(42),l=new Float32Array(28),u=[],h=t.sample(e);for(let g=0;g<=6;g++){const x=g/6,m=e-8.4*.5+x*8.4;t.sample(m,h);for(let d=0;d<2;d++){const M=qn+(d===0?-1.12:1.12),y=g*2+d;c[y*3]=h.position.x+h.right.x*M+h.up.x*.075,c[y*3+1]=h.position.y+h.right.y*M+h.up.y*.075,c[y*3+2]=h.position.z+h.right.z*M+h.up.z*.075,l[y*2]=d,l[y*2+1]=x}if(g<6){const d=g*2,M=(g+1)*2;u.push(d,d+1,M,d+1,M+1,M)}}const p=new Ue;p.setAttribute("position",new ue(c,3)),p.setAttribute("uv",new ue(l,2)),p.setIndex(u),p.computeVertexNormals(),this.ownedGeometries.push(p);const f=new vt(p,n.roadStencilMaterial);f.receiveShadow=!0,this.group.add(f)}buildBarriersAndBridges(t,e,n){const o=t.sample((this.sStart+this.sEnd)*.5).cliffSide>=0?1:-1,r=-o,a=t.branchSide==="left"?1:t.branchSide==="right"?-1:0,c=o===a?48:-1e9,l=r===a?48:-1e9,u=this.getOpenIntervals(t,c,.4),h=this.getOpenIntervals(t,l,.4),p=t.sample(this.sStart);let f=-1,g=-1;for(let d=this.sStart;d<=this.sEnd;d+=4)t.sample(d,p),p.bridgeFactor>.35&&p.tunnelFactor<.1&&d>34&&d<t.length-20&&(f<0&&(f=d),g=d);if(f>=0&&g-f>=8){const d=Math.max(4,Math.ceil((g-f)/4));this.buildRangeExtrudedRibbon(t,f,g,d,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:on+.42,y:-1.25},{u:on+.55,y:-.02}],e.bridgeConcreteMaterial);for(const M of[-1,1])this.buildRangeExtrudedRibbon(t,f,g,d,M*(on+.38),[{u:-.16*M,y:-.2},{u:-.14*M,y:.94},{u:.16*M,y:.94},{u:.18*M,y:-.2}],e.bridgeConcreteMaterial);for(let M=f+6;M<g-3;M+=14){t.sample(M,p);const y=lt(p.bridgeClearance+3.2,4,9.2),v=new Se(.54,.68,y,10);this.ownedGeometries.push(v);for(const C of[-1,1]){const S=new vt(v,e.bridgeConcreteMaterial);S.position.copy(p.position).addScaledVector(p.right,C*2.45).addScaledVector(p.up,-y*.5-.6),this.group.add(S)}}if(f>this.sStart+2){const M=Math.abs(Math.floor((t.id*7+f)/120)),y=Dc[M%Dc.length],v=n.getBridgePlaqueTexture(y),C=new Ht({map:v,roughness:.45});this.ownedMaterials.push(C),t.sample(f+1.5,p);const S=new he;S.position.copy(p.position).addScaledVector(p.right,on+.65).addScaledVector(p.up,1.32),S.rotation.y=-p.heading-.12;const R=new Ft(1.18,.42,.06),A=new Se(.04,.04,.6,6);this.ownedGeometries.push(R,A);const w=new vt(R,C),_=new vt(A,e.signPostMaterial);_.position.set(0,-.35,-.04),S.add(w,_),this.group.add(S)}}for(const[d,M]of u){const y=Math.max(2,Math.ceil((M-d)/4.2));this.buildRangeExtrudedRibbon(t,d,M,y,0,[{u:-.22*o,y:-.24},{u:-.2*o,y:.14},{u:.24*o,y:.14},{u:.34*o,y:-.45}],e.concreteCurbMaterial,.14,o,.42),this.buildRangeExtrudedRibbon(t,d,M,y,0,[{u:-.05*o,y:.46},{u:-.05*o,y:.78},{u:.05*o,y:.78},{u:.05*o,y:.46}],e.guardrailSteelMaterial,.14,o,.42)}for(const[d,M]of h){const y=Math.max(2,Math.ceil((M-d)/4.2));this.buildRangeExtrudedRibbon(t,d,M,y,0,[{u:-.22*r,y:-.26},{u:-.18*r,y:.24},{u:.26*r,y:.24},{u:.65*r,y:.1},{u:.95*r,y:.36},{u:1.05*r,y:-.32}],e.concreteCurbMaterial,.14,r,.44)}const m=[];for(let d=this.sStart+2;d<this.sEnd;d+=4){if(d<c||(t.sample(d,p),p.bridgeFactor>.35||p.tunnelFactor>.15))continue;const M=(p.halfWidth+.42)*o;m.push({pos:p.position.clone().addScaledVector(p.right,M+.06*o),heading:p.heading})}if(m.length>0){const d=new Ft(.1,.92,.1),M=new Se(.062,.062,.032,10);M.rotateX(Math.PI*.5),this.ownedGeometries.push(d,M);const y=new Pn(d,e.guardrailPostMaterial,m.length),v=new Pn(M,e.guardrailDiscMaterial,m.length),C=new xe,S=new Cn,R=new L(1,1,1),A=new L(0,1,0),w=new L;for(let _=0;_<m.length;_++){const E=m[_];S.setFromAxisAngle(A,-E.heading),w.copy(E.pos).setY(E.pos.y+.38),C.compose(w,S,R),y.setMatrixAt(_,C),w.copy(E.pos).setY(E.pos.y+.91),R.setScalar(_%2===0?1:.001),C.compose(w,S,R),v.setMatrixAt(_,C),R.setScalar(1)}y.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,this.group.add(y,v)}}buildRangeExtrudedRibbon(t,e,n,i,o,r,a,c=.14,l=0,u=0){const h=r.length,p=(i+1)*h,f=new Float32Array(p*3),g=new Float32Array(p*2),x=[],m=t.sample(e);for(let y=0;y<=i;y++){const v=Nt(e,n,y/i);t.sample(v,m);const C=l!==0?(m.halfWidth+u)*l:o;for(let S=0;S<h;S++){const R=y*h+S,A=C+r[S].u,w=r[S].y;f[R*3]=m.position.x+m.right.x*A+m.up.x*w,f[R*3+1]=m.position.y+m.right.y*A+m.up.y*w,f[R*3+2]=m.position.z+m.right.z*A+m.up.z*w,g[R*2]=v*c,g[R*2+1]=S/(h-1)}if(y<i){const S=y*h,R=(y+1)*h;for(let A=0;A<h-1;A++){const w=S+A,_=S+A+1,E=R+A,N=R+A+1;x.push(w,_,E,_,N,E)}}}const d=new Ue;d.setAttribute("position",new ue(f,3)),d.setAttribute("uv",new ue(g,2)),d.setIndex(x),d.computeVertexNormals(),this.ownedGeometries.push(d);const M=new vt(d,a);M.receiveShadow=!0,this.group.add(M)}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),o=new xe,r=new Cn,a=new L,c=new L(1,1,1),l=new L(0,1,0),u=10,h=[];for(let d=this.sStart+5;d<this.sEnd;d+=u)t.branchSide!=="root"&&d<22||h.push(d);if(h.length>0){const d=new Pn(e.catEyeGeometry,e.catEyeAmberMaterial,h.length),M=new Pn(e.catEyeGeometry,e.catEyeWhiteMaterial,h.length*2);for(let y=0;y<h.length;y++)t.sample(h[y],i),r.setFromAxisAngle(l,-i.heading),a.copy(i.position).addScaledVector(i.up,.068),o.compose(a,r,c),d.setMatrixAt(y,o),a.copy(i.position).addScaledVector(i.right,-3.45).addScaledVector(i.up,.068),o.compose(a,r,c),M.setMatrixAt(y*2,o),a.copy(i.position).addScaledVector(i.right,on-.25).addScaledVector(i.up,.068),o.compose(a,r,c),M.setMatrixAt(y*2+1,o);d.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,this.group.add(d,M)}const p=t.branchSide==="left"?1:t.branchSide==="right"?-1:0;let f=!1;for(let d=this.sStart+10;d<this.sEnd;d+=18){if(d<42||d>t.length-36||(t.sample(d,i),i.tunnelFactor>.1||Math.abs(i.portalDist)<6))continue;const M=Math.abs(i.curvature);if(M>.011){const y=i.curvature>0?-1:1;if(d<56&&y===p)continue;const v=i.position.clone().addScaledVector(i.right,y*(i.halfWidth+.78)),C=new he;C.position.copy(v),C.rotation.y=-i.heading+y*.14;const S=new Se(.036,.036,1.85,6),R=new Ft(.62,.82,.045);this.ownedGeometries.push(S,R);const A=new vt(S,e.signPostMaterial);A.position.set(0,.92,-.045);const w=new vt(R,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);w.position.set(0,1.62,0),C.add(A,w),this.group.add(C),!f&&M>.022&&(f=!0,this.placeConvexMirror(i,y,e))}}if(this.chunkIndex>=0&&this.chunkIndex%4===1){const d=this.sStart+Math.min(36,(this.sEnd-this.sStart)*.5);if(d>48&&d<t.length-45&&(t.sample(d,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>8)){const M=12+(t.id*5+this.chunkIndex)%88;this.placeKmSign(i,M,t.route.code,e,n)}}const g=t.sample(this.sStart),x=t.sample(this.sEnd),m=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const d of m)if(g.altitudeMeters<d&&x.altitudeMeters>=d||g.altitudeMeters>d&&x.altitudeMeters<=d){const M=lt((d-g.altitudeMeters)/(x.altitudeMeters-g.altitudeMeters||1),.15,.85),y=Nt(this.sStart,this.sEnd,M);y>45&&y<t.length-45&&(t.sample(y,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,d,e,n));break}}placeConvexMirror(t,e,n){const i=new he;i.position.copy(t.position).addScaledVector(t.right,e*(on+.92)),i.rotation.y=-t.heading+e*.42;const o=new Se(.05,.055,3.1,8),r=new Pi(.46,14,10,0,Math.PI*2,0,Math.PI*.56),a=new Pi(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(o,r,a);const c=new vt(o,n.signPostMaterial);c.position.y=1.55;const l=new vt(r,n.mirrorHoodMaterial);l.rotation.x=Math.PI*.5,l.position.set(0,2.75,.02);const u=new vt(a,n.mirrorGlassMaterial);u.rotation.x=Math.PI*.5,u.position.set(0,2.75,.06),i.add(c,l,u),this.group.add(i)}placeKmSign(t,e,n,i,o){const r=new he;r.position.copy(t.position).addScaledVector(t.right,on+.85),r.rotation.y=-t.heading-.12;const a=new Se(.04,.04,1.9,6),c=new Ft(.68,1.02,.05);this.ownedGeometries.push(a,c);const l=new Ht({map:o.getKmSignTexture(e,n),roughness:.48,metalness:.08});this.ownedMaterials.push(l);const u=new vt(a,i.signPostMaterial);u.position.set(0,.95,-.055);const h=new vt(c,l);h.position.set(0,1.72,0),r.add(u,h),this.group.add(r)}placeAltitudeMilestoneSign(t,e,n,i){const o=t.cliffSide>=0?-1:1,r=new he;r.position.copy(t.position).addScaledVector(t.right,o*(on+1.05)),r.rotation.y=-t.heading+o*.18;const a=new Se(.06,.065,2.5,6),c=new Ft(2.15,1.08,.09);this.ownedGeometries.push(a,c);const l=new Ht({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(l);const u=new vt(a,n.signPostMaterial);u.position.set(-.78,1.25,-.06);const h=new vt(a,n.signPostMaterial);h.position.set(.78,1.25,-.06);const p=new vt(c,l);p.position.set(0,2.25,0),r.add(u,h,p),this.group.add(r)}dispose(){for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let Lc="",Io=null;function Fv(s){return Io&&Lc===s||(Lc=s,Io=new Rh(s)),Io}function Nv(s){const t=[];let e=0;for(let n=-s;n<=s;n++)for(let i=-s;i<=s;i++){const o=Math.sqrt(i*i+n*n);if(o<=s){const r=Math.max(.01,1-o/(s+.15));t.push({dx:i,dz:n,w:r}),e+=r}}for(const n of t)n.w/=e;return t}const Ic=Nv(2);function Dh(s){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:o,droplets:r,thermalIterations:a,seed:c,roadSegments:l,tunnelPortals:u}=s,h=Fv(c),p=n/(i-1),f=i+o*2,g=f*f,x=t*n-o*p,m=e*n-o*p,d=new Float32Array(g),M=new Float32Array(g),y=new Float32Array(g),v=new Float32Array(g),C=new Float32Array(g),S=new Float32Array(g),R=new Float32Array(g),A=new Float32Array(g),w=new Float32Array(g),_=new Float32Array(g),E=new Float32Array(g);for(let Vt=0;Vt<f;Vt++){const Kt=m+Vt*p,ie=Vt*f;for(let ne=0;ne<f;ne++){const ce=x+ne*p,Yt=h.sampleFast(ce,Kt),T=ie+ne;E[T]=Yt.y,y[T]=Yt.streamMask,v[T]=Yt.waterfallMask,C[T]=Yt.alluvialFloorMask,S[T]=Yt.alpineGrassFactor,R[T]=Yt.gorgeFactor,A[T]=Yt.screeMask}}const N=3,z=2*N*p;for(let Vt=0;Vt<f;Vt++){const Kt=m+Vt*p,ie=Vt*f,ne=Math.max(0,Vt-N),ce=Math.min(f-1,Vt+N),Yt=Math.max(1,ce-ne)*p;for(let T=0;T<f;T++){const I=x+T*p,Z=Math.max(0,T-N),Q=Math.min(f-1,T+N),Y=Math.max(1,Q-Z)*p,at=ie+T,_t=(E[ie+Q]-E[ie+Z])/(Y||z),Tt=(E[ce*f+T]-E[ne*f+T])/(Yt||z),Et=h.evalDendriticGully(I,Kt,_t,Tt,C[at],y[at]),At=E[at]-Et.depth+Et.fineMicro;d[at]=At,M[at]=At,w[at]=Et.gullyMask*.95}}const X=ir(`${c}:${t}:${e}:erosion3`),V=sr(X),H=44,rt=.14,k=3.6,U=.03,B=.21,O=.26,et=.024,q=4.2,F=2.8;for(let Vt=0;Vt<r;Vt++){let Kt=3+V()*(f-7),ie=3+V()*(f-7),ne=0,ce=0,Yt=1,T=1,I=0;for(let Z=0;Z<H;Z++){const Q=Math.floor(Kt),Y=Math.floor(ie);if(Q<2||Q>=f-3||Y<2||Y>=f-3)break;const at=Kt-Q,_t=ie-Y,Tt=Y*f+Q,Et=d[Tt],At=d[Tt+1],mt=d[Tt+f],ut=d[Tt+f+1],pt=(At-Et)*(1-_t)+(ut-mt)*_t,It=(mt-Et)*(1-at)+(ut-At)*at,Qt=Et*(1-at)*(1-_t)+At*at*(1-_t)+mt*(1-at)*_t+ut*at*_t;ne=ne*rt-pt*(1-rt),ce=ce*rt-It*(1-rt);const jt=Math.sqrt(ne*ne+ce*ce);if(jt<1e-5){const _e=V()*Math.PI*2;ne=Math.cos(_e),ce=Math.sin(_e)}else ne/=jt,ce/=jt;const ee=Kt+ne,qt=ie+ce,le=Math.floor(ee),re=Math.floor(qt);if(le<2||le>=f-3||re<2||re>=f-3)break;const we=ee-le,ke=qt-re,Re=re*f+le,Me=d[Re]*(1-we)*(1-ke)+d[Re+1]*we*(1-ke)+d[Re+f]*(1-we)*ke+d[Re+f+1]*we*ke-Qt,He=Math.max(-Me*Yt*T*k,U);if(I>He||Me>0){const _e=Me>0?Math.min(Me,I):(I-He)*O;I-=_e;const De=(1-at)*(1-_t),Le=at*(1-_t),cn=(1-at)*_t,Ze=at*_t;d[Tt]+=_e*De,d[Tt+1]+=_e*Le,d[Tt+f]+=_e*cn,d[Tt+f+1]+=_e*Ze,_[Tt]+=_e*De,_[Tt+1]+=_e*Le,_[Tt+f]+=_e*cn,_[Tt+f+1]+=_e*Ze}else{const _e=1-C[Tt]*.72,De=Math.min((He-I)*B,-Me*.8,F)*_e;for(let Le=0;Le<Ic.length;Le++){const cn=Ic[Le],Ze=(Y+cn.dz)*f+(Q+cn.dx),Qs=De*cn.w;d[Ze]-=Qs,w[Ze]+=Qs}I+=De}Yt=Math.sqrt(Math.max(.05,Yt*Yt+Math.max(-2.5,-Me)*q)),T*=1-et,Kt=ee,ie=qt}}const G=p*1.38,st=.28,it=new Float32Array(g);for(let Vt=0;Vt<a;Vt++){it.set(d);for(let Kt=2;Kt<f-2;Kt++){const ie=Kt*f;for(let ne=2;ne<f-2;ne++){const ce=ie+ne,Yt=d[ce];let T=0,I=0;const Z=ce-1,Q=ce+1,Y=ce-f,at=ce+f,_t=Yt-d[Z],Tt=Yt-d[Q],Et=Yt-d[Y],At=Yt-d[at];if(_t>G&&(I+=_t-G,_t>T&&(T=_t)),Tt>G&&(I+=Tt-G,Tt>T&&(T=Tt)),Et>G&&(I+=Et-G,Et>T&&(T=Et)),At>G&&(I+=At-G,At>T&&(T=At)),I>.001){const mt=st*(T-G);if(it[ce]-=mt,w[ce]+=mt*.42,_t>G){const ut=mt*((_t-G)/I);it[Z]+=ut,_[Z]+=ut*.48}if(Tt>G){const ut=mt*((Tt-G)/I);it[Q]+=ut,_[Q]+=ut*.48}if(Et>G){const ut=mt*((Et-G)/I);it[Y]+=ut,_[Y]+=ut*.48}if(At>G){const ut=mt*((At-G)/I);it[at]+=ut,_[at]+=ut*.48}}}}d.set(it)}const nt=8;for(let Vt=0;Vt<i;Vt++){const Kt=Math.min(Vt,i-1-Vt),ie=Xt(0,nt,Kt),ce=(Vt+o)*f;for(let Yt=0;Yt<i;Yt++){const T=Math.min(Yt,i-1-Yt),I=ie*Xt(0,nt,T);if(I<.999){const Z=ce+(Yt+o);d[Z]=Nt(M[Z],d[Z],I)}}}const St=new Float32Array(g),Mt=new Int32Array(g).fill(-1),tt=new Float32Array(g),Pt=new Float32Array(g),Ct=new Float32Array(g);St.fill(1);const D=new Int32Array(g);for(let Vt=0;Vt<g;Vt++)D[Vt]=Vt;D.sort((Vt,Kt)=>d[Kt]-d[Vt]);const $t=[-1,0,1,-1,1,-1,0,1],dt=[-1,-1,-1,0,0,1,1,1],ft=[1.4142,1,1.4142,1,1,1.4142,1,1.4142];for(let Vt=0;Vt<g;Vt++){const Kt=D[Vt],ie=Math.floor(Kt/f),ne=Kt-ie*f;if(ne===0||ne===f-1||ie===0||ie===f-1)continue;const ce=d[Kt];let Yt=0,T=-1,I=0,Z=-1;for(let Q=0;Q<8;Q++){const Y=(ie+dt[Q])*f+(ne+$t[Q]),at=ce-d[Y];if(at>0){const _t=at/ft[Q];_t>Yt&&(Yt=_t,T=Y,I=$t[Q]/ft[Q],Z=dt[Q]/ft[Q])}}T!==-1?(Mt[Kt]=T,St[T]+=St[Kt]+y[Kt]*2.2,Pt[Kt]=I,Ct[Kt]=Z):(Pt[Kt]=0,Ct[Kt]=-1)}for(let Vt=1;Vt<i-1;Vt++){const Kt=Math.min(Vt,i-1-Vt),ie=Xt(0,6,Kt),ce=(Vt+o)*f;for(let Yt=1;Yt<i-1;Yt++){const T=Math.min(Yt,i-1-Yt),I=ie*Xt(0,6,T),Z=ce+(Yt+o),Q=St[Z];if(Q>=34){const Y=lt((Q-34)/140*1.15+.35,.35,1.55)*I;d[Z]-=Y,w[Z]+=Y*.55}}}const $=new Float32Array(g),xt=new Uint8Array(g),ot=new Uint8Array(g);if(l.length>0)for(let ie=1;ie<f-1;ie++){const ne=m+ie*p,ce=ie*f;for(let Yt=1;Yt<f-1;Yt++){const T=x+Yt*p,I=ce+Yt;let Z=!1;if(u.length>0){for(let At=0;At<u.length;At++){const mt=u[At],ut=T-mt.x,pt=ne-mt.z;if(ut*ut+pt*pt>324)continue;const It=ut*mt.dirX+pt*mt.dirZ,Qt=Math.abs(ut*mt.rightX+pt*mt.rightZ);if(It>=-.45&&It<=5.2&&Qt<=mt.halfWidth+.75){xt[I]=1,d[I]=Math.max(d[I],mt.y+7.4),ot[I]=1,Z=!0;break}}if(!Z)for(let At=0;At<u.length;At++){const mt=u[At],ut=T-mt.x,pt=ne-mt.z;if(ut*ut+pt*pt>1156)continue;const It=ut*mt.dirX+pt*mt.dirZ,Qt=Math.abs(ut*mt.rightX+pt*mt.rightZ);if(It>3.2&&It<=22&&Qt<=mt.halfWidth+11.5){const jt=d[I],ee=Xt(3.2,20,It),qt=Xt(mt.halfWidth+1.2,mt.halfWidth+11.5,Qt),le=Math.max(ee,qt),re=Math.min(mt.y+8.1,Math.max(jt,mt.y+7.2));d[I]=Nt(re,Math.max(jt,mt.y+7),le),ot[I]=1,Z=!0;break}if(It>=-6&&It<=5.5&&Qt>mt.halfWidth+.75&&Qt<=mt.halfWidth+11){const jt=d[I],ee=Xt(mt.halfWidth+.8,mt.halfWidth+10.5,Qt),qt=Xt(-5.5,4.5,It),le=Math.min(jt+1.4,Nt(mt.y-.25,mt.y+7.4,qt));d[I]=Nt(Math.max(le,mt.y-.35),jt,ee),$[I]=Math.max($[I],(1-ee)*.72),ot[I]=1,Z=!0;break}}}if(Z)continue;let Q=1156,Y=0,at=0,_t=0,Tt=-999,Et=3.7;for(let At=0;At<l.length;At++){const mt=l[At],ut=Math.min(mt.x0,mt.x1)-34,pt=Math.max(mt.x0,mt.x1)+34;if(T<ut||T>pt)continue;const It=Math.min(mt.z0,mt.z1)-34,Qt=Math.max(mt.z0,mt.z1)+34;if(ne<It||ne>Qt)continue;const jt=mt.x1-mt.x0,ee=mt.z1-mt.z0,qt=jt*jt+ee*ee||1,le=lt(((T-mt.x0)*jt+(ne-mt.z0)*ee)/qt,0,1),re=mt.x0+jt*le,we=mt.z0+ee*le,ke=(T-re)*(T-re)+(ne-we)*(ne-we);ke<Q&&(Q=ke,Y=Nt(mt.y0,mt.y1,le),at=Nt(mt.isBridge0,mt.isBridge1,le),_t=Nt(mt.isTunnel0,mt.isTunnel1,le),Tt=Nt(mt.portalDist0,mt.portalDist1,le),Et=mt.halfWidth)}if(Q<1156){const At=Math.sqrt(Q),mt=d[I];if(_t>.35){if(Tt>=-.4&&Tt<=5&&At<=Et+.72){xt[I]=1,d[I]=Math.max(mt,Y+8.6),ot[I]=1;continue}if(At<Et+6.2&&mt<Y+8.2){const It=Xt(Et+1.6,Et+6.2,At);d[I]=Nt(Y+8.2,mt,It),ot[I]=1}continue}if(at>.35&&mt<Y-1.5)continue;const ut=mt>Y-.15,pt=ut?Et+2.35:Et+1.65;if(At<=Et+9.5&&at<.35&&(ot[I]=1),At<=pt){const It=Y-.34,Qt=Math.max(0,mt-It);d[I]=at>.35?Math.min(mt,It):It,$[I]=lt(Qt*.32,0,1),at<.35&&(ot[I]=1)}else{const It=At-pt,Qt=Y-.34,jt=Math.max(0,mt-Qt),ee=34-pt-.5,qt=ut?lt(13+Math.max(0,jt-5.5)*1.12,13,ee):14.5,le=Xt(0,qt,It),re=ut?Math.pow(le,1.24):Math.pow(le,.86);let we=Nt(Qt,mt,re);if(ut&&It>1.2&&jt>1){const ke=Xt(1.2,4.5,It)*(1-Xt(qt*.65,qt,It)),Re=Math.sin(T*.29+ne*.17)*Math.cos(T*.13-ne*.31)*.85+Math.sin(T*.67-ne*.53)*.42;we+=Re*ke*Math.min(2.2,jt*.18)}d[I]=at>.35?Math.min(mt,we):we,ut&&mt-we>.25&&($[I]=lt((1-le*.88)*Xt(.35,3.8,jt),0,1),$[I]>.12&&at<.35&&(ot[I]=1))}}}}const P=36,b=Math.max(2,o-3),J=Math.min(f-3,o+i+2),ht=t*n,ct=ht+n,j=e*n,zt=j+n,bt=new Uint8Array(g),Bt=new Uint16Array(g);for(let Vt=b;Vt<=J;Vt++){const Kt=Vt*f;for(let ie=b;ie<=J;ie++){const ne=Kt+ie;ot[ne]||xt[ne]||St[ne]>=P&&(bt[ne]=1)}}for(let Vt=b;Vt<=J;Vt++){const Kt=Vt*f;for(let ie=b;ie<=J;ie++){const ne=Kt+ie;if(!bt[ne])continue;const ce=Mt[ne];ce!==-1&&bt[ce]&&Bt[ce]++}}const ae=(Vt,Kt)=>{const ie=lt((Vt-x)/p,1,f-2.001),ne=lt((Kt-m)/p,1,f-2.001),ce=Math.floor(ie),Yt=Math.floor(ne),T=ie-ce,I=ne-Yt,Z=Yt*f+ce;return d[Z]*(1-T)*(1-I)+d[Z+1]*T*(1-I)+d[Z+f]*(1-T)*I+d[Z+f+1]*T*I},wt=new Uint8Array(g),Dt=[],Gt=[],Zt=[],Lt=[],se=[];let oe=0;const me=[];for(let Vt=0;Vt<g;Vt++){const Kt=D[Vt];bt[Kt]&&Bt[Kt]===0&&me.push(Kt)}const K=Vt=>{const Kt=[];let ie=Vt,ne=!1,ce=!1;for(;ie!==-1&&Kt.length<180;){const ut=Math.floor(ie/f),pt=ie-ut*f;if(pt<b||pt>J||ut<b||ut>J||ot[ie]||xt[ie])break;const It=x+pt*p,Qt=m+ut*p;if(It>=ht-4&&It<=ct+4&&Qt>=j-4&&Qt<=zt+4&&(ce=!0),Kt.push({x:It,z:Qt,acc:St[ie],idx:ie}),wt[ie]){ne=!0;break}wt[ie]=1;const jt=Mt[ie];if(jt===-1||!bt[jt])break;ie=jt}if(!ce||Kt.length<5)return;for(let ut=0;ut<Kt.length;ut++){const pt=Kt[ut].idx,It=lt(80+Math.sqrt(Kt[ut].acc)*14,90,260);tt[pt]=Math.max(tt[pt],It);const Qt=Math.floor(pt/f),jt=pt-Qt*f;jt>1&&jt<f-2&&Qt>1&&Qt<f-2&&(tt[pt-1]=Math.max(tt[pt-1],It*.52),tt[pt+1]=Math.max(tt[pt+1],It*.52),tt[pt-f]=Math.max(tt[pt-f],It*.52),tt[pt+f]=Math.max(tt[pt+f],It*.52))}const Yt=Kt.length,T=new Float64Array(Yt),I=new Float64Array(Yt),Z=new Float64Array(Yt);for(let ut=0;ut<Yt;ut++)T[ut]=Kt[ut].x,I[ut]=Kt[ut].z,Z[ut]=Kt[ut].acc;const Q=new Float64Array(Yt),Y=new Float64Array(Yt);for(let ut=0;ut<3;ut++){Q[0]=T[0],Y[0]=I[0],Q[Yt-1]=T[Yt-1],Y[Yt-1]=I[Yt-1];for(let pt=1;pt<Yt-1;pt++)Q[pt]=T[pt-1]*.25+T[pt]*.5+T[pt+1]*.25,Y[pt]=I[pt-1]*.25+I[pt]*.5+I[pt+1]*.25;T.set(Q),I.set(Y)}const at=[];let _t=0;for(let ut=0;ut<Yt;ut++){const pt=T[ut],It=I[ut];if(at.length>0){const Qt=at[at.length-1];_t+=Math.hypot(pt-Qt.x,It-Qt.z)}if(at.push({x:pt,y:ae(pt,It),z:It,acc:Z[ut],dist:_t,slope:0,halfW:1.8}),ut<Yt-1){const Qt=(T[ut]+T[ut+1])*.5,jt=(I[ut]+I[ut+1])*.5,ee=(Z[ut]+Z[ut+1])*.5;_t+=Math.hypot(Qt-pt,jt-It),at.push({x:Qt,y:ae(Qt,jt),z:jt,acc:ee,dist:_t,slope:0,halfW:1.8})}}const Tt=Math.max(1,at[at.length-1].dist);for(let ut=0;ut<at.length;ut++){const pt=at[ut];if(ut>0){pt.y=Math.min(pt.y,at[ut-1].y-.01);const Qt=Math.max(.5,pt.dist-at[ut-1].dist);pt.slope=lt((at[ut-1].y-pt.y)/Qt,0,1.2)}const It=lt(1.35+Math.sqrt(pt.acc)*.13,1.45,4.3);pt.halfW=It*Nt(1,.56,Xt(.18,.65,pt.slope))}at.length>1&&(at[0].slope=at[1].slope);for(let ut=0;ut<2;ut++)for(let pt=1;pt<at.length-1;pt++)at[pt].slope=at[pt-1].slope*.25+at[pt].slope*.5+at[pt+1].slope*.25;const Et=at[0].x>ht+4&&at[0].x<ct-4&&at[0].z>j+4&&at[0].z<zt-4,At=!ne&&at[at.length-1].x>ht+4&&at[at.length-1].x<ct-4&&at[at.length-1].z>j+4&&at[at.length-1].z<zt-4,mt=oe;for(let ut=0;ut<at.length;ut++){const pt=at[ut],It=at[Math.max(0,ut-1)],Qt=at[Math.min(at.length-1,ut+1)];let jt=Qt.x-It.x,ee=Qt.z-It.z;const qt=Math.hypot(jt,ee)||1;jt/=qt,ee/=qt;const le=-ee,re=jt,we=ae(pt.x-le*pt.halfW,pt.z-re*pt.halfW),ke=ae(pt.x+le*pt.halfW,pt.z+re*pt.halfW),Re=Math.abs(we-ke),ln=Re>2.2?pt.halfW*lt(2.2/Re,.45,1):pt.halfW,Me=Math.min(pt.y+.28,Math.min(we,ke)+.48),He=Me-.16,_e=lt(pt.slope*.85,0,.72),De=Math.sqrt(Math.max(.2,1-_e*_e)),Le=jt*_e,cn=ee*_e,Ze=lt((pt.acc-P)/220,.12,1),Qs=Et?Xt(0,Math.min(10,Tt*.35),pt.dist):1,Lh=At?Xt(Tt,Tt-Math.min(10,Tt*.35),pt.dist):1,or=Qs*Lh;Dt.push(pt.x-le*ln,He,pt.z-re*ln),Gt.push(Le,De,cn),Zt.push(0,pt.dist),Lt.push(pt.slope,Ze,or),Dt.push(pt.x,Me+.04,pt.z),Gt.push(Le,De,cn),Zt.push(.5,pt.dist),Lt.push(pt.slope,Ze,or),Dt.push(pt.x+le*ln,He,pt.z+re*ln),Gt.push(Le,De,cn),Zt.push(1,pt.dist),Lt.push(pt.slope,Ze,or),oe+=3}for(let ut=0;ut<at.length-1;ut++){const pt=mt+ut*3,It=pt+3;se.push(pt,It,pt+1,pt+1,It,It+1),se.push(pt+1,It+1,pt+2,pt+2,It+1,It+2)}};for(let Vt=0;Vt<me.length;Vt++)wt[me[Vt]]||K(me[Vt]);for(let Vt=0;Vt<g;Vt++){const Kt=D[Vt];bt[Kt]&&!wt[Kt]&&K(Kt)}const kt=new Float32Array(Dt),gt=new Float32Array(Gt),yt=new Float32Array(Zt),Ot=new Float32Array(Lt),Ut=new Uint32Array(se),Jt=i*i,be=new Float32Array(Jt),Pe=new Float32Array(Jt*3),ve=new Float32Array(Jt),Xe=new Float32Array(Jt),je=new Float32Array(Jt),Kn=new Float32Array(Jt),jn=new Float32Array(Jt),qe=new Float32Array(Jt),Qe=new Float32Array(Jt),ci=new Float32Array(Jt),Qn=new Float32Array(Jt),On=new Float32Array(Jt),hi=new Float32Array(Jt),Mn=new Uint8Array(Jt),yn=new Float32Array(Jt*3),ui=p*2;for(let Vt=0;Vt<i;Vt++){const Kt=Vt+o,ie=Kt*f,ne=Vt*i,ce=m+Kt*p;for(let Yt=0;Yt<i;Yt++){const T=Yt+o,I=ie+T,Z=ne+Yt,Q=d[I],Y=x+T*p;be[Z]=Q,ve[Z]=w[I],Xe[Z]=_[I],je[Z]=tt[I],Kn[Z]=Pt[I],jn[Z]=Ct[I],qe[Z]=$[I],Qe[Z]=C[I],ci[Z]=S[I],Qn[Z]=R[I],On[Z]=A[I],hi[Z]=v[I],Mn[Z]=xt[I];const at=(d[I+1]-d[I-1])/ui,_t=(d[I+f]-d[I-f])/ui,Tt=1/Math.sqrt(at*at+1+_t*_t);Pe[Z*3]=-at*Tt,Pe[Z*3+1]=Tt,Pe[Z*3+2]=-_t*Tt;let Et=0,At=0,mt=0,ut=0;for(let le=2;le<=10;le+=2){const re=le*p,we=(d[I+le]-Q)/re,ke=(d[I-le]-Q)/re,Re=(d[I+le*f]-Q)/re,ln=(d[I-le*f]-Q)/re;we>Et&&(Et=we),ke>At&&(At=ke),Re>ut&&(ut=Re),ln>mt&&(mt=ln)}const pt=(h.sampleHeight(Y+135,ce-45)-Q)/142,It=(h.sampleHeight(Y+290,ce-95)-Q)/305,Qt=(h.sampleHeight(Y-135,ce-45)-Q)/142,jt=(h.sampleHeight(Y-290,ce-95)-Q)/305;pt>Et&&(Et=pt),It>Et&&(Et=It),Qt>At&&(At=Qt),jt>At&&(At=jt);const ee=(Et+At+mt+ut)*.25,qt=lt(1-ee*.68-$[I]*.14,.38,1);yn[Z*3]=qt,yn[Z*3+1]=lt(Et,0,1.8),yn[Z*3+2]=lt(At,0,1.8)}}return{jobId:s.jobId,tx:t,tz:e,gridVerts:i,heights:be,normals:Pe,erosion:ve,sediment:Xe,flow:je,flowDirX:Kn,flowDirZ:jn,roadCut:qe,alluvialFloor:Qe,alpineGrass:ci,gorgeMask:Qn,screeMask:On,waterfall:hi,tunnelHole:Mn,terrainOcc:yn,streamPos:kt,streamNorm:gt,streamUv:yt,streamData:Ot,streamIdx:Ut}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=s=>{const t=Dh(s.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.alpineGrass.buffer,t.gorgeMask.buffer,t.screeMask.buffer,t.waterfall.buffer,t.tunnelHole.buffer,t.terrainOcc.buffer,t.streamPos.buffer,t.streamNorm.buffer,t.streamUv.buffer,t.streamData.buffer,t.streamIdx.buffer])});const Oe=256,Mi=73,Uv=11,Fc=74,kv=new W("#272b27"),Ov=new W("#3f423b"),zv=new W("#5c6058"),Bv=new W("#4a493c"),Nc=new W("#1f3418"),Gv=new W("#20351a"),Uc=new W("#283e1f"),kc=new W("#344b24"),Oc=new W("#43592a"),Hv=new W("#5a6834"),Vv=new W("#3c5228"),Wv=new W("#595e58"),Xv=new W("#2d3334"),zc=["redCypress","hinokiCypress","taiwanFir","taiwanHemlock","taiwanPine","taiwanSpruce","redMaple","taiwanBeech","alpineOak","taiwanAlder","treeFern","yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"],qv=new Set(["yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"]);class Yv{root=new he;assets;network;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];jobCounter=1;generationEpoch=1;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.network=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){for(let e=0;e<2;e++){const n=new Worker(new URL("/mountain/assets/ErosionWorker-KwefgYDP.js",import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}}getDropletCount(){return this.quality.id==="ultra"?7500:this.quality.id==="low"?3200:5200}getTileRadius(){return this.quality.id==="ultra"?3:2}updateTileLOD(t){const e=this.quality.id==="low"?185:this.quality.id==="ultra"?320:225,n=this.quality.id==="low"?195:this.quality.id==="ultra"?350:235,i=this.quality.id==="low"?360:this.quality.id==="ultra"?680:450,o=e*e,r=n*n,a=i*i;for(const c of this.tiles.values()){const l=c.centerX-t.x,u=c.centerZ-t.z,h=l*l+u*u;c.understoryGroup.visible=h<=o,c.trunkGroup.visible=h<=r,c.canopyGroup.visible=h<=a}}getCoverageRadiusMeters(){return(this.getTileRadius()+.5)*Oe}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.network=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/Oe),n=Math.floor(t.z/Oe),i=`${e},${n}`;if(!this.tiles.has(i)){const o=this.createTileRequest(e,n,Math.min(this.getDropletCount(),4200)),r=Dh(o);this.mountTileFromResponse(r)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/Oe),i=Math.floor(t.z/Oe);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const o=this.getTileRadius(),r=o+1;for(const[a,c]of this.tiles.entries())(Math.abs(c.tx-n)>r||Math.abs(c.tz-i)>r)&&(this.disposeTile(c),this.tiles.delete(a));this.pendingQueue=this.pendingQueue.filter(a=>{const c=Math.abs(a.request.tx-n)<=o&&Math.abs(a.request.tz-i)<=o;return c||this.inflightKeys.delete(a.key),c});for(let a=-o;a<=o;a++)for(let c=-o;c<=o;c++){const l=n+c,u=i+a,h=`${l},${u}`;if(this.tiles.has(h)||this.inflightKeys.has(h))continue;this.inflightKeys.add(h);const p=this.createTileRequest(l,u,this.getDropletCount()),f=c*c+a*a;this.pendingQueue.push({key:h,request:p,distSq:f})}this.pendingQueue.sort((a,c)=>a.distSq-c.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*Oe,o=i+Oe,r=e*Oe,a=r+Oe,c=this.network.getSegmentsForTileBounds(i,o,r,a,78),l=this.network.getTunnelPortalsForTileBounds(i,o,r,a,78);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:Oe,gridVerts:Mi,padCells:Uv,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:c,tunnelPortals:l}}pumpWorkerQueue(){for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0,this.workers[t].postMessage(e.request)}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/Oe),i=Math.floor(e/Oe),o=this.tiles.get(`${n},${i}`);if(!o)return 0;const r=Oe/(Mi-1),a=lt(Math.round((t-n*Oe)/r),0,Mi-1),c=lt(Math.round((e-i*Oe)/r),0,Mi-1);let l=0;for(let u=-20;u<=20;u+=5){const h=lt(c+u,0,Mi-1);for(let p=-20;p<=20;p+=5){const f=lt(a+p,0,Mi-1),g=o.flow[h*Mi+f];g>l&&(l=g)}}return Xt(Fc,250,l)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:o,normals:r,erosion:a,sediment:c,flow:l,roadCut:u,alluvialFloor:h,alpineGrass:p,gorgeMask:f,screeMask:g,waterfall:x,tunnelHole:m,terrainOcc:d,streamPos:M,streamNorm:y,streamUv:v,streamData:C,streamIdx:S}=t,R=`${e},${n}`,A=new he,w=new he,_=new he,E=new he;A.add(w,_,E);const N=[],z=Oe/(i-1),X=e*Oe,V=n*Oe,H=sr(ir(`${this.seed}:${e}:${n}:flora18`)),rt=i*i,k=new Float32Array(rt*3),U=new Float32Array(rt*2),B=[];for(let nt=0;nt<i;nt++){const St=V+nt*z,Mt=nt*i;for(let tt=0;tt<i;tt++){const Pt=Mt+tt,Ct=X+tt*z;k[Pt*3]=Ct,k[Pt*3+1]=o[Pt],k[Pt*3+2]=St,U[Pt*2]=tt/(i-1),U[Pt*2+1]=nt/(i-1)}}for(let nt=0;nt<i-1;nt++){const St=nt*i,Mt=(nt+1)*i;for(let tt=0;tt<i-1;tt++){const Pt=St+tt,Ct=St+tt+1,D=Mt+tt,$t=Mt+tt+1;m[Pt]||m[Ct]||m[D]||m[$t]||B.push(Pt,D,Ct,Ct,D,$t)}}const O=new Ue;O.setAttribute("position",new ue(k,3)),O.setAttribute("normal",new ue(r,3)),O.setAttribute("uv",new ue(U,2)),O.setAttribute("aTerrainOcc",new ue(d,3)),O.setIndex(B);const et=O.attributes.normal,q=new Float32Array(rt*3),F=new W,G=new W;for(let nt=0;nt<rt;nt++){const St=o[nt],Mt=et.getY(nt),tt=1-lt(Mt,0,1),Pt=Tn+St,Ct=a[nt],D=c[nt],$t=l[nt],dt=u[nt],ft=h[nt],$=p[nt],xt=f[nt],ot=g[nt],P=Pt+$*125-xt*75;if(P<2620){const j=Xt(2380,2620,P);F.copy(Gv).lerp(Uc,j)}else if(P<2820){const j=Xt(2620,2820,P);F.copy(Uc).lerp(kc,j*.85)}else if(P<2940){const j=Xt(2820,2940,P);F.copy(kc).lerp(Oc,j)}else{const j=Xt(2940,3120,P);F.copy(Oc).lerp(Hv,.3+j*.65)}if(ft>.05){F.lerp(Vv,ft*.68);const j=ft*Xt(28,95,$t+D*35);F.lerp(Wv,j*.62)}const b=lt(Xt(.18,1.15,D)*.44+Xt(.32,.9,Ct)*.34,0,.68);F.lerp(Nc,b);const J=lt(Xt(.34-xt*.04,.64,tt)*.78+Xt(1.4,3.4,Ct)*.24+dt*.45+ot*.48,0,.88);G.copy(kv).lerp(Ov,lt(.25+(1-dt)*.35,0,.72));const ht=Xt(1.3,3.4,Ct)*Xt(.22,.5,tt);G.lerp(Bv,ht*.35),ot>.16&&Pt>2760&&G.lerp(zv,lt(ot*.65,0,.65)),dt>.08&&G.lerp(Nc,lt(.32+Mt*.55,.25,.65)),F.lerp(G,J);const ct=Xt(55,130,$t);F.lerp(Xv,ct*.85),q[nt*3]=F.r,q[nt*3+1]=F.g,q[nt*3+2]=F.b}O.setAttribute("color",new ue(q,3)),N.push(O);const st=new vt(O,this.assets.terrainMaterial);if(st.castShadow=this.quality.shadowsEnabled,st.receiveShadow=!0,A.add(st),S.length>0){const nt=new Ue;nt.setAttribute("position",new ue(M,3)),nt.setAttribute("normal",new ue(y,3)),nt.setAttribute("uv",new ue(v,2)),nt.setAttribute("aStreamData",new ue(C,3)),nt.setIndex(new ue(S,1)),nt.computeBoundingSphere(),N.push(nt);const St=new vt(nt,this.assets.streamMaterial);St.renderOrder=1,A.add(St)}const it=this.network.getSegmentsForTileBounds(X,X+Oe,V,V+Oe,18);this.scatterRichTaiwanEcology(A,w,_,E,X,V,z,i,o,a,l,u,h,p,f,g,x,et,it,H),this.root.add(A),this.tiles.set(R,{key:R,tx:e,tz:n,centerX:X+Oe*.5,centerZ:V+Oe*.5,group:A,canopyGroup:w,trunkGroup:_,understoryGroup:E,heights:o,flow:l,geometries:N})}scatterRichTaiwanEcology(t,e,n,i,o,r,a,c,l,u,h,p,f,g,x,m,d,M,y,v){const C=new Map;for(const B of zc)C.set(B,[]);const S=(B,O)=>{C.get(B).push(O)},R=[],A=[],w=[],_=[],E=(B,O)=>{const et=lt(Math.floor(B),0,c-2),q=lt(Math.floor(O),0,c-2),F=B-et,G=O-q,st=q*c+et,it=st+1,nt=st+c,St=nt+1,Mt=l[st]*(1-F)*(1-G)+l[it]*F*(1-G)+l[nt]*(1-F)*G+l[St]*F*G,tt=Math.min(l[st],l[it],l[nt],l[St]),Pt=M.getY(st)*(1-F)*(1-G)+M.getY(it)*F*(1-G)+M.getY(nt)*(1-F)*G+M.getY(St)*F*G,Ct=Math.max(u[st],u[it],u[nt],u[St]),D=Math.max(h[st],h[it],h[nt],h[St]),$t=Math.max(p[st],p[it],p[nt],p[St]),dt=Math.max(f[st],f[it],f[nt],f[St]),ft=Math.max(g[st],g[it],g[nt],g[St]),$=Math.max(x[st],x[it],x[nt],x[St]),xt=Math.max(m[st],m[it],m[nt],m[St]),ot=Math.max(d[st],d[it],d[nt],d[St]);return{h:Mt,minH:tt,slope:1-lt(Pt,0,1),er:Ct,fl:D,cut:$t,alluvial:dt,grassP:ft,gorgeP:$,scree:xt,wf:ot}},N=(B,O,et)=>{for(let q=0;q<y.length;q++){const F=y[q],G=Math.max(et,F.halfWidth+et-3.7),st=Math.min(F.x0,F.x1)-G-4,it=Math.max(F.x0,F.x1)+G+4;if(B<st||B>it)continue;const nt=Math.min(F.z0,F.z1)-G-4,St=Math.max(F.z0,F.z1)+G+4;if(O<nt||O>St)continue;const Mt=F.x1-F.x0,tt=F.z1-F.z0,Pt=Mt*Mt+tt*tt||1,Ct=lt(((B-F.x0)*Mt+(O-F.z0)*tt)/Pt,0,1),D=Nt(F.isTunnel0,F.isTunnel1,Ct),$t=Nt(F.portalDist0,F.portalDist1,Ct);if(D>.5&&$t>16)continue;const dt=F.x0+Mt*Ct,ft=F.z0+tt*Ct,$=D>.5?G+6.5:G;if((B-dt)*(B-dt)+(O-ft)*(O-ft)<$*$)return!0}return!1},z=Math.round(3950*this.quality.treeMultiplier),X=y.length>0?Math.round(950*this.quality.treeMultiplier):0,V=z+X;for(let B=0;B<V;B++){let O,et;const q=B>=z;if(q){const Lt=y[Math.floor(v()*y.length)],se=v(),oe=v()*Math.PI*2,me=14+v()*58,K=Nt(Lt.x0,Lt.x1,se)+Math.cos(oe)*me,kt=Nt(Lt.z0,Lt.z1,se)+Math.sin(oe)*me;if(O=(K-o)/a,et=(kt-r)/a,O<1||O>c-3||et<1||et>c-3)continue}else O=1+v()*(c-3),et=1+v()*(c-3);const F=o+O*a,G=r+et*a;if(N(F,G,11.8))continue;const st=E(O,et);if(st.fl>88||st.slope>.65||st.cut>.65||st.alluvial>.58&&v()<.58)continue;const it=Tn+st.h;if(st.scree>.65&&it>2820&&v()>.25)continue;const nt=Nt(3120,2940,st.grassP),St=1-Xt(nt-150,nt+95,it);if(v()>St)continue;const Mt=Xt(2580,2880,it),tt=1-Xt(2540,2780,it),Pt=lt(Xt(18,78,st.fl)+st.wf*.8+(1-Mt)*.25,0,1),Ct=tt*(st.slope<.48?.95:.32),D=Nt(1.55,.78,Mt),$t=Nt(.55,2.25,Mt),dt=Nt(.48,1.58,Mt)*(.75+Xt(.18,.52,st.slope)*.85),ft=.68+Xt(.16,.48,st.scree+st.grassP*.45)*.95,$=.78*(.6+Pt*.7),xt=Nt(2.75,1,Mt)*(q?1.25:1),ot=.7*(1-Math.abs(Mt-.45)*.9),P=.34*Nt(1,.5,Mt),b=1.05+(st.cut>.12?.85:0),J=tt*Pt*.75,ht=Ct+D+$t+dt+ft+$+xt+ot+P+b+J;let ct=v()*ht,j="alpineOak";(ct-=Ct)<=0?j="redCypress":(ct-=D)<=0?j="hinokiCypress":(ct-=$t)<=0?j="taiwanFir":(ct-=dt)<=0?j="taiwanHemlock":(ct-=ft)<=0?j="taiwanPine":(ct-=$)<=0?j="taiwanSpruce":(ct-=xt)<=0?j="alpineOak":(ct-=ot)<=0?j="taiwanBeech":(ct-=P)<=0?j="redMaple":(ct-=b)<=0?j="taiwanAlder":j="treeFern",j==="redCypress"&&N(F,G,15)&&(j="alpineOak");const zt=Nt(1.18,.78,Xt(2420,2980,it)),bt=(.78+v()*.56)*zt,Bt=.84+v()*.26,ae=(v()-.5)*.08;let wt=bt*(.94+v()*.28),Dt=bt*(.88+v()*.34),Gt=.95;const Zt=new W(Bt*(.96+ae),Bt*1,Bt*(.94-ae*.5));switch(j){case"redCypress":wt=bt*(.88+v()*.36),Dt=bt*(.88+v()*.38),Gt=1.2;break;case"taiwanHemlock":case"taiwanPine":wt=bt*(.98+v()*.32),Dt=bt*(.85+v()*.28);break;case"taiwanSpruce":wt=bt*(.88+v()*.24),Dt=bt*(.94+v()*.32);break;case"alpineOak":wt=bt*(1.02+v()*.36),Dt=bt*(.86+v()*.32);break;case"treeFern":wt=(.78+v()*.46)*Nt(1.08,.78,Mt),Dt=(.76+v()*.48)*Nt(1.08,.78,Mt),Gt=.55;break}S(j,{pos:new L(F,st.minH-Gt,G),rotY:v()*Math.PI*2,sx:wt,sy:Dt,tint:Zt})}const H=Math.round(3150*this.quality.grassMultiplier);for(let B=0;B<H;B++){let O,et;const q=y.length>0&&B<H*.34;if(q){const $=y[Math.floor(v()*y.length)],xt=v(),ot=v()*Math.PI*2,P=9+v()*55,b=Nt($.x0,$.x1,xt)+Math.cos(ot)*P,J=Nt($.z0,$.z1,xt)+Math.sin(ot)*P;if(O=(b-o)/a,et=(J-r)/a,O<1||O>c-3||et<1||et>c-3)continue}else O=1+v()*(c-3),et=1+v()*(c-3);const F=o+O*a,G=r+et*a;if(N(F,G,7.2))continue;const st=E(O,et);if(st.fl>98||st.slope>.78)continue;const it=Tn+st.h,nt=Xt(2640,2920,it),St=lt(1-nt*.65+st.wf*.9+Xt(15,78,st.fl)*.6,.25,1.4),Mt=1.05+nt*1.15,tt=1.65+(q?.65:0),Pt=St*(1.55+(st.cut>.12?1.15:0)),Ct=St*(1-nt*.6)*.85,D=Mt+tt+Pt+Ct;let $t=v()*D;const dt=.85+v()*.25,ft=new W(dt*.96,dt*1,dt*.94);if(($t-=Mt)<=0){const $=.72+v()*.92;S("yushanJuniper",{pos:new L(F,st.minH-.45,G),rotY:v()*Math.PI*2,sx:$*(.92+v()*.36),sy:$*(.76+v()*.36),tint:ft})}else if(($t-=tt)<=0){const $=.78+v()*.96;S("alpineRhododendron",{pos:new L(F,st.minH-.45,G),rotY:v()*Math.PI*2,sx:$*(.95+v()*.38),sy:$*(.82+v()*.36),tint:ft})}else if(($t-=Pt)<=0){const $=.76+v()*1.02;S("ravineFern",{pos:new L(F,st.minH-.25,G),rotY:v()*Math.PI*2,sx:$*(.92+v()*.36),sy:$*(.8+v()*.38),tint:ft})}else{const $=.72+v()*.88;S("giantAroid",{pos:new L(F,st.minH-.26,G),rotY:v()*Math.PI*2,sx:$*(.9+v()*.34),sy:$*(.84+v()*.34),tint:ft})}}const rt=Math.round(3100*this.quality.grassMultiplier);for(let B=0;B<rt;B++){let O,et;if(y.length>0&&B<rt*.26){const $t=y[Math.floor(v()*y.length)],dt=v(),ft=v()*Math.PI*2,$=7+v()*52,xt=Nt($t.x0,$t.x1,dt)+Math.cos(ft)*$,ot=Nt($t.z0,$t.z1,dt)+Math.sin(ft)*$;if(O=(xt-o)/a,et=(ot-r)/a,O<1||O>c-3||et<1||et>c-3)continue}else O=1+v()*(c-3),et=1+v()*(c-3);const F=o+O*a,G=r+et*a;if(N(F,G,5.2))continue;const st=E(O,et);if(st.fl>88||st.slope>.78)continue;const it=Tn+st.h,nt=lt(Xt(2660,2960,it)+st.grassP*.45,0,1),St=.85+v()*.25,Mt=new W(St*.96,St*1,St*.94),tt=1.75+nt*1.1,Pt=1.25+nt*.95;let D=v()*(tt+Pt+.45);if((D-=tt)<=0){const $t=.76+v()*.86;S("yushanCane",{pos:new L(F,st.minH-.22,G),rotY:v()*Math.PI*2,sx:$t*(.95+v()*.42),sy:$t*(.72+v()*.36),tint:Mt})}else if((D-=Pt)<=0){const $t=.74+v()*.82;S("alpineMiscanthus",{pos:new L(F,st.minH-.2,G),rotY:v()*Math.PI*2,sx:$t*(.92+v()*.38),sy:$t*(.76+v()*.36),tint:Mt})}else{const $t=.7+v()*.72;S("alpineWildflower",{pos:new L(F,st.minH-.22,G),rotY:v()*Math.PI*2,sx:$t*(.92+v()*.34),sy:$t*(.74+v()*.32),tint:Mt})}}const k=Math.round(125*this.quality.treeMultiplier);for(let B=0;B<k;B++){const O=1+v()*(c-3),et=1+v()*(c-3),q=o+O*a,F=r+et*a;if(N(q,F,6.2))continue;const G=E(O,et);if(G.er<.35&&G.gorgeP<.42&&G.scree<.25||G.slope>.46)continue;const st=.55+v()*1.4,it=G.scree>.25?.94+v()*.26:.74+v()*.32;R.push({pos:new L(q,G.minH-st*.42,F),rotY:v()*Math.PI*2,sx:st*(.85+v()*.48),sy:st*(.58+v()*.42),tint:new W(it*1.02,it,it*.98)})}let U=0;for(let B=2;B<c-2;B+=2)for(let O=2;O<c-2;O+=2){const et=B*c+O,q=h[et],F=d[et],G=1-lt(M.getY(et),0,1);if(F>.32&&G>.24&&U<14&&v()<.25){const Ct=o+O*a,D=r+B*a;N(Ct,D,8)||(U++,_.push({pos:new L(Ct,l[et]+4.5,D),rotY:v()*Math.PI*2,sx:.75+v()*.95,sy:.75+v()*.95,tint:new W(1,1,1)}))}if(q<Fc||v()>.34)continue;const st=O+(v()-.5),it=B+(v()-.5),nt=o+st*a,St=r+it*a;if(N(nt,St,6.5))continue;const Mt=E(st,it);if(Mt.slope>.36)continue;const tt=.55+v()*1.15,Pt=.8+v()*.28;A.push({pos:new L(nt,Mt.minH-tt*.38,St),rotY:v()*Math.PI*2,sx:tt*(.85+v()*.45),sy:tt*(.52+v()*.36),tint:new W(Pt,Pt*1.02,Pt*1.05)})}if(v()<.16)for(let B=0;B<18;B++){const O=6+v()*(c-12),et=6+v()*(c-12),q=o+O*a,F=r+et*a;if(N(q,F,22))continue;const G=E(O,et);if(Tn+G.h>2740&&G.slope<.16&&G.fl<35&&G.scree<.25){w.push({pos:new L(q,G.minH+.1,F),rotY:v()*Math.PI*2,sx:1,sy:1,tint:new W(1,1,1)});break}}for(const B of zc){const O=C.get(B);if(O.length===0)continue;const et=this.assets.floraCatalog[B],q=qv.has(B)?i:e;et.trunkGeo&&et.trunkMat&&this.addInstanced(n,et.trunkGeo,et.trunkMat,O,this.quality.shadowsEnabled,!1),this.addInstanced(q,et.foliageGeo,et.foliageMat,O,!1,et.useFoliageTint)}if(this.addInstanced(i,this.assets.boulderGeometry,this.assets.boulderMaterial,R,this.quality.shadowsEnabled,!0),this.addInstanced(i,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,A,!1,!0),this.addInstanced(t,this.assets.cabinGeometry,this.assets.cabinMaterial,w,this.quality.shadowsEnabled,!1),_.length>0){const B=this.addInstanced(i,this.assets.waterfallSprayGeometry,this.assets.waterfallSprayMaterial,_,!1,!1);B&&(B.renderOrder=3)}}addInstanced(t,e,n,i,o,r){if(i.length===0)return null;const a=new Pn(e,n,i.length),c=new xe,l=new Cn,u=new L,h=new L(0,1,0);for(let p=0;p<i.length;p++){const f=i[p];l.setFromAxisAngle(h,f.rotY),u.set(f.sx,f.sy,f.sx),c.compose(f.pos,l,u),a.setMatrixAt(p,c),r&&a.setColorAt(p,f.tint)}return a.instanceMatrix.needsUpdate=!0,r&&a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.computeBoundingSphere(),a.frustumCulled=!0,a.castShadow=o,a.receiveShadow=!1,t.add(a),a}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function $v(){const s={uTime:{value:0},uSunDir:{value:new L(.4,.55,-.6)},uSunColor:{value:new W("#ffd8a2")},uSkyColor:{value:new W("#649cd2")},uGroundBounce:{value:new W("#1e2c22")},uFogColor:{value:new W("#b6cde0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0},uNightFactor:{value:0},uCloudBandY:{value:490},uCloudBandIntensity:{value:.15},uCloudTopColor:{value:new W("#fff2de")}};return{material:new an({uniforms:s,side:Zn,depthWrite:!0,vertexShader:`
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

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vBiome;
      varying vec3 vOcc;

      ${Nn}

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
    `}),uniforms:s}}function Zv(s,t,e){const n=`wuling-foliage-v7-lightshadow-${e.swayStrength.toFixed(3)}-${e.swayHeightScale.toFixed(2)}-${e.sssStrength.toFixed(3)}`;s.customProgramCacheKey=()=>n,s.onBeforeCompile=i=>{i.uniforms.uTime=t.uTime,i.uniforms.uRainFactor=t.uRainFactor,i.uniforms.uFogFactor=t.uFogFactor,i.uniforms.uSunDir=t.uSunDir,i.uniforms.uSunColor=t.uSunColor,i.uniforms.uMistBaseY=t.uMistBaseY,i.uniforms.uMistBandStrength=t.uMistBandStrength,i.uniforms.uMistColor=t.uMistColor,i.uniforms.uFogDensity=t.uFogDensity;const o=e.swayStrength.toFixed(4),r=(1/Math.max(.25,e.swayHeightScale)).toFixed(4),a=e.sssStrength.toFixed(4);i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         uniform float uRainFactor;
         varying vec3 vFolWorldPos;
         varying float vCrownHeight;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         float tipFactor = clamp(position.y * ${r}, 0.0, 1.0);
         vCrownHeight = tipFactor;
         #ifdef USE_INSTANCING
           vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
         #else
           vec3 instOrigin = vec3(0.0);
         #endif
         float gust = 1.0 + uRainFactor * 0.65;
         float phase = uTime * 1.65 + instOrigin.x * 0.17 + instOrigin.z * 0.13;
         float bend = (sin(phase) + 0.35 * sin(phase * 2.1 + 1.3)) * ${o} * gust * tipFactor * tipFactor;
         transformed.x += bend;
         transformed.z += bend * 0.58;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         #ifdef USE_INSTANCING
           vFolWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
         #else
           vFolWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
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
         varying vec3 vFolWorldPos;
         varying float vCrownHeight;
         ${Nn}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
         #ifdef DOUBLE_SIDED
           normal = normalize(vNormal);
           nonPerturbedNormal = normal;
         #endif`).replace("#include <color_fragment>",`#include <color_fragment>
         // Soft crown vertical gradient (deeper foliage under-canopy, fresher sunlit tips)
         float crownAO = mix(0.76, 1.08, vCrownHeight);
         float folWet = clamp(uRainFactor * 0.88 + uFogFactor * 0.25, 0.0, 1.0);
         diffuseColor.rgb *= crownAO * mix(vec3(1.0), vec3(0.74, 0.84, 0.80), folWet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
         totalEmissiveRadiance += diffuseColor.rgb * uSunColor * backLit * sunUp * (${a} * 1.45 * (0.55 + 0.75 * vCrownHeight));`).replace("#include <fog_fragment>",`#ifdef USE_FOG
           // Unified single-pass display-space height + distance mist matching terrain 1:1
           float fmDist = length(vFolWorldPos - cameraPosition);
           float fhBelow = max(0.0, (uMistBaseY + 125.0) - vFolWorldPos.y);
           float fBand = clamp(fhBelow / 175.0, 0.0, 1.0);
           float fDistFog = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
           float fValFog = (1.0 - exp(-fmDist * 0.0020 * uMistBandStrength)) * fBand * fBand;
           float fUnified = clamp(max(fDistFog, fValFog * 0.82), 0.0, 0.94);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fUnified);
         #endif`)}}function Jv(s){const t={uTime:{value:0},uSunDir:{value:new L(.85,.25,-.45)},uRainFactor:{value:0},uFogFactor:{value:0},uMistBaseY:{value:320},uMistBandStrength:{value:.12},uMistColor:{value:new W("#b6cde0")},uFogDensity:{value:18e-5},uCliffDiff:{value:s.pbrCliffRock.diff},uCliffNor:{value:s.pbrCliffRock.nor},uMossDiff:{value:s.pbrForestMoss.diff},uMossNor:{value:s.pbrForestMoss.nor},uGrassDiff:{value:s.pbrAlpineGrass.diff},uGrassNor:{value:s.pbrAlpineGrass.nor},uPaleScreeDiff:{value:s.pbrPaleScree.diff}},e=new Ht({vertexColors:!0,roughness:.97,metalness:0,flatShading:!1});return e.customProgramCacheKey=()=>"wuling-terrain-v6-lightshadow",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uMistBaseY=t.uMistBaseY,n.uniforms.uMistBandStrength=t.uMistBandStrength,n.uniforms.uMistColor=t.uMistColor,n.uniforms.uFogDensity=t.uFogDensity,n.uniforms.uCliffDiff=t.uCliffDiff,n.uniforms.uCliffNor=t.uCliffNor,n.uniforms.uMossDiff=t.uMossDiff,n.uniforms.uMossNor=t.uMossNor,n.uniforms.uGrassDiff=t.uGrassDiff,n.uniforms.uGrassNor=t.uGrassNor,n.uniforms.uPaleScreeDiff=t.uPaleScreeDiff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         uniform sampler2D uCliffDiff;
         uniform sampler2D uCliffNor;
         uniform sampler2D uMossDiff;
         uniform sampler2D uMossNor;
         uniform sampler2D uGrassDiff;
         uniform sampler2D uPaleScreeDiff;
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;
         varying vec3 vTerrainOcc;
         ${Nn}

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
         diffuseColor.rgb *= mix(1.0, mix(0.76, 0.56, finalRockWeight), wetDarken);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
         roughnessFactor = clamp(mix(mix(0.98, 0.90, rCliff), mix(0.64, 0.28, rCliff), rWet), 0.24, 0.99);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
         reflectedLight.indirectSpecular *= specAtten * skyAO;`).replace("#include <fog_fragment>",`#ifdef USE_FOG
           float tDist = length(vGeoWorldPos - cameraPosition);
           float hBelow = max(0.0, (uMistBaseY + 125.0) - vGeoWorldPos.y);
           float valleyBand = clamp(hBelow / 175.0, 0.0, 1.0);
           float distFog = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
           float valleyFog = (1.0 - exp(-tDist * 0.0020 * uMistBandStrength)) * valleyBand * valleyBand;
           float unifiedFog = clamp(max(distFog, valleyFog * 0.82), 0.0, 0.94);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, unifiedFog);
         #endif`)},{material:e,uniforms:t}}function Kv(){const s={uTime:{value:0},uSunDir:{value:new L(.4,.6,-.6)},uSunColor:{value:new W("#ffe4be")},uSkyColor:{value:new W("#6ca2d4")},uFogColor:{value:new W("#b8cee0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0}};return{material:new an({transparent:!0,depthWrite:!1,side:$e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:s,vertexShader:`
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

      ${Nn}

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
    `}),uniforms:s}}function jv(s){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSkyColor:{value:new W("#7ca6c8")},uSunDir:{value:new L(.4,.5,-.6)},uSunColor:{value:new W("#fff2dc")},uHeadlightPos:{value:new L},uHeadlightDir:{value:new L(0,0,-1)},uHeadlightOn:{value:0},uAsphaltMicro:{value:s.pbrAsphalt.diff}},e=new Ht({map:s.roadColor,roughnessMap:s.roadRoughness,bumpMap:s.roadBump,bumpScale:.032,roughness:.9,metalness:.02});return e.customProgramCacheKey=()=>"wuling-wet-asphalt-v3-lightshadow",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uSkyColor=t.uSkyColor,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uSunColor=t.uSunColor,n.uniforms.uHeadlightPos=t.uHeadlightPos,n.uniforms.uHeadlightDir=t.uHeadlightDir,n.uniforms.uHeadlightOn=t.uHeadlightOn,n.uniforms.uAsphaltMicro=t.uAsphaltMicro,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vRoadWorldPos;
         varying vec3 vRoadWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vRoadWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vRoadWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
         varying vec3 vRoadWorldPos;
         varying vec3 vRoadWorldNormal;
         ${Nn}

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
         }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         float rWet2 = clamp(uRainFactor + uFogFactor * 0.18, 0.0, 1.0);
         float pMask2 = uRainFactor > 0.02 ? smoothstep(0.46, 0.72, wVNoise(vRoadWorldPos.xz * 0.14 + vec2(3.1, -4.7))) * uRainFactor : 0.0;
         roughnessFactor = clamp(mix(max(roughnessFactor, 0.84), mix(0.42, 0.16, pMask2), rWet2), 0.14, 0.96);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
         }`)},{material:e,uniforms:t}}function Qv(s){const{material:t,uniforms:e}=jv(s),{material:n,uniforms:i}=Jv(s),{material:o,uniforms:r}=$v(),{material:a,uniforms:c}=Kv(),l={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSunDir:{value:new L(.4,.6,-.6)},uSunColor:{value:new W("#fff4df")},uMistBaseY:{value:360},uMistBandStrength:{value:.45},uMistColor:{value:new W("#9ab2c2")},uFogDensity:{value:8e-4}},u=[],h=[],p=Gt=>(u.push(Gt),Gt),f=Gt=>(h.push(Gt),Gt),g=f(new Ht({map:s.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),x=f(new Ht({color:new W("#a4a8a4"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Rt(.45,.45),roughnessMap:s.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:$e})),m=f(new Ht({color:new W("#b4b8b2"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Rt(.55,.55),roughnessMap:s.pbrConcreteMoss.rough,roughness:.88,metalness:.03,side:$e})),d=f(new Ht({map:s.tunnelLiner,roughness:.84,metalness:.04,side:$e})),M=f(new Ht({color:new W("#9ea59d"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Rt(.85,.85),roughnessMap:s.pbrConcreteMoss.rough,roughness:.92,metalness:.02,side:$e})),y=f(new Ht({color:"#282e32",roughness:.55,metalness:.5})),v=f(new Ht({color:"#fff5dc",emissive:"#ffda8c",emissiveIntensity:3.2,roughness:.2})),C=f(new Ht({color:"#d2f4e2",emissive:"#34d399",emissiveIntensity:1.5,roughness:.25})),S=f(new Ht({map:s.tunnelClearanceSign,emissiveMap:s.tunnelClearanceSign,emissive:"#ffe082",emissiveIntensity:.28,roughness:.42})),R=f(new Ht({color:"#c2cacf",roughness:.36,metalness:.64,side:$e})),A=f(new Ht({color:"#70787e",roughness:.6,metalness:.5})),w=f(new Ht({color:"#f59e1d",emissive:"#ffaa1e",emissiveIntensity:.25,roughness:.25,metalness:.15})),_=(Gt,Zt)=>f(new Ht({map:Gt.diff,normalMap:Gt.nor,normalScale:new Rt(1,1),roughnessMap:Gt.rough,color:new W(Zt),roughness:.94,metalness:0})),E=_(s.pbrCypressBark,"#9c8372"),N=_(s.pbrHinokiBark,"#a68d76"),z=_(s.pbrPineBark,"#8f7562"),X=_(s.pbrHardwoodBark,"#9a9086"),V=_(s.pbrCypressBark,"#524438"),H=(Gt,Zt,Lt,se,oe,me="#ffffff")=>{const K=f(new Ht({map:Gt,color:new W(me),vertexColors:!0,alphaTest:Zt,side:$e,roughness:.9,metalness:0}));return Zv(K,l,{swayStrength:Lt,swayHeightScale:se,sssStrength:oe}),K},rt=H(s.cypressScaleAlpha,.36,.14,14,.18),k=H(s.firBoughAlpha,.36,.13,12,.18),U=H(s.firBoughAlpha,.36,.12,14,.16,"#dbe8dc"),B=H(s.pineNeedleTuftAlpha,.34,.15,11,.2),O=H(s.broadleafCanopyAlpha,.36,.16,9.5,.22),et=H(s.broadleafCanopyAlpha,.36,.18,8.5,.24,"#e2ebd2"),q=H(s.mapleLeafAlpha,.36,.17,9,.24),F=H(s.beechGoldenLeafAlpha,.36,.16,9.5,.24),G=H(s.rhododendronBloomAlpha,.36,.1,2.4,.2),st=H(s.fernFrondAlpha,.34,.12,1.8,.28),it=H(s.giantAroidLeafAlpha,.34,.11,1.6,.24),nt=H(s.yushanCaneMatAlpha,.32,.18,1.4,.28),St=H(s.miscanthusPlumeAlpha,.3,.22,1.9,.3),Mt=H(s.alpineWildflowerAlpha,.34,.12,1.4,.22),tt=H(s.cypressScaleAlpha,.36,.08,2.2,.18,"#dce6d4"),Pt={redCypress:{id:"redCypress",trunkGeo:p(t1()),trunkMat:E,foliageGeo:p(e1()),foliageMat:rt,castShadow:!0,useFoliageTint:!0},hinokiCypress:{id:"hinokiCypress",trunkGeo:p(n1()),trunkMat:N,foliageGeo:p(i1()),foliageMat:rt,castShadow:!0,useFoliageTint:!0},taiwanFir:{id:"taiwanFir",trunkGeo:p(s1()),trunkMat:N,foliageGeo:p(o1()),foliageMat:k,castShadow:!0,useFoliageTint:!0},taiwanHemlock:{id:"taiwanHemlock",trunkGeo:p(r1()),trunkMat:z,foliageGeo:p(a1()),foliageMat:k,castShadow:!0,useFoliageTint:!0},taiwanPine:{id:"taiwanPine",trunkGeo:p(l1()),trunkMat:z,foliageGeo:p(c1()),foliageMat:B,castShadow:!0,useFoliageTint:!0},taiwanSpruce:{id:"taiwanSpruce",trunkGeo:p(h1()),trunkMat:N,foliageGeo:p(u1()),foliageMat:U,castShadow:!0,useFoliageTint:!0},redMaple:{id:"redMaple",trunkGeo:p(Hr(5,.24)),trunkMat:X,foliageGeo:p(Fo(4.4,5.4)),foliageMat:q,castShadow:!1,useFoliageTint:!0},taiwanBeech:{id:"taiwanBeech",trunkGeo:p(Hr(5.6,.28)),trunkMat:X,foliageGeo:p(Fo(4.9,6.2)),foliageMat:F,castShadow:!1,useFoliageTint:!0},alpineOak:{id:"alpineOak",trunkGeo:p(Hr(5.8,.34)),trunkMat:X,foliageGeo:p(Fo(5.2,6.4)),foliageMat:O,castShadow:!0,useFoliageTint:!0},taiwanAlder:{id:"taiwanAlder",trunkGeo:p(d1()),trunkMat:X,foliageGeo:p(Fo(3.8,5.8)),foliageMat:et,castShadow:!1,useFoliageTint:!0},treeFern:{id:"treeFern",trunkGeo:p(f1()),trunkMat:V,foliageGeo:p(p1()),foliageMat:st,castShadow:!1,useFoliageTint:!0},yushanJuniper:{id:"yushanJuniper",trunkGeo:null,trunkMat:null,foliageGeo:p(m1()),foliageMat:tt,castShadow:!1,useFoliageTint:!0},alpineRhododendron:{id:"alpineRhododendron",trunkGeo:null,trunkMat:null,foliageGeo:p(g1()),foliageMat:G,castShadow:!1,useFoliageTint:!0},ravineFern:{id:"ravineFern",trunkGeo:null,trunkMat:null,foliageGeo:p(v1()),foliageMat:st,castShadow:!1,useFoliageTint:!0},giantAroid:{id:"giantAroid",trunkGeo:null,trunkMat:null,foliageGeo:p(x1()),foliageMat:it,castShadow:!1,useFoliageTint:!0},yushanCane:{id:"yushanCane",trunkGeo:null,trunkMat:null,foliageGeo:p(Vr(1.75,1.32)),foliageMat:nt,castShadow:!1,useFoliageTint:!0},alpineMiscanthus:{id:"alpineMiscanthus",trunkGeo:null,trunkMat:null,foliageGeo:p(Vr(1.85,1.88)),foliageMat:St,castShadow:!1,useFoliageTint:!0},alpineWildflower:{id:"alpineWildflower",trunkGeo:null,trunkMat:null,foliageGeo:p(Vr(1.25,1.02)),foliageMat:Mt,castShadow:!1,useFoliageTint:!0}},Ct=p(M1()),D=f(new Ht({vertexColors:!0,map:s.pbrPaleScree.diff,normalMap:s.pbrPaleScree.nor,normalScale:new Rt(.85,.85),roughness:.9,metalness:.05,flatShading:!0})),$t=p(y1()),dt=f(new Ht({vertexColors:!0,map:s.pbrCliffRock.diff,roughness:.36,metalness:.12,flatShading:!1})),ft=p(_1()),$=f(new Ht({vertexColors:!0,roughness:.84,metalness:.12})),xt=p(new Fe(18,16)),ot=f(new Ii({map:s.mistWispAlpha,color:new W("#dfebf2"),transparent:!0,opacity:.42,depthWrite:!1,side:$e})),P=p(new Ft(.16,.045,.18)),b=f(new Ht({color:"#f4b420",emissive:"#ffaa14",emissiveIntensity:.15,roughness:.3,metalness:.2})),J=f(new Ht({color:"#eef2f0",emissive:"#e6f2ff",emissiveIntensity:.12,roughness:.3,metalness:.2})),ht=f(new Ht({map:s.chevronRight,emissiveMap:s.chevronRight,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),ct=f(new Ht({map:s.chevronLeft,emissiveMap:s.chevronLeft,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),j=f(new Ht({map:s.goreChevron,emissiveMap:s.goreChevron,emissive:"#ffd044",emissiveIntensity:.14,roughness:.4,metalness:.1})),zt=f(new Ht({color:"#8c9498",roughness:.55,metalness:.55})),bt=f(new Ht({color:"#e65d1e",emissive:"#ff7226",emissiveIntensity:.1,roughness:.4})),Bt=f(new Ht({color:"#e85f1c",roughness:.45,metalness:.12})),ae=f(new Ht({color:"#c8d4dc",roughness:.08,metalness:.92})),wt=[E,N,z,X,V];return{roadMaterial:t,wetAsphaltUniforms:e,roadStencilMaterial:g,terrainMaterial:n,terrainUniforms:i,distantMountainMaterial:o,distantMountainUniforms:r,concreteCurbMaterial:x,bridgeConcreteMaterial:m,tunnelLinerMaterial:d,tunnelPortalMaterial:M,tunnelLightFixtureMaterial:y,tunnelLightEmissiveMaterial:v,tunnelMarkerMaterial:C,tunnelClearanceMaterial:S,guardrailSteelMaterial:R,guardrailPostMaterial:A,guardrailDiscMaterial:w,streamMaterial:a,streamUniforms:c,floraCatalog:Pt,boulderGeometry:Ct,boulderMaterial:D,riverBoulderGeometry:$t,riverBoulderMaterial:dt,cabinGeometry:ft,cabinMaterial:$,waterfallSprayGeometry:xt,waterfallSprayMaterial:ot,catEyeAmberMaterial:b,catEyeWhiteMaterial:J,catEyeGeometry:P,chevronRightMaterial:ht,chevronLeftMaterial:ct,goreChevronMaterial:j,signPostMaterial:zt,delineatorMaterial:bt,mirrorHoodMaterial:Bt,mirrorGlassMaterial:ae,foliageUniforms:l,setReflectorGlow:(Gt,Zt,Lt)=>{const se=Math.max(Gt,Zt*.65,Lt*.52);b.emissiveIntensity=.14+se*2.5,J.emissiveIntensity=.12+se*2,w.emissiveIntensity=.22+se*2.2,ht.emissiveIntensity=.08+se*.78,ct.emissiveIntensity=.08+se*.78,j.emissiveIntensity=.14+se*.9,bt.emissiveIntensity=.08+se*.9,M.roughness=.92-Lt*.36,D.roughness=.9-Lt*.44;for(const oe of wt)oe.roughness=.94-Lt*.34},dispose:()=>{t.dispose(),n.dispose(),o.dispose(),a.dispose();for(const Gt of u)Gt.dispose();for(const Gt of h)Gt.dispose()}}}function kn(s){let t=0;const e=s.map(c=>{const l=c.index?c.toNonIndexed():c.clone();if(!l.attributes.uv){const u=l.attributes.position.count;l.setAttribute("uv",new ue(new Float32Array(u*2),2))}return l.computeVertexNormals(),t+=l.attributes.position.count,c.dispose(),l}),n=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*2);let r=0;for(const c of e){const l=c.attributes.position,u=c.attributes.normal,h=c.attributes.uv;for(let p=0;p<l.count;p++){const f=(r+p)*3,g=(r+p)*2;n[f]=l.getX(p),n[f+1]=l.getY(p),n[f+2]=l.getZ(p),i[f]=u.getX(p),i[f+1]=u.getY(p),i[f+2]=u.getZ(p),o[g]=h.getX(p),o[g+1]=h.getY(p)}r+=l.count,c.dispose()}const a=new Ue;return a.setAttribute("position",new ue(n,3)),a.setAttribute("normal",new ue(i,3)),a.setAttribute("uv",new ue(o,2)),a}function sl(s){let t=0;const e=s.map(({geo:l,color:u})=>{const h=l.index?l.toNonIndexed():l.clone();return t+=h.attributes.position.count,l.dispose(),{g:h,color:u}}),n=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t*2);let a=0;for(const{g:l,color:u}of e){l.computeVertexNormals();const h=l.attributes.position,p=l.attributes.normal,f=l.attributes.uv;for(let g=0;g<h.count;g++){const x=(a+g)*3,m=(a+g)*2,d=h.getY(g),M=p.getY(g);n[x]=h.getX(g),n[x+1]=d,n[x+2]=h.getZ(g),i[x]=p.getX(g),i[x+1]=M,i[x+2]=p.getZ(g),f&&(r[m]=f.getX(g),r[m+1]=f.getY(g));const y=.84+Math.max(0,M)*.16+Math.min(.14,Math.max(0,d*.012));o[x]=Math.min(1,u.r*y),o[x+1]=Math.min(1,u.g*y),o[x+2]=Math.min(1,u.b*y)}a+=h.count,l.dispose()}const c=new Ue;return c.setAttribute("position",new ue(n,3)),c.setAttribute("normal",new ue(i,3)),c.setAttribute("color",new ue(o,3)),c.setAttribute("uv",new ue(r,2)),c}function gn(s,t,e,n=.56,i=.44){const o=kn(s),r=o.attributes.position,a=o.attributes.normal,c=new Float32Array(r.count*3),l=1/Math.max(.5,e);for(let u=0;u<r.count;u++){const h=r.getX(u),p=r.getY(u),f=r.getZ(u),g=h,x=(p-t)*.85,m=f;let d=g,M=x+e*i,y=m;const v=Math.hypot(d,M,y)||1;d/=v,M/=v,y/=v,a.setXYZ(u,d,M,y);const C=Math.min(1,Math.hypot(g,x,m)*l),S=Math.min(1,Math.max(0,(p-(t-e*.9))/(e*1.85))),R=Math.min(1.06,n+(1-n)*(C*.55+S*.45));c[u*3]=R,c[u*3+1]=R,c[u*3+2]=R}return o.setAttribute("color",new ue(c,3)),o}function mn(s,t,e,n,i,o,r){const a=i*1.16,c=o*1.12;for(let l=0;l<2;l++){const u=new Fe(a,c);u.rotateX(l===0?.22:-.22),u.rotateY(r+l*1.57),u.translate(t,e,n),s.push(u)}}function t1(){const s=[],t=new Se(.55,1.15,10.5,6);t.translate(0,3.6,0),s.push(t);const e=new Se(.2,.55,8.2,5);return e.rotateZ(.03),e.translate(.12,12.2,.04),s.push(e),kn(s)}function e1(){const s=[];return[{x:0,y:7.6,z:0,w:6.8,h:5.4},{x:2.3,y:9.2,z:1.5,w:5.4,h:4.5},{x:-2.2,y:9.6,z:1.2,w:5.4,h:4.5},{x:.2,y:11.4,z:-2.2,w:5.4,h:4.5},{x:.1,y:14.8,z:.1,w:5.8,h:5}].forEach((e,n)=>mn(s,e.x,e.y,e.z,e.w,e.h,n*1.17)),gn(s,11,6.2,.54,.48)}function n1(){const s=new Se(.1,.36,11.5,5);return s.translate(0,4.4,0),kn([s])}function i1(){const s=[];return[{x:0,y:4.4,z:0,w:5.8,h:5},{x:1.2,y:6,z:.8,w:4.5,h:4.2},{x:-1.1,y:6.4,z:-.8,w:4.5,h:4.2},{x:0,y:8.8,z:0,w:4.4,h:4.4},{x:0,y:12.2,z:0,w:3.1,h:3.6}].forEach((e,n)=>mn(s,e.x,e.y,e.z,e.w,e.h,n*.93)),gn(s,8,5.2,.54,.5)}function s1(){const s=new Se(.08,.3,10.2,5);return s.translate(0,3.8,0),kn([s])}function o1(){const s=[];return[{x:0,y:3.8,z:0,w:5.6,h:4.4},{x:1.2,y:5.4,z:-.9,w:4.2,h:3.8},{x:-1.2,y:5.8,z:.9,w:4.2,h:3.8},{x:0,y:8.2,z:0,w:4.2,h:3.8},{x:0,y:10.8,z:0,w:2.9,h:3.2}].forEach((e,n)=>mn(s,e.x,e.y,e.z,e.w,e.h,n*1.29)),gn(s,7.2,4.6,.54,.48)}function r1(){const s=[],t=new Se(.24,.44,5.4,6);t.rotateZ(.16),t.translate(.32,1.6,0),s.push(t);const e=new Se(.14,.24,4.8,6);return e.rotateZ(-.14),e.rotateX(.08),e.translate(.55,6.2,.2),s.push(e),kn(s)}function a1(){const s=[];return[{x:1.9,y:6.2,z:.9,w:4.6,h:3.4},{x:-1.5,y:7,z:1.3,w:4.4,h:3.4},{x:.3,y:7.4,z:-1.8,w:4.6,h:3.4},{x:.4,y:8.8,z:.2,w:5.4,h:3.8}].forEach((e,n)=>mn(s,e.x,e.y,e.z,e.w,e.h,n*1.41)),gn(s,7.4,4.2,.56,.52)}function l1(){const s=[],t=new Se(.22,.38,6,6);t.rotateZ(-.13),t.translate(-.28,2,0),s.push(t);const e=new Se(.1,.22,4.8,6);return e.rotateZ(.2),e.translate(-.1,6.8,.1),s.push(e),kn(s)}function c1(){const s=[];return[{x:1.7,y:6.8,z:1.2,w:4.4,h:3.4},{x:-1.8,y:7.4,z:.7,w:4.4,h:3.4},{x:.2,y:8.2,z:-1.7,w:4.4,h:3.4},{x:.1,y:9.4,z:.1,w:5,h:3.8}].forEach((e,n)=>mn(s,e.x,e.y,e.z,e.w,e.h,n*1.07)),gn(s,8,4,.58,.5)}function h1(){const s=new Se(.06,.28,12.2,6);return s.translate(0,4.8,0),kn([s])}function u1(){const s=[];return[{x:0,y:3.2,z:0,w:4.4,h:4},{x:.8,y:5.6,z:.5,w:3.8,h:3.6},{x:-.7,y:6,z:-.6,w:3.8,h:3.6},{x:0,y:8.6,z:0,w:3.4,h:3.4},{x:0,y:11,z:0,w:2.6,h:3},{x:0,y:13,z:0,w:1.9,h:2.6}].forEach((e,n)=>mn(s,e.x,e.y,e.z,e.w,e.h,n*.87)),gn(s,7.6,4.8,.54,.48)}function Hr(s,t){const e=[],n=s*.72,i=new Se(t*.48,t,n,6);i.translate(0,n*.5-1.1,0),e.push(i);for(let o=0;o<3;o++){const r=o/3*Math.PI*2+.5,a=new Se(t*.22,t*.44,n*.56,5);a.translate(0,n*.28,0),a.rotateX(.58),a.rotateY(r),a.translate(0,n*.62-.5,0),e.push(a)}return kn(e)}function d1(){const s=[];for(let t=0;t<2;t++){const e=new Se(.08,.17,6.2,5);e.rotateZ(t===0?.08:-.1),e.translate(t===0?.22:-.24,2.1,0),s.push(e)}return kn(s)}function Fo(s,t){const e=[],n=t*.78,i=s*1.28;return[{x:0,y:n,z:0,w:i,h:i*.92},{x:i*.34,y:n-.85,z:i*.22,w:i*.86,h:i*.8},{x:-i*.34,y:n-.8,z:-i*.2,w:i*.86,h:i*.8},{x:-.1,y:n+1.35,z:.1,w:i*.84,h:i*.78}].forEach((r,a)=>mn(e,r.x,r.y,r.z,r.w,r.h,a*1.13)),gn(e,n+.1,i*.68,.56,.46)}function f1(){const s=new Se(.13,.24,4.4,6);return s.rotateZ(.06),s.translate(.1,1.4,0),kn([s])}function p1(){const s=[];return mn(s,.2,3.65,0,4.2,2.35,.2),mn(s,.2,4.05,0,3.6,2,1.3),gn(s,3.7,2.2,.62,.55)}function m1(){const s=[];return mn(s,0,1.15,0,3.25,2.45,.2),mn(s,.85,.9,.45,2.55,1.95,1.25),gn(s,1,1.9,.58,.5)}function g1(){const s=[];return mn(s,0,1.35,0,3.55,2.85,.15),mn(s,.9,1.08,.5,2.75,2.3,1.1),gn(s,1.2,2.05,.58,.48)}function v1(){const s=[];for(let t=0;t<2;t++){const e=new Fe(2.35,1.75);e.translate(0,.74,0),e.rotateX(.16),e.rotateY(t*1.57+.2),s.push(e)}return gn(s,.75,1.35,.66,.65)}function x1(){const s=[];for(let t=0;t<2;t++){const e=new Fe(2.25,1.95);e.translate(0,.84,0),e.rotateX(.14),e.rotateY(t*1.57+.4),s.push(e)}return gn(s,.85,1.35,.62,.6)}function Vr(s,t){const e=[],n=s*1.24,i=t*1.1;for(let o=0;o<2;o++){const r=new Fe(n,i,1,1);r.translate(0,i*.46,0),r.rotateY(o*1.57+.18),e.push(r)}return gn(e,i*.45,Math.max(n,i)*.62,.68,.85)}function M1(){const s=[],t=new tr(1,1);t.scale(1.28,.76,1.05);const e=t.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),o=e.getY(n),r=e.getZ(n),a=.85+.3*Math.sin(i*5.2+r*3.8+o*4.1);e.setXYZ(n,i*a,o*(.9+.16*Math.cos(i*4)),r*a)}return t.computeVertexNormals(),s.push({geo:t,color:new W("#8e918c")}),sl(s)}function y1(){const s=[],t=new Ka(1,1);return t.scale(1.25,.56,1.04),s.push({geo:t,color:new W("#3a4246")}),sl(s)}function _1(){const s=[],t=new W("#8c7450"),e=new W("#52422d"),n=new W("#28443c"),i=new W("#6b706d"),o=new Ft(8.6,2.6,6.2);o.translate(0,-.5,0),s.push({geo:o,color:i});const r=new Ft(8.2,3.1,5.8);r.translate(0,2.2,0),s.push({geo:r,color:t});const a=new Ft(9.2,.24,3.8);a.rotateX(.32),a.translate(0,4.2,-1.65),s.push({geo:a,color:n});const c=new Ft(9.2,.24,3.8);c.rotateX(-.32),c.translate(0,4.2,1.65),s.push({geo:c,color:n});const l=new Ft(1.2,2.1,.15);l.translate(-1.4,1.75,2.95),s.push({geo:l,color:e});for(const u of[1.2,2.8]){const h=new Ft(1.05,.88,.14);h.translate(u,2.3,2.95),s.push({geo:h,color:new W("#263238")})}return sl(s)}class S1{root=new he;network;assets;tileManager;distantLOD;textures;quality;roadChunks=new Map;junctionVisuals=new Map;lastStreamX=Number.NaN;lastStreamZ=Number.NaN;lastStreamGraphVer=-1;cloudSeaMesh;cloudSeaMaterial;cloudSeaUniforms;valleyMistMesh=null;valleyMistMat;valleyMistUniforms;valleyMistSeeds=[];forestMistMesh=null;forestMistMat;forestMistUniforms;forestMistSeeds=[];rainSystem;tunnelLightNear;tunnelLightAhead;tmpMat=new xe;tmpQuat=new Cn;tmpPos=new L;tmpScale=new L;yAxis=new L(0,1,0);constructor(t,e,n){this.textures=e,this.quality=n,this.network=new wc(t),this.assets=Qv(e),this.tileManager=new Yv(t,this.network,this.assets,n),this.root.add(this.tileManager.root),this.distantLOD=new Lv(this.network.tectonic,this.assets.distantMountainMaterial,this.tileManager.getCoverageRadiusMeters()),this.root.add(this.distantLOD.root);const{mesh:i,material:o,uniforms:r}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=o,this.cloudSeaUniforms=r,this.root.add(this.cloudSeaMesh);const a=Pc();this.valleyMistMat=a.material,this.valleyMistUniforms=a.uniforms;const c=Pc();this.forestMistMat=c.material,this.forestMistUniforms=c.uniforms,this.rebuildMistSystems(n.cloudPuffs);const l=n.id==="low"?1400:n.id==="ultra"?3600:2600;this.rainSystem=Jg(l),this.root.add(this.rainSystem.mesh),this.tunnelLightNear=new Wl(16767126,0,44,1.35),this.tunnelLightAhead=new Wl(16767126,0,52,1.35),this.root.add(this.tunnelLightNear,this.tunnelLightAhead);const u=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(u),this.distantLOD.update(u,!0),this.updateStreaming(this.network.rootEdgeId,0,u,!0)}resetSeed(t){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.network=new wc(t),this.lastStreamX=Number.NaN,this.lastStreamZ=Number.NaN,this.lastStreamGraphVer=-1,this.tileManager.resetWorld(t,this.network),this.distantLOD.setTectonicField(this.network.tectonic);const e=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(e),this.distantLOD.update(e,!0),this.updateStreaming(this.network.rootEdgeId,0,e,!0)}teleportPrime(t,e,n){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.primeAround(n),this.distantLOD.update(n,!0),this.updateStreaming(t,e,n,!0)}setQuality(t,e,n,i){const o=t.cloudPuffs!==this.quality.cloudPuffs;this.quality=t,o&&this.rebuildMistSystems(t.cloudPuffs),this.tileManager.setQuality(t,i),this.distantLOD.setInnerClearRadius(this.tileManager.getCoverageRadiusMeters()),this.distantLOD.update(i,!0),this.updateStreaming(e,n,i,!0)}updateStreaming(t,e,n,i=!1){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.updateStreaming(n,i),this.tileManager.updateTileLOD(n),this.distantLOD.update(n,!1);const o=this.network.getGraphVersion();if(!i&&o===this.lastStreamGraphVer){const h=n.x-this.lastStreamX,p=n.z-this.lastStreamZ;if(h*h+p*p<576)return}this.lastStreamX=n.x,this.lastStreamZ=n.z,this.lastStreamGraphVer=o;const r=this.quality.id==="ultra"?620:this.quality.id==="low"?380:460,a=r+140,c=r*r,l=a*a;for(const[h,p]of this.roadChunks.entries()){const f=p.centerPos.x-n.x,g=p.centerPos.z-n.z;f*f+g*g>l&&(this.root.remove(p.group),p.dispose(),this.roadChunks.delete(h))}const u=this.network.sample(t,0);for(const h of this.network.edges.values()){if(n.x<h.minX-r||n.x>h.maxX+r||n.z<h.minZ-r||n.z>h.maxZ+r)continue;const p=Math.floor(h.minS/Gs),f=Math.ceil(h.length/Gs)-1;for(let g=p;g<=f;g++){const x=`${h.id}:${g}`;if(this.roadChunks.has(x))continue;const m=Math.min(h.length,Math.max(h.minS,(g+.5)*Gs));h.sample(m,u);const d=u.position.x-n.x,M=u.position.z-n.z;if(d*d+M*M<=c){const y=new Iv(h,g,this.assets,this.textures);this.roadChunks.set(x,y),this.root.add(y.group)}}}for(const[h,p]of this.junctionVisuals.entries()){const f=this.network.getJunction(h);(!f||(f.x-n.x)**2+(f.z-n.z)**2>l)&&(this.disposeJunctionVisual(p),this.junctionVisuals.delete(h))}for(const h of this.network.junctions.values())if(!(!h.expanded||this.junctionVisuals.has(h.id))&&(h.x-n.x)**2+(h.z-n.z)**2<=c){const p=this.buildJunctionVisual(h);p&&(this.junctionVisuals.set(h.id,p),this.root.add(p.group))}}buildJunctionVisual(t){if(t.parentEdgeId===null||t.leftEdgeId===null||t.rightEdgeId===null)return null;const e=this.network.edges.get(t.parentEdgeId),n=this.network.edges.get(t.leftEdgeId),i=this.network.edges.get(t.rightEdgeId);if(!e||!n||!i)return null;const o=new he,r=[],a=[],c=Math.max(20,e.length-64),l=e.sample(c);if(l.tunnelFactor<.1){const R=new he;R.position.copy(l.position);const A=new xe().makeBasis(l.right,l.up,l.tangent.clone().negate());R.quaternion.setFromRotationMatrix(A);const w=l.halfWidth+1.1,_=new Se(.14,.17,7.8,8),E=new Ft(w*2+.6,.28,.28),N=new Ft(6.6,1.88,.14);r.push(_,E,N);const z=new vt(_,this.assets.signPostMaterial);z.position.set(-w,3.4,0);const X=new vt(_,this.assets.signPostMaterial);X.position.set(w,3.4,0);const V=new vt(E,this.assets.signPostMaterial);V.position.set(0,6.55,0);const H=this.textures.getForkGantryTexture(t.name,n.route.code,n.destinationName,i.route.code,i.destinationName),rt=new Ht({map:H,emissiveMap:H,emissive:new W("#d8f8e8"),emissiveIntensity:.28,roughness:.42});a.push(rt);const k=new vt(N,rt);k.position.set(0,6.55,.18),R.add(z,X,V,k),o.add(R)}const u=n.sample(36),h=i.sample(36),p=u.position.clone().lerp(h.position,.5),f=u.tangent.clone().add(h.tangent).normalize(),g=new L().crossVectors(f,new L(0,1,0)).normalize(),x=new L().crossVectors(g,f).normalize(),m=new he;m.position.copy(p),m.quaternion.setFromRotationMatrix(new xe().makeBasis(g,x,f.clone().negate()));const d=new Se(.55,.95,.44,6),M=new Se(.055,.06,2.25,8),y=new Ft(.98,.98,.08);r.push(d,M,y);const v=new vt(d,this.assets.concreteCurbMaterial);v.position.set(0,.12,0);const C=new vt(M,this.assets.signPostMaterial);C.position.set(0,1.1,-.05);const S=new vt(y,this.assets.goreChevronMaterial);return S.position.set(0,1.98,.02),m.add(v,C,S),o.add(m),{junctionId:t.id,group:o,geometries:r,materials:a}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,o,r,a,c,l,u,h,p){const f=o.rainFactor*(1-a*.95);this.assets.setReflectorGlow(Math.max(o.nightFactor,a*.85),o.fogFactor,f);const g=a>.02;if(this.tunnelLightNear.visible=g,this.tunnelLightAhead.visible=g,g){const R=this.network.sample(c,l+5),A=this.network.sample(c,l+26);this.tunnelLightNear.position.copy(R.position).addScaledVector(R.up,5.1),this.tunnelLightAhead.position.copy(A.position).addScaledVector(A.up,5.1),this.tunnelLightNear.intensity=a*28,this.tunnelLightAhead.intensity=a*24}const x=this.assets.terrainUniforms;x.uTime.value=e,x.uSunDir.value.copy(o.sunDir),x.uRainFactor.value=o.rainFactor,x.uFogFactor.value=o.fogFactor,x.uMistBaseY.value=o.mistBaseY,x.uMistBandStrength.value=o.mistBandStrength,x.uMistColor.value.copy(o.horizonFogColor),x.uFogDensity.value=o.fogDensity;const m=this.assets.distantMountainUniforms;m.uTime.value=e,m.uSunDir.value.copy(o.sunDir),m.uSunColor.value.copy(o.sunColor),m.uSkyColor.value.copy(o.skyColor),m.uGroundBounce.value.copy(o.groundBounceColor),m.uFogColor.value.copy(o.horizonFogColor),m.uFogDensity.value=o.fogDensity,m.uMistBaseY.value=o.mistBaseY,m.uMistBandStrength.value=o.mistBandStrength,m.uRainFactor.value=o.rainFactor,m.uNightFactor.value=o.nightFactor,m.uCloudBandY.value=n.y-Nt(68,-22,lt(o.rainFactor+o.fogFactor,0,1)),m.uCloudBandIntensity.value=o.cloudBandIntensity,m.uCloudTopColor.value.copy(o.cloudTopColor);const d=this.assets.wetAsphaltUniforms;d.uTime.value=e,d.uRainFactor.value=f,d.uFogFactor.value=o.fogFactor*(1-a*.9),d.uSkyColor.value.copy(o.skyColor),d.uSunDir.value.copy(o.sunDir),d.uSunColor.value.copy(o.sunColor),d.uHeadlightPos.value.copy(u),d.uHeadlightDir.value.copy(h),d.uHeadlightOn.value=p?1:0;const M=this.assets.streamUniforms;M.uTime.value=e,M.uSunDir.value.copy(o.sunDir),M.uSunColor.value.copy(o.sunColor),M.uSkyColor.value.copy(o.skyColor),M.uFogColor.value.copy(o.horizonFogColor),M.uFogDensity.value=o.fogDensity,M.uMistBaseY.value=o.mistBaseY,M.uMistBandStrength.value=o.mistBandStrength,M.uRainFactor.value=o.rainFactor;const y=this.assets.foliageUniforms;y.uTime.value=e,y.uRainFactor.value=o.rainFactor,y.uFogFactor.value=o.fogFactor,y.uSunDir.value.copy(o.sunDir),y.uSunColor.value.copy(o.sunColor),y.uMistBaseY.value=o.mistBaseY,y.uMistBandStrength.value=o.mistBandStrength,y.uMistColor.value.copy(o.horizonFogColor),y.uFogDensity.value=o.fogDensity,this.assets.waterfallSprayMaterial.color.copy(o.cloudTopColor),this.assets.waterfallSprayMaterial.opacity=.34+o.rainFactor*.24+o.fogFactor*.14;const v=r==="cloudsea"?.9:r==="fog"?.82:r==="rain"?.7:0;if(this.cloudSeaMesh.visible=v>.015,this.cloudSeaMesh.visible){const R=r==="cloudsea"?n.y-88:r==="fog"?n.y-34:n.y-62;this.cloudSeaMesh.position.set(n.x,ks.lerp(this.cloudSeaMesh.position.y,R,Math.min(1,t*1.4)),n.z);const A=this.cloudSeaUniforms;A.uTime.value=e,A.uWorldOffset.value.set(n.x,n.z),A.uSunDir.value.copy(o.sunDir),A.uTopColor.value.copy(o.cloudTopColor),A.uShadowColor.value.copy(o.cloudShadowColor),A.uFogColor.value.copy(o.horizonFogColor),A.uOpacity.value=v}const C=(r==="rain"?.5:r==="fog"?.58:r==="cloudsea"?.4:0)*(1-a*.92);this.updateMistLayer(this.valleyMistMesh,this.valleyMistUniforms,this.valleyMistSeeds,e,n,i,o,C,1150,n.y-(r==="rain"?22:r==="fog"?8:95));const S=(r==="rain"?.36:r==="fog"?.46:r==="cloudsea"?.08:0)*(1-a*.95);if(this.updateMistLayer(this.forestMistMesh,this.forestMistUniforms,this.forestMistSeeds,e,n,i,o,S,360,n.y+8),this.rainSystem.mesh.visible=f>.02,this.rainSystem.mesh.visible){this.rainSystem.mesh.position.copy(i),this.rainSystem.uniforms.uTime.value=e,this.rainSystem.uniforms.uOpacity.value=f*.54,this.rainSystem.uniforms.uColor.value.copy(o.cloudTopColor).lerp(new W("#dbe9f4"),.4);const R=Math.sin(e*.38)*3.8-5.2;this.rainSystem.uniforms.uWindVec.value.set(R,-38,-3.2)}}updateMistLayer(t,e,n,i,o,r,a,c,l,u){if(t&&(t.visible=c>.015,!!t.visible)){e.uTime.value=i,e.uColor.value.copy(a.cloudTopColor),e.uShadowColor.value.copy(a.cloudShadowColor),e.uSunDir.value.copy(a.sunDir),e.uOpacity.value=c,e.uFogColor.value.copy(a.horizonFogColor),e.uFogDensity.value=a.fogDensity;for(let h=0;h<n.length;h++){const p=n[h],f=p.x+i*p.speedX,g=p.z+i*p.speedZ,x=f+Math.round((o.x-f)/l)*l,m=g+Math.round((o.z-g)/l)*l,d=Math.sin(i*p.liftSpeed+p.phase)*12,M=u+p.y+d;this.tmpPos.set(x,M,m);const y=Math.atan2(r.x-x,r.z-m);this.tmpQuat.setFromAxisAngle(this.yAxis,y),this.tmpScale.set(p.scaleX,p.scaleY,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(h,this.tmpMat)}t.instanceMatrix.needsUpdate=!0}}createCloudSeaBlanket(){const t=new Fe(12800,12800,40,40);t.rotateX(-Math.PI*.5);const{material:e,uniforms:n}=Dv(),i=new vt(t,e);return i.position.y=320,i.renderOrder=2,{mesh:i,material:e,uniforms:n}}rebuildMistSystems(t){this.valleyMistMesh&&(this.root.remove(this.valleyMistMesh),this.valleyMistMesh.geometry.dispose(),this.valleyMistMesh=null),this.forestMistMesh&&(this.root.remove(this.forestMistMesh),this.forestMistMesh.geometry.dispose(),this.forestMistMesh=null);const e=Math.max(16,Math.round(t*.82)),n=Math.max(10,Math.round(t*.45)),i=new Fe(1,1),o=new Float32Array(e);this.valleyMistSeeds=[];for(let c=0;c<e;c++)o[c]=Math.random(),this.valleyMistSeeds.push({x:(Math.random()-.5)*1150,y:(Math.random()-.45)*130,z:(Math.random()-.5)*1150,scaleX:190+Math.random()*260,scaleY:72+Math.random()*96,speedX:3.5+Math.random()*6.5,speedZ:1.5+Math.random()*4.5,liftSpeed:.14+Math.random()*.16,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});i.setAttribute("aMistSeed",new $o(o,1)),this.valleyMistMesh=new Pn(i,this.valleyMistMat,e),this.valleyMistMesh.frustumCulled=!1,this.valleyMistMesh.renderOrder=4,this.root.add(this.valleyMistMesh);const r=new Fe(1,1),a=new Float32Array(n);this.forestMistSeeds=[];for(let c=0;c<n;c++)a[c]=Math.random(),this.forestMistSeeds.push({x:(Math.random()-.5)*360,y:(Math.random()-.35)*44,z:(Math.random()-.5)*360,scaleX:62+Math.random()*78,scaleY:26+Math.random()*34,speedX:4.5+Math.random()*7.5,speedZ:2+Math.random()*5,liftSpeed:.22+Math.random()*.2,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});r.setAttribute("aMistSeed",new $o(a,1)),this.forestMistMesh=new Pn(r,this.forestMistMat,n),this.forestMistMesh.frustumCulled=!1,this.forestMistMesh.renderOrder=5,this.root.add(this.forestMistMesh)}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}disposeJunctionVisual(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose();for(const e of t.materials)e.dispose()}clearAllJunctionVisuals(){for(const t of this.junctionVisuals.values())this.disposeJunctionVisual(t);this.junctionVisuals.clear()}dispose(){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.tileManager.dispose(),this.distantLOD.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.valleyMistMesh&&this.valleyMistMesh.geometry.dispose(),this.valleyMistMat.dispose(),this.forestMistMesh&&this.forestMistMesh.geometry.dispose(),this.forestMistMat.dispose(),this.rainSystem.dispose()}}const pe=(s,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,te={brandCrest:(s=20)=>pe('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',s),scene:()=>pe('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>pe('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>pe('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>pe('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>pe('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>pe('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>pe('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>pe('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>pe('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>pe('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>pe('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(s=16)=>pe('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',s),shuffle:(s=16)=>pe('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',s),reset:(s=16)=>pe('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',s),close:(s=18)=>pe('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',s),sunrise:(s=16)=>pe('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',s),sun:(s=16)=>pe('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',s),sunset:(s=16)=>pe('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',s),twilight:(s=16)=>pe('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',s),stars:(s=16)=>pe('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',s),cloudSea:(s=16)=>pe('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',s),fog:(s=16)=>pe('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',s),rain:(s=16)=>pe('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',s),music:(s=16)=>pe('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',s),minus:(s=14)=>pe('<path d="M5 12h14"/>',s),plus:(s=14)=>pe('<path d="M12 5v14"/><path d="M5 12h14"/>',s),chevronLeft:(s=20)=>pe('<path d="M15 18l-6-6 6-6"/>',s),chevronRight:(s=20)=>pe('<path d="M9 18l6-6-6-6"/>',s),map:(s=18)=>pe('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',s),forkLeft:(s=16)=>pe('<path d="M16 19v-6.5a4 4 0 0 0-1.2-2.8L9 4"/><path d="M9 9.5V4h5.5"/>',s),forkRight:(s=16)=>pe('<path d="M8 19v-6.5a4 4 0 0 1 1.2-2.8L15 4"/><path d="M15 9.5V4H9.5"/>',s),locate:(s=16)=>pe('<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',s),teleport:(s=15)=>pe('<path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',s),navRoute:(s=15)=>pe('<path d="M3 11l19-8-8 19-2.8-8.2L3 11z"/>',s),menu:(s=18)=>pe('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',s),download:(s=17)=>pe('<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/>',s),bolt:(s=17)=>pe('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',s),drift:(s=17)=>pe('<path d="M4 18c2-5 6-8 12-9"/><path d="M9 19c1.5-3.5 4.5-6 9-6.8"/><path d="M15 5l4 3-3.5 3.5"/>',s)},Bc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class w1{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;pwaInstallReady=!1;pwaInstalled=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elInstallDockBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elMlSpeed;elMlUnit;elMobileMenuBtn;elTimeSliderVal=null;elTimeSliderInput=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.pwaInstalled=window.matchMedia("(display-mode: standalone)").matches||!!window.navigator.standalone,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}setPwaInstallState(t,e=!1){this.pwaInstallReady=t,this.pwaInstalled=e||this.pwaInstalled,this.elInstallDockBtn.classList.toggle("pwa-ready",t&&!this.pwaInstalled),this.elInstallDockBtn.classList.toggle("hidden-pwa",this.pwaInstalled),(this.activeDrawer==="menu"||this.activeDrawer==="settings")&&this.renderDrawer()}mountSkeleton(){this.root.innerHTML=`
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
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elInstallDockBtn=this.root.querySelector("#btn-install-pwa"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.elMlSpeed=this.root.querySelector("#ml-speed"),this.elMlUnit=this.root.querySelector("#ml-speed-unit"),this.elMobileMenuBtn=this.root.querySelector("#btn-mobile-menu"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elMobileMenuBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer?this.closeDrawer():this.toggleDrawer("menu")}),this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.elInstallDockBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.root.querySelector("#btn-open-map").addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const n=(this.tRight?1:0)-(this.tLeft?1:0);this.actions.onTouchInput(n,this.tGas?1:0,this.tBrake?1:0,!1)},e=(n,i)=>{const o=this.root.querySelector(n);if(!o)return;const r=a=>{a&&this.actions.onUserInteraction(),o.classList.toggle("pressed",a),i(a),t()};o.addEventListener("pointerdown",a=>{a.preventDefault();try{o.setPointerCapture(a.pointerId)}catch{}r(!0)}),o.addEventListener("pointerup",()=>r(!1)),o.addEventListener("pointercancel",()=>r(!1))};e("#touch-left",n=>this.tLeft=n),e("#touch-right",n=>this.tRight=n),e("#touch-gas",n=>this.tGas=n),e("#touch-brake",n=>this.tBrake=n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(n=>{const i=n.dataset.tab===this.activeDrawer;n.setAttribute("aria-expanded",i?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help");const e=this.activeDrawer!==null;this.elMobileMenuBtn.setAttribute("aria-expanded",e?"true":"false"),this.elMobileMenuBtn.classList.toggle("active",e)}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?te.audioMuted():te.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=Bc[t.cameraMode]);const n=t.speedUnit==="mph"?"MPH":"KM/H";this.elSpeedUnit.textContent=n,this.elMlUnit.textContent=n,this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1,o=t.speedKmh*i;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const r=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${r}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=o.toFixed(1),this.elMlSpeed.textContent=String(Math.round(o)),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const a=this.elHeadlightChip.querySelector("span");if(a){const c=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";a.textContent=c}if(t.upcomingCurvePoints.length>1){let c="";for(let l=0;l<t.upcomingCurvePoints.length;l++){const u=t.upcomingCurvePoints[l],h=(u.x*42).toFixed(1),p=(-u.y*52).toFixed(1);c+=l===0?`M ${h} ${p}`:` L ${h} ${p}`}this.elCurvePath.setAttribute("d",c)}this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=Wr(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="menu"){t="雲嶺 3275 · 駕駛選單";const i=this.settings.headlightMode==="auto"?"車燈：自動":this.settings.headlightMode==="on"?"車燈：常亮":"車燈：關閉";e=`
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
              <span>${Bc[this.settings.cameraMode]}</span>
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
      `}else if(this.activeDrawer==="scene"){t="高山場景與天象";const i=[{id:"dawn",label:"晨曦雲海",icon:te.sunrise()},{id:"noon",label:"晴朗高山",icon:te.sun()},{id:"sunset",label:"金紅夕陽",icon:te.sunset()},{id:"twilight",label:"紫暮藍調",icon:te.twilight()},{id:"night",label:"暗空星空",icon:te.stars()}],o=[{id:"clear",label:"晴朗通透",icon:te.sun()},{id:"cloudsea",label:"雲海山嵐",icon:te.cloudSea()},{id:"fog",label:"午後濃霧",icon:te.fog()},{id:"rain",label:"高山細雨",icon:te.rain()}],r=[{id:"off",label:"關閉"},{id:"light",label:"稀疏"},{id:"medium",label:"適中"},{id:"busy",label:"繁忙"}];e=`
        <div class="control-group">
          <div class="control-row-head">
            <span>高山天色預設（快捷鍵 1–5）</span>
          </div>
          <div class="choice-grid choice-grid-5">
            ${i.map(a=>`
              <button type="button" class="choice-btn ${this.settings.lightingPreset===a.id?"selected":""}" data-lighting="${a.id}">
                ${a.icon}
                <span>${a.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>太陽時辰微調</span>
            <span class="control-val-mono" id="drawer-time-val">${Wr(this.settings.timeOfDay)}</span>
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
          <div class="control-row-head"><span>山谷氣候與雲海</span></div>
          <div class="choice-grid choice-grid-4">
            ${o.map(a=>`
              <button type="button" class="choice-btn ${this.settings.weatherPreset===a.id?"selected":""}" data-weather="${a.id}">
                ${a.icon}
                <span>${a.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>雙向山道車流密度</span></div>
          <div class="choice-grid choice-grid-4">
            ${r.map(a=>`
              <button type="button" class="choice-btn ${this.settings.trafficDensity===a.id?"selected":""}" data-traffic="${a.id}">
                <span>${a.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>無限山路種子碼（Seed）</span></div>
          <form class="seed-input-row" id="seed-form">
            <input type="text" class="seed-input" id="seed-input" value="${b1(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
            <button type="submit" class="action-pill-btn primary">套用路段</button>
            <button type="button" class="action-pill-btn" id="btn-random-seed" title="隨機生成全新台灣山道">
              ${te.shuffle()}<span>換條山路</span>
            </button>
          </form>
        </div>
      `}else if(this.activeDrawer==="vehicle"){t="載具與塗裝";const i=[{id:"coupe",label:"雲嶺 GT 跑車",sub:"流線雙門 · 靈敏操控",icon:te.vehicle()},{id:"moto",label:"稜線流線重機",sub:"動態傾角 · 景觀座艙",icon:te.moto()},{id:"coach",label:"合歡觀光巴士",sub:"沉穩巡航 · 高空視野",icon:te.coach()}],o=[{id:"auto",label:"自動感應"},{id:"on",label:"頭燈常亮"},{id:"off",label:"關閉頭燈"}];e=`
        <div class="control-group">
          <div class="control-row-head"><span>選擇載具</span></div>
          <div class="choice-grid choice-grid-3">
            ${i.map(r=>`
              <button type="button" class="choice-btn ${this.settings.vehicleType===r.id?"selected":""}" data-vehicle="${r.id}">
                ${r.icon}
                <span>${r.label}</span>
                <span class="choice-btn-sub">${r.sub}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>車身烤漆</span></div>
          <div class="swatch-row">
            ${Js.map(r=>`
              <button type="button" class="paint-swatch-btn ${this.settings.vehiclePaintId===r.id?"selected":""}" data-paint="${r.id}">
                <span class="swatch-dot" style="background:${r.hex}"></span>
                <span>${r.name}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>車燈模式（快捷鍵 L）</span></div>
          <div class="choice-grid choice-grid-3">
            ${o.map(r=>`
              <button type="button" class="choice-btn ${this.settings.headlightMode===r.id?"selected":""}" data-hl="${r.id}">
                <span>${r.label}</span>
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
            ${[{id:"chase",label:"追尾視角",sub:"寬景跟隨 · 推薦"},{id:"cockpit",label:"第一人稱座艙",sub:"車內動態儀表"},{id:"hood",label:"車頭視角",sub:"貼近公路標線"},{id:"orbit",label:"自由環繞",sub:"拖曳 360°＋滾輪縮放"}].map(o=>`
              <button type="button" class="choice-btn ${this.settings.cameraMode===o.id?"selected":""}" data-cam="${o.id}">
                <span>${o.label}</span>
                <span class="choice-btn-sub">${o.sub}</span>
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
      `;else if(this.activeDrawer==="settings"){t="畫質與系統設定";const i=["low","balanced","ultra"],o={low:"較低解析度 · 省電順暢",balanced:"動態陰影 · 推薦設定",ultra:"最高 18 種植被密度與視距"};e=`
        <div class="control-group">
          <div class="control-row-head">
            <span>繪圖畫質預設</span>
            <span class="control-val-mono" id="drawer-fps-val">-- FPS</span>
          </div>
          <div class="choice-grid choice-grid-3">
            ${i.map(r=>`
              <button type="button" class="choice-btn ${this.settings.quality===r?"selected":""}" data-quality="${r}">
                <span>${ns[r].label}</span>
                <span class="choice-btn-sub">${o[r]}</span>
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
          ${[["油門 / 煞車倒車","W S / ↑ ↓"],["左右轉向","A D / ← →"],["手煞車","Space"],["開啟互動地形地圖","M"],["自動巡航開關","E"],["增減巡航目標速","+ - / Q Z"],["切換四種鏡頭","C"],["切換車燈模式","L"],["隱藏介面攝影模式","H"],["回正至右側車道","R"],["快速切換五段天色 / 靜音","1–5 / N"]].map(([o,r])=>`<div class="shortcut-item"><span>${o}</span><kbd class="keycap">${r}</kbd></div>`).join("")}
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
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.elDrawerAnchor.querySelector("#drawer-back-menu")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer="menu",this.renderDrawer()}),this.activeDrawer==="menu")this.elDrawerAnchor.querySelector("#menu-autosteer")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elDrawerAnchor.querySelector("#menu-open-map")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elDrawerAnchor.querySelector("#menu-cycle-cam")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.elDrawerAnchor.querySelector("#menu-cycle-hl")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elDrawerAnchor.querySelector("#menu-toggle-mute")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#menu-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad(),this.closeDrawer()}),this.elDrawerAnchor.querySelector("#menu-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.elDrawerAnchor.querySelectorAll("[data-menu-nav]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer=t.dataset.menuNav,this.renderDrawer()})});else if(this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=Wr(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectTrafficDensity(t.dataset.traffic)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),o=this.elDrawerAnchor.querySelector("#vol-ambient-val"),r=this.elDrawerAnchor.querySelector("#vol-music-val"),a=()=>{this.actions.onUserInteraction();const c=Number(t?.value??this.settings.masterVolume),l=Number(e?.value??this.settings.ambientVolume),u=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(c*100)}%`),o&&(o.textContent=`${Math.round(l*100)}%`),r&&(r.textContent=`${Math.round(u*100)}%`),this.actions.onSetVolumes(c,l,u)};t?.addEventListener("input",a),e?.addEventListener("input",a),n?.addEventListener("input",a)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}),this.elDrawerAnchor.querySelector("#settings-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}))}}function Wr(s){const t=(s%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function b1(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Xr(s){let t="dawn",e=1/0;for(const[n,i]of Object.entries(Ph)){const o=Math.min(Math.abs(s-i),24-Math.abs(s-i));o<e&&(e=o,t=n)}return t}const Rn=1024,Wn=96;class T1{host;callbacks;network;isOpen=!1;reliefCache=new Map;maxCacheTiles=84;trail=[];minimapWrap;minimapCanvas;minimapCtx;elMiniRouteBadge;elMiniDestText;modalOverlay;fullCanvas;fullCtx;elFullMeta;elScaleLabel;elScaleBar;elClearNavBtn;elPopup;viewCenterX=0;viewCenterZ=0;zoomPxPerMeter=.085;isPanning=!1;panMoved=!1;panStartX=0;panStartY=0;panOriginWorldX=0;panOriginWorldZ=0;selectedJunctionId=null;hoveredJunctionId=null;vehX=0;vehZ=0;vehHeading=0;activeEdgeId=0;navPlan=null;constructor(t,e,n){this.host=t,this.network=e,this.callbacks=n,this.mountDOM(),this.bindEvents()}resetNetwork(t){this.network=t,this.reliefCache.clear(),this.trail=[],this.selectedJunctionId=null,this.hoveredJunctionId=null,this.navPlan=null,this.hidePopup()}setHudHidden(t){this.minimapWrap.classList.toggle("hidden-for-photo",t),t&&this.isOpen&&this.close()}open(){this.isOpen||(this.isOpen=!0,this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.add("open"),this.resizeFullCanvas(),this.renderFullMap(4))}close(){this.isOpen&&(this.isOpen=!1,this.isPanning=!1,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.remove("open"))}toggle(){this.isOpen?this.close():this.open()}mountDOM(){const t=document.createElement("div");t.className="map-system-root",t.innerHTML=`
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
                ${Vo.map(e=>`<span class="map-legend-chip"><i style="background:${e.mapColor}"></i>${e.code}</span>`).join("")}
                <span class="map-legend-chip"><i style="background:#53a8dc"></i>溪谷河流</span>
                <span class="map-legend-chip"><i class="legend-dash"></i>山岳隧道</span>
              </div>
              <div class="map-scale-wrap">
                <span id="map-scale-label">500 M</span>
                <div class="map-scale-bar" id="map-scale-bar"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.host.appendChild(t),this.minimapWrap=t.querySelector("#minimap-card"),this.minimapCanvas=t.querySelector("#minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.elMiniRouteBadge=t.querySelector("#mini-route-badge"),this.elMiniDestText=t.querySelector("#mini-dest-text"),this.modalOverlay=t.querySelector("#map-modal-overlay"),this.fullCanvas=t.querySelector("#map-full-canvas"),this.fullCtx=this.fullCanvas.getContext("2d"),this.elFullMeta=t.querySelector("#map-full-meta"),this.elScaleLabel=t.querySelector("#map-scale-label"),this.elScaleBar=t.querySelector("#map-scale-bar"),this.elClearNavBtn=t.querySelector("#btn-map-clear-nav"),this.elPopup=t.querySelector("#map-junction-popup")}bindEvents(){this.minimapWrap.addEventListener("click",()=>{this.callbacks.onUserInteraction(),this.open()}),this.minimapWrap.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open())}),this.modalOverlay.querySelector("#btn-map-close").addEventListener("click",()=>this.close()),this.modalOverlay.addEventListener("click",t=>{t.target===this.modalOverlay&&this.close()}),this.modalOverlay.querySelector("#btn-map-recenter").addEventListener("click",()=>{this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.renderFullMap(4)}),this.elClearNavBtn.addEventListener("click",()=>{this.callbacks.onClearNavTarget(),this.hidePopup()}),this.modalOverlay.querySelector("#btn-map-zoom-in").addEventListener("click",()=>{this.zoomPxPerMeter=lt(this.zoomPxPerMeter*1.32,.032,1.15),this.renderFullMap(3)}),this.modalOverlay.querySelector("#btn-map-zoom-out").addEventListener("click",()=>{this.zoomPxPerMeter=lt(this.zoomPxPerMeter/1.32,.032,1.15),this.renderFullMap(3)}),this.fullCanvas.addEventListener("pointerdown",t=>{t.button===0&&(this.fullCanvas.setPointerCapture(t.pointerId),this.isPanning=!0,this.panMoved=!1,this.panStartX=t.clientX,this.panStartY=t.clientY,this.panOriginWorldX=this.viewCenterX,this.panOriginWorldZ=this.viewCenterZ)}),this.fullCanvas.addEventListener("pointermove",t=>{const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(this.isPanning){const o=t.clientX-this.panStartX,r=t.clientY-this.panStartY;Math.hypot(o,r)>4&&(this.panMoved=!0,this.hidePopup()),this.viewCenterX=this.panOriginWorldX-o/this.zoomPxPerMeter,this.viewCenterZ=this.panOriginWorldZ-r/this.zoomPxPerMeter,this.renderFullMap(2)}else{const o=this.hitTestJunction(n,i),r=o?o.id:null;r!==this.hoveredJunctionId&&(this.hoveredJunctionId=r,this.fullCanvas.style.cursor=o?"pointer":"grab")}}),this.fullCanvas.addEventListener("pointerup",t=>{if(this.isPanning&&(this.isPanning=!1,!this.panMoved)){const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,o=this.hitTestJunction(n,i);o?this.showJunctionPopup(o,n,i):this.hidePopup()}}),this.fullCanvas.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.18:1/1.18;this.zoomPxPerMeter=lt(this.zoomPxPerMeter*e,.032,1.15),this.hidePopup(),this.renderFullMap(3)},{passive:!1}),window.addEventListener("resize",()=>{this.isOpen&&(this.resizeFullCanvas(),this.renderFullMap(2))})}resizeFullCanvas(){const t=this.fullCanvas.parentElement;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.fullCanvas.width=Math.round(n*e),this.fullCanvas.height=Math.round(i*e),this.fullCtx.setTransform(e,0,0,e,0,0)}worldToScreenFull(t,e){const n=this.fullCanvas.clientWidth||800,i=this.fullCanvas.clientHeight||540;return{sx:n*.5+(t-this.viewCenterX)*this.zoomPxPerMeter,sy:i*.5+(e-this.viewCenterZ)*this.zoomPxPerMeter}}hitTestJunction(t,e){let n=null,i=20;for(const o of this.network.junctions.values()){const r=this.worldToScreenFull(o.x,o.z),a=Math.hypot(r.sx-t,r.sy-e);a<i&&(i=a,n=o)}return n}hidePopup(){this.selectedJunctionId=null,this.elPopup.classList.add("hidden")}showJunctionPopup(t,e,n){this.selectedJunctionId=t.id;const i=this.fullCanvas.clientWidth||800,o=this.fullCanvas.clientHeight||540;t.expanded||this.network.expandJunction(t.id);const r=t.leftEdgeId!==null?this.network.edges.get(t.leftEdgeId):null,a=t.rightEdgeId!==null?this.network.edges.get(t.rightEdgeId):null,c=(Math.hypot(t.x-this.vehX,t.z-this.vehZ)/1e3).toFixed(2),l=this.network.findNavigationPlan(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${Math.round(t.altitudeMeters)}M · ${c}KM</span>
      </div>
      ${r&&a?`<div class="popup-branches">
               <span>↖ ${r.route.code} 往 ${r.destinationName}</span>
               <span>↗ ${a.route.code} 往 ${a.destinationName}</span>
             </div>`:""}
      <div class="popup-actions">
        ${l?`<button type="button" class="popup-btn primary" id="popup-nav-btn">${te.navRoute(14)}<span>導航至此</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-tp-btn">${te.teleport(14)}<span>傳送至此</span></button>
      </div>
    `;const u=lt(e+16,14,Math.max(14,i-236)),h=lt(n-36,14,Math.max(14,o-140));this.elPopup.style.left=`${u}px`,this.elPopup.style.top=`${h}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-nav-btn")?.addEventListener("click",()=>{this.callbacks.onSelectNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-tp-btn")?.addEventListener("click",()=>{if(t.parentEdgeId!==null){const p=this.network.getEdge(t.parentEdgeId);this.callbacks.onTeleportToEdge(p.id,Math.max(0,p.length-68),t.name)}else t.leftEdgeId!==null&&this.callbacks.onTeleportToEdge(t.leftEdgeId,12,t.name);this.close()})}getOrBuildReliefTile(t,e,n){const i=`${t},${e}`,o=this.reliefCache.get(i);if(o)return o;if(n.remaining<=0)return null;if(n.remaining--,this.reliefCache.size>=this.maxCacheTiles){const _=this.reliefCache.keys().next().value;_&&this.reliefCache.delete(_)}const r=document.createElement("canvas");r.width=Wn,r.height=Wn;const a=r.getContext("2d"),c=a.createImageData(Wn,Wn),l=c.data,u=t*Rn,h=e*Rn,p=Rn/Wn,f=Wn+2,g=new Float32Array(f*f),x=new Float32Array(f*f),m=new Float32Array(f*f),d=new Float32Array(f*f),M=this.network.tectonic;for(let _=0;_<f;_++){const E=h+(_-1)*p,N=_*f;for(let z=0;z<f;z++){const X=u+(z-1)*p,V=M.sampleFast(X,E);g[N+z]=V.y,x[N+z]=V.streamMask,m[N+z]=V.alluvialFloorMask,d[N+z]=V.screeMask}}const y=-.62,v=.72,C=-.52,S=Math.hypot(y,v,C),R=y/S,A=v/S,w=C/S;for(let _=0;_<Wn;_++){const E=(_+1)*f;for(let N=0;N<Wn;N++){const z=E+(N+1),X=g[z],V=(g[z+1]-g[z-1])/(p*2),H=(g[z+f]-g[z-f])/(p*2),rt=2.35,k=-V*rt,U=1,B=-H*rt,O=Math.hypot(k,U,B),et=lt((k*R+U*A+B*w)/O*1.18,.3,1.28),q=Tn+X,F=lt((q-2420)/560,0,1);let G=46+F*56,st=88+F*58,it=56+F*42;const nt=m[z];nt>.08&&(G+=nt*18,st+=nt*24,it+=nt*12);const St=d[z];if(St>.14){const D=lt((St-.14)/.65,0,.88);G=G*(1-D)+196*D,st=st*(1-D)+199*D,it=it*(1-D)+192*D}G*=et,st*=et,it*=et;const Mt=Math.abs((q%30+30)%30-15);Math.abs((q%120+120)%120-60)>57.2?(G*=.82,st*=.84,it*=.82):Mt>13.7&&(G*=.92,st*=.93,it*=.92);const Pt=x[z];if(Pt>.22){const D=lt((Pt-.22)/.55,0,1);G=G*(1-D)+84*D,st=st*(1-D)+174*D,it=it*(1-D)+224*D}const Ct=(_*Wn+N)*4;l[Ct]=lt(Math.round(G),0,255),l[Ct+1]=lt(Math.round(st),0,255),l[Ct+2]=lt(Math.round(it),0,255),l[Ct+3]=255}}return a.putImageData(c,0,0),this.reliefCache.set(i,r),r}update(t,e,n,i,o){this.vehX=t,this.vehZ=e,this.vehHeading=n,this.activeEdgeId=i,this.navPlan=o;const r=this.trail[this.trail.length-1];(!r||Math.hypot(t-r.x,e-r.z)>=14)&&(this.trail.push({x:t,z:e}),this.trail.length>900&&this.trail.shift());const a=this.network.getEdge(i);this.elMiniRouteBadge.textContent=a.route.code,this.elMiniRouteBadge.style.backgroundColor=a.route.shieldColor,this.elMiniDestText.textContent=o?`導航 → ${o.targetName}`:`往 ${a.destinationName}`,this.elClearNavBtn.classList.toggle("hidden",!o),this.renderMinimap(),this.isOpen&&this.renderFullMap(2)}renderMinimap(){const t=this.minimapCtx,e=this.minimapCanvas.width,n=e*.5,i=.22;t.clearRect(0,0,e,e),t.fillStyle="#2e4138",t.fillRect(0,0,e,e);const o={remaining:1},r=n/i;if(this.drawReliefTiles(t,e,e,this.vehX,this.vehZ,i,o),this.drawRoadGraph(t,e,e,this.vehX,this.vehZ,i,!1),this.trail.length>1){t.save(),t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=2.4,t.setLineDash([4,4]),t.beginPath();let a=!1;for(const c of this.trail){if(Math.abs(c.x-this.vehX)>r*1.1||Math.abs(c.z-this.vehZ)>r*1.1)continue;const l=n+(c.x-this.vehX)*i,u=n+(c.z-this.vehZ)*i;a?t.lineTo(l,u):(t.moveTo(l,u),a=!0)}t.stroke(),t.restore()}for(const a of this.network.junctions.values()){const c=n+(a.x-this.vehX)*i,l=n+(a.z-this.vehZ)*i;if(c<-12||c>e+12||l<-12||l>e+12)continue;const u=this.navPlan?.targetJunctionId===a.id;t.fillStyle=u?"#fbbf24":"#f8fafc",t.strokeStyle="#0f172a",t.lineWidth=2.2,t.beginPath(),t.arc(c,l,u?6.5:4.5,0,Math.PI*2),t.fill(),t.stroke()}this.drawVehicleArrow(t,n,n,this.vehHeading,1)}renderFullMap(t){const e=this.fullCanvas.clientWidth,n=this.fullCanvas.clientHeight;if(e<10||n<10)return;const i=this.fullCtx,o=this.zoomPxPerMeter;i.clearRect(0,0,e,n),i.fillStyle="#293a32",i.fillRect(0,0,e,n);const r={remaining:t};this.drawReliefTiles(i,e,n,this.viewCenterX,this.viewCenterZ,o,r);const a=e*.5/o,c=n*.5/o,l=this.network.tectonic.getPeaksInBounds(this.viewCenterX-a-120,this.viewCenterX+a+120,this.viewCenterZ-c-120,this.viewCenterZ+c+120);i.save(),i.textAlign="center";for(const x of l){const m=e*.5+(x.x-this.viewCenterX)*o,d=n*.5+(x.z-this.viewCenterZ)*o;m<-40||m>e+40||d<-30||d>n+30||(i.fillStyle="#1f2d26",i.strokeStyle="rgba(240, 248, 242, 0.85)",i.lineWidth=1.4,i.beginPath(),i.moveTo(m,d-6.5),i.lineTo(m-5.5,d+4.5),i.lineTo(m+5.5,d+4.5),i.closePath(),i.fill(),i.stroke(),o>=.13&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.lineWidth=3,i.strokeStyle="rgba(15, 24, 20, 0.82)",i.strokeText(`${x.name}`,m,d+18),i.fillStyle="#e7f2ea",i.fillText(`${x.name}`,m,d+18),i.font='600 10px "Barlow Semi Condensed", sans-serif',i.strokeText(`${x.altitudeMeters}M`,m,d+30),i.fillStyle="#b9d4c4",i.fillText(`${x.altitudeMeters}M`,m,d+30)))}if(i.restore(),this.drawRoadGraph(i,e,n,this.viewCenterX,this.viewCenterZ,o,!0),this.trail.length>1){i.save(),i.strokeStyle="rgba(255, 255, 255, 0.55)",i.lineWidth=2.2,i.setLineDash([5,5]),i.beginPath();for(let x=0;x<this.trail.length;x++){const m=e*.5+(this.trail[x].x-this.viewCenterX)*o,d=n*.5+(this.trail[x].z-this.viewCenterZ)*o;x===0?i.moveTo(m,d):i.lineTo(m,d)}i.stroke(),i.restore()}i.save();for(const x of this.network.junctions.values()){const m=e*.5+(x.x-this.viewCenterX)*o,d=n*.5+(x.z-this.viewCenterZ)*o;if(m<-60||m>e+60||d<-40||d>n+40)continue;const M=this.selectedJunctionId===x.id,y=this.hoveredJunctionId===x.id,v=this.navPlan?.targetJunctionId===x.id,C=v||M?7.5:y?6.5:x.expanded?5.2:4.2;(v||M)&&(i.fillStyle="rgba(245, 178, 42, 0.28)",i.beginPath(),i.arc(m,d,C+6,0,Math.PI*2),i.fill()),i.fillStyle=v?"#fbbf24":M?"#38bdf8":x.expanded?"#ffffff":"#cbd5e1",i.strokeStyle="#0f172a",i.lineWidth=2.2,i.beginPath(),i.arc(m,d,C,0,Math.PI*2),i.fill(),i.stroke(),(o>=.12||v||M||y)&&(i.font='700 12px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3.2,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(x.name,m+10,d),i.fillStyle=v?"#fde68a":"#ffffff",i.fillText(x.name,m+10,d))}i.restore();const u=this.worldToScreenFull(this.vehX,this.vehZ);u.sx>-20&&u.sx<e+20&&u.sy>-20&&u.sy<n+20&&this.drawVehicleArrow(i,u.sx,u.sy,this.vehHeading,1.15);const h=o>.55?200:o>.25?500:o>.13?1e3:2e3;this.elScaleLabel.textContent=h>=1e3?`${h/1e3} KM`:`${h} M`,this.elScaleBar.style.width=`${Math.round(h*o)}px`;const p=this.network.edges.size,f=this.network.junctions.size,g=this.navPlan?` · 導航中：前往 ${this.navPlan.targetName}`:"";this.elFullMeta.textContent=`已探勘 ${p} 條山道、${f} 處岔路口${g}（點擊節點可導航或傳送）`}drawReliefTiles(t,e,n,i,o,r,a){const c=e*.5/r,l=n*.5/r,u=Math.floor((i-c)/Rn),h=Math.floor((i+c)/Rn),p=Math.floor((o-l)/Rn),f=Math.floor((o+l)/Rn),g=Rn*r+.8;t.imageSmoothingEnabled=!0;for(let x=p;x<=f;x++)for(let m=u;m<=h;m++){const d=this.getOrBuildReliefTile(m,x,a);if(!d)continue;const M=e*.5+(m*Rn-i)*r,y=n*.5+(x*Rn-o)*r;t.drawImage(d,M,y,g,g)}}drawRoadGraph(t,e,n,i,o,r,a){const c=e*.5/r+120,l=n*.5/r+120,u=i-c,h=i+c,p=o-l,f=o+l,g=[];for(const d of this.network.edges.values())d.maxX<u||d.minX>h||d.maxZ<p||d.minZ>f||g.push(d);t.save(),t.lineCap="round",t.lineJoin="round";const x=(d,M,y,v=!1)=>{t.strokeStyle=y,t.lineWidth=M,t.setLineDash(v?[6,5]:[]),t.beginPath();for(let S=0;S<d.nodes.length;S+=2){const R=d.nodes[S],A=e*.5+(R.x-i)*r,w=n*.5+(R.z-o)*r;S===0?t.moveTo(A,w):t.lineTo(A,w)}const C=d.nodes[d.nodes.length-1];t.lineTo(e*.5+(C.x-i)*r,n*.5+(C.z-o)*r),t.stroke()},m=a?lt(r*16,3,6.2):4.2;for(const d of g)x(d,m+2.6,"rgba(12, 18, 22, 0.85)");for(const d of g){const M=this.navPlan?.edgeIds.has(d.id)??!1,y=d.id===this.activeEdgeId;x(d,M||y?m+1:m,M?"#fbbf24":d.route.mapColor);for(const v of d.tunnels){t.strokeStyle="#0f172a",t.lineWidth=Math.max(2,m-1.4),t.setLineDash([4,4]),t.beginPath();const C=Math.max(4,Math.ceil(v.length/18));for(let S=0;S<=C;S++){const R=v.sEnter+S/C*v.length,A=d.sample(R).position,w=e*.5+(A.x-i)*r,_=n*.5+(A.z-o)*r;S===0?t.moveTo(w,_):t.lineTo(w,_)}t.stroke()}}if(t.setLineDash([]),a&&r>=.14){t.textAlign="center",t.textBaseline="middle";for(const d of g){const M=d.sample(d.length*.5).position,y=e*.5+(M.x-i)*r,v=n*.5+(M.z-o)*r;if(!(y<24||y>e-24||v<24||v>n-24)&&(t.fillStyle=d.route.shieldColor,t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.roundRect(y-22,v-9.5,44,19,6),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font='700 10.5px "Noto Sans TC", sans-serif',t.fillText(d.route.code,y,v+.5),r>=.24))for(const C of d.tunnels){const S=d.sample((C.sEnter+C.sExit)*.5).position,R=e*.5+(S.x-i)*r,A=n*.5+(S.z-o)*r-13;t.font='600 10px "Noto Sans TC", sans-serif',t.lineWidth=2.6,t.strokeStyle="rgba(12, 18, 22, 0.88)",t.strokeText(C.name,R,A),t.fillStyle="#d1fae5",t.fillText(C.name,R,A)}}}t.restore()}drawVehicleArrow(t,e,n,i,o){t.save(),t.translate(e,n),t.rotate(i),t.scale(o,o),t.fillStyle="rgba(245, 178, 42, 0.28)",t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill(),t.fillStyle="#fbbf24",t.strokeStyle="#0b1014",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-10.5),t.lineTo(7.5,8),t.lineTo(0,4.5),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}const E1={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},A1={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨"},C1={off:"關閉",light:"稀疏",medium:"適中",busy:"繁忙"},R1={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},Gc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function P1(s){return s<2600?{id:"fir",name:"中海拔紅檜扁柏霧林帶"}:s<2800?{id:"juniper",name:"台灣冷杉與鐵杉帶"}:{id:"bamboo",name:"玉山箭竹與裸岩稜線"}}function D1(){const s=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!s||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0,n={seed:"HEHUAN-3069",lightingPreset:Xr(15),weatherPreset:"clear",timeOfDay:15,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:Js[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,trafficDensity:"light",quality:"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e&&window.innerWidth<900,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};ye.enabled=!0;const i=new qg({canvas:s,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=Je,i.toneMapping=Vc,i.toneMappingExposure=1.04,i.shadowMap.enabled=ns[n.quality].shadowsEnabled,i.shadowMap.type=ka;let o=1,r=0;const a=()=>{const q=ns[n.quality],F=lt(Math.min(window.devicePixelRatio||1,q.maxDpr)*o,.75,q.maxDpr);i.setPixelRatio(F),i.setSize(window.innerWidth,window.innerHeight,!1)};a();const c=new dh,l=new hn(n.cameraFov,window.innerWidth/window.innerHeight,.14,12e3),u=dv(i.capabilities.getMaxAnisotropy()),h=new S1(n.seed,u,ns[n.quality]);c.add(h.root);const p=new Pv(u,n.trafficDensity);c.add(p.root);const f=new av(c,ns[n.quality]),g=Kg(),x=new $g;x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume);const m=new ov(h.network,n.vehicleType);let d=gc(n.vehicleType,n.vehiclePaintId,u);c.add(d.root);const M=new jg;M.baseFov=n.cameraFov,M.setMode(n.cameraMode,d);let y=null;if("serviceWorker"in navigator){const q="/mountain/";window.addEventListener("load",()=>{navigator.serviceWorker.register(`${q}sw.js`).catch(()=>{})})}let v=null;const C=q=>{q!==n.vehicleType&&(n.vehicleType=q,c.remove(d.root),d.dispose(),d=gc(q,n.vehiclePaintId,u),c.add(d.root),m.setVehicleType(q),x.setVehicleType(q),M.setMode(n.cameraMode,d),E.syncSettingsUI(n),E.showToast(`已切換載具：${R1[q]}`))},S=()=>{E.dismissEntryCue(),x.unlock()},R=q=>{n.lightingPreset=q,n.timeOfDay=Ph[q],n.autoTimeCycle=!1,E.syncSettingsUI(n),E.showToast(`天色：${E1[q]}`)},A=q=>{n.weatherPreset=q,E.syncSettingsUI(n),E.showToast(`氣候：${A1[q]}`)},w=q=>{n.trafficDensity=q,p.setDensity(q),E.syncSettingsUI(n),E.showToast(`山道車流：${C1[q]}`)},_=q=>{n.seed=q,v=null,p.clearAll(),h.resetSeed(q),m.resetToRoad(h.network,!0),N.resetNetwork(h.network),M.snapToTarget(),E.syncSettingsUI(n),E.showToast(`已生成全新中央山脈路網：${q}`)},E=new w1(t,n,{onSelectLightingPreset:R,onSelectWeatherPreset:A,onSelectTrafficDensity:w,onSetTimeOfDay:q=>{n.timeOfDay=q,n.autoTimeCycle=!1,n.lightingPreset=Xr(q)},onToggleAutoTimeCycle:()=>{n.autoTimeCycle=!n.autoTimeCycle,E.syncSettingsUI(n),E.showToast(n.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:_,onRandomizeSeed:()=>_(Yg()),onSelectVehicle:C,onSelectPaint:q=>{const F=Js.find(G=>G.id===q);F&&(n.vehiclePaintId=q,d.setPaint(F),E.syncSettingsUI(n))},onSelectHeadlightMode:q=>{n.headlightMode=q,E.syncSettingsUI(n);const F=q==="auto"?"自動感應":q==="on"?"常亮":"關閉";E.showToast(`車燈：${F}`)},onResetRoad:()=>{m.resetToRoad(h.network,!1),M.snapToTarget(),E.showToast("已回正至右側車道")},onSelectCamera:q=>{n.cameraMode=q,M.setMode(q,d),E.syncSettingsUI(n),E.showToast(`鏡頭：${Gc[q]}`)},onSetFov:q=>{n.cameraFov=q,M.baseFov=q},onToggleAutosteer:()=>{n.autosteer=!n.autosteer,E.syncSettingsUI(n),E.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:q=>{n.cruiseTargetKmh=lt(n.cruiseTargetKmh+q,35,125),E.syncSettingsUI(n)},onToggleMap:()=>{E.closeDrawer(),N.toggle()},onToggleHudHidden:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&E.closeDrawer(),N.setHudHidden(n.hudHidden),E.syncSettingsUI(n)},onToggleMute:()=>{n.audioMuted=!n.audioMuted,x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),E.syncSettingsUI(n),E.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{n.musicEnabled=!n.musicEnabled,x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),E.syncSettingsUI(n)},onSetVolumes:(q,F,G)=>{n.masterVolume=q,n.ambientVolume=F,n.musicVolume=G,x.setVolumes(n.audioMuted,n.musicEnabled,q,F,G)},onSelectQuality:q=>{n.quality=q;const F=ns[q];i.shadowMap.enabled=F.shadowsEnabled,o=1,a(),f.applyQuality(F),h.setQuality(F,m.state.edgeId,m.state.roadS,m.state.position),E.syncSettingsUI(n),E.showToast(`畫質預設：${F.label}`)},onSelectSpeedUnit:q=>{n.speedUnit=q,E.syncSettingsUI(n)},onToggleTouchControls:()=>{n.touchControlsVisible=!n.touchControlsVisible,E.syncSettingsUI(n)},onTouchInput:(q,F,G,st)=>{X.touchSteer=q,X.touchThrottle=F,X.touchBrake=G},onTriggerNitro:()=>{X.triggerTouchNitro()},onInstallApp:()=>{if(y){const q=y;y=null,q.prompt().then(async()=>{(await q.userChoice).outcome==="accepted"?(E.setPwaInstallState(!1,!0),E.showToast("正在安裝「雲嶺 3275」至裝置！")):E.setPwaInstallState(!1,!1)})}else{const q=/iphone|ipad|ipod/i.test(navigator.userAgent);E.showToast(q?"請點擊 Safari 下方「分享」→「加入主畫面」安裝 App":"請點擊瀏覽器網址列或選單的「安裝應用程式 / 加入主畫面」")}},onUserInteraction:S});window.addEventListener("beforeinstallprompt",q=>{q.preventDefault(),y=q,E.setPwaInstallState(!0,!1)}),window.addEventListener("appinstalled",()=>{y=null,E.setPwaInstallState(!1,!0),E.showToast("已成功安裝「雲嶺 3275」App！")});const N=new T1(t,h.network,{onSelectNavTarget:q=>{const F=h.network.findNavigationPlan(m.state.edgeId,q);F?(v=F,E.showToast(`導航已設定：前往 ${F.targetName}`)):E.showToast("此路口位於已過路段，請直接點擊「傳送至此」")},onClearNavTarget:()=>{v=null,E.showToast("已取消導航路線")},onTeleportToEdge:(q,F,G)=>{v=null,p.clearAll(),m.teleportTo(h.network,q,F),h.teleportPrime(q,F,m.state.position),M.snapToTarget(),E.showToast(`已傳送至：${G}`)},onUserInteraction:S}),z=["dawn","noon","sunset","twilight","night"],X=new Zg(s,{onToggleAutosteer:()=>{n.autosteer=!n.autosteer,E.syncSettingsUI(n),E.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const q=M.cycleMode(d);n.cameraMode=q,E.syncSettingsUI(n),E.showToast(`鏡頭：${Gc[q]}`)},onCycleHeadlights:()=>{const q=["auto","on","off"],F=q[(q.indexOf(n.headlightMode)+1)%q.length];n.headlightMode=F,E.syncSettingsUI(n);const G=F==="auto"?"自動感應":F==="on"?"常亮":"關閉";E.showToast(`車燈：${G}`)},onToggleHud:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&E.closeDrawer(),N.setHudHidden(n.hudHidden),E.syncSettingsUI(n)},onResetRoad:()=>{m.resetToRoad(h.network,!1),M.snapToTarget(),E.showToast("已回正至右側車道")},onAdjustCruise:q=>{n.cruiseTargetKmh=lt(n.cruiseTargetKmh+q,35,125),E.syncSettingsUI(n)},onToggleMap:()=>{E.closeDrawer(),N.toggle()},onToggleMute:()=>{n.audioMuted=!n.audioMuted,x.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),E.syncSettingsUI(n),E.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleHelp:()=>{N.isOpen&&N.close(),E.toggleDrawer("help")},onCloseDrawer:()=>{N.isOpen&&N.close(),E.closeDrawer()},onQuickLightingPreset:q=>{q>=0&&q<z.length&&R(z[q])},onPointerDrag:(q,F)=>M.onPointerDrag(q,F),onPointerUp:()=>M.onPointerUp(),onWheel:q=>M.onWheel(q),onFirstInteraction:S});window.addEventListener("resize",()=>{l.aspect=window.innerWidth/window.innerHeight,l.updateProjectionMatrix(),a()});let V=performance.now(),H=0,rt=60,k=0,U=0,B=-1;const O={speedKmh:62,avg5kmKmh:62,odometerKm:0,altitudeMeters:2640,gradePercent:0,zoneName:"台灣冷杉與鐵杉帶",zoneId:"juniper",autosteer:n.autosteer,cruiseTargetKmh:n.cruiseTargetKmh,headlightsActive:!1,cameraMode:n.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,routeCode:"台14甲",routeDest:"大禹嶺",upcomingFork:null,navTargetName:null,fps:60,isDrifting:!1,driftTier:0,nitroCharge:.35,nitroCount:1,nitroActive:!1,miniBoostActive:!1,cwwBoostActive:!1},et=q=>{requestAnimationFrame(et);const F=(q-V)*.001;V=q;const G=Math.min(Math.max(F,.001),.05);H+=G,F>.001&&(rt=rt*.92+1/F*.08),r+=G,r>1.6&&(r=0,rt<47&&o>.76?(o=Math.max(.75,o-.12),a()):rt>57&&o<1&&(o=Math.min(1,o+.08),a())),n.autoTimeCycle&&(n.timeOfDay=(n.timeOfDay+G*.22)%24,n.lightingPreset=Xr(n.timeOfDay));const st=N.isOpen?{throttle:0,brake:0,steer:0,handbrake:!1,drift:!1,nitro:!1}:X.getDrivingInput(),{disengagedAutosteer:it,enteredEdge:nt,arrivedAtTarget:St,collidedWithTraffic:Mt}=m.update(G,h.network,st,n.autosteer,n.cruiseTargetKmh,v,p);it&&(n.autosteer=!1,E.syncSettingsUI(n),E.showToast("已切換為手動駕駛")),Mt&&x.playHorn(),St&&v?(E.showToast(`已抵達導航點：${v.targetName}`),v=null):nt&&(E.showToast(`駛入 ${nt.route.code} · 往 ${nt.destinationName}`),v&&!v.edgeIds.has(nt.id)&&(v=h.network.findNavigationPlan(nt.id,v.targetJunctionId)));const tt=m.state,Pt=h.network.getEdge(tt.edgeId),Ct=tt.roadSample.tunnelFactor>.25?1:0;if(U=ks.lerp(U,Ct,1-Math.exp(-6.5*G)),Ct>.5){for(const j of Pt.tunnels)if(tt.roadS>=j.sEnter-2&&tt.roadS<=j.sExit&&j.id!==B){B=j.id,E.showToast(`進入 ${j.name}（${Math.round(j.length)}M）`);break}}h.updateStreaming(tt.edgeId,tt.roadS,tt.position);const D=f.update(G,H,n.timeOfDay,n.weatherPreset,tt.position,i);d.root.position.copy(tt.position),d.root.quaternion.copy(tt.quaternion),d.bodyGroup.rotation.set(tt.bodyPitch,0,tt.bodyRoll);const $t=-tt.steerAngle*.42;for(const j of d.frontWheelPivots)j.rotation.y=$t;for(const j of d.spinningWheels)j.rotation.x=-tt.wheelSpin;d.steeringWheel&&(d.steeringWheel.rotation.z=-tt.steerAngle*1.45);const dt=U>.08||tt.roadSample.portalDist>-24&&tt.roadSample.portalDist<0,ft=n.headlightMode==="on"||n.headlightMode==="auto"&&(D.autoHeadlightsNeeded||dt);d.setLights(ft,tt.brakingApplied,Math.max(D.nightFactor,U*.92));const $=Math.abs(tt.speedMs)*3.6;n.cameraMode==="cockpit"&&d.updateDashboard($,tt.roadSample.altitudeMeters,n.autosteer,tt.throttleApplied,ft),M.update(G,H,l,d,tt);const xt=Math.max(D.nightFactor,D.fogFactor*.85,D.rainFactor*.72);p.update(G,h.network,tt.edgeId,tt.roadS,tt.position,D.autoHeadlightsNeeded,xt),h.updateEnvironment(G,H,tt.position,l.position,D,n.weatherPreset,U,tt.edgeId,tt.roadS,tt.position,tt.forward,ft);const ot=h.getWaterAudioIntensity(tt.position,tt.roadSample.bridgeFactor),P=tt.cwwBoostActive?1.35:tt.nitroTimer>.01?1:tt.miniBoostTimer>.01?.62:0;x.update(G,$,tt.throttleApplied,tt.roadSample.altitudeMeters,D.rainFactor,ot,U,tt.driftIntensity,P),i.render(c,l);const b=1-U*.95,J=n.cameraMode==="cockpit"||n.cameraMode==="hood",ht=D.rainFactor*b*(n.cameraMode==="cockpit"?1:.48),ct=Math.max(D.fogFactor,D.rainFactor*.65)*b;if(J&&n.quality!=="low"&&(ht>.03||ct>.12)){const j=g.uniforms;j.uTime.value=H,j.uRainIntensity.value=ht,j.uMistIntensity.value=ct,j.uSpeedFactor.value=lt($/90,0,1.2),j.uAspect.value=window.innerWidth/Math.max(1,window.innerHeight),j.uFogTint.value.copy(D.horizonFogColor),j.uHeadlightGlow.value=ft?1:0,i.autoClear=!1,i.clearDepth(),i.render(g.scene,g.camera),i.autoClear=!0}if(k++,k%3===0){const j=P1(tt.roadSample.altitudeMeters);O.speedKmh=$,O.avg5kmKmh=tt.avg5kmKmh,O.odometerKm=tt.odometerMeters/1e3,O.altitudeMeters=tt.roadSample.altitudeMeters,O.gradePercent=tt.roadSample.grade*100,O.zoneName=j.name,O.zoneId=j.id,O.autosteer=n.autosteer,O.cruiseTargetKmh=n.cruiseTargetKmh,O.headlightsActive=ft,O.cameraMode=n.cameraMode,O.steeringAngle=tt.steerAngle,O.throttle=tt.throttleApplied,O.brake=tt.brakingApplied?1:0,O.upcomingCurvePoints=h.network.getUpcomingCurve(tt.edgeId,tt.roadS,tt.selectedBranch,240,18),O.roadS=tt.roadS,O.routeCode=Pt.route.code,O.routeDest=Pt.destinationName,O.upcomingFork=null,O.navTargetName=v?.targetName??null,O.fps=rt,O.isDrifting=tt.isDrifting,O.driftTier=tt.driftTier,O.nitroCharge=tt.nitroCharge,O.nitroCount=tt.nitroCount,O.nitroActive=tt.nitroTimer>.01,O.miniBoostActive=tt.miniBoostTimer>.01,O.cwwBoostActive=tt.cwwBoostActive,E.updateTelemetry(O,n.timeOfDay),(k%6===0||N.isOpen)&&N.update(tt.position.x,tt.position.z,tt.roadSample.heading+tt.headingOffset,tt.edgeId,v)}};requestAnimationFrame(et)}D1();
