(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Da="175",Sh=0,Qa=1,wh=2,Pc=1,Dc=2,Vn=3,Yn=0,tn=1,Le=2,ii=0,es=1,is=2,tl=3,el=4,bh=5,vi=100,Th=101,Eh=102,Ah=103,Ch=104,Rh=200,Ph=201,Dh=202,Ih=203,Br=204,Gr=205,Lh=206,Fh=207,Uh=208,Nh=209,Oh=210,zh=211,kh=212,Bh=213,Gh=214,Hr=0,Vr=1,Wr=2,ss=3,Xr=4,qr=5,Yr=6,$r=7,Ic=0,Hh=1,Vh=2,si=0,Wh=1,Xh=2,qh=3,Lc=4,Yh=5,$h=6,Zh=7,Fc=300,os=301,rs=302,Zr=303,Jr=304,Yo=306,Mi=1e3,yi=1001,Kr=1002,cn=1003,Jh=1004,Ks=1005,wn=1006,nr=1007,ni=1008,$n=1009,Uc=1010,Nc=1011,ks=1012,Ia=1013,Si=1014,Pn=1015,$s=1016,La=1017,Fa=1018,Bs=1020,Oc=35902,zc=1021,kc=1022,bn=1023,Bc=1024,Gc=1025,Gs=1026,Hs=1027,Ua=1028,Na=1029,Hc=1030,Oa=1031,za=1033,Io=33776,Lo=33777,Fo=33778,Uo=33779,jr=35840,Qr=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,oa=37808,ra=37809,aa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,va=37820,xa=37821,No=36492,Ma=36494,ya=36495,Vc=36283,_a=36284,Sa=36285,wa=36286,Kh=3200,jh=3201,Wc=0,Qh=1,Rn="",Xe="srgb",as="srgb-linear",Bo="linear",xe="srgb",Di=7680,nl=519,tu=512,eu=513,nu=514,Xc=515,iu=516,su=517,ou=518,ru=519,ba=35044,il="300 es",Xn=2e3,Go=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sl=1234567;const Is=Math.PI/180,ls=180/Math.PI;function Dn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[s&255]+$e[s>>8&255]+$e[s>>16&255]+$e[s>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function ka(s,t){return(s%t+t)%t}function au(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function lu(s,t,e){return s!==t?(e-s)/(t-s):0}function Ls(s,t,e){return(1-e)*s+e*t}function cu(s,t,e,n){return Ls(s,t,1-Math.exp(-e*n))}function hu(s,t=1){return t-Math.abs(ka(s,t*2)-t)}function uu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function du(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function fu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function pu(s,t){return s+Math.random()*(t-s)}function mu(s){return s*(.5-Math.random())}function gu(s){s!==void 0&&(sl=s);let t=sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vu(s){return s*Is}function xu(s){return s*ls}function Mu(s){return(s&s-1)===0&&s!==0}function yu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _u(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Su(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),u=r((t+n)/2),h=o((t-n)/2),p=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*u,c*h,c*p,a*l);break;case"YZY":s.set(c*p,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*p,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Fs={DEG2RAD:Is,RAD2DEG:ls,generateUUID:Dn,clamp:re,euclideanModulo:ka,mapLinear:au,inverseLerp:lu,lerp:Ls,damp:cu,pingpong:hu,smoothstep:uu,smootherstep:du,randInt:fu,randFloat:pu,randFloatSpread:mu,seededRandom:gu,degToRad:vu,radToDeg:xu,isPowerOfTwo:Mu,ceilPowerOfTwo:yu,floorPowerOfTwo:_u,setQuaternionFromProperEuler:Su,normalize:ve,denormalize:Sn};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,n,i,o,r,a,c,l){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],v=i[0],m=i[3],d=i[6],M=i[1],x=i[4],y=i[7],A=i[2],b=i[5],E=i[8];return o[0]=r*v+a*M+c*A,o[3]=r*m+a*x+c*b,o[6]=r*d+a*y+c*E,o[1]=l*v+u*M+h*A,o[4]=l*m+u*x+h*b,o[7]=l*d+u*y+h*E,o[2]=p*v+f*M+g*A,o[5]=p*m+f*x+g*b,o[8]=p*d+f*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,p=a*c-u*o,f=l*o-r*c,g=e*h+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(i*l-u*n)*v,t[2]=(a*n-i*r)*v,t[3]=p*v,t[4]=(u*e-i*c)*v,t[5]=(i*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ir.makeScale(t,e)),this}rotate(t){return this.premultiply(ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new ie;function qc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Vs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wu(){const s=Vs("canvas");return s.style.display="block",s}const ol={};function Oo(s){s in ol||(ol[s]=!0,console.warn(s))}function bu(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Tu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Eu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const rl=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Au(){const s={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===xe&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?Bo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[as]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:rl,fromXYZ:al,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:rl,fromXYZ:al,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}const fe=Au();function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ii;class Cu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=Vs("canvas")),Ii.width=t.width,Ii.height=t.height;const i=Ii.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=qn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ru=0;class Ba{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(sr(i[r].image)):o.push(sr(i[r]))}else o=sr(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function sr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Cu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pu=0;class qe extends ds{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=yi,i=yi,o=wn,r=ni,a=bn,c=$n,l=qe.DEFAULT_ANISOTROPY,u=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Dn(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Fc;qe.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,i=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(f+1)/2,A=(d+1)/2,b=(u+p)/4,E=(h+v)/4,w=(g+m)/4;return x>y&&x>A?x<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(x),i=b/n,o=E/n):y>A?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=b/i,o=w/i):A<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(A),n=E/o,i=w/o),this.set(n,i,o,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(p-u)/M,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Du extends ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new qe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ba(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yc extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iu extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const p=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==p||l!==f||u!==g){let m=1-a;const d=c*p+l*f+u*g+h*v,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const A=Math.sqrt(x),b=Math.atan2(A,d*M);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A}const y=a*M;if(c=c*m+p*y,l=l*m+f*y,u=u*m+g*y,h=h*m+v*y,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=o[r],p=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*h+c*f-l*p,t[e+1]=c*g+u*p+l*h-a*f,t[e+2]=l*g+u*f+a*p-c*h,t[e+3]=u*g-a*h-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(o/2),p=c(n/2),f=c(i/2),g=c(o/2);switch(r){case"XYZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"YZX":this._x=p*u*h+l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h-p*f*g;break;case"XZY":this._x=p*u*h-l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-i)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+i*l-o*c,this._y=i*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-i*a,this._w=r*u-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=r*h+this._w*p,this._x=n*h+this._x*p,this._y=i*h+this._y*p,this._z=o*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),u=2*(a*e-o*i),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=i+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return or.copy(this).projectOnVector(t),this.sub(or)}reflect(t){return this.sub(or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const or=new I,ll=new In;class Ai{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Mn):Mn.fromBufferAttribute(o,r),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),Qs.subVectors(this.max,gs),Li.subVectors(t.a,gs),Fi.subVectors(t.b,gs),Ui.subVectors(t.c,gs),Jn.subVectors(Fi,Li),Kn.subVectors(Ui,Fi),ai.subVectors(Li,Ui);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-ai.z,ai.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,ai.z,0,-ai.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-ai.y,ai.x,0];return!rr(e,Li,Fi,Ui,Qs)||(e=[1,0,0,0,1,0,0,0,1],!rr(e,Li,Fi,Ui,Qs))?!1:(to.crossVectors(Jn,Kn),e=[to.x,to.y,to.z],rr(e,Li,Fi,Ui,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Nn=[new I,new I,new I,new I,new I,new I,new I,new I],Mn=new I,js=new Ai,Li=new I,Fi=new I,Ui=new I,Jn=new I,Kn=new I,ai=new I,gs=new I,Qs=new I,to=new I,li=new I;function rr(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){li.fromArray(s,o);const a=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),c=t.dot(li),l=e.dot(li),u=n.dot(li);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Lu=new Ai,vs=new I,ar=new I;class fs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lu.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(ar)),this.expandByPoint(vs.copy(t.center).sub(ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new I,lr=new I,eo=new I,jn=new I,cr=new I,no=new I,hr=new I;class $c{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lr.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(lr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(eo),a=jn.dot(this.direction),c=-jn.dot(eo),l=jn.lengthSq(),u=Math.abs(1-r*r);let h,p,f,g;if(u>0)if(h=r*c-a,p=r*a-c,g=o*u,h>=0)if(p>=-g)if(p<=g){const v=1/u;h*=v,p*=v,f=h*(h+r*p+2*a)+p*(r*h+p+2*c)+l}else p=o,h=Math.max(0,-(r*p+a)),f=-h*h+p*(p+2*c)+l;else p=-o,h=Math.max(0,-(r*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-r*o+a)),p=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-o,-c),o),f=p*(p+2*c)+l):(h=Math.max(0,-(r*o+a)),p=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+p*(p+2*c)+l);else p=r>0?-o:o,h=Math.max(0,-(r*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(lr).addScaledVector(eo,p),f}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),u>=0?(o=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(o=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,o){cr.subVectors(e,t),no.subVectors(n,t),hr.crossVectors(cr,no);let r=this.direction.dot(hr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;jn.subVectors(this.origin,t);const c=a*this.direction.dot(no.crossVectors(jn,no));if(c<0)return null;const l=a*this.direction.dot(cr.cross(jn));if(l<0||c+l>r)return null;const u=-a*jn.dot(hr);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,i,o,r,a,c,l,u,h,p,f,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,u,h,p,f,g,v,m)}set(t,e,n,i,o,r,a,c,l,u,h,p,f,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),o=1/Ni.setFromMatrixColumn(t,1).length(),r=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const p=r*u,f=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*u,f=c*h,g=l*u,v=l*h;e[0]=p+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=v+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*u,f=c*h,g=l*u,v=l*h;e[0]=p-v*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=v-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*u,f=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=p*l+v,e[1]=c*h,e[5]=v*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-p*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=p-v*h}else if(t.order==="XZY"){const p=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+v,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Uu)}lookAt(t,e,n){const i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Qn.crossVectors(n,rn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Qn.crossVectors(n,rn)),Qn.normalize(),io.crossVectors(rn,Qn),i[0]=Qn.x,i[4]=io.x,i[8]=rn.x,i[1]=Qn.y,i[5]=io.y,i[9]=rn.y,i[2]=Qn.z,i[6]=io.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],v=n[6],m=n[10],d=n[14],M=n[3],x=n[7],y=n[11],A=n[15],b=i[0],E=i[4],w=i[8],_=i[12],S=i[1],P=i[5],O=i[9],B=i[13],q=i[2],H=i[6],Y=i[10],$=i[14],D=i[3],K=i[7],L=i[11],F=i[15];return o[0]=r*b+a*S+c*q+l*D,o[4]=r*E+a*P+c*H+l*K,o[8]=r*w+a*O+c*Y+l*L,o[12]=r*_+a*B+c*$+l*F,o[1]=u*b+h*S+p*q+f*D,o[5]=u*E+h*P+p*H+f*K,o[9]=u*w+h*O+p*Y+f*L,o[13]=u*_+h*B+p*$+f*F,o[2]=g*b+v*S+m*q+d*D,o[6]=g*E+v*P+m*H+d*K,o[10]=g*w+v*O+m*Y+d*L,o[14]=g*_+v*B+m*$+d*F,o[3]=M*b+x*S+y*q+A*D,o[7]=M*E+x*P+y*H+A*K,o[11]=M*w+x*O+y*Y+A*L,o[15]=M*_+x*B+y*$+A*F,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+o*c*h-i*l*h-o*a*p+n*l*p+i*a*f-n*c*f)+v*(+e*c*f-e*l*p+o*r*p-i*r*f+i*l*u-o*c*u)+m*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*u-n*l*u)+d*(-i*a*u-e*c*h+e*a*p+i*r*h-n*r*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],M=h*m*l-v*p*l+v*c*f-a*m*f-h*c*d+a*p*d,x=g*p*l-u*m*l-g*c*f+r*m*f+u*c*d-r*p*d,y=u*v*l-g*h*l+g*a*f-r*v*f-u*a*d+r*h*d,A=g*h*c-u*v*c-g*a*p+r*v*p+u*a*m-r*h*m,b=e*M+n*x+i*y+o*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=M*E,t[1]=(v*p*o-h*m*o-v*i*f+n*m*f+h*i*d-n*p*d)*E,t[2]=(a*m*o-v*c*o+v*i*l-n*m*l-a*i*d+n*c*d)*E,t[3]=(h*c*o-a*p*o-h*i*l+n*p*l+a*i*f-n*c*f)*E,t[4]=x*E,t[5]=(u*m*o-g*p*o+g*i*f-e*m*f-u*i*d+e*p*d)*E,t[6]=(g*c*o-r*m*o-g*i*l+e*m*l+r*i*d-e*c*d)*E,t[7]=(r*p*o-u*c*o+u*i*l-e*p*l-r*i*f+e*c*f)*E,t[8]=y*E,t[9]=(g*h*o-u*v*o-g*n*f+e*v*f+u*n*d-e*h*d)*E,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*d+e*a*d)*E,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*f-e*a*f)*E,t[12]=A*E,t[13]=(u*v*i-g*h*i+g*n*p-e*v*p-u*n*m+e*h*m)*E,t[14]=(g*a*i-r*v*i-g*n*c+e*v*c+r*n*m-e*a*m)*E,t[15]=(r*h*i-u*a*i+u*n*c-e*h*c-r*n*p+e*a*p)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*r,0,l*c-i*a,u*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,p=o*l,f=o*u,g=o*h,v=r*u,m=r*h,d=a*h,M=c*l,x=c*u,y=c*h,A=n.x,b=n.y,E=n.z;return i[0]=(1-(v+d))*A,i[1]=(f+y)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(p+d))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(g+x)*E,i[9]=(m-M)*E,i[10]=(1-(p+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Ni.set(i[0],i[1],i[2]).length();const r=Ni.set(i[4],i[5],i[6]).length(),a=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],yn.copy(this);const l=1/o,u=1/r,h=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,e.setFromRotationMatrix(yn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Xn){const c=this.elements,l=2*o/(e-t),u=2*o/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i);let f,g;if(a===Xn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Go)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Xn){const c=this.elements,l=1/(e-t),u=1/(n-i),h=1/(r-o),p=(e+t)*l,f=(n+i)*u;let g,v;if(a===Xn)g=(r+o)*h,v=-2*h;else if(a===Go)g=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new I,yn=new le,Fu=new I(0,0,0),Uu=new I(1,1,1),Qn=new I,io=new I,rn=new I,cl=new le,hl=new In;class mn{constructor(t=0,e=0,n=0,i=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hl.setFromEuler(this),this.setFromQuaternion(hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nu=0;const ul=new I,Oi=new In,zn=new le,so=new I,xs=new I,Ou=new I,zu=new In,dl=new I(1,0,0),fl=new I(0,1,0),pl=new I(0,0,1),ml={type:"added"},ku={type:"removed"},zi={type:"childadded",child:null},ur={type:"childremoved",child:null};class Pe extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new I,e=new mn,n=new In,i=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new ie}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(fl,t)}rotateZ(t){return this.rotateOnAxis(pl,t)}translateOnAxis(t,e){return ul.copy(t).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(fl,t)}translateZ(t){return this.translateOnAxis(pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(xs,so,this.up):zn.lookAt(so,xs,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(zn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ml),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),ur.child=t,this.dispatchEvent(ur),ur.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ml),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),p=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Pe.DEFAULT_UP=new I(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new I,kn=new I,dr=new I,Bn=new I,ki=new I,Bi=new I,gl=new I,fr=new I,pr=new I,mr=new I,gr=new Me,vr=new Me,xr=new Me;class pn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){_n.subVectors(i,e),kn.subVectors(n,e),dr.subVectors(t,e);const r=_n.dot(_n),a=_n.dot(kn),c=_n.dot(dr),l=kn.dot(kn),u=kn.dot(dr),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const p=1/h,f=(l*c-a*u)*p,g=(r*u-a*c)*p;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Bn.x),c.addScaledVector(r,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return gr.setScalar(0),vr.setScalar(0),xr.setScalar(0),gr.fromBufferAttribute(t,e),vr.fromBufferAttribute(t,n),xr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(gr,o.x),r.addScaledVector(vr,o.y),r.addScaledVector(xr,o.z),r}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),kn.subVectors(t,e),_n.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),_n.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;ki.subVectors(i,n),Bi.subVectors(o,n),fr.subVectors(t,n);const c=ki.dot(fr),l=Bi.dot(fr);if(c<=0&&l<=0)return e.copy(n);pr.subVectors(t,i);const u=ki.dot(pr),h=Bi.dot(pr);if(u>=0&&h<=u)return e.copy(i);const p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(ki,r);mr.subVectors(t,o);const f=ki.dot(mr),g=Bi.dot(mr);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Bi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return gl.subVectors(o,i),a=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(gl,a);const d=1/(m+v+p);return r=v*d,a=p*d,e.copy(n).addScaledVector(ki,r).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Mr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class k{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=ka(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Mr(r,o,t+1/3),this.g=Mr(r,o,t),this.b=Mr(r,o,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=Xe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return fe.fromWorkingColorSpace(Ze.copy(this),t),Math.round(re(Ze.r*255,0,255))*65536+Math.round(re(Ze.g*255,0,255))*256+Math.round(re(Ze.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,i=Ze.g,o=Ze.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(i-o)/h+(i<o?6:0);break;case i:c=(o-n)/h+2;break;case o:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Xe){fe.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,i=Ze.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(oo);const n=Ls(ti.h,oo.h,e),i=Ls(ti.s,oo.s,e),o=Ls(ti.l,oo.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new k;k.NAMES=Jc;let Bu=0;class Ci extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=es,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=Gr,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new k(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Br&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ri extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new k(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new I,ro=new Et;let Gu=0;class he{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),o=ve(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ba&&(t.usage=this.usage),t}}class Kc extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jc extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ye extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hu=0;const fn=new le,yr=new Pe,Gi=new I,an=new Ai,Ms=new Ai,Ve=new I;class Ce extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qc(t)?jc:Kc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ie().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return yr.lookAt(t),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ye(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];an.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(an.min,Ms.min),an.expandByPoint(Ve),Ve.addVectors(an.max,Ms.max),an.expandByPoint(Ve)):(an.expandByPoint(Ms.min),an.expandByPoint(Ms.max))}an.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Ve.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ve));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ve.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(t,l),Ve.add(Gi)),i=Math.max(i,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new I,c[w]=new I;const l=new I,u=new I,h=new I,p=new Et,f=new Et,g=new Et,v=new I,m=new I;function d(w,_,S){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),p.fromBufferAttribute(o,w),f.fromBufferAttribute(o,_),g.fromBufferAttribute(o,S),u.sub(l),h.sub(l),f.sub(p),g.sub(p);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[w].add(v),a[_].add(v),a[S].add(v),c[w].add(m),c[_].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,_=M.length;w<_;++w){const S=M[w],P=S.start,O=S.count;for(let B=P,q=P+O;B<q;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const x=new I,y=new I,A=new I,b=new I;function E(w){A.fromBufferAttribute(i,w),b.copy(A);const _=a[w];x.copy(_),x.sub(A.multiplyScalar(A.dot(_))).normalize(),y.crossVectors(b,_);const P=y.dot(c[w])<0?-1:1;r.setXYZW(w,x.x,x.y,x.z,P)}for(let w=0,_=M.length;w<_;++w){const S=M[w],P=S.start,O=S.count;for(let B=P,q=P+O;B<q;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const i=new I,o=new I,r=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),u.subVectors(r,o),h.subVectors(i,o),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,o),h.subVectors(i,o),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let d=0;d<u;d++)p[g++]=l[f++]}return new he(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const p=l[u],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new le,ci=new $c,ao=new fs,xl=new I,lo=new I,co=new I,ho=new I,_r=new I,uo=new I,Ml=new I,fo=new I;class ut extends Pe{constructor(t=new Ce,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){uo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(_r.fromBufferAttribute(h,t),r?uo.addScaledVector(_r,u):uo.addScaledVector(_r.sub(e),u))}e.add(uo)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(o),ci.copy(t.ray).recast(t.near),!(ao.containsPoint(ci.origin)===!1&&(ci.intersectSphere(ao,xl)===null||ci.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(vl.copy(o).invert(),ci.copy(t.ray).applyMatrix4(vl),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=r[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,A=x;y<A;y+=3){const b=a.getX(y),E=a.getX(y+1),w=a.getX(y+2);i=po(this,d,t,n,l,u,h,b,E,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const M=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=po(this,r,t,n,l,u,h,M,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=r[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,A=x;y<A;y+=3){const b=y,E=y+1,w=y+2;i=po(this,d,t,n,l,u,h,b,E,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const M=m,x=m+1,y=m+2;i=po(this,r,t,n,l,u,h,M,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Vu(s,t,e,n,i,o,r,a){let c;if(t.side===tn?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===Yn,a),c===null)return null;fo.copy(a),fo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(fo);return l<e.near||l>e.far?null:{distance:l,point:fo.clone(),object:s}}function po(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,lo),s.getVertexPosition(c,co),s.getVertexPosition(l,ho);const u=Vu(s,t,e,n,lo,co,ho,Ml);if(u){const h=new I;pn.getBarycoord(Ml,lo,co,ho,h),i&&(u.uv=pn.getInterpolatedAttribute(i,a,c,l,h,new Et)),o&&(u.uv1=pn.getInterpolatedAttribute(o,a,c,l,h,new Et)),r&&(u.normal=pn.getInterpolatedAttribute(r,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new I,materialIndex:0};pn.getNormal(lo,co,ho,p.normal),u.face=p,u.barycoord=h}return u}class Pt extends Ce{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(h,2));function g(v,m,d,M,x,y,A,b,E,w,_){const S=y/E,P=A/w,O=y/2,B=A/2,q=b/2,H=E+1,Y=w+1;let $=0,D=0;const K=new I;for(let L=0;L<Y;L++){const F=L*P-B;for(let j=0;j<H;j++){const vt=j*S-O;K[v]=vt*M,K[m]=F*x,K[d]=q,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[d]=b>0?1:-1,u.push(K.x,K.y,K.z),h.push(j/E),h.push(1-L/w),$+=1}}for(let L=0;L<w;L++)for(let F=0;F<E;F++){const j=p+F+H*L,vt=p+F+H*(L+1),N=p+(F+1)+H*(L+1),V=p+(F+1)+H*L;c.push(j,vt,V),c.push(vt,N,V),D+=6}a.addGroup(f,D,_),f+=D,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=cs(s[e]);for(const i in n)t[i]=n[i]}return t}function Wu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Xu={clone:cs,merge:je};var qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=Yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class th extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new I,yl=new Et,_l=new Et;class sn extends th{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,yl,_l),e.subVectors(_l,yl)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class $u extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(Hi,Vi,t,e);i.layers=this.layers,this.add(i);const o=new sn(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const r=new sn(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const a=new sn(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const c=new sn(Hi,Vi,t,e);c.layers=this.layers,this.add(c);const l=new sn(Hi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eh extends qe{constructor(t=[],e=os,n,i,o,r,a,c,l,u){super(t,e,n,i,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new eh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pt(5,5,5),o=new en({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ii});o.uniforms.tEquirect.value=e;const r=new ut(i,o),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=wn),new $u(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class se extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ju={type:"move"};class Sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ju)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ga{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new k(t),this.density=e}clone(){return new Ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nh extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ku{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ba,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new I;class Ho{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),o=ve(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ho(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vo extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new k(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const ys=new I,Xi=new I,qi=new I,Yi=new Et,_s=new Et,ih=new le,mo=new I,Ss=new I,go=new I,Sl=new Et,wr=new Et,wl=new Et;class Rs extends Pe{constructor(t=new Vo){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ku(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Ho(n,3,0,!1)),Wi.setAttribute("uv",new Ho(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-qi.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;vo(mo.set(-.5,-.5,0),qi,r,Xi,i,o),vo(Ss.set(.5,-.5,0),qi,r,Xi,i,o),vo(go.set(.5,.5,0),qi,r,Xi,i,o),Sl.set(0,0),wr.set(1,0),wl.set(1,1);let a=t.ray.intersectTriangle(mo,Ss,go,!1,ys);if(a===null&&(vo(Ss.set(-.5,.5,0),qi,r,Xi,i,o),wr.set(0,1),a=t.ray.intersectTriangle(mo,go,Ss,!1,ys),a===null))return;const c=t.ray.origin.distanceTo(ys);c<t.near||c>t.far||e.push({distance:c,point:ys.clone(),uv:pn.getInterpolation(ys,mo,Ss,go,Sl,wr,wl,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function vo(s,t,e,n,i,o){Yi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_s.x=o*Yi.x-i*Yi.y,_s.y=i*Yi.x+o*Yi.y):_s.copy(Yi),s.copy(t),s.x+=_s.x,s.y+=_s.y,s.applyMatrix4(ih)}class ju extends qe{constructor(t=null,e=1,n=1,i,o,r,a,c,l=cn,u=cn,h,p){super(null,r,a,c,l,u,i,o,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends he{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new le,Tl=new le,xo=[],El=new Ai,Qu=new le,ws=new ut,bs=new fs;class An extends ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),El.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(El)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),bs.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,$i),Tl.multiplyMatrices(n,$i),ws.matrixWorld=Tl,ws.raycast(t,xo);for(let r=0,a=xo.length;r<a;r++){const c=xo[r];c.instanceId=o,c.object=this,e.push(c)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ju(new Float32Array(i*this.count),i,this.count,Ua,Pn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const br=new I,td=new I,ed=new ie;class mi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=br.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(br),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ed.getNormalMatrix(t),i=this.coplanarPoint(br).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new fs,Mo=new I;class Ha{constructor(t=new mi,e=new mi,n=new mi,i=new mi,o=new mi,r=new mi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],c=i[3],l=i[4],u=i[5],h=i[6],p=i[7],f=i[8],g=i[9],v=i[10],m=i[11],d=i[12],M=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-o,p-l,m-f,y-d).normalize(),n[1].setComponents(c+o,p+l,m+f,y+d).normalize(),n[2].setComponents(c+r,p+u,m+g,y+M).normalize(),n[3].setComponents(c-r,p-u,m-g,y-M).normalize(),n[4].setComponents(c-a,p-h,m-v,y-x).normalize(),e===Xn)n[5].setComponents(c+a,p+h,m+v,y+x).normalize();else if(e===Go)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Mo.x=i.normal.x>0?t.max.x:t.min.x,Mo.y=i.normal.y>0?t.max.y:t.min.y,Mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nd extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new k(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wo=new I,Xo=new I,Al=new le,Ts=new $c,yo=new fs,Tr=new I,Cl=new I;class id extends Pe{constructor(t=new Ce,e=new nd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Wo.fromBufferAttribute(e,i-1),Xo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=o,t.ray.intersectsSphere(yo)===!1)return;Al.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(Al);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const d=u.getX(v),M=u.getX(v+1),x=_o(this,t,Ts,c,d,M,v);x&&e.push(x)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),d=_o(this,t,Ts,c,v,m,g-1);d&&e.push(d)}}else{const f=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const d=_o(this,t,Ts,c,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){const v=_o(this,t,Ts,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function _o(s,t,e,n,i,o,r){const a=s.geometry.attributes.position;if(Wo.fromBufferAttribute(a,i),Xo.fromBufferAttribute(a,o),e.distanceSqToSegment(Wo,Xo,Tr,Cl)>n)return;Tr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Tr);if(!(l<t.near||l>t.far))return{distance:l,point:Cl.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Rl=new I,Pl=new I;class sd extends id{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Rl.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rl.distanceTo(Pl);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class be extends qe{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sh extends qe{constructor(t,e,n=Si,i,o,r,a=cn,c=cn,l,u=Gs){if(u!==Gs&&u!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ba(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const u=n[i],p=n[i+1]-u,f=(r-u)/p;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new Et:new I);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],o=[],r=[],a=new I,c=new le;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new I)}o[0]=new I,r[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(re(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(re(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Va extends Fn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class od extends Va{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let p=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;p*=u,f*=u,i(r,a,p,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const So=new I,Er=new Wa,Ar=new Wa,Cr=new Wa;class rd extends Fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%o]:(So.subVectors(i[0],i[1]).add(i[0]),l=So);const h=i[a%o],p=i[(a+1)%o];if(this.closed||a+2<o?u=i[(a+2)%o]:(So.subVectors(i[o-1],i[o-2]).add(i[o-1]),u=So),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Er.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,v,m),Ar.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,v,m),Cr.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Er.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),Ar.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),Cr.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(Er.calc(c),Ar.calc(c),Cr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dl(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function ad(s,t){const e=1-s;return e*e*t}function ld(s,t){return 2*(1-s)*s*t}function cd(s,t){return s*s*t}function Us(s,t,e,n){return ad(s,t)+ld(s,e)+cd(s,n)}function hd(s,t){const e=1-s;return e*e*e*t}function ud(s,t){const e=1-s;return 3*e*e*s*t}function dd(s,t){return 3*(1-s)*s*s*t}function fd(s,t){return s*s*s*t}function Ns(s,t,e,n,i){return hd(s,t)+ud(s,e)+dd(s,n)+fd(s,i)}class oh extends Fn{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ns(t,i.x,o.x,r.x,a.x),Ns(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pd extends Fn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ns(t,i.x,o.x,r.x,a.x),Ns(t,i.y,o.y,r.y,a.y),Ns(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rh extends Fn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class md extends Fn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Fn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Us(t,i.x,o.x,r.x),Us(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gd extends Fn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Us(t,i.x,o.x,r.x),Us(t,i.y,o.y,r.y),Us(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],u=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Dl(a,c.x,l.x,u.x,h.x),Dl(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Et().fromArray(i))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:od,CatmullRomCurve3:rd,CubicBezierCurve:oh,CubicBezierCurve3:pd,EllipseCurve:Va,LineCurve:rh,LineCurve3:md,QuadraticBezierCurve:ah,QuadraticBezierCurve3:gd,SplineCurve:lh});class vd extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ta[i.type]().fromJSON(i))}return this}}class Ea extends vd{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rh(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new ah(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new oh(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new Va(t,e,n,i,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Se extends Ce{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const u=[],h=[],p=[],f=[];let g=0;const v=[],m=n/2;let d=0;M(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(f,2));function M(){const y=new I,A=new I;let b=0;const E=(e-t)/n;for(let w=0;w<=o;w++){const _=[],S=w/o,P=S*(e-t)+t;for(let O=0;O<=i;O++){const B=O/i,q=B*c+a,H=Math.sin(q),Y=Math.cos(q);A.x=P*H,A.y=-S*n+m,A.z=P*Y,h.push(A.x,A.y,A.z),y.set(H,E,Y).normalize(),p.push(y.x,y.y,y.z),f.push(B,1-S),_.push(g++)}v.push(_)}for(let w=0;w<i;w++)for(let _=0;_<o;_++){const S=v[_][w],P=v[_+1][w],O=v[_+1][w+1],B=v[_][w+1];(t>0||_!==0)&&(u.push(S,P,B),b+=3),(e>0||_!==o-1)&&(u.push(P,O,B),b+=3)}l.addGroup(d,b,0),d+=b}function x(y){const A=g,b=new Et,E=new I;let w=0;const _=y===!0?t:e,S=y===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,m*S,0),p.push(0,S,0),f.push(.5,.5),g++;const P=g;for(let O=0;O<=i;O++){const q=O/i*c+a,H=Math.cos(q),Y=Math.sin(q);E.x=_*Y,E.y=m*S,E.z=_*H,h.push(E.x,E.y,E.z),p.push(0,S,0),b.x=H*.5+.5,b.y=Y*.5*S+.5,f.push(b.x,b.y),g++}for(let O=0;O<i;O++){const B=A+O,q=P+O;y===!0?u.push(q,q+1,B):u.push(q+1,q,B),w+=3}l.addGroup(d,w,y===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $o extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),u(),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(o.slice(),3)),this.setAttribute("uv",new ye(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new I,y=new I,A=new I;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],y),f(e[b+2],A),c(x,y,A,M)}function c(M,x,y,A){const b=A+1,E=[];for(let w=0;w<=b;w++){E[w]=[];const _=M.clone().lerp(y,w/b),S=x.clone().lerp(y,w/b),P=b-w;for(let O=0;O<=P;O++)O===0&&w===b?E[w][O]=_:E[w][O]=_.clone().lerp(S,O/P)}for(let w=0;w<b;w++)for(let _=0;_<2*(b-w)-1;_++){const S=Math.floor(_/2);_%2===0?(p(E[w][S+1]),p(E[w+1][S]),p(E[w][S])):(p(E[w][S+1]),p(E[w+1][S+1]),p(E[w+1][S]))}}function l(M){const x=new I;for(let y=0;y<o.length;y+=3)x.x=o[y+0],x.y=o[y+1],x.z=o[y+2],x.normalize().multiplyScalar(M),o[y+0]=x.x,o[y+1]=x.y,o[y+2]=x.z}function u(){const M=new I;for(let x=0;x<o.length;x+=3){M.x=o[x+0],M.y=o[x+1],M.z=o[x+2];const y=m(M)/2/Math.PI+.5,A=d(M)/Math.PI+.5;r.push(y,1-A)}g(),h()}function h(){for(let M=0;M<r.length;M+=6){const x=r[M+0],y=r[M+2],A=r[M+4],b=Math.max(x,y,A),E=Math.min(x,y,A);b>.9&&E<.1&&(x<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),A<.2&&(r[M+4]+=1))}}function p(M){o.push(M.x,M.y,M.z)}function f(M,x){const y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const M=new I,x=new I,y=new I,A=new I,b=new Et,E=new Et,w=new Et;for(let _=0,S=0;_<o.length;_+=9,S+=6){M.set(o[_+0],o[_+1],o[_+2]),x.set(o[_+3],o[_+4],o[_+5]),y.set(o[_+6],o[_+7],o[_+8]),b.set(r[S+0],r[S+1]),E.set(r[S+2],r[S+3]),w.set(r[S+4],r[S+5]),A.copy(M).add(x).add(y).divideScalar(3);const P=m(A);v(b,S+0,M,P),v(E,S+2,x,P),v(w,S+4,y,P)}}function v(M,x,y,A){A<0&&M.x===1&&(r[x]=M.x-1),y.x===0&&y.z===0&&(r[x]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.vertices,t.indices,t.radius,t.details)}}class _i extends $o{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _i(t.radius,t.detail)}}class hs extends Ea{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ea().fromJSON(i))}return this}}function xd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=ch(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=wd(s,t,o,e)),s.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let p=e;p<i;p+=e){const f=s[p],g=s[p+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ws(o,r,e,a,c,l,0),r}function ch(s,t,e,n,i){let o;if(i===Fd(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=Il(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=Il(r/n|0,s[r],s[r+1],o);return o&&us(o,o.next)&&(qs(o),o=o.next),o}function bi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(us(e,e.next)||Ae(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ws(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Cd(s,n,i,o);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(o?yd(s,n,i,o):Md(s)){t.push(c.i,s.i,l.i),qs(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=_d(bi(s),t),Ws(s,t,e,n,i,o,2)):r===2&&Sd(s,t,e,n,i,o):Ws(bi(s),t,e,n,i,o,1);break}}}function Md(s){const t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(i,o,r),h=Math.min(a,c,l),p=Math.max(i,o,r),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&Ps(i,a,o,c,r,l,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yd(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Ae(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,u=i.y,h=o.y,p=r.y,f=Math.min(a,c,l),g=Math.min(u,h,p),v=Math.max(a,c,l),m=Math.max(u,h,p),d=Aa(f,g,t,e,n),M=Aa(v,m,t,e,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=d&&y&&y.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Ps(a,u,c,h,l,p,x.x,x.y)&&Ae(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&Ps(a,u,c,h,l,p,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=d;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Ps(a,u,c,h,l,p,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&Ps(a,u,c,h,l,p,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _d(s,t){let e=s;do{const n=e.prev,i=e.next.next;!us(n,i)&&uh(n,e,e.next,i)&&Xs(n,i)&&Xs(i,n)&&(t.push(n.i,e.i,i.i),qs(e),qs(e.next),e=s=i),e=e.next}while(e!==s);return bi(e)}function Sd(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Dd(r,a)){let c=dh(r,a);r=bi(r,r.next),c=bi(c,c.next),Ws(r,t,e,n,i,o,0),Ws(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function wd(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=ch(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Pd(l))}i.sort(bd);for(let o=0;o<i.length;o++)e=Td(i[o],e);return e}function bd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Td(s,t){const e=Ed(s,t);if(!e)return t;const n=dh(e,s);return bi(n,n.next),bi(e,e.next)}function Ed(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(us(s,e))return e;do{if(us(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>o&&(o=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&hh(i<l?n:o,i,c,l,i<l?o:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);Xs(e,s)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&Ad(r,e)))&&(r=e,u=h)}e=e.next}while(e!==a);return r}function Ad(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Cd(s,t,e,n){let i=s;do i.z===0&&(i.z=Aa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Rd(i)}function Rd(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function Aa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Pd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hh(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function Ps(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&hh(s,t,e,n,i,o,r,a)}function Dd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Id(s,t)&&(Xs(s,t)&&Xs(t,s)&&Ld(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||us(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function us(s,t){return s.x===t.x&&s.y===t.y}function uh(s,t,e,n){const i=bo(Ae(s,t,e)),o=bo(Ae(s,t,n)),r=bo(Ae(e,n,s)),a=bo(Ae(e,n,t));return!!(i!==o&&r!==a||i===0&&wo(s,e,t)||o===0&&wo(s,n,t)||r===0&&wo(e,s,n)||a===0&&wo(e,t,n))}function wo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function bo(s){return s>0?1:s<0?-1:0}function Id(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&uh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Xs(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function Ld(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function dh(s,t){const e=Ca(s.i,s.x,s.y),n=Ca(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Il(s,t,e,n){const i=Ca(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ca(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fd(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Ud{static triangulate(t,e,n=2){return xd(t,e,n)}}class Os{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Os.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Ll(t),Fl(n,t);let r=t.length;e.forEach(Ll);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,Fl(n,e[c]);const a=Ud.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Ll(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Fl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ti extends Ce{constructor(t=new hs([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ye(i,3)),this.setAttribute("uv",new ye(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Nd;let x,y=!1,A,b,E,w;d&&(x=d.getSpacedPoints(u),y=!0,p=!1,A=d.computeFrenetFrames(u,!1),b=new I,E=new I,w=new I),p||(m=0,f=0,g=0,v=0);const _=a.extractPoints(l);let S=_.shape;const P=_.holes;if(!Os.isClockWise(S)){S=S.reverse();for(let at=0,ft=P.length;at<ft;at++){const et=P[at];Os.isClockWise(et)&&(P[at]=et.reverse())}}function B(at){const et=10000000000000001e-36;let Tt=at[0];for(let rt=1;rt<=at.length;rt++){const C=rt%at.length,T=at[C],Z=T.x-Tt.x,lt=T.y-Tt.y,pt=Z*Z+lt*lt,ht=Math.max(Math.abs(T.x),Math.abs(T.y),Math.abs(Tt.x),Math.abs(Tt.y)),Vt=et*ht*ht;if(pt<=Vt){at.splice(C,1),rt--;continue}Tt=T}}B(S),P.forEach(B);const q=P.length,H=S;for(let at=0;at<q;at++){const ft=P[at];S=S.concat(ft)}function Y(at,ft,et){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(ft,et)}const $=S.length;function D(at,ft,et){let Tt,rt,C;const T=at.x-ft.x,Z=at.y-ft.y,lt=et.x-at.x,pt=et.y-at.y,ht=T*T+Z*Z,Vt=T*pt-Z*lt;if(Math.abs(Vt)>Number.EPSILON){const Ct=Math.sqrt(ht),Ot=Math.sqrt(lt*lt+pt*pt),ee=ft.x-Z/Ct,St=ft.y+T/Ct,Bt=et.x-pt/Ot,yt=et.y+lt/Ot,Dt=((Bt-ee)*pt-(yt-St)*lt)/(T*pt-Z*lt);Tt=ee+T*Dt-at.x,rt=St+Z*Dt-at.y;const _t=Tt*Tt+rt*rt;if(_t<=2)return new Et(Tt,rt);C=Math.sqrt(_t/2)}else{let Ct=!1;T>Number.EPSILON?lt>Number.EPSILON&&(Ct=!0):T<-Number.EPSILON?lt<-Number.EPSILON&&(Ct=!0):Math.sign(Z)===Math.sign(pt)&&(Ct=!0),Ct?(Tt=-Z,rt=T,C=Math.sqrt(ht)):(Tt=T,rt=Z,C=Math.sqrt(ht/2))}return new Et(Tt/C,rt/C)}const K=[];for(let at=0,ft=H.length,et=ft-1,Tt=at+1;at<ft;at++,et++,Tt++)et===ft&&(et=0),Tt===ft&&(Tt=0),K[at]=D(H[at],H[et],H[Tt]);const L=[];let F,j=K.concat();for(let at=0,ft=q;at<ft;at++){const et=P[at];F=[];for(let Tt=0,rt=et.length,C=rt-1,T=Tt+1;Tt<rt;Tt++,C++,T++)C===rt&&(C=0),T===rt&&(T=0),F[Tt]=D(et[Tt],et[C],et[T]);L.push(F),j=j.concat(F)}const vt=[],N=[];for(let at=0;at<m;at++){const ft=at/m,et=f*Math.cos(ft*Math.PI/2),Tt=g*Math.sin(ft*Math.PI/2)+v;for(let rt=0,C=H.length;rt<C;rt++){const T=Y(H[rt],K[rt],Tt);Mt(T.x,T.y,-et),ft==0&&vt.push(T)}for(let rt=0,C=q;rt<C;rt++){const T=P[rt];F=L[rt];const Z=[];for(let lt=0,pt=T.length;lt<pt;lt++){const ht=Y(T[lt],F[lt],Tt);Mt(ht.x,ht.y,-et),ft==0&&Z.push(ht)}ft==0&&N.push(Z)}}const V=Os.triangulateShape(vt,N),X=V.length,W=g+v;for(let at=0;at<$;at++){const ft=p?Y(S[at],j[at],W):S[at];y?(E.copy(A.normals[0]).multiplyScalar(ft.x),b.copy(A.binormals[0]).multiplyScalar(ft.y),w.copy(x[0]).add(E).add(b),Mt(w.x,w.y,w.z)):Mt(ft.x,ft.y,0)}for(let at=1;at<=u;at++)for(let ft=0;ft<$;ft++){const et=p?Y(S[ft],j[ft],W):S[ft];y?(E.copy(A.normals[at]).multiplyScalar(et.x),b.copy(A.binormals[at]).multiplyScalar(et.y),w.copy(x[at]).add(E).add(b),Mt(w.x,w.y,w.z)):Mt(et.x,et.y,h/u*at)}for(let at=m-1;at>=0;at--){const ft=at/m,et=f*Math.cos(ft*Math.PI/2),Tt=g*Math.sin(ft*Math.PI/2)+v;for(let rt=0,C=H.length;rt<C;rt++){const T=Y(H[rt],K[rt],Tt);Mt(T.x,T.y,h+et)}for(let rt=0,C=P.length;rt<C;rt++){const T=P[rt];F=L[rt];for(let Z=0,lt=T.length;Z<lt;Z++){const pt=Y(T[Z],F[Z],Tt);y?Mt(pt.x,pt.y+x[u-1].y,x[u-1].x+et):Mt(pt.x,pt.y,h+et)}}}G(),ct();function G(){const at=i.length/3;if(p){let ft=0,et=$*ft;for(let Tt=0;Tt<X;Tt++){const rt=V[Tt];Nt(rt[2]+et,rt[1]+et,rt[0]+et)}ft=u+m*2,et=$*ft;for(let Tt=0;Tt<X;Tt++){const rt=V[Tt];Nt(rt[0]+et,rt[1]+et,rt[2]+et)}}else{for(let ft=0;ft<X;ft++){const et=V[ft];Nt(et[2],et[1],et[0])}for(let ft=0;ft<X;ft++){const et=V[ft];Nt(et[0]+$*u,et[1]+$*u,et[2]+$*u)}}n.addGroup(at,i.length/3-at,0)}function ct(){const at=i.length/3;let ft=0;gt(H,ft),ft+=H.length;for(let et=0,Tt=P.length;et<Tt;et++){const rt=P[et];gt(rt,ft),ft+=rt.length}n.addGroup(at,i.length/3-at,1)}function gt(at,ft){let et=at.length;for(;--et>=0;){const Tt=et;let rt=et-1;rt<0&&(rt=at.length-1);for(let C=0,T=u+m*2;C<T;C++){const Z=$*C,lt=$*(C+1),pt=ft+Tt+Z,ht=ft+rt+Z,Vt=ft+rt+lt,Ct=ft+Tt+lt;At(pt,ht,Vt,Ct)}}}function Mt(at,ft,et){c.push(at),c.push(ft),c.push(et)}function Nt(at,ft,et){z(at),z(ft),z(et);const Tt=i.length/3,rt=M.generateTopUV(n,i,Tt-3,Tt-2,Tt-1);Qt(rt[0]),Qt(rt[1]),Qt(rt[2])}function At(at,ft,et,Tt){z(at),z(ft),z(Tt),z(ft),z(et),z(Tt);const rt=i.length/3,C=M.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);Qt(C[0]),Qt(C[1]),Qt(C[3]),Qt(C[1]),Qt(C[2]),Qt(C[3])}function z(at){i.push(c[at*3+0]),i.push(c[at*3+1]),i.push(c[at*3+2])}function Qt(at){o.push(at.x),o.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Od(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ta[i.type]().fromJSON(i)),new Ti(n,t.options)}}const Nd={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new Et(o,r),new Et(a,c),new Et(l,u)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[o*3],m=t[o*3+1],d=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Et(r,1-c),new Et(l,1-h),new Et(p,1-g),new Et(v,1-d)]:[new Et(a,1-c),new Et(u,1-h),new Et(f,1-g),new Et(m,1-d)]}};function Od(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xa extends $o{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xa(t.radius,t.detail)}}class Ee extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=t/a,p=e/c,f=[],g=[],v=[],m=[];for(let d=0;d<u;d++){const M=d*p-r;for(let x=0;x<l;x++){const y=x*h-o;g.push(y,-M,0),v.push(0,0,1),m.push(x/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const x=M+l*d,y=M+l*(d+1),A=M+1+l*(d+1),b=M+1+l*d;f.push(x,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ei extends Ce{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new I,p=new I,f=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const M=[],x=d/n;let y=0;d===0&&r===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const b=A/e;h.x=-t*Math.cos(i+b*o)*Math.sin(r+x*a),h.y=t*Math.cos(r+x*a),h.z=t*Math.sin(i+b*o)*Math.sin(r+x*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),m.push(b+y,1-x),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const x=u[d][M+1],y=u[d][M],A=u[d+1][M],b=u[d+1][M+1];(d!==0||r>0)&&f.push(x,y,b),(d!==n-1||c<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zs extends Ce{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],u=new I,h=new I,p=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*o,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,d=(i+1)*(f-1)+g,M=(i+1)*f+g;r.push(v,m,M),r.push(m,d,M)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class It extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new k(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zd extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kd extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ul={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Bd{constructor(t,e,n){const i=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&i.onStart!==void 0&&i.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,i.onProgress!==void 0&&i.onProgress(u,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Gd=new Bd;class qa{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}qa.DEFAULT_MATERIAL_NAME="__DEFAULT";class Hd extends qa{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Ul.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Vs("img");function c(){u(),Ul.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){u(),i&&i(h),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Vd extends qa{constructor(t){super(t)}load(t,e,n,i){const o=new qe,r=new Hd(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class Zo extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new k(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wd extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new k(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Rr=new le,Nl=new I,Ol=new I;class Ya{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Nl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nl),Ol.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ol),e.updateMatrixWorld(),Rr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Xd extends Ya{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ls*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class qd extends Zo{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Xd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const zl=new le,Es=new I,Pr=new I;class Yd extends Ya{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Es.setFromMatrixPosition(t.matrixWorld),n.position.copy(Es),Pr.copy(n.position),Pr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pr),n.updateMatrixWorld(),i.makeTranslation(-Es.x,-Es.y,-Es.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}}class kl extends Zo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $a extends th{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $d extends Ya{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zd extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new $d}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jd extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Bl(s,t,e,n){const i=Kd(n);switch(e){case zc:return s*t;case Bc:return s*t;case Gc:return s*t*2;case Ua:return s*t/i.components*i.byteLength;case Na:return s*t/i.components*i.byteLength;case Hc:return s*t*2/i.components*i.byteLength;case Oa:return s*t*2/i.components*i.byteLength;case kc:return s*t*3/i.components*i.byteLength;case bn:return s*t*4/i.components*i.byteLength;case za:return s*t*4/i.components*i.byteLength;case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qr:case ea:return Math.max(s,16)*Math.max(t,8)/4;case jr:case ta:return Math.max(s,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case No:case Ma:case ya:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vc:case _a:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sa:case wa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kd(s){switch(s){case $n:case Uc:return{byteLength:1,components:1};case ks:case Nc:case $s:return{byteLength:2,components:1};case La:case Fa:return{byteLength:2,components:4};case Si:case Ia:case Pn:return{byteLength:4,components:1};case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fh(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function jd(s){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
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
#endif`,jf=`struct PhysicalMaterial {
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
}`,Qf=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,Em=`#define TOON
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
}`,Am=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Qd,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:of,aomap_fragment:rf,aomap_pars_fragment:af,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:xf,color_fragment:Mf,color_pars_fragment:yf,color_pars_vertex:_f,color_vertex:Sf,common:wf,cube_uv_reflection_fragment:bf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Af,emissivemap_fragment:Cf,emissivemap_pars_fragment:Rf,colorspace_fragment:Pf,colorspace_pars_fragment:Df,envmap_fragment:If,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Ff,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:qf,envmap_vertex:Nf,fog_vertex:Of,fog_pars_vertex:zf,fog_fragment:kf,fog_pars_fragment:Bf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:$f,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Kf,lights_physical_pars_fragment:jf,lights_fragment_begin:Qf,lights_fragment_maps:tp,lights_fragment_end:ep,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:op,map_fragment:rp,map_pars_fragment:ap,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:vp,normal_fragment_maps:xp,normal_pars_fragment:Mp,normal_pars_vertex:yp,normal_vertex:_p,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ep,opaque_fragment:Ap,packing:Cp,premultiplied_alpha_fragment:Rp,project_vertex:Pp,dithering_fragment:Dp,dithering_pars_fragment:Ip,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Np,shadowmap_vertex:Op,shadowmask_pars_fragment:zp,skinbase_vertex:kp,skinning_pars_vertex:Bp,skinning_vertex:Gp,skinnormal_vertex:Hp,specularmap_fragment:Vp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:$p,uv_pars_fragment:Zp,uv_pars_vertex:Jp,uv_vertex:Kp,worldpos_vertex:jp,background_vert:Qp,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:om,depth_frag:rm,distanceRGBA_vert:am,distanceRGBA_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:vm,meshmatcap_frag:xm,meshnormal_vert:Mm,meshnormal_frag:ym,meshphong_vert:_m,meshphong_frag:Sm,meshphysical_vert:wm,meshphysical_frag:bm,meshtoon_vert:Tm,meshtoon_frag:Em,points_vert:Am,points_frag:Cm,shadow_vert:Rm,shadow_frag:Pm,sprite_vert:Dm,sprite_frag:Im},Ut={common:{diffuse:{value:new k(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new k(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new k(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new k(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Cn={basic:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new k(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new k(0)},specular:{value:new k(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:je([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new k(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:je([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new k(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:je([Ut.points,Ut.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:je([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:je([Ut.common,Ut.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:je([Ut.sprite,Ut.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:je([Ut.common,Ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:je([Ut.lights,Ut.fog,{color:{value:new k(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Cn.physical={uniforms:je([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new k(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new k(0)},specularColor:{value:new k(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const To={r:0,b:0,g:0},ui=new mn,Lm=new le;function Fm(s,t,e,n,i,o,r){const a=new k(0);let c=o===!0?0:1,l,u,h=null,p=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const A=g(x);A===null?d(a,c):A&&A.isColor&&(d(A,1),y=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===Yo)?(u===void 0&&(u=new ut(new Pt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:cs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ui.copy(y.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(ui)),u.material.toneMapped=fe.getTransfer(A.colorSpace)!==xe,(h!==A||p!==A.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=A,p=A.version,f=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ut(new Ee(2,2),new en({name:"BackgroundMaterial",uniforms:cs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(A.colorSpace)!==xe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||p!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=A,p=A.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,y){x.getRGB(To,Qc(s)),n.buffers.color.setClear(To.r,To.g,To.b,y,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:v,addToRenderList:m,dispose:M}}function Um(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let o=i,r=!1;function a(S,P,O,B,q){let H=!1;const Y=h(B,O,P);o!==Y&&(o=Y,l(o.object)),H=f(S,B,O,q),H&&g(S,B,O,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(S,P,O,B),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,P,O){const B=O.wireframe===!0;let q=n[S.id];q===void 0&&(q={},n[S.id]=q);let H=q[P.id];H===void 0&&(H={},q[P.id]=H);let Y=H[B];return Y===void 0&&(Y=p(c()),H[B]=Y),Y}function p(S){const P=[],O=[],B=[];for(let q=0;q<e;q++)P[q]=0,O[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,P,O,B){const q=o.attributes,H=P.attributes;let Y=0;const $=O.getAttributes();for(const D in $)if($[D].location>=0){const L=q[D];let F=H[D];if(F===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(F=S.instanceColor)),L===void 0||L.attribute!==F||F&&L.data!==F.data)return!0;Y++}return o.attributesNum!==Y||o.index!==B}function g(S,P,O,B){const q={},H=P.attributes;let Y=0;const $=O.getAttributes();for(const D in $)if($[D].location>=0){let L=H[D];L===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(L=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(L=S.instanceColor));const F={};F.attribute=L,L&&L.data&&(F.data=L.data),q[D]=F,Y++}o.attributes=q,o.attributesNum=Y,o.index=B}function v(){const S=o.newAttributes;for(let P=0,O=S.length;P<O;P++)S[P]=0}function m(S){d(S,0)}function d(S,P){const O=o.newAttributes,B=o.enabledAttributes,q=o.attributeDivisors;O[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),q[S]!==P&&(s.vertexAttribDivisor(S,P),q[S]=P)}function M(){const S=o.newAttributes,P=o.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==S[O]&&(s.disableVertexAttribArray(O),P[O]=0)}function x(S,P,O,B,q,H,Y){Y===!0?s.vertexAttribIPointer(S,P,O,q,H):s.vertexAttribPointer(S,P,O,B,q,H)}function y(S,P,O,B){v();const q=B.attributes,H=O.getAttributes(),Y=P.defaultAttributeValues;for(const $ in H){const D=H[$];if(D.location>=0){let K=q[$];if(K===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){const L=K.normalized,F=K.itemSize,j=t.get(K);if(j===void 0)continue;const vt=j.buffer,N=j.type,V=j.bytesPerElement,X=N===s.INT||N===s.UNSIGNED_INT||K.gpuType===Ia;if(K.isInterleavedBufferAttribute){const W=K.data,G=W.stride,ct=K.offset;if(W.isInstancedInterleavedBuffer){for(let gt=0;gt<D.locationSize;gt++)d(D.location+gt,W.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let gt=0;gt<D.locationSize;gt++)m(D.location+gt);s.bindBuffer(s.ARRAY_BUFFER,vt);for(let gt=0;gt<D.locationSize;gt++)x(D.location+gt,F/D.locationSize,N,L,G*V,(ct+F/D.locationSize*gt)*V,X)}else{if(K.isInstancedBufferAttribute){for(let W=0;W<D.locationSize;W++)d(D.location+W,K.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let W=0;W<D.locationSize;W++)m(D.location+W);s.bindBuffer(s.ARRAY_BUFFER,vt);for(let W=0;W<D.locationSize;W++)x(D.location+W,F/D.locationSize,N,L,F*V,F/D.locationSize*W*V,X)}}else if(Y!==void 0){const L=Y[$];if(L!==void 0)switch(L.length){case 2:s.vertexAttrib2fv(D.location,L);break;case 3:s.vertexAttrib3fv(D.location,L);break;case 4:s.vertexAttrib4fv(D.location,L);break;default:s.vertexAttrib1fv(D.location,L)}}}}M()}function A(){w();for(const S in n){const P=n[S];for(const O in P){const B=P[O];for(const q in B)u(B[q].object),delete B[q];delete P[O]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const O in P){const B=P[O];for(const q in B)u(B[q].object),delete B[q];delete P[O]}delete n[S.id]}function E(S){for(const P in n){const O=n[P];if(O[S.id]===void 0)continue;const B=O[S.id];for(const q in B)u(B[q].object),delete B[q];delete O[S.id]}}function w(){_(),r=!0,o!==i&&(o=i,l(o.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Nm(s,t,e){let n;function i(l){n=l}function o(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,p){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*p[v];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Om(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==bn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const w=E===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==$n&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Pn&&!w)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:b}}function zm(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new mi,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||n!==0||i;return i=p,n=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||g===null||g.length===0||o&&!m)o?u(null):l();else{const M=o?0:n,x=M*4;let y=d.clippingState||null;c.value=y,y=u(g,p,x,f);for(let A=0;A!==x;++A)y[A]=e[A];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const d=f+v*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,y=f;x!==v;++x,y+=4)r.copy(h[x]).applyMatrix4(M,a),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function km(s){let t=new WeakMap;function e(r,a){return a===Zr?r.mapping=os:a===Jr&&(r.mapping=rs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Zr||a===Jr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Zu(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const ts=4,Gl=[.125,.215,.35,.446,.526,.582],xi=20,Dr=new $a,Hl=new k;let Ir=null,Lr=0,Fr=0,Ur=!1;const gi=(1+Math.sqrt(5))/2,Zi=1/gi,Vl=[new I(-gi,Zi,0),new I(gi,Zi,0),new I(-Zi,0,gi),new I(Zi,0,gi),new I(0,gi,-Zi),new I(0,gi,Zi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Bm=new I;class Wl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=Bm}=o;Ir=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ir,Lr,Fr),this._renderer.xr.enabled=Ur,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ir=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:$s,format:bn,colorSpace:as,depthBuffer:!1},i=Xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(o)),this._blurMaterial=Hm(o,t,e)}return i}_compileMaterial(t){const e=new ut(this._lodPlanes[0],t);this._renderer.compile(e,Dr)}_sceneToCubeUV(t,e,n,i,o){const c=new sn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(Hl),h.toneMapping=si,h.autoClear=!1;const g=new Ri({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),v=new ut(new Pt,g);let m=!1;const d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,m=!0):(g.color.copy(Hl),m=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[M],o.y,o.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[M],o.z)):(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[M]));const y=this._cubeSize;Eo(i,x*y,M>2?y:0,y,y),h.setRenderTarget(i),m&&h.render(v,c),h.render(t,c)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=p,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===os||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new ut(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Eo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Dr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Vl[(i-o-1)%Vl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ut(this._lodPlanes[i],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*xi-1),v=o/g,m=isFinite(o)?1+Math.floor(u*v):xi;m>xi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const d=[];let M=0;for(let E=0;E<xi;++E){const w=E/v,_=Math.exp(-w*w/2);d.push(_),E===0?M+=_:E<m&&(M+=2*_)}for(let E=0;E<d.length;E++)d[E]=d[E]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;const y=this._sizeLods[i],A=3*y*(i>x-ts?i-x+ts:0),b=4*(this._cubeSize-y);Eo(e,A,b,3*y,2*y),c.setRenderTarget(e),c.render(h,Dr)}}function Gm(s){const t=[],e=[],n=[];let i=s;const o=s-ts+1+Gl.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-ts?c=Gl[r-s+ts-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,d=1,M=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(d*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,w=b>2?0:-1,_=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];M.set(_,v*g*b),x.set(p,m*g*b);const S=[b,b,b,b,b,b];y.set(S,d*g*b)}const A=new Ce;A.setAttribute("position",new he(M,v)),A.setAttribute("uv",new he(x,m)),A.setAttribute("faceIndex",new he(y,d)),t.push(A),i>ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xl(s,t,e){const n=new wi(s,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Hm(s,t,e){const n=new Float32Array(xi),i=new I(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ql(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Yl(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}function Vm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zr||c===Jr,u=c===os||c===rs;if(l||u){let h=t.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Wl(s)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Wl(s)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Wm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Oo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Xm(s,t,e,n){const i={},o=new WeakMap;function r(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete i[p.id];const f=o.get(p);f&&(t.remove(f),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return i[p.id]===!0||(p.addEventListener("dispose",r),i[p.id]=!0,e.memory.geometries++),p}function c(h){const p=h.attributes;for(const f in p)t.update(p[f],s.ARRAY_BUFFER)}function l(h){const p=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){const A=M[x+0],b=M[x+1],E=M[x+2];p.push(A,b,b,E,E,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const A=x+0,b=x+1,E=x+2;p.push(A,b,b,E,E,A)}}else return;const m=new(qc(p)?jc:Kc)(p,1);m.version=v;const d=o.get(h);d&&t.remove(d),o.set(h,m)}function u(h){const p=o.get(h);if(p){const f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function qm(s,t,e){let n;function i(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,f){s.drawElements(n,f,o,p*r),e.update(f,n,1)}function l(p,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,p*r,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function h(p,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/r,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,p,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=f[M]*v[M];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ym(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $m(s,t,e){const n=new WeakMap,i=new Me;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let _=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const b=new Float32Array(y*A*4*h),E=new Yc(b,y,A,h);E.type=Pn,E.needsUpdate=!0;const w=x*4;for(let S=0;S<h;S++){const P=m[S],O=d[S],B=M[S],q=y*A*4*S;for(let H=0;H<P.count;H++){const Y=H*w;f===!0&&(i.fromBufferAttribute(P,H),b[q+Y+0]=i.x,b[q+Y+1]=i.y,b[q+Y+2]=i.z,b[q+Y+3]=0),g===!0&&(i.fromBufferAttribute(O,H),b[q+Y+4]=i.x,b[q+Y+5]=i.y,b[q+Y+6]=i.z,b[q+Y+7]=0),v===!0&&(i.fromBufferAttribute(B,H),b[q+Y+8]=i.x,b[q+Y+9]=i.y,b[q+Y+10]=i.z,b[q+Y+11]=B.itemSize===4?i.w:1)}}p={count:h,texture:E,size:new Et(y,A)},n.set(a,p),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:o}}function Zm(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return h}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const ph=new qe,$l=new sh(1,1),mh=new Yc,gh=new Iu,vh=new eh,Zl=[],Jl=[],Kl=new Float32Array(16),jl=new Float32Array(9),Ql=new Float32Array(4);function ps(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Zl[i];if(o===void 0&&(o=new Float32Array(i),Zl[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Jo(s,t){let e=Jl[t];e===void 0&&(e=new Int32Array(t),Jl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function t0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,n))return;Ql.set(n),s.uniformMatrix2fv(this.addr,!1,Ql),Be(e,n)}}function e0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,n))return;jl.set(n),s.uniformMatrix3fv(this.addr,!1,jl),Be(e,n)}}function n0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,n))return;Kl.set(n),s.uniformMatrix4fv(this.addr,!1,Kl),Be(e,n)}}function i0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function s0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function o0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function r0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function a0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function l0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function c0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function h0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function u0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?($l.compareFunction=Xc,o=$l):o=ph,e.setTexture2D(t||o,i)}function d0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gh,i)}function f0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vh,i)}function p0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mh,i)}function m0(s){switch(s){case 5126:return Jm;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(s,t){s.uniform1fv(this.addr,t)}function v0(s,t){const e=ps(t,this.size,2);s.uniform2fv(this.addr,e)}function x0(s,t){const e=ps(t,this.size,3);s.uniform3fv(this.addr,e)}function M0(s,t){const e=ps(t,this.size,4);s.uniform4fv(this.addr,e)}function y0(s,t){const e=ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _0(s,t){const e=ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function S0(s,t){const e=ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function w0(s,t){s.uniform1iv(this.addr,t)}function b0(s,t){s.uniform2iv(this.addr,t)}function T0(s,t){s.uniform3iv(this.addr,t)}function E0(s,t){s.uniform4iv(this.addr,t)}function A0(s,t){s.uniform1uiv(this.addr,t)}function C0(s,t){s.uniform2uiv(this.addr,t)}function R0(s,t){s.uniform3uiv(this.addr,t)}function P0(s,t){s.uniform4uiv(this.addr,t)}function D0(s,t,e){const n=this.cache,i=t.length,o=Jo(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||ph,o[r])}function I0(s,t,e){const n=this.cache,i=t.length,o=Jo(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||gh,o[r])}function L0(s,t,e){const n=this.cache,i=t.length,o=Jo(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||vh,o[r])}function F0(s,t,e){const n=this.cache,i=t.length,o=Jo(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||mh,o[r])}function U0(s){switch(s){case 5126:return g0;case 35664:return v0;case 35665:return x0;case 35666:return M0;case 35674:return y0;case 35675:return _0;case 35676:return S0;case 5124:case 35670:return w0;case 35667:case 35671:return b0;case 35668:case 35672:return T0;case 35669:case 35673:return E0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return F0}}class N0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m0(e.type)}}class O0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U0(e.type)}}class z0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Nr=/(\w+)(\])?(\[|\.)?/g;function tc(s,t){s.seq.push(t),s.map[t.id]=t}function k0(s,t,e){const n=s.name,i=n.length;for(Nr.lastIndex=0;;){const o=Nr.exec(n),r=Nr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){tc(e,l===void 0?new N0(a,s,t):new O0(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new z0(a),tc(e,h)),e=h}}}class zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);k0(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function ec(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const B0=37297;let G0=0;function H0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const nc=new ie;function V0(s){fe._getMatrix(nc,fe.workingColorSpace,s);const t=`mat3( ${nc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case Bo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ic(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+H0(s.getShaderSource(t),r)}else return i}function W0(s,t){const e=V0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X0(s,t){let e;switch(t){case Wh:e="Linear";break;case Xh:e="Reinhard";break;case qh:e="Cineon";break;case Lc:e="ACESFilmic";break;case $h:e="AgX";break;case Zh:e="Neutral";break;case Yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ao=new I;function q0(){fe.getLuminanceCoefficients(Ao);const s=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function $0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Ds(s){return s!==""}function sc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(s){return s.replace(J0,j0)}const K0=new Map;function j0(s,t){let e=oe[t];if(e===void 0){const n=K0.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(s){return s.replace(Q0,tg)}function tg(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function ac(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case os:case rs:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ic:t="ENVMAP_BLENDING_MULTIPLY";break;case Hh:t="ENVMAP_BLENDING_MIX";break;case Vh:t="ENVMAP_BLENDING_ADD";break}return t}function og(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rg(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=eg(e),l=ng(e),u=ig(e),h=sg(e),p=og(e),f=Y0(e),g=$0(o),v=i.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),d.length>0&&(d+=`
`)):(m=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),d=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?oe.tonemapping_pars_fragment:"",e.toneMapping!==si?X0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,W0("linearToOutputTexel",e.outputColorSpace),q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),r=Ra(r),r=sc(r,e),r=oc(r,e),a=Ra(a),a=sc(a,e),a=oc(a,e),r=rc(r),a=rc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=M+m+r,y=M+d+a,A=ec(i,i.VERTEX_SHADER,x),b=ec(i,i.FRAGMENT_SHADER,y);i.attachShader(v,A),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(P){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(A).trim(),q=i.getShaderInfoLog(b).trim();let H=!0,Y=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,b);else{const $=ic(i,A,"vertex"),D=ic(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+$+`
`+D)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||q==="")&&(Y=!1);Y&&(P.diagnostics={runnable:H,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:q,prefix:d}})}i.deleteShader(A),i.deleteShader(b),w=new zo(i,v),_=Z0(i,v)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,B0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let ag=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cg(t),e.set(t,n)),n}}class cg{constructor(t){this.id=ag++,this.code=t,this.usedTimes=0}}function hg(s,t,e,n,i,o,r){const a=new Zc,c=new lg,l=new Set,u=[],h=i.logarithmicDepthBuffer,p=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,P,O,B){const q=O.fog,H=B.geometry,Y=_.isMeshStandardMaterial?O.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||Y),D=$&&$.mapping===Yo?$.image.height:null,K=g[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const L=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,F=L!==void 0?L.length:0;let j=0;H.morphAttributes.position!==void 0&&(j=1),H.morphAttributes.normal!==void 0&&(j=2),H.morphAttributes.color!==void 0&&(j=3);let vt,N,V,X;if(K){const Wt=Cn[K];vt=Wt.vertexShader,N=Wt.fragmentShader}else vt=_.vertexShader,N=_.fragmentShader,c.update(_),V=c.getVertexShaderID(_),X=c.getFragmentShaderID(_);const W=s.getRenderTarget(),G=s.state.buffers.depth.getReversed(),ct=B.isInstancedMesh===!0,gt=B.isBatchedMesh===!0,Mt=!!_.map,Nt=!!_.matcap,At=!!$,z=!!_.aoMap,Qt=!!_.lightMap,at=!!_.bumpMap,ft=!!_.normalMap,et=!!_.displacementMap,Tt=!!_.emissiveMap,rt=!!_.metalnessMap,C=!!_.roughnessMap,T=_.anisotropy>0,Z=_.clearcoat>0,lt=_.dispersion>0,pt=_.iridescence>0,ht=_.sheen>0,Vt=_.transmission>0,Ct=T&&!!_.anisotropyMap,Ot=Z&&!!_.clearcoatMap,ee=Z&&!!_.clearcoatNormalMap,St=Z&&!!_.clearcoatRoughnessMap,Bt=pt&&!!_.iridescenceMap,yt=pt&&!!_.iridescenceThicknessMap,Dt=ht&&!!_.sheenColorMap,_t=ht&&!!_.sheenRoughnessMap,Ft=!!_.specularMap,Lt=!!_.specularColorMap,kt=!!_.specularIntensityMap,U=Vt&&!!_.transmissionMap,st=Vt&&!!_.thicknessMap,Q=!!_.gradientMap,it=!!_.alphaMap,xt=_.alphaTest>0,mt=!!_.alphaHash,Gt=!!_.extensions;let Yt=si;_.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Yt=s.toneMapping);const te={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:vt,fragmentShader:N,defines:_.defines,customVertexShaderID:V,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:gt,batchingColor:gt&&B._colorsTexture!==null,instancing:ct,instancingColor:ct&&B.instanceColor!==null,instancingMorph:ct&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:as,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:Nt,envMap:At,envMapMode:At&&$.mapping,envMapCubeUVHeight:D,aoMap:z,lightMap:Qt,bumpMap:at,normalMap:ft,displacementMap:p&&et,emissiveMap:Tt,normalMapObjectSpace:ft&&_.normalMapType===Qh,normalMapTangentSpace:ft&&_.normalMapType===Wc,metalnessMap:rt,roughnessMap:C,anisotropy:T,anisotropyMap:Ct,clearcoat:Z,clearcoatMap:Ot,clearcoatNormalMap:ee,clearcoatRoughnessMap:St,dispersion:lt,iridescence:pt,iridescenceMap:Bt,iridescenceThicknessMap:yt,sheen:ht,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:Ft,specularColorMap:Lt,specularIntensityMap:kt,transmission:Vt,transmissionMap:U,thicknessMap:st,gradientMap:Q,opaque:_.transparent===!1&&_.blending===es&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:xt,alphaHash:mt,combine:_.combine,mapUv:Mt&&v(_.map.channel),aoMapUv:z&&v(_.aoMap.channel),lightMapUv:Qt&&v(_.lightMap.channel),bumpMapUv:at&&v(_.bumpMap.channel),normalMapUv:ft&&v(_.normalMap.channel),displacementMapUv:et&&v(_.displacementMap.channel),emissiveMapUv:Tt&&v(_.emissiveMap.channel),metalnessMapUv:rt&&v(_.metalnessMap.channel),roughnessMapUv:C&&v(_.roughnessMap.channel),anisotropyMapUv:Ct&&v(_.anisotropyMap.channel),clearcoatMapUv:Ot&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(_.sheenRoughnessMap.channel),specularMapUv:Ft&&v(_.specularMap.channel),specularColorMapUv:Lt&&v(_.specularColorMap.channel),specularIntensityMapUv:kt&&v(_.specularIntensityMap.channel),transmissionMapUv:U&&v(_.transmissionMap.channel),thicknessMapUv:st&&v(_.thicknessMap.channel),alphaMapUv:it&&v(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ft||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Mt||it),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:G,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:j,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Tt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function d(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(M(S,_),x(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){const S=g[_.type];let P;if(S){const O=Cn[S];P=Xu.clone(O.uniforms)}else P=_.uniforms;return P}function A(_,S){let P;for(let O=0,B=u.length;O<B;O++){const q=u[O];if(q.cacheKey===S){P=q,++P.usedTimes;break}}return P===void 0&&(P=new rg(s,S,_,o),u.push(P)),P}function b(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function E(_){c.remove(_)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:w}}function ug(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function dg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function lc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(h,p,f,g,v,m){let d=s[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},s[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),t++,d}function a(h,p,f,g,v,m){const d=r(h,p,f,g,v,m);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):e.push(d)}function c(h,p,f,g,v,m){const d=r(h,p,f,g,v,m);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):e.unshift(d)}function l(h,p){e.length>1&&e.sort(h||dg),n.length>1&&n.sort(p||lc),i.length>1&&i.sort(p||lc)}function u(){for(let h=t,p=s.length;h<p;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:u,sort:l}}function fg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new cc,s.set(n,[r])):i>=o.length?(r=new cc,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function pg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new k};break;case"SpotLight":e={position:new I,direction:new I,color:new k,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new k,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new k,groundColor:new k};break;case"RectAreaLight":e={color:new k,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let gg=0;function vg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xg(s){const t=new pg,e=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,o=new le,r=new le;function a(l){let u=0,h=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,M=0,x=0,y=0,A=0,b=0,E=0;l.sort(vg);for(let _=0,S=l.length;_<S;_++){const P=l[_],O=P.color,B=P.intensity,q=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*B,h+=O.g*B,p+=O.b*B;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],B);E++}else if(P.isDirectionalLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,D=e.get(P);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=Y,f++}else if(P.isSpotLight){const Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(O).multiplyScalar(B),Y.distance=q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;const $=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,$.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=$.matrix,P.castShadow){const D=e.get(P);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=H,y++}v++}else if(P.isRectAreaLight){const Y=t.get(P);Y.color.copy(O).multiplyScalar(B),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=Y,m++}else if(P.isPointLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const $=P.shadow,D=e.get(P);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,D.shadowCameraNear=$.camera.near,D.shadowCameraFar=$.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=Y,g++}else if(P.isHemisphereLight){const Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(B),Y.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[d]=Y,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==M||w.numPointShadows!==x||w.numSpotShadows!==y||w.numSpotMaps!==A||w.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,w.directionalLength=f,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=M,w.numPointShadows=x,w.numSpotShadows=y,w.numSpotMaps=A,w.numLightProbes=E,n.version=gg++)}function c(l,u){let h=0,p=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const x=l[d];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(x.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function hc(s){const t=new xg(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Mg(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new hc(s),t.set(i,[a])):o>=r.length?(a=new hc(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`;function Sg(s,t,e){let n=new Ha;const i=new Et,o=new Et,r=new Me,a=new zd({depthPacking:jh}),c=new kd,l={},u=e.maxTextureSize,h={[Yn]:tn,[tn]:Yn,[Le]:Le},p=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:yg,fragmentShader:_g}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ut(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let d=this.type;this.render=function(b,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const _=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ii),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=d!==Vn&&this.type===Vn,q=d===Vn&&this.type!==Vn;for(let H=0,Y=b.length;H<Y;H++){const $=b[H],D=$.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const K=D.getFrameExtents();if(i.multiply(K),o.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(o.x=Math.floor(u/K.x),i.x=o.x*K.x,D.mapSize.x=o.x),i.y>u&&(o.y=Math.floor(u/K.y),i.y=o.y*K.y,D.mapSize.y=o.y)),D.map===null||B===!0||q===!0){const F=this.type!==Vn?{minFilter:cn,magFilter:cn}:{};D.map!==null&&D.map.dispose(),D.map=new wi(i.x,i.y,F),D.map.texture.name=$.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const L=D.getViewportCount();for(let F=0;F<L;F++){const j=D.getViewport(F);r.set(o.x*j.x,o.y*j.y,o.x*j.z,o.y*j.w),O.viewport(r),D.updateMatrices($,F),n=D.getFrustum(),y(E,w,D.camera,$,this.type)}D.isPointLightShadow!==!0&&this.type===Vn&&M(D,w),D.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(_,S,P)};function M(b,E){const w=t.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new wi(i.x,i.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,w,p,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,w,f,v,null)}function x(b,E,w,_){let S=null;const P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=w.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const O=S.uuid,B=E.uuid;let q=l[O];q===void 0&&(q={},l[O]=q);let H=q[B];H===void 0&&(H=S.clone(),q[B]=H,E.addEventListener("dispose",A)),S=H}if(S.visible=E.visible,S.wireframe=E.wireframe,_===Vn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=s.properties.get(S);O.light=w}return S}function y(b,E,w,_,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Vn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const B=t.update(b),q=b.material;if(Array.isArray(q)){const H=B.groups;for(let Y=0,$=H.length;Y<$;Y++){const D=H[Y],K=q[D.materialIndex];if(K&&K.visible){const L=x(b,K,_,S);b.onBeforeShadow(s,b,E,w,B,L,D),s.renderBufferDirect(w,null,B,L,b,D),b.onAfterShadow(s,b,E,w,B,L,D)}}}else if(q.visible){const H=x(b,q,_,S);b.onBeforeShadow(s,b,E,w,B,H,null),s.renderBufferDirect(w,null,B,H,b,null),b.onAfterShadow(s,b,E,w,B,H,null)}}const O=b.children;for(let B=0,q=O.length;B<q;B++)y(O[B],E,w,_,S)}function A(b){b.target.removeEventListener("dispose",A);for(const w in l){const _=l[w],S=b.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const wg={[Hr]:Vr,[Wr]:Yr,[Xr]:$r,[ss]:qr,[Vr]:Hr,[Yr]:Wr,[$r]:Xr,[qr]:ss};function bg(s,t){function e(){let U=!1;const st=new Me;let Q=null;const it=new Me(0,0,0,0);return{setMask:function(xt){Q!==xt&&!U&&(s.colorMask(xt,xt,xt,xt),Q=xt)},setLocked:function(xt){U=xt},setClear:function(xt,mt,Gt,Yt,te){te===!0&&(xt*=Yt,mt*=Yt,Gt*=Yt),st.set(xt,mt,Gt,Yt),it.equals(st)===!1&&(s.clearColor(xt,mt,Gt,Yt),it.copy(st))},reset:function(){U=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,Q=null,it=null,xt=null;return{setReversed:function(mt){if(st!==mt){const Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),st=mt;const Yt=xt;xt=null,this.setClear(Yt)}},getReversed:function(){return st},setTest:function(mt){mt?W(s.DEPTH_TEST):G(s.DEPTH_TEST)},setMask:function(mt){Q!==mt&&!U&&(s.depthMask(mt),Q=mt)},setFunc:function(mt){if(st&&(mt=wg[mt]),it!==mt){switch(mt){case Hr:s.depthFunc(s.NEVER);break;case Vr:s.depthFunc(s.ALWAYS);break;case Wr:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case Xr:s.depthFunc(s.EQUAL);break;case qr:s.depthFunc(s.GEQUAL);break;case Yr:s.depthFunc(s.GREATER);break;case $r:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=mt}},setLocked:function(mt){U=mt},setClear:function(mt){xt!==mt&&(st&&(mt=1-mt),s.clearDepth(mt),xt=mt)},reset:function(){U=!1,Q=null,it=null,xt=null,st=!1}}}function i(){let U=!1,st=null,Q=null,it=null,xt=null,mt=null,Gt=null,Yt=null,te=null;return{setTest:function(Wt){U||(Wt?W(s.STENCIL_TEST):G(s.STENCIL_TEST))},setMask:function(Wt){st!==Wt&&!U&&(s.stencilMask(Wt),st=Wt)},setFunc:function(Wt,wt,Jt){(Q!==Wt||it!==wt||xt!==Jt)&&(s.stencilFunc(Wt,wt,Jt),Q=Wt,it=wt,xt=Jt)},setOp:function(Wt,wt,Jt){(mt!==Wt||Gt!==wt||Yt!==Jt)&&(s.stencilOp(Wt,wt,Jt),mt=Wt,Gt=wt,Yt=Jt)},setLocked:function(Wt){U=Wt},setClear:function(Wt){te!==Wt&&(s.clearStencil(Wt),te=Wt)},reset:function(){U=!1,st=null,Q=null,it=null,xt=null,mt=null,Gt=null,Yt=null,te=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,M=null,x=null,y=null,A=null,b=null,E=new k(0,0,0),w=0,_=!1,S=null,P=null,O=null,B=null,q=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,$=0;const D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(D)[1]),Y=$>=1):D.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),Y=$>=2);let K=null,L={};const F=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),vt=new Me().fromArray(F),N=new Me().fromArray(j);function V(U,st,Q,it){const xt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(U,mt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<Q;Gt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(st+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return mt}const X={};X[s.TEXTURE_2D]=V(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=V(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=V(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=V(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),W(s.DEPTH_TEST),r.setFunc(ss),at(!1),ft(Qa),W(s.CULL_FACE),z(ii);function W(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function G(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function ct(U,st){return h[U]!==st?(s.bindFramebuffer(U,st),h[U]=st,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=st),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=st),!0):!1}function gt(U,st){let Q=f,it=!1;if(U){Q=p.get(st),Q===void 0&&(Q=[],p.set(st,Q));const xt=U.textures;if(Q.length!==xt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Gt=xt.length;mt<Gt;mt++)Q[mt]=s.COLOR_ATTACHMENT0+mt;Q.length=xt.length,it=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,it=!0);it&&s.drawBuffers(Q)}function Mt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Nt={[vi]:s.FUNC_ADD,[Th]:s.FUNC_SUBTRACT,[Eh]:s.FUNC_REVERSE_SUBTRACT};Nt[Ah]=s.MIN,Nt[Ch]=s.MAX;const At={[Rh]:s.ZERO,[Ph]:s.ONE,[Dh]:s.SRC_COLOR,[Br]:s.SRC_ALPHA,[Oh]:s.SRC_ALPHA_SATURATE,[Uh]:s.DST_COLOR,[Lh]:s.DST_ALPHA,[Ih]:s.ONE_MINUS_SRC_COLOR,[Gr]:s.ONE_MINUS_SRC_ALPHA,[Nh]:s.ONE_MINUS_DST_COLOR,[Fh]:s.ONE_MINUS_DST_ALPHA,[zh]:s.CONSTANT_COLOR,[kh]:s.ONE_MINUS_CONSTANT_COLOR,[Bh]:s.CONSTANT_ALPHA,[Gh]:s.ONE_MINUS_CONSTANT_ALPHA};function z(U,st,Q,it,xt,mt,Gt,Yt,te,Wt){if(U===ii){v===!0&&(G(s.BLEND),v=!1);return}if(v===!1&&(W(s.BLEND),v=!0),U!==bh){if(U!==m||Wt!==_){if((d!==vi||y!==vi)&&(s.blendEquation(s.FUNC_ADD),d=vi,y=vi),Wt)switch(U){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case is:s.blendFunc(s.ONE,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case el:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case is:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case el:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,x=null,A=null,b=null,E.set(0,0,0),w=0,m=U,_=Wt}return}xt=xt||st,mt=mt||Q,Gt=Gt||it,(st!==d||xt!==y)&&(s.blendEquationSeparate(Nt[st],Nt[xt]),d=st,y=xt),(Q!==M||it!==x||mt!==A||Gt!==b)&&(s.blendFuncSeparate(At[Q],At[it],At[mt],At[Gt]),M=Q,x=it,A=mt,b=Gt),(Yt.equals(E)===!1||te!==w)&&(s.blendColor(Yt.r,Yt.g,Yt.b,te),E.copy(Yt),w=te),m=U,_=!1}function Qt(U,st){U.side===Le?G(s.CULL_FACE):W(s.CULL_FACE);let Q=U.side===tn;st&&(Q=!Q),at(Q),U.blending===es&&U.transparent===!1?z(ii):z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const it=U.stencilWrite;a.setTest(it),it&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?W(s.SAMPLE_ALPHA_TO_COVERAGE):G(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(U){S!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),S=U)}function ft(U){U!==Sh?(W(s.CULL_FACE),U!==P&&(U===Qa?s.cullFace(s.BACK):U===wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):G(s.CULL_FACE),P=U}function et(U){U!==O&&(Y&&s.lineWidth(U),O=U)}function Tt(U,st,Q){U?(W(s.POLYGON_OFFSET_FILL),(B!==st||q!==Q)&&(s.polygonOffset(st,Q),B=st,q=Q)):G(s.POLYGON_OFFSET_FILL)}function rt(U){U?W(s.SCISSOR_TEST):G(s.SCISSOR_TEST)}function C(U){U===void 0&&(U=s.TEXTURE0+H-1),K!==U&&(s.activeTexture(U),K=U)}function T(U,st,Q){Q===void 0&&(K===null?Q=s.TEXTURE0+H-1:Q=K);let it=L[Q];it===void 0&&(it={type:void 0,texture:void 0},L[Q]=it),(it.type!==U||it.texture!==st)&&(K!==Q&&(s.activeTexture(Q),K=Q),s.bindTexture(U,st||X[U]),it.type=U,it.texture=st)}function Z(){const U=L[K];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){vt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),vt.copy(U))}function _t(U){N.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),N.copy(U))}function Ft(U,st){let Q=l.get(st);Q===void 0&&(Q=new WeakMap,l.set(st,Q));let it=Q.get(U);it===void 0&&(it=s.getUniformBlockIndex(st,U.name),Q.set(U,it))}function Lt(U,st){const it=l.get(st).get(U);c.get(st)!==it&&(s.uniformBlockBinding(st,it,U.__bindingPointIndex),c.set(st,it))}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},K=null,L={},h={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,M=null,x=null,y=null,A=null,b=null,E=new k(0,0,0),w=0,_=!1,S=null,P=null,O=null,B=null,q=null,vt.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:W,disable:G,bindFramebuffer:ct,drawBuffers:gt,useProgram:Mt,setBlending:z,setMaterial:Qt,setFlipSided:at,setCullFace:ft,setLineWidth:et,setPolygonOffset:Tt,setScissorTest:rt,activeTexture:C,bindTexture:T,unbindTexture:Z,compressedTexImage2D:lt,compressedTexImage3D:pt,texImage2D:Bt,texImage3D:yt,updateUBOMapping:Ft,uniformBlockBinding:Lt,texStorage2D:ee,texStorage3D:St,texSubImage2D:ht,texSubImage3D:Vt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ot,scissor:Dt,viewport:_t,reset:kt}}function Tg(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,u=new WeakMap;let h;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return f?new OffscreenCanvas(C,T):Vs("canvas")}function v(C,T,Z){let lt=1;const pt=rt(C);if((pt.width>Z||pt.height>Z)&&(lt=Z/Math.max(pt.width,pt.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ht=Math.floor(lt*pt.width),Vt=Math.floor(lt*pt.height);h===void 0&&(h=g(ht,Vt));const Ct=T?g(ht,Vt):h;return Ct.width=ht,Ct.height=Vt,Ct.getContext("2d").drawImage(C,0,0,ht,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ht+"x"+Vt+")."),Ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,T,Z,lt,pt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht=T;if(T===s.RED&&(Z===s.FLOAT&&(ht=s.R32F),Z===s.HALF_FLOAT&&(ht=s.R16F),Z===s.UNSIGNED_BYTE&&(ht=s.R8)),T===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ht=s.R8UI),Z===s.UNSIGNED_SHORT&&(ht=s.R16UI),Z===s.UNSIGNED_INT&&(ht=s.R32UI),Z===s.BYTE&&(ht=s.R8I),Z===s.SHORT&&(ht=s.R16I),Z===s.INT&&(ht=s.R32I)),T===s.RG&&(Z===s.FLOAT&&(ht=s.RG32F),Z===s.HALF_FLOAT&&(ht=s.RG16F),Z===s.UNSIGNED_BYTE&&(ht=s.RG8)),T===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ht=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ht=s.RG16UI),Z===s.UNSIGNED_INT&&(ht=s.RG32UI),Z===s.BYTE&&(ht=s.RG8I),Z===s.SHORT&&(ht=s.RG16I),Z===s.INT&&(ht=s.RG32I)),T===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ht=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ht=s.RGB16UI),Z===s.UNSIGNED_INT&&(ht=s.RGB32UI),Z===s.BYTE&&(ht=s.RGB8I),Z===s.SHORT&&(ht=s.RGB16I),Z===s.INT&&(ht=s.RGB32I)),T===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ht=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ht=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ht=s.RGBA32UI),Z===s.BYTE&&(ht=s.RGBA8I),Z===s.SHORT&&(ht=s.RGBA16I),Z===s.INT&&(ht=s.RGBA32I)),T===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ht=s.RGB9_E5),T===s.RGBA){const Vt=pt?Bo:fe.getTransfer(lt);Z===s.FLOAT&&(ht=s.RGBA32F),Z===s.HALF_FLOAT&&(ht=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ht=Vt===xe?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ht=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ht=s.RGB5_A1)}return(ht===s.R16F||ht===s.R32F||ht===s.RG16F||ht===s.RG32F||ht===s.RGBA16F||ht===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(C,T){let Z;return C?T===null||T===Si||T===Bs?Z=s.DEPTH24_STENCIL8:T===Pn?Z=s.DEPTH32F_STENCIL8:T===ks&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===Bs?Z=s.DEPTH_COMPONENT24:T===Pn?Z=s.DEPTH_COMPONENT32F:T===ks&&(Z=s.DEPTH_COMPONENT16),Z}function A(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function b(C){const T=C.target;T.removeEventListener("dispose",b),w(T),T.isVideoTexture&&u.delete(T)}function E(C){const T=C.target;T.removeEventListener("dispose",E),S(T)}function w(C){const T=n.get(C);if(T.__webglInit===void 0)return;const Z=C.source,lt=p.get(Z);if(lt){const pt=lt[T.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&_(C),Object.keys(lt).length===0&&p.delete(Z)}n.remove(C)}function _(C){const T=n.get(C);s.deleteTexture(T.__webglTexture);const Z=C.source,lt=p.get(Z);delete lt[T.__cacheKey],r.memory.textures--}function S(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(T.__webglFramebuffer[lt]))for(let pt=0;pt<T.__webglFramebuffer[lt].length;pt++)s.deleteFramebuffer(T.__webglFramebuffer[lt][pt]);else s.deleteFramebuffer(T.__webglFramebuffer[lt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[lt])}else{if(Array.isArray(T.__webglFramebuffer))for(let lt=0;lt<T.__webglFramebuffer.length;lt++)s.deleteFramebuffer(T.__webglFramebuffer[lt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let lt=0;lt<T.__webglColorRenderbuffer.length;lt++)T.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[lt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=C.textures;for(let lt=0,pt=Z.length;lt<pt;lt++){const ht=n.get(Z[lt]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),r.memory.textures--),n.remove(Z[lt])}n.remove(C)}let P=0;function O(){P=0}function B(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function q(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function H(C,T){const Z=n.get(C);if(C.isVideoTexture&&et(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){const lt=C.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(Z,C,T);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+T)}function Y(C,T){const Z=n.get(C);if(C.version>0&&Z.__version!==C.version){N(Z,C,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+T)}function $(C,T){const Z=n.get(C);if(C.version>0&&Z.__version!==C.version){N(Z,C,T);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+T)}function D(C,T){const Z=n.get(C);if(C.version>0&&Z.__version!==C.version){V(Z,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+T)}const K={[Mi]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[Kr]:s.MIRRORED_REPEAT},L={[cn]:s.NEAREST,[Jh]:s.NEAREST_MIPMAP_NEAREST,[Ks]:s.NEAREST_MIPMAP_LINEAR,[wn]:s.LINEAR,[nr]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},F={[tu]:s.NEVER,[ru]:s.ALWAYS,[eu]:s.LESS,[Xc]:s.LEQUAL,[nu]:s.EQUAL,[ou]:s.GEQUAL,[iu]:s.GREATER,[su]:s.NOTEQUAL};function j(C,T){if(T.type===Pn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===wn||T.magFilter===nr||T.magFilter===Ks||T.magFilter===ni||T.minFilter===wn||T.minFilter===nr||T.minFilter===Ks||T.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,K[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,K[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,K[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,L[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,F[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==Ks&&T.minFilter!==ni||T.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function vt(C,T){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",b));const lt=T.source;let pt=p.get(lt);pt===void 0&&(pt={},p.set(lt,pt));const ht=q(T);if(ht!==C.__cacheKey){pt[ht]===void 0&&(pt[ht]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),pt[ht].usedTimes++;const Vt=pt[C.__cacheKey];Vt!==void 0&&(pt[C.__cacheKey].usedTimes--,Vt.usedTimes===0&&_(T)),C.__cacheKey=ht,C.__webglTexture=pt[ht].texture}return Z}function N(C,T,Z){let lt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=s.TEXTURE_3D);const pt=vt(C,T),ht=T.source;e.bindTexture(lt,C.__webglTexture,s.TEXTURE0+Z);const Vt=n.get(ht);if(ht.version!==Vt.__version||pt===!0){e.activeTexture(s.TEXTURE0+Z);const Ct=fe.getPrimaries(fe.workingColorSpace),Ot=T.colorSpace===Rn?null:fe.getPrimaries(T.colorSpace),ee=T.colorSpace===Rn||Ct===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let St=v(T.image,!1,i.maxTextureSize);St=Tt(T,St);const Bt=o.convert(T.format,T.colorSpace),yt=o.convert(T.type);let Dt=x(T.internalFormat,Bt,yt,T.colorSpace,T.isVideoTexture);j(lt,T);let _t;const Ft=T.mipmaps,Lt=T.isVideoTexture!==!0,kt=Vt.__version===void 0||pt===!0,U=ht.dataReady,st=A(T,St);if(T.isDepthTexture)Dt=y(T.format===Hs,T.type),kt&&(Lt?e.texStorage2D(s.TEXTURE_2D,1,Dt,St.width,St.height):e.texImage2D(s.TEXTURE_2D,0,Dt,St.width,St.height,0,Bt,yt,null));else if(T.isDataTexture)if(Ft.length>0){Lt&&kt&&e.texStorage2D(s.TEXTURE_2D,st,Dt,Ft[0].width,Ft[0].height);for(let Q=0,it=Ft.length;Q<it;Q++)_t=Ft[Q],Lt?U&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,_t.width,_t.height,Bt,yt,_t.data):e.texImage2D(s.TEXTURE_2D,Q,Dt,_t.width,_t.height,0,Bt,yt,_t.data);T.generateMipmaps=!1}else Lt?(kt&&e.texStorage2D(s.TEXTURE_2D,st,Dt,St.width,St.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St.width,St.height,Bt,yt,St.data)):e.texImage2D(s.TEXTURE_2D,0,Dt,St.width,St.height,0,Bt,yt,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Lt&&kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Dt,Ft[0].width,Ft[0].height,St.depth);for(let Q=0,it=Ft.length;Q<it;Q++)if(_t=Ft[Q],T.format!==bn)if(Bt!==null)if(Lt){if(U)if(T.layerUpdates.size>0){const xt=Bl(_t.width,_t.height,T.format,T.type);for(const mt of T.layerUpdates){const Gt=_t.data.subarray(mt*xt/_t.data.BYTES_PER_ELEMENT,(mt+1)*xt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,mt,_t.width,_t.height,1,Bt,Gt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,_t.width,_t.height,St.depth,Bt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Dt,_t.width,_t.height,St.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,_t.width,_t.height,St.depth,Bt,yt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Dt,_t.width,_t.height,St.depth,0,Bt,yt,_t.data)}else{Lt&&kt&&e.texStorage2D(s.TEXTURE_2D,st,Dt,Ft[0].width,Ft[0].height);for(let Q=0,it=Ft.length;Q<it;Q++)_t=Ft[Q],T.format!==bn?Bt!==null?Lt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,_t.width,_t.height,Bt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?U&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,_t.width,_t.height,Bt,yt,_t.data):e.texImage2D(s.TEXTURE_2D,Q,Dt,_t.width,_t.height,0,Bt,yt,_t.data)}else if(T.isDataArrayTexture)if(Lt){if(kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Dt,St.width,St.height,St.depth),U)if(T.layerUpdates.size>0){const Q=Bl(St.width,St.height,T.format,T.type);for(const it of T.layerUpdates){const xt=St.data.subarray(it*Q/St.data.BYTES_PER_ELEMENT,(it+1)*Q/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,St.width,St.height,1,Bt,yt,xt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Bt,yt,St.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,St.width,St.height,St.depth,0,Bt,yt,St.data);else if(T.isData3DTexture)Lt?(kt&&e.texStorage3D(s.TEXTURE_3D,st,Dt,St.width,St.height,St.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Bt,yt,St.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,St.width,St.height,St.depth,0,Bt,yt,St.data);else if(T.isFramebufferTexture){if(kt)if(Lt)e.texStorage2D(s.TEXTURE_2D,st,Dt,St.width,St.height);else{let Q=St.width,it=St.height;for(let xt=0;xt<st;xt++)e.texImage2D(s.TEXTURE_2D,xt,Dt,Q,it,0,Bt,yt,null),Q>>=1,it>>=1}}else if(Ft.length>0){if(Lt&&kt){const Q=rt(Ft[0]);e.texStorage2D(s.TEXTURE_2D,st,Dt,Q.width,Q.height)}for(let Q=0,it=Ft.length;Q<it;Q++)_t=Ft[Q],Lt?U&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Bt,yt,_t):e.texImage2D(s.TEXTURE_2D,Q,Dt,Bt,yt,_t);T.generateMipmaps=!1}else if(Lt){if(kt){const Q=rt(St);e.texStorage2D(s.TEXTURE_2D,st,Dt,Q.width,Q.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Bt,yt,St)}else e.texImage2D(s.TEXTURE_2D,0,Dt,Bt,yt,St);m(T)&&d(lt),Vt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function V(C,T,Z){if(T.image.length!==6)return;const lt=vt(C,T),pt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Z);const ht=n.get(pt);if(pt.version!==ht.__version||lt===!0){e.activeTexture(s.TEXTURE0+Z);const Vt=fe.getPrimaries(fe.workingColorSpace),Ct=T.colorSpace===Rn?null:fe.getPrimaries(T.colorSpace),Ot=T.colorSpace===Rn||Vt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const ee=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,Bt=[];for(let it=0;it<6;it++)!ee&&!St?Bt[it]=v(T.image[it],!0,i.maxCubemapSize):Bt[it]=St?T.image[it].image:T.image[it],Bt[it]=Tt(T,Bt[it]);const yt=Bt[0],Dt=o.convert(T.format,T.colorSpace),_t=o.convert(T.type),Ft=x(T.internalFormat,Dt,_t,T.colorSpace),Lt=T.isVideoTexture!==!0,kt=ht.__version===void 0||lt===!0,U=pt.dataReady;let st=A(T,yt);j(s.TEXTURE_CUBE_MAP,T);let Q;if(ee){Lt&&kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Ft,yt.width,yt.height);for(let it=0;it<6;it++){Q=Bt[it].mipmaps;for(let xt=0;xt<Q.length;xt++){const mt=Q[xt];T.format!==bn?Dt!==null?Lt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,0,0,mt.width,mt.height,Dt,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,Ft,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,0,0,mt.width,mt.height,Dt,_t,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,Ft,mt.width,mt.height,0,Dt,_t,mt.data)}}}else{if(Q=T.mipmaps,Lt&&kt){Q.length>0&&st++;const it=rt(Bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Ft,it.width,it.height)}for(let it=0;it<6;it++)if(St){Lt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Bt[it].width,Bt[it].height,Dt,_t,Bt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ft,Bt[it].width,Bt[it].height,0,Dt,_t,Bt[it].data);for(let xt=0;xt<Q.length;xt++){const Gt=Q[xt].image[it].image;Lt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,0,0,Gt.width,Gt.height,Dt,_t,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,Ft,Gt.width,Gt.height,0,Dt,_t,Gt.data)}}else{Lt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt,_t,Bt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ft,Dt,_t,Bt[it]);for(let xt=0;xt<Q.length;xt++){const mt=Q[xt];Lt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,0,0,Dt,_t,mt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,Ft,Dt,_t,mt.image[it])}}}m(T)&&d(s.TEXTURE_CUBE_MAP),ht.__version=pt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function X(C,T,Z,lt,pt,ht){const Vt=o.convert(Z.format,Z.colorSpace),Ct=o.convert(Z.type),Ot=x(Z.internalFormat,Vt,Ct,Z.colorSpace),ee=n.get(T),St=n.get(Z);if(St.__renderTarget=T,!ee.__hasExternalTextures){const Bt=Math.max(1,T.width>>ht),yt=Math.max(1,T.height>>ht);pt===s.TEXTURE_3D||pt===s.TEXTURE_2D_ARRAY?e.texImage3D(pt,ht,Ot,Bt,yt,T.depth,0,Vt,Ct,null):e.texImage2D(pt,ht,Ot,Bt,yt,0,Vt,Ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ft(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,pt,St.__webglTexture,0,at(T)):(pt===s.TEXTURE_2D||pt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,pt,St.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function W(C,T,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){const lt=T.depthTexture,pt=lt&&lt.isDepthTexture?lt.type:null,ht=y(T.stencilBuffer,pt),Vt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=at(T);ft(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct,ht,T.width,T.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,ht,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ht,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Vt,s.RENDERBUFFER,C)}else{const lt=T.textures;for(let pt=0;pt<lt.length;pt++){const ht=lt[pt],Vt=o.convert(ht.format,ht.colorSpace),Ct=o.convert(ht.type),Ot=x(ht.internalFormat,Vt,Ct,ht.colorSpace),ee=at(T);Z&&ft(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Ot,T.width,T.height):ft(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Ot,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ot,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function G(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(T.depthTexture);lt.__renderTarget=T,(!lt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const pt=lt.__webglTexture,ht=at(T);if(T.depthTexture.format===Gs)ft(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,pt,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,pt,0);else if(T.depthTexture.format===Hs)ft(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,pt,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function ct(C){const T=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const lt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){const pt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",pt)};lt.addEventListener("dispose",pt),T.__depthDisposeCallback=pt}T.__boundDepthTexture=lt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");G(T.__webglFramebuffer,C)}else if(Z){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=s.createRenderbuffer(),W(T.__webglDepthbuffer[lt],C,!1);else{const pt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),W(T.__webglDepthbuffer,C,!1);else{const lt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(C,T,Z){const lt=n.get(C);T!==void 0&&X(lt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ct(C)}function Mt(C){const T=C.texture,Z=n.get(C),lt=n.get(T);C.addEventListener("dispose",E);const pt=C.textures,ht=C.isWebGLCubeRenderTarget===!0,Vt=pt.length>1;if(Vt||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=T.version,r.memory.textures++),ht){Z.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Ct]=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)Z.__webglFramebuffer[Ct][Ot]=s.createFramebuffer()}else Z.__webglFramebuffer[Ct]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)Z.__webglFramebuffer[Ct]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Vt)for(let Ct=0,Ot=pt.length;Ct<Ot;Ct++){const ee=n.get(pt[Ct]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&ft(C)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ct=0;Ct<pt.length;Ct++){const Ot=pt[Ct];Z.__webglColorRenderbuffer[Ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ct]);const ee=o.convert(Ot.format,Ot.colorSpace),St=o.convert(Ot.type),Bt=x(Ot.internalFormat,ee,St,Ot.colorSpace,C.isXRRenderTarget===!0),yt=at(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,Bt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),W(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),j(s.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)X(Z.__webglFramebuffer[Ct][Ot],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ot);else X(Z.__webglFramebuffer[Ct],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);m(T)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let Ct=0,Ot=pt.length;Ct<Ot;Ct++){const ee=pt[Ct],St=n.get(ee);e.bindTexture(s.TEXTURE_2D,St.__webglTexture),j(s.TEXTURE_2D,ee),X(Z.__webglFramebuffer,C,ee,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,0),m(ee)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let Ct=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ct=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ct,lt.__webglTexture),j(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)X(Z.__webglFramebuffer[Ot],C,T,s.COLOR_ATTACHMENT0,Ct,Ot);else X(Z.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,Ct,0);m(T)&&d(Ct),e.unbindTexture()}C.depthBuffer&&ct(C)}function Nt(C){const T=C.textures;for(let Z=0,lt=T.length;Z<lt;Z++){const pt=T[Z];if(m(pt)){const ht=M(C),Vt=n.get(pt).__webglTexture;e.bindTexture(ht,Vt),d(ht),e.unbindTexture()}}}const At=[],z=[];function Qt(C){if(C.samples>0){if(ft(C)===!1){const T=C.textures,Z=C.width,lt=C.height;let pt=s.COLOR_BUFFER_BIT;const ht=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Vt=n.get(C),Ct=T.length>1;if(Ct)for(let Ot=0;Ot<T.length;Ot++)e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Ot=0;Ot<T.length;Ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pt|=s.STENCIL_BUFFER_BIT)),Ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);const ee=n.get(T[Ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,Z,lt,0,0,Z,lt,pt,s.NEAREST),c===!0&&(At.length=0,z.length=0,At.push(s.COLOR_ATTACHMENT0+Ot),C.depthBuffer&&C.resolveDepthBuffer===!1&&(At.push(ht),z.push(ht),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ct)for(let Ot=0;Ot<T.length;Ot++){e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);const ee=n.get(T[Ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function at(C){return Math.min(i.maxSamples,C.samples)}function ft(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(C){const T=r.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Tt(C,T){const Z=C.colorSpace,lt=C.format,pt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==as&&Z!==Rn&&(fe.getTransfer(Z)===xe?(lt!==bn||pt!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=$,this.setTextureCube=D,this.rebindTextures=gt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=X,this.useMultisampledRTT=ft}function Eg(s,t){function e(n,i=Rn){let o;const r=fe.getTransfer(i);if(n===$n)return s.UNSIGNED_BYTE;if(n===La)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return s.BYTE;if(n===Nc)return s.SHORT;if(n===ks)return s.UNSIGNED_SHORT;if(n===Ia)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===$s)return s.HALF_FLOAT;if(n===zc)return s.ALPHA;if(n===kc)return s.RGB;if(n===bn)return s.RGBA;if(n===Bc)return s.LUMINANCE;if(n===Gc)return s.LUMINANCE_ALPHA;if(n===Gs)return s.DEPTH_COMPONENT;if(n===Hs)return s.DEPTH_STENCIL;if(n===Ua)return s.RED;if(n===Na)return s.RED_INTEGER;if(n===Hc)return s.RG;if(n===Oa)return s.RG_INTEGER;if(n===za)return s.RGBA_INTEGER;if(n===Io||n===Lo||n===Fo||n===Uo)if(r===xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Io)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Io)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===Qr||n===ta||n===ea)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===jr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===na||n===ia)return r===xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===sa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oa||n===ra||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===xa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===oa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Ma||n===ya)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===No)return r===xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===_a||n===Sa||n===wa)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===No)return o.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`;class Rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new qe,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new en({vertexShader:Ag,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends ds{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,g=null;const v=new Rg,m=e.getContextAttributes();let d=null,M=null;const x=[],y=[],A=new Et;let b=null;const E=new sn;E.viewport=new Me;const w=new sn;w.viewport=new Me;const _=[E,w],S=new Jd;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let V=x[N];return V===void 0&&(V=new Sr,x[N]=V),V.getTargetRaySpace()},this.getControllerGrip=function(N){let V=x[N];return V===void 0&&(V=new Sr,x[N]=V),V.getGripSpace()},this.getHand=function(N){let V=x[N];return V===void 0&&(V=new Sr,x[N]=V),V.getHandSpace()};function B(N){const V=y.indexOf(N.inputSource);if(V===-1)return;const X=x[V];X!==void 0&&(X.update(N.inputSource,N.frame,l||r),X.dispatchEvent({type:N.type,data:N.inputSource}))}function q(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",H);for(let N=0;N<x.length;N++){const V=y[N];V!==null&&(y[N]=null,x[N].disconnect(V))}P=null,O=null,v.reset(),t.setRenderTarget(d),f=null,p=null,h=null,i=null,M=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",q),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,W=null,G=null;m.depth&&(G=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=m.stencil?Hs:Gs,W=m.stencil?Bs:Si);const ct={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:o};h=new XRWebGLBinding(i,e),p=h.createProjectionLayer(ct),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new wi(p.textureWidth,p.textureHeight,{format:bn,type:$n,depthTexture:new sh(p.textureWidth,p.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const X={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,X),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wi(f.framebufferWidth,f.framebufferHeight,{format:bn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),vt.setContext(i),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(N){for(let V=0;V<N.removed.length;V++){const X=N.removed[V],W=y.indexOf(X);W>=0&&(y[W]=null,x[W].disconnect(X))}for(let V=0;V<N.added.length;V++){const X=N.added[V];let W=y.indexOf(X);if(W===-1){for(let ct=0;ct<x.length;ct++)if(ct>=y.length){y.push(X),W=ct;break}else if(y[ct]===null){y[ct]=X,W=ct;break}if(W===-1)break}const G=x[W];G&&G.connect(X)}}const Y=new I,$=new I;function D(N,V,X){Y.setFromMatrixPosition(V.matrixWorld),$.setFromMatrixPosition(X.matrixWorld);const W=Y.distanceTo($),G=V.projectionMatrix.elements,ct=X.projectionMatrix.elements,gt=G[14]/(G[10]-1),Mt=G[14]/(G[10]+1),Nt=(G[9]+1)/G[5],At=(G[9]-1)/G[5],z=(G[8]-1)/G[0],Qt=(ct[8]+1)/ct[0],at=gt*z,ft=gt*Qt,et=W/(-z+Qt),Tt=et*-z;if(V.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Tt),N.translateZ(et),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),G[10]===-1)N.projectionMatrix.copy(V.projectionMatrix),N.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const rt=gt+et,C=Mt+et,T=at-Tt,Z=ft+(W-Tt),lt=Nt*Mt/C*rt,pt=At*Mt/C*rt;N.projectionMatrix.makePerspective(T,Z,lt,pt,rt,C),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function K(N,V){V===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(V.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let V=N.near,X=N.far;v.texture!==null&&(v.depthNear>0&&(V=v.depthNear),v.depthFar>0&&(X=v.depthFar)),S.near=w.near=E.near=V,S.far=w.far=E.far=X,(P!==S.near||O!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,O=S.far),E.layers.mask=N.layers.mask|2,w.layers.mask=N.layers.mask|4,S.layers.mask=E.layers.mask|w.layers.mask;const W=N.parent,G=S.cameras;K(S,W);for(let ct=0;ct<G.length;ct++)K(G[ct],W);G.length===2?D(S,E,w):S.projectionMatrix.copy(E.projectionMatrix),L(N,S,W)};function L(N,V,X){X===null?N.matrix.copy(V.matrixWorld):(N.matrix.copy(X.matrixWorld),N.matrix.invert(),N.matrix.multiply(V.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(V.projectionMatrix),N.projectionMatrixInverse.copy(V.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ls*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(N){c=N,p!==null&&(p.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let F=null;function j(N,V){if(u=V.getViewerPose(l||r),g=V,u!==null){const X=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let W=!1;X.length!==S.cameras.length&&(S.cameras.length=0,W=!0);for(let gt=0;gt<X.length;gt++){const Mt=X[gt];let Nt=null;if(f!==null)Nt=f.getViewport(Mt);else{const z=h.getViewSubImage(p,Mt);Nt=z.viewport,gt===0&&(t.setRenderTargetTextures(M,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(M))}let At=_[gt];At===void 0&&(At=new sn,At.layers.enable(gt),At.viewport=new Me,_[gt]=At),At.matrix.fromArray(Mt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Mt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),gt===0&&(S.matrix.copy(At.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),W===!0&&S.cameras.push(At)}const G=i.enabledFeatures;if(G&&G.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const gt=h.getDepthInformation(X[0]);gt&&gt.isValid&&gt.texture&&v.init(t,gt,i.renderState)}}for(let X=0;X<x.length;X++){const W=y[X],G=x[X];W!==null&&G!==void 0&&G.update(W,V,l||r)}F&&F(N,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}const vt=new fh;vt.setAnimationLoop(j),this.setAnimationLoop=function(N){F=N},this.dispose=function(){}}}const di=new mn,Dg=new le;function Ig(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Qc(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,M,x,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),h(m,d)):d.isMeshPhongMaterial?(o(m,d),u(m,d)):d.isMeshStandardMaterial?(o(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,y)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),v(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===tn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===tn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),x=M.envMap,y=M.envMapRotation;x&&(m.envMap.value=x,di.copy(y),di.x*=-1,di.y*=-1,di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(di)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const y=x.program;n.uniformBlockBinding(M,y)}function l(M,x){let y=i[M.id];y===void 0&&(g(M),y=u(M),i[M.id]=y,M.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(M,A);const b=t.render.frame;o[M.id]!==b&&(p(M),o[M.id]=b)}function u(M){const x=h();M.__bindingPointIndex=x;const y=s.createBuffer(),A=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const x=i[M.id],y=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,E=y.length;b<E;b++){const w=Array.isArray(y[b])?y[b]:[y[b]];for(let _=0,S=w.length;_<S;_++){const P=w[_];if(f(P,b,_,A)===!0){const O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let H=0;H<B.length;H++){const Y=B[H],$=v(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,O+q,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,q),q+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,x,y,A){const b=M.value,E=x+"_"+y;if(A[E]===void 0)return typeof b=="number"||typeof b=="boolean"?A[E]=b:A[E]=b.clone(),!0;{const w=A[E];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return A[E]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(M){const x=M.uniforms;let y=0;const A=16;for(let E=0,w=x.length;E<w;E++){const _=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,P=_.length;S<P;S++){const O=_[S],B=Array.isArray(O.value)?O.value:[O.value];for(let q=0,H=B.length;q<H;q++){const Y=B[q],$=v(Y),D=y%A,K=D%$.boundary,L=D+K;y+=K,L!==0&&A-L<$.storage&&(y+=A-L),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=$.storage}}}const b=y%A;return b>0&&(y+=A-b),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete o[x.id]}function d(){for(const M in i)s.deleteBuffer(i[M]);r=[],i={},o={}}return{bind:c,update:l,dispose:d}}class Fg{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=Xe;let b=0,E=0,w=null,_=-1,S=null;const P=new Me,O=new Me;let B=null;const q=new k(0);let H=0,Y=e.width,$=e.height,D=1,K=null,L=null;const F=new Me(0,0,Y,$),j=new Me(0,0,Y,$);let vt=!1;const N=new Ha;let V=!1,X=!1;const W=new le,G=new le,ct=new I,gt=new Me,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function At(){return w===null?D:1}let z=n;function Qt(R,J){return e.getContext(R,J)}try{const R={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Da}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){const J="webgl2";if(z=Qt(J,R),z===null)throw Qt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,ft,et,Tt,rt,C,T,Z,lt,pt,ht,Vt,Ct,Ot,ee,St,Bt,yt,Dt,_t,Ft,Lt,kt,U;function st(){at=new Wm(z),at.init(),Lt=new Eg(z,at),ft=new Om(z,at,t,Lt),et=new bg(z,at),ft.reverseDepthBuffer&&p&&et.buffers.depth.setReversed(!0),Tt=new Ym(z),rt=new ug,C=new Tg(z,at,et,rt,ft,Lt,Tt),T=new km(y),Z=new Vm(y),lt=new jd(z),kt=new Um(z,lt),pt=new Xm(z,lt,Tt,kt),ht=new Zm(z,pt,lt,Tt),Dt=new $m(z,ft,C),St=new zm(rt),Vt=new hg(y,T,Z,at,ft,kt,St),Ct=new Ig(y,rt),Ot=new fg,ee=new Mg(at),yt=new Fm(y,T,Z,et,ht,f,c),Bt=new Sg(y,ht,ft),U=new Lg(z,Tt,ft,et),_t=new Nm(z,at,Tt),Ft=new qm(z,at,Tt),Tt.programs=Vt.programs,y.capabilities=ft,y.extensions=at,y.properties=rt,y.renderLists=Ot,y.shadowMap=Bt,y.state=et,y.info=Tt}st();const Q=new Pg(y,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(R){R!==void 0&&(D=R,this.setSize(Y,$,!1))},this.getSize=function(R){return R.set(Y,$)},this.setSize=function(R,J,nt=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,$=J,e.width=Math.floor(R*D),e.height=Math.floor(J*D),nt===!0&&(e.style.width=R+"px",e.style.height=J+"px"),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(Y*D,$*D).floor()},this.setDrawingBufferSize=function(R,J,nt){Y=R,$=J,D=nt,e.width=Math.floor(R*nt),e.height=Math.floor(J*nt),this.setViewport(0,0,R,J)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,J,nt,ot){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,J,nt,ot),et.viewport(P.copy(F).multiplyScalar(D).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,J,nt,ot){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,J,nt,ot),et.scissor(O.copy(j).multiplyScalar(D).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(R){et.setScissorTest(vt=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){L=R},this.getClearColor=function(R){return R.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,nt=!0){let ot=0;if(R){let tt=!1;if(w!==null){const bt=w.texture.format;tt=bt===za||bt===Oa||bt===Na}if(tt){const bt=w.texture.type,zt=bt===$n||bt===Si||bt===ks||bt===Bs||bt===La||bt===Fa,Ht=yt.getClearColor(),Xt=yt.getClearAlpha(),jt=Ht.r,Kt=Ht.g,$t=Ht.b;zt?(g[0]=jt,g[1]=Kt,g[2]=$t,g[3]=Xt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=jt,v[1]=Kt,v[2]=$t,v[3]=Xt,z.clearBufferiv(z.COLOR,0,v))}else ot|=z.COLOR_BUFFER_BIT}J&&(ot|=z.DEPTH_BUFFER_BIT),nt&&(ot|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),yt.dispose(),Ot.dispose(),ee.dispose(),rt.dispose(),T.dispose(),Z.dispose(),ht.dispose(),kt.dispose(),U.dispose(),Vt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",we),Q.removeEventListener("sessionend",ue),ae.stop()};function it(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=Tt.autoReset,J=Bt.enabled,nt=Bt.autoUpdate,ot=Bt.needsUpdate,tt=Bt.type;st(),Tt.autoReset=R,Bt.enabled=J,Bt.autoUpdate=nt,Bt.needsUpdate=ot,Bt.type=tt}function mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Gt(R){const J=R.target;J.removeEventListener("dispose",Gt),Yt(J)}function Yt(R){te(R),rt.remove(R)}function te(R){const J=rt.get(R).programs;J!==void 0&&(J.forEach(function(nt){Vt.releaseProgram(nt)}),R.isShaderMaterial&&Vt.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,nt,ot,tt,bt){J===null&&(J=Mt);const zt=tt.isMesh&&tt.matrixWorld.determinant()<0,Ht=Js(R,J,nt,ot,tt);et.setMaterial(ot,zt);let Xt=nt.index,jt=1;if(ot.wireframe===!0){if(Xt=pt.getWireframeAttribute(nt),Xt===void 0)return;jt=2}const Kt=nt.drawRange,$t=nt.attributes.position;let de=Kt.start*jt,me=(Kt.start+Kt.count)*jt;bt!==null&&(de=Math.max(de,bt.start*jt),me=Math.min(me,(bt.start+bt.count)*jt)),Xt!==null?(de=Math.max(de,0),me=Math.min(me,Xt.count)):$t!=null&&(de=Math.max(de,0),me=Math.min(me,$t.count));const Fe=me-de;if(Fe<0||Fe===1/0)return;kt.setup(tt,ot,Ht,nt,Xt);let Re,pe=_t;if(Xt!==null&&(Re=lt.get(Xt),pe=Ft,pe.setIndex(Re)),tt.isMesh)ot.wireframe===!0?(et.setLineWidth(ot.wireframeLinewidth*At()),pe.setMode(z.LINES)):pe.setMode(z.TRIANGLES);else if(tt.isLine){let Zt=ot.linewidth;Zt===void 0&&(Zt=1),et.setLineWidth(Zt*At()),tt.isLineSegments?pe.setMode(z.LINES):tt.isLineLoop?pe.setMode(z.LINE_LOOP):pe.setMode(z.LINE_STRIP)}else tt.isPoints?pe.setMode(z.POINTS):tt.isSprite&&pe.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))pe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Zt=tt._multiDrawStarts,We=tt._multiDrawCounts,ge=tt._multiDrawCount,xn=Xt?lt.get(Xt).bytesPerElement:1,Pi=rt.get(ot).currentProgram.getUniforms();for(let on=0;on<ge;on++)Pi.setValue(z,"_gl_DrawID",on),pe.render(Zt[on]/xn,We[on])}else if(tt.isInstancedMesh)pe.renderInstances(de,Fe,tt.count);else if(nt.isInstancedBufferGeometry){const Zt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,We=Math.min(nt.instanceCount,Zt);pe.renderInstances(de,Fe,We)}else pe.render(de,Fe)};function Wt(R,J,nt){R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,He(R,J,nt),R.side=Yn,R.needsUpdate=!0,He(R,J,nt),R.side=Le):He(R,J,nt)}this.compile=function(R,J,nt=null){nt===null&&(nt=R),d=ee.get(nt),d.init(J),x.push(d),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),R!==nt&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),d.setupLights();const ot=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const bt=tt.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){const Ht=bt[zt];Wt(Ht,nt,tt),ot.add(Ht)}else Wt(bt,nt,tt),ot.add(bt)}),d=x.pop(),ot},this.compileAsync=function(R,J,nt=null){const ot=this.compile(R,J,nt);return new Promise(tt=>{function bt(){if(ot.forEach(function(zt){rt.get(zt).currentProgram.isReady()&&ot.delete(zt)}),ot.size===0){tt(R);return}setTimeout(bt,10)}at.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let wt=null;function Jt(R){wt&&wt(R)}function we(){ae.stop()}function ue(){ae.start()}const ae=new fh;ae.setAnimationLoop(Jt),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(R){wt=R,Q.setAnimationLoop(R),R===null?ae.stop():ae.start()},Q.addEventListener("sessionstart",we),Q.addEventListener("sessionend",ue),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(J),J=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,J,w),d=ee.get(R,x.length),d.init(J),x.push(d),G.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N.setFromProjectionMatrix(G),X=this.localClippingEnabled,V=St.init(this.clippingPlanes,X),m=Ot.get(R,M.length),m.init(),M.push(m),Q.enabled===!0&&Q.isPresenting===!0){const bt=y.xr.getDepthSensingMesh();bt!==null&&De(bt,J,-1/0,y.sortObjects)}De(R,J,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,L),Nt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Nt&&yt.addToRenderList(m,R),this.info.render.frame++,V===!0&&St.beginShadows();const nt=d.state.shadowsArray;Bt.render(nt,R,J),V===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=m.opaque,tt=m.transmissive;if(d.setupLights(),J.isArrayCamera){const bt=J.cameras;if(tt.length>0)for(let zt=0,Ht=bt.length;zt<Ht;zt++){const Xt=bt[zt];Ye(ot,tt,R,Xt)}Nt&&yt.render(R);for(let zt=0,Ht=bt.length;zt<Ht;zt++){const Xt=bt[zt];Ie(m,R,Xt,Xt.viewport)}}else tt.length>0&&Ye(ot,tt,R,J),Nt&&yt.render(R),Ie(m,R,J);w!==null&&E===0&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(y,R,J),kt.resetDefaultState(),_=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],V===!0&&St.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function De(R,J,nt,ot){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)nt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||N.intersectsSprite(R)){ot&&gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(G);const zt=ht.update(R),Ht=R.material;Ht.visible&&m.push(R,zt,Ht,nt,gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||N.intersectsObject(R))){const zt=ht.update(R),Ht=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),gt.copy(R.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),gt.copy(zt.boundingSphere.center)),gt.applyMatrix4(R.matrixWorld).applyMatrix4(G)),Array.isArray(Ht)){const Xt=zt.groups;for(let jt=0,Kt=Xt.length;jt<Kt;jt++){const $t=Xt[jt],de=Ht[$t.materialIndex];de&&de.visible&&m.push(R,zt,de,nt,gt.z,$t)}}else Ht.visible&&m.push(R,zt,Ht,nt,gt.z,null)}}const bt=R.children;for(let zt=0,Ht=bt.length;zt<Ht;zt++)De(bt[zt],J,nt,ot)}function Ie(R,J,nt,ot){const tt=R.opaque,bt=R.transmissive,zt=R.transparent;d.setupLightsView(nt),V===!0&&St.setGlobalState(y.clippingPlanes,nt),ot&&et.viewport(P.copy(ot)),tt.length>0&&_e(tt,J,nt),bt.length>0&&_e(bt,J,nt),zt.length>0&&_e(zt,J,nt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Ye(R,J,nt,ot){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ot.id]===void 0&&(d.state.transmissionRenderTarget[ot.id]=new wi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?$s:$n,minFilter:ni,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const bt=d.state.transmissionRenderTarget[ot.id],zt=ot.viewport||P;bt.setSize(zt.z*y.transmissionResolutionScale,zt.w*y.transmissionResolutionScale);const Ht=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(q),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Nt&&yt.render(nt);const Xt=y.toneMapping;y.toneMapping=si;const jt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),d.setupLightsView(ot),V===!0&&St.setGlobalState(y.clippingPlanes,ot),_e(R,nt,ot),C.updateMultisampleRenderTarget(bt),C.updateRenderTargetMipmap(bt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let $t=0,de=J.length;$t<de;$t++){const me=J[$t],Fe=me.object,Re=me.geometry,pe=me.material,Zt=me.group;if(pe.side===Le&&Fe.layers.test(ot.layers)){const We=pe.side;pe.side=tn,pe.needsUpdate=!0,Ge(Fe,nt,ot,Re,pe,Zt),pe.side=We,pe.needsUpdate=!0,Kt=!0}}Kt===!0&&(C.updateMultisampleRenderTarget(bt),C.updateRenderTargetMipmap(bt))}y.setRenderTarget(Ht),y.setClearColor(q,H),jt!==void 0&&(ot.viewport=jt),y.toneMapping=Xt}function _e(R,J,nt){const ot=J.isScene===!0?J.overrideMaterial:null;for(let tt=0,bt=R.length;tt<bt;tt++){const zt=R[tt],Ht=zt.object,Xt=zt.geometry,jt=zt.group;let Kt=zt.material;Kt.allowOverride===!0&&ot!==null&&(Kt=ot),Ht.layers.test(nt.layers)&&Ge(Ht,J,nt,Xt,Kt,jt)}}function Ge(R,J,nt,ot,tt,bt){R.onBeforeRender(y,J,nt,ot,tt,bt),R.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(y,J,nt,ot,R,bt),tt.transparent===!0&&tt.side===Le&&tt.forceSinglePass===!1?(tt.side=tn,tt.needsUpdate=!0,y.renderBufferDirect(nt,J,ot,tt,R,bt),tt.side=Yn,tt.needsUpdate=!0,y.renderBufferDirect(nt,J,ot,tt,R,bt),tt.side=Le):y.renderBufferDirect(nt,J,ot,tt,R,bt),R.onAfterRender(y,J,nt,ot,tt,bt)}function He(R,J,nt){J.isScene!==!0&&(J=Mt);const ot=rt.get(R),tt=d.state.lights,bt=d.state.shadowsArray,zt=tt.state.version,Ht=Vt.getParameters(R,tt.state,bt,J,nt),Xt=Vt.getProgramCacheKey(Ht);let jt=ot.programs;ot.environment=R.isMeshStandardMaterial?J.environment:null,ot.fog=J.fog,ot.envMap=(R.isMeshStandardMaterial?Z:T).get(R.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",Gt),jt=new Map,ot.programs=jt);let Kt=jt.get(Xt);if(Kt!==void 0){if(ot.currentProgram===Kt&&ot.lightsStateVersion===zt)return Un(R,Ht),Kt}else Ht.uniforms=Vt.getUniforms(R),R.onBeforeCompile(Ht,y),Kt=Vt.acquireProgram(Ht,Xt),jt.set(Xt,Kt),ot.uniforms=Ht.uniforms;const $t=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=St.uniform),Un(R,Ht),ot.needsLights=Zn(R),ot.lightsStateVersion=zt,ot.needsLights&&($t.ambientLightColor.value=tt.state.ambient,$t.lightProbe.value=tt.state.probe,$t.directionalLights.value=tt.state.directional,$t.directionalLightShadows.value=tt.state.directionalShadow,$t.spotLights.value=tt.state.spot,$t.spotLightShadows.value=tt.state.spotShadow,$t.rectAreaLights.value=tt.state.rectArea,$t.ltc_1.value=tt.state.rectAreaLTC1,$t.ltc_2.value=tt.state.rectAreaLTC2,$t.pointLights.value=tt.state.point,$t.pointLightShadows.value=tt.state.pointShadow,$t.hemisphereLights.value=tt.state.hemi,$t.directionalShadowMap.value=tt.state.directionalShadowMap,$t.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,$t.spotShadowMap.value=tt.state.spotShadowMap,$t.spotLightMatrix.value=tt.state.spotLightMatrix,$t.spotLightMap.value=tt.state.spotLightMap,$t.pointShadowMap.value=tt.state.pointShadowMap,$t.pointShadowMatrix.value=tt.state.pointShadowMatrix),ot.currentProgram=Kt,ot.uniformsList=null,Kt}function hn(R){if(R.uniformsList===null){const J=R.currentProgram.getUniforms();R.uniformsList=zo.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Un(R,J){const nt=rt.get(R);nt.outputColorSpace=J.outputColorSpace,nt.batching=J.batching,nt.batchingColor=J.batchingColor,nt.instancing=J.instancing,nt.instancingColor=J.instancingColor,nt.instancingMorph=J.instancingMorph,nt.skinning=J.skinning,nt.morphTargets=J.morphTargets,nt.morphNormals=J.morphNormals,nt.morphColors=J.morphColors,nt.morphTargetsCount=J.morphTargetsCount,nt.numClippingPlanes=J.numClippingPlanes,nt.numIntersection=J.numClipIntersection,nt.vertexAlphas=J.vertexAlphas,nt.vertexTangents=J.vertexTangents,nt.toneMapping=J.toneMapping}function Js(R,J,nt,ot,tt){J.isScene!==!0&&(J=Mt),C.resetTextureUnits();const bt=J.fog,zt=ot.isMeshStandardMaterial?J.environment:null,Ht=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:as,Xt=(ot.isMeshStandardMaterial?Z:T).get(ot.envMap||zt),jt=ot.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Kt=!!nt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),$t=!!nt.morphAttributes.position,de=!!nt.morphAttributes.normal,me=!!nt.morphAttributes.color;let Fe=si;ot.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Fe=y.toneMapping);const Re=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,pe=Re!==void 0?Re.length:0,Zt=rt.get(ot),We=d.state.lights;if(V===!0&&(X===!0||R!==S)){const Je=R===S&&ot.id===_;St.setState(ot,R,Je)}let ge=!1;ot.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==We.state.version||Zt.outputColorSpace!==Ht||tt.isBatchedMesh&&Zt.batching===!1||!tt.isBatchedMesh&&Zt.batching===!0||tt.isBatchedMesh&&Zt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Zt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Zt.instancing===!1||!tt.isInstancedMesh&&Zt.instancing===!0||tt.isSkinnedMesh&&Zt.skinning===!1||!tt.isSkinnedMesh&&Zt.skinning===!0||tt.isInstancedMesh&&Zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Zt.instancingMorph===!1&&tt.morphTexture!==null||Zt.envMap!==Xt||ot.fog===!0&&Zt.fog!==bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==St.numPlanes||Zt.numIntersection!==St.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==Kt||Zt.morphTargets!==$t||Zt.morphNormals!==de||Zt.morphColors!==me||Zt.toneMapping!==Fe||Zt.morphTargetsCount!==pe)&&(ge=!0):(ge=!0,Zt.__version=ot.version);let xn=Zt.currentProgram;ge===!0&&(xn=He(ot,J,tt));let Pi=!1,on=!1,ms=!1;const Te=xn.getUniforms(),un=Zt.uniforms;if(et.useProgram(xn.program)&&(Pi=!0,on=!0,ms=!0),ot.id!==_&&(_=ot.id,on=!0),Pi||S!==R){et.buffers.depth.getReversed()?(W.copy(R.projectionMatrix),Tu(W),Eu(W),Te.setValue(z,"projectionMatrix",W)):Te.setValue(z,"projectionMatrix",R.projectionMatrix),Te.setValue(z,"viewMatrix",R.matrixWorldInverse);const nn=Te.map.cameraPosition;nn!==void 0&&nn.setValue(z,ct.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Te.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,on=!0,ms=!0)}if(tt.isSkinnedMesh){Te.setOptional(z,tt,"bindMatrix"),Te.setOptional(z,tt,"bindMatrixInverse");const Je=tt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Te.setValue(z,"boneTexture",Je.boneTexture,C))}tt.isBatchedMesh&&(Te.setOptional(z,tt,"batchingTexture"),Te.setValue(z,"batchingTexture",tt._matricesTexture,C),Te.setOptional(z,tt,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",tt._indirectTexture,C),Te.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",tt._colorsTexture,C));const dn=nt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Dt.update(tt,nt,xn),(on||Zt.receiveShadow!==tt.receiveShadow)&&(Zt.receiveShadow=tt.receiveShadow,Te.setValue(z,"receiveShadow",tt.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(un.envMap.value=Xt,un.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&J.environment!==null&&(un.envMapIntensity.value=J.environmentIntensity),on&&(Te.setValue(z,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&gn(un,ms),bt&&ot.fog===!0&&Ct.refreshFogUniforms(un,bt),Ct.refreshMaterialUniforms(un,ot,D,$,d.state.transmissionRenderTarget[R.id]),zo.upload(z,hn(Zt),un,C)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(zo.upload(z,hn(Zt),un,C),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Te.setValue(z,"center",tt.center),Te.setValue(z,"modelViewMatrix",tt.modelViewMatrix),Te.setValue(z,"normalMatrix",tt.normalMatrix),Te.setValue(z,"modelMatrix",tt.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Je=ot.uniformsGroups;for(let nn=0,er=Je.length;nn<er;nn++){const ri=Je[nn];U.update(ri,xn),U.bind(ri,xn)}}return xn}function gn(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function Zn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,J,nt){const ot=rt.get(R);ot.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),rt.get(R.texture).__webglTexture=J,rt.get(R.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:nt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){const nt=rt.get(R);nt.__webglFramebuffer=J,nt.__useDefaultFramebuffer=J===void 0};const Oe=z.createFramebuffer();this.setRenderTarget=function(R,J=0,nt=0){w=R,b=J,E=nt;let ot=!0,tt=null,bt=!1,zt=!1;if(R){const Xt=rt.get(R);if(Xt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(z.FRAMEBUFFER,null),ot=!1;else if(Xt.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if(Xt.__hasExternalTextures)C.rebindTextures(R,rt.get(R.texture).__webglTexture,rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const $t=R.depthTexture;if(Xt.__boundDepthTexture!==$t){if($t!==null&&rt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}const jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(zt=!0);const Kt=rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[J])?tt=Kt[J][nt]:tt=Kt[J],bt=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?tt=rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?tt=Kt[nt]:tt=Kt,P.copy(R.viewport),O.copy(R.scissor),B=R.scissorTest}else P.copy(F).multiplyScalar(D).floor(),O.copy(j).multiplyScalar(D).floor(),B=vt;if(nt!==0&&(tt=Oe),et.bindFramebuffer(z.FRAMEBUFFER,tt)&&ot&&et.drawBuffers(R,tt),et.viewport(P),et.scissor(O),et.setScissorTest(B),bt){const Xt=rt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Xt.__webglTexture,nt)}else if(zt){const Xt=rt.get(R.texture),jt=J;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,nt,jt)}else if(R!==null&&nt!==0){const Xt=rt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,nt)}_=-1},this.readRenderTargetPixels=function(R,J,nt,ot,tt,bt,zt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Ht=Ht[zt]),Ht){et.bindFramebuffer(z.FRAMEBUFFER,Ht);try{const Xt=R.texture,jt=Xt.format,Kt=Xt.type;if(!ft.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-ot&&nt>=0&&nt<=R.height-tt&&z.readPixels(J,nt,ot,tt,Lt.convert(jt),Lt.convert(Kt),bt)}finally{const Xt=w!==null?rt.get(w).__webglFramebuffer:null;et.bindFramebuffer(z.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,J,nt,ot,tt,bt,zt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Ht=Ht[zt]),Ht)if(J>=0&&J<=R.width-ot&&nt>=0&&nt<=R.height-tt){et.bindFramebuffer(z.FRAMEBUFFER,Ht);const Xt=R.texture,jt=Xt.format,Kt=Xt.type;if(!ft.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),z.readPixels(J,nt,ot,tt,Lt.convert(jt),Lt.convert(Kt),0);const de=w!==null?rt.get(w).__webglFramebuffer:null;et.bindFramebuffer(z.FRAMEBUFFER,de);const me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bu(z,me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.deleteBuffer($t),z.deleteSync(me),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,nt=0){const ot=Math.pow(2,-nt),tt=Math.floor(R.image.width*ot),bt=Math.floor(R.image.height*ot),zt=J!==null?J.x:0,Ht=J!==null?J.y:0;C.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,zt,Ht,tt,bt),et.unbindTexture()};const Tn=z.createFramebuffer(),vn=z.createFramebuffer();this.copyTextureToTexture=function(R,J,nt=null,ot=null,tt=0,bt=null){bt===null&&(tt!==0?(Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=tt,tt=0):bt=0);let zt,Ht,Xt,jt,Kt,$t,de,me,Fe;const Re=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(nt!==null)zt=nt.max.x-nt.min.x,Ht=nt.max.y-nt.min.y,Xt=nt.isBox3?nt.max.z-nt.min.z:1,jt=nt.min.x,Kt=nt.min.y,$t=nt.isBox3?nt.min.z:0;else{const dn=Math.pow(2,-tt);zt=Math.floor(Re.width*dn),Ht=Math.floor(Re.height*dn),R.isDataArrayTexture?Xt=Re.depth:R.isData3DTexture?Xt=Math.floor(Re.depth*dn):Xt=1,jt=0,Kt=0,$t=0}ot!==null?(de=ot.x,me=ot.y,Fe=ot.z):(de=0,me=0,Fe=0);const pe=Lt.convert(J.format),Zt=Lt.convert(J.type);let We;J.isData3DTexture?(C.setTexture3D(J,0),We=z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(C.setTexture2DArray(J,0),We=z.TEXTURE_2D_ARRAY):(C.setTexture2D(J,0),We=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);const ge=z.getParameter(z.UNPACK_ROW_LENGTH),xn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Pi=z.getParameter(z.UNPACK_SKIP_PIXELS),on=z.getParameter(z.UNPACK_SKIP_ROWS),ms=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,jt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,$t);const Te=R.isDataArrayTexture||R.isData3DTexture,un=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){const dn=rt.get(R),Je=rt.get(J),nn=rt.get(dn.__renderTarget),er=rt.get(Je.__renderTarget);et.bindFramebuffer(z.READ_FRAMEBUFFER,nn.__webglFramebuffer),et.bindFramebuffer(z.DRAW_FRAMEBUFFER,er.__webglFramebuffer);for(let ri=0;ri<Xt;ri++)Te&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.get(R).__webglTexture,tt,$t+ri),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.get(J).__webglTexture,bt,Fe+ri)),z.blitFramebuffer(jt,Kt,zt,Ht,de,me,zt,Ht,z.DEPTH_BUFFER_BIT,z.NEAREST);et.bindFramebuffer(z.READ_FRAMEBUFFER,null),et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||rt.has(R)){const dn=rt.get(R),Je=rt.get(J);et.bindFramebuffer(z.READ_FRAMEBUFFER,Tn),et.bindFramebuffer(z.DRAW_FRAMEBUFFER,vn);for(let nn=0;nn<Xt;nn++)Te?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dn.__webglTexture,tt,$t+nn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dn.__webglTexture,tt),un?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.__webglTexture,bt,Fe+nn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Je.__webglTexture,bt),tt!==0?z.blitFramebuffer(jt,Kt,zt,Ht,de,me,zt,Ht,z.COLOR_BUFFER_BIT,z.NEAREST):un?z.copyTexSubImage3D(We,bt,de,me,Fe+nn,jt,Kt,zt,Ht):z.copyTexSubImage2D(We,bt,de,me,jt,Kt,zt,Ht);et.bindFramebuffer(z.READ_FRAMEBUFFER,null),et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else un?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(We,bt,de,me,Fe,zt,Ht,Xt,pe,Zt,Re.data):J.isCompressedArrayTexture?z.compressedTexSubImage3D(We,bt,de,me,Fe,zt,Ht,Xt,pe,Re.data):z.texSubImage3D(We,bt,de,me,Fe,zt,Ht,Xt,pe,Zt,Re):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,de,me,zt,Ht,pe,Zt,Re.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,de,me,Re.width,Re.height,pe,Re.data):z.texSubImage2D(z.TEXTURE_2D,bt,de,me,zt,Ht,pe,Zt,Re);z.pixelStorei(z.UNPACK_ROW_LENGTH,ge),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Pi),z.pixelStorei(z.UNPACK_SKIP_ROWS,on),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ms),bt===0&&J.generateMipmaps&&z.generateMipmap(We),et.unbindTexture()},this.copyTextureToTexture3D=function(R,J,nt=null,ot=null,tt=0){return Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,J,nt,ot,tt)},this.initRenderTarget=function(R){rt.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),et.unbindTexture()},this.resetState=function(){b=0,E=0,w=null,et.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}function Ko(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function jo(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ug(){const s=["WULING","HEHUAN","CHILAI","TAROKO","YUSHAN","NANHU","BILU","SYUESHAN"],t=s[Math.floor(Math.random()*s.length)],e=2800+Math.floor(Math.random()*820);return`${t}-${e}`}const Ji=.8,Ki=.6;class xh{perm=new Uint8Array(512);valTable=new Float32Array(256);constructor(t){const e=jo(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i,this.valTable[i]=e()*2-1;for(let i=255;i>0;i--){const o=Math.floor(e()*(i+1)),r=n[i];n[i]=n[o],n[o]=r}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,o=i<4?e:n,r=i<4?n:e;return((i&1)!==0?-o:o)+((i&2)!==0?-2*r:2*r)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),o=t-n,r=e-i,a=n&255,c=i&255,l=this.fade(o),u=this.fade(r),h=this.perm,p=h[h[a]+c],f=h[h[a]+c+1],g=h[h[a+1]+c],v=h[h[a+1]+c+1],m=this.lerp(this.grad(p,o,r),this.grad(g,o-1,r),l),d=this.lerp(this.grad(f,o,r-1),this.grad(v,o-1,r-1),l);return this.lerp(m,d,u)*.48}valueWithDeriv(t,e,n){const i=Math.floor(t),o=Math.floor(e),r=t-i,a=e-o,c=i&255,l=o&255,u=this.perm,h=this.valTable,p=h[u[u[c]+l]],f=h[u[u[c+1]+l]],g=h[u[u[c]+l+1]],v=h[u[u[c+1]+l+1]],m=r*r*r*(r*(r*6-15)+10),d=a*a*a*(a*(a*6-15)+10),M=30*r*r*(r*(r-2)+1),x=30*a*a*(a*(a-2)+1),y=p,A=f-p,b=g-p,E=p-f-g+v,w=y+A*m+b*d+E*m*d,_=M*(A+E*d),S=x*(b+E*m);return n?(n.v=w,n.dx=_,n.dy=S,n):{v:w,dx:_,dy:S}}fbm(t,e,n=4,i=2.03,o=.5){let r=0,a=.5,c=0,l=t,u=e;for(let h=0;h<n;h++){r+=a*this.sample(l,u),c+=a;const p=(Ji*l-Ki*u)*i,f=(Ki*l+Ji*u)*i;l=p,u=f,a*=o}return r/c}iqMountainFbm(t,e,n=5,i=.85){let o=0,r=.52,a=0,c=0,l=0,u=t,h=e;const p={v:0,dx:0,dy:0};for(let f=0;f<n;f++){this.valueWithDeriv(u,h,p),c+=p.dx,l+=p.dy;const g=1/(1+i*(c*c+l*l));o+=r*(p.v*.5+.5)*g,a+=r;const v=(Ji*u-Ki*h)*2.04+3.17,m=(Ki*u+Ji*h)*2.04-5.41;u=v,h=m,r*=.49}return dt(o/(a||1),0,1)}swissRidged(t,e,n=5,i=.16){let o=0,r=.54,a=0,c=1,l=0,u=0,h=t,p=e;const f={v:0,dx:0,dy:0};for(let g=0;g<n;g++){this.valueWithDeriv(h+i*l,p+i*u,f);const v=Math.abs(f.v);let m=1-v;m=m*m;const d=f.v>=0?1:-1,M=-2*(1-v)*d*r;l+=f.dx*M,u+=f.dy*M;const x=m*c;o+=x*r,a+=r,c=dt(x*1.9,.12,1);const y=(Ji*h-Ki*p)*2.06-2.31,A=(Ki*h+Ji*p)*2.06+4.83;h=y,p=A,r*=.48}return dt(o/(a||1),0,1)}ridged(t,e,n=4){let i=0,o=.5,r=1,a=1,c=0;for(let l=0;l<n;l++){let u=1-Math.abs(this.sample(t*r,e*r));u=u*u*a,a=Math.min(1,Math.max(0,u*1.85)),i+=u*o,c+=o,r*=2.06,o*=.48}return i/c}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,o=t+n,r=e+i,a=this.swissRidged(o*.0022,r*.0022,4,.18),c=this.iqMountainFbm(o*.0055+4.3,r*.0055-2.9,3,.9),l=Math.abs(this.sample(o*.0135+1.7,r*.0135-3.4)),u=Math.abs(this.sample(o*.027-6.1,r*.027+8.2)),h=qt(.28,0,l)*.72+qt(.22,0,u)*.28,p=this.fbm(o*.032,r*.032,3),f=this.fbm(t*.0095-31.2,e*.0095+14.6,3),g=qt(.36,.62,f);return{height:a*.72+c*.34-h*.22+p*.08,gully:h,screeScar:g,strata:p}}}function dt(s,t,e){return s<t?t:s>e?e:s}function qt(s,t,e){const n=dt((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Rt(s,t,e){return s+(t-s)*e}class Ng{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;lastHornAt=0;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,o=e.createBuffer(1,i,e.sampleRate),r=o.getChannelData(0);let a=0,c=0,l=0,u=0,h=0,p=0,f=0;for(let w=0;w<i;w++){const _=Math.random()*2-1;a=.99886*a+_*.0555179,c=.99332*c+_*.0750759,l=.969*l+_*.153852,u=.8665*u+_*.3104856,h=.55*h+_*.5329522,p=-.7616*p-_*.016898,r[w]=(a+c+l+u+h+p+f+_*.5362)*.045,f=_*.115926}const g=()=>{const w=e.createBufferSource();return w.buffer=o,w.loop=!0,w.start(),w},v=g();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,v.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const m=g();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,m.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const d=g();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,d.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const M=g();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,M.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const x=e.createGain();x.gain.value=.36;const y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(y),y.connect(x),x.connect(this.delayNode),y.connect(this.musicGain);const A=this.chords[0];this.padOscs=A.map((w,_)=>{const S=e.createOscillator();S.type=_%2===0?"sine":"triangle",S.frequency.value=w,S.detune.value=(_-1.5)*4.5;const P=e.createGain();return P.gain.value=_===0?.35:.22,S.connect(P),P.connect(this.padFilter),S.start(),S});const b=e.currentTime,E=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,E),b+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,o){if(this.muted=t,this.musicEnabled=e,this.masterVol=dt(n,0,1),this.ambientVol=dt(i,0,1),this.musicVol=dt(o,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const r=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,r,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,r,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,r,.25)}update(t,e,n,i,o,r=0,a=0){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const c=this.ctx.currentTime,l=dt(e/120,0,1.2),u=dt((i-2550)/700,0,1),h=1-dt(a,0,1)*.88;if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let p=62+l*92+n*16,f=1.5,g=180+l*420+n*180,v=.065+l*.055+n*.04;this.vehicleType==="moto"?(p=115+l*195+n*24,f=1.498,g=340+l*680,v=.055+l*.05+n*.03):this.vehicleType==="coach"&&(p=44+l*58+n*12,f=2,g=135+l*220+n*95,v=.075+l*.05+n*.035),this.engOscA.frequency.setTargetAtTime(p,c,.08),this.engOscB.frequency.setTargetAtTime(p*f,c,.08),this.engFilter.frequency.setTargetAtTime(g*(1+a*.35),c,.1),this.engFilter.Q.setTargetAtTime(1.6+a*2.4,c,.14),this.engGain.gain.setTargetAtTime(v*(1+a*.32),c,.1)}if(this.tireFilter&&this.tireGain&&(this.tireFilter.frequency.setTargetAtTime(140+l*320+a*160,c,.12),this.tireFilter.Q.setTargetAtTime(.85+a*1.4,c,.14),this.tireGain.gain.setTargetAtTime(dt(l*(.34+a*.2),0,.52),c,.12)),this.windFilter&&this.windGain){const p=340+l*520+u*260,f=(.04+u*.085+l*l*.2)*h;this.windFilter.frequency.setTargetAtTime(p,c,.2),this.windGain.gain.setTargetAtTime(f,c,.2)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(o*.38*h,c,.24),this.creekFilter&&this.creekGain){const p=780+r*640+Math.sin(c*1.4)*65,f=(.065+r*.28)*h;this.creekFilter.frequency.setTargetAtTime(p,c,.16),this.creekGain.gain.setTargetAtTime(f,c,.18)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const f=this.chords[this.chordIndex];for(let g=0;g<this.padOscs.length;g++)this.padOscs[g].frequency.setTargetAtTime(f[g],c,1.6)}const p=480+Math.sin(c*.22)*180+u*220;this.padFilter.frequency.setTargetAtTime(p,c,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}playHorn(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;if(t-this.lastHornAt<1.1)return;this.lastHornAt=t;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=980,e.Q.value=1.4;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.16,t+.025),n.gain.setValueAtTime(.16,t+.24),n.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(n),n.connect(this.ambientGain);for(const i of[415.3,523.25]){const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.value=i,o.connect(e),o.start(t),o.stop(t+.38)}}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class Og{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMap();break;case"KeyN":this.callbacks.onToggleMute();break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("Space");Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake);const r=(navigator.getGamepads?navigator.getGamepads():[]).find(a=>a&&a.connected);if(r){const c=Math.abs(r.axes[0]??0)>.14?r.axes[0]:0;Math.abs(c)>Math.abs(n)&&(n=c);const l=r.buttons[7]?.value??0,u=r.buttons[6]?.value??0;l>t&&(t=l),u>e&&(e=u),r.buttons[0]?.pressed&&(i=!0);const h=(p,f)=>{const g=!!r.buttons[p]?.pressed;g&&!this.prevGamepadButtons[p]&&(this.callbacks.onFirstInteraction(),f()),this.prevGamepadButtons[p]=g};h(3,()=>this.callbacks.onCycleCamera()),h(2,()=>this.callbacks.onToggleAutosteer()),h(1,()=>this.callbacks.onCycleHeadlights())}return{throttle:t,brake:e,steer:n,handbrake:i}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const Ln=`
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
`,Qo=`
float computeTaiwanMountainMist(
  vec3 worldPos,
  vec3 camPos,
  float fogDensity,
  float mistBaseY,
  float mistBandStrength,
  float time
) {
  vec3 diff = worldPos - camPos;
  float dist = length(diff);

  // 1. Standard atmospheric depth attenuation
  float expFog = 1.0 - exp(-fogDensity * fogDensity * dist * dist);

  // 2. Valley humidity & cloud-belt pooling (thick damp clouds resting in valleys & curling up forested flanks!)
  float hRel = (worldPos.y - mistBaseY) / 210.0;
  float valleyPool = exp(-max(hRel, -0.25) * 1.45);
  float mistDrift = wFbm3(worldPos.xz * 0.0022 + vec2(time * 0.015, -time * 0.011));
  float mistWisps = smoothstep(0.28, 0.82, mistDrift) * valleyPool;

  // Distance integration for valley mist (ramps up naturally over 65m..950m so nearby road stays readable!)
  float distRamp = smoothstep(32.0, 520.0, dist);
  float valleyFog = clamp(mistWisps * mistBandStrength * distRamp * 0.85, 0.0, 0.92);

  return clamp(max(expFog, 1.0 - (1.0 - expFog) * (1.0 - valleyFog)), 0.0, 1.0);
}
`;function zg(s=2800){const i=new Float32Array(s*2*3),o=new Float32Array(s*2*3);let r=51337;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let p=0;p<s;p++){const f=(a()-.5)*68,g=(a()-.5)*44,v=(a()-.5)*68,m=.72+a()*.65,d=a(),M=p*6;i[M]=f,i[M+1]=g,i[M+2]=v,i[M+3]=f,i[M+4]=g,i[M+5]=v,o[M]=m,o[M+1]=0,o[M+2]=d,o[M+3]=m,o[M+4]=1,o[M+5]=d}const c=new Ce;c.setAttribute("position",new he(i,3)),c.setAttribute("aRainSeed",new he(o,3));const l={uTime:{value:0},uOpacity:{value:0},uColor:{value:new k("#cfe0ec")},uWindVec:{value:new I(-4.2,-36,-2.5)}},u=new en({transparent:!0,depthWrite:!1,uniforms:l,vertexShader:`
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
    `}),h=new sd(c,u);return h.frustumCulled=!1,h.visible=!1,h.renderOrder=10,{mesh:h,uniforms:l,dispose:()=>{c.dispose(),u.dispose()}}}function kg(){const s=new nh,t=new $a(-1,1,1,-1,0,1),e={uTime:{value:0},uRainIntensity:{value:0},uMistIntensity:{value:0},uSpeedFactor:{value:.4},uAspect:{value:16/9},uFogTint:{value:new k("#9ab0be")},uHeadlightGlow:{value:0}},n=new Ee(2,2),i=new en({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`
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

      ${Ln}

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
    `}),o=new ut(n,i);return s.add(o),{scene:s,camera:t,uniforms:e,dispose:()=>{n.dispose(),i.dispose()}}}const Ys=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],Qi={low:{id:"low",label:"流暢",maxDpr:1.25,shadowMapSize:1024,shadowsEnabled:!1,chunksAhead:9,chunksBehind:2,treeMultiplier:.55,grassMultiplier:.45,cloudPuffs:40,terrainCols:30,terrainRows:12},balanced:{id:"balanced",label:"平衡",maxDpr:1.75,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:12,chunksBehind:2,treeMultiplier:1,grassMultiplier:1,cloudPuffs:72,terrainCols:40,terrainRows:16},ultra:{id:"ultra",label:"極致",maxDpr:2,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:15,chunksBehind:3,treeMultiplier:1.35,grassMultiplier:1.5,cloudPuffs:108,terrainCols:48,terrainRows:20}};class Bg{mode="chase";baseFov=62;currentPos=new I;currentLook=new I;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;tmpPos=new I;tmpLook=new I;tmpUp=new I(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=dt(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=dt(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=dt(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=dt(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,o){const r=Math.min(t,.05),a=Math.abs(o.speedMs)*3.6,c=this.mode==="orbit"?0:dt((a-45)*.09,0,8.5),l=this.baseFov+c;if(Math.abs(n.fov-l)>.02&&(n.fov=Rt(n.fov,l,1-Math.exp(-5*r)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const g=Math.exp(-3.2*r);this.chaseGlanceYaw*=g,this.chaseGlancePitch*=g}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const g=Math.sin(e*26)*.0022*dt(a/80,0,1);this.tmpPos.y+=g,i.bodyGroup.localToWorld(this.tmpPos);const v=dt(o.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+v,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const m=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new I(0,0,1),o.bodyRoll*m),this.tmpUp.applyQuaternion(o.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const g=dt(o.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(g,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const h=o.roadSample.tunnelFactor>.05||o.roadSample.portalDist>-16?1:0;if(this.smoothedTunnelBlend=Rt(this.smoothedTunnelBlend,h,1-Math.exp(-5.5*r)),this.mode==="orbit"){const g=o.position.clone().add(new I(0,i.type==="coach"?1.85:.95,0)),v=-o.roadSample.heading+this.orbitYaw,m=Rt(this.orbitDistance,Math.min(this.orbitDistance,6.4),this.smoothedTunnelBlend),d=Rt(this.orbitPitch,Math.min(this.orbitPitch,.24),this.smoothedTunnelBlend),M=Math.cos(d)*m,x=Math.sin(d)*m;if(this.tmpPos.set(g.x+Math.sin(v)*M,g.y+x,g.z+Math.cos(v)*M),this.smoothedTunnelBlend>.15){const y=o.roadSample.position.y+4.85;this.tmpPos.y>y&&(this.tmpPos.y=Rt(this.tmpPos.y,y,this.smoothedTunnelBlend))}if(this.tmpLook.copy(g),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const y=1-Math.exp(-10*r);this.currentPos.lerp(this.tmpPos,y),this.currentLook.lerp(this.tmpLook,y)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const p=i.chaseOffset.clone();if(this.smoothedTunnelBlend>.01){const g=i.type==="coach"?4.2:2.35,v=i.type==="coach"?9.6:6.2;p.y=Rt(p.y,Math.min(p.y,g),this.smoothedTunnelBlend),p.z=Rt(p.z,Math.min(p.z,v),this.smoothedTunnelBlend)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const g=p.length(),v=Math.asin(dt(p.y/g,-.9,.9)),m=dt(v+this.chaseGlancePitch,.08,Rt(.95,.25,this.smoothedTunnelBlend));p.set(Math.sin(this.chaseGlanceYaw)*Math.cos(m)*g,Math.sin(m)*g,Math.cos(this.chaseGlanceYaw)*Math.cos(m)*g)}const f=dt(-o.roadSample.curvature*58,-1.35,1.35)*(1-this.smoothedTunnelBlend*.78);if(p.x+=f,this.tmpPos.copy(p),i.root.localToWorld(this.tmpPos),this.smoothedTunnelBlend>.2){const g=o.roadSample.position.y+4.9;this.tmpPos.y>g&&(this.tmpPos.y=Rt(this.tmpPos.y,g,this.smoothedTunnelBlend))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=dt(o.roadSample.curvature*140,-3,3),i.root.localToWorld(this.tmpLook),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const g=1-Math.exp(-6.5*r),v=1-Math.exp(-9.5*r);this.currentPos.lerp(this.tmpPos,g),this.currentLook.lerp(this.tmpLook,v)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}function uc(s,t,e){const n=Ys.find(i=>i.id===t)??Ys[0];return s==="moto"?Hg(n,e):s==="coach"?Vg(n,e):Gg(n,e)}function Ja(s){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new be(t);n.colorSpace=Xe;let i="";const o=(r,a,c,l,u)=>{const h=Math.round(r),p=Math.round(a),f=Math.round(l*12),g=`${h}|${p}|${c?1:0}|${f}|${u?1:0}`;if(g===i)return;i=g,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const v=(m,d,M,x,y)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(m,d,M,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=y,e.beginPath(),e.arc(m,d,M,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,x)))),e.stroke()};v(118,102,54,r/145,s),v(394,102,54,.18+l*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(h),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(p),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),c?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=u?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(u?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return o(0,3e3,!0,.3,!1),{texture:n,update:o}}function Mh(s,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(s,128,52);const o=new be(n);return o.colorSpace=Xe,o}function qo(s,t,e,n){const i=new se,o=new Se(s,s,t,24);o.rotateZ(Math.PI*.5);const r=new ut(o,e);r.castShadow=!0;const a=new Se(s*.64,s*.64,t+.015,16);a.rotateZ(Math.PI*.5);const c=new ut(a,n),l=new Pt(t+.024,s*1.12,s*.14);for(let u=0;u<3;u++){const h=new ut(l,e);h.rotation.x=u/3*Math.PI,i.add(h)}return i.add(r,c),i}function Ka(s,t,e,n,i){const o=new qd(16773590,0,110,Math.PI*.27,.58,1.35);o.position.set(0,1.05,-1.8);const r=new Pe;r.position.set(0,-1.4,-28),s.add(o,r),o.target=r;const a=new Ee(n,i);a.rotateX(-Math.PI*.5);const c=new Ri({map:t.headlightBeam,color:new k("#fff4dc"),transparent:!0,opacity:0,blending:is,depthWrite:!1}),l=new ut(a,c);l.position.set(0,.14,-i*.5-1.45),l.renderOrder=4,s.add(l);const u=new Vo({map:t.lightGlow,color:new k("#fff2d4"),transparent:!0,opacity:0,blending:is,depthWrite:!1});for(const h of e){const p=new Rs(u);p.position.copy(h),p.scale.set(.85,.85,.85),s.add(p)}return{spot:o,beamMat:c,spriteMat:u,dispose:()=>{a.dispose(),c.dispose(),u.dispose()}}}function Gg(s,t){const e=new se,n=new se,i=new se,o=new se;e.add(n),n.add(i,o);const r=new It({color:new k(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new It({color:"#171b1f",roughness:.55,metalness:.25}),c=new It({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),l=new It({color:"#1d2023",roughness:.86,metalness:.05}),u=new It({color:"#cfd5dc",roughness:.26,metalness:.84}),h=new It({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),p=new It({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),f=new hs;f.moveTo(-2.06,.34),f.lineTo(-2.12,.88),f.quadraticCurveTo(-1.85,.96,-1.1,.95),f.lineTo(.88,.92),f.quadraticCurveTo(1.6,.84,2.08,.64),f.quadraticCurveTo(2.18,.52,2.12,.32),f.lineTo(-2.06,.34);const g=new Ti(f,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});g.translate(0,0,-.86),g.rotateY(Math.PI*.5);const v=new ut(g,r);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const m=new hs;m.moveTo(-1.62,.92),m.quadraticCurveTo(-.88,1.35,-.15,1.36),m.quadraticCurveTo(.38,1.34,.86,.92),m.lineTo(-1.62,.92);const d=new Ti(m,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});d.translate(0,0,-.62),d.rotateY(Math.PI*.5);const M=new ut(d,r);M.castShadow=!0,i.add(M);const x=new ut(new Pt(1.44,.28,.24),a);x.position.set(0,.38,2.14);const y=new ut(new Pt(1.82,.18,3.85),a);y.position.set(0,.32,.02),i.add(x,y);const A=new ut(new Ee(1.12,.62),c);A.position.set(0,1.15,1.26),A.rotation.x=-.96,i.add(A);const b=new ut(new Ee(1.16,.68),c);b.position.set(0,1.14,-.62),b.rotation.x=-.88,b.rotation.y=Math.PI,i.add(b);for(const W of[-1,1]){const G=new ut(new Ee(1.52,.29),c);G.position.set(W*.725,1.12,.18),G.rotation.y=W*Math.PI*.5,i.add(G)}for(const W of[-1,1]){const G=new ut(new Pt(.22,.055,.12),a);G.position.set(W*.94,.96,-.52);const ct=new ut(new Pt(.18,.11,.15),r);ct.position.set(W*1.03,.98,-.5),i.add(G,ct)}for(const W of[-1,1]){const G=new ut(new Pt(.42,.085,.12),h);G.position.set(W*.64,.68,-2.14),G.rotation.y=W*-.18,i.add(G)}const E=new ut(new Pt(1.66,.14,.08),a);E.position.set(0,.82,2.2),i.add(E);for(const W of[-1,1]){const G=new ut(new Pt(.52,.085,.05),p);G.position.set(W*.54,.82,2.23),i.add(G)}const w=new ut(new Se(.055,.055,.03,16),u);w.rotation.x=Math.PI*.5,w.position.set(0,.82,2.24),i.add(w);const _=Mh("TW-3275","#f5d238","#15181c"),S=new It({map:_,roughness:.42}),P=new ut(new Ee(.54,.19),S);P.position.set(0,.57,2.245),i.add(P);const O=[],B=[],q=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const W of q){const G=new se;G.position.set(W.x,.35,W.z);const ct=qo(.35,.24,l,u);G.add(ct),n.add(G),W.front&&O.push(G),B.push(ct)}const H=Ja("#5bc4f5"),Y=new It({color:"#15191d",roughness:.78}),$=new ut(new Pt(1.56,.34,.52),Y);$.position.set(0,.82,-.78),o.add($);const D=new ut(new Pt(1.52,.06,1.05),r);D.position.set(0,.85,-1.55),D.rotation.x=.08,o.add(D);const K=new Ri({map:H.texture}),L=new ut(new Ee(.42,.155),K);L.position.set(-.34,.95,-.62),L.rotation.x=-.18,o.add(L);const F=new se;F.position.set(-.34,.92,-.36),F.rotation.x=-.34;const j=new ut(new Zs(.165,.02,10,28),a),vt=new ut(new Se(.05,.05,.035,14),a);vt.rotation.x=Math.PI*.5;const N=new ut(new Pt(.3,.028,.02),u),V=new ut(new Pt(.032,.14,.02),u);V.position.y=-.08,F.add(j,vt,N,V),o.add(F);for(const W of[-1,1]){const G=new ut(new Pt(.065,.58,.075),a);G.position.set(W*.74,1.15,-.58),G.rotation.x=.62,G.rotation.z=W*.14,o.add(G)}o.visible=!1;const X=Ka(n,t,[new I(-.64,.66,-2.2),new I(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:F,frontWheelPivots:O,spinningWheels:B,cockpitAnchor:new I(-.34,1.13,.04),hoodAnchor:new I(0,1.14,-.92),chaseOffset:new I(0,2.25,5.75),chaseLookOffset:new I(0,1.05,-8),halfWidth:1.02,setPaint:W=>{r.color.set(W.hex),r.metalness=W.metalness,r.roughness=W.roughness},setLights:(W,G,ct)=>{const gt=W?1:0,Mt=.55+ct*1.15;h.emissiveIntensity=W?2.4:.25,X.spot.intensity=gt*(24+ct*78),X.beamMat.opacity=gt*(.28+ct*.52),X.spriteMat.opacity=gt*(.42+ct*.45),p.emissiveIntensity=G?3.2:W?1.25*Mt:.25},updateDashboard:H.update,setCockpitViewMode:W=>{o.visible=W,i.visible=!W},dispose:()=>{X.dispose(),H.texture.dispose(),_.dispose()}}}function Hg(s,t){const e=new se,n=new se,i=new se,o=new se;e.add(n),n.add(i,o);const r=new It({color:new k(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new It({color:"#14181c",roughness:.48,metalness:.35}),c=new It({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),l=new It({color:"#1b1e21",roughness:.86}),u=new It({color:"#d7dce2",roughness:.28,metalness:.82}),h=new It({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),p=new It({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),f=new hs;f.moveTo(-.96,.46),f.lineTo(-1.08,.96),f.quadraticCurveTo(-.68,1.06,-.12,1.38),f.quadraticCurveTo(.48,1.44,.92,.96),f.quadraticCurveTo(1.22,.72,1.15,.44),f.lineTo(-.96,.46);const g=new Ti(f,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});g.translate(0,0,-.22),g.rotateY(Math.PI*.5);const v=g.attributes.position;for(let K=0;K<v.count;K++){const L=v.getZ(K);if(L>.2){const F=1-Math.min(.42,(L-.2)*.36);v.setX(K,v.getX(K)*F)}}g.computeVertexNormals();const m=new ut(g,r);m.castShadow=!0,i.add(m);const d=new Ei(.42,18,14);d.scale(.88,1.04,1.52);const M=new ut(d,c);M.position.set(0,1.18,-.16),i.add(M);const x=new ut(new Pt(.3,.1,.08),h);x.position.set(0,.76,-1.24);const y=new ut(new Pt(.24,.46,.08),a);y.position.set(0,.76,1.15);const A=new ut(new Pt(.22,.1,.05),p);A.position.set(0,.94,1.19),i.add(x,y,A);const b=new se;b.position.set(0,.34,-.84);const E=qo(.34,.19,l,u);b.add(E);const w=qo(.35,.24,l,u);w.position.set(0,.35,.82),n.add(b,w);const _=Ja("#38c7f4"),S=new It({color:"#252c34",roughness:.45,metalness:.38}),P=new ut(new Pt(.76,.24,.22),S);P.position.set(0,.995,-.88),P.rotation.x=-.24,o.add(P);const O=new ut(new Pt(.72,.032,.18),S);O.position.set(0,1.115,-.84),O.rotation.x=-.14,o.add(O);const B=new Ri({map:_.texture}),q=new ut(new Ee(.56,.21),B);q.position.set(0,1.03,-.755),q.rotation.x=-.2,o.add(q);const H=new It({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const K of[-1,1]){const L=new ut(new Pt(.32,.032,.045),S);L.position.set(K*.46,.99,-.82),L.rotation.z=K*.34;const F=new ut(new Pt(.19,.105,.038),S);F.position.set(K*.62,1.075,-.8),F.rotation.y=K*-.18;const j=new ut(new Ee(.16,.08),H);j.position.set(K*.62,1.075,-.778),j.rotation.y=K*-.18,o.add(L,F,j)}const Y=new se;Y.position.set(0,.84,-.64);const $=new ut(new Se(.018,.018,.56,10),S);$.rotation.z=Math.PI*.5,Y.add($),o.add(Y),o.visible=!1;const D=Ka(n,t,[new I(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:Y,frontWheelPivots:[b],spinningWheels:[E,w],cockpitAnchor:new I(0,1.21,-.1),hoodAnchor:new I(0,1.12,-.85),chaseOffset:new I(0,1.85,4.35),chaseLookOffset:new I(0,.92,-8),halfWidth:.62,setPaint:K=>{r.color.set(K.hex),r.metalness=K.metalness,r.roughness=K.roughness},setLights:(K,L,F)=>{const j=K?1:0;h.emissiveIntensity=K?2.6:.25,D.spot.intensity=j*(26+F*82),D.beamMat.opacity=j*(.34+F*.54),D.spriteMat.opacity=j*(.45+F*.45),p.emissiveIntensity=L?3.2:K?1.35:.25},updateDashboard:_.update,setCockpitViewMode:K=>{o.visible=K,i.visible=!K},dispose:()=>{D.dispose(),_.texture.dispose()}}}function Vg(s,t){const e=new se,n=new se,i=new se,o=new se;e.add(n),n.add(i,o);const r=new It({color:new k(s.hex),metalness:s.metalness*.7,roughness:s.roughness+.06}),a=new It({color:"#1a1f24",roughness:.55}),c=new It({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),l=new It({color:"#1d2023",roughness:.88}),u=new It({color:"#cfd6dc",roughness:.3,metalness:.8}),h=new It({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),p=new It({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),f=new hs;f.moveTo(-4.7,.5),f.lineTo(-4.75,3.15),f.quadraticCurveTo(-4.65,3.35,-4.35,3.35),f.lineTo(3.95,3.35),f.quadraticCurveTo(4.65,3.32,4.78,2.55),f.lineTo(4.85,.85),f.quadraticCurveTo(4.82,.5,4.5,.5),f.lineTo(-4.7,.5);const g=new Ti(f,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});g.translate(0,0,-1.13),g.rotateY(Math.PI*.5);const v=new ut(g,r);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const m=new ut(new Pt(1.5,.24,3.2),r);m.position.set(0,3.52,-.4),i.add(m);const d=new ut(new Pt(2.34,1.85,.18),c);d.position.set(0,2.22,-4.84),d.rotation.x=.08;const M=new ut(new Pt(2.54,1.28,7.6),c);M.position.set(0,2.38,-.2);const x=new ut(new Pt(2.42,.26,9.2),a);x.position.set(0,.52,0),i.add(d,M,x);for(const L of[-1,1]){const F=new ut(new Pt(.16,.42,.18),a);F.position.set(L*1.42,2.35,-4.75);const j=new ut(new Pt(.28,.06,.08),a);j.position.set(L*1.32,2.52,-4.7),i.add(F,j)}for(const L of[-1,1]){const F=new ut(new Pt(.45,.14,.1),h);F.position.set(L*.84,.92,-4.92);const j=new ut(new Pt(.42,.22,.08),p);j.position.set(L*.92,1.15,4.84),i.add(F,j)}const y=Mh("KKB-3275","#f3f4f2","#171c22"),A=new It({map:y,roughness:.45}),b=new ut(new Ee(.62,.22),A);b.position.set(0,.88,4.86),i.add(b);const E=[],w=[],_=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const L of _){const F=new se;F.position.set(L.x,.5,L.z);const j=qo(.5,.34,l,u);F.add(j),n.add(F),L.front&&E.push(F),w.push(j)}const S=Ja("#e8a825"),P=new It({color:"#1b2024",roughness:.78}),O=new ut(new Pt(2.32,.38,.72),P);O.position.set(0,1.72,-4.42),o.add(O);const B=new Ri({map:S.texture}),q=new ut(new Ee(.48,.18),B);q.position.set(-.62,1.92,-4.34),q.rotation.x=-.35,o.add(q);const H=new se;H.position.set(-.62,1.88,-3.96),H.rotation.x=-.78;const Y=new ut(new Zs(.22,.022,10,28),a),$=new ut(new Pt(.42,.032,.02),a);H.add(Y,$),o.add(H);const D=new ut(new Pt(2.38,.18,.36),a);D.position.set(0,2.86,-4.45),o.add(D);for(const L of[-1,1]){const F=new ut(new Pt(.09,1.25,.09),a);F.position.set(L*1.14,2.34,-4.46),o.add(F)}o.visible=!1;const K=Ka(n,t,[new I(-.84,.92,-5),new I(.84,.92,-5)],9.2,44);return K.spot.position.set(0,1.25,-4.6),K.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:H,frontWheelPivots:E,spinningWheels:w,cockpitAnchor:new I(-.62,2.32,-3.55),hoodAnchor:new I(0,2.1,-4.85),chaseOffset:new I(0,4.1,10.6),chaseLookOffset:new I(0,1.9,-10),halfWidth:1.28,setPaint:L=>{r.color.set(L.hex),r.metalness=L.metalness*.7,r.roughness=L.roughness+.06},setLights:(L,F,j)=>{const vt=L?1:0;h.emissiveIntensity=L?2.4:.25,K.spot.intensity=vt*(30+j*88),K.beamMat.opacity=vt*(.3+j*.52),K.spriteMat.opacity=vt*(.45+j*.45),p.emissiveIntensity=F?3.2:L?1.3:.25,c.emissiveIntensity=L?.14+j*.34:0},updateDashboard:S.update,setCockpitViewMode:L=>{o.visible=L,i.visible=!L},dispose:()=>{K.dispose(),S.texture.dispose(),y.dispose()}}}const ln=2050,Gn=1920,Or=640,dc=Math.cos(.38),fc=Math.sin(.38),pc=["奇萊北峰","合歡主峰","奇萊主山","中央尖山","南湖大山","畢祿山","屏風山","合歡北峰","石門山","志佳陽大山","無明山","鈴鳴山","閂山","佳陽山","大劍山","雪山東峰","審馬陣山","品田山","桃山","池有山","白姑大山","能高主峰","守城大山","合歡東峰"];class yh{noise;seedInt;constructor(t){this.seedInt=Ko(t),this.noise=new xh(this.seedInt)}hash2(t,e,n=0){let i=Math.imul(t,374761393)^Math.imul(e,668265263)^this.seedInt+n;i=Math.imul(i^i>>>13,1274126177);const o=((i^i>>>16)>>>0)/4294967296;let r=Math.imul(t,1274126177)^Math.imul(e,374761393)^this.seedInt+n+2654435769;r=Math.imul(r^r>>>13,668265263);const a=((r^r>>>16)>>>0)/4294967296;return[o,a]}worley(t,e,n=0){const i=Math.floor(t),o=Math.floor(e);let r=1e9,a=1e9;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){const u=i+l,h=o+c,[p,f]=this.hash2(u,h,n),g=u+.14+p*.72,v=h+.14+f*.72,m=g-t,d=v-e,M=Math.sqrt(m*m+d*d);M<r?(a=r,r=M):M<a&&(a=M)}return{edge:dt(a-r,0,1.25),f1:dt(r,0,1.4)}}sampleFast(t,e){const n=this.noise.fbm(t*21e-5+4.3,e*21e-5-7.1,3),i=this.noise.fbm(t*18e-5-14.2,e*18e-5+9.6,3),o=dt(.52+n*.78,0,1),r=qt(.05,.52,i+(.5-o)*.35),a=qt(-.08,.45,o-.36-i*.32),c=qt(.32,.85,1-o)*(1-r*.65),l=Rt(490,210,c)-r*95+a*145+this.noise.fbm(t*38e-5-11.2,e*38e-5+5.8,2)*58,u=this.noise.fbm(t*34e-5+13.7,e*34e-5-9.2,3)*390,h=this.noise.fbm(t*34e-5-21.4,e*34e-5+17.8,3)*390,p=t+u,f=e+h,g=p*dc-f*fc,v=p*fc+f*dc,m=this.noise.swissRidged(g*52e-5,v*24e-5,4,.18),d=this.noise.swissRidged(p*92e-5+7.4,f*92e-5-3.9,4,.2),M=this.noise.iqMountainFbm(p*72e-5-5.1,f*72e-5+8.3,4,.95),x=Rt(1,1.38,r)*Rt(1,.78,a*.55),y=dt(Math.pow(m*.52+d*.34+M*.28,x),0,1.35),b=this.worley(p/Gn,f/Gn,0).edge*(Gn*.5),E=this.noise.fbm(t*.0026+2.1,e*.0026-3.7,2),w=Math.abs(b-Math.abs(E)*16*c),_=Rt(520,380,r),S=dt(b/_,0,1.4),P=Math.min(1.28,Math.pow(S,Rt(.92,.78,r))),O=28,B=430,q=Math.max(0,b-O),H=dt(q/B,0,1),Y=qt(0,O,b)*.015,$=1-Math.pow(1-Math.pow(H,1.72),1.55),D=Math.min(1.22,Y+$*1.08),K=Rt(P,D,c),L=this.worley(p/Or+7.3,f/Or-4.1,1013),F=L.edge*(Or*.5),j=qt(O*c+22,O*c+108,b),vt=qt(0,.68,L.edge),N=Math.pow(dt(1-F/78,0,1),1.25)*j,V=this.noise.swissRidged(p*.0024-3.2,f*.0024+6.7,3,.14),X=this.noise.fbm(p*.0036+1.9,f*.0036-4.4,3),W=qt(.06,.88,K),G=Rt(1,1.32,r)*Rt(1,.92,a*.4),ct=K*Rt(285,365,r),gt=y*Rt(430,560,o)*G,Mt=vt*(78+V*115)*G,Nt=a*(X*32+42)*W,At=N*(58+y*64+r*36),z=ct+W*(gt+Mt)+Nt-At,Qt=Rt(2.8,6.2,c),at=qt(Qt*1.52,Qt*.35,w),ft=qt(5.2,1.2,F)*j*.92,et=dt(Math.max(at,ft),0,1),Tt=qt(32,95,b)*(1-qt(230,390,b)),rt=dt(qt(5.6,1.6,F)*Tt*(.45+r*.55),0,1),C=at*Rt(3.2,3.8,c)+ft*2.4,T=c*qt(O+16,O-4,b)*(1-at*.72),Z=l+z-C,lt=dt(y*.72+V*.28,0,1);return{y:Z,streamMask:et,waterfallMask:rt,uFactor:c,alluvialFloorMask:T,ridgeMask:lt,gorgeFactor:r,alpineGrassFactor:a,majorValleyDistM:b,valleyFloorY:l}}evalDendriticGully(t,e,n,i,o,r){const a=Math.hypot(n,i),c=qt(.16,.52,a)*(1-o*.94)*(1-r*.8);let l=0,u=0;if(c>.01&&a>.02){const p=-n/a,f=-i/a,g=-f,v=p,m=t*g+e*v,d=t*p+e*f,M=this.noise.fbm(t*.0074+3.1,e*.0074-5.7,2)*34,x=(m+M)*.068+Math.sin(d*.014)*.95,y=1-Math.abs(Math.sin(x)),A=Math.pow(1-y,1.55),b=this.noise.fbm(t*.0165-11.2,e*.0165+8.4,2)*14,E=(m*2+d*.45+b)*.082,w=1-Math.abs(Math.sin(E)),_=Math.pow(1-w,1.7)*(.35+.65*A);u=dt((A*.66+_*.34)*c,0,1),l=(A*7.8+_*3.1)*c}const h=this.noise.fbm(t*.018,e*.018,2)*(1.6+1.4*(1-o));return{depth:l,gullyMask:u,fineMicro:h}}sample(t,e){const n=this.sampleFast(t,e),i=20,o=this.sampleFast(t+i,e).y,r=this.sampleFast(t,e+i).y,a=(o-n.y)/i,c=(r-n.y)/i,l=this.evalDendriticGully(t,e,a,c,n.alluvialFloorMask,n.streamMask);return{...n,y:n.y-l.depth+l.fineMicro,gullyMask:l.gullyMask}}sampleHeight(t,e){return this.sampleFast(t,e).y}getPeaksInBounds(t,e,n,i){const o=[],r=Math.floor(t/Gn)-1,a=Math.floor(e/Gn)+1,c=Math.floor(n/Gn)-1,l=Math.floor(i/Gn)+1;for(let u=c;u<=l;u++)for(let h=r;h<=a;h++){const[p,f]=this.hash2(h,u,0),g=(h+.14+p*.72)*Gn,v=(u+.14+f*.72)*Gn;let m=g,d=v,M=-1e9;for(let b=-400;b<=400;b+=100)for(let E=-400;E<=400;E+=100){const w=g+E,_=v+b,S=this.sampleFast(w,_).y;S>M&&(M=S,m=w,d=_)}if(m<t||m>e||d<n||d>i)continue;const x=Math.round(ln+M);if(x<2800)continue;const y=Math.abs(Math.imul(h,73856093)^Math.imul(u,19349663)^this.seedInt),A=pc[y%pc.length];o.push({id:`${h},${u}`,name:A,x:m,z:d,altitudeMeters:x})}return o}}const Wg=7.4,Qe=Wg*.5,Wn=Qe*.5,ko=[{code:"台14甲",label:"合歡山公路",mapColor:"#38bdf8",shieldColor:"#1b5da3"},{code:"台8線",label:"中橫公路",mapColor:"#f59e0b",shieldColor:"#1b5da3"},{code:"台7甲",label:"中橫宜蘭支線",mapColor:"#34d399",shieldColor:"#1b5da3"},{code:"台21線",label:"新中橫公路",mapColor:"#fb7185",shieldColor:"#1b5da3"},{code:"投89線",label:"力行產業道路",mapColor:"#a78bfa",shieldColor:"#2d7a4f"}],As=["大禹嶺","梨山","武嶺","昆陽","碧綠神木","慈恩","思源埡口","松雪樓","翠峰","鳶峰","關原","洛韶","福壽山","小風口","克難關","合歡溪口","天祥","華岡","梅峰","德基","佳陽","新白楊","金馬隧道口","武陵口"],mc=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","關原隧道","匡廬隧道","金馬隧道","衡山隧道","翠峰隧道","雲嶺隧道","白楊隧道","奇萊隧道"],ze=6,Xg=new I(0,1,0),Co=256;function ji(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class qg{id;route;destinationName;startJunctionId;endJunctionId;branchSide;corridorHeading;length;minS;nodes;tunnels;minX;maxX;minZ;maxZ;startOffsetNodes;constructor(t){this.id=t.id,this.route=t.route,this.destinationName=t.destinationName,this.startJunctionId=t.startJunctionId,this.endJunctionId=t.endJunctionId,this.branchSide=t.branchSide,this.corridorHeading=t.corridorHeading,this.nodes=t.nodes,this.startOffsetNodes=t.startOffsetNodes,this.tunnels=t.tunnels,this.minS=-t.startOffsetNodes*ze,this.length=(t.nodes.length-1-t.startOffsetNodes)*ze;let e=1/0,n=-1/0,i=1/0,o=-1/0;for(const r of t.nodes)r.x<e&&(e=r.x),r.x>n&&(n=r.x),r.z<i&&(i=r.z),r.z>o&&(o=r.z);this.minX=e,this.maxX=n,this.minZ=i,this.maxZ=o}getHalfWidthAt(t){const e=this.length-t;if(e>=0&&e<42){const n=qt(42,0,e);return Qe+n*1.45}if(this.branchSide!=="root"&&t>=0&&t<24){const n=qt(24,0,t);return Qe+n*.7}return Qe}sample(t,e){const n=dt(t,this.minS,this.length),i=n/ze+this.startOffsetNodes,o=dt(Math.floor(i),0,this.nodes.length-2),r=o+1,a=dt(i-o,0,1),c=this.nodes[o],l=this.nodes[r],u=this.nodes[Math.max(0,o-1)],h=this.nodes[Math.min(this.nodes.length-1,r+1)],p=a*a,f=p*a,g=Ro(u.x,c.x,l.x,h.x,a,p,f),v=Ro(u.y,c.y,l.y,h.y,a,p,f),m=Ro(u.z,c.z,l.z,h.z,a,p,f),d=zr(u.x,c.x,l.x,h.x,a,p),M=zr(u.y,c.y,l.y,h.y,a,p),x=zr(u.z,c.z,l.z,h.z,a,p),y=Math.hypot(d,x)||1,A=Math.hypot(d,M,x)||1,b=Math.atan2(d,-x),E=dt(M/y,-.085,.085),w=Ro(u.curvature,c.curvature,l.curvature,h.curvature,a,p,f),_=Rt(c.cliffSide,l.cliffSide,a),S=Rt(c.terrainY,l.terrainY,a),P=Rt(c.bridgeFactor,l.bridgeFactor,a),O=Rt(c.tunnelFactor,l.tunnelFactor,a),B=Rt(c.portalDist,l.portalDist,a),q=Rt(c.uFactor,l.uFactor,a),H=e??{edgeId:this.id,s:n,position:new I,tangent:new I,right:new I,up:new I,heading:0,curvature:0,grade:0,altitudeMeters:ln,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0,halfWidth:Qe};H.edgeId=this.id,H.s=n,H.position.set(g,v,m),H.tangent.set(d/A,M/A,x/A),H.right.crossVectors(H.tangent,Xg).normalize(),H.up.crossVectors(H.right,H.tangent).normalize();const Y=dt(-w*2.2,-.055,.055);if(Math.abs(Y)>1e-4){const $=Math.cos(Y),D=Math.sin(Y),K=H.right.x,L=H.right.y,F=H.right.z,j=H.up.x,vt=H.up.y,N=H.up.z;H.right.set(K*$+j*D,L*$+vt*D,F*$+N*D).normalize(),H.up.set(j*$-K*D,vt*$-L*D,N*$-F*D).normalize()}return H.heading=b,H.curvature=w,H.grade=E,H.altitudeMeters=ln+v,H.cliffSide=_,H.bankAngle=Y,H.terrainY=S,H.bridgeFactor=P,H.bridgeClearance=Math.max(0,v-S),H.tunnelFactor=O,H.portalDist=B,H.uFactor=q,H.halfWidth=this.getHalfWidthAt(n),H}}class gc{tectonic;edges=new Map;junctions=new Map;rootEdgeId=0;rng;windingNoise;spatialGrid=new Map;globalSpineHeading=.25;nextEdgeId=0;nextJunctionId=1;nextTunnelId=1;junctionNameCursor=0;version=1;constructor(t){this.tectonic=new yh(t);const e=Ko(t);this.rng=jo(e^1367130551),this.windingNoise=new xh(e^49734321),this.initNetwork()}getGraphVersion(){return this.version}getEdge(t){return this.edges.get(t)??this.edges.get(this.rootEdgeId)}getJunction(t){return this.junctions.get(t)}sample(t,e,n){return this.getEdge(t).sample(e,n)}indexEdgeSpatial(t){for(let e=0;e<t.nodes.length;e+=6){const n=t.nodes[e],i=Math.floor(n.x/Co),o=Math.floor(n.z/Co),r=`${i},${o}`;let a=this.spatialGrid.get(r);a||(a=[],this.spatialGrid.set(r,a)),a.push({x:n.x,z:n.z,edgeId:t.id,junctionA:t.startJunctionId,junctionB:t.endJunctionId})}}initNetwork(){let t=0,e=0,n=.28,i=1/0;for(let u=-360;u<=360;u+=60)for(let h=-360;h<=360;h+=60){const p=this.tectonic.sampleFast(h,u),f=this.tectonic.sampleHeight(h-26,u),g=this.tectonic.sampleHeight(h+26,u),v=this.tectonic.sampleHeight(h,u-26),m=this.tectonic.sampleHeight(h,u+26),d=(g-f)/52,M=(m-v)/52,x=Math.hypot(d,M),y=Math.abs(x-.52)*240,A=Math.abs(p.majorValleyDistM-165)*1.1,b=p.y-p.valleyFloorY,E=Math.abs(b-145)*1.15,w=p.streamMask*700+p.waterfallMask*500+p.alluvialFloorMask*280,_=x>.05?Math.atan2(-M,-d):.28,S=y+A+E+w;S<i&&(i=S,t=h,e=u,n=_)}this.globalSpineHeading=n;const r=this.tectonic.sample(t,e).y+.4,a=this.pickJunctionName(),c=this.buildSmoothEdge({id:this.nextEdgeId++,route:ko[0],destinationName:a,startJunctionId:null,branchSide:"root",startX:t,startY:r,startZ:e,startHeading:n,corridorHeading:n,startGrade:.012,targetLength:6240,backLeadNodes:24,initialTurnBias:0,depth:0});this.edges.set(c.id,c),this.indexEdgeSpatial(c);const l=this.junctions.get(c.endJunctionId);l&&this.expandJunction(l.id)}pickJunctionName(){const t=this.junctionNameCursor++;if(t<As.length)return As[t];const e=As[t%As.length],n=Math.floor(t/As.length)+1;return`${e} ${n}號口`}pickChildRoutes(t){const e=ko.filter(i=>i.code!==t.code),n=e[Math.floor(this.rng()*e.length)];return this.rng()<.5?[t,n]:[n,t]}ensureExpandedAround(t,e,n=2e3,i=1){let o=0;const r=n*n;if(e!==void 0){const c=this.edges.get(e);if(c){const l=this.junctions.get(c.endJunctionId);l&&!l.expanded&&(l.x-t.x)**2+(l.z-t.z)**2<=r&&(this.expandJunction(l.id),o++)}}if(o>=i)return!0;const a=[];for(const c of this.junctions.values()){if(c.expanded)continue;const l=c.x-t.x,u=c.z-t.z,h=l*l+u*u;h<=r&&a.push({id:c.id,dSq:h})}a.sort((c,l)=>c.dSq-l.dSq);for(const c of a){if(o>=i)break;this.expandJunction(c.id),o++}return o>0}expandJunction(t){const e=this.junctions.get(t);if(!e||e.expanded)return;e.expanded=!0;const i=(e.parentEdgeId!==null?this.edges.get(e.parentEdgeId):void 0)?.route??ko[0],[o,r]=this.pickChildRoutes(i),a=-(.52+this.rng()*.16),c=.52+this.rng()*.16,l=M=>{const x=ji(M-this.globalSpineHeading);return this.globalSpineHeading+dt(x,-1.24,1.24)},u=l(e.corridorHeading-(.34+this.rng()*.18)),h=l(e.corridorHeading+(.34+this.rng()*.18)),p=7200+Math.floor(this.rng()*400)*ze,f=7200+Math.floor(this.rng()*400)*ze,g=this.pickJunctionName(),v=this.pickJunctionName(),m=this.buildSmoothEdge({id:this.nextEdgeId++,route:o,destinationName:g,startJunctionId:e.id,branchSide:"left",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:u,startGrade:e.grade,targetLength:p,backLeadNodes:0,initialTurnBias:a,depth:e.depth+1});this.edges.set(m.id,m),this.indexEdgeSpatial(m),e.leftEdgeId=m.id;const d=this.buildSmoothEdge({id:this.nextEdgeId++,route:r,destinationName:v,startJunctionId:e.id,branchSide:"right",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:h,startGrade:e.grade,targetLength:f,backLeadNodes:0,initialTurnBias:c,depth:e.depth+1});this.edges.set(d.id,d),this.indexEdgeSpatial(d),e.rightEdgeId=d.id,this.version++}sampleRoadRepulsion(t,e,n){let i=0;const o=240,r=Math.floor(t/Co),a=Math.floor(e/Co),c=n!==null?this.junctions.get(n):void 0;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){const h=this.spatialGrid.get(`${r+u},${a+l}`);if(h)for(let p=0;p<h.length;p++){const f=h[p];if(c&&(f.junctionB===c.id||f.junctionA===c.id)&&Math.hypot(f.x-c.x,f.z-c.z)<160)continue;const g=Math.hypot(t-f.x,e-f.z);if(g<o){const v=1-g/o;i+=v*v*320}}}return i}buildSmoothEdge(t){const i=Math.max(80,Math.round(t.targetLength/ze)),o=[],r=[],a=Math.cos(t.corridorHeading),c=Math.sin(t.corridorHeading);if(t.backLeadNodes>0){const $=[];let D=t.startX,K=t.startY,L=t.startZ,F=0;const j=Math.sin(t.startHeading),vt=Math.cos(t.startHeading),N=vt,V=j;for(let X=1;X<=t.backLeadNodes;X++){D-=j*ze,L+=vt*ze;const W=this.tectonic.sampleFast(D,L),G=dt((W.y+.4-K)/38,-.068,.068);F=Rt(F,G,.25),K+=F*ze;const ct=this.tectonic.sampleHeight(D-N*24,L-V*24),gt=this.tectonic.sampleHeight(D+N*24,L+V*24);$.push({s:-X*ze,x:D,y:K,z:L,terrainY:W.y,heading:t.startHeading,curvature:0,grade:-F,cliffSide:dt((ct-gt)/11,-1,1),bridgeFactor:qt(7.2,13,K-W.y),tunnelFactor:0,portalDist:-999,uFactor:W.uFactor})}$.reverse(),o.push(...$)}const l=this.tectonic.sampleFast(t.startX,t.startZ),u=Math.cos(t.startHeading),h=Math.sin(t.startHeading),p=dt((this.tectonic.sampleHeight(t.startX-u*24,t.startZ-h*24)-this.tectonic.sampleHeight(t.startX+u*24,t.startZ+h*24))/11,-1,1);o.push({s:0,x:t.startX,y:t.startY,z:t.startZ,terrainY:l.y,heading:t.startHeading,curvature:0,grade:dt(t.startGrade,-.078,.078),cliffSide:p,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:l.uFactor});const f=t.branchSide==="right"?-1:1,g=t.branchSide==="root"?0:12,v=t.startHeading+t.initialTurnBias,m=10,d=[];let M=680+this.rng()*520;for(;M<t.targetLength-700;)d.push(M),M+=1350+this.rng()*1150;let x=t.startHeading,y=this.rng()*Math.PI*2,A=0;for(let $=1;$<=i;$++){const D=o[o.length-1],K=$*ze;D.terrainY-D.y>9.5?A++:A=0;const L=this.windingNoise.fbm(D.x*72e-5+3.7,D.z*72e-5-8.1,2),F=qt(-.32,.34,L),j=Rt(.024,.056,F),vt=Rt(.0028,.0072,F);let N=D.curvature,V=D.heading;if($<=g){const Ot=$/g,ee=Rt(t.startHeading,v,qt(0,1,Ot)),St=dt(ji(ee-D.heading)/22,-.022,.022);N=dt(D.curvature+dt(St-D.curvature,-.0024,.0024),-.022,.022),V=D.heading+(D.curvature+N)*.5*ze}else if($>i-m)N=Rt(D.curvature,0,.34),V=D.heading+(D.curvature+N)*.5*ze;else{if($%2===1||$===g+1){let St=!1;for(let it=0;it<d.length;it++){const xt=d[it];if(K>=xt&&K<=xt+135){St=!0;break}}const Bt=Rt(.011,.028,F);y+=Bt*(ze*2);const yt=Math.sin(y)*Rt(.45,1.32,F)+this.windingNoise.sample(K*.0048,t.id*7.3)*Rt(.28,.65,F),Dt=D.x-t.startX,_t=D.z-t.startZ,Ft=Dt*a+_t*c,Lt=dt(-Ft/1350,-.48,.48),kt=t.corridorHeading+Lt+yt,U=A>40;let st=D.heading,Q=1/0;for(let it=-4;it<=4;it++){const xt=it*.28,mt=D.heading+xt,Gt=Math.sin(mt),Yt=Math.cos(mt),te=Math.abs(ji(mt-t.corridorHeading));if(te>1.96)continue;const Wt=D.x+Gt*40,wt=D.z-Yt*40,Jt=D.x+Gt*92,we=D.z-Yt*92,ue=this.tectonic.sampleFast(Wt,wt),ae=this.tectonic.sampleFast(Jt,we),De=ae.valleyFloorY+Rt(165,92,ae.uFactor)+ae.alpineGrassFactor*110,Ie=U?7.5:St?.3:3.2,Ye=Math.max(0,ue.y-(D.y+4.2))*Ie,_e=Math.max(0,ae.y-(D.y+8.5))*(Ie*.52),Ge=Math.max(0,D.y-6-ue.y)*1.75,He=Math.max(0,D.y-12-ae.y)*1.05,hn=Math.abs(ue.y-D.y)*(St&&!U?.28:1.05),Un=Math.abs(ae.y-Rt(D.y,De,.22))*.55,Js=ue.streamMask*360+ae.streamMask*190+ue.waterfallMask*280+ue.alluvialFloorMask*210+(ae.majorValleyDistM<55?(55-ae.majorValleyDistM)*2:0),gn=Yt,Zn=Gt,Oe=this.tectonic.sampleHeight(Jt-gn*24,we-Zn*24),Tn=this.tectonic.sampleHeight(Jt+gn*24,we+Zn*24),vn=Math.abs(Oe-Tn),R=(Oe-Tn)*f>4?-14:0,J=(vn>7.5?-26:vn<2.2?18:0)+R,nt=Math.abs(ji(mt-kt)),ot=Math.max(0,te-.65)**2*95+te*te*18+nt*nt*Rt(55,115,F),tt=!U&&St&&ae.y-D.y>12&&ae.y-D.y<55?-85:0,bt=$>20?this.sampleRoadRepulsion(Jt,we,t.startJunctionId):0,zt=xt*xt*Rt(36,9,F),Ht=Ye+_e+Ge+He+hn+Un+Js+J+ot+tt+bt+zt;Ht<Q&&(Q=Ht,st=mt)}x=st}const Ot=ji(x-D.heading),ee=dt(Ot/Rt(26,14.5,F),-j,j);N=dt(D.curvature+dt(ee-D.curvature,-vt,vt),-j,j),V=D.heading+(D.curvature+N)*.5*ze}const X=(D.heading+V)*.5,W=D.x+Math.sin(X)*ze,G=D.z-Math.cos(X)*ze,ct=this.tectonic.sampleFast(W,G),gt=ct.y,Mt=Math.cos(V),Nt=Math.sin(V),At=this.tectonic.sampleHeight(W-Mt*24,G-Nt*24),z=this.tectonic.sampleHeight(W+Mt*24,G+Nt*24),Qt=dt((At-z)/11,-1,1),at=Rt(D.cliffSide,Qt,.14),ft=this.tectonic.sampleHeight(W+Math.sin(V)*38,G-Math.cos(V)*38),et=this.tectonic.sampleHeight(W+Math.sin(V)*80,G-Math.cos(V)*80),Tt=ct.valleyFloorY+Rt(155,88,ct.uFactor)+ct.alpineGrassFactor*105,rt=qt(i-16,i,$),C=Rt(gt*.42+ft*.34+et*.18+Tt*.06+.4,gt+.4,rt*.7),T=dt((C-D.y)/56,-.078,.078),Z=dt(D.grade+dt(T-D.grade,-.0044,.0044),-.078,.078),lt=dt(D.y+Z*ze,90,1420),pt=lt-gt,Vt=$>10&&$<i-10?qt(7.2,13,pt):0,Ct=Rt(D.bridgeFactor,Vt,.28);o.push({s:K,x:W,y:lt,z:G,terrainY:gt,heading:V,curvature:N,grade:Z,cliffSide:at,bridgeFactor:Ct,tunnelFactor:0,portalDist:-999,uFactor:ct.uFactor})}const b=t.backLeadNodes+(t.branchSide==="root"?1:2),E=o.length-3;if(E-b>6){const $=new Float64Array(o.length),D=new Float64Array(o.length),K=new Float64Array(o.length);for(let L=0;L<2;L++){for(let F=b;F<=E;F++){const j=o[F-1],vt=o[F],N=o[F+1];$[F]=j.x*.2+vt.x*.6+N.x*.2,D[F]=j.y*.24+vt.y*.52+N.y*.24,K[F]=j.z*.2+vt.z*.6+N.z*.2}for(let F=b;F<=E;F++)o[F].x=$[F],o[F].y=D[F],o[F].z=K[F]}}for(let $=1;$<o.length-1;$++){const D=o[$-1],K=o[$],L=o[$+1],F=L.x-D.x,j=L.y-D.y,vt=L.z-D.z,N=Math.hypot(F,vt)||1;K.heading=Math.atan2(F,-vt),K.grade=dt(j/N,-.082,.082),K.terrainY=this.tectonic.sampleHeight(K.x,K.z);const V=$-t.backLeadNodes,X=V<10||V>i-10;K.bridgeFactor=X?0:qt(7.2,13,K.y-K.terrainY)}const w=o[o.length-1],_=o[o.length-2];w.heading=Math.atan2(w.x-_.x,-(w.z-_.z)),w.grade=dt((w.y-_.y)/(Math.hypot(w.x-_.x,w.z-_.z)||1),-.075,.075),w.terrainY=this.tectonic.sampleHeight(w.x,w.z),w.bridgeFactor=0;for(let $=1;$<o.length-1;$++){const D=o[$-1],K=o[$],L=o[$+1],F=ji(L.heading-D.heading),j=Math.hypot(L.x-D.x,L.z-D.z)||ze*2;K.curvature=dt(F/j,-.056,.056)}const S=t.backLeadNodes+22,P=o.length-26;let O=-1,B=0,q=-999;for(let $=S;$<=P;$++){const D=o[$],K=D.terrainY-D.y;if(K>=9.5&&$>q+36)O<0?(O=$,B=K):K>B&&(B=K);else if(O>=0){const L=$-1;if(L-O>=9&&B>=12.5){const j=o[O].s,vt=o[L].s,N=this.nextTunnelId++,V=mc[(N-1)%mc.length];r.push({id:N,edgeId:t.id,name:V,sEnter:j,sExit:vt,length:vt-j}),q=L;for(let X=Math.max(t.backLeadNodes+6,O-6);X<=Math.min(o.length-8,L+6);X++){const W=o[X];if(X>=O&&X<=L)W.tunnelFactor=1,W.bridgeFactor=0,W.portalDist=Math.min(W.s-j,vt-W.s);else if(W.tunnelFactor<.5){const ct=-Math.min(Math.abs(W.s-j),Math.abs(vt-W.s));ct>W.portalDist&&(W.portalDist=ct)}}}O=-1,B=0}}for(let $=0;$<2;$++)for(let D=t.backLeadNodes+2;D<o.length-2;D++)o[D].tunnelFactor>.5||(o[D].bridgeFactor=o[D-1].bridgeFactor*.25+o[D].bridgeFactor*.5+o[D+1].bridgeFactor*.25);const H=this.nextJunctionId++,Y={id:H,name:t.destinationName,x:w.x,y:w.y,z:w.z,inHeading:w.heading,corridorHeading:t.corridorHeading,grade:w.grade,altitudeMeters:ln+w.y,parentEdgeId:t.id,leftEdgeId:null,rightEdgeId:null,expanded:!1,depth:t.depth+1};return this.junctions.set(H,Y),new qg({id:t.id,route:t.route,destinationName:t.destinationName,startJunctionId:t.startJunctionId,endJunctionId:H,branchSide:t.branchSide,corridorHeading:t.corridorHeading,nodes:o,startOffsetNodes:t.backLeadNodes,tunnels:r})}getSegmentsForTileBounds(t,e,n,i,o=64){const r=[],a=t-o,c=e+o,l=n-o,u=i+o;for(const h of this.edges.values()){if(h.maxX<a||h.minX>c||h.maxZ<l||h.minZ>u)continue;const p=h.nodes;for(let f=0;f<p.length-1;f++){const g=p[f],v=p[f+1],m=Math.min(g.x,v.x);if(Math.max(g.x,v.x)<a||m>c)continue;const M=Math.min(g.z,v.z);if(Math.max(g.z,v.z)<l||M>u)continue;const y=(g.s+v.s)*.5;r.push({x0:g.x,y0:g.y,z0:g.z,x1:v.x,y1:v.y,z1:v.z,isBridge0:g.bridgeFactor,isBridge1:v.bridgeFactor,isTunnel0:g.tunnelFactor,isTunnel1:v.tunnelFactor,portalDist0:g.portalDist,portalDist1:v.portalDist,halfWidth:h.getHalfWidthAt(y)})}}return r}getTunnelPortalsForTileBounds(t,e,n,i,o=68){const r=[],a=t-o,c=e+o,l=n-o,u=i+o;for(const h of this.edges.values())if(h.tunnels.length!==0&&!(h.maxX<a||h.minX>c||h.maxZ<l||h.minZ>u))for(const p of h.tunnels){const f=h.sample(p.sEnter);if(f.position.x>=a&&f.position.x<=c&&f.position.z>=l&&f.position.z<=u){const v=Math.hypot(f.tangent.x,f.tangent.z)||1,m=f.tangent.x/v,d=f.tangent.z/v;r.push({x:f.position.x,y:f.position.y,z:f.position.z,dirX:m,dirZ:d,rightX:-d,rightZ:m,halfWidth:f.halfWidth,tunnelLength:p.length})}const g=h.sample(p.sExit);if(g.position.x>=a&&g.position.x<=c&&g.position.z>=l&&g.position.z<=u){const v=Math.hypot(g.tangent.x,g.tangent.z)||1,m=-g.tangent.x/v,d=-g.tangent.z/v;r.push({x:g.position.x,y:g.position.y,z:g.position.z,dirX:m,dirZ:d,rightX:-d,rightZ:m,halfWidth:g.halfWidth,tunnelLength:p.length})}}return r}findNavigationPlan(t,e){const n=this.edges.get(t),i=this.junctions.get(e);if(!n||!i)return null;if(n.endJunctionId===e)return{targetJunctionId:e,targetName:i.name,edgeIds:new Set([t]),turnsByJunction:new Map};const o=[{edgeId:t,parent:null,viaJunctionId:null,turn:null}],r=new Set([t]);for(;o.length>0;){const a=o.shift(),c=this.edges.get(a.edgeId);if(!c)continue;if(c.endJunctionId===e){const u=new Set,h=new Map;let p=a;for(;p;)u.add(p.edgeId),p.viaJunctionId!==null&&p.turn!==null&&h.set(p.viaJunctionId,p.turn),p=p.parent;return{targetJunctionId:e,targetName:i.name,edgeIds:u,turnsByJunction:h}}const l=this.junctions.get(c.endJunctionId);!l||!l.expanded||(l.leftEdgeId!==null&&!r.has(l.leftEdgeId)&&(r.add(l.leftEdgeId),o.push({edgeId:l.leftEdgeId,parent:a,viaJunctionId:l.id,turn:"left"})),l.rightEdgeId!==null&&!r.has(l.rightEdgeId)&&(r.add(l.rightEdgeId),o.push({edgeId:l.rightEdgeId,parent:a,viaJunctionId:l.id,turn:"right"})))}return null}getUpcomingFork(t,e,n,i=240){const o=this.getEdge(t),r=o.length-e;if(r<-5||r>i)return null;const a=this.junctions.get(o.endJunctionId);if(!a||(a.expanded||this.expandJunction(a.id),a.leftEdgeId===null||a.rightEdgeId===null))return null;const c=this.edges.get(a.leftEdgeId),l=this.edges.get(a.rightEdgeId);return{junctionId:a.id,junctionName:a.name,distanceMeters:Math.max(0,r),leftEdgeId:c.id,leftRouteCode:c.route.code,leftDestName:c.destinationName,rightEdgeId:l.id,rightRouteCode:l.route.code,rightDestName:l.destinationName,selectedBranch:n}}sampleAhead(t,e,n,i,o){let r=this.getEdge(t),a=e+n,c=0;for(;a>r.length&&c<3;){const l=this.junctions.get(r.endJunctionId);if(!l)break;l.expanded||this.expandJunction(l.id);const u=i==="left"?l.leftEdgeId:l.rightEdgeId;if(u===null)break;a-=r.length,r=this.getEdge(u),c++}return r.sample(a,o)}getUpcomingCurve(t,e,n,i=240,o=20){const r=this.sample(t,e),a=Math.cos(r.heading),c=Math.sin(r.heading),l=[],u=this.sample(t,e);for(let h=0;h<o;h++){const p=h/(o-1)*i;this.sampleAhead(t,e,p,n,u);const f=u.position.x-r.position.x,g=u.position.z-r.position.z,v=f*a+g*c,m=f*c-g*a;l.push({x:dt(v/115,-1,1),y:dt(m/i,0,1)})}return l}}function Ro(s,t,e,n,i,o,r){return .5*(2*t+(-s+e)*i+(2*s-5*t+4*e-n)*o+(-s+3*t-3*e+n)*r)}function zr(s,t,e,n,i,o){return .5*(-s+e+2*(2*s-5*t+4*e-n)*i+3*(-s+3*t-3*e+n)*o)}const vc={coupe:{maxSpeedMs:138/3.6,accel:10.2,brakeDecel:20,drag:.0042,steerRate:2.1,maxBodyRoll:.068,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02,halfLength:2.3},moto:{maxSpeedMs:146/3.6,accel:12,brakeDecel:21,drag:.0038,steerRate:2.5,maxBodyRoll:.45,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62,halfLength:1.2},coach:{maxSpeedMs:104/3.6,accel:6.2,brakeDecel:14.5,drag:.0052,steerRate:1.58,maxBodyRoll:.088,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28,halfLength:4.8}};class Yg{state;spec;speedHistory=[];manualSteerHold=0;overtakingActive=!1;overtakeTargetId=-1;grazeCooldown=0;constructor(t,e){this.spec=vc[e];const n=t.sample(t.rootEdgeId,0);this.state={edgeId:t.rootEdgeId,roadS:0,selectedBranch:Math.random()<.5?"left":"right",lateralOffset:Wn,headingOffset:0,speedMs:62/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new I,quaternion:new In,forward:new I(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:62,throttleApplied:.35,brakingApplied:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=vc[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs)}teleportTo(t,e,n){const i=t.getEdge(e);this.state.edgeId=i.id,this.state.roadS=dt(n,i.minS,Math.max(0,i.length-12)),this.state.lateralOffset=Wn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.speedMs=Math.max(this.state.speedMs,52/3.6),this.overtakingActive=!1,this.overtakeTargetId=-1,this.syncWorldPose(t)}resetToRoad(t,e=!1){this.state.lateralOffset=Wn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.overtakingActive=!1,this.overtakeTargetId=-1,e?(this.state.edgeId=t.rootEdgeId,this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=62/3.6,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,36/3.6),this.syncWorldPose(t)}update(t,e,n,i,o,r,a){const c=Math.min(t,.05),l=this.state,u=this.spec;let h=!1,p=null,f=!1,g=!1;this.grazeCooldown=Math.max(0,this.grazeCooldown-c);const v=e.getEdge(l.edgeId),m=v.endJunctionId,d=v.length-l.roadS;if(r){const X=r.turnsByJunction.get(m);X&&(l.selectedBranch=X)}i&&Math.abs(n.steer)>.15?(this.manualSteerHold+=c,this.manualSteerHold>.14&&(h=!0,i=!1,this.manualSteerHold=0,this.overtakingActive=!1)):this.manualSteerHold=0;const M=v.sample(l.roadS);let x=0,y=n.throttle,A=n.brake;if(i){const X=e.sampleAhead(l.edgeId,l.roadS,14,l.selectedBranch),W=e.sampleAhead(l.edgeId,l.roadS,30,l.selectedBranch),G=e.sampleAhead(l.edgeId,l.roadS,62,l.selectedBranch),ct=Math.max(Math.abs(M.curvature),Math.abs(X.curvature),Math.abs(W.curvature),Math.abs(G.curvature)*.85),gt=dt(128/(1+ct*48),30,u.maxSpeedMs*3.6);let Mt=Math.min(o,gt,u.maxSpeedMs*3.6)/3.6,Nt=Wn+dt(W.curvature*10,-.24,.24);const At=a?a.findLeadVehicle(l.edgeId,l.roadS,54):null;if(this.overtakingActive){const rt=a&&ct<.018&&d>100&&M.tunnelFactor<.1&&a.isLeftLaneClearForOvertake(l.edgeId,l.roadS,16,130);let C=!1;if(a){for(const T of a.getAgents())if(T.id===this.overtakeTargetId&&T.edgeId===l.edgeId){l.roadS<T.roadS+T.halfLength+12&&(C=!0);break}}!rt||!C?(this.overtakingActive=!1,this.overtakeTargetId=-1):Nt=-Wn*.92}else if(At&&At.gapMeters<48)if(a&&At.gapMeters<34&&At.agent.speedMs<Mt-2.2&&ct<.012&&d>180&&M.tunnelFactor<.1&&a.isLeftLaneClearForOvertake(l.edgeId,l.roadS,24,165))this.overtakingActive=!0,this.overtakeTargetId=At.agent.id,Nt=-Wn*.92;else{const C=u.halfLength+16;if(At.gapMeters<C)Mt=Math.min(Mt,Math.max(0,At.agent.speedMs-3.5));else{const T=dt((At.gapMeters-C)/28,0,1);Mt=Math.min(Mt,Rt(At.agent.speedMs,Mt,T))}}const z=!this.overtakingActive&&d<55?(l.selectedBranch==="left"?-1.45:.65)*(1-d/55):0,at=Nt+z-l.lateralOffset,et=dt(at*.11,-.32,.32)-l.headingOffset,Tt=(M.curvature*.65+X.curvature*.35)*21;if(x=dt(et*2.2+Tt,-1,1),n.throttle>.05)y=n.throttle,A=0;else if(n.brake>.05)y=0,A=n.brake;else{const rt=Mt-l.speedMs;rt>.35?(y=dt(rt*.26,0,.85),A=0):rt<-.5?(y=0,A=dt(-rt*.18,0,.72)):(y=.08,A=0)}}else x=n.steer;const b=1-Math.exp(-9*c);l.steerAngle=Rt(l.steerAngle,x,b);const E=l.speedMs,w=dt(l.speedMs/u.maxSpeedMs,0,1),_=y*u.accel*(1-.55*w*w),S=-9.81*M.grade*.45,P=-u.drag*l.speedMs*Math.abs(l.speedMs)-.14*Math.sign(l.speedMs),O=A*u.brakeDecel+(n.handbrake?14:0);let B=_+S+P;l.speedMs>.05?(B-=O,l.speedMs=Math.max(0,l.speedMs+B*c)):A>.2&&!i?l.speedMs=dt(l.speedMs-A*4.5*c,-7,u.maxSpeedMs):l.speedMs=Math.max(0,l.speedMs+Math.max(0,_)*c),l.speedMs=dt(l.speedMs,-7,u.maxSpeedMs);const q=Math.abs(l.speedMs),H=dt(q/7,0,1)*(1-.44*w),Y=l.steerAngle*u.steerRate*H*Math.sign(l.speedMs||1),$=l.speedMs*Math.cos(l.headingOffset)*c,D=l.speedMs*Math.sin(l.headingOffset)*c;if(l.roadS+=$,l.lateralOffset+=D,l.headingOffset+=(Y-M.curvature*l.speedMs)*c,l.headingOffset=dt(l.headingOffset,-.82,.82),!i&&Math.abs(n.steer)<.05&&q>4&&(l.headingOffset*=Math.exp(-.65*c)),l.roadS>=v.length){const X=e.getJunction(v.endJunctionId);if(X){X.expanded||e.expandJunction(X.id),r&&r.targetJunctionId===X.id&&(f=!0);let W=l.selectedBranch;i||(W=l.lateralOffset+l.headingOffset*6.5<.15?"left":"right");const G=W==="left"?X.leftEdgeId:X.rightEdgeId;if(G!==null){const ct=l.roadS-v.length;l.edgeId=G,l.roadS=ct,this.overtakingActive=!1,this.overtakeTargetId=-1,l.selectedBranch=Math.random()<.5?"left":"right",l.lateralOffset=dt(l.lateralOffset,-2.5,2.5),p=e.getEdge(G)}else l.roadS=v.length}}else if(l.roadS<v.minS)if(v.startJunctionId!==null){const X=e.getJunction(v.startJunctionId);if(X&&X.parentEdgeId!==null){const W=e.getEdge(X.parentEdgeId);l.edgeId=W.id,l.roadS=Math.max(W.minS,W.length+(l.roadS-v.minS))}else l.roadS=v.minS}else l.roadS=v.minS;const L=e.sample(l.edgeId,l.roadS).halfWidth-u.halfWidth+.25;if(l.lateralOffset>L?(l.lateralOffset=L,l.headingOffset>0&&(l.headingOffset*=.25),l.speedMs*=Math.max(.86,1-.55*c)):l.lateralOffset<-L&&(l.lateralOffset=-L,l.headingOffset<0&&(l.headingOffset*=.25),l.speedMs*=Math.max(.86,1-.55*c)),this.syncWorldPose(e),a&&this.grazeCooldown<=0){const X=a.checkPlayerGraze(l.position,l.roadSample.right,u.halfWidth,u.halfLength);X&&X.hit&&(g=!0,this.grazeCooldown=.65,l.lateralOffset=dt(l.lateralOffset+X.pushLatSign*.95,-L,L),l.headingOffset=dt(l.headingOffset+X.pushLatSign*.08,-.5,.5),l.speedMs=X.sameDir?Math.min(l.speedMs*.72,X.otherSpeedMs):Math.max(4,l.speedMs*.58),this.syncWorldPose(e))}const F=(l.speedMs-E)/c,j=l.speedMs*Y,vt=dt(F*.0048,-.045,.045),N=u.isLeaningMoto?dt(-j*.046,-u.maxBodyRoll,u.maxBodyRoll):dt(j*.011,-u.maxBodyRoll,u.maxBodyRoll),V=1-Math.exp(-7.2*c);for(l.bodyPitch=Rt(l.bodyPitch,vt,V),l.bodyRoll=Rt(l.bodyRoll,N,V),l.wheelSpin+=l.speedMs/u.wheelRadius*c,l.odometerMeters+=Math.abs($),l.throttleApplied=y,l.brakingApplied=A>.12||n.handbrake,this.speedHistory.push({s:l.odometerMeters,speedMs:l.speedMs});this.speedHistory.length>2&&l.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let X=0;const W=Math.max(1,Math.floor(this.speedHistory.length/40));let G=0;for(let ct=0;ct<this.speedHistory.length;ct+=W)X+=this.speedHistory[ct].speedMs,G++;l.avg5kmKmh=X/Math.max(1,G)*3.6}return{disengagedAutosteer:h,enteredEdge:p,arrivedAtTarget:f,collidedWithTraffic:g}}syncWorldPose(t){const e=this.state,n=t.sample(e.edgeId,e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=n.heading+e.headingOffset,o=Math.atan(n.grade),r=new mn(o,-i,n.bankAngle,"YXZ");e.quaternion.setFromEuler(r),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}function $g(){const s={uTime:{value:0},uZenith:{value:new k("#1f5fc2")},uMidSky:{value:new k("#64a2e3")},uHorizon:{value:new k("#bedaf0")},uSunDir:{value:new I(.3,.5,-.8)},uSunColor:{value:new k("#fff5df")},uCloudTint:{value:new k("#ffffff")},uCloudCover:{value:.45},uRainFactor:{value:0},uFogFactor:{value:0},uStarOpacity:{value:0}};return{material:new en({side:tn,depthWrite:!1,fog:!1,uniforms:s,vertexShader:`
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

      ${Ln}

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

        // 1. High-altitude wispy alpine clouds (sunlit coral-gold at dawn/sunset, crisp white cumulus at noon!)
        if (elev > 0.01) {
          vec2 cloudUv = dir.xz / (elev + 0.16) * 0.68 + vec2(uTime * 0.006, uTime * 0.003);
          float c1 = wFbm(cloudUv * 1.4);
          float c2 = wFbm3(cloudUv * 3.1 - vec2(uTime * 0.008, 0.0));
          float cloudVal = c1 * 0.68 + c2 * 0.32;
          float cloudMask = smoothstep(0.56 - uCloudCover * 0.34, 0.84, cloudVal);
          float horizonFade = smoothstep(0.01, 0.15, elev) * (1.0 - smoothstep(0.75, 0.98, elev) * 0.28);
          vec3 litCloud = mix(uCloudTint * 0.76, uCloudTint * 1.14 + uSunColor * 0.24 * pow(sunDot, 3.0), cloudVal);
          col = mix(col, litCloud, cloudMask * horizonFade * (0.48 + uCloudCover * 0.44));
        }

        // 2. Heavy Taiwanese High-Mountain Humid Rain & Cloud-Forest Stratus Deck (Photos 2, 3, 4!)
        if (overcast > 0.02) {
          vec2 stormUv = dir.xz / (max(elev, 0.03) + 0.24) * 0.55 + vec2(uTime * 0.014, -uTime * 0.009);
          float lowDeck = wFbm(stormUv * 1.8);
          float billow = wFbm3(stormUv * 3.8 + vec2(-uTime * 0.018, uTime * 0.012));
          float deckVal = lowDeck * 0.65 + billow * 0.35;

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
    `}),uniforms:s}}const Pa={dawn:6.15,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},fi=[{hour:0,zenith:new k("#04070f"),midSky:new k("#0b1322"),horizon:new k("#182334"),sunColor:new k("#8eb0d8"),fogColor:new k("#101926"),cloudTop:new k("#303d52"),cloudShadow:new k("#131b28"),hemiSky:new k("#2a3e5e"),hemiGround:new k("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new k("#263245")},{hour:5.1,zenith:new k("#111d36"),midSky:new k("#2c3c5c"),horizon:new k("#9c6b64"),sunColor:new k("#ffaa70"),fogColor:new k("#4a4c62"),cloudTop:new k("#b58d82"),cloudShadow:new k("#363e54"),hemiSky:new k("#5a6a8c"),hemiGround:new k("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new k("#d89c7f")},{hour:6.15,zenith:new k("#285082"),midSky:new k("#6f91b4"),horizon:new k("#f4ae70"),sunColor:new k("#ffc47d"),fogColor:new k("#d4ab88"),cloudTop:new k("#ffdfc0"),cloudShadow:new k("#7484a3"),hemiSky:new k("#b4c8e2"),hemiGround:new k("#545b3e"),sunIntensity:2.75,hemiIntensity:1.06,exposure:1.06,sunElevationDeg:11.5,sunAzimuthDeg:68,starOpacity:0,skyCloudTint:new k("#ffd0a2")},{hour:9.2,zenith:new k("#2360b6"),midSky:new k("#6da4dc"),horizon:new k("#c2ddf0"),sunColor:new k("#fff4df"),fogColor:new k("#a8c9e0"),cloudTop:new k("#fafaf7"),cloudShadow:new k("#869fb8"),hemiSky:new k("#99c2ea"),hemiGround:new k("#4a5736"),sunIntensity:2.85,hemiIntensity:1,exposure:1.02,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new k("#ffffff")},{hour:12.6,zenith:new k("#1d5cc0"),midSky:new k("#62a0e0"),horizon:new k("#bedaf0"),sunColor:new k("#fff9ee"),fogColor:new k("#a4c6e0"),cloudTop:new k("#fcfcfa"),cloudShadow:new k("#88a0b8"),hemiSky:new k("#9bc5ee"),hemiGround:new k("#505e3a"),sunIntensity:3.1,hemiIntensity:1.06,exposure:1,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new k("#ffffff")},{hour:17.85,zenith:new k("#2d3a60"),midSky:new k("#8a5f68"),horizon:new k("#f29263"),sunColor:new k("#ff9d5c"),fogColor:new k("#c9886e"),cloudTop:new k("#ffc49a"),cloudShadow:new k("#56516b"),hemiSky:new k("#d89c88"),hemiGround:new k("#62523d"),sunIntensity:2.6,hemiIntensity:1.15,exposure:1.06,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new k("#ffad84")},{hour:18.65,zenith:new k("#232542"),midSky:new k("#4c476b"),horizon:new k("#8c718c"),sunColor:new k("#b69cc8"),fogColor:new k("#5a5272"),cloudTop:new k("#887c9b"),cloudShadow:new k("#322f4a"),hemiSky:new k("#6a628a"),hemiGround:new k("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new k("#997f9c")},{hour:22.5,zenith:new k("#050812"),midSky:new k("#0c1424"),horizon:new k("#192536"),sunColor:new k("#90b2da"),fogColor:new k("#111a28"),cloudTop:new k("#324056"),cloudShadow:new k("#141c29"),hemiSky:new k("#2d4264"),hemiGround:new k("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new k("#283549")},{hour:24,zenith:new k("#04070f"),midSky:new k("#0b1322"),horizon:new k("#182334"),sunColor:new k("#8eb0d8"),fogColor:new k("#101926"),cloudTop:new k("#303d52"),cloudShadow:new k("#131b28"),hemiSky:new k("#2a3e5e"),hemiGround:new k("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new k("#263245")}];class Zg{skyMesh;sunLight;hemiLight;fog;skyMaterial;skyUniforms;out={sunDir:new I(.4,.6,-.6),sunColor:new k("#fff4df"),skyColor:new k("#9bc5ee"),groundBounceColor:new k("#425236"),cloudTopColor:new k,cloudShadowColor:new k,horizonFogColor:new k,fogDensity:55e-5,mistBaseY:420,mistBandStrength:.45,cloudBandIntensity:.65,nightFactor:0,fogFactor:0,rainFactor:0,autoHeadlightsNeeded:!1};curFogWeight=0;curRainWeight=0;curCloudSeaWeight=1;cZenith=new k;cMid=new k;cHorizon=new k;cSun=new k;cFog=new k;cSkyCloud=new k;cHemiSky=new k;cHemiGround=new k;cTaiwanRainSky=new k("#5c717f");cTaiwanRainMist=new k("#8ea5b2");cTaiwanFogMist=new k("#a8bcc6");cNightFog=new k("#131d2b");constructor(t,e){const n=new Ei(9500,44,26),{material:i,uniforms:o}=$g();this.skyMaterial=i,this.skyUniforms=o,this.skyMesh=new ut(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new Zd(16774623,2.8),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=280;const r=66;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-5e-4,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new Wd(10208750,5069371,.95),t.add(this.hemiLight),this.fog=new Ga(11127523,55e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,o,r){const a=(n%24+24)%24;let c=fi[0],l=fi[1];for(let H=0;H<fi.length-1;H++)if(a>=fi[H].hour&&a<=fi[H+1].hour){c=fi[H],l=fi[H+1];break}const u=Math.max(.001,l.hour-c.hour),h=qt(0,1,(a-c.hour)/u),p=1-Math.exp(-2.2*Math.min(t,.1));this.curFogWeight=Rt(this.curFogWeight,i==="fog"?1:0,p),this.curRainWeight=Rt(this.curRainWeight,i==="rain"?1:0,p),this.curCloudSeaWeight=Rt(this.curCloudSeaWeight,i==="cloudsea"?1:0,p),this.cZenith.copy(c.zenith).lerp(l.zenith,h),this.cMid.copy(c.midSky).lerp(l.midSky,h),this.cHorizon.copy(c.horizon).lerp(l.horizon,h),this.cSun.copy(c.sunColor).lerp(l.sunColor,h),this.cFog.copy(c.fogColor).lerp(l.fogColor,h),this.cSkyCloud.copy(c.skyCloudTint).lerp(l.skyCloudTint,h),this.cHemiSky.copy(c.hemiSky).lerp(l.hemiSky,h),this.cHemiGround.copy(c.hemiGround).lerp(l.hemiGround,h),this.out.cloudTopColor.copy(c.cloudTop).lerp(l.cloudTop,h),this.out.cloudShadowColor.copy(c.cloudShadow).lerp(l.cloudShadow,h);const f=Fs.degToRad(Rt(c.sunElevationDeg,l.sunElevationDeg,h)),g=Fs.degToRad(Rt(c.sunAzimuthDeg,l.sunAzimuthDeg,h)),v=Rt(c.starOpacity,l.starOpacity,h),m=dt(qt(8,-8,Fs.radToDeg(f)),0,1),d=this.curRainWeight,M=this.curFogWeight,x=dt(M*.8+d*.92,0,.96),y=this.cTaiwanRainSky.clone().lerp(this.cNightFog,m*.88),A=this.cTaiwanRainMist.clone().lerp(this.cNightFog,m*.88),b=this.cTaiwanFogMist.clone().lerp(this.cNightFog,m*.88),E=A.clone().lerp(b,M/Math.max(.001,M+d));this.cZenith.lerp(y,x*.86),this.cMid.lerp(E,x*.78),this.cHorizon.lerp(E,x*.86),this.cFog.lerp(E,x*.88),this.cHemiSky.lerp(E,x*.72),this.out.cloudTopColor.lerp(E.clone().multiplyScalar(1.08),x*.68),this.out.cloudShadowColor.lerp(y.clone().multiplyScalar(.84),x*.72);const w=f>-.05?Math.max(.08,f):.62;this.out.sunDir.set(Math.sin(g)*Math.cos(w),Math.sin(w),-Math.cos(g)*Math.cos(w)).normalize(),this.skyMesh.position.copy(o);const _=this.skyUniforms;_.uTime.value=e,_.uZenith.value.copy(this.cZenith),_.uMidSky.value.copy(this.cMid),_.uHorizon.value.copy(this.cHorizon),_.uSunDir.value.set(Math.sin(g)*Math.cos(f),Math.sin(f),-Math.cos(g)*Math.cos(f)),_.uSunColor.value.copy(this.cSun),_.uCloudTint.value.copy(this.cSkyCloud),_.uCloudCover.value=dt(.32+this.curCloudSeaWeight*.28+M*.55+d*.65,.22,.98),_.uRainFactor.value=d,_.uFogFactor.value=M,_.uStarOpacity.value=v*(1-x*.9);const S=1-d*.68-M*.58;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=Rt(c.sunIntensity,l.sunIntensity,h)*Math.max(.22,S),this.sunLight.position.copy(o).addScaledVector(this.out.sunDir,120),this.sunLight.target.position.copy(o),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=Rt(c.hemiIntensity,l.hemiIntensity,h)*(1+d*.08-M*.06);const P=24e-5+this.curCloudSeaWeight*22e-5+d*.00285+M*.00615+m*38e-5;this.fog.color.copy(this.cFog),this.fog.density=P;const O=o.y-Rt(220,-45,dt(d*.92+M*1.05,0,1))-this.curCloudSeaWeight*65,B=dt(.18+this.curCloudSeaWeight*.48+d*.96+M*.98,.15,1),q=dt(.24+this.curCloudSeaWeight*.72+d*.88+M*.76,.15,1);return r.toneMappingExposure=Rt(c.exposure,l.exposure,h)*(1-d*.06),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.groundBounceColor.copy(this.cHemiGround),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=P,this.out.mistBaseY=O,this.out.mistBandStrength=B,this.out.cloudBandIntensity=q,this.out.nightFactor=m,this.out.fogFactor=M,this.out.rainFactor=d,this.out.autoHeadlightsNeeded=m>.34||M>.38||d>.36,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function Jg(s){const t=[],e=new Map,n=new Map,i=new Map,o=new Map,r=new Map,a=(X,W=!0,G=!1)=>(X.colorSpace=W?Xe:Rn,X.anisotropy=Math.min(16,s),G&&(X.wrapS=Mi,X.wrapT=Mi),X.needsUpdate=!0,t.push(X),X),{roadColor:c,roadRoughness:l,roadBump:u}=Kg(a),h=jg(a),p=iv(a),f=sv(a),g=tv(a),v=nv(a),m=xc(a,1),d=xc(a,-1),M=rv(a),x=cv(a),y=dv(a),A=hv(a),b=uv(a),E=fv(a),w=pv(a),_=mv(a),S=gv(a),P=new Vd,O="/mountain/",B=(X,W)=>{const G=P.load(`${O}assets/textures/${X}`);return G.colorSpace=W?Xe:Rn,G.wrapS=Mi,G.wrapT=Mi,G.anisotropy=Math.min(16,s),G.generateMipmaps=!0,G.minFilter=ni,G.magFilter=wn,t.push(G),G},q=X=>({diff:B(`${X}_diff.jpg`,!0),nor:B(`${X}_nor.jpg`,!1),rough:B(`${X}_rough.jpg`,!1)}),H=q("cliff_rock"),Y=q("forest_moss"),$=q("alpine_grass"),D=q("cypress_bark"),K=q("asphalt"),L=q("concrete_moss");return{roadColor:c,roadRoughness:l,roadBump:u,roadStencil14A:h,terrainDetail:p,retainingWall:f,tunnelLiner:g,tunnelClearanceSign:v,chevronRight:m,chevronLeft:d,goreChevron:M,cloudPuff:x,mistWispAlpha:y,lightGlow:A,headlightBeam:b,firBoughAlpha:E,broadleafCanopyAlpha:w,fernFrondAlpha:_,miscanthusPlumeAlpha:S,pbrCliffRock:H,pbrForestMoss:Y,pbrAlpineGrass:$,pbrCypressBark:D,pbrAsphalt:K,pbrConcreteMoss:L,getKmSignTexture:(X,W="台14甲")=>{const G=`${W}:${X}`,ct=e.get(G);if(ct)return ct;const gt=ov(a,X,W);return e.set(G,gt),gt},getAltitudeSignTexture:X=>{const W=n.get(X);if(W)return W;const G=lv(a,X);return n.set(X,G),G},getBridgePlaqueTexture:X=>{const W=i.get(X);if(W)return W;const G=Qg(a,X);return i.set(X,G),G},getTunnelPlaqueTexture:(X,W)=>{const G=`${X}:${Math.round(W)}`,ct=o.get(G);if(ct)return ct;const gt=ev(a,X,Math.round(W));return o.set(G,gt),gt},getForkGantryTexture:(X,W,G,ct,gt)=>{const Mt=`${X}|${W}|${G}|${ct}|${gt}`,Nt=r.get(Mt);if(Nt)return Nt;const At=av(a,X,W,G,ct,gt);return r.set(Mt,At),At},dispose:()=>{for(const X of t)X.dispose()}}}function Kg(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=512;const r=o.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const c=a.getContext("2d");i.fillStyle="#5c6167",i.fillRect(0,0,512,512),r.fillStyle="#c8c8c8",r.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);const l=i.createLinearGradient(0,0,26,0);l.addColorStop(0,"rgba(98, 92, 82, 0.55)"),l.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=l,i.fillRect(0,0,26,512);const u=i.createLinearGradient(512,0,486,0);u.addColorStop(0,"rgba(98, 92, 82, 0.55)"),u.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=u,i.fillRect(486,0,26,512);const h=d=>{const M=i.createLinearGradient(d-42,0,d+42,0);M.addColorStop(0,"rgba(20, 22, 26, 0)"),M.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),M.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=M,i.fillRect(d-42,0,84,512);const x=r.createLinearGradient(d-38,0,d+38,0);x.addColorStop(0,"rgba(155, 155, 155, 0)"),x.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),x.addColorStop(1,"rgba(155, 155, 155, 0)"),r.fillStyle=x,r.fillRect(d-38,0,76,512)};h(512*.22),h(512*.36),h(512*.64),h(512*.78);let p=1337;const f=()=>(p=p*1664525+1013904223>>>0,p/4294967296),g=i.getImageData(0,0,512,512),v=c.getImageData(0,0,512,512),m=r.getImageData(0,0,512,512);for(let d=0;d<g.data.length;d+=4){const M=(f()-.5)*28,x=(f()-.5)*14;g.data[d]=Math.min(255,Math.max(0,g.data[d]+M)),g.data[d+1]=Math.min(255,Math.max(0,g.data[d+1]+M)),g.data[d+2]=Math.min(255,Math.max(0,g.data[d+2]+M));const y=Math.min(255,Math.max(0,128+M*2.1+x));v.data[d]=y,v.data[d+1]=y,v.data[d+2]=y;const A=Math.min(255,Math.max(95,m.data[d]+M*.9));m.data[d]=A,m.data[d+1]=A,m.data[d+2]=A}i.putImageData(g,0,0),c.putImageData(v,0,0),r.putImageData(m,0,0),i.fillStyle="rgba(218, 92, 68, 0.88)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let d=0;d<6;d++){i.beginPath();let M=f()*512,x=f()*512;i.moveTo(M,x);for(let y=0;y<5;y++)M+=(f()-.5)*48,x+=f()*32,i.lineTo(M,x);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let d=0;d<240;d++){const M=f()<.5?245+f()*22:f()<.5?24+f()*8:480+f()*8,x=f()*512;i.fillRect(M,x,1+f()*2,1+f()*3)}return r.fillStyle="rgba(130, 130, 130, 0.6)",r.fillRect(24,0,8,512),r.fillRect(480,0,8,512),r.fillRect(512*.5-11,0,7,512),r.fillRect(512*.5+4,0,7,512),{roadColor:s(new be(n),!0,!0),roadRoughness:s(new be(o),!1,!0),roadBump:s(new be(a),!1,!0)}}function jg(s){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let o=0;o<n.length;o++)e.save(),e.translate(128,i[o]),e.scale(1,1.48),e.font=n[o]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[o],0,0),e.fillText(n[o],0,0),e.restore();return e.restore(),s(new be(t),!0,!1)}function Qg(s,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),s(new be(e),!0,!1)}function tv(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const o=i.createLinearGradient(0,0,0,512);o.addColorStop(0,"rgba(20, 22, 24, 0)"),o.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),o.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=o,i.fillRect(0,0,512,512);let r=9187;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let l=0;l<160;l++){const u=a()*512,h=a()*512,p=8+a()*26;i.fillStyle=l%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(u,h,p,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let l=0;l<512;l+=128)i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke();const c=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,c),i.fillRect(0,512-c,512,c),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let l=0;l<512;l+=32)i.beginPath(),i.moveTo(l,0),i.lineTo(l,c),i.moveTo(l,512-c),i.lineTo(l,512),i.stroke();for(let l=26;l<c;l+=26)i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.moveTo(0,512-l),i.lineTo(512,512-l),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,c-7,512,7),i.fillRect(0,512-c,512,7),s(new be(n),!0,!0)}function ev(s,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),s(new be(n),!0,!1)}function nv(s){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),s(new be(t),!0,!1)}function iv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let o=4201;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<256;c++)for(let l=0;l<256;l++){const u=(c*256+l)*4,h=Math.sin(c/256*Math.PI*16+Math.sin(l/256*Math.PI*4)*1.4)*20,p=(r()-.5)*44,f=Math.min(255,Math.max(0,128+h+p));i.data[u]=f,i.data[u+1]=f,i.data[u+2]=f,i.data[u+3]=255}n.putImageData(i,0,0);const a=s(new be(e),!1,!0);return a.repeat.set(8,8),a}function sv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let o=0;o<42;o++){const r=o*59%256,a=o*83%256,c=18+o%24;n.fillStyle=o%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(r,a,c,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[o,r]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(o,r,5.5,0,Math.PI*2),n.fill();const i=s(new be(e),!0,!0);return i.repeat.set(2,1),i}function xc(s,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),s(new be(e),!0,!1)}function ov(s,t,e="台14甲"){const n=document.createElement("canvas");n.width=256,n.height=384;const i=n.getContext("2d");i.fillStyle="#eef1ee",i.fillRect(0,0,256,384),i.strokeStyle="#1d6b45",i.lineWidth=14,i.strokeRect(10,10,236,364);const o=e.startsWith("投");i.fillStyle=o?"#2a7b4f":"#1b5da3",i.beginPath(),i.moveTo(56,44),i.lineTo(200,44),i.lineTo(212,74),i.quadraticCurveTo(212,165,128,196),i.quadraticCurveTo(44,165,44,74),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=5,i.stroke();const r=e.slice(0,1),a=e.slice(1).replace("線","");return i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 32px "Noto Sans TC", sans-serif',i.fillText(r,128,86),i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(a,128,142),i.fillStyle="#1a2024",i.font='700 78px "Barlow Semi Condensed", sans-serif',i.fillText(`${t}K`,128,286),i.fillStyle="#4e5b61",i.font='600 24px "Noto Sans TC", sans-serif',i.fillText("中央山脈公路",128,342),s(new be(n),!0,!1)}function rv(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#f2b818",e.fillRect(0,0,256,256),e.strokeStyle="#181a1c",e.lineWidth=10,e.strokeRect(8,8,240,240),e.fillStyle="#16181a";for(let n=32;n<240;n+=64)e.beginPath(),e.moveTo(128,n),e.lineTo(232,n+54),e.lineTo(232,n+82),e.lineTo(128,n+28),e.lineTo(24,n+82),e.lineTo(24,n+54),e.closePath(),e.fill();return s(new be(t),!0,!1)}function av(s,t,e,n,i,o){const c=document.createElement("canvas");c.width=1024,c.height=288;const l=c.getContext("2d");l.fillStyle="#146441",l.fillRect(0,0,1024,288),l.strokeStyle="#f2f6f3",l.lineWidth=10,l.strokeRect(10,10,1004,268),l.fillStyle="rgba(255, 255, 255, 0.42)",l.fillRect(1024*.5-2,74,4,190),l.fillStyle="rgba(10, 38, 24, 0.48)",l.fillRect(15,15,994,56),l.fillStyle="#f7d874",l.textAlign="center",l.textBaseline="middle",l.font='700 32px "Noto Sans TC", sans-serif',l.fillText(`前方岔路 · ${t}`,1024*.5,44);const u=(h,p,f,g)=>{l.fillStyle=f.startsWith("投")?"#26784b":"#1b5da3",l.strokeStyle="#ffffff",l.lineWidth=4,l.beginPath(),l.roundRect(h-196,102,136,62,14),l.fill(),l.stroke(),l.fillStyle="#ffffff",l.textAlign="center",l.textBaseline="middle",l.font='700 34px "Noto Sans TC", sans-serif',l.fillText(f,h-128,135),l.textAlign="left",l.font='700 52px "Noto Sans TC", sans-serif',l.fillText(g,h-42,136),l.fillStyle="#ffffff",l.textAlign="center",l.font='700 56px "Noto Sans TC", sans-serif',l.fillText(p,h,224)};return u(1024*.25,"↖ 左線",e,n),u(1024*.75,"右線 ↗",i,o),s(new be(c),!0,!1)}function lv(s,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),s(new be(e),!0,!1)}function cv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const o of i){const r=n.createRadialGradient(o.x,o.y,o.r*.1,o.x,o.y,o.r);r.addColorStop(0,`rgba(255, 255, 255, ${o.a})`),r.addColorStop(.55,`rgba(250, 252, 255, ${o.a*.55})`),r.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}return s(new be(e),!0,!1)}function hv(s){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),s(new be(e),!0,!1)}function uv(s){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),o=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return o.addColorStop(0,"rgba(255, 248, 228, 0.95)"),o.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),o.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),o.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=o,i.fillRect(0,0,256,512),i.restore(),s(new be(n),!0,!1)}function dv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);let i=8821;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let r=0;r<22;r++){const a=o()*Math.PI*2,c=o()*58,l=128+Math.cos(a)*c*1.25,u=128+Math.sin(a)*c*.68,h=34+o()*56,p=.09+o()*.14,f=n.createRadialGradient(l,u,h*.08,l,u,h);f.addColorStop(0,`rgba(242, 248, 252, ${p})`),f.addColorStop(.5,`rgba(226, 236, 244, ${p*.48})`),f.addColorStop(1,"rgba(220, 232, 240, 0)"),n.fillStyle=f,n.fillRect(0,0,256,256)}return s(new be(e),!0,!1)}function fv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=4201;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296),r=(c,l,u,h,p,f)=>{n.strokeStyle="#3b2f24",n.lineWidth=Math.max(2,p*.16),n.lineCap="round",n.beginPath(),n.moveTo(c,l),n.lineTo(u,h),n.stroke();const g=u-c,v=h-l,m=Math.atan2(v,g);for(let d=0;d<f;d++){const M=d/Math.max(1,f-1),x=c+g*M,y=l+v*M,A=.55+.55*Math.sin(M*Math.PI*.92+.12);for(const b of[-1,1]){const E=m+b*(.48+o()*.65),w=p*A*(.72+o()*.52),_=Math.round(64+M*38+o()*24),S=Math.round(32+M*22+o()*14),P=Math.round(36+M*14+o()*14);n.strokeStyle=`rgb(${S},${_},${P})`,n.lineWidth=2.6+o()*1.8,n.beginPath(),n.moveTo(x,y),n.lineTo(x+Math.cos(E)*w,y+Math.sin(E)*w),n.stroke()}}};r(256,486,256,54,42,46);const a=[{y:410,side:-1,len:185,ang:-.42},{y:405,side:1,len:185,ang:-.42},{y:330,side:-1,len:198,ang:-.48},{y:320,side:1,len:196,ang:-.48},{y:245,side:-1,len:170,ang:-.55},{y:238,side:1,len:168,ang:-.55},{y:165,side:-1,len:126,ang:-.62},{y:158,side:1,len:124,ang:-.62},{y:105,side:-1,len:78,ang:-.68},{y:102,side:1,len:78,ang:-.68}];for(const c of a){const l=256+c.side*Math.cos(c.ang)*c.len,u=c.y+Math.sin(c.ang)*c.len;r(256,c.y,l,u,34,28);const h=(256+l)*.5,p=(c.y+u)*.5;r(h,p,h+c.side*54,p-46,24,14)}return s(new be(e),!0,!1)}function pv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=7731;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);n.strokeStyle="#3a2f25",n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(256,488),n.quadraticCurveTo(250,310,256,118),n.moveTo(256,360),n.lineTo(132,238),n.moveTo(256,330),n.lineTo(384,224),n.moveTo(256,230),n.lineTo(156,142),n.moveTo(256,215),n.lineTo(362,134),n.stroke();for(let r=0;r<2;r++){const a=r===0?140:120;for(let c=0;c<a;c++){const l=o()*Math.PI*2,u=Math.pow(o(),.62)*192,h=256+Math.cos(l)*u,p=248+Math.sin(l)*u*.94,f=Math.atan2(p-340,h-256)+(o()-.5)*1.1,g=15+o()*14,v=28+o()*24,m=r===0?.62+o()*.25:.88+o()*.34,d=Math.min(255,Math.round((46+o()*26)*m)),M=Math.min(255,Math.round((86+o()*42)*m)),x=Math.min(255,Math.round((40+o()*18)*m));n.save(),n.translate(h,p),n.rotate(f),n.fillStyle=`rgb(${d},${M},${x})`,n.beginPath(),n.moveTo(0,-v*.55),n.quadraticCurveTo(g*.85,-v*.1,0,v*.55),n.quadraticCurveTo(-g*.85,-v*.1,0,-v*.55),n.fill(),r===1&&o()>.35&&(n.strokeStyle="rgba(170, 206, 128, 0.32)",n.lineWidth=1.4,n.beginPath(),n.moveTo(0,-v*.4),n.lineTo(0,v*.42),n.stroke()),n.restore()}}return s(new be(e),!0,!1)}function mv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512),n.strokeStyle="#365828",n.lineWidth=8,n.lineCap="round",n.beginPath(),n.moveTo(256,498),n.quadraticCurveTo(248,260,258,22),n.stroke();const i=22;for(let o=0;o<i;o++){const r=o/(i-1),a=468-r*432,c=256-Math.sin(r*Math.PI)*5,l=(1-Math.pow(r,1.35))*188*(.45+.55*Math.sin(Math.min(1,r*2.2)*Math.PI*.5))+16;for(const u of[-1,1]){const h=u*(1.28-r*.36),p=c+Math.sin(h)*l,f=a-Math.cos(h)*l*.45,g=Math.max(4,Math.round(l/13));for(let v=0;v<g;v++){const m=v/Math.max(1,g-1),d=c+(p-c)*m,M=a+(f-a)*m,x=(1-m*.62)*(15+(1-r)*14),y=Math.round(44+r*24+m*14),A=Math.round(92+r*38+m*22),b=Math.round(36+r*14);n.fillStyle=`rgb(${y},${A},${b})`;for(const E of[-1,1])n.save(),n.translate(d,M),n.rotate(h+E*.72),n.beginPath(),n.ellipse(0,-x*.48,x*.32,x*.62,0,0,Math.PI*2),n.fill(),n.restore()}n.strokeStyle="#40662c",n.lineWidth=Math.max(1.5,3.2*(1-r)),n.beginPath(),n.moveTo(c,a),n.lineTo(p,f),n.stroke()}}return s(new be(e),!0,!1)}function gv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=9183;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<42;a++){const c=256+(o()-.5)*150,l=(o()-.5)*260,u=210+o()*195,h=6+o()*7,p=n.createLinearGradient(c,505,c+l,505-u);p.addColorStop(0,"#445826"),p.addColorStop(.55,"#728238"),p.addColorStop(1,"#b6aa58"),n.strokeStyle=p,n.lineWidth=h,n.lineCap="round",n.beginPath(),n.moveTo(c,508),n.quadraticCurveTo(c+l*.35,508-u*.65,c+l,508-u),n.stroke()}const r=[{bx:210,tx:164,ty:88},{bx:256,tx:262,ty:44},{bx:302,tx:354,ty:96}];for(const a of r){n.strokeStyle="#8b8450",n.lineWidth=4.5,n.beginPath(),n.moveTo(a.bx,508),n.quadraticCurveTo((a.bx+a.tx)*.5,290,a.tx,a.ty+78),n.stroke();for(let c=0;c<34;c++){const l=(o()-.5)*1.15,u=54+o()*68,h=a.ty+78-o()*24,p=a.tx+Math.sin(l)*u,f=h-Math.cos(l)*u,g=Math.round(196+o()*48);n.strokeStyle=`rgba(${g}, ${Math.round(g*.94)}, ${Math.round(g*.78)}, ${.58+o()*.34})`,n.lineWidth=2.2+o()*2.2,n.beginPath(),n.moveTo(a.tx,h),n.quadraticCurveTo(a.tx+Math.sin(l)*u*.5,h-u*.6,p,f),n.stroke()}}return s(new be(e),!0,!1)}const Mc=["#e8ecef","#48525c","#1f364d","#8c2c2c","#2a4a3a","#a89f91","#22262b"];function vv(s,t,e){const n=new se,i=new se;n.add(i);const o=[],r=[],a=[],c=w=>(o.push(w),w),l=w=>(r.push(w),w),u=l(new It({color:"#1b1e21",roughness:.88,metalness:.08})),h=l(new It({color:"#b4bcc2",roughness:.35,metalness:.72})),p=l(new It({color:"#18242c",roughness:.14,metalness:.75})),f=l(new It({color:"#24292e",roughness:.7,metalness:.25})),g=l(new It({color:"#fff8e8",emissive:"#ffebb8",emissiveIntensity:.35,roughness:.18})),v=l(new It({color:"#6b1212",emissive:"#ff1f1f",emissiveIntensity:.25,roughness:.28})),m=l(new Vo({map:e.lightGlow,color:"#fff2cc",transparent:!0,opacity:0,depthWrite:!1,blending:is})),d=l(new Vo({map:e.lightGlow,color:"#ff2b2b",transparent:!0,opacity:0,depthWrite:!1,blending:is})),M=(w,_,S,P,O)=>{const B=new se;B.position.set(w,_,S);const q=c(new Se(P,P,O,12));q.rotateZ(Math.PI*.5);const H=new ut(q,u),Y=c(new Se(P*.54,P*.54,O+.02,8));Y.rotateZ(Math.PI*.5);const $=new ut(Y,h);B.add(H,$),n.add(B),a.push(B)},x=(w,_,S,P,O,B,q)=>{const H=c(new Pt(B,q,.08)),Y=c(new Pt(B*1.15,q*.9,.08));for(const $ of[-1,1]){const D=new ut(H,g);D.position.set($*w,_,S),i.add(D);const K=new Rs(m);K.position.set($*w,_,S-.14),K.scale.set(1.5,1.5,1),i.add(K);const L=new ut(Y,v);L.position.set($*w,P,O),i.add(L);const F=new Rs(d);F.position.set($*w,P,O+.14),F.scale.set(1,1,1),i.add(F)}};let y=.95,A=2.25,b=.34;if(s==="truck"){y=.88,A=2.15,b=.32;const w=l(new It({color:"#1b64c4",roughness:.34,metalness:.32})),_=l(new It({color:"#2c5ca0",roughness:.48,metalness:.42})),S=l(new It({color:"#d67e28",roughness:.78})),P=l(new It({color:"#78a852",roughness:.86})),O=l(new It({color:"#2b5848",roughness:.82})),B=new ut(c(new Pt(1.62,1.38,1.35)),w);B.position.set(0,1.02,-1.25),B.castShadow=!0,i.add(B);const q=new ut(c(new Pt(1.48,.56,.08)),p);q.position.set(0,1.34,-1.91),q.rotation.x=.14,i.add(q);for(const D of[-1,1]){const K=new ut(c(new Pt(.06,.46,.78)),p);K.position.set(D*.8,1.34,-1.28),i.add(K)}const H=new ut(c(new Pt(1.68,.22,2.55)),f);H.position.set(0,.66,.68),i.add(H);const Y=new ut(c(new Pt(1.68,.42,2.52)),_);Y.position.set(0,.92,.68),Y.castShadow=!0,i.add(Y);const $=new ut(c(new Pt(1.58,1.05,.08)),f);if($.position.set(0,1.48,-.52),i.add($),t%2===0)for(let D=0;D<2;D++)for(let K=-1;K<=1;K+=2){const L=new ut(c(new Pt(.68,.52,.85)),S);L.position.set(K*.38,1.28,.12+D*1.02),i.add(L);const F=new ut(c(new _i(.28,0)),P);F.scale.set(1.15,.7,1.25),F.position.set(K*.38,1.56,.12+D*1.02),i.add(F)}else{const D=new ut(c(new Pt(1.52,.88,2.25)),O);D.position.set(0,1.42,.68),i.add(D)}M(-.76,b,-1.22,b,.22),M(.76,b,-1.22,b,.22),M(-.76,b,1.18,b,.24),M(.76,b,1.18,b,.24),x(.58,.72,-1.94,.66,1.96,.26,.16)}else if(s==="moto"){y=.5,A=1.15,b=.32;const w=l(new It({color:t%2===0?"#c93b2b":"#2c689c",roughness:.26,metalness:.58})),_=l(new It({color:"#242a30",roughness:.75})),S=l(new It({color:"#e8ecef",roughness:.22,metalness:.3})),P=new ut(c(new Pt(.46,.52,1.55)),w);P.position.set(0,.68,0),P.castShadow=!0,i.add(P);const O=new ut(c(new Pt(.44,.42,.48)),w);O.position.set(0,.92,-.64),O.rotation.x=.45,i.add(O);const B=new ut(c(new Pt(.46,.66,.34)),_);B.position.set(0,1.24,.08),B.rotation.x=-.35,i.add(B);const q=new ut(c(new Ei(.18,10,8)),S);q.position.set(0,1.62,-.06),i.add(q),M(0,b,-.74,b,.14),M(0,b,.72,b,.18);const H=new ut(c(new Pt(.24,.14,.08)),g);H.position.set(0,.88,-.9),i.add(H);const Y=new Rs(m);Y.position.set(0,.88,-1.04),Y.scale.set(1.4,1.4,1),i.add(Y);const $=new ut(c(new Pt(.22,.1,.08)),v);$.position.set(0,.84,.84),i.add($);const D=new Rs(d);D.position.set(0,.84,.94),D.scale.set(.85,.85,1),i.add(D)}else if(s==="bus"){y=1.22,A=4.55,b=.46;const w=l(new It({color:"#ecefed",roughness:.32,metalness:.25})),_=l(new It({color:t%2===0?"#1d6b52":"#d48224",roughness:.35,metalness:.35})),S=new ut(c(new Pt(2.38,1.32,8.8)),w);S.position.set(0,1.18,0),S.castShadow=!0,i.add(S);const P=new ut(c(new Pt(2.41,.32,8.82)),_);P.position.set(0,1.45,0),i.add(P);const O=new ut(c(new Pt(2.34,1.15,8.58)),p);O.position.set(0,2.38,0),i.add(O);const B=new ut(c(new Pt(2.34,.26,8.7)),w);B.position.set(0,3.04,0),i.add(B);const q=new ut(c(new Pt(1.5,.28,2.6)),w);q.position.set(0,3.24,-.4),i.add(q),M(-1.12,b,-2.85,b,.3),M(1.12,b,-2.85,b,.3),M(-1.12,b,2.65,b,.34),M(1.12,b,2.65,b,.34),x(.88,.88,-4.42,1.05,4.42,.34,.2)}else{y=.94,A=2.22,b=.34;const w=Mc[Math.abs(t)%Mc.length],_=l(new It({color:w,roughness:.26,metalness:.48})),S=new ut(c(new Pt(1.84,.64,4.35)),_);S.position.set(0,.66,0),S.castShadow=!0,i.add(S);const P=t%3===0,O=P?2.48:2.02,B=P?.62:.52,q=new ut(c(new Pt(1.58,B,O)),p);q.position.set(0,1+B*.42,P?.36:.16),i.add(q);const H=new ut(c(new Pt(1.54,.08,O-.12)),_);H.position.set(0,1+B*.92,P?.36:.16),i.add(H);const Y=new ut(c(new Pt(1.86,.22,.2)),f);Y.position.set(0,.42,-2.14),i.add(Y),M(-.88,b,-1.32,b,.24),M(.88,b,-1.32,b,.24),M(-.88,b,1.32,b,.24),M(.88,b,1.32,b,.24),x(.68,.76,-2.18,.82,2.18,.34,.14)}return{kind:s,root:n,bodyGroup:i,wheels:a,halfWidth:y,halfLength:A,wheelRadius:b,setLights:(w,_,S)=>{g.emissiveIntensity=w?2.8+S*1.4:.28,m.opacity=w?.52+S*.38:0,v.emissiveIntensity=_?3.8:w?1.35:.22,d.opacity=_?.58+S*.26:w?.22+S*.24:0},dispose:()=>{for(const w of o)w.dispose();for(const w of r)w.dispose()}}}const yc={off:0,light:6,medium:12,busy:20};class xv{root=new se;textures;density;agents=[];nextAgentId=1;spawnCooldown=0;tmpSample={edgeId:0,s:0,position:new I,tangent:new I,right:new I,up:new I,heading:0,curvature:0,grade:0,altitudeMeters:2500,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0,halfWidth:3.7};tmpEuler=new mn(0,0,0,"YXZ");constructor(t,e="medium"){this.textures=t,this.density=e}setDensity(t){this.density=t;const e=yc[t];for(;this.agents.length>e;){const n=this.agents.pop();this.root.remove(n.rig.root),n.rig.dispose()}}clearAll(){for(const t of this.agents)this.root.remove(t.rig.root),t.rig.dispose();this.agents=[]}getAgents(){return this.agents}pickVehicleProfile(t){const e=(t*2654435761>>>0)/4294967296;return e<.44?{kind:"sedan",speedKmh:52+t%16}:e<.72?{kind:"truck",speedKmh:40+t%12}:e<.88?{kind:"moto",speedKmh:58+t%16}:{kind:"bus",speedKmh:38+t%10}}spawnTrafficAgent(t,e,n,i,o){let a=t.getEdge(e).id,c;if(o){const v=i===1?75+Math.random()*340:120+Math.random()*380;c=n+v}else i===1?c=Math.random()<.82?n+230+Math.random()*190:n-(120+Math.random()*80):c=n+260+Math.random()*200;const l=t.getEdge(a);if(c>l.length-12){const v=t.getJunction(l.endJunctionId);if(v&&v.expanded){const m=Math.random()<.5?v.leftEdgeId:v.rightEdgeId;if(m!==null)c=Math.max(20,c-l.length),a=m;else return}else return}else if(c<l.minS+10)return;if(a===e&&Math.abs(c-n)<42)return;for(let v=0;v<this.agents.length;v++){const m=this.agents[v];if(m.edgeId===a&&m.direction===i&&Math.abs(m.roadS-c)<38)return}const u=this.nextAgentId++,h=this.pickVehicleProfile(u),p=vv(h.kind,u,this.textures),f=h.speedKmh/3.6,g={id:u,kind:h.kind,edgeId:a,roadS:c,direction:i,lateralOffset:i===1?Wn:-Wn,baseSpeedMs:f,speedMs:f,wheelSpin:0,bodyRoll:0,braking:!1,position:new I,halfWidth:p.halfWidth,halfLength:p.halfLength,rig:p};this.syncAgentTransform(t,g,!1,0),this.root.add(p.root),this.agents.push(g)}update(t,e,n,i,o,r,a){const c=Math.min(t,.05),l=yc[this.density];if(l!==0){if(this.spawnCooldown-=c,this.agents.length<l&&this.spawnCooldown<=0){const u=this.agents.length===0,h=u?Math.min(l,8):1;for(let p=0;p<h;p++){const f=(this.nextAgentId+p)%2===0?-1:1;this.spawnTrafficAgent(e,n,i,f,u)}this.spawnCooldown=.55}for(let u=this.agents.length-1;u>=0;u--){const h=this.agents[u],p=e.getEdge(h.edgeId);p.sample(h.roadS,this.tmpSample);const f=dt(h.roadS+h.direction*26,p.minS,p.length),g=Math.abs(p.sample(f).curvature),v=Math.max(Math.abs(this.tmpSample.curvature),g);let m=Math.min(h.baseSpeedMs,112/(1+v*46)/3.6);for(let b=0;b<this.agents.length;b++){if(u===b)continue;const E=this.agents[b];if(E.edgeId!==h.edgeId||E.direction!==h.direction)continue;const w=(E.roadS-h.roadS)*h.direction,_=h.halfLength+E.halfLength+16;if(w>0&&w<_+24){const S=Math.max(0,E.speedMs-(w<_?4.5:.8));S<m&&(m=S)}}if(h.edgeId===n&&h.direction===1){const b=i-h.roadS;b>0&&b<h.halfLength+24&&(m=Math.min(m,b<h.halfLength+12?2.5:10))}const d=h.speedMs,M=m>h.speedMs?4.2:9.5;h.speedMs=Rt(h.speedMs,m,1-Math.exp(-M*c)),h.braking=m<d-.8||(h.speedMs-d)/c<-1.4,h.roadS+=h.direction*h.speedMs*c,h.wheelSpin+=h.speedMs/h.rig.wheelRadius*c;const x=this.tmpSample.curvature*h.direction,y=h.kind==="moto"?dt(-x*h.speedMs*h.speedMs*.055,-.4,.4):dt(x*h.speedMs*h.speedMs*.012,-.075,.075);h.bodyRoll=Rt(h.bodyRoll,y,1-Math.exp(-6.5*c));let A=!1;if(h.direction===1&&h.roadS>=p.length){const b=e.getJunction(p.endJunctionId);if(b&&b.expanded){const E=(h.id%2===0?b.leftEdgeId:b.rightEdgeId)??b.leftEdgeId??b.rightEdgeId;E!==null?(h.roadS-=p.length,h.edgeId=E):A=!0}else A=!0}else if(h.direction===-1&&h.roadS<p.minS)if(p.startJunctionId!==null){const b=e.getJunction(p.startJunctionId);if(b&&b.parentEdgeId!==null){const E=e.getEdge(b.parentEdgeId);h.edgeId=E.id,h.roadS=E.length+(h.roadS-p.minS)}else A=!0}else A=!0;A||(this.syncAgentTransform(e,h,r,a),h.position.distanceToSquared(o)>540*540&&(A=!0)),A&&(this.root.remove(h.rig.root),h.rig.dispose(),this.agents.splice(u,1))}}}syncAgentTransform(t,e,n,i){const o=t.sample(e.edgeId,e.roadS,this.tmpSample);e.position.copy(o.position).addScaledVector(o.right,e.lateralOffset).addScaledVector(o.up,.05),e.rig.root.position.copy(e.position);const r=e.direction===1?o.heading:o.heading+Math.PI,a=Math.atan(o.grade*e.direction),c=o.bankAngle*e.direction;this.tmpEuler.set(a,-r,c,"YXZ"),e.rig.root.quaternion.setFromEuler(this.tmpEuler),e.rig.bodyGroup.rotation.z=e.bodyRoll;for(let u=0;u<e.rig.wheels.length;u++)e.rig.wheels[u].rotation.x=-e.wheelSpin;const l=o.tunnelFactor>.1||o.portalDist>-20&&o.portalDist<0;e.rig.setLights(n||l,e.braking,Math.max(i,l?.9:0))}findLeadVehicle(t,e,n=56){let i=null,o=n;for(let r=0;r<this.agents.length;r++){const a=this.agents[r];if(a.edgeId!==t||a.direction!==1)continue;const c=a.roadS-e-a.halfLength;c>-1.5&&c<o&&(o=c,i=a)}return i?{agent:i,gapMeters:Math.max(0,o)}:null}isLeftLaneClearForOvertake(t,e,n=24,i=155){for(let o=0;o<this.agents.length;o++){const r=this.agents[o];if(r.edgeId!==t)continue;const a=r.roadS-e;if(r.direction===-1&&a>-n&&a<i)return!1}return!0}checkPlayerGraze(t,e,n,i){for(let o=0;o<this.agents.length;o++){const r=this.agents[o],a=t.x-r.position.x,c=t.y-r.position.y,l=t.z-r.position.z;if(Math.abs(c)>3.5)continue;const u=a*a+l*l,h=Math.max(n+r.halfWidth,(i+r.halfLength)*.56);if(u<h*h)return{hit:!0,pushLatSign:a*e.x+l*e.z>=0?1:-1,otherSpeedMs:r.speedMs,sameDir:r.direction===1}}return null}dispose(){this.clearAll()}}function _c(){const s={uTime:{value:0},uColor:{value:new k("#c8d8e2")},uShadowColor:{value:new k("#6a7e8e")},uSunDir:{value:new I(.4,.5,-.6)},uOpacity:{value:.45},uFogColor:{value:new k("#8ea4b4")},uFogDensity:{value:.0012}};return{material:new en({transparent:!0,depthWrite:!1,side:Le,uniforms:s,vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying float vSeed;

      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING
          vec4 instWorld = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorldPos = instWorld.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
          vSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        #else
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vSeed = 0.5;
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
      varying vec3 vWorldNormal;
      varying float vSeed;

      ${Ln}

      void main() {
        vec2 centered = vUv * 2.0 - 1.0;
        // Soft elongated cloud wisp envelope (softer vertically, sweeping horizontally like valley fog!)
        float radial = length(vec2(centered.x * 0.92, centered.y * 1.15));
        float softMask = smoothstep(1.0, 0.14, radial);
        if (softMask < 0.01) discard;

        // Animated billowing upward & sideways curl (like humid mist rising out of Taiwan ravines!)
        vec2 driftUv = vUv * vec2(2.6, 2.2) + vec2(uTime * (0.045 + vSeed * 0.03), -uTime * 0.032) + vec2(vSeed * 19.3, vSeed * 7.1);
        float n1 = wFbm(driftUv);
        float n2 = wFbm3(driftUv * 2.1 - vec2(uTime * 0.06, uTime * 0.02));
        float cloudShape = smoothstep(0.24, 0.78, n1 * 0.68 + n2 * 0.32);

        // Smooth fade if player drives right through the mist ribbon (prevents harsh popping!)
        float camDist = length(vWorldPos - cameraPosition);
        float nearFade = smoothstep(6.0, 26.0, camDist);
        float farFade = 1.0 - smoothstep(460.0, 1150.0, camDist);

        // Soft volumetric lighting: brighter mist tops, cool slate-blue damp bellies (Photo 2 & Photo 4!)
        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        float forwardMie = pow(max(dot(viewDir, normalize(uSunDir)), 0.0), 4.0) * 0.25;
        float topLit = smoothstep(0.05, 0.92, vUv.y * 0.65 + n1 * 0.45);
        vec3 col = mix(uShadowColor, uColor, topLit) + uColor * forwardMie;

        float fogAmt = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist * 0.55);
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.85));

        float alpha = softMask * cloudShape * nearFade * farFade * uOpacity;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:s}}function Mv(){const s={uTime:{value:0},uWorldOffset:{value:new Et},uSunDir:{value:new I(.4,.5,-.6)},uTopColor:{value:new k("#f7f4ee")},uShadowColor:{value:new k("#7f95ad")},uFogColor:{value:new k("#b6cce0")},uOpacity:{value:.9}};return{material:new en({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
      uniform float uTime;
      uniform vec2 uWorldOffset;
      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vDist;
      varying float vBillow;

      ${Ln}

      void main() {
        vec3 pos = position;
        vec2 wxz = pos.xz + uWorldOffset;
        vec2 flow = wxz * 0.0014 + vec2(uTime * 0.012, uTime * 0.007);
        float n1 = wVNoise(flow);
        float n2 = wVNoise(flow * 2.4 - vec2(uTime * 0.018, 0.0));
        float billow = n1 * 0.65 + n2 * 0.35;
        pos.y += (billow - 0.5) * 72.0;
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

      ${Ln}

      void main() {
        vec2 p = vWorldXZ * 0.0021 + vec2(uTime * 0.015, uTime * 0.009);
        float cloud = wFbm(p);
        float fine = wFbm3(p * 2.8 - vec2(uTime * 0.022, -uTime * 0.01));
        float density = smoothstep(0.22, 0.78, cloud * 0.68 + fine * 0.32 + (vBillow - 0.45) * 0.36);

        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        float silverLining = pow(max(dot(viewDir, normalize(uSunDir)), 0.0), 6.0) * 0.28;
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
    `}),uniforms:s}}class yv{root=new se;tectonic;material;rings=[];innerClearRadius=520;constructor(t,e,n=580){this.tectonic=t,this.material=e,this.innerClearRadius=n,this.initRings()}setTectonicField(t){this.tectonic=t;for(const e of this.rings)e.snapX=Number.NaN,e.snapZ=Number.NaN}setInnerClearRadius(t){Math.abs(t-this.innerClearRadius)<10||(this.innerClearRadius=t,this.disposeRings(),this.initRings())}initRings(){const e=[{gridCells:120,cellSize:38,holeHalfCells:Math.max(10,Math.floor((this.innerClearRadius-75)/38)),overlapSinkMeters:3.4},{gridCells:124,cellSize:78,holeHalfCells:27,overlapSinkMeters:5.5},{gridCells:116,cellSize:150,holeHalfCells:30,overlapSinkMeters:9}];for(let n=0;n<e.length;n++){const i=e[n],o=this.createRing(i.gridCells,i.cellSize,i.holeHalfCells,i.overlapSinkMeters,n);this.rings.push(o),this.root.add(o.mesh)}}createRing(t,e,n,i,o){const r=t+1,a=r*r,c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Float32Array(a*3),h=[],p=t/2,f=p-n,g=p+n;for(let d=0;d<t;d++){const M=d*r,x=(d+1)*r;for(let y=0;y<t;y++){if(y>=f&&y<g&&d>=f&&d<g)continue;const A=M+y,b=M+y+1,E=x+y,w=x+y+1;h.push(A,E,b,b,E,w)}}const v=new Ce;v.setAttribute("position",new he(c,3)),v.setAttribute("normal",new he(l,3)),v.setAttribute("aBiome",new he(u,3)),v.setIndex(h);const m=new ut(v,this.material);return m.frustumCulled=!1,m.receiveShadow=!1,m.castShadow=!1,m.renderOrder=-o,{gridCells:t,cellSize:e,holeHalfCells:n,overlapSinkMeters:i,snapX:Number.NaN,snapZ:Number.NaN,mesh:m,geometry:v,positions:c,normals:l,biomeData:u}}update(t,e=!1){for(let n=0;n<this.rings.length;n++){const i=this.rings[n],o=i.cellSize*2,r=Math.round(t.x/o)*o,a=Math.round(t.z/o)*o;if((r!==i.snapX||a!==i.snapZ)&&(this.rebuildRing(i,r,a),!e))return}}rebuildRing(t,e,n){t.snapX=e,t.snapZ=n;const i=t.gridCells+1,o=t.gridCells/2,r=o*t.cellSize,a=o-t.holeHalfCells,c=o+t.holeHalfCells,l=t.holeHalfCells*t.cellSize,u=t.positions,h=t.normals,p=t.biomeData,f=new Float32Array(i*i);for(let v=0;v<i;v++){const m=n-r+v*t.cellSize,d=v*i,M=v>a&&v<c;for(let x=0;x<i;x++){const y=d+x,A=e-r+x*t.cellSize;if(x>a&&x<c&&M){u[y*3]=A,u[y*3+1]=-200,u[y*3+2]=m;continue}const E=this.tectonic.sampleFast(A,m);let w=E.y;const _=Math.max(Math.abs(A-e),Math.abs(m-n)),S=1-qt(l,l+t.cellSize*2.5,_);w-=S*t.overlapSinkMeters,((x===a||x===c)&&v>=a&&v<=c||(v===a||v===c)&&x>=a&&x<=c)&&(w-=t.overlapSinkMeters*1.8),f[y]=w,u[y*3]=A,u[y*3+1]=w,u[y*3+2]=m;const O=ln+E.y;p[y*3]=dt((O-2200)/1400,0,1.2),p[y*3+1]=E.alpineGrassFactor,p[y*3+2]=E.gorgeFactor}}const g=t.cellSize*2;for(let v=0;v<i;v++){const m=v*i,d=Math.max(0,v-1),M=Math.min(i-1,v+1);for(let x=0;x<i;x++){const y=m+x;if(x>a&&x<c&&v>a&&v<c){h[y*3]=0,h[y*3+1]=1,h[y*3+2]=0;continue}const A=Math.max(0,x-1),b=Math.min(i-1,x+1),E=A>a&&A<c&&v>a&&v<c?f[y]:f[m+A],w=b>a&&b<c&&v>a&&v<c?f[y]:f[m+b],_=x>a&&x<c&&d>a&&d<c?f[y]:f[d*i+x],S=x>a&&x<c&&M>a&&M<c?f[y]:f[M*i+x],P=(w-E)/g,O=(S-_)/g,B=1/Math.sqrt(P*P+1+O*O);h[y*3]=-P*B,h[y*3+1]=B,h[y*3+2]=-O*B}}t.geometry.attributes.position.needsUpdate=!0,t.geometry.attributes.normal.needsUpdate=!0,t.geometry.attributes.aBiome.needsUpdate=!0}disposeRings(){for(const t of this.rings)this.root.remove(t.mesh),t.geometry.dispose();this.rings=[]}dispose(){this.disposeRings()}}const zs=80,Sc=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class _v{key;edgeId;chunkIndex;sStart;sEnd;centerPos;group=new se;ownedGeometries=[];ownedMaterials=[];constructor(t,e,n,i){this.edgeId=t.id,this.chunkIndex=e,this.key=`${t.id}:${e}`,this.sStart=Math.max(t.minS,e*zs),this.sEnd=Math.min(t.length,(e+1)*zs);const o=t.sample((this.sStart+this.sEnd)*.5);this.centerPos=o.position.clone(),!(this.sEnd-this.sStart<1)&&(this.buildRoadRibbon(t,n),this.buildTunnels(t,n,i),this.buildBarriersAndBridges(t,n,i),this.buildTaiwanRoadProps(t,n,i))}getOpenIntervals(t,e=-1e9,n=.6){const i=Math.max(this.sStart,e);if(this.sEnd-i<1.2)return[];let o=[[i,this.sEnd]];for(const r of t.tunnels){const a=r.sEnter-n,c=r.sExit+n;if(c<=i||a>=this.sEnd)continue;const l=[];for(const[u,h]of o)c<=u||a>=h?l.push([u,h]):(u<a&&l.push([u,a]),c<h&&l.push([c,h]));o=l}return o.filter(([r,a])=>a-r>=1.4)}buildRoadRibbon(t,e){const n=this.sEnd-this.sStart,i=Math.max(6,Math.ceil(n/2)),o=4,r=(i+1)*o,a=new Float32Array(r*3),c=new Float32Array(r*2),l=[],u=t.sample(this.sStart);for(let f=0;f<=i;f++){const g=Rt(this.sStart,this.sEnd,f/i);t.sample(g,u);const v=g/16,m=u.halfWidth,d=m+.65,M=t.branchSide==="right"&&g<38?(1-g/38)*.015:0,x=[-d,-m,m,d],y=[-.26+M,.05+M,.05+M,-.26+M],A=[0,.03,.97,1];for(let b=0;b<o;b++){const E=f*o+b,w=x[b],_=y[b];a[E*3]=u.position.x+u.right.x*w+u.up.x*_,a[E*3+1]=u.position.y+u.right.y*w+u.up.y*_,a[E*3+2]=u.position.z+u.right.z*w+u.up.z*_,c[E*2]=A[b],c[E*2+1]=v}if(f<i){const b=f*o,E=(f+1)*o;for(let w=0;w<o-1;w++){const _=b+w,S=b+w+1,P=E+w,O=E+w+1;l.push(_,S,P,S,O,P)}}}const h=new Ce;h.setAttribute("position",new he(a,3)),h.setAttribute("uv",new he(c,2)),h.setIndex(l),h.computeVertexNormals(),this.ownedGeometries.push(h);const p=new ut(h,e.roadMaterial);if(p.receiveShadow=!0,this.group.add(p),t.route.code==="台14甲"&&this.chunkIndex>=0&&this.chunkIndex%2===0){const f=this.sStart+Math.min(28,n*.5);f>42&&f<t.length-30&&t.sample(f).tunnelFactor<.1&&this.placeRoadStencil14A(t,f,e)}}buildTunnels(t,e,n){const i=t.sample(this.sStart),o=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],r=12;for(let c=1;c<r;c++){const l=Math.PI-c/r*Math.PI;o.push({u:Math.cos(l)*4.35,y:2.55+Math.sin(l)*3.45})}o.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const a=o.map(c=>{const l=Math.max(0,c.y-2.55),u=Math.hypot(c.u,l)||1;return{u:c.u+c.u/u*.62,y:c.y<=0?-.55:c.y+l/u*.62}});for(const c of t.tunnels){if(c.sExit<this.sStart-2||c.sEnter>this.sEnd+2)continue;const l=Math.max(this.sStart,c.sEnter-.6),u=Math.min(this.sEnd,c.sExit+.6);if(u-l>=1){const h=Math.max(4,Math.ceil((u-l)/3.2));this.buildRangeExtrudedRibbon(t,l,u,h,0,o,e.tunnelLinerMaterial,.085),this.buildRangeExtrudedRibbon(t,l,u,h,0,a,e.tunnelLightFixtureMaterial,.06);for(const v of[-1,1])this.buildRangeExtrudedRibbon(t,l,u,h,0,[{u:v*(Qe+.02),y:-.15},{u:v*(Qe+.05),y:.34},{u:v*4.38,y:.34},{u:v*4.38,y:-.15}],e.concreteCurbMaterial);const p=Math.ceil((l+4)/14)*14,f=[],g=[];for(let v=p;v<=u-3;v+=14){t.sample(v,i);const m=i.tangent.clone().negate(),d=new le().makeBasis(i.right,i.up,m),M=i.position.clone().addScaledVector(i.up,5.82);f.push({pos:M,basis:d});for(const x of[-1,1]){const y=i.position.clone().addScaledVector(i.right,x*4.24).addScaledVector(i.up,1.18);g.push(d.clone().setPosition(y))}}if(f.length>0){const v=new Pt(.42,.14,2.35),m=new Pt(.32,.06,2.15);this.ownedGeometries.push(v,m);const d=new An(v,e.tunnelLightFixtureMaterial,f.length),M=new An(m,e.tunnelLightEmissiveMaterial,f.length);for(let x=0;x<f.length;x++){const y=f[x];d.setMatrixAt(x,y.basis.clone().setPosition(y.pos));const A=y.pos.clone().add(new I(0,-.075,0));M.setMatrixAt(x,y.basis.clone().setPosition(A))}d.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,this.group.add(d,M)}if(g.length>0){const v=new Pt(.06,.28,.72);this.ownedGeometries.push(v);const m=new An(v,e.tunnelMarkerMaterial,g.length);for(let d=0;d<g.length;d++)m.setMatrixAt(d,g[d]);m.instanceMatrix.needsUpdate=!0,this.group.add(m)}}c.sEnter>=this.sStart&&c.sEnter<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sEnter,!0,e,n),c.sExit>=this.sStart&&c.sExit<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sExit,!1,e,n)}}placeTunnelPortal(t,e,n,i,o,r,a){const c=t.sample(i),l=new se;l.position.copy(c.position);const u=o?c.right.clone():c.right.clone().negate(),h=c.up.clone(),p=o?c.tangent.clone().negate():c.tangent.clone(),f=new le().makeBasis(u,h,p);l.quaternion.setFromRotationMatrix(f);const g=new hs;g.moveTo(-12.2,-2.6),g.lineTo(12.2,-2.6),g.lineTo(12.2,6.4),g.lineTo(8.8,9),g.lineTo(-8.8,9),g.lineTo(-12.2,6.4),g.closePath();const v=new Ea;v.moveTo(-4.35,-2.6),v.lineTo(-4.35,2.55);const m=18;for(let q=1;q<=m;q++){const H=Math.PI-q/m*Math.PI;v.lineTo(Math.cos(H)*4.35,2.55+Math.sin(H)*3.45)}v.lineTo(4.35,-2.6),v.closePath(),g.holes.push(v);const d=new Ti(g,{depth:10.2,bevelEnabled:!1,curveSegments:14});d.translate(0,0,-9.85),this.ownedGeometries.push(d);const M=new ut(d,r.tunnelPortalMaterial);M.receiveShadow=!0,M.castShadow=!0,l.add(M);const x=new Pt(19.2,.72,10.8);this.ownedGeometries.push(x);const y=new ut(x,r.bridgeConcreteMaterial);y.position.set(0,8.95,-4.65),l.add(y);const A=new Pt(1.35,8.8,6.4);this.ownedGeometries.push(A);for(const q of[-1,1]){const H=new ut(A,r.tunnelPortalMaterial);H.position.set(q*6.45,2.6,2.35),H.rotation.y=q*-.34,l.add(H)}const b=new Zs(4.38,.22,8,20,Math.PI);this.ownedGeometries.push(b);const E=new ut(b,r.bridgeConcreteMaterial);E.position.set(0,2.55,.26),l.add(E);const w=a.getTunnelPlaqueTexture(e,n),_=new It({map:w,emissiveMap:w,emissive:new k("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(_);const S=new Pt(3.85,1.02,.14);this.ownedGeometries.push(S);const P=new ut(S,_);P.position.set(-.85,7.15,.42),l.add(P);const O=new Pt(1.56,.88,.14);this.ownedGeometries.push(O);const B=new ut(O,r.tunnelClearanceMaterial);B.position.set(2.65,7.15,.42),l.add(B),this.group.add(l)}placeRoadStencil14A(t,e,n){const c=new Float32Array(42),l=new Float32Array(28),u=[],h=t.sample(e);for(let g=0;g<=6;g++){const v=g/6,m=e-8.4*.5+v*8.4;t.sample(m,h);for(let d=0;d<2;d++){const M=Wn+(d===0?-1.12:1.12),x=g*2+d;c[x*3]=h.position.x+h.right.x*M+h.up.x*.075,c[x*3+1]=h.position.y+h.right.y*M+h.up.y*.075,c[x*3+2]=h.position.z+h.right.z*M+h.up.z*.075,l[x*2]=d,l[x*2+1]=v}if(g<6){const d=g*2,M=(g+1)*2;u.push(d,d+1,M,d+1,M+1,M)}}const p=new Ce;p.setAttribute("position",new he(c,3)),p.setAttribute("uv",new he(l,2)),p.setIndex(u),p.computeVertexNormals(),this.ownedGeometries.push(p);const f=new ut(p,n.roadStencilMaterial);f.receiveShadow=!0,this.group.add(f)}buildBarriersAndBridges(t,e,n){const o=t.sample((this.sStart+this.sEnd)*.5).cliffSide>=0?1:-1,r=-o,a=t.branchSide==="left"?1:t.branchSide==="right"?-1:0,c=o===a?48:-1e9,l=r===a?48:-1e9,u=this.getOpenIntervals(t,c,.4),h=this.getOpenIntervals(t,l,.4),p=t.sample(this.sStart);let f=-1,g=-1;for(let d=this.sStart;d<=this.sEnd;d+=4)t.sample(d,p),p.bridgeFactor>.35&&p.tunnelFactor<.1&&d>34&&d<t.length-20&&(f<0&&(f=d),g=d);if(f>=0&&g-f>=8){const d=Math.max(4,Math.ceil((g-f)/4));this.buildRangeExtrudedRibbon(t,f,g,d,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:Qe+.42,y:-1.25},{u:Qe+.55,y:-.02}],e.bridgeConcreteMaterial);for(const M of[-1,1])this.buildRangeExtrudedRibbon(t,f,g,d,M*(Qe+.38),[{u:-.16*M,y:-.2},{u:-.14*M,y:.94},{u:.16*M,y:.94},{u:.18*M,y:-.2}],e.bridgeConcreteMaterial);for(let M=f+8;M<g-4;M+=18){t.sample(M,p);const x=Math.max(10,p.bridgeClearance+12),y=new Se(.62,.78,x,10);this.ownedGeometries.push(y);for(const A of[-1,1]){const b=new ut(y,e.bridgeConcreteMaterial);b.position.copy(p.position).addScaledVector(p.right,A*2.45).addScaledVector(p.up,-x*.5-.6),this.group.add(b)}}if(f>this.sStart+2){const M=Math.abs(Math.floor((t.id*7+f)/120)),x=Sc[M%Sc.length],y=n.getBridgePlaqueTexture(x),A=new It({map:y,roughness:.45});this.ownedMaterials.push(A),t.sample(f+1.5,p);const b=new se;b.position.copy(p.position).addScaledVector(p.right,Qe+.65).addScaledVector(p.up,1.32),b.rotation.y=-p.heading-.12;const E=new Pt(1.18,.42,.06),w=new Se(.04,.04,.6,6);this.ownedGeometries.push(E,w);const _=new ut(E,A),S=new ut(w,e.signPostMaterial);S.position.set(0,-.35,-.04),b.add(_,S),this.group.add(b)}}for(const[d,M]of u){const x=Math.max(2,Math.ceil((M-d)/4.2));this.buildRangeExtrudedRibbon(t,d,M,x,0,[{u:-.22*o,y:-.24},{u:-.2*o,y:.14},{u:.24*o,y:.14},{u:.34*o,y:-.45}],e.concreteCurbMaterial,.14,o,.42),this.buildRangeExtrudedRibbon(t,d,M,x,0,[{u:-.05*o,y:.46},{u:-.05*o,y:.78},{u:.05*o,y:.78},{u:.05*o,y:.46}],e.guardrailSteelMaterial,.14,o,.42)}for(const[d,M]of h){const x=Math.max(2,Math.ceil((M-d)/4.2));this.buildRangeExtrudedRibbon(t,d,M,x,0,[{u:-.22*r,y:-.26},{u:-.18*r,y:.24},{u:.26*r,y:.24},{u:.65*r,y:.1},{u:.95*r,y:.36},{u:1.05*r,y:-.32}],e.concreteCurbMaterial,.14,r,.44)}const m=[];for(let d=this.sStart+2;d<this.sEnd;d+=4){if(d<c||(t.sample(d,p),p.bridgeFactor>.35||p.tunnelFactor>.15))continue;const M=(p.halfWidth+.42)*o;m.push({pos:p.position.clone().addScaledVector(p.right,M+.06*o),heading:p.heading})}if(m.length>0){const d=new Pt(.1,.92,.1),M=new Se(.062,.062,.032,10);M.rotateX(Math.PI*.5),this.ownedGeometries.push(d,M);const x=new An(d,e.guardrailPostMaterial,m.length),y=new An(M,e.guardrailDiscMaterial,m.length),A=new le,b=new In,E=new I(1,1,1),w=new I(0,1,0),_=new I;for(let S=0;S<m.length;S++){const P=m[S];b.setFromAxisAngle(w,-P.heading),_.copy(P.pos).setY(P.pos.y+.38),A.compose(_,b,E),x.setMatrixAt(S,A),_.copy(P.pos).setY(P.pos.y+.91),E.setScalar(S%2===0?1:.001),A.compose(_,b,E),y.setMatrixAt(S,A),E.setScalar(1)}x.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(x,y)}}buildRangeExtrudedRibbon(t,e,n,i,o,r,a,c=.14,l=0,u=0){const h=r.length,p=(i+1)*h,f=new Float32Array(p*3),g=new Float32Array(p*2),v=[],m=t.sample(e);for(let x=0;x<=i;x++){const y=Rt(e,n,x/i);t.sample(y,m);const A=l!==0?(m.halfWidth+u)*l:o;for(let b=0;b<h;b++){const E=x*h+b,w=A+r[b].u,_=r[b].y;f[E*3]=m.position.x+m.right.x*w+m.up.x*_,f[E*3+1]=m.position.y+m.right.y*w+m.up.y*_,f[E*3+2]=m.position.z+m.right.z*w+m.up.z*_,g[E*2]=y*c,g[E*2+1]=b/(h-1)}if(x<i){const b=x*h,E=(x+1)*h;for(let w=0;w<h-1;w++){const _=b+w,S=b+w+1,P=E+w,O=E+w+1;v.push(_,S,P,S,O,P)}}}const d=new Ce;d.setAttribute("position",new he(f,3)),d.setAttribute("uv",new he(g,2)),d.setIndex(v),d.computeVertexNormals(),this.ownedGeometries.push(d);const M=new ut(d,a);M.receiveShadow=!0,this.group.add(M)}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),o=new le,r=new In,a=new I,c=new I(1,1,1),l=new I(0,1,0),u=10,h=[];for(let d=this.sStart+5;d<this.sEnd;d+=u)t.branchSide!=="root"&&d<22||h.push(d);if(h.length>0){const d=new An(e.catEyeGeometry,e.catEyeAmberMaterial,h.length),M=new An(e.catEyeGeometry,e.catEyeWhiteMaterial,h.length*2);for(let x=0;x<h.length;x++)t.sample(h[x],i),r.setFromAxisAngle(l,-i.heading),a.copy(i.position).addScaledVector(i.up,.068),o.compose(a,r,c),d.setMatrixAt(x,o),a.copy(i.position).addScaledVector(i.right,-3.45).addScaledVector(i.up,.068),o.compose(a,r,c),M.setMatrixAt(x*2,o),a.copy(i.position).addScaledVector(i.right,Qe-.25).addScaledVector(i.up,.068),o.compose(a,r,c),M.setMatrixAt(x*2+1,o);d.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,this.group.add(d,M)}const p=t.branchSide==="left"?1:t.branchSide==="right"?-1:0;let f=!1;for(let d=this.sStart+10;d<this.sEnd;d+=18){if(d<42||d>t.length-36||(t.sample(d,i),i.tunnelFactor>.1||Math.abs(i.portalDist)<6))continue;const M=Math.abs(i.curvature);if(M>.011){const x=i.curvature>0?-1:1;if(d<56&&x===p)continue;const y=i.position.clone().addScaledVector(i.right,x*(i.halfWidth+.78)),A=new se;A.position.copy(y),A.rotation.y=-i.heading+x*.14;const b=new Se(.036,.036,1.85,6),E=new Pt(.62,.82,.045);this.ownedGeometries.push(b,E);const w=new ut(b,e.signPostMaterial);w.position.set(0,.92,-.045);const _=new ut(E,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);_.position.set(0,1.62,0),A.add(w,_),this.group.add(A),!f&&M>.022&&(f=!0,this.placeConvexMirror(i,x,e))}}if(this.chunkIndex>=0&&this.chunkIndex%4===1){const d=this.sStart+Math.min(36,(this.sEnd-this.sStart)*.5);if(d>48&&d<t.length-45&&(t.sample(d,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>8)){const M=12+(t.id*5+this.chunkIndex)%88;this.placeKmSign(i,M,t.route.code,e,n)}}const g=t.sample(this.sStart),v=t.sample(this.sEnd),m=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const d of m)if(g.altitudeMeters<d&&v.altitudeMeters>=d||g.altitudeMeters>d&&v.altitudeMeters<=d){const M=dt((d-g.altitudeMeters)/(v.altitudeMeters-g.altitudeMeters||1),.15,.85),x=Rt(this.sStart,this.sEnd,M);x>45&&x<t.length-45&&(t.sample(x,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,d,e,n));break}}placeConvexMirror(t,e,n){const i=new se;i.position.copy(t.position).addScaledVector(t.right,e*(Qe+.92)),i.rotation.y=-t.heading+e*.42;const o=new Se(.05,.055,3.1,8),r=new Ei(.46,14,10,0,Math.PI*2,0,Math.PI*.56),a=new Ei(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(o,r,a);const c=new ut(o,n.signPostMaterial);c.position.y=1.55;const l=new ut(r,n.mirrorHoodMaterial);l.rotation.x=Math.PI*.5,l.position.set(0,2.75,.02);const u=new ut(a,n.mirrorGlassMaterial);u.rotation.x=Math.PI*.5,u.position.set(0,2.75,.06),i.add(c,l,u),this.group.add(i)}placeKmSign(t,e,n,i,o){const r=new se;r.position.copy(t.position).addScaledVector(t.right,Qe+.85),r.rotation.y=-t.heading-.12;const a=new Se(.04,.04,1.9,6),c=new Pt(.68,1.02,.05);this.ownedGeometries.push(a,c);const l=new It({map:o.getKmSignTexture(e,n),roughness:.48,metalness:.08});this.ownedMaterials.push(l);const u=new ut(a,i.signPostMaterial);u.position.set(0,.95,-.055);const h=new ut(c,l);h.position.set(0,1.72,0),r.add(u,h),this.group.add(r)}placeAltitudeMilestoneSign(t,e,n,i){const o=t.cliffSide>=0?-1:1,r=new se;r.position.copy(t.position).addScaledVector(t.right,o*(Qe+1.05)),r.rotation.y=-t.heading+o*.18;const a=new Se(.06,.065,2.5,6),c=new Pt(2.15,1.08,.09);this.ownedGeometries.push(a,c);const l=new It({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(l);const u=new ut(a,n.signPostMaterial);u.position.set(-.78,1.25,-.06);const h=new ut(a,n.signPostMaterial);h.position.set(.78,1.25,-.06);const p=new ut(c,l);p.position.set(0,2.25,0),r.add(u,h,p),this.group.add(r)}dispose(){for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let wc="",Po=null;function Sv(s){return Po&&wc===s||(wc=s,Po=new yh(s)),Po}function wv(s){const t=[];let e=0;for(let n=-s;n<=s;n++)for(let i=-s;i<=s;i++){const o=Math.sqrt(i*i+n*n);if(o<=s){const r=Math.max(.01,1-o/(s+.15));t.push({dx:i,dz:n,w:r}),e+=r}}for(const n of t)n.w/=e;return t}const bc=wv(2);function _h(s){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:o,droplets:r,thermalIterations:a,seed:c,roadSegments:l,tunnelPortals:u}=s,h=Sv(c),p=n/(i-1),f=i+o*2,g=f*f,v=t*n-o*p,m=e*n-o*p,d=new Float32Array(g),M=new Float32Array(g),x=new Float32Array(g),y=new Float32Array(g),A=new Float32Array(g),b=new Float32Array(g),E=new Float32Array(g),w=new Float32Array(g),_=new Float32Array(g),S=new Float32Array(g);for(let yt=0;yt<f;yt++){const Dt=m+yt*p,_t=yt*f;for(let Ft=0;Ft<f;Ft++){const Lt=v+Ft*p,kt=h.sampleFast(Lt,Dt),U=_t+Ft;S[U]=kt.y,x[U]=kt.streamMask,y[U]=kt.waterfallMask,A[U]=kt.alluvialFloorMask,b[U]=kt.alpineGrassFactor,E[U]=kt.gorgeFactor}}const P=3,O=2*P*p;for(let yt=0;yt<f;yt++){const Dt=m+yt*p,_t=yt*f,Ft=Math.max(0,yt-P),Lt=Math.min(f-1,yt+P),kt=Math.max(1,Lt-Ft)*p;for(let U=0;U<f;U++){const st=v+U*p,Q=Math.max(0,U-P),it=Math.min(f-1,U+P),xt=Math.max(1,it-Q)*p,mt=_t+U,Gt=(S[_t+it]-S[_t+Q])/(xt||O),Yt=(S[Lt*f+U]-S[Ft*f+U])/(kt||O),te=h.evalDendriticGully(st,Dt,Gt,Yt,A[mt],x[mt]),Wt=S[mt]-te.depth+te.fineMicro;d[mt]=Wt,M[mt]=Wt,w[mt]=te.gullyMask*.95}}const B=Ko(`${c}:${t}:${e}:erosion3`),q=jo(B),H=44,Y=.14,$=3.6,D=.03,K=.21,L=.26,F=.024,j=4.2,vt=2.8;for(let yt=0;yt<r;yt++){let Dt=3+q()*(f-7),_t=3+q()*(f-7),Ft=0,Lt=0,kt=1,U=1,st=0;for(let Q=0;Q<H;Q++){const it=Math.floor(Dt),xt=Math.floor(_t);if(it<2||it>=f-3||xt<2||xt>=f-3)break;const mt=Dt-it,Gt=_t-xt,Yt=xt*f+it,te=d[Yt],Wt=d[Yt+1],wt=d[Yt+f],Jt=d[Yt+f+1],we=(Wt-te)*(1-Gt)+(Jt-wt)*Gt,ue=(wt-te)*(1-mt)+(Jt-Wt)*mt,ae=te*(1-mt)*(1-Gt)+Wt*mt*(1-Gt)+wt*(1-mt)*Gt+Jt*mt*Gt;Ft=Ft*Y-we*(1-Y),Lt=Lt*Y-ue*(1-Y);const De=Math.sqrt(Ft*Ft+Lt*Lt);if(De<1e-5){const Oe=q()*Math.PI*2;Ft=Math.cos(Oe),Lt=Math.sin(Oe)}else Ft/=De,Lt/=De;const Ie=Dt+Ft,Ye=_t+Lt,_e=Math.floor(Ie),Ge=Math.floor(Ye);if(_e<2||_e>=f-3||Ge<2||Ge>=f-3)break;const He=Ie-_e,hn=Ye-Ge,Un=Ge*f+_e,gn=d[Un]*(1-He)*(1-hn)+d[Un+1]*He*(1-hn)+d[Un+f]*(1-He)*hn+d[Un+f+1]*He*hn-ae,Zn=Math.max(-gn*kt*U*$,D);if(st>Zn||gn>0){const Oe=gn>0?Math.min(gn,st):(st-Zn)*L;st-=Oe;const Tn=(1-mt)*(1-Gt),vn=mt*(1-Gt),R=(1-mt)*Gt,J=mt*Gt;d[Yt]+=Oe*Tn,d[Yt+1]+=Oe*vn,d[Yt+f]+=Oe*R,d[Yt+f+1]+=Oe*J,_[Yt]+=Oe*Tn,_[Yt+1]+=Oe*vn,_[Yt+f]+=Oe*R,_[Yt+f+1]+=Oe*J}else{const Oe=1-A[Yt]*.72,Tn=Math.min((Zn-st)*K,-gn*.8,vt)*Oe;for(let vn=0;vn<bc.length;vn++){const R=bc[vn],J=(xt+R.dz)*f+(it+R.dx),nt=Tn*R.w;d[J]-=nt,w[J]+=nt}st+=Tn}kt=Math.sqrt(Math.max(.05,kt*kt+Math.max(-2.5,-gn)*j)),U*=1-F,Dt=Ie,_t=Ye}}const N=p*1.38,V=.28,X=new Float32Array(g);for(let yt=0;yt<a;yt++){X.set(d);for(let Dt=2;Dt<f-2;Dt++){const _t=Dt*f;for(let Ft=2;Ft<f-2;Ft++){const Lt=_t+Ft,kt=d[Lt];let U=0,st=0;const Q=Lt-1,it=Lt+1,xt=Lt-f,mt=Lt+f,Gt=kt-d[Q],Yt=kt-d[it],te=kt-d[xt],Wt=kt-d[mt];if(Gt>N&&(st+=Gt-N,Gt>U&&(U=Gt)),Yt>N&&(st+=Yt-N,Yt>U&&(U=Yt)),te>N&&(st+=te-N,te>U&&(U=te)),Wt>N&&(st+=Wt-N,Wt>U&&(U=Wt)),st>.001){const wt=V*(U-N);if(X[Lt]-=wt,w[Lt]+=wt*.42,Gt>N){const Jt=wt*((Gt-N)/st);X[Q]+=Jt,_[Q]+=Jt*.48}if(Yt>N){const Jt=wt*((Yt-N)/st);X[it]+=Jt,_[it]+=Jt*.48}if(te>N){const Jt=wt*((te-N)/st);X[xt]+=Jt,_[xt]+=Jt*.48}if(Wt>N){const Jt=wt*((Wt-N)/st);X[mt]+=Jt,_[mt]+=Jt*.48}}}}d.set(X)}const W=8;for(let yt=0;yt<i;yt++){const Dt=Math.min(yt,i-1-yt),_t=qt(0,W,Dt),Lt=(yt+o)*f;for(let kt=0;kt<i;kt++){const U=Math.min(kt,i-1-kt),st=_t*qt(0,W,U);if(st<.999){const Q=Lt+(kt+o);d[Q]=Rt(M[Q],d[Q],st)}}}const G=new Float32Array(g),ct=new Float32Array(g),gt=new Float32Array(g);G.fill(1);const Mt=new Int32Array(g);for(let yt=0;yt<g;yt++)Mt[yt]=yt;Mt.sort((yt,Dt)=>d[Dt]-d[yt]);const Nt=[-1,0,1,-1,1,-1,0,1],At=[-1,-1,-1,0,0,1,1,1],z=[1.4142,1,1.4142,1,1,1.4142,1,1.4142],Qt=new Float32Array(8);for(let yt=0;yt<g;yt++){const Dt=Mt[yt],_t=Math.floor(Dt/f),Ft=Dt-_t*f;if(Ft===0||Ft===f-1||_t===0||_t===f-1)continue;const Lt=d[Dt];let kt=0,U=0,st=0;for(let Q=0;Q<8;Q++){const it=(_t+At[Q])*f+(Ft+Nt[Q]),xt=Lt-d[it];if(xt>0){const mt=(xt/z[Q])**1.45;Qt[Q]=mt,kt+=mt,U+=Nt[Q]/z[Q]*mt,st+=At[Q]/z[Q]*mt}else Qt[Q]=0}if(kt>1e-6){const Q=G[Dt],it=1/kt;for(let mt=0;mt<8;mt++)if(Qt[mt]>0){const Gt=(_t+At[mt])*f+(Ft+Nt[mt]);G[Gt]+=Q*Qt[mt]*it}const xt=Math.hypot(U,st)||1;ct[Dt]=U/xt,gt[Dt]=st/xt}else ct[Dt]=0,gt[Dt]=-1}for(let yt=1;yt<f-1;yt++){const Dt=yt*f;for(let _t=1;_t<f-1;_t++){const Ft=Dt+_t,Lt=x[Ft],kt=y[Ft],U=G[Ft],st=qt(.24,.9,Lt)*265,Q=qt(.18,.85,kt)*235,it=qt(230,580,U)*qt(.06,.42,Lt+kt)*150;G[Ft]=Math.max(st,Q)+it}}for(let yt=1;yt<i-1;yt++){const Dt=Math.min(yt,i-1-yt),_t=qt(0,6,Dt),Lt=(yt+o)*f;for(let kt=1;kt<i-1;kt++){const U=Math.min(kt,i-1-kt),st=_t*qt(0,6,U),Q=Lt+(kt+o),it=G[Q];if(it>85){const xt=Math.min(2,(it-85)/155*1.45)*st;d[Q]-=xt,w[Q]+=xt*.48}}}const at=new Float32Array(g),ft=new Uint8Array(g);if(l.length>0)for(let _t=1;_t<f-1;_t++){const Ft=m+_t*p,Lt=_t*f;for(let kt=1;kt<f-1;kt++){const U=v+kt*p,st=Lt+kt;let Q=!1;if(u.length>0){for(let Wt=0;Wt<u.length;Wt++){const wt=u[Wt],Jt=U-wt.x,we=Ft-wt.z;if(Jt*Jt+we*we>324)continue;const ue=Jt*wt.dirX+we*wt.dirZ,ae=Math.abs(Jt*wt.rightX+we*wt.rightZ);if(ue>=-3.6&&ue<=8.2&&ae<=wt.halfWidth+3.4){ft[st]=1,d[st]=Math.max(d[st],wt.y+8.3),G[st]=0,Q=!0;break}}if(!Q)for(let Wt=0;Wt<u.length;Wt++){const wt=u[Wt],Jt=U-wt.x,we=Ft-wt.z;if(Jt*Jt+we*we>1024)continue;const ue=Jt*wt.dirX+we*wt.dirZ,ae=Math.abs(Jt*wt.rightX+we*wt.rightZ);if(ue>7&&ue<=22&&ae<=wt.halfWidth+11.2){const De=d[st],Ie=qt(7,21.5,ue),Ye=qt(wt.halfWidth+3.5,wt.halfWidth+11.2,ae),_e=Math.max(Ie,Ye),Ge=Rt(wt.y+8.35,Math.max(De,wt.y+8.1),_e);d[st]=Math.max(Ge,wt.y+8),ae<wt.halfWidth+6&&(G[st]=0),Q=!0;break}if(ue>=-4&&ue<=8.5&&ae>wt.halfWidth+3.4&&ae<=wt.halfWidth+13){const De=d[st],Ie=qt(wt.halfWidth+3.4,wt.halfWidth+12.2,ae),Ye=qt(-4,5,ue),_e=Rt(wt.y-.35,wt.y+8.3,Ye),Ge=Rt(_e,Math.max(De,wt.y+1.5),Ie);d[st]=Math.max(Ge,wt.y-.35),at[st]=Math.max(at[st],(1-Ie)*.85),Q=!0;break}}}if(Q)continue;let it=1156,xt=0,mt=0,Gt=0,Yt=-999,te=3.7;for(let Wt=0;Wt<l.length;Wt++){const wt=l[Wt],Jt=Math.min(wt.x0,wt.x1)-34,we=Math.max(wt.x0,wt.x1)+34;if(U<Jt||U>we)continue;const ue=Math.min(wt.z0,wt.z1)-34,ae=Math.max(wt.z0,wt.z1)+34;if(Ft<ue||Ft>ae)continue;const De=wt.x1-wt.x0,Ie=wt.z1-wt.z0,Ye=De*De+Ie*Ie||1,_e=dt(((U-wt.x0)*De+(Ft-wt.z0)*Ie)/Ye,0,1),Ge=wt.x0+De*_e,He=wt.z0+Ie*_e,hn=(U-Ge)*(U-Ge)+(Ft-He)*(Ft-He);hn<it&&(it=hn,xt=Rt(wt.y0,wt.y1,_e),mt=Rt(wt.isBridge0,wt.isBridge1,_e),Gt=Rt(wt.isTunnel0,wt.isTunnel1,_e),Yt=Rt(wt.portalDist0,wt.portalDist1,_e),te=wt.halfWidth)}if(it<1156){const Wt=Math.sqrt(it),wt=d[st];if(Gt>.35){if(Yt>=-2.5&&Yt<=7.8&&Wt<=te+3.2){ft[st]=1,d[st]=Math.max(wt,xt+8.2),G[st]=0;continue}if(Wt<te+5.2&&wt<xt+7.8){const ue=qt(te+1.6,te+5.2,Wt);d[st]=Rt(xt+7.8,wt,ue)}continue}if(mt>.35&&wt<xt-1.5)continue;const Jt=wt>xt-.15,we=Jt?te+2.35:te+1.65;if(Wt<=we){const ue=xt-.34,ae=Math.max(0,wt-ue);d[st]=mt>.35?Math.min(wt,ue):ue,at[st]=dt(ae*.32,0,1),mt<.35&&(G[st]=0)}else{const ue=Wt-we,ae=xt-.34,De=Math.max(0,wt-ae),Ie=34-we-.5,Ye=Jt?dt(13+Math.max(0,De-5.5)*1.12,13,Ie):14.5,_e=qt(0,Ye,ue),Ge=Jt?Math.pow(_e,1.32):Math.pow(_e,.86),He=Rt(ae,wt,Ge);d[st]=mt>.35?Math.min(wt,He):He,ue<6&&mt<.35&&(G[st]*=qt(1.2,6,ue)),Jt&&wt-He>.25&&(at[st]=dt((1-_e*.85)*qt(.25,3,De),0,1))}}}}const et=i*i,Tt=new Float32Array(et),rt=new Float32Array(et*3),C=new Float32Array(et),T=new Float32Array(et),Z=new Float32Array(et),lt=new Float32Array(et),pt=new Float32Array(et),ht=new Float32Array(et),Vt=new Float32Array(et),Ct=new Float32Array(et),Ot=new Float32Array(et),ee=new Float32Array(et),St=new Uint8Array(et),Bt=p*2;for(let yt=0;yt<i;yt++){const _t=(yt+o)*f,Ft=yt*i;for(let Lt=0;Lt<i;Lt++){const kt=Lt+o,U=_t+kt,st=Ft+Lt;Tt[st]=d[U],C[st]=w[U],T[st]=_[U],Z[st]=G[U],lt[st]=ct[U],pt[st]=gt[U],ht[st]=at[U],Vt[st]=A[U],Ct[st]=b[U],Ot[st]=E[U],ee[st]=y[U],St[st]=ft[U];const Q=(d[U+1]-d[U-1])/Bt,it=(d[U+f]-d[U-f])/Bt,xt=1/Math.sqrt(Q*Q+1+it*it);rt[st*3]=-Q*xt,rt[st*3+1]=xt,rt[st*3+2]=-it*xt}}return{jobId:s.jobId,tx:t,tz:e,gridVerts:i,heights:Tt,normals:rt,erosion:C,sediment:T,flow:Z,flowDirX:lt,flowDirZ:pt,roadCut:ht,alluvialFloor:Vt,alpineGrass:Ct,gorgeMask:Ot,waterfall:ee,tunnelHole:St}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=s=>{const t=_h(s.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.alpineGrass.buffer,t.gorgeMask.buffer,t.waterfall.buffer,t.tunnelHole.buffer])});const Ne=256,pi=97,bv=14,Do=112,Tv=new k("#2c3336"),Ev=new k("#585a54"),Av=new k("#8e7a56"),Tc=new k("#1d3a20"),Cv=new k("#1e3821"),Ec=new k("#2f4f28"),Ac=new k("#536a2d"),Rv=new k("#928c45"),Pv=new k("#455a32"),Dv=new k("#6b706c"),Iv=new k("#2c3438");class Lv{root=new se;assets;network;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];jobCounter=1;generationEpoch=1;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.network=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){for(let e=0;e<2;e++){const n=new Worker(new URL("/mountain/assets/ErosionWorker-1p3ypy4D.js",import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}}getDropletCount(){return this.quality.id==="ultra"?12e3:this.quality.id==="low"?5500:8500}getTileRadius(){return this.quality.id==="ultra"?3:2}getCoverageRadiusMeters(){return(this.getTileRadius()+.5)*Ne}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.network=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/Ne),n=Math.floor(t.z/Ne),i=`${e},${n}`;if(!this.tiles.has(i)){const o=this.createTileRequest(e,n,Math.min(this.getDropletCount(),4200)),r=_h(o);this.mountTileFromResponse(r)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/Ne),i=Math.floor(t.z/Ne);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const o=this.getTileRadius(),r=o+1;for(const[a,c]of this.tiles.entries())(Math.abs(c.tx-n)>r||Math.abs(c.tz-i)>r)&&(this.disposeTile(c),this.tiles.delete(a));this.pendingQueue=this.pendingQueue.filter(a=>{const c=Math.abs(a.request.tx-n)<=o&&Math.abs(a.request.tz-i)<=o;return c||this.inflightKeys.delete(a.key),c});for(let a=-o;a<=o;a++)for(let c=-o;c<=o;c++){const l=n+c,u=i+a,h=`${l},${u}`;if(this.tiles.has(h)||this.inflightKeys.has(h))continue;this.inflightKeys.add(h);const p=this.createTileRequest(l,u,this.getDropletCount()),f=c*c+a*a;this.pendingQueue.push({key:h,request:p,distSq:f})}this.pendingQueue.sort((a,c)=>a.distSq-c.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*Ne,o=i+Ne,r=e*Ne,a=r+Ne,c=this.network.getSegmentsForTileBounds(i,o,r,a,78),l=this.network.getTunnelPortalsForTileBounds(i,o,r,a,78);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:Ne,gridVerts:pi,padCells:bv,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:c,tunnelPortals:l}}pumpWorkerQueue(){for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0,this.workers[t].postMessage(e.request)}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/Ne),i=Math.floor(e/Ne),o=this.tiles.get(`${n},${i}`);if(!o)return 0;const r=Ne/(pi-1),a=dt(Math.round((t-n*Ne)/r),0,pi-1),c=dt(Math.round((e-i*Ne)/r),0,pi-1);let l=0;for(let u=-20;u<=20;u+=5){const h=dt(c+u,0,pi-1);for(let p=-20;p<=20;p+=5){const f=dt(a+p,0,pi-1),g=o.flow[h*pi+f];g>l&&(l=g)}}return qt(Do,250,l)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:o,normals:r,erosion:a,sediment:c,flow:l,flowDirX:u,flowDirZ:h,roadCut:p,alluvialFloor:f,alpineGrass:g,gorgeMask:v,waterfall:m,tunnelHole:d}=t,M=`${e},${n}`,x=new se,y=[],A=Ne/(i-1),b=e*Ne,E=n*Ne,w=jo(Ko(`${this.seed}:${e}:${n}:deco3`)),_=i*i,S=new Float32Array(_*3),P=new Float32Array(_*2),O=[];for(let F=0;F<i;F++){const j=E+F*A,vt=F*i;for(let N=0;N<i;N++){const V=vt+N,X=b+N*A;S[V*3]=X,S[V*3+1]=o[V],S[V*3+2]=j,P[V*2]=N/(i-1),P[V*2+1]=F/(i-1)}}for(let F=0;F<i-1;F++){const j=F*i,vt=(F+1)*i;for(let N=0;N<i-1;N++){const V=j+N,X=j+N+1,W=vt+N,G=vt+N+1;d[V]||d[X]||d[W]||d[G]||O.push(V,W,X,X,W,G)}}const B=new Ce;B.setAttribute("position",new he(S,3)),B.setAttribute("normal",new he(r,3)),B.setAttribute("uv",new he(P,2)),B.setIndex(O);const q=B.attributes.normal,H=new Float32Array(_*3),Y=new k,$=new k;for(let F=0;F<_;F++){const j=o[F],vt=q.getY(F),N=1-dt(vt,0,1),V=ln+j,X=a[F],W=c[F],G=l[F],ct=p[F],gt=f[F],Mt=g[F],Nt=v[F],At=V+Mt*210-Nt*125;if(At<2840){const et=qt(2350,2840,At);Y.copy(Cv).lerp(Ec,et*.78)}else if(At<3060){const et=qt(2840,3060,At);Y.copy(Ec).lerp(Ac,et)}else{const et=qt(3060,3360,At);Y.copy(Ac).lerp(Rv,.28+et*.62)}if(gt>.05){Y.lerp(Pv,gt*.72);const et=gt*qt(28,95,G+W*35);Y.lerp(Dv,et*.58)}const z=dt(qt(.18,1.2,W)*.42+qt(.32,.9,X)*.36,0,.68);Y.lerp(Tc,z);const Qt=dt(qt(.24-Nt*.06,.52,N)+qt(1.2,3,X)*.35+ct*.88,0,1);$.copy(Tv).lerp(Ev,dt(.22+(1-ct)*.48,0,.85));const at=qt(1.2,3.4,X)*qt(.16,.44,N);$.lerp(Av,at*.72),ct>.12&&$.lerp(Tc,dt((vt-.14)*.78,0,.48)),Y.lerp($,Qt);const ft=qt(55,130,G);Y.lerp(Iv,ft*.85),H[F*3]=Y.r,H[F*3+1]=Y.g,H[F*3+2]=Y.b}B.setAttribute("color",new he(H,3)),y.push(B);const D=new ut(B,this.assets.terrainMaterial);D.receiveShadow=!0,x.add(D);const K=this.buildFlowWaterGeometry(i,b,E,A,o,l,u,h,q);if(K){y.push(K);const F=new ut(K,this.assets.streamMaterial);F.renderOrder=1,x.add(F)}const L=this.network.getSegmentsForTileBounds(b,b+Ne,E,E+Ne,16);this.scatterRichTaiwanEcology(x,b,E,A,i,o,a,l,p,f,g,v,m,q,L,w),this.root.add(x),this.tiles.set(M,{key:M,tx:e,tz:n,group:x,heights:o,flow:l,geometries:y})}buildFlowWaterGeometry(t,e,n,i,o,r,a,c,l){const u=[],h=[],p=[],f=[],g=[],v=new Int32Array(t*t).fill(-1);let m=0;const d=x=>{let y=v[x];if(y!==-1)return y;y=m++,v[x]=y;const A=Math.floor(x/t),b=x-A*t,E=e+b*i,w=n+A*i,_=r[x],S=dt((_-Do*.62)/145,0,1),P=l.getY(x),O=(1-dt(P,0,1))*.32,B=Rt(-.45,.48,qt(0,.36,S))+O;return u.push(E,o[x]+B,w),h.push(l.getX(x),P,l.getZ(x)),p.push(a[x],c[x]),f.push(S),y};for(let x=0;x<t-1;x++){const y=x*t,A=(x+1)*t;for(let b=0;b<t-1;b++){const E=y+b,w=y+b+1,_=A+b,S=A+b+1;if(Math.max(r[E],r[w],r[_],r[S])<Do)continue;const O=d(E),B=d(w),q=d(_),H=d(S);g.push(O,q,B,B,q,H)}}if(g.length===0)return null;const M=new Ce;return M.setAttribute("position",new ye(u,3)),M.setAttribute("normal",new ye(h,3)),M.setAttribute("aFlowDir",new ye(p,2)),M.setAttribute("aFlowFlux",new ye(f,1)),M.setIndex(g),M}scatterRichTaiwanEcology(t,e,n,i,o,r,a,c,l,u,h,p,f,g,v,m){const d=[],M=[],x=[],y=[],A=[],b=[],E=[],w=[],_=[],S=[],P=(L,F)=>{const j=dt(Math.floor(L),0,o-2),vt=dt(Math.floor(F),0,o-2),N=L-j,V=F-vt,X=vt*o+j,W=X+1,G=X+o,ct=G+1,gt=r[X]*(1-N)*(1-V)+r[W]*N*(1-V)+r[G]*(1-N)*V+r[ct]*N*V,Mt=Math.min(r[X],r[W],r[G],r[ct]),Nt=g.getY(X)*(1-N)*(1-V)+g.getY(W)*N*(1-V)+g.getY(G)*(1-N)*V+g.getY(ct)*N*V,At=Math.max(a[X],a[W],a[G],a[ct]),z=Math.max(c[X],c[W],c[G],c[ct]),Qt=Math.max(l[X],l[W],l[G],l[ct]),at=Math.max(u[X],u[W],u[G],u[ct]),ft=Math.max(h[X],h[W],h[G],h[ct]),et=Math.max(p[X],p[W],p[G],p[ct]),Tt=Math.max(f[X],f[W],f[G],f[ct]);return{h:gt,minH:Mt,slope:1-dt(Nt,0,1),er:At,fl:z,cut:Qt,alluvial:at,grassP:ft,gorgeP:et,wf:Tt}},O=(L,F,j)=>{for(let vt=0;vt<v.length;vt++){const N=v[vt],V=Math.max(j,N.halfWidth+j-3.7),X=Math.min(N.x0,N.x1)-V-4,W=Math.max(N.x0,N.x1)+V+4;if(L<X||L>W)continue;const G=Math.min(N.z0,N.z1)-V-4,ct=Math.max(N.z0,N.z1)+V+4;if(F<G||F>ct)continue;const gt=N.x1-N.x0,Mt=N.z1-N.z0,Nt=gt*gt+Mt*Mt||1,At=dt(((L-N.x0)*gt+(F-N.z0)*Mt)/Nt,0,1),z=Rt(N.isTunnel0,N.isTunnel1,At),Qt=Rt(N.portalDist0,N.portalDist1,At);if(z>.5&&Qt>16)continue;const at=N.x0+gt*At,ft=N.z0+Mt*At,et=z>.5?V+6.5:V;if((L-at)*(L-at)+(F-ft)*(F-ft)<et*et)return!0}return!1},B=Math.round(280*this.quality.treeMultiplier);for(let L=0;L<B;L++){const F=1+m()*(o-3),j=1+m()*(o-3),vt=e+F*i,N=n+j*i;if(O(vt,N,8.2))continue;const V=P(F,j);if(V.fl>90||V.slope>.44||V.cut>.35||V.alluvial>.45)continue;const X=ln+V.h,W=(1-qt(2780,3020,X))*(1-V.grassP*.72);if(m()>W)continue;const G=.85+m()*.65,ct=.82+m()*.24;d.push({pos:new I(vt,V.minH-.85,N),rotY:m()*Math.PI*2,sx:G*(.9+m()*.25),sy:G*(.92+m()*.38),tint:new k(ct*.9,ct*1.04,ct*.92)})}const q=Math.round(2650*this.quality.treeMultiplier);for(let L=0;L<q;L++){const F=1+m()*(o-3),j=1+m()*(o-3),vt=e+F*i,N=n+j*i;if(O(vt,N,6.2))continue;const V=P(F,j);if(V.fl>95||V.slope>.48||V.er>3.6||V.cut>.42||V.alluvial>.45&&m()<.72)continue;const X=ln+V.h,W=Rt(3220,2940,V.grassP),G=1-qt(W-180,W+120,X);if(m()>G)continue;const ct=Rt(1.24,.68,qt(2400,3260,X)),gt=(.72+m()*.68)*ct,Mt=.8+m()*.32,Nt=qt(2620,3050,X)*.56+.34;if(m()<Nt)M.push({pos:new I(vt,V.minH-.6,N),rotY:m()*Math.PI*2,sx:gt*(.88+m()*.28),sy:gt*(.88+m()*.36),tint:new k(Mt*(.86+m()*.14),Mt*1.02,Mt*(.88+m()*.12))});else{const z=m()<.18?new k(Mt*1.24,Mt*1.02,Mt*.58):new k(Mt*(.88+m()*.14),Mt*1.05,Mt*(.84+m()*.14));x.push({pos:new I(vt,V.minH-.65,N),rotY:m()*Math.PI*2,sx:gt*(.92+m()*.42),sy:gt*(.82+m()*.38),tint:z})}}const H=Math.round(1650*this.quality.grassMultiplier);for(let L=0;L<H;L++){let F,j;if(v.length>0&&L<H*.55){const gt=v[Math.floor(m()*v.length)],Mt=m(),Nt=Rt(gt.x0,gt.x1,Mt)+(m()-.5)*32,At=Rt(gt.z0,gt.z1,Mt)+(m()-.5)*32;if(F=(Nt-e)/i,j=(At-n)/i,F<1||F>o-3||j<1||j>o-3)continue}else F=1+m()*(o-3),j=1+m()*(o-3);const vt=e+F*i,N=n+j*i;if(O(vt,N,4.35))continue;const V=P(F,j);if(V.fl>130||V.slope>.58)continue;const X=ln+V.h,W=1-qt(2900,3150,X)+V.wf*.6;if(m()>W)continue;const G=.72+m()*1.15,ct=.8+m()*.32;y.push({pos:new I(vt,V.minH-.14,N),rotY:m()*Math.PI*2,sx:G*(.88+m()*.35),sy:G*(.78+m()*.42),tint:new k(ct*.86,ct*1.08,ct*.82)})}const Y=Math.round(920*this.quality.treeMultiplier);for(let L=0;L<Y;L++){const F=1+m()*(o-3),j=1+m()*(o-3),vt=e+F*i,N=n+j*i;if(O(vt,N,4.7))continue;const V=P(F,j);if(V.fl>110||V.slope>.48||V.cut>.55)continue;const X=ln+V.h,W=.65+m()*1.15,G=(X>2980||V.grassP>.55)&&m()>.52,ct=.84+m()*.28;A.push({pos:new I(vt,V.minH-.35,N),rotY:m()*Math.PI*2,sx:W*(.85+m()*.42),sy:W*(.68+m()*.44),tint:G?new k(ct*1.14,ct*1.04,ct*.7):new k(ct*.9,ct*1.04,ct*.88)})}const $=Math.round(1850*this.quality.grassMultiplier);for(let L=0;L<$;L++){let F,j;if(v.length>0&&L<$*.45){const gt=v[Math.floor(m()*v.length)],Mt=m(),Nt=Rt(gt.x0,gt.x1,Mt)+(m()-.5)*44,At=Rt(gt.z0,gt.z1,Mt)+(m()-.5)*44;if(F=(Nt-e)/i,j=(At-n)/i,F<1||F>o-3||j<1||j>o-3)continue}else F=1+m()*(o-3),j=1+m()*(o-3);const vt=e+F*i,N=n+j*i;if(O(vt,N,4.3))continue;const V=P(F,j);if(V.fl>110||V.slope>.52||V.cut>.52)continue;const X=ln+V.h,W=.85+m()*1.05,G=dt(qt(2820,3200,X)+V.grassP*.4,0,1),ct=.88+m()*.26;b.push({pos:new I(vt,V.minH-.16,N),rotY:m()*Math.PI*2,sx:W*(.95+m()*.52),sy:W*(.8+m()*.55),tint:new k(ct*Rt(.88,1.15,G),ct*Rt(1.04,1.02,G),ct*Rt(.8,.72,G))})}const D=Math.round(95*this.quality.treeMultiplier);for(let L=0;L<D;L++){const F=1+m()*(o-3),j=1+m()*(o-3),vt=e+F*i,N=n+j*i;if(O(vt,N,6.2))continue;const V=P(F,j);if(V.er<.4&&V.gorgeP<.45||V.slope>.42)continue;const X=.55+m()*1.35,W=.76+m()*.32;E.push({pos:new I(vt,V.minH-X*.42,N),rotY:m()*Math.PI*2,sx:X*(.85+m()*.48),sy:X*(.58+m()*.42),tint:new k(W*1.02,W,W*.98)})}let K=0;for(let L=2;L<o-2;L+=2)for(let F=2;F<o-2;F+=2){const j=L*o+F,vt=c[j],N=f[j],V=1-dt(g.getY(j),0,1);if(N>.32&&V>.24&&K<14&&m()<.25){const At=e+F*i,z=n+L*i;O(At,z,8)||(K++,S.push({pos:new I(At,r[j]+4.5,z),rotY:m()*Math.PI*2,sx:.75+m()*.95,sy:.75+m()*.95,tint:new k(1,1,1)}))}if(vt<Do||m()>.34)continue;const X=F+(m()-.5),W=L+(m()-.5),G=e+X*i,ct=n+W*i;if(O(G,ct,6.5))continue;const gt=P(X,W);if(gt.slope>.36)continue;const Mt=.55+m()*1.15,Nt=.8+m()*.28;w.push({pos:new I(G,gt.minH-Mt*.38,ct),rotY:m()*Math.PI*2,sx:Mt*(.85+m()*.45),sy:Mt*(.52+m()*.36),tint:new k(Nt,Nt*1.02,Nt*1.05)})}if(m()<.16)for(let L=0;L<18;L++){const F=6+m()*(o-12),j=6+m()*(o-12),vt=e+F*i,N=n+j*i;if(O(vt,N,22))continue;const V=P(F,j);if(ln+V.h>2920&&V.slope<.16&&V.fl<35&&V.grassP>.25){_.push({pos:new I(vt,V.minH+.1,N),rotY:m()*Math.PI*2,sx:1,sy:1,tint:new k(1,1,1)});break}}if(this.addInstanced(t,this.assets.cypressTrunkGeometry,this.assets.cypressBarkMaterial,d,this.quality.shadowsEnabled,!1),this.addInstanced(t,this.assets.cypressFoliageGeometry,this.assets.broadleafFoliageMaterial,d,this.quality.shadowsEnabled,!0),this.addInstanced(t,this.assets.firTrunkGeometry,this.assets.cypressBarkMaterial,M,!1,!1),this.addInstanced(t,this.assets.firFoliageGeometry,this.assets.firFoliageMaterial,M,this.quality.shadowsEnabled,!0),this.addInstanced(t,this.assets.broadleafTrunkGeometry,this.assets.cypressBarkMaterial,x,!1,!1),this.addInstanced(t,this.assets.broadleafFoliageGeometry,this.assets.broadleafFoliageMaterial,x,this.quality.shadowsEnabled,!0),this.addInstanced(t,this.assets.fernGeometry,this.assets.fernMaterial,y,!1,!0),this.addInstanced(t,this.assets.juniperGeometry,this.assets.juniperMaterial,A,!1,!0),this.addInstanced(t,this.assets.grassGeometry,this.assets.grassMaterial,b,!1,!0),this.addInstanced(t,this.assets.boulderGeometry,this.assets.boulderMaterial,E,!1,!0),this.addInstanced(t,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,w,!1,!0),this.addInstanced(t,this.assets.cabinGeometry,this.assets.cabinMaterial,_,this.quality.shadowsEnabled,!1),S.length>0){const L=this.addInstanced(t,this.assets.waterfallSprayGeometry,this.assets.waterfallSprayMaterial,S,!1,!1);L&&(L.renderOrder=3)}}addInstanced(t,e,n,i,o,r){if(i.length===0)return null;const a=new An(e,n,i.length),c=new le,l=new In,u=new I,h=new I(0,1,0);for(let p=0;p<i.length;p++){const f=i[p];l.setFromAxisAngle(h,f.rotY),u.set(f.sx,f.sy,f.sx),c.compose(f.pos,l,u),a.setMatrixAt(p,c),r&&a.setColorAt(p,f.tint)}return a.instanceMatrix.needsUpdate=!0,r&&a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.castShadow=o,a.receiveShadow=!1,t.add(a),a}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function Fv(){const s={uTime:{value:0},uSunDir:{value:new I(.4,.55,-.6)},uSunColor:{value:new k("#fff2dc")},uSkyColor:{value:new k("#7ca8d6")},uGroundBounce:{value:new k("#30402d")},uFogColor:{value:new k("#9db9cc")},uFogDensity:{value:55e-5},uMistBaseY:{value:400},uMistBandStrength:{value:.5},uRainFactor:{value:0},uNightFactor:{value:0},uCloudBandY:{value:490},uCloudBandIntensity:{value:.65},uCloudTopColor:{value:new k("#eef2f6")}};return{material:new en({uniforms:s,side:Yn,depthWrite:!0,vertexShader:`
      attribute vec3 aBiome; // (altNorm, alpineGrassFactor, gorgeFactor)
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vBiome;

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vBiome = aBiome;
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

      ${Ln}
      ${Qo}

      void main() {
        vec3 baseN = normalize(vWorldNormal);

        // 1. High-frequency analytical micro-ridge normal detail so distant mountains NEVER look low-poly!
        float n0 = wFbm(vWorldPos.xz * 0.0085);
        float nx = wFbm((vWorldPos.xz + vec2(12.0, 0.0)) * 0.0085);
        float nz = wFbm((vWorldPos.xz + vec2(0.0, 12.0)) * 0.0085);
        vec3 detailGrad = vec3((n0 - nx) * 1.45, 0.0, (n0 - nz) * 1.45);
        vec3 N = normalize(baseN + detailGrad * (1.0 - smoothstep(2800.0, 7800.0, length(vWorldPos - cameraPosition)) * 0.5));

        float slope = 1.0 - clamp(N.y, 0.0, 1.0);
        float altNorm = vBiome.x;      // 0 = 2,200m gorge -> 1 = 3,600m summit
        float grassProv = vBiome.y;    // sweeping Yushan cane ridge province
        float gorgeProv = vBiome.z;    // steep slate canyon province

        // 2. Authentic Taiwan Central Mountain Range Palette (matches Photos 2, 4, 8, 10!)
        vec3 colDeepFir      = vec3(0.095, 0.175, 0.125); // Deep dark Taiwan Fir/Hemlock valley forest
        vec3 colCloudForest  = vec3(0.145, 0.245, 0.145); // Humid mid-elevation cloud forest
        vec3 colBambooGreen  = vec3(0.295, 0.375, 0.175); // Lush Yushan cane lower border
        vec3 colBambooGold   = vec3(0.510, 0.485, 0.245); // Iconic sunlit golden-olive alpine bamboo ridge (Photo 8 & 10!)
        vec3 colSlateCliff   = vec3(0.255, 0.275, 0.285); // Fractured dark metamorphic slate peaks
        vec3 colScreePale    = vec3(0.455, 0.440, 0.375); // Exposed alpine slate scree (Photo 6!)

        float macroPatch = wFbm3(vWorldPos.xz * 0.0032);
        // Sharp natural ecotone between dark conifer valleys & golden-green Yushan cane crests (Photo 8!)
        float treelineShift = (macroPatch - 0.5) * 0.22 + grassProv * 0.24 - gorgeProv * 0.16;
        float bambooMask = smoothstep(0.42, 0.62, altNorm + treelineShift) * (1.0 - smoothstep(0.32, 0.55, slope));

        vec3 forestCol = mix(colDeepFir, colCloudForest, smoothstep(0.12, 0.52, altNorm + macroPatch * 0.2));
        // Subtle ochre/autumn foliage flecks on misty steep flanks (Photo 2!)
        float autumnFleck = smoothstep(0.64, 0.84, wVNoise(vWorldPos.xz * 0.018)) * (1.0 - bambooMask);
        forestCol = mix(forestCol, vec3(0.34, 0.29, 0.14), autumnFleck * 0.35);

        vec3 bambooCol = mix(colBambooGreen, colBambooGold, smoothstep(0.35, 0.85, macroPatch + altNorm * 0.35));
        vec3 albedo = mix(forestCol, bambooCol, bambooMask);

        // Exposed steep metamorphic slate rock & high-altitude craggy ridges
        float rockMask = clamp(smoothstep(0.26, 0.54, slope) + gorgeProv * smoothstep(0.18, 0.42, slope) * 0.45, 0.0, 1.0);
        vec3 rockCol = mix(colSlateCliff, colScreePale, smoothstep(0.58, 0.92, altNorm) * (0.35 + 0.65 * macroPatch));
        albedo = mix(albedo, rockCol, rockMask);

        // Damp rain darkening on distant forests & cliffs
        albedo *= mix(1.0, 0.66, uRainFactor);

        // 3. Physical Sun + Alpine Hemisphere Lighting
        vec3 sunDir = normalize(uSunDir);
        float NdotL = max(dot(N, sunDir), 0.0);
        float wrapDiff = max((dot(N, sunDir) + 0.22) / 1.22, 0.0);
        float sunStrength = mix(1.0, 0.34, uRainFactor) * (1.0 - uNightFactor * 0.82);

        vec3 hemi = mix(uGroundBounce, uSkyColor, N.y * 0.5 + 0.5) * mix(0.62, 0.48, uRainFactor);
        vec3 direct = uSunColor * (NdotL * 0.95 + wrapDiff * 0.25) * sunStrength;
        vec3 lit = albedo * (hemi + direct);

        // 4. Iconic Drifting Valley Cloud Ribbon clinging between distant mountain ridges (Photo 10 & Photo 2!)
        float dist = length(vWorldPos - cameraPosition);
        float cloudBeltH = abs(vWorldPos.y - uCloudBandY) / mix(115.0, 210.0, uRainFactor);
        float cloudBelt = exp(-cloudBeltH * cloudBeltH * 2.2);
        float cloudNoise = wFbm(vWorldPos.xz * 0.0014 + vec2(uTime * 0.008, -uTime * 0.005));
        float cloudRibbon = smoothstep(0.34, 0.78, cloudNoise) * cloudBelt * uCloudBandIntensity * smoothstep(380.0, 1500.0, dist);
        lit = mix(lit, uCloudTopColor, clamp(cloudRibbon * 0.86, 0.0, 0.88));

        // 5. Layered Atmospheric Perspective + Humid Taiwanese Mountain Rain Mist!
        float mistAmt = computeTaiwanMountainMist(
          vWorldPos,
          cameraPosition,
          uFogDensity * 0.82, // slightly clearer aerial depth so receding 6-8km peaks layer like ink wash!
          uMistBaseY,
          uMistBandStrength * 1.15,
          uTime
        );
        // Subtle blue-slate Rayleigh aerial shift with distance for dramatic layered mountain ranges!
        vec3 aerialTint = mix(uFogColor, mix(uFogColor, uSkyColor * 0.78, 0.32), smoothstep(1200.0, 6500.0, dist) * (1.0 - uRainFactor * 0.7));
        // Soft edge fade near outer 8.4km clipmap border so horizon merges seamlessly into sky dome
        float farEdgeFade = smoothstep(6600.0, 8400.0, dist);
        float finalFog = clamp(max(mistAmt, farEdgeFade), 0.0, 1.0);

        vec3 finalCol = mix(lit, aerialTint, finalFog);
        gl_FragColor = vec4(finalCol, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:s}}function Cs(s,t,e){const n=`wuling-foliage-${e.swayStrength.toFixed(3)}-${e.swayHeightScale.toFixed(2)}-${e.sssStrength.toFixed(3)}`;s.customProgramCacheKey=()=>n,s.onBeforeCompile=i=>{i.uniforms.uTime=t.uTime,i.uniforms.uRainFactor=t.uRainFactor,i.uniforms.uFogFactor=t.uFogFactor,i.uniforms.uSunDir=t.uSunDir,i.uniforms.uSunColor=t.uSunColor,i.uniforms.uMistBaseY=t.uMistBaseY,i.uniforms.uMistBandStrength=t.uMistBandStrength,i.uniforms.uMistColor=t.uMistColor,i.uniforms.uFogDensity=t.uFogDensity;const o=e.swayStrength.toFixed(4),r=(1/Math.max(.25,e.swayHeightScale)).toFixed(4),a=e.sssStrength.toFixed(4);i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         uniform float uRainFactor;
         varying vec3 vFolWorldPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         float tipFactor = clamp(position.y * ${r}, 0.0, 1.0);
         #ifdef USE_INSTANCING
           vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
         #else
           vec3 instOrigin = vec3(0.0);
         #endif
         float gust = 1.0 + uRainFactor * 0.72;
         float primaryWind = sin(uTime * 1.65 + instOrigin.x * 0.17 + instOrigin.z * 0.13) * ${o};
         float flutter = cos(uTime * 3.4 + instOrigin.z * 0.31 + position.x * 1.4) * (${o} * 0.28);
         float bend = (primaryWind + flutter) * gust * tipFactor * tipFactor;
         transformed.x += bend;
         transformed.z += bend * 0.62;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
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
         ${Ln}
         ${Qo}`).replace("#include <color_fragment>",`#include <color_fragment>
         // Deepen wet foliage richness during humid Taiwanese mountain rain/fog (Photos 1, 2, 3!)
         float folWet = clamp(uRainFactor * 0.9 + uFogFactor * 0.32, 0.0, 1.0);
         diffuseColor.rgb *= mix(vec3(1.0), vec3(0.68, 0.80, 0.76), folWet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         roughnessFactor = mix(roughnessFactor, 0.36, clamp(uRainFactor * 0.95 + uFogFactor * 0.25, 0.0, 1.0));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
         // Warm backlit leaf subsurface scattering (SSS) when sun shines through ferns & alpine bamboo!
         vec3 fViewDir = normalize(vFolWorldPos - cameraPosition);
         float backLit = pow(max(dot(fViewDir, normalize(uSunDir)), 0.0), 3.0);
         float sunUp = smoothstep(-0.02, 0.3, uSunDir.y) * (1.0 - uRainFactor * 0.72);
         totalEmissiveRadiance += diffuseColor.rgb * uSunColor * backLit * sunUp * ${a};`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
         float folMist = computeTaiwanMountainMist(
           vFolWorldPos,
           cameraPosition,
           uFogDensity,
           uMistBaseY,
           uMistBandStrength * 1.1,
           uTime
         );
         gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, folMist * 0.64);`)}}function Uv(s){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uMistBaseY:{value:420},uMistBandStrength:{value:.45},uMistColor:{value:new k("#9ab2c2")},uFogDensity:{value:7e-4},uCliffDiff:{value:s.pbrCliffRock.diff},uMossDiff:{value:s.pbrForestMoss.diff},uGrassDiff:{value:s.pbrAlpineGrass.diff}},e=new It({vertexColors:!0,roughness:.94,metalness:.02,flatShading:!1});return e.customProgramCacheKey=()=>"wuling-terrain-triplanar-v1",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uMistBaseY=t.uMistBaseY,n.uniforms.uMistBandStrength=t.uMistBandStrength,n.uniforms.uMistColor=t.uMistColor,n.uniforms.uFogDensity=t.uFogDensity,n.uniforms.uCliffDiff=t.uCliffDiff,n.uniforms.uMossDiff=t.uMossDiff,n.uniforms.uGrassDiff=t.uGrassDiff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vGeoWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vGeoWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         uniform float uRainFactor;
         uniform float uFogFactor;
         uniform float uMistBaseY;
         uniform float uMistBandStrength;
         uniform vec3 uMistColor;
         uniform float uFogDensity;
         uniform sampler2D uCliffDiff;
         uniform sampler2D uMossDiff;
         uniform sampler2D uGrassDiff;
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;
         ${Ln}
         ${Qo}

         vec3 sampleTriplanar(sampler2D tex, vec3 wp, vec3 wn, float scale) {
           vec3 blend = pow(abs(wn), vec3(4.0));
           blend /= max(blend.x + blend.y + blend.z, 0.0001);
           vec3 xTex = texture2D(tex, wp.zy * scale).rgb;
           vec3 yTex = texture2D(tex, wp.xz * scale).rgb;
           vec3 zTex = texture2D(tex, wp.xy * scale).rgb;
           return xTex * blend.x + yTex * blend.y + zTex * blend.z;
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         vec3 gWn = normalize(vGeoWorldNormal);
         float gSlope = 1.0 - clamp(gWn.y, 0.0, 1.0);
         float cliffMask = smoothstep(0.24, 0.56, gSlope);

         // 1. Real CC0 Triplanar Cliff Slate Rock Texture (zero stretching on 75° mountain walls!)
         vec3 cliffTexNear = sampleTriplanar(uCliffDiff, vGeoWorldPos, gWn, 0.058);
         vec3 cliffTexFar = sampleTriplanar(uCliffDiff, vGeoWorldPos, gWn, 0.017);
         vec3 cliffDetail = mix(cliffTexFar, cliffTexNear, 0.62);

         // Tilted metamorphic Taiwan slate strata + iron-ochre waterfall mineral staining (Photo 4 & Photo 7!)
         float strataCoord = vGeoWorldPos.y * 0.62 + (vGeoWorldPos.x * 0.14 + vGeoWorldPos.z * 0.09);
         float strataWave = sin(strataCoord * 3.1 + wVNoise(vGeoWorldPos.xz * 0.065) * 4.2);
         float rustSeep = smoothstep(0.56, 0.84, wVNoise(vec2(vGeoWorldPos.x * 0.045 + vGeoWorldPos.z * 0.045, vGeoWorldPos.y * 0.012))) * cliffMask;
         vec3 cliffMod = mix(vec3(0.74, 0.78, 0.82), vec3(1.16, 1.12, 1.06), cliffDetail) * (1.0 + strataWave * 0.11);
         cliffMod = mix(cliffMod, cliffMod * vec3(1.16, 0.84, 0.58), rustSeep * 0.45);

         // 2. Real CC0 Forest Moss & Alpine Yushan Cane Ground Textures
         vec3 mossTex = texture2D(uMossDiff, vGeoWorldPos.xz * 0.055).rgb;
         vec3 grassTex = texture2D(uGrassDiff, vGeoWorldPos.xz * 0.036).rgb;
         float highAlpine = smoothstep(680.0, 960.0, vGeoWorldPos.y);
         vec3 groundTex = mix(mossTex, grassTex, highAlpine);

         // Macro dappled cloud-forest canopy mottling so distant slopes look velvety & lush
         float canopyDapple = (wFbm3(vGeoWorldPos.xz * 0.028) - 0.5) * 0.34;
         vec3 groundMod = mix(vec3(0.76), vec3(1.24), groundTex) * (1.0 + canopyDapple);

         vec3 surfaceTint = mix(groundMod, cliffMod, cliffMask);
         diffuseColor.rgb = clamp(diffuseColor.rgb * surfaceTint, 0.0, 1.0);

         // 3. Taiwan High-Mountain Rain Wetness Darkening (wet slate & saturated moss!)
         float wetBoost = clamp(uRainFactor * 0.92 + uFogFactor * 0.32, 0.0, 1.0);
         float wetDarken = mix(1.0, mix(0.68, 0.54, cliffMask), wetBoost);
         diffuseColor.rgb *= wetDarken;
         // Subtle cool emerald-teal saturation boost on damp mossy Taiwan slopes
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.88, 1.04, 1.02), wetBoost * (1.0 - cliffMask * 0.5) * 0.45);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         vec3 rWn = normalize(vGeoWorldNormal);
         float rSlope = 1.0 - clamp(rWn.y, 0.0, 1.0);
         float rCliff = smoothstep(0.24, 0.56, rSlope);
         float rWet = clamp(uRainFactor * 0.95 + uFogFactor * 0.25, 0.0, 1.0);
         float rockTrickle = smoothstep(0.45, 0.85, wVNoise(vec2(vGeoWorldPos.x * 0.22 + vGeoWorldPos.z * 0.22, vGeoWorldPos.y * 0.06 - uTime * 0.55)));
         // Wet cliffs glisten like dark soaked slate; wet moss holds damp specular sheen
         roughnessFactor = mix(roughnessFactor, mix(0.46, 0.22 - rockTrickle * 0.08, rCliff), rWet);
         roughnessFactor = clamp(roughnessFactor, 0.14, 0.98);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
         float taiwanMist = computeTaiwanMountainMist(
           vGeoWorldPos,
           cameraPosition,
           uFogDensity,
           uMistBaseY,
           uMistBandStrength,
           uTime
         );
         gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, taiwanMist * 0.62);`)},{material:e,uniforms:t}}function Nv(){const s={uTime:{value:0},uSunDir:{value:new I(.4,.6,-.6)},uSunColor:{value:new k("#fff4df")},uSkyColor:{value:new k("#9bc5ee")},uFogColor:{value:new k("#a9cae3")},uFogDensity:{value:8e-4},uMistBaseY:{value:420},uMistBandStrength:{value:.45},uRainFactor:{value:0}};return{material:new en({transparent:!0,depthWrite:!0,side:Le,uniforms:s,vertexShader:`
      attribute vec2 aFlowDir;
      attribute float aFlowFlux;

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vFlowDir;
      varying float vFlowFlux;

      void main() {
        vFlowDir = aFlowDir;
        vFlowFlux = aFlowFlux;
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
      varying vec2 vFlowDir;
      varying float vFlowFlux;

      ${Ln}
      ${Qo}

      void main() {
        float shoreMask = smoothstep(0.04, 0.40, vFlowFlux);
        if (shoreMask < 0.02) discard;

        vec3 N = normalize(vNormal);
        float steepness = clamp(1.0 - abs(N.y), 0.0, 1.0);

        vec2 dir = length(vFlowDir) > 0.01 ? normalize(vFlowDir) : vec2(0.0, 1.0);
        float flowSpeed = mix(2.4, 8.8, steepness) * (1.0 + uRainFactor * 0.35);
        vec2 baseCoord = vWorldPos.xz * 0.24;

        // Dual-phase flow advection along downhill vector + vertical plunge streaks for steep waterfalls!
        float phase0 = fract(uTime * 0.32);
        float phase1 = fract(uTime * 0.32 + 0.5);
        float blend = abs(2.0 * phase0 - 1.0);

        vec2 uv0 = baseCoord - dir * (phase0 * flowSpeed);
        vec2 uv1 = baseCoord - dir * (phase1 * flowSpeed);
        float n0 = wFbm3(uv0 + vec2(vWorldPos.y * 0.14));
        float n1 = wFbm3(uv1 + vec2(vWorldPos.y * 0.14));
        float ripple = mix(n0, n1, blend);

        // Vertical falling whitewater silk streaks on steep cliffs (Photos 1 & 7!)
        float fallCoordX = (vWorldPos.x * dir.y - vWorldPos.z * dir.x) * 0.85;
        float fallStreak = wFbm3(vec2(fallCoordX, vWorldPos.y * 0.12 + uTime * 3.8));
        float fine = wFbm3(baseCoord * 2.5 - dir * uTime * 1.65);

        vec3 perturbedN = normalize(N + vec3((ripple - 0.5) * 0.36, 0.0, (fine - 0.5) * 0.36));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 sunDir = normalize(uSunDir);
        float fresnel = pow(1.0 - max(dot(perturbedN, viewDir), 0.0), 3.0);
        vec3 halfVec = normalize(sunDir + viewDir);
        float spec = pow(max(dot(perturbedN, halfVec), 0.0), 64.0) * 1.45;

        float lightLevel = clamp(uSunDir.y * 1.55 + 0.38, 0.14, 1.0);
        float depthT = clamp(vFlowFlux, 0.0, 1.0);
        vec3 shallowWater = vec3(0.16, 0.41, 0.42) * lightLevel;
        vec3 deepWater = vec3(0.05, 0.19, 0.24) * lightLevel;
        vec3 waterCol = mix(shallowWater, deepWater, depthT);
        waterCol = mix(waterCol, uSkyColor * (0.45 + 0.45 * lightLevel), clamp(fresnel * 0.62, 0.0, 0.72));

        // Sparkling whitewater rapids + roaring vertical cliff waterfall chutes!
        float shoreFoam = (1.0 - smoothstep(0.15, 0.52, vFlowFlux)) * smoothstep(0.32, 0.72, ripple);
        float rapidFoam = smoothstep(0.52 - uRainFactor * 0.08, 0.76, ripple * 0.6 + fine * 0.4 + steepness * 0.35);
        float waterfallFoam = smoothstep(0.14, 0.44, steepness) * (0.58 + 0.42 * smoothstep(0.24, 0.72, fallStreak));
        float totalFoam = clamp(shoreFoam * 0.55 + rapidFoam * 0.55 + waterfallFoam * 1.05, 0.0, 1.0);

        vec3 foamColor = mix(uFogColor * 0.82, uSunColor * 0.28 + vec3(0.78, 0.84, 0.86), lightLevel);
        vec3 finalCol = mix(waterCol, foamColor, totalFoam);
        finalCol += uSunColor * spec * (1.0 - totalFoam * 0.4) * lightLevel;

        float alpha = clamp(mix(0.84, 0.98, totalFoam) * shoreMask, 0.0, 1.0);

        float mistAmt = computeTaiwanMountainMist(
          vWorldPos,
          cameraPosition,
          uFogDensity,
          uMistBaseY,
          uMistBandStrength,
          uTime
        );
        finalCol = mix(finalCol, uFogColor, mistAmt);

        gl_FragColor = vec4(finalCol, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:s}}function Ov(s){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSkyColor:{value:new k("#7ca6c8")},uSunDir:{value:new I(.4,.5,-.6)},uSunColor:{value:new k("#fff2dc")},uHeadlightPos:{value:new I},uHeadlightDir:{value:new I(0,0,-1)},uHeadlightOn:{value:0},uAsphaltMicro:{value:s.pbrAsphalt.diff}},e=new It({map:s.roadColor,roughnessMap:s.roadRoughness,bumpMap:s.roadBump,bumpScale:.048,roughness:.86,metalness:.05});return e.customProgramCacheKey=()=>"wuling-wet-asphalt-v1",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uSkyColor=t.uSkyColor,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uSunColor=t.uSunColor,n.uniforms.uHeadlightPos=t.uHeadlightPos,n.uniforms.uHeadlightDir=t.uHeadlightDir,n.uniforms.uHeadlightOn=t.uHeadlightOn,n.uniforms.uAsphaltMicro=t.uAsphaltMicro,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         ${Ln}

         // Multi-cell animated concentric raindrop ripple rings on puddles
         float puddleRipples(vec2 wp, float t) {
           vec2 p = wp * 1.45;
           vec2 cell = floor(p);
           vec2 local = fract(p) - 0.5;
           float rnd = wHash21(cell);
           float phase = fract(t * (1.15 + rnd * 0.55) + rnd * 6.28);
           vec2 center = (vec2(wHash21(cell + 17.3), wHash21(cell + 43.1)) - 0.5) * 0.48;
           float d = length(local - center);
           float ring = sin((d - phase * 0.45) * 38.0) * exp(-d * 9.0) * (1.0 - phase);
           return ring * smoothstep(0.0, 0.08, phase);
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         // Blend real CC0 Poly Haven weathered asphalt aggregate grain cleanly over highway markings
         vec3 microGrain = texture2D(uAsphaltMicro, vRoadWorldPos.xz * 0.16).rgb;
         float grainLuma = dot(microGrain, vec3(0.333));
         diffuseColor.rgb *= mix(0.84, 1.18, grainLuma);

         float roadWet = clamp(uRainFactor * 1.0 + uFogFactor * 0.28, 0.0, 1.0);
         float puddleField = wFbm3(vRoadWorldPos.xz * 0.12 + vec2(3.1, -4.7));
         float puddleMask = smoothstep(0.42, 0.68, puddleField) * uRainFactor;

         // Wet asphalt turns rich dark charcoal; puddles reflect overcast alpine sky
         diffuseColor.rgb *= mix(1.0, 0.54, roadWet);
         vec3 viewDirW = normalize(cameraPosition - vRoadWorldPos);
         float fresnel = pow(1.0 - max(dot(normalize(vRoadWorldNormal), viewDirW), 0.0), 4.0);
         float rip = puddleMask > 0.04 ? (puddleRipples(vRoadWorldPos.xz, uTime) + puddleRipples(vRoadWorldPos.xz * 1.7 + 9.2, uTime * 1.2)) * 0.5 : 0.0;

         vec3 skyRefl = uSkyColor * (0.48 + 0.35 * clamp(rip * 2.4 + 0.5, 0.0, 1.2));
         diffuseColor.rgb = mix(diffuseColor.rgb, skyRefl, clamp(fresnel * (roadWet * 0.42 + puddleMask * 0.52), 0.0, 0.78));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         float rWet2 = clamp(uRainFactor + uFogFactor * 0.25, 0.0, 1.0);
         float pField2 = wFbm3(vRoadWorldPos.xz * 0.12 + vec2(3.1, -4.7));
         float pMask2 = smoothstep(0.42, 0.68, pField2) * uRainFactor;
         roughnessFactor = mix(roughnessFactor, mix(0.34, 0.09, pMask2), rWet2);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
         // Elongated glistening wet-asphalt headlight beam sheen ahead of vehicle!
         if (uHeadlightOn > 0.05 && uRainFactor > 0.04) {
           vec3 toFrag = vRoadWorldPos - uHeadlightPos;
           float fwdDist = dot(toFrag, uHeadlightDir);
           if (fwdDist > 2.0 && fwdDist < 62.0) {
             vec3 perpVec = toFrag - uHeadlightDir * fwdDist;
             float latDist = length(perpVec.xz);
             float coneWidth = 1.6 + fwdDist * 0.14;
             float beam = exp(-(latDist * latDist) / (coneWidth * coneWidth)) * smoothstep(62.0, 6.0, fwdDist) * smoothstep(1.5, 6.5, fwdDist);
             float wetGlint = (0.35 + 0.65 * smoothstep(0.36, 0.72, wFbm3(vRoadWorldPos.xz * 0.16)));
             totalEmissiveRadiance += vec3(1.0, 0.93, 0.76) * beam * wetGlint * uRainFactor * uHeadlightOn * 0.55;
           }
         }`)},{material:e,uniforms:t}}function zv(s){const{material:t,uniforms:e}=Ov(s),{material:n,uniforms:i}=Uv(s),{material:o,uniforms:r}=Fv(),{material:a,uniforms:c}=Nv(),l={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSunDir:{value:new I(.4,.6,-.6)},uSunColor:{value:new k("#fff4df")},uMistBaseY:{value:420},uMistBandStrength:{value:.45},uMistColor:{value:new k("#9ab2c2")},uFogDensity:{value:8e-4}},u=new It({map:s.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=new It({color:new k("#a4a8a4"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Et(.45,.45),roughnessMap:s.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:Le}),p=new It({color:new k("#b4b8b2"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Et(.55,.55),roughnessMap:s.pbrConcreteMoss.rough,roughness:.88,metalness:.03,side:Le}),f=new It({map:s.tunnelLiner,roughness:.84,metalness:.04,side:Le}),g=new It({color:new k("#9ea59d"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Et(.85,.85),roughnessMap:s.pbrConcreteMoss.rough,roughness:.92,metalness:.02,side:Le}),v=new It({color:new k("#282e32"),roughness:.55,metalness:.5}),m=new It({color:new k("#fff5dc"),emissive:new k("#ffda8c"),emissiveIntensity:3.2,roughness:.2}),d=new It({color:new k("#d2f4e2"),emissive:new k("#34d399"),emissiveIntensity:1.5,roughness:.25}),M=new It({map:s.tunnelClearanceSign,emissiveMap:s.tunnelClearanceSign,emissive:new k("#ffe082"),emissiveIntensity:.28,roughness:.42}),x=new It({color:new k("#c2cacf"),roughness:.36,metalness:.64,side:Le}),y=new It({color:new k("#70787e"),roughness:.6,metalness:.5}),A=new It({color:new k("#f59e1d"),emissive:new k("#ffaa1e"),emissiveIntensity:.25,roughness:.25,metalness:.15}),b=new It({map:s.pbrCypressBark.diff,normalMap:s.pbrCypressBark.nor,normalScale:new Et(1.1,1.1),roughnessMap:s.pbrCypressBark.rough,color:new k("#9c8676"),roughness:.94,metalness:0}),E=new It({map:s.firBoughAlpha,alphaTest:.36,side:Le,roughness:.86,metalness:0});Cs(E,l,{swayStrength:.16,swayHeightScale:14,sssStrength:.24});const w=new It({map:s.broadleafCanopyAlpha,alphaTest:.34,side:Le,roughness:.88,metalness:0});Cs(w,l,{swayStrength:.2,swayHeightScale:10.5,sssStrength:.3});const _=new It({map:s.fernFrondAlpha,alphaTest:.32,side:Le,roughness:.78,metalness:0});Cs(_,l,{swayStrength:.12,swayHeightScale:1.5,sssStrength:.44});const S=new It({map:s.miscanthusPlumeAlpha,alphaTest:.28,side:Le,roughness:.84,metalness:0});Cs(S,l,{swayStrength:.22,swayHeightScale:1.6,sssStrength:.42});const P=kv(),O=Bv(),B=Gv(),q=Hv(),H=Vv(),Y=Wv(),$=Xv(),D=qv(),K=Yv(),L=new It({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0});Cs(L,l,{swayStrength:.06,swayHeightScale:1.8,sssStrength:.16});const F=$v(),j=new It({vertexColors:!0,map:s.pbrCliffRock.diff,normalMap:s.pbrCliffRock.nor,normalScale:new Et(.8,.8),roughness:.9,metalness:.05,flatShading:!0}),vt=Zv(),N=new It({vertexColors:!0,map:s.pbrCliffRock.diff,roughness:.36,metalness:.12,flatShading:!1}),V=Jv(),X=new It({vertexColors:!0,roughness:.84,metalness:.12}),W=new Ee(18,16),G=new Ri({map:s.mistWispAlpha,color:new k("#dfebf2"),transparent:!0,opacity:.42,depthWrite:!1,side:Le}),ct=new Pt(.16,.045,.18),gt=new It({color:new k("#f4b420"),emissive:new k("#ffaa14"),emissiveIntensity:.15,roughness:.3,metalness:.2}),Mt=new It({color:new k("#eef2f0"),emissive:new k("#e6f2ff"),emissiveIntensity:.12,roughness:.3,metalness:.2}),Nt=new It({map:s.chevronRight,emissiveMap:s.chevronRight,emissive:new k("#ffd044"),emissiveIntensity:.08,roughness:.45,metalness:.1}),At=new It({map:s.chevronLeft,emissiveMap:s.chevronLeft,emissive:new k("#ffd044"),emissiveIntensity:.08,roughness:.45,metalness:.1}),z=new It({map:s.goreChevron,emissiveMap:s.goreChevron,emissive:new k("#ffd044"),emissiveIntensity:.14,roughness:.4,metalness:.1}),Qt=new It({color:new k("#8c9498"),roughness:.55,metalness:.55}),at=new It({color:new k("#e65d1e"),emissive:new k("#ff7226"),emissiveIntensity:.1,roughness:.4}),ft=new It({color:new k("#e85f1c"),roughness:.45,metalness:.12}),et=new It({color:new k("#c8d4dc"),roughness:.08,metalness:.92});return{roadMaterial:t,wetAsphaltUniforms:e,roadStencilMaterial:u,terrainMaterial:n,terrainUniforms:i,distantMountainMaterial:o,distantMountainUniforms:r,concreteCurbMaterial:h,bridgeConcreteMaterial:p,tunnelLinerMaterial:f,tunnelPortalMaterial:g,tunnelLightFixtureMaterial:v,tunnelLightEmissiveMaterial:m,tunnelMarkerMaterial:d,tunnelClearanceMaterial:M,guardrailSteelMaterial:x,guardrailPostMaterial:y,guardrailDiscMaterial:A,streamMaterial:a,streamUniforms:c,cypressTrunkGeometry:P,cypressBarkMaterial:b,cypressFoliageGeometry:O,firTrunkGeometry:B,firFoliageGeometry:q,firFoliageMaterial:E,broadleafTrunkGeometry:H,broadleafFoliageGeometry:Y,broadleafFoliageMaterial:w,fernGeometry:$,fernMaterial:_,juniperGeometry:K,juniperMaterial:L,grassGeometry:D,grassMaterial:S,boulderGeometry:F,boulderMaterial:j,riverBoulderGeometry:vt,riverBoulderMaterial:N,cabinGeometry:V,cabinMaterial:X,waterfallSprayGeometry:W,waterfallSprayMaterial:G,catEyeAmberMaterial:gt,catEyeWhiteMaterial:Mt,catEyeGeometry:ct,chevronRightMaterial:Nt,chevronLeftMaterial:At,goreChevronMaterial:z,signPostMaterial:Qt,delineatorMaterial:at,mirrorHoodMaterial:ft,mirrorGlassMaterial:et,foliageUniforms:l,setReflectorGlow:(rt,C,T)=>{const Z=Math.max(rt,C*.65,T*.52);gt.emissiveIntensity=.14+Z*2.5,Mt.emissiveIntensity=.12+Z*2,A.emissiveIntensity=.22+Z*2.2,Nt.emissiveIntensity=.08+Z*.78,At.emissiveIntensity=.08+Z*.78,z.emissiveIntensity=.14+Z*.9,at.emissiveIntensity=.08+Z*.9,g.roughness=.92-T*.36,j.roughness=.9-T*.44,b.roughness=.94-T*.34},dispose:()=>{t.dispose(),u.dispose(),n.dispose(),o.dispose(),h.dispose(),p.dispose(),f.dispose(),g.dispose(),v.dispose(),m.dispose(),d.dispose(),M.dispose(),x.dispose(),y.dispose(),A.dispose(),a.dispose(),P.dispose(),b.dispose(),O.dispose(),B.dispose(),q.dispose(),E.dispose(),H.dispose(),Y.dispose(),w.dispose(),$.dispose(),_.dispose(),K.dispose(),L.dispose(),D.dispose(),S.dispose(),F.dispose(),j.dispose(),vt.dispose(),N.dispose(),V.dispose(),X.dispose(),W.dispose(),G.dispose(),ct.dispose(),gt.dispose(),Mt.dispose(),Nt.dispose(),At.dispose(),z.dispose(),Qt.dispose(),at.dispose(),ft.dispose(),et.dispose()}}}function oi(s){let t=0;const e=s.map(c=>{const l=c.index?c.toNonIndexed():c.clone();if(!l.attributes.uv){const u=l.attributes.position.count;l.setAttribute("uv",new he(new Float32Array(u*2),2))}return l.computeVertexNormals(),t+=l.attributes.position.count,c.dispose(),l}),n=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*2);let r=0;for(const c of e){const l=c.attributes.position,u=c.attributes.normal,h=c.attributes.uv;for(let p=0;p<l.count;p++){const f=(r+p)*3,g=(r+p)*2;n[f]=l.getX(p),n[f+1]=l.getY(p),n[f+2]=l.getZ(p),i[f]=u.getX(p),i[f+1]=u.getY(p),i[f+2]=u.getZ(p),o[g]=h.getX(p),o[g+1]=h.getY(p)}r+=l.count,c.dispose()}const a=new Ce;return a.setAttribute("position",new he(n,3)),a.setAttribute("normal",new he(i,3)),a.setAttribute("uv",new he(o,2)),a}function tr(s){let t=0;const e=s.map(({geo:l,color:u})=>{const h=l.index?l.toNonIndexed():l.clone();return t+=h.attributes.position.count,l.dispose(),{g:h,color:u}}),n=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t*2);let a=0;for(const{g:l,color:u}of e){l.computeVertexNormals();const h=l.attributes.position,p=l.attributes.normal,f=l.attributes.uv;for(let g=0;g<h.count;g++){const v=(a+g)*3,m=(a+g)*2,d=h.getY(g),M=p.getY(g);n[v]=h.getX(g),n[v+1]=d,n[v+2]=h.getZ(g),i[v]=p.getX(g),i[v+1]=M,i[v+2]=p.getZ(g),f&&(r[m]=f.getX(g),r[m+1]=f.getY(g));const x=.84+Math.max(0,M)*.16+Math.min(.14,Math.max(0,d*.012));o[v]=Math.min(1,u.r*x),o[v+1]=Math.min(1,u.g*x),o[v+2]=Math.min(1,u.b*x)}a+=h.count,l.dispose()}const c=new Ce;return c.setAttribute("position",new he(n,3)),c.setAttribute("normal",new he(i,3)),c.setAttribute("color",new he(o,3)),c.setAttribute("uv",new he(r,2)),c}function ja(s,t,e){const n=new Ee(s,t,2,3);n.rotateX(-Math.PI*.5),n.translate(0,0,t*.5);const i=n.attributes.position;for(let o=0;o<i.count;o++){const r=i.getZ(o),a=i.getX(o),c=r/t,l=Math.sin(c*Math.PI)*(e*.45)-c*c*e-Math.abs(a)*.12;i.setY(o,l)}return n.computeVertexNormals(),n}function kv(){const s=[],t=new Se(.68,1.38,13.7,9,3);t.translate(0,4.65,0),s.push(t);const e=new Se(.28,.68,10.6,8);e.rotateZ(.04),e.translate(.18,16.2,.05),s.push(e);const n=[{y:11.2,rotY:.4,tilt:.72,len:5.2,r:.28},{y:13.5,rotY:2.5,tilt:.66,len:5.6,r:.26},{y:15.8,rotY:4.7,tilt:.62,len:4.8,r:.22},{y:17.6,rotY:1.4,tilt:.56,len:4.2,r:.18}];for(const i of n){const o=new Se(i.r*.45,i.r,i.len,6);o.translate(0,i.len*.5,0),o.rotateX(i.tilt),o.rotateY(i.rotY),o.translate(0,i.y,0),s.push(o)}return oi(s)}function Bv(){const s=[],t=[{y:12.6,count:5,rad:4.8,w:4.2,l:5.4,pitch:.18},{y:15.6,count:5,rad:4.4,w:4,l:5,pitch:.14},{y:18.4,count:4,rad:3.4,w:3.6,l:4.4,pitch:.1},{y:20.8,count:4,rad:2.2,w:3.2,l:3.6,pitch:-.05}];let e=.35;for(const n of t){for(let i=0;i<n.count;i++){const o=i/n.count*Math.PI*2+e,r=ja(n.w,n.l,.75);r.rotateX(n.pitch),r.rotateY(o),r.translate(Math.sin(o)*.65,n.y+i%2*.45,Math.cos(o)*.65),s.push(r);const a=new Ee(n.w*.9,n.w*.62);a.rotateY(o+Math.PI*.5),a.translate(Math.sin(o)*n.rad*.55,n.y+.5,Math.cos(o)*n.rad*.55),s.push(a)}e+=.68}return oi(s)}function Gv(){const s=[],t=new Se(.18,.36,9.6,6);t.translate(0,3.2,0),s.push(t);const e=new Se(.06,.18,6.2,6);return e.rotateZ(.03),e.translate(.08,10.9,.03),s.push(e),oi(s)}function Hv(){const s=[],t=[{y:3.8,count:5,w:2.8,l:3.6,drop:.65,pitch:.24},{y:5.6,count:5,w:2.6,l:3.3,drop:.55,pitch:.2},{y:7.4,count:5,w:2.35,l:3,drop:.48,pitch:.16},{y:9.2,count:4,w:2.1,l:2.55,drop:.42,pitch:.12},{y:11,count:4,w:1.8,l:2.15,drop:.34,pitch:.08},{y:12.6,count:3,w:1.45,l:1.65,drop:.22,pitch:-.04}];let e=.2;for(const n of t){for(let i=0;i<n.count;i++){const o=i/n.count*Math.PI*2+e,r=ja(n.w,n.l,n.drop);r.rotateX(n.pitch),r.rotateY(o),r.translate(0,n.y+i%2*.28,0),s.push(r)}e+=.63}for(let n=0;n<2;n++){const i=new Ee(1.9,2.3);i.rotateY(n*Math.PI*.5),i.translate(0,13.7,0),s.push(i)}return oi(s)}function Vv(){const s=[],t=new Se(.18,.34,5.8,6);t.translate(0,1.6,0),s.push(t);for(let e=0;e<3;e++){const n=e/3*Math.PI*2+.5,i=new Se(.08,.16,3.6,5);i.translate(0,1.8,0),i.rotateX(.55),i.rotateY(n),i.translate(0,4,0),s.push(i)}return oi(s)}function Wv(){const s=[],t=[{x:0,y:6.4,z:0,s:5},{x:1.9,y:5.4,z:1.1,s:4.2},{x:-1.8,y:5.5,z:.9,s:4.3},{x:.2,y:5.2,z:-1.9,s:4.1},{x:.1,y:7.9,z:.2,s:3.8}];for(let e=0;e<t.length;e++){const n=t[e],i=e*1.13;for(let o=0;o<3;o++){const r=new Ee(n.s,n.s*.92);r.rotateX((o===2?-.95:.22)*(o===1?-1:1)),r.rotateY(i+o*Math.PI/3),r.translate(n.x,n.y,n.z),s.push(r)}}return oi(s)}function Xv(){const s=[];for(let e=0;e<6;e++){const n=e/6*Math.PI*2+e%2*.18,i=1.45+e%3*.24,o=.82+e%2*.16,r=ja(o,i,.56);r.rotateX(-.48-e%2*.18),r.rotateY(n),r.translate(0,.08,0),s.push(r)}return oi(s)}function qv(){const s=[];for(let t=0;t<3;t++){const e=t/3*Math.PI+.15,n=new Ee(1.75,1.65,1,2);n.translate(0,.72,0);const i=n.attributes.position;for(let o=0;o<i.count;o++)i.getY(o)>1&&i.setZ(o,.16);n.rotateY(e),n.computeVertexNormals(),s.push(n)}return oi(s)}function Yv(){const s=[],t=new _i(1.1,0);t.scale(1.42,.68,1.25),t.translate(0,.44,0),s.push({geo:t,color:new k("#425e34")});const e=new _i(.84,0);e.scale(1.24,.62,1.12),e.translate(.78,.34,.34),s.push({geo:e,color:new k("#506f3b")});const n=new _i(.78,0);return n.scale(1.18,.66,1.26),n.translate(-.7,.36,-.35),s.push({geo:n,color:new k("#39522e")}),tr(s)}function $v(){const s=[],t=new _i(1,1);t.scale(1.28,.76,1.05);const e=t.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),o=e.getY(n),r=e.getZ(n),a=.85+.3*Math.sin(i*5.2+r*3.8+o*4.1);e.setXYZ(n,i*a,o*(.9+.16*Math.cos(i*4)),r*a)}return t.computeVertexNormals(),s.push({geo:t,color:new k("#565c5d")}),tr(s)}function Zv(){const s=[],t=new Xa(1,1);return t.scale(1.25,.56,1.04),s.push({geo:t,color:new k("#3a4246")}),tr(s)}function Jv(){const s=[],t=new k("#8c7450"),e=new k("#52422d"),n=new k("#28443c"),i=new k("#6b706d"),o=new Pt(8.6,2.6,6.2);o.translate(0,-.5,0),s.push({geo:o,color:i});const r=new Pt(8.2,3.1,5.8);r.translate(0,2.2,0),s.push({geo:r,color:t});const a=new Pt(9.2,.24,3.8);a.rotateX(.32),a.translate(0,4.2,-1.65),s.push({geo:a,color:n});const c=new Pt(9.2,.24,3.8);c.rotateX(-.32),c.translate(0,4.2,1.65),s.push({geo:c,color:n});const l=new Pt(1.2,2.1,.15);l.translate(-1.4,1.75,2.95),s.push({geo:l,color:e});for(const u of[1.2,2.8]){const h=new Pt(1.05,.88,.14);h.translate(u,2.3,2.95),s.push({geo:h,color:new k("#263238")})}return tr(s)}class Kv{root=new se;network;assets;tileManager;distantLOD;textures;quality;roadChunks=new Map;junctionVisuals=new Map;lastStreamX=Number.NaN;lastStreamZ=Number.NaN;lastStreamGraphVer=-1;cloudSeaMesh;cloudSeaMaterial;cloudSeaUniforms;valleyMistMesh=null;valleyMistMat;valleyMistUniforms;valleyMistSeeds=[];forestMistMesh=null;forestMistMat;forestMistUniforms;forestMistSeeds=[];rainSystem;tunnelLightNear;tunnelLightAhead;tmpMat=new le;tmpQuat=new In;tmpPos=new I;tmpScale=new I;yAxis=new I(0,1,0);constructor(t,e,n){this.textures=e,this.quality=n,this.network=new gc(t),this.assets=zv(e),this.tileManager=new Lv(t,this.network,this.assets,n),this.root.add(this.tileManager.root),this.distantLOD=new yv(this.network.tectonic,this.assets.distantMountainMaterial,this.tileManager.getCoverageRadiusMeters()),this.root.add(this.distantLOD.root);const{mesh:i,material:o,uniforms:r}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=o,this.cloudSeaUniforms=r,this.root.add(this.cloudSeaMesh);const a=_c();this.valleyMistMat=a.material,this.valleyMistUniforms=a.uniforms;const c=_c();this.forestMistMat=c.material,this.forestMistUniforms=c.uniforms,this.rebuildMistSystems(n.cloudPuffs);const l=n.id==="low"?1400:n.id==="ultra"?3600:2600;this.rainSystem=zg(l),this.root.add(this.rainSystem.mesh),this.tunnelLightNear=new kl(16767126,0,44,1.35),this.tunnelLightAhead=new kl(16767126,0,52,1.35),this.root.add(this.tunnelLightNear,this.tunnelLightAhead);const u=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(u),this.distantLOD.update(u,!0),this.updateStreaming(this.network.rootEdgeId,0,u,!0)}resetSeed(t){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.network=new gc(t),this.lastStreamX=Number.NaN,this.lastStreamZ=Number.NaN,this.lastStreamGraphVer=-1,this.tileManager.resetWorld(t,this.network),this.distantLOD.setTectonicField(this.network.tectonic);const e=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(e),this.distantLOD.update(e,!0),this.updateStreaming(this.network.rootEdgeId,0,e,!0)}teleportPrime(t,e,n){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.primeAround(n),this.distantLOD.update(n,!0),this.updateStreaming(t,e,n,!0)}setQuality(t,e,n,i){const o=t.cloudPuffs!==this.quality.cloudPuffs;this.quality=t,o&&this.rebuildMistSystems(t.cloudPuffs),this.tileManager.setQuality(t,i),this.distantLOD.setInnerClearRadius(this.tileManager.getCoverageRadiusMeters()),this.distantLOD.update(i,!0),this.updateStreaming(e,n,i,!0)}updateStreaming(t,e,n,i=!1){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.updateStreaming(n,i),this.distantLOD.update(n,!1);const o=this.network.getGraphVersion();if(!i&&o===this.lastStreamGraphVer){const h=n.x-this.lastStreamX,p=n.z-this.lastStreamZ;if(h*h+p*p<576)return}this.lastStreamX=n.x,this.lastStreamZ=n.z,this.lastStreamGraphVer=o;const r=this.quality.id==="ultra"?840:this.quality.id==="low"?540:680,a=r+160,c=r*r,l=a*a;for(const[h,p]of this.roadChunks.entries()){const f=p.centerPos.x-n.x,g=p.centerPos.z-n.z;f*f+g*g>l&&(this.root.remove(p.group),p.dispose(),this.roadChunks.delete(h))}const u=this.network.sample(t,0);for(const h of this.network.edges.values()){if(n.x<h.minX-r||n.x>h.maxX+r||n.z<h.minZ-r||n.z>h.maxZ+r)continue;const p=Math.floor(h.minS/zs),f=Math.ceil(h.length/zs)-1;for(let g=p;g<=f;g++){const v=`${h.id}:${g}`;if(this.roadChunks.has(v))continue;const m=Math.min(h.length,Math.max(h.minS,(g+.5)*zs));h.sample(m,u);const d=u.position.x-n.x,M=u.position.z-n.z;if(d*d+M*M<=c){const x=new _v(h,g,this.assets,this.textures);this.roadChunks.set(v,x),this.root.add(x.group)}}}for(const[h,p]of this.junctionVisuals.entries()){const f=this.network.getJunction(h);(!f||(f.x-n.x)**2+(f.z-n.z)**2>l)&&(this.disposeJunctionVisual(p),this.junctionVisuals.delete(h))}for(const h of this.network.junctions.values())if(!(!h.expanded||this.junctionVisuals.has(h.id))&&(h.x-n.x)**2+(h.z-n.z)**2<=c){const p=this.buildJunctionVisual(h);p&&(this.junctionVisuals.set(h.id,p),this.root.add(p.group))}}buildJunctionVisual(t){if(t.parentEdgeId===null||t.leftEdgeId===null||t.rightEdgeId===null)return null;const e=this.network.edges.get(t.parentEdgeId),n=this.network.edges.get(t.leftEdgeId),i=this.network.edges.get(t.rightEdgeId);if(!e||!n||!i)return null;const o=new se,r=[],a=[],c=Math.max(20,e.length-64),l=e.sample(c);if(l.tunnelFactor<.1){const E=new se;E.position.copy(l.position);const w=new le().makeBasis(l.right,l.up,l.tangent.clone().negate());E.quaternion.setFromRotationMatrix(w);const _=l.halfWidth+1.1,S=new Se(.14,.17,7.8,8),P=new Pt(_*2+.6,.28,.28),O=new Pt(6.6,1.88,.14);r.push(S,P,O);const B=new ut(S,this.assets.signPostMaterial);B.position.set(-_,3.4,0);const q=new ut(S,this.assets.signPostMaterial);q.position.set(_,3.4,0);const H=new ut(P,this.assets.signPostMaterial);H.position.set(0,6.55,0);const Y=this.textures.getForkGantryTexture(t.name,n.route.code,n.destinationName,i.route.code,i.destinationName),$=new It({map:Y,emissiveMap:Y,emissive:new k("#d8f8e8"),emissiveIntensity:.28,roughness:.42});a.push($);const D=new ut(O,$);D.position.set(0,6.55,.18),E.add(B,q,H,D),o.add(E)}const u=n.sample(36),h=i.sample(36),p=u.position.clone().lerp(h.position,.5),f=u.tangent.clone().add(h.tangent).normalize(),g=new I().crossVectors(f,new I(0,1,0)).normalize(),v=new I().crossVectors(g,f).normalize(),m=new se;m.position.copy(p),m.quaternion.setFromRotationMatrix(new le().makeBasis(g,v,f.clone().negate()));const d=new Se(.55,.95,.44,6),M=new Se(.055,.06,2.25,8),x=new Pt(.98,.98,.08);r.push(d,M,x);const y=new ut(d,this.assets.concreteCurbMaterial);y.position.set(0,.12,0);const A=new ut(M,this.assets.signPostMaterial);A.position.set(0,1.1,-.05);const b=new ut(x,this.assets.goreChevronMaterial);return b.position.set(0,1.98,.02),m.add(y,A,b),o.add(m),{junctionId:t.id,group:o,geometries:r,materials:a}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,o,r,a,c,l,u,h,p){const f=o.rainFactor*(1-a*.95);this.assets.setReflectorGlow(Math.max(o.nightFactor,a*.85),o.fogFactor,f);const g=a>.02;if(this.tunnelLightNear.visible=g,this.tunnelLightAhead.visible=g,g){const w=this.network.sample(c,l+5),_=this.network.sample(c,l+26);this.tunnelLightNear.position.copy(w.position).addScaledVector(w.up,5.1),this.tunnelLightAhead.position.copy(_.position).addScaledVector(_.up,5.1),this.tunnelLightNear.intensity=a*28,this.tunnelLightAhead.intensity=a*24}const v=this.assets.terrainUniforms;v.uTime.value=e,v.uRainFactor.value=o.rainFactor,v.uFogFactor.value=o.fogFactor,v.uMistBaseY.value=o.mistBaseY,v.uMistBandStrength.value=o.mistBandStrength,v.uMistColor.value.copy(o.horizonFogColor),v.uFogDensity.value=o.fogDensity;const m=this.assets.distantMountainUniforms;m.uTime.value=e,m.uSunDir.value.copy(o.sunDir),m.uSunColor.value.copy(o.sunColor),m.uSkyColor.value.copy(o.skyColor),m.uGroundBounce.value.copy(o.groundBounceColor),m.uFogColor.value.copy(o.horizonFogColor),m.uFogDensity.value=o.fogDensity,m.uMistBaseY.value=o.mistBaseY,m.uMistBandStrength.value=o.mistBandStrength,m.uRainFactor.value=o.rainFactor,m.uNightFactor.value=o.nightFactor,m.uCloudBandY.value=n.y-Rt(95,-28,dt(o.rainFactor+o.fogFactor,0,1)),m.uCloudBandIntensity.value=o.cloudBandIntensity,m.uCloudTopColor.value.copy(o.cloudTopColor);const d=this.assets.wetAsphaltUniforms;d.uTime.value=e,d.uRainFactor.value=f,d.uFogFactor.value=o.fogFactor*(1-a*.9),d.uSkyColor.value.copy(o.skyColor),d.uSunDir.value.copy(o.sunDir),d.uSunColor.value.copy(o.sunColor),d.uHeadlightPos.value.copy(u),d.uHeadlightDir.value.copy(h),d.uHeadlightOn.value=p?1:0;const M=this.assets.streamUniforms;M.uTime.value=e,M.uSunDir.value.copy(o.sunDir),M.uSunColor.value.copy(o.sunColor),M.uSkyColor.value.copy(o.skyColor),M.uFogColor.value.copy(o.horizonFogColor),M.uFogDensity.value=o.fogDensity,M.uMistBaseY.value=o.mistBaseY,M.uMistBandStrength.value=o.mistBandStrength,M.uRainFactor.value=o.rainFactor;const x=this.assets.foliageUniforms;x.uTime.value=e,x.uRainFactor.value=o.rainFactor,x.uFogFactor.value=o.fogFactor,x.uSunDir.value.copy(o.sunDir),x.uSunColor.value.copy(o.sunColor),x.uMistBaseY.value=o.mistBaseY,x.uMistBandStrength.value=o.mistBandStrength,x.uMistColor.value.copy(o.horizonFogColor),x.uFogDensity.value=o.fogDensity,this.assets.waterfallSprayMaterial.color.copy(o.cloudTopColor),this.assets.waterfallSprayMaterial.opacity=.34+o.rainFactor*.24+o.fogFactor*.14;const y=r==="cloudsea"?n.y-135:r==="fog"?n.y-42:r==="rain"?n.y-95:n.y-290;this.cloudSeaMesh.position.set(n.x,Fs.lerp(this.cloudSeaMesh.position.y,y,Math.min(1,t*1.4)),n.z);const A=this.cloudSeaUniforms;A.uTime.value=e,A.uWorldOffset.value.set(n.x,n.z),A.uSunDir.value.copy(o.sunDir),A.uTopColor.value.copy(o.cloudTopColor),A.uShadowColor.value.copy(o.cloudShadowColor),A.uFogColor.value.copy(o.horizonFogColor),A.uOpacity.value=r==="cloudsea"?.92:r==="fog"?.85:r==="rain"?.76:.35;const b=(r==="rain"?.56:r==="fog"?.62:r==="cloudsea"?.44:.14)*(1-a*.92);this.updateMistLayer(this.valleyMistMesh,this.valleyMistUniforms,this.valleyMistSeeds,e,n,i,o,b,1150,n.y-(r==="rain"?22:r==="fog"?8:95));const E=(r==="rain"?.42:r==="fog"?.52:r==="cloudsea"?.12:0)*(1-a*.95);if(this.updateMistLayer(this.forestMistMesh,this.forestMistUniforms,this.forestMistSeeds,e,n,i,o,E,360,n.y+8),this.rainSystem.mesh.visible=f>.02,this.rainSystem.mesh.visible){this.rainSystem.mesh.position.copy(i),this.rainSystem.uniforms.uTime.value=e,this.rainSystem.uniforms.uOpacity.value=f*.54,this.rainSystem.uniforms.uColor.value.copy(o.cloudTopColor).lerp(new k("#dbe9f4"),.4);const w=Math.sin(e*.38)*3.8-5.2;this.rainSystem.uniforms.uWindVec.value.set(w,-38,-3.2)}}updateMistLayer(t,e,n,i,o,r,a,c,l,u){if(!t||(t.visible=c>.015,!t.visible))return;e.uTime.value=i,e.uColor.value.copy(a.cloudTopColor),e.uShadowColor.value.copy(a.cloudShadowColor),e.uSunDir.value.copy(a.sunDir),e.uOpacity.value=c,e.uFogColor.value.copy(a.horizonFogColor),e.uFogDensity.value=a.fogDensity;const h=l*.5;for(let p=0;p<n.length;p++){const f=n[p],g=((f.x+i*f.speedX)%l+l*1.5)%l-h,v=((f.z+i*f.speedZ)%l+l*1.5)%l-h,m=Math.sin(i*f.liftSpeed+f.phase)*14,d=o.x+g,M=o.z+v,x=u+f.y+m;this.tmpPos.set(d,x,M);const y=Math.atan2(r.x-d,r.z-M);this.tmpQuat.setFromAxisAngle(this.yAxis,y),this.tmpScale.set(f.scaleX,f.scaleY,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(p,this.tmpMat)}t.instanceMatrix.needsUpdate=!0}createCloudSeaBlanket(){const t=new Ee(12800,12800,96,96);t.rotateX(-Math.PI*.5);const{material:e,uniforms:n}=Mv(),i=new ut(t,e);return i.position.y=320,i.renderOrder=2,{mesh:i,material:e,uniforms:n}}rebuildMistSystems(t){this.valleyMistMesh&&(this.root.remove(this.valleyMistMesh),this.valleyMistMesh.geometry.dispose(),this.valleyMistMesh=null),this.forestMistMesh&&(this.root.remove(this.forestMistMesh),this.forestMistMesh.geometry.dispose(),this.forestMistMesh=null);const e=Math.max(48,Math.round(t*1.35)),n=Math.max(28,Math.round(t*.72)),i=new Ee(1,1);this.valleyMistMesh=new An(i,this.valleyMistMat,e),this.valleyMistMesh.frustumCulled=!1,this.valleyMistMesh.renderOrder=4,this.valleyMistSeeds=[];for(let r=0;r<e;r++)this.valleyMistSeeds.push({x:(Math.random()-.5)*1150,y:(Math.random()-.45)*130,z:(Math.random()-.5)*1150,scaleX:190+Math.random()*260,scaleY:72+Math.random()*96,speedX:3.5+Math.random()*6.5,speedZ:1.5+Math.random()*4.5,liftSpeed:.14+Math.random()*.16,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});this.root.add(this.valleyMistMesh);const o=new Ee(1,1);this.forestMistMesh=new An(o,this.forestMistMat,n),this.forestMistMesh.frustumCulled=!1,this.forestMistMesh.renderOrder=5,this.forestMistSeeds=[];for(let r=0;r<n;r++)this.forestMistSeeds.push({x:(Math.random()-.5)*360,y:(Math.random()-.35)*44,z:(Math.random()-.5)*360,scaleX:62+Math.random()*78,scaleY:26+Math.random()*34,speedX:4.5+Math.random()*7.5,speedZ:2+Math.random()*5,liftSpeed:.22+Math.random()*.2,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});this.root.add(this.forestMistMesh)}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}disposeJunctionVisual(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose();for(const e of t.materials)e.dispose()}clearAllJunctionVisuals(){for(const t of this.junctionVisuals.values())this.disposeJunctionVisual(t);this.junctionVisuals.clear()}dispose(){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.tileManager.dispose(),this.distantLOD.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.valleyMistMesh&&this.valleyMistMesh.geometry.dispose(),this.valleyMistMat.dispose(),this.forestMistMesh&&this.forestMistMesh.geometry.dispose(),this.forestMistMat.dispose(),this.rainSystem.dispose()}}const ce=(s,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,ne={brandCrest:(s=20)=>ce('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',s),scene:()=>ce('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>ce('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>ce('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>ce('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>ce('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>ce('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>ce('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>ce('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>ce('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>ce('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>ce('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(s=16)=>ce('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',s),shuffle:(s=16)=>ce('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',s),reset:(s=16)=>ce('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',s),close:(s=18)=>ce('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',s),sunrise:(s=16)=>ce('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',s),sun:(s=16)=>ce('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',s),sunset:(s=16)=>ce('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',s),twilight:(s=16)=>ce('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',s),stars:(s=16)=>ce('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',s),cloudSea:(s=16)=>ce('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',s),fog:(s=16)=>ce('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',s),rain:(s=16)=>ce('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',s),music:(s=16)=>ce('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',s),minus:(s=14)=>ce('<path d="M5 12h14"/>',s),plus:(s=14)=>ce('<path d="M12 5v14"/><path d="M5 12h14"/>',s),chevronLeft:(s=20)=>ce('<path d="M15 18l-6-6 6-6"/>',s),chevronRight:(s=20)=>ce('<path d="M9 18l6-6-6-6"/>',s),map:(s=18)=>ce('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',s),forkLeft:(s=16)=>ce('<path d="M16 19v-6.5a4 4 0 0 0-1.2-2.8L9 4"/><path d="M9 9.5V4h5.5"/>',s),forkRight:(s=16)=>ce('<path d="M8 19v-6.5a4 4 0 0 1 1.2-2.8L15 4"/><path d="M15 9.5V4H9.5"/>',s),locate:(s=16)=>ce('<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',s),teleport:(s=15)=>ce('<path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',s),navRoute:(s=15)=>ce('<path d="M3 11l19-8-8 19-2.8-8.2L3 11z"/>',s)},jv={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class Qv{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elTimeSliderVal=null;elTimeSliderInput=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}mountSkeleton(){this.root.innerHTML=`
      <div class="hud-scrim"></div>

      <div class="hud-entry-cue" id="hud-entry-cue">
        <div class="entry-title-row">
          <span class="entry-route-shield">台14甲</span>
          <span class="entry-name">雲嶺 3275</span>
        </div>
        <div class="entry-hint">自動巡航中 · 按 WASD / 方向鍵接手駕駛 · 拖曳畫面環顧山景</div>
      </div>

      <div class="hud-toast" id="hud-toast" role="status"></div>

      <button type="button" class="hud-restore-pill" id="btn-restore-hud" aria-label="顯示介面">
        ${ne.eye()}
        <span>顯示介面 (H)</span>
      </button>

      <div class="touch-controls-layer ${this.settings.touchControlsVisible?"":"hidden"}" id="touch-layer">
        <div class="touch-cluster">
          <button type="button" class="touch-btn" id="touch-left" aria-label="左轉">${ne.chevronLeft()}</button>
          <button type="button" class="touch-btn" id="touch-right" aria-label="右轉">${ne.chevronRight()}</button>
        </div>
        <div class="touch-cluster">
          <button type="button" class="touch-btn" id="touch-brake" aria-label="煞車">煞車</button>
          <button type="button" class="touch-btn" id="touch-gas" aria-label="加速">油門</button>
        </div>
      </div>

      <div class="hud-drawer-anchor" id="hud-drawer-anchor" role="dialog" aria-modal="false"></div>

      <div class="hud-main-layer">
        <div class="telemetry-row">
          <!-- Bottom-Left: Elevation + Grade + Odometer -->
          <div class="telemetry-left">
            <div class="metric-block">
              <div class="metric-value-line">
                <span class="metric-value" id="hud-alt">2,960</span>
                <span class="metric-unit">M</span>
                <span class="grade-tag" id="hud-grade">+3.2%</span>
              </div>
              <div class="metric-label">
                <span class="zone-dot" id="hud-zone-dot" data-zone="juniper"></span>
                <span id="hud-zone-name">玉山圓柏過渡帶</span>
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

          <!-- Bottom-Center: Live Upcoming Curve Ribbon + [ AUTOSTEER ] -->
          <div class="telemetry-center">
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
                <span class="metric-value" id="hud-speed">66.0</span>
                <span class="metric-unit" id="hud-speed-unit">KM/H</span>
              </div>
              <div class="metric-label">5KM 均速 <span id="hud-avg" style="font-variant-numeric:tabular-nums">66.0</span></div>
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

        <!-- Bottom Minimal Navigation Dock -->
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
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.root.querySelector("#btn-open-map").addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const n=(this.tRight?1:0)-(this.tLeft?1:0);this.actions.onTouchInput(n,this.tGas?1:0,this.tBrake?1:0)},e=(n,i)=>{const o=this.root.querySelector(n);if(!o)return;const r=a=>{a&&this.actions.onUserInteraction(),o.classList.toggle("pressed",a),i(a),t()};o.addEventListener("pointerdown",a=>{a.preventDefault(),o.setPointerCapture(a.pointerId),r(!0)}),o.addEventListener("pointerup",()=>r(!1)),o.addEventListener("pointercancel",()=>r(!1))};e("#touch-left",n=>this.tLeft=n),e("#touch-right",n=>this.tRight=n),e("#touch-gas",n=>this.tGas=n),e("#touch-brake",n=>this.tBrake=n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(e=>{const n=e.dataset.tab===this.activeDrawer;e.setAttribute("aria-expanded",n?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help")}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?ne.audioMuted():ne.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=jv[t.cameraMode]),this.elSpeedUnit.textContent=t.speedUnit==="mph"?"MPH":"KM/H",this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const o=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${o}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=(t.speedKmh*i).toFixed(1),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const r=this.elHeadlightChip.querySelector("span");if(r){const a=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";r.textContent=a}if(t.upcomingCurvePoints.length>1){let a="";for(let c=0;c<t.upcomingCurvePoints.length;c++){const l=t.upcomingCurvePoints[c],u=(l.x*42).toFixed(1),h=(-l.y*52).toFixed(1);a+=c===0?`M ${u} ${h}`:` L ${u} ${h}`}this.elCurvePath.setAttribute("d",a)}this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=kr(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="scene"){t="高山場景與天象";const n=[{id:"dawn",label:"晨曦雲海",icon:ne.sunrise()},{id:"noon",label:"晴朗高山",icon:ne.sun()},{id:"sunset",label:"金紅夕陽",icon:ne.sunset()},{id:"twilight",label:"紫暮藍調",icon:ne.twilight()},{id:"night",label:"暗空星空",icon:ne.stars()}],i=[{id:"clear",label:"晴朗通透",icon:ne.sun()},{id:"cloudsea",label:"雲海山嵐",icon:ne.cloudSea()},{id:"fog",label:"午後濃霧",icon:ne.fog()},{id:"rain",label:"高山細雨",icon:ne.rain()}],o=[{id:"off",label:"關閉"},{id:"light",label:"稀疏"},{id:"medium",label:"適中"},{id:"busy",label:"繁忙"}];e=`
        <div class="control-group">
          <div class="control-row-head">
            <span>高山天色預設（快捷鍵 1–5）</span>
          </div>
          <div class="choice-grid choice-grid-5">
            ${n.map(r=>`
              <button type="button" class="choice-btn ${this.settings.lightingPreset===r.id?"selected":""}" data-lighting="${r.id}">
                ${r.icon}
                <span>${r.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>太陽時辰微調</span>
            <span class="control-val-mono" id="drawer-time-val">${kr(this.settings.timeOfDay)}</span>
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
            ${i.map(r=>`
              <button type="button" class="choice-btn ${this.settings.weatherPreset===r.id?"selected":""}" data-weather="${r.id}">
                ${r.icon}
                <span>${r.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>雙向山道車流密度</span></div>
          <div class="choice-grid choice-grid-4">
            ${o.map(r=>`
              <button type="button" class="choice-btn ${this.settings.trafficDensity===r.id?"selected":""}" data-traffic="${r.id}">
                <span>${r.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>無限山路種子碼（Seed）</span></div>
          <form class="seed-input-row" id="seed-form">
            <input type="text" class="seed-input" id="seed-input" value="${tx(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
            <button type="submit" class="action-pill-btn primary">套用路段</button>
            <button type="button" class="action-pill-btn" id="btn-random-seed" title="隨機生成全新台灣山道">
              ${ne.shuffle()}<span>換條山路</span>
            </button>
          </form>
        </div>
      `}else if(this.activeDrawer==="vehicle"){t="載具與塗裝";const n=[{id:"coupe",label:"雲嶺 GT 跑車",sub:"流線雙門 · 靈敏巡航",icon:ne.vehicle()},{id:"moto",label:"稜線流線重機",sub:"過彎傾角 · 座艙雙鏡",icon:ne.moto()},{id:"coach",label:"合歡觀光巴士",sub:"高視野 · 沉穩懸吊",icon:ne.coach()}],i=[{id:"auto",label:"自動感應"},{id:"on",label:"頭燈常亮"},{id:"off",label:"關閉頭燈"}];e=`
        <div class="control-group">
          <div class="control-row-head"><span>選擇載具</span></div>
          <div class="choice-grid choice-grid-3">
            ${n.map(o=>`
              <button type="button" class="choice-btn ${this.settings.vehicleType===o.id?"selected":""}" data-vehicle="${o.id}">
                ${o.icon}
                <span>${o.label}</span>
                <span class="choice-btn-sub">${o.sub}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>車身烤漆</span></div>
          <div class="swatch-row">
            ${Ys.map(o=>`
              <button type="button" class="paint-swatch-btn ${this.settings.vehiclePaintId===o.id?"selected":""}" data-paint="${o.id}">
                <span class="swatch-dot" style="background:${o.hex}"></span>
                <span>${o.name}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>車燈模式（快捷鍵 L）</span></div>
          <div class="choice-grid choice-grid-3">
            ${i.map(o=>`
              <button type="button" class="choice-btn ${this.settings.headlightMode===o.id?"selected":""}" data-hl="${o.id}">
                <span>${o.label}</span>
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
            ${[{id:"chase",label:"追尾視角",sub:"經典風景跟隨"},{id:"cockpit",label:"第一人稱座艙",sub:"車內動態儀表"},{id:"hood",label:"車頭視角",sub:"貼近公路標線"},{id:"orbit",label:"自由環繞",sub:"拖曳 360°＋滾輪縮放"}].map(i=>`
              <button type="button" class="choice-btn ${this.settings.cameraMode===i.id?"selected":""}" data-cam="${i.id}">
                <span>${i.label}</span>
                <span class="choice-btn-sub">${i.sub}</span>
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
            <span class="toggle-title">全域聲景開關（M）</span>
            <span class="toggle-desc">程式化即時合成載具引擎、高海拔風切、胎噪與山雨聲</span>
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
            <span>車輛引擎、風切與雨聲</span>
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
      `;else if(this.activeDrawer==="settings"){t="畫質與系統設定";const n=["low","balanced","ultra"],i={low:"較低解析度 · 省電順暢",balanced:"動態陰影 · 推薦設定",ultra:"最高箭竹冷杉密度與視距"};e=`
        <div class="control-group">
          <div class="control-row-head">
            <span>繪圖畫質預設</span>
            <span class="control-val-mono" id="drawer-fps-val">-- FPS</span>
          </div>
          <div class="choice-grid choice-grid-3">
            ${n.map(o=>`
              <button type="button" class="choice-btn ${this.settings.quality===o?"selected":""}" data-quality="${o}">
                <span>${Qi[o].label}</span>
                <span class="choice-btn-sub">${i[o]}</span>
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
            <span class="toggle-desc">適合平板、手機或滑鼠點擊駕駛</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-touch" aria-checked="${this.settings.touchControlsVisible?"true":"false"}" aria-label="顯示螢幕觸控按鍵"></button>
        </div>
      `}else this.activeDrawer==="help"&&(t="駕駛與快捷鍵指南",e=`
        <div class="shortcut-list">
          ${[["油門 / 煞車倒車","W S / ↑ ↓"],["左右轉向","A D / ← →"],["開啟互動地形地圖","M"],["自動巡航開關","E"],["增減巡航目標速","+ - / Q Z"],["切換四種鏡頭","C"],["切換車燈模式","L"],["隱藏介面攝影模式","H"],["回正至右側車道","R"],["快速切換五段天色","1 – 5"],["靜音 / 開啟聲景","N"],["拖曳畫面環顧山景","滑鼠左鍵"]].map(([i,o])=>`<div class="shortcut-item"><span>${i}</span><kbd class="keycap">${o}</kbd></div>`).join("")}
        </div>
        <div style="font-size:12px;color:var(--mist-dim);line-height:1.5">
          支援 Xbox / PlayStation 標準手把（左類比轉向、RT/LT 油門煞車、Y 換鏡頭、X 自動駕駛、B 車燈）。
        </div>
      `);this.elDrawerAnchor.innerHTML=`
      <div class="drawer-surface">
        <div class="drawer-header">
          <h2 class="drawer-title">${t}</h2>
          <button type="button" class="drawer-close-btn" id="drawer-close" aria-label="關閉面板">
            ${ne.close()}
          </button>
        </div>
        <div class="drawer-body">${e}</div>
      </div>
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=kr(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectTrafficDensity(t.dataset.traffic)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),o=this.elDrawerAnchor.querySelector("#vol-ambient-val"),r=this.elDrawerAnchor.querySelector("#vol-music-val"),a=()=>{this.actions.onUserInteraction();const c=Number(t?.value??this.settings.masterVolume),l=Number(e?.value??this.settings.ambientVolume),u=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(c*100)}%`),o&&(o.textContent=`${Math.round(l*100)}%`),r&&(r.textContent=`${Math.round(u*100)}%`),this.actions.onSetVolumes(c,l,u)};t?.addEventListener("input",a),e?.addEventListener("input",a),n?.addEventListener("input",a)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}))}}function kr(s){const t=(s%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function tx(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Cc(s){let t="dawn",e=1/0;for(const[n,i]of Object.entries(Pa)){const o=Math.min(Math.abs(s-i),24-Math.abs(s-i));o<e&&(e=o,t=n)}return t}const En=1024,Hn=96;class ex{host;callbacks;network;isOpen=!1;reliefCache=new Map;maxCacheTiles=84;trail=[];minimapWrap;minimapCanvas;minimapCtx;elMiniRouteBadge;elMiniDestText;modalOverlay;fullCanvas;fullCtx;elFullMeta;elScaleLabel;elScaleBar;elClearNavBtn;elPopup;viewCenterX=0;viewCenterZ=0;zoomPxPerMeter=.085;isPanning=!1;panMoved=!1;panStartX=0;panStartY=0;panOriginWorldX=0;panOriginWorldZ=0;selectedJunctionId=null;hoveredJunctionId=null;vehX=0;vehZ=0;vehHeading=0;activeEdgeId=0;navPlan=null;constructor(t,e,n){this.host=t,this.network=e,this.callbacks=n,this.mountDOM(),this.bindEvents()}resetNetwork(t){this.network=t,this.reliefCache.clear(),this.trail=[],this.selectedJunctionId=null,this.hoveredJunctionId=null,this.navPlan=null,this.hidePopup()}setHudHidden(t){this.minimapWrap.classList.toggle("hidden-for-photo",t),t&&this.isOpen&&this.close()}open(){this.isOpen||(this.isOpen=!0,this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.add("open"),this.resizeFullCanvas(),this.renderFullMap(4))}close(){this.isOpen&&(this.isOpen=!1,this.isPanning=!1,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.remove("open"))}toggle(){this.isOpen?this.close():this.open()}mountDOM(){const t=document.createElement("div");t.className="map-system-root",t.innerHTML=`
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
                ${ko.map(e=>`<span class="map-legend-chip"><i style="background:${e.mapColor}"></i>${e.code}</span>`).join("")}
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
    `,this.host.appendChild(t),this.minimapWrap=t.querySelector("#minimap-card"),this.minimapCanvas=t.querySelector("#minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.elMiniRouteBadge=t.querySelector("#mini-route-badge"),this.elMiniDestText=t.querySelector("#mini-dest-text"),this.modalOverlay=t.querySelector("#map-modal-overlay"),this.fullCanvas=t.querySelector("#map-full-canvas"),this.fullCtx=this.fullCanvas.getContext("2d"),this.elFullMeta=t.querySelector("#map-full-meta"),this.elScaleLabel=t.querySelector("#map-scale-label"),this.elScaleBar=t.querySelector("#map-scale-bar"),this.elClearNavBtn=t.querySelector("#btn-map-clear-nav"),this.elPopup=t.querySelector("#map-junction-popup")}bindEvents(){this.minimapWrap.addEventListener("click",()=>{this.callbacks.onUserInteraction(),this.open()}),this.minimapWrap.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open())}),this.modalOverlay.querySelector("#btn-map-close").addEventListener("click",()=>this.close()),this.modalOverlay.addEventListener("click",t=>{t.target===this.modalOverlay&&this.close()}),this.modalOverlay.querySelector("#btn-map-recenter").addEventListener("click",()=>{this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.renderFullMap(4)}),this.elClearNavBtn.addEventListener("click",()=>{this.callbacks.onClearNavTarget(),this.hidePopup()}),this.modalOverlay.querySelector("#btn-map-zoom-in").addEventListener("click",()=>{this.zoomPxPerMeter=dt(this.zoomPxPerMeter*1.32,.032,1.15),this.renderFullMap(3)}),this.modalOverlay.querySelector("#btn-map-zoom-out").addEventListener("click",()=>{this.zoomPxPerMeter=dt(this.zoomPxPerMeter/1.32,.032,1.15),this.renderFullMap(3)}),this.fullCanvas.addEventListener("pointerdown",t=>{t.button===0&&(this.fullCanvas.setPointerCapture(t.pointerId),this.isPanning=!0,this.panMoved=!1,this.panStartX=t.clientX,this.panStartY=t.clientY,this.panOriginWorldX=this.viewCenterX,this.panOriginWorldZ=this.viewCenterZ)}),this.fullCanvas.addEventListener("pointermove",t=>{const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(this.isPanning){const o=t.clientX-this.panStartX,r=t.clientY-this.panStartY;Math.hypot(o,r)>4&&(this.panMoved=!0,this.hidePopup()),this.viewCenterX=this.panOriginWorldX-o/this.zoomPxPerMeter,this.viewCenterZ=this.panOriginWorldZ-r/this.zoomPxPerMeter,this.renderFullMap(2)}else{const o=this.hitTestJunction(n,i),r=o?o.id:null;r!==this.hoveredJunctionId&&(this.hoveredJunctionId=r,this.fullCanvas.style.cursor=o?"pointer":"grab")}}),this.fullCanvas.addEventListener("pointerup",t=>{if(this.isPanning&&(this.isPanning=!1,!this.panMoved)){const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,o=this.hitTestJunction(n,i);o?this.showJunctionPopup(o,n,i):this.hidePopup()}}),this.fullCanvas.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.18:1/1.18;this.zoomPxPerMeter=dt(this.zoomPxPerMeter*e,.032,1.15),this.hidePopup(),this.renderFullMap(3)},{passive:!1}),window.addEventListener("resize",()=>{this.isOpen&&(this.resizeFullCanvas(),this.renderFullMap(2))})}resizeFullCanvas(){const t=this.fullCanvas.parentElement;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.fullCanvas.width=Math.round(n*e),this.fullCanvas.height=Math.round(i*e),this.fullCtx.setTransform(e,0,0,e,0,0)}worldToScreenFull(t,e){const n=this.fullCanvas.clientWidth||800,i=this.fullCanvas.clientHeight||540;return{sx:n*.5+(t-this.viewCenterX)*this.zoomPxPerMeter,sy:i*.5+(e-this.viewCenterZ)*this.zoomPxPerMeter}}hitTestJunction(t,e){let n=null,i=20;for(const o of this.network.junctions.values()){const r=this.worldToScreenFull(o.x,o.z),a=Math.hypot(r.sx-t,r.sy-e);a<i&&(i=a,n=o)}return n}hidePopup(){this.selectedJunctionId=null,this.elPopup.classList.add("hidden")}showJunctionPopup(t,e,n){this.selectedJunctionId=t.id;const i=this.fullCanvas.clientWidth||800,o=this.fullCanvas.clientHeight||540;t.expanded||this.network.expandJunction(t.id);const r=t.leftEdgeId!==null?this.network.edges.get(t.leftEdgeId):null,a=t.rightEdgeId!==null?this.network.edges.get(t.rightEdgeId):null,c=(Math.hypot(t.x-this.vehX,t.z-this.vehZ)/1e3).toFixed(2),l=this.network.findNavigationPlan(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${Math.round(t.altitudeMeters)}M · ${c}KM</span>
      </div>
      ${r&&a?`<div class="popup-branches">
               <span>↖ ${r.route.code} 往 ${r.destinationName}</span>
               <span>↗ ${a.route.code} 往 ${a.destinationName}</span>
             </div>`:""}
      <div class="popup-actions">
        ${l?`<button type="button" class="popup-btn primary" id="popup-nav-btn">${ne.navRoute(14)}<span>導航至此</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-tp-btn">${ne.teleport(14)}<span>傳送至此</span></button>
      </div>
    `;const u=dt(e+16,14,Math.max(14,i-236)),h=dt(n-36,14,Math.max(14,o-140));this.elPopup.style.left=`${u}px`,this.elPopup.style.top=`${h}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-nav-btn")?.addEventListener("click",()=>{this.callbacks.onSelectNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-tp-btn")?.addEventListener("click",()=>{if(t.parentEdgeId!==null){const p=this.network.getEdge(t.parentEdgeId);this.callbacks.onTeleportToEdge(p.id,Math.max(0,p.length-68),t.name)}else t.leftEdgeId!==null&&this.callbacks.onTeleportToEdge(t.leftEdgeId,12,t.name);this.close()})}getOrBuildReliefTile(t,e,n){const i=`${t},${e}`,o=this.reliefCache.get(i);if(o)return o;if(n.remaining<=0)return null;if(n.remaining--,this.reliefCache.size>=this.maxCacheTiles){const _=this.reliefCache.keys().next().value;_&&this.reliefCache.delete(_)}const r=document.createElement("canvas");r.width=Hn,r.height=Hn;const a=r.getContext("2d"),c=a.createImageData(Hn,Hn),l=c.data,u=t*En,h=e*En,p=En/Hn,f=Hn+2,g=new Float32Array(f*f),v=new Float32Array(f*f),m=new Float32Array(f*f),d=this.network.tectonic;for(let _=0;_<f;_++){const S=h+(_-1)*p,P=_*f;for(let O=0;O<f;O++){const B=u+(O-1)*p,q=d.sampleFast(B,S);g[P+O]=q.y,v[P+O]=q.streamMask,m[P+O]=q.alluvialFloorMask}}const M=-.62,x=.72,y=-.52,A=Math.hypot(M,x,y),b=M/A,E=x/A,w=y/A;for(let _=0;_<Hn;_++){const S=(_+1)*f;for(let P=0;P<Hn;P++){const O=S+(P+1),B=g[O],q=(g[O+1]-g[O-1])/(p*2),H=(g[O+f]-g[O-f])/(p*2),Y=2.15,$=-q*Y,D=1,K=-H*Y,L=Math.hypot($,D,K),F=dt(($*b+D*E+K*w)/L*1.15,.34,1.24),j=ln+B,vt=dt((j-2550)/780,0,1);let N=82+vt*74,V=122+vt*62,X=96+vt*58;const W=m[O];W>.08&&(N+=W*20,V+=W*26,X+=W*14),N*=F,V*=F,X*=F;const G=Math.abs((j%40+40)%40-20);Math.abs((j%160+160)%160-80)>76.5?(N*=.82,V*=.84,X*=.82):G>18.2&&(N*=.92,V*=.93,X*=.92);const gt=v[O];if(gt>.22){const Nt=dt((gt-.22)/.55,0,1);N=N*(1-Nt)+84*Nt,V=V*(1-Nt)+174*Nt,X=X*(1-Nt)+224*Nt}const Mt=(_*Hn+P)*4;l[Mt]=dt(Math.round(N),0,255),l[Mt+1]=dt(Math.round(V),0,255),l[Mt+2]=dt(Math.round(X),0,255),l[Mt+3]=255}}return a.putImageData(c,0,0),this.reliefCache.set(i,r),r}update(t,e,n,i,o){this.vehX=t,this.vehZ=e,this.vehHeading=n,this.activeEdgeId=i,this.navPlan=o;const r=this.trail[this.trail.length-1];(!r||Math.hypot(t-r.x,e-r.z)>=14)&&(this.trail.push({x:t,z:e}),this.trail.length>900&&this.trail.shift());const a=this.network.getEdge(i);this.elMiniRouteBadge.textContent=a.route.code,this.elMiniRouteBadge.style.backgroundColor=a.route.shieldColor,this.elMiniDestText.textContent=o?`導航 → ${o.targetName}`:`往 ${a.destinationName}`,this.elClearNavBtn.classList.toggle("hidden",!o),this.renderMinimap(),this.isOpen&&this.renderFullMap(2)}renderMinimap(){const t=this.minimapCtx,e=this.minimapCanvas.width,n=e*.5,i=.22;t.clearRect(0,0,e,e),t.fillStyle="#2e4138",t.fillRect(0,0,e,e);const o={remaining:1},r=n/i;if(this.drawReliefTiles(t,e,e,this.vehX,this.vehZ,i,o),this.drawRoadGraph(t,e,e,this.vehX,this.vehZ,i,!1),this.trail.length>1){t.save(),t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=2.4,t.setLineDash([4,4]),t.beginPath();let a=!1;for(const c of this.trail){if(Math.abs(c.x-this.vehX)>r*1.1||Math.abs(c.z-this.vehZ)>r*1.1)continue;const l=n+(c.x-this.vehX)*i,u=n+(c.z-this.vehZ)*i;a?t.lineTo(l,u):(t.moveTo(l,u),a=!0)}t.stroke(),t.restore()}for(const a of this.network.junctions.values()){const c=n+(a.x-this.vehX)*i,l=n+(a.z-this.vehZ)*i;if(c<-12||c>e+12||l<-12||l>e+12)continue;const u=this.navPlan?.targetJunctionId===a.id;t.fillStyle=u?"#fbbf24":"#f8fafc",t.strokeStyle="#0f172a",t.lineWidth=2.2,t.beginPath(),t.arc(c,l,u?6.5:4.5,0,Math.PI*2),t.fill(),t.stroke()}this.drawVehicleArrow(t,n,n,this.vehHeading,1)}renderFullMap(t){const e=this.fullCanvas.clientWidth,n=this.fullCanvas.clientHeight;if(e<10||n<10)return;const i=this.fullCtx,o=this.zoomPxPerMeter;i.clearRect(0,0,e,n),i.fillStyle="#293a32",i.fillRect(0,0,e,n);const r={remaining:t};this.drawReliefTiles(i,e,n,this.viewCenterX,this.viewCenterZ,o,r);const a=e*.5/o,c=n*.5/o,l=this.network.tectonic.getPeaksInBounds(this.viewCenterX-a-120,this.viewCenterX+a+120,this.viewCenterZ-c-120,this.viewCenterZ+c+120);i.save(),i.textAlign="center";for(const v of l){const m=e*.5+(v.x-this.viewCenterX)*o,d=n*.5+(v.z-this.viewCenterZ)*o;m<-40||m>e+40||d<-30||d>n+30||(i.fillStyle="#1f2d26",i.strokeStyle="rgba(240, 248, 242, 0.85)",i.lineWidth=1.4,i.beginPath(),i.moveTo(m,d-6.5),i.lineTo(m-5.5,d+4.5),i.lineTo(m+5.5,d+4.5),i.closePath(),i.fill(),i.stroke(),o>=.13&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.lineWidth=3,i.strokeStyle="rgba(15, 24, 20, 0.82)",i.strokeText(`${v.name}`,m,d+18),i.fillStyle="#e7f2ea",i.fillText(`${v.name}`,m,d+18),i.font='600 10px "Barlow Semi Condensed", sans-serif',i.strokeText(`${v.altitudeMeters}M`,m,d+30),i.fillStyle="#b9d4c4",i.fillText(`${v.altitudeMeters}M`,m,d+30)))}if(i.restore(),this.drawRoadGraph(i,e,n,this.viewCenterX,this.viewCenterZ,o,!0),this.trail.length>1){i.save(),i.strokeStyle="rgba(255, 255, 255, 0.55)",i.lineWidth=2.2,i.setLineDash([5,5]),i.beginPath();for(let v=0;v<this.trail.length;v++){const m=e*.5+(this.trail[v].x-this.viewCenterX)*o,d=n*.5+(this.trail[v].z-this.viewCenterZ)*o;v===0?i.moveTo(m,d):i.lineTo(m,d)}i.stroke(),i.restore()}i.save();for(const v of this.network.junctions.values()){const m=e*.5+(v.x-this.viewCenterX)*o,d=n*.5+(v.z-this.viewCenterZ)*o;if(m<-60||m>e+60||d<-40||d>n+40)continue;const M=this.selectedJunctionId===v.id,x=this.hoveredJunctionId===v.id,y=this.navPlan?.targetJunctionId===v.id,A=y||M?7.5:x?6.5:v.expanded?5.2:4.2;(y||M)&&(i.fillStyle="rgba(245, 178, 42, 0.28)",i.beginPath(),i.arc(m,d,A+6,0,Math.PI*2),i.fill()),i.fillStyle=y?"#fbbf24":M?"#38bdf8":v.expanded?"#ffffff":"#cbd5e1",i.strokeStyle="#0f172a",i.lineWidth=2.2,i.beginPath(),i.arc(m,d,A,0,Math.PI*2),i.fill(),i.stroke(),(o>=.12||y||M||x)&&(i.font='700 12px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3.2,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(v.name,m+10,d),i.fillStyle=y?"#fde68a":"#ffffff",i.fillText(v.name,m+10,d))}i.restore();const u=this.worldToScreenFull(this.vehX,this.vehZ);u.sx>-20&&u.sx<e+20&&u.sy>-20&&u.sy<n+20&&this.drawVehicleArrow(i,u.sx,u.sy,this.vehHeading,1.15);const h=o>.55?200:o>.25?500:o>.13?1e3:2e3;this.elScaleLabel.textContent=h>=1e3?`${h/1e3} KM`:`${h} M`,this.elScaleBar.style.width=`${Math.round(h*o)}px`;const p=this.network.edges.size,f=this.network.junctions.size,g=this.navPlan?` · 導航中：前往 ${this.navPlan.targetName}`:"";this.elFullMeta.textContent=`已探勘 ${p} 條山道、${f} 處岔路口${g}（點擊節點可導航或傳送）`}drawReliefTiles(t,e,n,i,o,r,a){const c=e*.5/r,l=n*.5/r,u=Math.floor((i-c)/En),h=Math.floor((i+c)/En),p=Math.floor((o-l)/En),f=Math.floor((o+l)/En),g=En*r+.8;t.imageSmoothingEnabled=!0;for(let v=p;v<=f;v++)for(let m=u;m<=h;m++){const d=this.getOrBuildReliefTile(m,v,a);if(!d)continue;const M=e*.5+(m*En-i)*r,x=n*.5+(v*En-o)*r;t.drawImage(d,M,x,g,g)}}drawRoadGraph(t,e,n,i,o,r,a){const c=e*.5/r+120,l=n*.5/r+120,u=i-c,h=i+c,p=o-l,f=o+l,g=[];for(const d of this.network.edges.values())d.maxX<u||d.minX>h||d.maxZ<p||d.minZ>f||g.push(d);t.save(),t.lineCap="round",t.lineJoin="round";const v=(d,M,x,y=!1)=>{t.strokeStyle=x,t.lineWidth=M,t.setLineDash(y?[6,5]:[]),t.beginPath();for(let b=0;b<d.nodes.length;b+=2){const E=d.nodes[b],w=e*.5+(E.x-i)*r,_=n*.5+(E.z-o)*r;b===0?t.moveTo(w,_):t.lineTo(w,_)}const A=d.nodes[d.nodes.length-1];t.lineTo(e*.5+(A.x-i)*r,n*.5+(A.z-o)*r),t.stroke()},m=a?dt(r*16,3,6.2):4.2;for(const d of g)v(d,m+2.6,"rgba(12, 18, 22, 0.85)");for(const d of g){const M=this.navPlan?.edgeIds.has(d.id)??!1,x=d.id===this.activeEdgeId;v(d,M||x?m+1:m,M?"#fbbf24":d.route.mapColor);for(const y of d.tunnels){t.strokeStyle="#0f172a",t.lineWidth=Math.max(2,m-1.4),t.setLineDash([4,4]),t.beginPath();const A=Math.max(4,Math.ceil(y.length/18));for(let b=0;b<=A;b++){const E=y.sEnter+b/A*y.length,w=d.sample(E).position,_=e*.5+(w.x-i)*r,S=n*.5+(w.z-o)*r;b===0?t.moveTo(_,S):t.lineTo(_,S)}t.stroke()}}if(t.setLineDash([]),a&&r>=.14){t.textAlign="center",t.textBaseline="middle";for(const d of g){const M=d.sample(d.length*.5).position,x=e*.5+(M.x-i)*r,y=n*.5+(M.z-o)*r;if(!(x<24||x>e-24||y<24||y>n-24)&&(t.fillStyle=d.route.shieldColor,t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.roundRect(x-22,y-9.5,44,19,6),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font='700 10.5px "Noto Sans TC", sans-serif',t.fillText(d.route.code,x,y+.5),r>=.24))for(const A of d.tunnels){const b=d.sample((A.sEnter+A.sExit)*.5).position,E=e*.5+(b.x-i)*r,w=n*.5+(b.z-o)*r-13;t.font='600 10px "Noto Sans TC", sans-serif',t.lineWidth=2.6,t.strokeStyle="rgba(12, 18, 22, 0.88)",t.strokeText(A.name,E,w),t.fillStyle="#d1fae5",t.fillText(A.name,E,w)}}}t.restore()}drawVehicleArrow(t,e,n,i,o){t.save(),t.translate(e,n),t.rotate(i),t.scale(o,o),t.fillStyle="rgba(245, 178, 42, 0.28)",t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill(),t.fillStyle="#fbbf24",t.strokeStyle="#0b1014",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-10.5),t.lineTo(7.5,8),t.lineTo(0,4.5),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}const nx={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},ix={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨"},sx={off:"關閉",light:"稀疏",medium:"適中",busy:"繁忙"},ox={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},Rc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function rx(s){return s<2680?{id:"fir",name:"中海拔檜木霧林帶"}:s<3020?{id:"juniper",name:"台灣冷杉與鐵杉帶"}:{id:"bamboo",name:"玉山箭竹高山稜線"}}function ax(){const s=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!s||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0,n={seed:"WULING-3275",lightingPreset:"dawn",weatherPreset:"cloudsea",timeOfDay:Pa.dawn,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:Ys[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,trafficDensity:"medium",quality:"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e&&window.innerWidth<900,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};fe.enabled=!0;const i=new Fg({canvas:s,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=Xe,i.toneMapping=Lc,i.toneMappingExposure=1.04,i.shadowMap.enabled=Qi[n.quality].shadowsEnabled,i.shadowMap.type=Dc;const o=()=>{const L=Qi[n.quality];i.setPixelRatio(Math.min(window.devicePixelRatio||1,L.maxDpr)),i.setSize(window.innerWidth,window.innerHeight,!1)};o();const r=new nh,a=new sn(n.cameraFov,window.innerWidth/window.innerHeight,.14,12e3),c=Jg(i.capabilities.getMaxAnisotropy()),l=new Kv(n.seed,c,Qi[n.quality]);r.add(l.root);const u=new xv(c,n.trafficDensity);r.add(u.root);const h=new Zg(r,Qi[n.quality]),p=kg(),f=new Ng;f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume);const g=new Yg(l.network,n.vehicleType);let v=uc(n.vehicleType,n.vehiclePaintId,c);r.add(v.root);const m=new Bg;m.baseFov=n.cameraFov,m.setMode(n.cameraMode,v);let d=null;const M=L=>{L!==n.vehicleType&&(n.vehicleType=L,r.remove(v.root),v.dispose(),v=uc(L,n.vehiclePaintId,c),r.add(v.root),g.setVehicleType(L),f.setVehicleType(L),m.setMode(n.cameraMode,v),w.syncSettingsUI(n),w.showToast(`已切換載具：${ox[L]}`))},x=()=>{w.dismissEntryCue(),f.unlock()},y=L=>{n.lightingPreset=L,n.timeOfDay=Pa[L],n.autoTimeCycle=!1,w.syncSettingsUI(n),w.showToast(`天色：${nx[L]}`)},A=L=>{n.weatherPreset=L,w.syncSettingsUI(n),w.showToast(`氣候：${ix[L]}`)},b=L=>{n.trafficDensity=L,u.setDensity(L),w.syncSettingsUI(n),w.showToast(`山道車流：${sx[L]}`)},E=L=>{n.seed=L,d=null,u.clearAll(),l.resetSeed(L),g.resetToRoad(l.network,!0),_.resetNetwork(l.network),m.snapToTarget(),w.syncSettingsUI(n),w.showToast(`已生成全新中央山脈路網：${L}`)},w=new Qv(t,n,{onSelectLightingPreset:y,onSelectWeatherPreset:A,onSelectTrafficDensity:b,onSetTimeOfDay:L=>{n.timeOfDay=L,n.autoTimeCycle=!1,n.lightingPreset=Cc(L)},onToggleAutoTimeCycle:()=>{n.autoTimeCycle=!n.autoTimeCycle,w.syncSettingsUI(n),w.showToast(n.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:E,onRandomizeSeed:()=>E(Ug()),onSelectVehicle:M,onSelectPaint:L=>{const F=Ys.find(j=>j.id===L);F&&(n.vehiclePaintId=L,v.setPaint(F),w.syncSettingsUI(n))},onSelectHeadlightMode:L=>{n.headlightMode=L,w.syncSettingsUI(n);const F=L==="auto"?"自動感應":L==="on"?"常亮":"關閉";w.showToast(`車燈：${F}`)},onResetRoad:()=>{g.resetToRoad(l.network,!1),m.snapToTarget(),w.showToast("已回正至右側車道")},onSelectCamera:L=>{n.cameraMode=L,m.setMode(L,v),w.syncSettingsUI(n),w.showToast(`鏡頭：${Rc[L]}`)},onSetFov:L=>{n.cameraFov=L,m.baseFov=L},onToggleAutosteer:()=>{n.autosteer=!n.autosteer,w.syncSettingsUI(n),w.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:L=>{n.cruiseTargetKmh=dt(n.cruiseTargetKmh+L,35,125),w.syncSettingsUI(n)},onToggleMap:()=>{w.closeDrawer(),_.toggle()},onToggleHudHidden:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&w.closeDrawer(),_.setHudHidden(n.hudHidden),w.syncSettingsUI(n)},onToggleMute:()=>{n.audioMuted=!n.audioMuted,f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),w.syncSettingsUI(n),w.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{n.musicEnabled=!n.musicEnabled,f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),w.syncSettingsUI(n)},onSetVolumes:(L,F,j)=>{n.masterVolume=L,n.ambientVolume=F,n.musicVolume=j,f.setVolumes(n.audioMuted,n.musicEnabled,L,F,j)},onSelectQuality:L=>{n.quality=L;const F=Qi[L];i.shadowMap.enabled=F.shadowsEnabled,o(),h.applyQuality(F),l.setQuality(F,g.state.edgeId,g.state.roadS,g.state.position),w.syncSettingsUI(n),w.showToast(`畫質預設：${F.label}`)},onSelectSpeedUnit:L=>{n.speedUnit=L,w.syncSettingsUI(n)},onToggleTouchControls:()=>{n.touchControlsVisible=!n.touchControlsVisible,w.syncSettingsUI(n)},onTouchInput:(L,F,j)=>{P.touchSteer=L,P.touchThrottle=F,P.touchBrake=j},onUserInteraction:x}),_=new ex(t,l.network,{onSelectNavTarget:L=>{const F=l.network.findNavigationPlan(g.state.edgeId,L);F?(d=F,w.showToast(`導航已設定：前往 ${F.targetName}`)):w.showToast("此路口位於已過路段，請直接點擊「傳送至此」")},onClearNavTarget:()=>{d=null,w.showToast("已取消導航路線")},onTeleportToEdge:(L,F,j)=>{d=null,u.clearAll(),g.teleportTo(l.network,L,F),l.teleportPrime(L,F,g.state.position),m.snapToTarget(),w.showToast(`已傳送至：${j}`)},onUserInteraction:x}),S=["dawn","noon","sunset","twilight","night"],P=new Og(s,{onToggleAutosteer:()=>{n.autosteer=!n.autosteer,w.syncSettingsUI(n),w.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const L=m.cycleMode(v);n.cameraMode=L,w.syncSettingsUI(n),w.showToast(`鏡頭：${Rc[L]}`)},onCycleHeadlights:()=>{const L=["auto","on","off"],F=L[(L.indexOf(n.headlightMode)+1)%L.length];n.headlightMode=F,w.syncSettingsUI(n);const j=F==="auto"?"自動感應":F==="on"?"常亮":"關閉";w.showToast(`車燈：${j}`)},onToggleHud:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&w.closeDrawer(),_.setHudHidden(n.hudHidden),w.syncSettingsUI(n)},onResetRoad:()=>{g.resetToRoad(l.network,!1),m.snapToTarget(),w.showToast("已回正至右側車道")},onAdjustCruise:L=>{n.cruiseTargetKmh=dt(n.cruiseTargetKmh+L,35,125),w.syncSettingsUI(n)},onToggleMap:()=>{w.closeDrawer(),_.toggle()},onToggleMute:()=>{n.audioMuted=!n.audioMuted,f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),w.syncSettingsUI(n),w.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleHelp:()=>{_.isOpen&&_.close(),w.toggleDrawer("help")},onCloseDrawer:()=>{_.isOpen&&_.close(),w.closeDrawer()},onQuickLightingPreset:L=>{L>=0&&L<S.length&&y(S[L])},onPointerDrag:(L,F)=>m.onPointerDrag(L,F),onPointerUp:()=>m.onPointerUp(),onWheel:L=>m.onWheel(L),onFirstInteraction:x});window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),o()});let O=performance.now(),B=0,q=60,H=0,Y=0,$=-1;const D={speedKmh:62,avg5kmKmh:62,odometerKm:0,altitudeMeters:2760,gradePercent:0,zoneName:"台灣冷杉與鐵杉帶",zoneId:"juniper",autosteer:n.autosteer,cruiseTargetKmh:n.cruiseTargetKmh,headlightsActive:!1,cameraMode:n.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,routeCode:"台14甲",routeDest:"大禹嶺",upcomingFork:null,navTargetName:null,fps:60},K=L=>{requestAnimationFrame(K);const F=(L-O)*.001;O=L;const j=Math.min(Math.max(F,.001),.05);B+=j,F>.001&&(q=q*.92+1/F*.08),n.autoTimeCycle&&(n.timeOfDay=(n.timeOfDay+j*.22)%24,n.lightingPreset=Cc(n.timeOfDay));const vt=_.isOpen?{throttle:0,brake:0,steer:0,handbrake:!1}:P.getDrivingInput(),{disengagedAutosteer:N,enteredEdge:V,arrivedAtTarget:X,collidedWithTraffic:W}=g.update(j,l.network,vt,n.autosteer,n.cruiseTargetKmh,d,u);N&&(n.autosteer=!1,w.syncSettingsUI(n),w.showToast("已接手手動駕駛（按 E 恢復自動巡航）")),W&&f.playHorn(),X&&d?(w.showToast(`已抵達導航點：${d.targetName}`),d=null):V&&(w.showToast(`駛入 ${V.route.code} · 往 ${V.destinationName}`),d&&!d.edgeIds.has(V.id)&&(d=l.network.findNavigationPlan(V.id,d.targetJunctionId)));const G=g.state,ct=l.network.getEdge(G.edgeId),gt=G.roadSample.tunnelFactor>.25?1:0;if(Y=Fs.lerp(Y,gt,1-Math.exp(-6.5*j)),gt>.5){for(const C of ct.tunnels)if(G.roadS>=C.sEnter-2&&G.roadS<=C.sExit&&C.id!==$){$=C.id,w.showToast(`進入 ${C.name}（${Math.round(C.length)}M）`);break}}l.updateStreaming(G.edgeId,G.roadS,G.position);const Mt=h.update(j,B,n.timeOfDay,n.weatherPreset,G.position,i);v.root.position.copy(G.position),v.root.quaternion.copy(G.quaternion),v.bodyGroup.rotation.set(G.bodyPitch,0,G.bodyRoll);for(const C of v.frontWheelPivots)C.rotation.y=-G.steerAngle*.42;for(const C of v.spinningWheels)C.rotation.x=-G.wheelSpin;v.steeringWheel&&(v.steeringWheel.rotation.z=-G.steerAngle*1.45);const Nt=Y>.08||G.roadSample.portalDist>-24&&G.roadSample.portalDist<0,At=n.headlightMode==="on"||n.headlightMode==="auto"&&(Mt.autoHeadlightsNeeded||Nt);v.setLights(At,G.brakingApplied,Math.max(Mt.nightFactor,Y*.92,Mt.rainFactor*.65));const z=Math.abs(G.speedMs)*3.6;n.cameraMode==="cockpit"&&v.updateDashboard(z,G.roadSample.altitudeMeters,n.autosteer,G.throttleApplied,At),m.update(j,B,a,v,G);const Qt=Math.max(Mt.nightFactor,Mt.fogFactor*.85,Mt.rainFactor*.72);u.update(j,l.network,G.edgeId,G.roadS,G.position,Mt.autoHeadlightsNeeded,Qt),l.updateEnvironment(j,B,G.position,a.position,Mt,n.weatherPreset,Y,G.edgeId,G.roadS,G.position,G.forward,At);const at=l.getWaterAudioIntensity(G.position,G.roadSample.bridgeFactor);f.update(j,z,G.throttleApplied,G.roadSample.altitudeMeters,Mt.rainFactor,at,Y),i.render(r,a);const ft=1-Y*.95,et=n.cameraMode==="cockpit"||n.cameraMode==="hood",Tt=Mt.rainFactor*ft*(n.cameraMode==="cockpit"?1:.48),rt=Math.max(Mt.fogFactor,Mt.rainFactor*.65)*ft;if(et&&n.quality!=="low"&&(Tt>.03||rt>.12)){const C=p.uniforms;C.uTime.value=B,C.uRainIntensity.value=Tt,C.uMistIntensity.value=rt,C.uSpeedFactor.value=dt(z/90,0,1.2),C.uAspect.value=window.innerWidth/Math.max(1,window.innerHeight),C.uFogTint.value.copy(Mt.horizonFogColor),C.uHeadlightGlow.value=At?1:0,i.autoClear=!1,i.clearDepth(),i.render(p.scene,p.camera),i.autoClear=!0}if(H++,H%3===0){const C=rx(G.roadSample.altitudeMeters);D.speedKmh=z,D.avg5kmKmh=G.avg5kmKmh,D.odometerKm=G.odometerMeters/1e3,D.altitudeMeters=G.roadSample.altitudeMeters,D.gradePercent=G.roadSample.grade*100,D.zoneName=C.name,D.zoneId=C.id,D.autosteer=n.autosteer,D.cruiseTargetKmh=n.cruiseTargetKmh,D.headlightsActive=At,D.cameraMode=n.cameraMode,D.steeringAngle=G.steerAngle,D.throttle=G.throttleApplied,D.brake=G.brakingApplied?1:0,D.upcomingCurvePoints=l.network.getUpcomingCurve(G.edgeId,G.roadS,G.selectedBranch,240,18),D.roadS=G.roadS,D.routeCode=ct.route.code,D.routeDest=ct.destinationName,D.upcomingFork=null,D.navTargetName=d?.targetName??null,D.fps=q,w.updateTelemetry(D,n.timeOfDay),_.update(G.position.x,G.position.z,G.roadSample.heading+G.headingOffset,G.edgeId,d)}};requestAnimationFrame(K)}ax();
